import { NEAR_VIEWPORT_MARGIN } from '@/lib/indus-performance-policy';
// One observer shared by images and deferred sections. Each activation runs once.
const jobs = new Map<Element, () => void>();
let observer: IntersectionObserver | undefined;
export function observeNearViewport(element: Element, activate: () => void, fallback = true) {
  if (typeof IntersectionObserver === 'undefined') {
    if (fallback) activate();
    return () => {};
  }
  if (!observer) {
   const shared = new IntersectionObserver(entries => {
    if (observer !== shared) return;
    for (const entry of entries) {
      if (!entry.isIntersecting || !entry.target.isConnected || !entry.target.getClientRects().length) continue;
      const job = jobs.get(entry.target);
      jobs.delete(entry.target); shared.unobserve(entry.target);
      job?.();
    }
    if (!jobs.size && observer === shared) { shared.disconnect(); observer = undefined; }
   }, { rootMargin: NEAR_VIEWPORT_MARGIN });
   observer = shared;
  }
  jobs.set(element, activate);
  observer.observe(element);
  return () => {
    if (jobs.get(element) !== activate) return;
    jobs.delete(element); observer?.unobserve(element);
    if (!jobs.size) { observer?.disconnect(); observer = undefined; }
  };
}
