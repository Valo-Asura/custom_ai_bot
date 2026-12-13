import { loadPage } from '../api/pages';
import { useEffect, useState } from 'react';
import { flushSync } from 'react-dom';

const pages = new Set(['/dashboard', '/personality', '/providers', '/upload', '/chat', '/admin']);

function internalLink(event) {
  const link = event.target.closest?.('a[href]');
  if (
    !link ||
    link.origin !== location.origin ||
    link.target ||
    link.hash ||
    link.hasAttribute('download')
  )
    return null;
  return link;
}

export default function usePageNavigation(initial) {
  const [page, setPage] = useState(initial);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let active;
    let warm;
    function clearPrefetch() {
      warm?.controller.abort();
      warm = undefined;
    }
    function prefetch(event) {
      const link = internalLink(event);
      if (
        !link ||
        !['/providers', '/personality'].includes(link.pathname) ||
        link.href === location.href ||
        active ||
        !initial.currentUser
      )
        return;
      if (warm?.url === link.href && warm.expires > Date.now()) return;
      clearPrefetch();
      const controller = new AbortController();
      warm = {
        url: link.href,
        controller,
        expires: Date.now() + 4000,
        data: loadPage(link.href, controller.signal).catch(() => null),
      };
    }
    function nativeNavigation() {
      active?.abort();
      clearPrefetch();
      setLoading(true);
    }
    async function navigate(url, push) {
      active?.abort();
      const prior = warm?.url === url && warm.expires > Date.now() ? warm : null;
      if (!prior) clearPrefetch();
      const controller = prior?.controller || new AbortController();
      active = controller;
      setLoading(true);
      warm = undefined;
      try {
        const cached = prior ? await prior.data : null;
        if (controller.signal.aborted) return;
        const data = cached || (await loadPage(url, controller.signal));
        if (controller.signal.aborted) return;
        if (push) history.pushState(null, '', url);
        document.title = data.title;
        // Commit the form with the URL before moving focus, even on a throttled tab.
        flushSync(() => {
          setPage(data);
          setLoading(false);
        });
        window.scrollTo(0, 0);
        document.querySelector('main')?.focus({ preventScroll: true });
      } catch {
        if (!controller.signal.aborted) location.assign(url);
      } finally {
        if (active === controller) active = undefined;
      }
    }
    function click(event) {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey ||
        event.metaKey
      )
        return;
      const link = internalLink(event);
      if (!link) return;
      if (!initial.currentUser || !pages.has(link.pathname)) return nativeNavigation();
      event.preventDefault();
      if (link.href !== location.href) navigate(link.href, true);
      else reset();
    }
    function submit(event) {
      if (!event.defaultPrevented && !event.target.target) nativeNavigation();
    }
    function back() {
      if (pages.has(location.pathname)) navigate(location.href, false);
      else location.reload();
    }
    function reset() {
      active?.abort();
      active = undefined;
      clearPrefetch();
      setLoading(false);
    }
    const handlers = {
      click,
      submit,
      pointerover: prefetch,
      focusin: prefetch,
      popstate: back,
      pageshow: reset,
      pagehide: reset,
    };
    document.addEventListener('visibilitychange', clearPrefetch);
    for (const [name, handler] of Object.entries(handlers)) window.addEventListener(name, handler);
    return () => {
      active?.abort();
      clearPrefetch();
      document.removeEventListener('visibilitychange', clearPrefetch);
      for (const [name, handler] of Object.entries(handlers))
        window.removeEventListener(name, handler);
    };
  }, [initial]);
  return [page, loading];
}
