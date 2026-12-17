// Shared, bounded policy for optional work. No changes to published-media authorization.
export const NEAR_VIEWPORT_MARGIN = '300px 0px';
export const PREFETCH_DELAY_MS = 100;
export type NetworkHints = { saveData?: boolean; effectiveType?: string };
export function allowSpeculation(connection?: NetworkHints) {
  return !connection?.saveData && !['slow-2g','2g','3g'].includes(connection?.effectiveType ?? '');
}
export function navigationCandidate(href: string, current: string): string | null {
  try {
    const here = new URL(current), next = new URL(href, here);
    if (next.origin !== here.origin || next.search || next.hash || next.username || next.password) return null;
    const path = next.pathname.replace(/\/$/, '') || '/';
    if (path === (here.pathname.replace(/\/$/, '') || '/') || path === '/journeys/custom') return null;
    // Only published-facing navigation and adventure routes. Never API, account or form URLs.
    if (!/^\/(?:$|about-us$|contact$|faq$|guest-reviews$|saved-adventures$|privacy-policy$|terms-and-conditions$|destinations$|destinations\/compare$|(?:trekking|expeditions|climbing|journeys|blogs|travel-essentials)(?:\/[a-z0-9-]+)?$|destinations\/(?:trekking|expeditions|climbing|journeys)\/[a-z0-9-]+$)/.test(path)) return null;
    return path;
  } catch { return null; }
}
export function createPrefetchBudget(limit = 4, windowMs = 30_000, repeatMs = 60_000) {
  const recent = new Map<string, number>();
  let starts: number[] = [];
  return (path: string, now: number) => {
    for (const [key, at] of recent) if (now - at >= repeatMs) recent.delete(key);
    starts = starts.filter(at => now - at < windowMs);
    if (recent.has(path) || starts.length >= limit) return false;
    recent.set(path, now); starts.push(now); return true;
  };
}
