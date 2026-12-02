// Renu's small shared pieces: its look, its face (BotAvatar), its background and whether Renu is open to this
// person. Kept apart from tabs/bot.js (the chat) so Home, the tab bar and other screens can show Renu without
// loading the whole chat at start-up.
import { html } from './ui.js';
import * as A from './api.js';

// Avatar presets: a soft glowing orb with a simple face. Placeholder art until Renuvia's own character is ready.
export const LOOKS = [
  { id: 'blue', name: 'Blue', a: '#5AC8FA', b: '#3B9BFF', c: '#1F4FD8' },
  { id: 'mint', name: 'Mint', a: '#7CF2C8', b: '#30D158', c: '#0E8A5F' },
  { id: 'sunset', name: 'Sunset', a: '#FFD27A', b: '#FF9F0A', c: '#E0533D' },
  { id: 'violet', name: 'Violet', a: '#D7B2FF', b: '#A26BFF', c: '#5B33D6' },
  { id: 'rose', name: 'Rose', a: '#FFB3C7', b: '#FF6B95', c: '#C23A6B' },
  { id: 'moon', name: 'Moon', a: '#F2F5FA', b: '#AEB8CC', c: '#5D6880' },
];
export const BGS = [
  { id: 'night', name: 'Night', top: '#0d1a33', bottom: '#04060b' },
  { id: 'ocean', name: 'Ocean', top: '#06303f', bottom: '#03080d' },
  { id: 'forest', name: 'Forest', top: '#0b2a1c', bottom: '#030805' },
  { id: 'plum', name: 'Plum', top: '#2a1238', bottom: '#07040b' },
  { id: 'ember', name: 'Ember', top: '#36170c', bottom: '#0a0504' },
  { id: 'graphite', name: 'Graphite', top: '#1c1f26', bottom: '#050506' },
];
export const lookOf = (id) => LOOKS.find((l) => l.id === id) || LOOKS[0];
export const bgOf = (id) => BGS.find((b) => b.id === id) || BGS[0];

// alive: the face moves on its own (blinks, glances left and right). Thinking: eyes look up to the side and the
// smile becomes a small "o", wherever the avatar is shown.
// Renu's face for each personality role (the Personality cards): focused coach, big-smile friend, calm mentor, cheering
const INK = '#0b1020';
const FACES = {
  coach: html`<path d="M11.5 13l5 1.2M28.5 13l-5 1.2" stroke=${INK} stroke-width="1.8" stroke-linecap="round" /><ellipse cx="14.5" cy="18.5" rx="2.3" ry="2.6" fill=${INK} /><ellipse cx="25.5" cy="18.5" rx="2.3" ry="2.6" fill=${INK} /><path d="M15 26q5 2 10 0" stroke=${INK} stroke-width="2.2" fill="none" stroke-linecap="round" />`,
  friend: html`<ellipse cx="14.5" cy="18" rx="2.4" ry="3.2" fill=${INK} /><ellipse cx="25.5" cy="18" rx="2.4" ry="3.2" fill=${INK} /><path d="M13 24.5q7 6.5 14 0" stroke=${INK} stroke-width="2.2" fill="none" stroke-linecap="round" />`,
  mentor: html`<path d="M11.8 18.6q2.7-2.6 5.4 0M22.8 18.6q2.7-2.6 5.4 0" stroke=${INK} stroke-width="2" fill="none" stroke-linecap="round" /><path d="M15.5 26q4.5 2.8 9 0" stroke=${INK} stroke-width="2.2" fill="none" stroke-linecap="round" />`,
  cheer: html`<ellipse cx="14.5" cy="17" rx="2.4" ry="3.2" fill=${INK} /><ellipse cx="25.5" cy="17" rx="2.4" ry="3.2" fill=${INK} /><path d="M14 23.5h12q-.8 6.5-6 6.5t-6-6.5z" fill=${INK} />`,
};
export function BotAvatar({ look, size = 72, thinking = false, alive = false, face = '' }) {
  const l = lookOf(look);
  if (face && FACES[face] && !thinking) {
    return html`<span class="bot-av" style=${`--a:${l.a};--b:${l.b};--c:${l.c};--size:${size}px`} aria-hidden="true"><svg viewBox="0 0 40 40">${FACES[face]}</svg></span>`;
  }
  return html`<span class="bot-av ${thinking ? 'thinking' : ''} ${alive ? 'alive' : ''}" style=${`--a:${l.a};--b:${l.b};--c:${l.c};--size:${size}px`} aria-hidden="true">
    <svg viewBox="0 0 40 40">
      <g class="bv-eyes"><ellipse class="bv-eye" cx="14.5" cy="18" rx="2.4" ry="3.2" fill="#0b1020" /><ellipse class="bv-eye" cx="25.5" cy="18" rx="2.4" ry="3.2" fill="#0b1020" /></g>
      <path class="bv-smile" d="M14.5 25.5q5.5 4.5 11 0" stroke="#0b1020" stroke-width="2.2" fill="none" stroke-linecap="round" />
      <ellipse class="bv-o" cx="20" cy="27" rx="2" ry="2.3" fill="#0b1020" />
    </svg>
  </span>`;
}

// For now only the owner can use Renu (the server refuses everyone else too); others see "coming soon"
export const renuOpen = () => { const u = A.getSession()?.user; return !!(u?.isAdmin || u?.renu); };
export const bgStyle = (id) => { const g = bgOf(id); return `background:radial-gradient(120% 70% at 50% 0%, ${g.top}, ${g.bottom} 75%)`; };
