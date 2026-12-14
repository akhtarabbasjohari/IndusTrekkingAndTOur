// Bounded, process-local acceleration. Strict publication checks remain the default.
type Entry = { bytes: ArrayBuffer; until: number };
type State = { generation: number; entries: Map<string, Entry>; inflight: Map<string, Promise<ArrayBuffer>> };
// Next can bundle the two route handlers separately; share their state within the same Node process.
const runtime = globalThis as typeof globalThis & { __indusPublishedMediaMemoryV1?: State };
const state = runtime.__indusPublishedMediaMemoryV1 ??= { generation: 0, entries: new Map(), inflight: new Map() };
export function publishedMediaGeneration() { return state.generation; }
export function clearPublishedMediaMemory() { state.generation++; state.entries.clear(); state.inflight.clear(); }
export class MediaFailure extends Error { constructor(public status: number) { super('Media unavailable'); } }
export async function publishedMediaBytes(key: string, read: () => Promise<ArrayBuffer>) {
  // A deployment may explicitly accept a maximum 15-second revocation window.
  const seconds = Math.min(15, Math.max(0, Number(process.env.INDUS_PUBLIC_MEDIA_CACHE_SECONDS) || 0));
  const now = Date.now();
  const hit = state.entries.get(key);
  if (seconds && hit && hit.until > now) return hit.bytes;
  state.entries.delete(key);
  const active = state.inflight.get(key);
  if (active) return active;
  if (state.inflight.size >= 32) throw new MediaFailure(503);
  const generation = state.generation;
  const pending = read().then(bytes => {
    if (generation !== state.generation) throw new MediaFailure(503);
    if (seconds) {
      for (const [k, v] of state.entries) if (v.until <= Date.now()) state.entries.delete(k);
      while (state.entries.size >= 32) { const first = state.entries.keys().next().value; if (first === undefined) break; state.entries.delete(first); }
      state.entries.set(key, { bytes, until: Date.now() + seconds * 1000 });
    }
    return bytes;
  });
  state.inflight.set(key, pending);
  try { return await pending; } finally { if (state.inflight.get(key) === pending) state.inflight.delete(key); }
}
