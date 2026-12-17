"use client";
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { allowSpeculation, createPrefetchBudget, navigationCandidate, PREFETCH_DELAY_MS, type NetworkHints } from '@/lib/indus-performance-policy';
const within = '[data-indus-navigation-link]';
export default function ViewportResources() {
 const router = useRouter();
 useEffect(() => {
  const budget = createPrefetchBudget();
  let timer: ReturnType<typeof setTimeout> | undefined;
  let pending: HTMLAnchorElement | null = null;
  let warmTimer:ReturnType<typeof setTimeout>|undefined;
  const cancel = () => { if (timer !== undefined) clearTimeout(timer); timer = undefined; pending = null; };
  const canPrefetch = () => process.env.NODE_ENV === 'production' && !document.hidden && document.readyState === 'complete' && allowSpeculation((navigator as Navigator & {connection?: NetworkHints}).connection);
  const stopWarm = () => { if(warmTimer!==undefined)clearTimeout(warmTimer); warmTimer=undefined; window.removeEventListener('load',scheduleWarm); };
  const warm = () => {
   warmTimer=undefined;
   if(!canPrefetch())return;
   // One bounded warm route after load; never load hidden dropdowns or all cards.
   for(const anchor of document.querySelectorAll<HTMLAnchorElement>('a[data-indus-route-warm]')){
    const rect=anchor.getBoundingClientRect(),style=getComputedStyle(anchor);
    if(!rect.width||!rect.height||rect.bottom<=0||rect.top>=window.innerHeight||rect.right<=0||rect.left>=window.innerWidth||style.visibility!=='visible'||style.display==='none')continue;
    if((anchor.target&&anchor.target!=='_self')||anchor.hasAttribute('download'))continue;
    const path=navigationCandidate(anchor.href,location.href);
    if(path&&budget(path,Date.now())){try{router.prefetch(path);}catch{}break;}
   }
  };
  function scheduleWarm(){if(warmTimer===undefined&&process.env.NODE_ENV==='production')warmTimer=setTimeout(warm,1200);}
  const interruptWarm=()=>{cancel();stopWarm();};
  const visibility = () => { document.documentElement.toggleAttribute('data-indus-background-tab', document.hidden); if (document.hidden) interruptWarm(); };
  const anchorFor = (target: EventTarget | null) => {
   const anchor = target instanceof Element ? target.closest<HTMLAnchorElement>('a[href]') : null;
   return anchor && anchor.matches(within) && (!anchor.target || anchor.target === '_self') && !anchor.hasAttribute('download') ? anchor : null;
  };
  const schedule = (anchor: HTMLAnchorElement | null) => {
   if (anchor === pending) return;
   if(anchor)stopWarm();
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
  visibility(); if(document.readyState==='complete')scheduleWarm();else window.addEventListener('load',scheduleWarm,{once:true});
  document.addEventListener('visibilitychange', visibility);
  document.addEventListener('pointerover', over, { passive: true }); document.addEventListener('pointerout', out, { passive: true });
  document.addEventListener('focusin', focus); document.addEventListener('focusout', blur);
  document.addEventListener('pointerdown', interruptWarm, { passive: true });
  document.addEventListener('keydown', stopWarm);
  return () => {
   interruptWarm(); document.removeEventListener('visibilitychange', visibility); document.documentElement.removeAttribute('data-indus-background-tab');
   document.removeEventListener('pointerover', over); document.removeEventListener('pointerout', out);
   document.removeEventListener('focusin', focus); document.removeEventListener('focusout', blur); document.removeEventListener('pointerdown', interruptWarm);
   document.removeEventListener('keydown', stopWarm);
  };
 }, [router]);
 return null;
}
