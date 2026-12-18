import { useSyncExternalStore } from 'react';

const NAVIGATE_EVENT = 'portfolio:navigate';

const ROUTES = {
  '/': { name: 'home' },
  '/index.html': { name: 'home' },
  '/album/fotografi': { name: 'album-fotografi' },
  '/album/videografi': { name: 'album-videografi' },
};

export const ALBUM_PATHS = {
  fotografi: '/album/fotografi',
  videografi: '/album/videografi',
};

export function resolveRoute(pathname) {
  const normalized = pathname.length > 1 ? pathname.replace(/\/+$/, '') : '/';
  return ROUTES[normalized] ?? { name: 'not-found' };
}

function subscribe(callback) {
  window.addEventListener('popstate', callback);
  window.addEventListener(NAVIGATE_EVENT, callback);
  return () => {
    window.removeEventListener('popstate', callback);
    window.removeEventListener(NAVIGATE_EVENT, callback);
  };
}

function getSnapshot() {
  return window.location.href;
}

function getServerSnapshot() {
  return 'http://localhost/';
}

export function navigate(to, { replace = false } = {}) {
  const url = new URL(to, window.location.origin);
  const nextUrl = `${url.pathname}${url.search}${url.hash}`;
  const currentUrl = `${window.location.pathname}${window.location.search}${window.location.hash}`;

  if (nextUrl === currentUrl) {
    if (!url.hash) {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    }
    return;
  }

  if (replace) {
    window.history.replaceState(null, '', nextUrl);
  } else {
    window.history.pushState(null, '', nextUrl);
  }
  window.dispatchEvent(new Event(NAVIGATE_EVENT));
}

export function useLocation() {
  const href = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const url = new URL(href);

  return {
    href,
    pathname: url.pathname,
    search: url.search,
    hash: url.hash,
  };
}

export function Link({ to, replace = false, onClick, children, ...rest }) {
  const handleClick = (event) => {
    onClick?.(event);
    if (event.defaultPrevented) return;
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return;
    }
    if (rest.target && rest.target !== '_self') return;
    if (rest.download !== undefined) return;

    const url = new URL(to, window.location.origin);
    if (url.origin !== window.location.origin) return;

    event.preventDefault();
    navigate(to, { replace });
  };

  return (
    <a href={to} {...rest} onClick={handleClick}>
      {children}
    </a>
  );
}
