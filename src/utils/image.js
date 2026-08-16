// Responsive image helpers for Unsplash sources.
// The browser picks the best candidate from `srcset` based on viewport + DPR,
// so we only ship the pixels a given device actually needs.

const DEFAULT_WIDTHS = [400, 800, 1200, 1600, 2400];

export function unsplashAtWidth(url, w) {
  if (!url) return url;
  if (url.includes('w=')) return url.replace(/w=\d+/, `w=${w}`);
  return `${url}${url.includes('?') ? '&' : '?'}w=${w}`;
}

export function unsplashSrcSet(url, widths = DEFAULT_WIDTHS) {
  if (!url) return undefined;
  return widths.map((w) => `${unsplashAtWidth(url, w)} ${w}w`).join(', ');
}
