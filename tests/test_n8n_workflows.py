"""Workflow export contracts; set N8N_BINARY to also run the isolated live webhook smoke test."""
import json
import os
import secrets
import shutil
import socket
import subprocess
import tempfile
import threading
import time
import unittest
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.error import HTTPError, URLError
from urllib.request import Request, urlopen
from uuid import uuid4

EXPORTS = Path(__file__).resolve().parents[1] / 'workflows' / 'n8n'


def read_export(name):
    return json.loads((EXPORTS / (name + '.json')).read_text())


class ExportTests(unittest.TestCase):
    def test_exports_are_connected_and_have_bounded_execution(self):
        for filename, trigger in [('ingestion', 'webhook'), ('error', 'errorTrigger')]:
            with self.subTest(filename=filename):
                workflow = read_export(filename)
                self.assertFalse(workflow['active'])
                nodes = {node['name']: node for node in workflow['nodes']}
                self.assertEqual(len(nodes), len(workflow['nodes']))
                visited = set()
                pending = [next(n['name'] for n in nodes.values() if n['type'].endswith('.' + trigger))]
                while pending:
                    name = pending.pop()
                    if name in visited:
                        continue
                    self.assertIn(name, nodes)
                    visited.add(name)
                    for branch in workflow['connections'].get(name, {}).get('main', []):
                        pending.extend(edge['node'] for edge in branch)
                self.assertEqual(visited, set(nodes))
                self.assertGreater(workflow['settings']['executionTimeout'], 0)
                self.assertEqual(workflow['settings']['saveDataErrorExecution'], 'none')
                for node in nodes.values():
                    if node['type'].endswith('.httpRequest'):
                        params = node['parameters']
                        self.assertIn("$('Backend origin')", params['url'])
                        self.assertEqual(params['genericAuthType'], 'httpHeaderAuth')
                        self.assertFalse(params['options']['redirect']['redirect']['followRedirects'])
                        self.assertGreater(params['options']['timeout'], 0)
                        self.assertFalse(node.get('retryOnFail'))

    def test_callback_and_error_contract(self):
        main = read_export('ingestion')
        nodes = {node['name']: node for node in main['nodes']}
        self.assertEqual(main['settings']['errorWorkflow'], read_export('error')['id'])
        self.assertEqual(nodes['Receive ingestion job']['parameters']['authentication'], 'headerAuth')
        self.assertEqual(nodes['Accept delivery']['parameters']['options']['responseCode'], 202)
        self.assertEqual(nodes['Reject delivery']['parameters']['options']['responseCode'], 400)
        self.assertEqual(nodes['Confirm processing result']['parameters']['jsonBody'], '={{ $json.callback }}')
        self.assertNotEqual(nodes['Claim job']['credentials'], nodes['Receive ingestion job']['credentials'])


@unittest.skipUnless(os.getenv('N8N_BINARY'), 'set N8N_BINARY for the live n8n smoke test')
class LiveWorkflowTests(unittest.TestCase):
    def test_published_workflows(self):
        # No account, cloud traffic, paid services or existing n8n database is required.
        binary = shutil.which(os.environ['N8N_BINARY']) or os.environ['N8N_BINARY']
        internal, webhook, lease = (secrets.token_hex(32) for _ in range(3))
        job_id, request_id = str(uuid4()), str(uuid4())
        payload = dict(schema_version=1, job_id=job_id, request_id=request_id, document_id=7, user_id=2, bot_id=2)
        proof = dict(job_id=job_id, lease_token=lease, outcome='READY', timestamp=int(time.time()), signature='mock-signed-result')
        callback, error = threading.Event(), threading.Event()
        calls = []
        mode = {'claim': 'new', 'polls': 0}

        class Backend(BaseHTTPRequestHandler):
            def log_message(self, *args):
                pass

            def do_GET(self):
                self.do_POST()

            def do_POST(self):
                body = json.loads(self.rfile.read(int(self.headers.get('Content-Length', 0))) or '{}')
                path = self.path.removeprefix('/api/internal/ingestion/')
                calls.append(path)
                code, data = 200, {}
                if self.headers.get('X-Ingestion-Key') != internal:
                    code = 401
                elif path == 'claim' and body == {**payload, 'execution_id': body.get('execution_id')} and body.get('execution_id'):
                    if mode['claim'] == 'failure':
                        code = 503
                    else:
                        data = dict(claimed=mode['claim']=='new', job_id=job_id, lease_token=lease)
                elif path == 'process' and body == dict(job_id=job_id, lease_token=lease):
                    code = 202
                elif path == 'jobs/' + job_id and self.headers.get('X-Ingestion-Lease') == lease:
                    mode['polls'] += 1
                    data = {'state': 'running'} if mode['polls'] == 1 else {'state': 'result', 'callback': proof}
                elif path == 'callback' and body == proof:
                    callback.set()
                elif path == 'workflow-error' and set(body) == {'execution_id'} and body['execution_id']:
                    error.set()
                else:
                    code = 400
                encoded = json.dumps(data).encode()
                self.send_response(code)
                self.send_header('Content-Type', 'application/json')
                self.send_header('Content-Length', str(len(encoded)))
                self.end_headers()
                self.wfile.write(encoded)

        backend = ThreadingHTTPServer(('127.0.0.1', 0), Backend)
        threading.Thread(target=backend.serve_forever, daemon=True).start()
        self.addCleanup(backend.server_close)
        self.addCleanup(backend.shutdown)
        with tempfile.TemporaryDirectory(prefix='rag-n8n-test-') as tmp:
            root = Path(tmp)
            with socket.socket() as sock:
                sock.bind(('127.0.0.1', 0))
                port = sock.getsockname()[1]
            env = {**os.environ, 'N8N_USER_FOLDER': tmp, 'DB_TYPE': 'sqlite', 'DB_SQLITE_DATABASE': str(root/'test.sqlite'),
                   'N8N_HOST':'127.0.0.1', 'N8N_LISTEN_ADDRESS':'127.0.0.1', 'N8N_PORT':str(port),
                   'N8N_ENCRYPTION_KEY':secrets.token_hex(32), 'N8N_DIAGNOSTICS_ENABLED':'false',
                   'N8N_VERSION_NOTIFICATIONS_ENABLED':'false', 'N8N_TEMPLATES_ENABLED':'false',
                   'N8N_PERSONALIZATION_ENABLED':'false', 'N8N_RUNNERS_BROKER_PORT':'0',
                   'N8N_SECURE_COOKIE':'false', 'N8N_LOG_LEVEL':'info'}
            origin = 'http://127.0.0.1:' + str(backend.server_port)
            creds = [{'id':'ragInternalAuth01','name':'RAG Internal header','type':'httpHeaderAuth',
                      'data':{'name':'X-Ingestion-Key','value':internal}},
                     {'id':'ragWebhookAuth01','name':'RAG Webhook header','type':'httpHeaderAuth',
                      'data':{'name':'X-Ingestion-Webhook','value':webhook}}]
            config_file = root/'credentials.json'
            config_file.write_text(json.dumps(creds))

            cli_log = []

            def cli(*args):
                proc = subprocess.run([binary, *args], env=env, cwd=tmp, capture_output=True, text=True, timeout=150)
                output = proc.stderr + proc.stdout
                self.assertEqual(proc.returncode, 0, output[-1500:])
                cli_log.append(output[-1000:])

            cli('import:credentials', '--input=' + str(config_file))
            config_file.unlink()
            for kind in ('error', 'ingestion'):
                flow = read_export(kind)
                for node in flow['nodes']:
                    if node['name'] == 'Backend origin':
                        node['parameters']['assignments']['assignments'][0]['value'] = origin
                f = root/(kind + '.json')
                f.write_text(json.dumps(flow))
                cli('import:workflow','--input=' + str(f))
                cli('publish:workflow','--id=' + flow['id'])
            with (root/'service.log').open('w+') as log:
                server = subprocess.Popen([binary, 'start'], stdout=log, stderr=log, env=env, cwd=tmp)
                try:
                    host = f'http://127.0.0.1:{port}'
                    deadline = time.monotonic() + 90
                    while time.monotonic() < deadline and server.poll() is None:
                        try:
                            with urlopen(host + '/healthz/readiness', timeout=1) as res:
                                if res.status == 200:
                                    break
                        except (OSError, URLError):
                            time.sleep(.3)
                    else:
                        log.seek(0)
                        self.fail('n8n did not become ready. ' + log.read()[-1200:])

                    def deliver(data, key=webhook):
                        req = Request(host + '/webhook/rag-document-ingestion', data=json.dumps(data).encode(),
                                      headers={'Content-Type':'application/json', 'X-Ingestion-Webhook':key})
                        try:
                            with urlopen(req, timeout=15) as res:
                                return res.status
                        except HTTPError as exc:
                            return exc.code

                    # Readiness can precede startup webhook registration.
                    code = 404
                    for _ in range(30):
                        code = deliver(payload, 'incorrect')
                        if code != 404:
                            break
                        time.sleep(.25)
                    log.seek(0)
                    self.assertIn(code, (401, 403), ''.join(cli_log)[-3000:] + log.read()[-2500:])
                    self.assertEqual(deliver({'job_id': job_id}), 400)
                    self.assertEqual(deliver(payload), 202)
                    self.assertTrue(callback.wait(40), 'Polling or callback failed. HTTP calls: ' + repr(calls))
                    self.assertEqual(calls.count('process'), 1)
                    self.assertGreaterEqual(mode['polls'], 2)
                    mode['claim'] = 'duplicate'
                    self.assertEqual(deliver(payload), 202)
                    deadline = time.monotonic() + 10
                    while calls.count('claim') < 2 and time.monotonic() < deadline:
                        time.sleep(.05)
                    self.assertEqual(calls.count('claim'), 2)
                    mode['claim'] = 'failure'
                    self.assertEqual(deliver(payload), 202)
                    self.assertTrue(error.wait(25), 'The linked error workflow did not report the HTTP failure.')
                    self.assertEqual(calls.count('process'), 1)
                    self.assertEqual(calls.count('callback'), 1)
                finally:
                    server.terminate()
                    try:
                        server.wait(timeout=15)
                    except subprocess.TimeoutExpired:
                        server.kill()
                        server.wait()
