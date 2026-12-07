export function trackFormConversion() {
  try {
    window.gtag?.('event', 'conversion', {
      send_to: 'AW-18358094035/N0qBCNLW1_wcENOR6bFE',
    });
  } catch {
    // A tracking error must not change the outcome of a confirmed submission.
  }
}
