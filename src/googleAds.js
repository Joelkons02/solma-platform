export function trackFormConversion() {
  try {
    window.gtag?.('event', 'conversion', {
      send_to: 'AW-18358094035/N0qBCNLW1_wcENOR6bFE',
    });
  } catch {
    // A tracking error must not change the outcome of a confirmed submission.
  }
}

function trackPageView() {
  try {
    window.gtag?.('event', 'conversion', {
      send_to: 'AW-18358094035/5FOpCKvh6MYdENOR6bFE',
      value: 1.0,
      currency: 'USD',
    });
  } catch {
    // A tracking error must not interfere with navigation.
  }
}

export function trackPageNavigation() {
  const { history, location, navigation } = window;
  const readPath = () => location.pathname.replace(/\/$/, '').replace(/\.html$/, '').replace(/^\/index$/, '') || '/';
  // Each HTML entry already records its own initial page view.
  let currentPath = readPath();

  const trackRouteChange = () => {
    const nextPath = readPath();
    if (nextPath === currentPath) return;
    currentPath = nextPath;
    trackPageView();
  };

  if (navigation) {
    navigation.addEventListener('currententrychange', trackRouteChange);
  } else {
    window.addEventListener('popstate', trackRouteChange);
    for (const method of ['pushState', 'replaceState']) {
      const update = history[method];
      history[method] = function (...args) {
        const result = update.apply(this, args);
        trackRouteChange();
        return result;
      };
    }
  }

  window.addEventListener('pageshow', (event) => {
    if (event.persisted) {
      currentPath = readPath();
      trackPageView();
    }
  });
}
