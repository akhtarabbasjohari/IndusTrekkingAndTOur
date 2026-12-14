'use client';
import { useEffect, useRef, useState } from 'react';
import { observeNearViewport } from './near-viewport';
// Keep the real src/srcSet in SSR HTML and native lazy loading as the fallback.
export function useNearImage(early = false) {
  const ref = useRef<HTMLImageElement>(null);
  const [near, setNear] = useState(false);
  useEffect(() => {
    const image = ref.current;
    if (!image || early || near) return;
    return observeNearViewport(image, () => setNear(true), false);
  }, [early, near]);
  return { ref, loading: early || near ? 'eager' as const : 'lazy' as const };
}
