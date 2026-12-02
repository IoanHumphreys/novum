// The note shown when someone's saved data is getting full (Profile from 70%) or over the limit (Home and Profile).
// Over the limit, the server refuses the save, so new changes stay on this phone only until space is freed.
import { html } from './ui.js';
import { dataFull } from './sync.js';

const openHistory = () => { try { sessionStorage.setItem('renuPage', 'history'); } catch { /* blocked */ } location.hash = '#bot'; };

export function DataFullNote({ from = 0.7 }) {
  const f = dataFull();
  if (f <= from) return null;
  const over = f >= 1;
  return html`<section class="group"><div class=${`card pad data-full ${over ? 'over' : ''}`}>
    <b>${over ? 'Your latest changes aren’t backed up' : `Your saved data is ${Math.round(f * 100)}% full`}</b>
    <p>${over
      ? 'Your saved data has reached its size limit, so new changes are only on this phone for now. Free up space and they’ll back up straight away.'
      : 'Renuvia keeps your data in one encrypted save with a size limit. To make room, delete old chats in Renu’s History. Nothing is lost until you choose.'}</p>
    <button class="btn sm data-full-btn" onClick=${openHistory}>Free Up Space</button>
  </div></section>`;
}
