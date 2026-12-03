// Nudge ticks from a notification's Done button (Android). The offline helper (sw.js) can't change the app's data,
// so it leaves each tick ({ id, day }) in a small cache and tells any open app. The app applies them here: when it
// opens, when it comes back to the front, and straight away if it's open when Done is tapped.
import * as S from '../store.js';

const PENDING = 'renuvia-pending';
const KEY = 'pending/nudge-ticks.json';

export async function applyPendingTicks() {
  if (!('caches' in window)) return 0;
  let list = [];
  try {
    const c = await caches.open(PENDING);
    const r = await c.match(KEY);
    if (!r) return 0;
    list = await r.json().catch(() => []);
    await c.delete(KEY);
  } catch { return 0; }
  let n = 0;
  S.update((d) => {
    for (const t of Array.isArray(list) ? list : []) {
      const x = (d.fitness.nudges || []).find((y) => y.id === t?.id);
      if (!x || !/^\d{4}-\d{2}-\d{2}$/.test(t.day || '')) continue;
      const goal = Math.max(1, x.times?.length || 0);
      x.log = x.log || {};
      if ((x.log[t.day] || 0) < goal) { x.log[t.day] = (x.log[t.day] || 0) + 1; n++; }
    }
  });
  return n;
}

let watching = false;
export function watchPendingTicks() {
  applyPendingTicks();
  if (watching) return;
  watching = true;
  navigator.serviceWorker?.addEventListener('message', (e) => { if (e.data?.nudgeTicks) applyPendingTicks(); });
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') applyPendingTicks(); });
}
