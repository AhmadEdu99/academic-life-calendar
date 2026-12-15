export function registerPwaServiceWorker(): void {
  if (typeof window === 'undefined' || !('serviceWorker' in navigator)) return;

  const cacheLoadedAssets = (sw: ServiceWorker | null) => {
    if (!sw) return;
    const urls = new Set<string>(['/', '/index.html', '/manifest.webmanifest']);
    document.querySelectorAll('script[src], link[rel="stylesheet"][href]').forEach((el) => {
      const raw = el.getAttribute('src') || el.getAttribute('href');
      if (!raw) return;
      try {
        const parsed = new URL(raw, window.location.origin);
        if (parsed.origin === window.location.origin) {
          urls.add(parsed.pathname + parsed.search);
        }
      } catch {
        // Abaikan URL tidak sah
      }
    });
    sw.postMessage({ type: 'CACHE_URLS', urls: Array.from(urls) });
  };

  window.addEventListener('load', () => {
    navigator.serviceWorker
      .register('/sw.js', { scope: '/' })
      .then((reg) => {
        if (reg.active) {
          cacheLoadedAssets(reg.active);
        }
        reg.addEventListener('updatefound', () => {
          const installing = reg.installing;
          if (!installing) return;
          installing.addEventListener('statechange', () => {
            if (installing.state === 'activated') {
              cacheLoadedAssets(reg.active);
            }
          });
        });
      })
      .catch(() => {
        // Senyap pada persekitaran dev/pratinjau yang menyekat SW
      });
  });
}
