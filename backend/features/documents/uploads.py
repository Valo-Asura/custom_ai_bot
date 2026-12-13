"""Validate uploads and extract document text for both ingestion paths."""

from io import BytesIO
from pathlib import Path, PurePosixPath
from typing import BinaryIO
from xml.etree import ElementTree
from zipfile import BadZipFile, ZipFile

from starlette.datastructures import UploadFile
from werkzeug.utils import secure_filename

from backend.runtime import settings

MIMES = {
    'txt': 'text/plain',
    'pdf': 'application/pdf',
    'docx': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
}


class ProcessingError(ValueError):
    def __init__(self, code: str, message: str, retryable: bool = False, retry_after: float = 0):
        super().__init__(message)
        self.code, self.message, self.retryable = code, message, retryable
        self.retry_after = retry_after


def _validate_docx(data: bytes) -> None:
    try:
        with ZipFile(BytesIO(data)) as archive:
            entries = archive.infolist()
            size = sum(entry.file_size for entry in entries)
            names = set(archive.namelist())
            if (
                len(entries) > 1024
                or len(entries) != len(names)
                or size > 32 * 1024**2
                or any(
                    entry.flag_bits & 1
                    or entry.file_size > max(128 * 1024, entry.compress_size * 250)
                    or '..' in PurePosixPath(entry.filename).parts
                    or entry.filename.startswith(('/', '\\'))
                    for entry in entries
                )
            ):
                raise ValueError
            if not {'word/document.xml', '[Content_Types].xml', '_rels/.rels'}.issubset(names):
                raise ValueError
            manifest = archive.getinfo('[Content_Types].xml')
            if manifest.file_size > 128 * 1024:
                raise ValueError
            manifest_data = archive.read(manifest)
            if b'<!' in manifest_data or b'\x00' in manifest_data:
                raise ValueError
            types = ElementTree.fromstring(manifest_data)
            if not any(
                node.get('PartName') == '/word/document.xml'
                and node.get('ContentType')
                == MIMES['docx'].replace(
                    'wordprocessingml.document', 'wordprocessingml.document.main+xml'
                )
                for node in types
            ):
                raise ValueError
    except (ValueError, OSError, RuntimeError, BadZipFile, ElementTree.ParseError, KeyError) as exc:
        raise ProcessingError(
            'invalid_document',
            'Choose a valid, unencrypted DOCX file within the archive size limits.',
        ) from exc


def read_upload(uploaded_file: UploadFile) -> tuple[str, str, bytes]:
    original = uploaded_file.filename or ''
    safe = secure_filename(original)
    extension = safe.rpartition('.')[2].lower()
    if (
        not safe
        or len(safe) > 240
        or '/' in original
        or '\\' in original
        or '\x00' in original
        or '.' not in safe
        or extension not in MIMES
    ):
        raise ProcessingError(
            'invalid_filename', 'Choose a PDF, DOCX or TXT file with a valid filename.'
        )
    mime = MIMES[extension]
    if (uploaded_file.content_type or '').partition(';')[0].strip().lower() not in {
        mime,
        'application/octet-stream',
        '',
    }:
        raise ProcessingError('invalid_mime', 'The file type does not match its extension.')
    limit = settings()['MAX_CONTENT_LENGTH_MB'] * 1024**2
    data = uploaded_file.file.read(limit + 1)
    if len(data) > limit or not data:
        raise ProcessingError('invalid_size', 'The file is empty or exceeds the upload limit.')
    if extension == 'txt':
        try:
            text = data.decode('utf-8-sig')
            if not text.strip() or any(ord(c) < 32 and c not in '\r\n\t\f' for c in text):
                raise ValueError
            if data.startswith((b'%PDF-', b'PK\x03\x04')):
                raise ValueError
        except ValueError as exc:
            raise ProcessingError(
                'invalid_document', 'Choose a readable UTF-8 plain text file.'
            ) from exc
    elif extension == 'pdf':
        if (
            not data.startswith(b'%PDF-')
            or b'startxref' not in data[-4096:]
            or b'%%EOF' not in data[-1024:]
        ):
            raise ProcessingError('invalid_document', 'Choose a complete PDF file.')
    else:
        _validate_docx(data)
    return safe, mime, data


def extract_stream(stream: BinaryIO, file_type: str) -> str:
    if file_type == 'txt':
        return stream.read().decode('utf-8-sig')
    if file_type == 'pdf':
        from pypdf import PdfReader

        reader = PdfReader(stream)
        if reader.is_encrypted or len(reader.pages) > 1500:
            raise ValueError('Choose an unencrypted PDF with at most 1500 pages.')
        texts = []
        total = 0
        for page in reader.pages:
            value = page.extract_text() or ''
            total += len(value)
            if total > 8_000_000:
                raise ValueError('Extracted PDF text exceeds the ingestion limit.')
            texts.append(value)
        return '\n'.join(texts)
    if file_type == 'docx':
        from docx import Document

        doc = Document(stream)
        return '\n'.join(paragraph.text for paragraph in doc.paragraphs)
    raise ValueError('Unsupported file type.')


def extract_text(file_path: Path, file_type: str) -> str:
    with file_path.open('rb') as stream:
        return extract_stream(stream, file_type)
