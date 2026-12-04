// The Renuvia website's signed-in pages: renuvia.app/account (members) and renuvia.app/admin (the owner hub).
// Same server, same sign-in and same look as the app, laid out for a laptop: a side menu on the left and the page beside
// it (on a phone the menu sits above the page). Each page's code loads only when it's opened (portal.js, hub.js).
import { useEffect } from '../vendor/preact-htm.js';
import { html, haptic } from './ui.js';
import * as A from './api.js';


// The hub is for a laptop or computer only: not phones or iPads (it's a dense finance screen). Phones and Android
// tablets say so in their browser name; an iPad calls itself a Mac, so it's told apart by its touch screen (Macs have
// none). A screen under 1000 points wide (a small window, or a phone that hid its name) gets the message too.
export function onComputer() {
  const ua = navigator.userAgent;
  if (/iPhone|iPad|iPod|Android|Mobile|Silk|Kindle|PlayBook|BlackBerry/i.test(ua)) return false;
  if (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1) return false;
  return Math.max(screen.width, screen.height) >= 1000;
}

// A website lets people zoom and select text (the app itself doesn't): on while one of these pages shows
export function useWebsite(title) {
  useEffect(() => {
    const m = document.querySelector('meta[name=viewport]');
    const was = m?.getAttribute('content');
    m?.setAttribute('content', 'width=device-width, initial-scale=1, viewport-fit=cover');
    const t = document.title;
    document.title = title;
    return () => { if (was) m.setAttribute('content', was); document.title = t; };
  }, []);
}

// The frame: brand, the page's sections (buttons that scroll to them, or switch the page), links out, and the page.
// items: [{ id, label, icon }]; current: the id that's on; pick(id).
export function WebShell({ brand, items, current, pick, links = [], children }) {
  return html`<div class="web">
    <div class="web-in">
      <nav class="web-nav" aria-label=${brand}>
        <a class="web-brand" href="/"><img src="icons/icon-192-v5.png" alt="" width="34" height="34" />${brand}</a>
        <div class="web-menu">
          ${items.map((it) => html`<button key=${it.id} type="button" class=${`web-item ${current === it.id ? 'on' : ''}`} aria-current=${current === it.id ? 'page' : undefined}
            onClick=${() => { haptic(); pick(it.id); }}>${it.icon}<span>${it.label}</span></button>`)}
        </div>
        <div class="web-links">
          ${links.map((l) => (l.href ? html`<a key=${l.label} class="web-link" href=${l.href}>${l.label}</a>`
            : html`<button key=${l.label} type="button" class="web-link" onClick=${l.onClick}>${l.label}</button>`))}
        </div>
      </nav>
      <main class="web-main">${children}</main>
    </div>
  </div>`;
}

// Sign Out on the website: back to renuvia.app's front page afterwards
export async function webSignOut() {
  haptic();
  try { await A.logout(); } catch { /* signed out on this device anyway */ }
  location.href = '/';
}
