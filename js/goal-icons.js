// Goal icons: drawn by Lucide (https://lucide.dev), copied unchanged from lucide-static 1.83.0.
// ISC licence, © Lucide Icons and Contributors; some shapes derive from Feather (MIT, © Cole Bemis).
// The full licence texts are in THIRD-PARTY-NOTICES.txt and credited in the app under Credits & licences.
// Generated from the package's SVG files: each goal stores the icon key (g.icon) plus a matching emoji (g.emoji),
// which notifications use because they can only show text.
import { html, Icon } from './ui.js';

const L = (body) => html`<svg class="ic gi" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;

export const GOAL_ICONS = [
  { k: 'target', e: '🎯', l: 'Target', s: () => L(html`<circle cx="12" cy="12" r="10" /><circle cx="12" cy="12" r="6" /><circle cx="12" cy="12" r="2" />`) },
  { k: 'dumbbell', e: '🏋️', l: 'Weights', s: () => L(html`<path d="M17.596 12.768a2 2 0 1 0 2.829-2.829l-1.768-1.767a2 2 0 0 0 2.828-2.829l-2.828-2.828a2 2 0 0 0-2.829 2.828l-1.767-1.768a2 2 0 1 0-2.829 2.829z" /><path d="m2.5 21.5 1.4-1.4" /><path d="m20.1 3.9 1.4-1.4" /><path d="M5.343 21.485a2 2 0 1 0 2.829-2.828l1.767 1.768a2 2 0 1 0 2.829-2.829l-6.364-6.364a2 2 0 1 0-2.829 2.829l1.768 1.767a2 2 0 0 0-2.828 2.829z" /><path d="m9.6 14.4 4.8-4.8" />`) },
  { k: 'footprints', e: '🏃', l: 'Running', s: () => L(html`<path d="M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0Z" /><path d="M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0Z" /><path d="M16 17h4" /><path d="M4 13h4" />`) },
  { k: 'bike', e: '🚴', l: 'Cycling', s: () => L(html`<circle cx="18.5" cy="17.5" r="3.5" /><circle cx="5.5" cy="17.5" r="3.5" /><circle cx="15" cy="5" r="1" /><path d="M12 17.5V14l-3-3 4-3 2 3h2" />`) },
  { k: 'waves', e: '🏊', l: 'Swimming', s: () => L(html`<path d="M2 12q2.5 2 5 0t5 0 5 0 5 0" /><path d="M2 19q2.5 2 5 0t5 0 5 0 5 0" /><path d="M2 5q2.5 2 5 0t5 0 5 0 5 0" />`) },
  { k: 'mountain', e: '⛰️', l: 'Hiking', s: () => L(html`<path d="m8 3 4 8 5-5 5 15H2L8 3z" />`) },
  { k: 'heart-pulse', e: '❤️', l: 'Health', s: () => L(html`<path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" /><path d="M3.22 13H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27" />`) },
  { k: 'weight', e: '⚖️', l: 'Weight', s: () => L(html`<circle cx="12" cy="5" r="3" /><path d="M6.5 8a2 2 0 0 0-1.905 1.46L2.1 18.5A2 2 0 0 0 4 21h16a2 2 0 0 0 1.925-2.54L19.4 9.5A2 2 0 0 0 17.48 8Z" />`) },
  { k: 'droplet', e: '💧', l: 'Water', s: () => L(html`<path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z" />`) },
  { k: 'bed', e: '😴', l: 'Sleep', s: () => L(html`<path d="M2 4v16" /><path d="M2 8h18a2 2 0 0 1 2 2v10" /><path d="M2 17h20" /><path d="M6 8v9" />`) },
  { k: 'moon', e: '🌙', l: 'Night', s: () => L(html`<path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401" />`) },
  { k: 'sun', e: '☀️', l: 'Morning', s: () => L(html`<circle cx="12" cy="12" r="4" /><path d="M12 2v2" /><path d="M12 20v2" /><path d="m4.93 4.93 1.41 1.41" /><path d="m17.66 17.66 1.41 1.41" /><path d="M2 12h2" /><path d="M20 12h2" /><path d="m6.34 17.66-1.41 1.41" /><path d="m19.07 4.93-1.41 1.41" />`) },
  { k: 'alarm-clock', e: '⏰', l: 'Wake up', s: () => L(html`<circle cx="12" cy="13" r="8" /><path d="M12 9v4l2 2" /><path d="M5 3 2 6" /><path d="m22 6-3-3" /><path d="M6.38 18.7 4 21" /><path d="M17.64 18.67 20 21" />`) },
  { k: 'salad', e: '🥗', l: 'Eat well', s: () => L(html`<path d="M19.496 12a2.5 2.5 0 00.399-2.214A2 2 0 0020.32 6.5 2 2 0 0019 3a2 2 0 00-1.5.68 2 2 0 00-3.287.424 2.5 2.5 0 00-3.189 2.06A3 3 0 0012 12l4-4" /><path d="M4 12a1 1 0 00-.99 1.133A9 9 0 0012 21a9 9 0 008.99-7.867A1 1 0 0020 12z" /><path d="M7 21h10" /><path d="M9.85 6.907A3.5 3.5 0 005.05 12" />`) },
  { k: 'apple', e: '🍎', l: 'Fruit', s: () => L(html`<path d="M12 6.528V3a1 1 0 0 1 1-1h0" /><path d="M18.237 21A15 15 0 0 0 22 11a6 6 0 0 0-10-4.472A6 6 0 0 0 2 11a15.1 15.1 0 0 0 3.763 10 3 3 0 0 0 3.648.648 5.5 5.5 0 0 1 5.178 0A3 3 0 0 0 18.237 21" />`) },
  { k: 'utensils', e: '🍽️', l: 'Meals', s: () => L(html`<path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2" /><path d="M7 2v20" /><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7" />`) },
  { k: 'coffee', e: '☕', l: 'Coffee', s: () => L(html`<path d="M10 2v2" /><path d="M14 2v2" /><path d="M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1" /><path d="M6 2v2" />`) },
  { k: 'cup-soda', e: '🥤', l: 'Shake', s: () => L(html`<path d="m6 8 1.75 12.28a2 2 0 0 0 2 1.72h4.54a2 2 0 0 0 2-1.72L18 8" /><path d="M5 8h14" /><path d="M7 15a6.47 6.47 0 0 1 5 0 6.47 6.47 0 0 0 5 0" /><path d="m12 8 1-6h2" />`) },
  { k: 'pill', e: '💊', l: 'Supplements', s: () => L(html`<path d="m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7Z" /><path d="m8.5 8.5 7 7" />`) },
  { k: 'cigarette-off', e: '🚭', l: 'No smoking', s: () => L(html`<path d="M12 12H3a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1h13" /><path d="M18 8c0-2.5-2-2.5-2-5" /><path d="m2 2 20 20" /><path d="M21 12a1 1 0 0 1 1 1v2a1 1 0 0 1-.5.866" /><path d="M22 8c0-2.5-2-2.5-2-5" /><path d="M7 12v4" />`) },
  { k: 'wine-off', e: '🍺', l: 'No alcohol', s: () => L(html`<path d="M8 22h8" /><path d="M7 10h3m7 0h-1.343" /><path d="M12 15v7" /><path d="M7.307 7.307A12.33 12.33 0 0 0 7 10a5 5 0 0 0 7.391 4.391M8.638 2.981C8.75 2.668 8.872 2.34 9 2h6c1.5 4 2 6 2 8 0 .407-.05.809-.145 1.198" /><line x1="2" x2="22" y1="2" y2="22" />`) },
  { k: 'wind', e: '💨', l: 'Breathe', s: () => L(html`<path d="M12.8 19.6A2 2 0 1 0 14 16H2" /><path d="M17.5 8a2.5 2.5 0 1 1 2 4H2" /><path d="M9.8 4.4A2 2 0 1 1 11 8H2" />`) },
  { k: 'leaf', e: '🌿', l: 'Leaf', s: () => L(html`<path d="M11 20a10 10 0 0010-10 25.9 25.9 0 00-1.04-7.281 1 1 0 00-1.755-.325C15.833 5.5 13 5.5 9.8 6.1A7 7 0 0011 20" /><path d="M2 21a5 5 0 012.911-4.544C7.613 15.212 8.351 15.24 11 13" />`) },
  { k: 'sprout', e: '🌱', l: 'Grow', s: () => L(html`<path d="M14 9.536V7a4 4 0 0 1 4-4h1.5a.5.5 0 0 1 .5.5V5a4 4 0 0 1-4 4 4 4 0 0 0-4 4c0 2 1 3 1 5a5 5 0 0 1-1 3" /><path d="M4 9a5 5 0 0 1 8 4 5 5 0 0 1-8-4" /><path d="M5 21h14" />`) },
  { k: 'trees', e: '🌳', l: 'Outdoors', s: () => L(html`<path d="M10 10v.2A3 3 0 0 1 8.9 16H5a3 3 0 0 1-1-5.8V10a3 3 0 0 1 6 0Z" /><path d="M7 16v6" /><path d="M13 19v3" /><path d="M12 19h8.3a1 1 0 0 0 .7-1.7L18 14h.3a1 1 0 0 0 .7-1.7L16 9h.2a1 1 0 0 0 .8-1.7L13 3l-1.4 1.5" />`) },
  { k: 'piggy-bank', e: '💷', l: 'Save', s: () => L(html`<path d="M11 17h3v2a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1v-3a3.16 3.16 0 0 0 2-2h1a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1h-1a5 5 0 0 0-2-4V3a4 4 0 0 0-3.2 1.6l-.3.4H11a6 6 0 0 0-6 6v1a5 5 0 0 0 2 4v3a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1z" /><path d="M16 10h.01" /><path d="M2 8v1a2 2 0 0 0 2 2h1" />`) },
  { k: 'wallet', e: '👛', l: 'Spending', s: () => L(html`<path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1" /><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4" />`) },
  { k: 'landmark', e: '🏦', l: 'Bank', s: () => L(html`<path d="M10 18v-7" /><path d="M11.119 2.205a2 2 0 0 1 1.762 0l7.84 3.846A.5.5 0 0 1 20.5 7h-17a.5.5 0 0 1-.22-.949z" /><path d="M14 18v-7" /><path d="M18 18v-7" /><path d="M3 22h18" /><path d="M6 18v-7" />`) },
  { k: 'briefcase', e: '💼', l: 'Work', s: () => L(html`<path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" /><rect width="20" height="14" x="2" y="6" rx="2" />`) },
  { k: 'book-open', e: '📖', l: 'Study', s: () => L(html`<path d="M12 5v16" /><path d="M20.001 19A2 2 0 0022 17V5a2 2 0 00-1.999-2L16 3.002A5 5 0 0012 5a5 5 0 00-4-2H4a2 2 0 00-2 2v12a2 2 0 001.999 2H8a5 5 0 014 2 5 5 0 014-2z" />`) },
  { k: 'book', e: '📚', l: 'Books', s: () => L(html`<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />`) },
  { k: 'graduation-cap', e: '🎓', l: 'Exams', s: () => L(html`<path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z" /><path d="M22 10v6" /><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5" />`) },
  { k: 'brain', e: '🧠', l: 'Mind', s: () => L(html`<path d="M12 18V5" /><path d="M15 13a4.17 4.17 0 01-3-4 4.17 4.17 0 01-3 4" /><path d="M17.707 6.294A3 3 0 1012 5a3 3 0 10-5.707 1.294" /><path d="M17.996 5.125a4 4 0 012.526 5.77" /><path d="M18 18a4 4 0 002-7.465" /><path d="M19.967 17.482a4 4 0 11-7.967.517 4 4 0 11-7.967-.517" /><path d="M6 18a4 4 0 01-2-7.465" /><path d="M6.004 5.125a4 4 0 00-2.526 5.77" />`) },
  { k: 'pen-line', e: '✍️', l: 'Write', s: () => L(html`<path d="M13 21h8" /><path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z" />`) },
  { k: 'languages', e: '🗣️', l: 'Language', s: () => L(html`<path d="m5 8 6 6" /><path d="m4 14 6-6 2-3" /><path d="M2 5h12" /><path d="M7 2h1" /><path d="m22 22-5-10-5 10" /><path d="M14 18h6" />`) },
  { k: 'code', e: '💻', l: 'Code', s: () => L(html`<path d="m16 18 6-6-6-6" /><path d="m8 6-6 6 6 6" />`) },
  { k: 'music', e: '🎵', l: 'Music', s: () => L(html`<path d="M21 16V3a1 1 0 0 0-1.28-.96l-10 2.917a1 1 0 0 0-.72.96V19" /><circle cx="18" cy="16" r="3" /><circle cx="6" cy="19" r="3" />`) },
  { k: 'guitar', e: '🎸', l: 'Guitar', s: () => L(html`<path d="m11.9 12.1 4.514-4.514" /><path d="M20.1 2.3a1 1 0 0 0-1.4 0l-1.114 1.114A2 2 0 0 0 17 4.828v1.344a2 2 0 0 1-.586 1.414A2 2 0 0 1 17.828 7h1.344a2 2 0 0 0 1.414-.586L21.7 5.3a1 1 0 0 0 0-1.4z" /><path d="m6 16 2 2" /><path d="M8.23 9.85A3 3 0 0 1 11 8a5 5 0 0 1 5 5 3 3 0 0 1-1.85 2.77l-.92.38A2 2 0 0 0 12 18a4 4 0 0 1-4 4 6 6 0 0 1-6-6 4 4 0 0 1 4-4 2 2 0 0 0 1.85-1.23z" />`) },
  { k: 'palette', e: '🎨', l: 'Art', s: () => L(html`<path d="M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z" /><circle cx="13.5" cy="6.5" r=".5" fill="currentColor" /><circle cx="17.5" cy="10.5" r=".5" fill="currentColor" /><circle cx="6.5" cy="12.5" r=".5" fill="currentColor" /><circle cx="8.5" cy="7.5" r=".5" fill="currentColor" />`) },
  { k: 'camera', e: '📷', l: 'Photos', s: () => L(html`<path d="M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z" /><circle cx="12" cy="13" r="3" />`) },
  { k: 'gamepad-2', e: '🎮', l: 'Gaming', s: () => L(html`<line x1="6" x2="10" y1="11" y2="11" /><line x1="8" x2="8" y1="9" y2="13" /><line x1="15" x2="15.01" y1="12" y2="12" /><line x1="18" x2="18.01" y1="10" y2="10" /><path d="M17.32 5H6.68a4 4 0 0 0-3.978 3.59c-.006.052-.01.101-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258-.007-.05-.011-.1-.017-.151A4 4 0 0 0 17.32 5z" />`) },
  { k: 'sparkles', e: '✨', l: 'Tidy', s: () => L(html`<path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z" /><path d="M20 2v4" /><path d="M22 4h-4" /><circle cx="4" cy="20" r="2" />`) },
  { k: 'house', e: '🏠', l: 'Home', s: () => L(html`<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" /><path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />`) },
  { k: 'dog', e: '🐶', l: 'Pets', s: () => L(html`<path d="M11.25 16.25h1.5L12 17z" /><path d="M16 14v.5" /><path d="M4.42 11.247A13.152 13.152 0 0 0 4 14.556C4 18.728 7.582 21 12 21s8-2.272 8-6.444a11.702 11.702 0 0 0-.493-3.309" /><path d="M8 14v.5" /><path d="M8.5 8.5c-.384 1.05-1.083 2.028-2.344 2.5-1.931.722-3.576-.297-3.656-1-.113-.994 1.177-6.53 4-7 1.923-.321 3.651.845 3.651 2.235A7.497 7.497 0 0 1 14 5.277c0-1.39 1.844-2.598 3.767-2.277 2.823.47 4.113 6.006 4 7-.08.703-1.725 1.722-3.656 1-1.261-.472-1.855-1.45-2.239-2.5" />`) },
  { k: 'users', e: '👥', l: 'People', s: () => L(html`<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><path d="M16 3.128a4 4 0 0 1 0 7.744" /><path d="M22 21v-2a4 4 0 0 0-3-3.87" /><circle cx="9" cy="7" r="4" />`) },
  { k: 'smile', e: '😊', l: 'Mood', s: () => L(html`<path d="M15 10V9" /><path d="M16.472 15a6 6 0 01-8.943 0" /><path d="M9 10V9" /><circle cx="12" cy="12" r="10" />`) },
  { k: 'heart', e: '💙', l: 'Love', s: () => L(html`<path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />`) },
  { k: 'shield-check', e: '🛡️', l: 'Stay strong', s: () => L(html`<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" /><path d="m9 12 2 2 4-4" />`) },
  { k: 'flame', e: '🔥', l: 'Streak', s: () => L(html`<path d="M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4" />`) },
  { k: 'zap', e: '⚡', l: 'Energy', s: () => L(html`<path d="M15.914 4a1.5 1.5 0 00-2.474-1.561l-9 9A1.5 1.5 0 005.5 14h4.002a.5.5 0 01.471.666L8.086 20a1.5 1.5 0 002.475 1.56l9-9A1.5 1.5 0 0018.5 10h-3.997a.5.5 0 01-.472-.667z" />`) },
  { k: 'star', e: '⭐', l: 'Star', s: () => L(html`<path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />`) },
  { k: 'trophy', e: '🏆', l: 'Win', s: () => L(html`<path d="M10 14.66V17a1 1 0 0 1-1 1 2 2 0 0 0-2 2v2" /><path d="M14 14.66V17a1 1 0 0 0 1 1 2 2 0 0 1 2 2v2" /><path d="M17.916 10H19.5A2.5 2.5 0 0 0 22 7.5V5a1 1 0 0 0-1-1h-3" /><path d="M4 22h16" /><path d="M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z" /><path d="M6.084 10H4.5A2.5 2.5 0 0 1 2 7.5V5a1 1 0 0 1 1-1h3" />`) },
  { k: 'plane', e: '✈️', l: 'Travel', s: () => L(html`<path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z" />`) },
  { k: 'tent', e: '⛺', l: 'Adventure', s: () => L(html`<path d="M3.5 21 14 3" /><path d="M20.5 21 10 3" /><path d="M15.5 21 12 15l-3.5 6" /><path d="M2 21h20" />`) },
];
const BY_KEY = Object.fromEntries(GOAL_ICONS.map((x) => [x.k, x]));

// Goals made before icons existed keep their emoji; common ones show as the matching icon
const FROM_EMOJI = {
  '🎯': 'target', '💪': 'dumbbell', '🏋️': 'dumbbell', '🏃': 'footprints', '🚴': 'bike', '🧘': 'heart-pulse', '💧': 'droplet', '😴': 'bed',
  '🥗': 'salad', '🍎': 'apple', '💷': 'piggy-bank', '🏦': 'landmark', '📚': 'book', '📖': 'book-open', '🎓': 'graduation-cap', '🧠': 'brain',
  '✍️': 'pen-line', '🎸': 'guitar', '🧹': 'sparkles', '☀️': 'sun', '🌙': 'moon', '❤️': 'heart', '🔥': 'flame', '⭐': 'star', '🏆': 'trophy',
  '✈️': 'plane', '💨': 'wind', '🌿': 'leaf',
};
export const iconFor = (g) => BY_KEY[g?.icon] || BY_KEY[FROM_EMOJI[g?.emoji]] || null;

// The goal's icon (a target if it has no matching icon: no emoji on screen, see DESIGN.md)
export function GoalIcon({ g }) {
  return (iconFor(g) || BY_KEY.target).s();
}

// A line icon by name: a Lucide key above, or 'ui:name' for the app's own icons (Icon in ui.js)
export const lineIcon = (k) => (k?.startsWith('ui:') ? (Icon[k.slice(3)] || Icon.sparkle)() : (BY_KEY[k] || BY_KEY.sparkles).s());
// The line icon to draw in place of an emoji. Data keeps its emoji (notifications can only show text); screens show
// these instead (DESIGN.md: no emoji on screen). Anything not listed becomes sparkles.
const EMOJI_ICON = {
  '💧': 'droplet', '💙': 'heart', '❤️': 'heart', '🤍': 'heart', '💌': 'ui:mail', '✉️': 'ui:mail', '📬': 'ui:mail', '📥': 'ui:mail',
  '👤': 'ui:person', '👥': 'users', '🤝': 'users', '🌍': 'users', '👀': 'ui:eye', '👋': 'smile', '🙂': 'smile', '😊': 'smile',
  '🎲': 'ui:refresh', '🔁': 'ui:refresh', '💷': 'piggy-bank', '🪙': 'piggy-bank', '💰': 'piggy-bank', '💳': 'wallet', '💎': 'sparkles',
  '✍️': 'pen-line', '📓': 'book', '📖': 'book-open', '🔥': 'flame', '💪': 'dumbbell', '🏋️': 'dumbbell', '🏃': 'footprints',
  '🧩': 'gamepad-2', '🎮': 'gamepad-2', '🎉': 'sparkles', '✨': 'sparkles', '🌟': 'star', '⭐': 'star', '💯': 'star', '🎂': 'star',
  '📱': 'ui:phone', '📲': 'ui:phone', '🔔': 'ui:bell', '⚡': 'zap', '🚀': 'zap', '🔒': 'ui:lock', '🔐': 'ui:key', '🔑': 'ui:key',
  '🫁': 'wind', '💨': 'wind', '🌬️': 'wind', '⛈️': 'wind', '🎙️': 'ui:mic', '🧭': 'ui:compass', '📅': 'ui:calendar', '🗓️': 'ui:calendar',
  '🌱': 'sprout', '🌿': 'leaf', '🍃': 'leaf', '🏅': 'ui:medal', '🏆': 'trophy', '👑': 'trophy', '🛡️': 'ui:shield', '📏': 'ui:ruler',
  '⚖️': 'ui:scale', '🚪': 'sprout', '🎨': 'palette', '🍔': 'utensils', '🍽️': 'utensils', '🌗': 'moon', '🌙': 'moon', '😴': 'bed',
  '🌊': 'waves', '🎯': 'target', '🏷️': 'target', '👆': 'target', '📉': 'ui:pulse', '📈': 'ui:pulse', '🟢': 'ui:pulse',
  '🤖': 'ui:shield', '⚠️': 'ui:alert', '🚩': 'ui:alert', '⛔': 'ui:alert', '❌': 'ui:alert', '✅': 'ui:check', '💾': 'ui:download',
  '➕': 'ui:plus', '🔎': 'ui:search', '📤': 'ui:share', '🏠': 'house', '💬': 'smile', '🧠': 'brain', '☕': 'coffee', '🚬': 'cigarette-off',
  '🍺': 'wine-off', '🍷': 'wine-off', '🥃': 'wine-off', '🧘': 'brain', '🩸': 'heart-pulse', '🩺': 'shield-check', '👃': 'sparkles', '💭': 'moon', '😮‍💨': 'wind', '😮': 'wind',
};
export const emojiIcon = (e) => lineIcon(EMOJI_ICON[e] || FROM_EMOJI[e] || 'sparkles');
