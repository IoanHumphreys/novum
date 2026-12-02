// Day One (one photo a day, made into a time-lapse) was removed in v131. Photos people saved stay on their phone
// (IndexedDB 'renuvia-dayone'), unseen. This is kept so deleting the account or a fresh start still clears them.
import * as A from './api.js';

const DB = 'renuvia-dayone';
const uid = () => A.getSession()?.user?.id || 'local';

export async function clearDayOne() {
  if (typeof indexedDB === 'undefined') return;
  try {
    const d = await new Promise((ok, no) => {
      const r = indexedDB.open(DB, 1);
      r.onupgradeneeded = () => { r.result.createObjectStore('full', { keyPath: 'key' }); r.result.createObjectStore('thumbs', { keyPath: 'key' }); };
      r.onsuccess = () => ok(r.result);
      r.onerror = () => no(r.error);
    });
    const range = IDBKeyRange.bound(`${uid()}:`, `${uid()}:￿`);
    await new Promise((ok) => {
      const t = d.transaction(['full', 'thumbs'], 'readwrite');
      t.objectStore('full').delete(range); t.objectStore('thumbs').delete(range);
      t.oncomplete = ok; t.onerror = ok; t.onabort = ok;
    });
    d.close();
  } catch { /* nothing stored */ }
}
