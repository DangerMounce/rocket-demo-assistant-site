export function track(eventName, payload = {}) {
  if (typeof window === 'undefined') return;

  if (typeof window.gtag === 'function') {
    window.gtag('event', eventName, payload);
    return;
  }

  if (typeof window.plausible === 'function') {
    window.plausible(eventName, { props: payload });
    return;
  }

  if (import.meta.env.DEV) {
    console.info('[analytics]', eventName, payload);
  }
}
