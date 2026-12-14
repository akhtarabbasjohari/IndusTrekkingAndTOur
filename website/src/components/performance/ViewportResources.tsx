"use client";
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { allowSpeculation, createPrefetchBudget, navigationCandidate, PREFETCH_DELAY_MS, type NetworkHints } from '@/lib/indus-performance-policy';
const within = '.indus-header, [data-indus-shared-card], [data-indus-intent-card]';
export default function ViewportResources() {
 const router = useRouter();
 useEffect(() => {
  const budget = createPrefetchBudget();
  let timer: ReturnType<typeof setTimeout> | undefined;
  let pending: HTMLAnchorElement | null = null;
  const cancel = () => { if (timer !== undefined) clearTimeout(timer); timer = undefined; pending = null; };
  const canPrefetch = () => !document.hidden && document.readyState === 'complete' && allowSpeculation((navigator as Navigator & {connection?: NetworkHints}).connection);
  const visibility = () => { document.documentElement.toggleAttribute('data-indus-background-tab', document.hidden); if (document.hidden) cancel(); };
  const anchorFor = (target: EventTarget | null) => {
   const anchor = target instanceof Element ? target.closest<HTMLAnchorElement>('a[href]') : null;
   return anchor && anchor.closest(within) && (!anchor.target || anchor.target === '_self') && !anchor.hasAttribute('download') ? anchor : null;
  };
  const schedule = (anchor: HTMLAnchorElement | null) => {
   if (anchor === pending) return;
   cancel(); if (!anchor || !canPrefetch()) return;
   const path = navigationCandidate(anchor.href, location.href); if (!path) return;
   pending = anchor;
   timer = setTimeout(() => {
    cancel();
    if (!anchor.isConnected || !canPrefetch() || navigationCandidate(anchor.href, location.href) !== path || !budget(path, Date.now())) return;
    try { router.prefetch(path); } catch { /* Normal link navigation is always available. */ }
   }, PREFETCH_DELAY_MS);
  };
  const over = (event: PointerEvent) => { if (event.pointerType === 'mouse' || event.pointerType === 'pen') schedule(anchorFor(event.target)); };
  const out = (event: PointerEvent) => { if (pending && anchorFor(event.target) === pending && anchorFor(event.relatedTarget) !== pending) cancel(); };
  const focus = (event: FocusEvent) => schedule(anchorFor(event.target));
  const blur = (event: FocusEvent) => { if (pending && anchorFor(event.target) === pending) cancel(); };
  visibility(); document.addEventListener('visibilitychange', visibility);
  document.addEventListener('pointerover', over, { passive: true }); document.addEventListener('pointerout', out, { passive: true });
  document.addEventListener('focusin', focus); document.addEventListener('focusout', blur);
  document.addEventListener('pointerdown', cancel, { passive: true });
  return () => {
   cancel(); document.removeEventListener('visibilitychange', visibility); document.documentElement.removeAttribute('data-indus-background-tab');
   document.removeEventListener('pointerover', over); document.removeEventListener('pointerout', out);
   document.removeEventListener('focusin', focus); document.removeEventListener('focusout', blur); document.removeEventListener('pointerdown', cancel);
  };
 }, [router]);
 return null;
}
