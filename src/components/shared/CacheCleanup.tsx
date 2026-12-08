'use client';

import { useEffect } from 'react';

const RELOAD_GUARD_KEY = 'dnp_sw_cleaned_v1';

/**
 * Unregisters any leftover service workers and stale CacheStorage entries
 * from previous site versions so returning visitors immediately load the live Vercel build.
 */
export default function CacheCleanup() {
  useEffect(() => {
    let isCancelled = false;

    async function clearStaleBrowserCache() {
      try {
        let hadLeftoverServiceWorker = false;

        if ('serviceWorker' in navigator) {
          const registrations = await navigator.serviceWorker.getRegistrations();
          if (registrations.length > 0) {
            hadLeftoverServiceWorker = true;
            await Promise.all(registrations.map((registration) => registration.unregister()));
          }
        }

        if ('caches' in window) {
          const cacheKeys = await caches.keys();
          if (cacheKeys.length > 0) {
            await Promise.all(cacheKeys.map((key) => caches.delete(key)));
          }
        }

        if (hadLeftoverServiceWorker && !isCancelled && !sessionStorage.getItem(RELOAD_GUARD_KEY)) {
          sessionStorage.setItem(RELOAD_GUARD_KEY, '1');
          window.location.reload();
        }
      } catch {
        // Ignore storage / serviceWorker access errors in restricted browsing modes
      }
    }

    clearStaleBrowserCache();

    return () => {
      isCancelled = true;
    };
  }, []);

  return null;
}
