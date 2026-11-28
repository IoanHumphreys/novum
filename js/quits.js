// Things you are quitting: add, edit, health timeline and the kind "I slipped" reset.
import { useState, useEffect } from '../vendor/preact-htm.js';
import * as S from './store.js';
import { html, haptic, Icon, Ring, useNow, openSheet, closeAllSheets, SheetBar, Segmented, Group, Field, toast } from './ui.js';
import { HEALTH_NOTE, healthFor, ADDICTIONS, addictionByKind, TRIGGERS, minutesFor, MINUTES_RANGE } from './content.js';
import { openShareSheet, cardFor } from './celebrate.js';
import { DAY, fmtLeft, confirmSheet, milestoneInfo, CostField } from './shared.js';
import { Progress } from './tabs/progress.js';
import { openSos } from './sos.js';

// A name someone types for their own quit starts with a capital: "mushrooms" → "Mushrooms"
export const capQuit = (t) => { const v = t.trim(); return v ? v[0].toUpperCase() + v.slice(1) : v; };

/* ---------- the icon and colour of a quit ---------- */
// Emoji (not drawn icons) so they keep working on share cards, notifications and buddies' screens
export const QUIT_EMOJIS = ['✨', '🍄', '❄️', '💊', '💉', '🌿', '🍃', '💨', '🚬', '🍺', '🍷', '🥃', '🎰', '🎲', '📱', '🎮',
  '💻', '☕', '🥤', '⚡', '🍫', '🍬', '🍔', '🛒', '💳', '🔞', '🧠', '🔥', '🚫', '🌱'];
export const QUIT_COLORS = ['#3B9BFF', '#5AC8FA', '#30D158', '#A2D96A', '#FFD60A', '#FF9F0A', '#FF453A', '#FF375F', '#BF5AF2', '#AC8E68'];
export function QuitLook({ emoji, color, onEmoji, onColor }) {
  const emojis = QUIT_EMOJIS.includes(emoji) ? QUIT_EMOJIS : [emoji, ...QUIT_EMOJIS];
  return html`<div class="ql">
    <div class="ql-grid" role="radiogroup" aria-label="Icon">
      ${emojis.map((e) => html`<button key=${e} role="radio" aria-checked=${e === emoji} class="ql-e ${e === emoji ? 'on' : ''}" style="--c:${color}" onClick=${() => { haptic(6); onEmoji(e); }}>${e}</button>`)}
    </div>
    <div class="ql-cols" role="radiogroup" aria-label="Colour">
      ${QUIT_COLORS.map((c) => html`<button key=${c} role="radio" aria-checked=${c === color} aria-label=${c} class="ql-c ${c === color ? 'on' : ''}" style="--c:${c}" onClick=${() => { haptic(6); onColor(c); }}></button>`)}
    </div>
  </div>`;
}

/* ---------- add an addiction later ---------- */
export function openAddQuit() { openSheet((close) => html`<${AddQuit} close=${close} />`, { tall: true }); }

export function AddQuit({ close }) {
  const s = S.getState();
  const have = new Set(s.quits.map((q) => q.kind));
  // "Something else" can be added as many times as you like; the others once each
  const options = ADDICTIONS.filter((a) => a.custom || !have.has(a.kind));
  const [kind, setKind] = useState(null);
  const [name, setName] = useState('');
  const [start, setStart] = useState(S.toLocalInput(new Date()));
  const [cost, setCost] = useState('');
  const [per, setPer] = useState('month');
  const [emoji, setEmoji] = useState('✨');
  const [color, setColor] = useState('#5AC8FA');
  const a = kind ? addictionByKind(kind) : null;
  const ok = kind && start && (kind !== 'other' || name.trim());
  const save = () => {
    haptic(15);
    S.update((d) => d.quits.push({
      id: kind === 'other' && have.has('other') ? `other-${S.uid()}` : kind, kind, label: kind === 'other' ? capQuit(name).slice(0, 24) : a.label, emoji: kind === 'other' ? emoji : a.emoji, color: kind === 'other' ? color : a.color,
      start, monthly: S.toMonthly(parseFloat(cost) || 0, per), costPer: per, best: 0, resets: [],
    }));
    close();
    toast(`${kind === 'other' ? capQuit(name) : a.label} added`);
  };
  return html`
    <${SheetBar} title="Add something to quit" left=${html`<button class="link" onClick=${close}>Cancel</button>`} right=${html`<button class="link b" disabled=${!ok} onClick=${save}>Add</button>`} />
    <div class="sheet-body">
      <div class="pick-grid">
        ${options.map((o) => html`<button class="pick ${kind === o.kind ? 'on' : ''}" style="--c:${o.color}" onClick=${() => { haptic(); setKind(o.kind); }}>
          <span class="pick-e">${o.emoji}</span><span class="pick-l">${o.label}</span><span class="pick-tick">${Icon.check()}</span></button>`)}
      </div>
      ${kind && html`
        <${Group} header="Details" footer="Quitting soon? Pick a future date and Novum will count down to it.">
          ${kind === 'other' && html`<${Field} label="What is it?"><input placeholder="e.g. Mushrooms, cocaine, social media" autocapitalize="sentences" maxlength="24" value=${name} onInput=${(e) => setName(e.target.value)} /><//>`}
          <${Field} label="Quit at"><input type="datetime-local" value=${start} onInput=${(e) => setStart(e.target.value)} /><//>
          <${CostField} value=${cost} per=${per} onValue=${setCost} onPer=${setPer} />
        <//>
        ${kind === 'other' && html`<${Group} header="Icon and colour" footer="You can change these later in Edit details.">
          <${QuitLook} emoji=${emoji} color=${color} onEmoji=${setEmoji} onColor=${setColor} />
        <//>`}
        <button class="btn btn-primary block big" disabled=${!ok} onClick=${save}>Add</button>`}
    </div>`;
}

// Tapping a quit opens its streak first; the settings live behind "Edit details"
export function openQuitEditor(id) { openSheet((close) => html`<${QuitView} id=${id} close=${close} />`, { tall: true }); }
export function openQuitDetails(id) { openSheet((close) => html`<${QuitEditor} id=${id} close=${close} />`, { tall: true }); }

function QuitView({ id, close }) {
  const [s, setS] = useState(S.getState());
  useEffect(() => S.subscribe(setS), []);
  const now = useNow(30000);
  const q = s.quits.find((x) => x.id === id);
  if (!q) return html`<${SheetBar} title="Removed" right=${html`<button class="link b" onClick=${close}>Done</button>`} />`;
  const elapsed = S.quitElapsed(q, now);
  const days = elapsed / DAY;
  const upcoming = S.quitStart(q).getTime() > now;
  const mi = milestoneInfo(days);
  const best = Math.max(q.best || 0, elapsed);
  const saved = S.savedFor(q, elapsed);
  const hrs = Math.floor((elapsed % DAY) / 36e5);
  const action = (icon, label, fn) => html`<button class="qv-act" onClick=${fn}><span style=${`--c:${q.color}`}>${icon}</span><small>${label}</small></button>`;
  return html`
    <${SheetBar} title=${`${q.emoji} ${q.label}`} right=${html`<button class="link b" onClick=${close}>Done</button>`} />
    <div class="sheet-body">
      <div class="qv-hero" style=${`--c:${q.color}`}>
        <${Ring} pct=${upcoming ? 0 : mi.pct} size=${188} stroke=${14} color=${q.color}>
          <div class="qv-in">
            ${upcoming ? html`<b>${fmtLeft(-days)}</b><span>until you start</span>`
              : html`<b>${Math.floor(days)}</b><span>${Math.floor(days) === 1 ? 'day' : 'days'} free</span><small>+ ${hrs} hr${hrs === 1 ? '' : 's'}</small>`}
          </div>
        <//>
        ${!upcoming && mi.next && html`<p class="qv-next">${fmtLeft(mi.next.days - days)} to <b>${mi.next.label}</b></p>`}
      </div>
      <div class="qv-stats">
        <div><b>${Math.floor(best / DAY)}</b><span>best run</span></div>
        <div><b>${S.money(saved, 0)}</b><span>saved</span></div>
        <div><b>${(q.resets || []).length}</b><span>restart${(q.resets || []).length === 1 ? '' : 's'}</span></div>
      </div>
      ${(q.resets || []).length > 0 && q.monthly > 0 && html`<p class="muted center tiny">Saved overall, slips included: <b>${S.money(S.lifetimeSaved(q), 0)}</b></p>`}
      <div class="qv-acts">
        ${!upcoming && action(Icon.share(), 'Share', () => openShareSheet(cardFor([q], days, saved)))}
        ${healthFor(q) && action(Icon.pulse(), 'Timeline', () => openTimeline(id))}
        ${!upcoming && action(Icon.undo(), 'I slipped', () => { close(); setTimeout(() => openSlip(id), 350); })}
      </div>
      <button class="card qv-edit tap" onClick=${() => openQuitDetails(id)}>
        <span class="row-main"><span class="row-title">Edit details</span>
          <span class="row-sub">Quit ${S.fmtDate(S.quitStart(q), { day: 'numeric', month: 'short' })} · ${S.costText(q)} · ${minutesFor(q)} min a day</span></span>
        <span class="row-chev">${Icon.chevron()}</span>
      </button>
    </div>`;
}

export function QuitEditor({ id, close }) {
  const s = S.getState();
  const q = s.quits.find((x) => x.id === id);
  const [start, setStart] = useState(q?.start || '');
  const [cost, setCost] = useState(S.costInput(q));
  const [per, setPer] = useState(q?.costPer || 'month');
  const [minutes, setMinutes] = useState(String(q ? minutesFor(q) : 20));
  const [emoji, setEmoji] = useState(q?.emoji || '✨');
  const [color, setColor] = useState(q?.color || '#5AC8FA');
  const [name, setName] = useState(q?.label || '');
  if (!q) return html`<${SheetBar} title="Removed" right=${html`<button class="link b" onClick=${close}>Done</button>`} />`;
  const maxFuture = S.toLocalInput(S.addDays(new Date(), 60));
  const custom = q.kind === 'other';
  const valid = start && !Number.isNaN(S.parseLocal(start).getTime()) && start <= maxFuture && !(parseFloat(cost) < 0) && (!custom || name.trim());
  const save = () => {
    if (!valid) return;
    haptic(12);
    S.update((d) => { const x = d.quits.find((y) => y.id === id); x.start = start; x.emoji = emoji; x.color = color; if (custom) x.label = capQuit(name).slice(0, 24); x.monthly = S.toMonthly(parseFloat(cost) || 0, per); x.costPer = per; const mn = parseFloat(minutes); if (Number.isFinite(mn) && mn >= 0) x.minutes = Math.min(1440, mn); });
    close();
  };
  const remove = () => confirmSheet({
    title: `Remove ${q.label}`, danger: true,
    text: `This removes the ${q.label.toLowerCase()} counter, its milestones and its money tracking. Check-ins and goals stay.`,
    confirm: 'Remove',
    onConfirm: () => { closeAllSheets(); S.update((d) => { d.quits = d.quits.filter((x) => x.id !== id); }); toast(`${q.label} removed`); },
  });
  return html`
    <${SheetBar} title="Edit details" left=${html`<button class="link" onClick=${close}>Cancel</button>`} right=${html`<button class="link b" disabled=${!valid} onClick=${save}>Save</button>`} />
    <div class="sheet-body">
      <div class="ql-hero"><span class="ql-big" style="--c:${color}">${emoji}</span><b>${custom ? capQuit(name) || q.label : q.label}</b></div>
      ${custom && html`<${Group} header="Name"><${Field} label="What is it?"><input autocapitalize="sentences" maxlength="24" value=${name} onInput=${(e) => setName(e.target.value)} /><//><//>`}
      <${Group} header="Icon and colour">
        <${QuitLook} emoji=${emoji} color=${color} onEmoji=${setEmoji} onColor=${setColor} />
      <//>
      <${Group} header="Quit date and time" footer="Quitting soon? You can pick a date up to 60 days ahead.">
        <${Field} label="Quit at"><input type="datetime-local" value=${start} max=${maxFuture} onInput=${(e) => setStart(e.target.value)} /><//>
      <//>
      <${Group} header="What it cost you" footer="Whichever is easier to work out. If it varied, use a middle figure.">
        <${CostField} value=${cost} per=${per} onValue=${setCost} onPer=${setPer} />
      <//>
      <${Group} header="Time it took" footer=${`Minutes a day, roughly: buying, using, recovering.${MINUTES_RANGE[q.kind] ? ` Usually ${MINUTES_RANGE[q.kind]} minutes for ${q.kind === 'weed' ? 'cannabis' : 'nicotine'}.` : ''} Used for “time reclaimed” on Home.`}>
        <${Field} label="Per day (min)"><input type="number" inputmode="numeric" min="0" max="1440" value=${minutes} onInput=${(e) => setMinutes(e.target.value)} /><//>
      <//>
      <button class="btn btn-plain danger block mt16" onClick=${remove}>Remove ${q.label} from Novum</button>
    </div>`;
}

export function openTimeline(id) { openSheet((close) => html`<${Timeline} initial=${id} close=${close} />`, { tall: true }); }

export function Timeline({ initial, close }) {
  const s = S.getState();
  const opts = s.quits.filter((x) => healthFor(x));
  const [qid, setQid] = useState(initial);
  const q = opts.find((x) => x.id === qid) || opts[0];
  if (!q) return html`<${SheetBar} title="Recovery timeline" right=${html`<button class="link b" onClick=${close}>Done</button>`} />`;
  const hours = S.quitElapsed(q) / 36e5;
  const items = healthFor(q) || [];
  const when = (h) => (h === 0 ? 'Before you start' : h < 1 ? `${Math.round(h * 60)} minutes` : h < 48 ? `${h} hours` : h < 336 ? `${Math.round(h / 24)} days` : h < 1440 ? `${Math.round(h / 168)} weeks` : h < 8760 ? `${Math.round(h / 730)} months` : '1 year');
  return html`
    <${SheetBar} title="Recovery timeline" right=${html`<button class="link b" onClick=${close}>Done</button>`} />
    <div class="sheet-body">
      ${opts.length > 1 && html`<div class="pad-b"><${Segmented} small=${opts.length > 3} options=${opts.map((x) => ({ value: x.id, label: `${x.emoji} ${x.label}` }))} value=${q.id} onChange=${setQid} /></div>`}
      <ol class="timeline" style="--c:${q.color}">
        ${items.map((it) => {
          const done = hours >= it.h;
          return html`<li class=${done ? 'done' : ''}>
            <span class="tl-dot">${done ? Icon.check() : ''}</span>
            <div class="tl-when">${when(it.h)} · ${it.area}${!done ? html` <em>in ${fmtLeft((it.h - hours) / 24)}</em>` : ''}</div>
            <div class="tl-title">${it.title}</div>
            <div class="tl-text">${it.text}</div>
          </li>`;
        })}
      </ol>
      <p class="disclaimer">${HEALTH_NOTE}</p>
    </div>`;
}

/* ============ I SLIPPED ============ */
// A kind reset: log what set it off, keep the best run on record, and show what you've still saved.
export function openSlip(id) { openSheet((close) => html`<${Slip} id=${id} close=${close} />`, { tall: true }); }

export function Slip({ id, close }) {
  const s = S.getState();
  const started = s.quits.filter((q) => S.quitStart(q) <= new Date());
  const [qid, setQid] = useState(id && started.some((q) => q.id === id) ? id : started[0]?.id);
  const [when, setWhen] = useState('now');
  const [at, setAt] = useState(S.toLocalInput(new Date()));
  const [trig, setTrig] = useState([]);
  const [note, setNote] = useState('');
  const [done, setDone] = useState(null);
  const q = s.quits.find((x) => x.id === qid);
  if (!q) return html`<${SheetBar} title="Slipped up" right=${html`<button class="link b" onClick=${close}>Done</button>`} />
    <div class="sheet-body"><p class="muted center sheet-intro">There’s no running counter to reset yet.</p></div>`;

  if (done) return html`
    <${SheetBar} right=${html`<button class="link b" onClick=${close}>Done</button>`} />
    <div class="sheet-body slip-done">
      <div class="wiz-emoji">🌱</div>
      <h2 class="auth-title center">Fresh start</h2>
      <p class="wiz-sub center">Your ${q.label.toLowerCase()} counter starts again now. That’s all a slip is: a restart, not a reset of you.</p>
      <div class="stats3">
        <div><b>${Math.floor(done.best / DAY)}</b><span>best run (days)</span></div>
        <div><b>${S.money(done.life, 0)}</b><span>saved overall</span></div>
        <div><b>1 day</b><span>next milestone</span></div>
      </div>
      <button class="btn btn-primary block big" onClick=${() => { close(); setTimeout(openSos, 300); }}>Breathe for a minute</button>
      <button class="btn btn-plain block big" onClick=${close}>I’m okay</button>
    </div>`;

  const atDate = when === 'now' ? new Date() : S.parseLocal(at);
  const validAt = when === 'now' || (!Number.isNaN(atDate.getTime()) && atDate <= new Date() && atDate >= S.quitStart(q));
  const runMs = Math.max(0, (validAt ? atDate : new Date()) - S.quitStart(q));
  const best = Math.max(q.best || 0, runMs);
  const pastMs = S.lifetimeMs(q) - S.quitElapsed(q);
  const life = S.savedFor(q, pastMs + runMs);
  const toggle = (t) => { haptic(6); setTrig(trig.includes(t) ? trig.filter((x) => x !== t) : [...trig, t]); };
  const confirm = () => {
    if (!validAt) return;
    S.restartQuit(q.id, { at: atDate, triggers: trig, note: note.trim() });
    haptic(15);
    setDone({ best, life });
  };
  return html`
    <${SheetBar} title="Slipped up" left=${html`<button class="link" onClick=${close}>Cancel</button>`} />
    <div class="sheet-body">
      <div class="slip-hero">
        <div class="wiz-emoji">🤍</div>
        <h2 class="auth-title center">A slip isn’t starting over</h2>
        <p class="wiz-sub center">Most people who quit for good had a few goes first. What matters is the next hour, not the last one.</p>
      </div>
      ${started.length > 1 && html`<${Group} header="Which one">
        <div class="pad"><${Segmented} options=${started.map((x) => ({ value: x.id, label: `${x.emoji} ${x.label}` }))} value=${qid} onChange=${setQid} /></div>
      <//>`}
      <${Group} header="When" footer=${!validAt ? html`<span class="err">Pick a time after your quit date and not in the future.</span>` : ''}>
        <div class="pad"><${Segmented} options=${[{ value: 'now', label: 'Just now' }, { value: 'earlier', label: 'Earlier' }]} value=${when} onChange=${setWhen} /></div>
        ${when === 'earlier' && html`<${Field} label="At"><input type="datetime-local" value=${at} max=${S.toLocalInput(new Date())} onInput=${(e) => setAt(e.target.value)} /><//>`}
      <//>
      <${Group} header="What set it off?" footer="Optional. Spotting patterns is how next time goes differently. They show up in Progress.">
        <div class="chip-row">${TRIGGERS.map((t) => html`<button class="chip big ${trig.includes(t) ? 'on' : ''}" aria-pressed=${trig.includes(t)} onClick=${() => toggle(t)}>${t}</button>`)}</div>
      <//>
      <${Group} header="Anything else?">
        <div class="note-wrap"><textarea class="note" rows="2" maxlength="280" placeholder="What happened, how you felt, what might help next time…" value=${note} onInput=${(e) => setNote(e.target.value)}></textarea></div>
      <//>
      <div class="card pad slip-keep">
        <div><span>🏅</span><span>Your best run of <b>${Math.floor(best / DAY)} day${Math.floor(best / DAY) === 1 ? '' : 's'}</b> stays on record.</span></div>
        ${q.monthly > 0 && html`<div><span>💷</span><span>You’ve still saved <b>${S.money(life, 0)}</b> overall. That doesn’t go anywhere.</span></div>`}
      </div>
      <button class="btn btn-primary block big" disabled=${!validAt} onClick=${confirm}>Restart my counter</button>
    </div>`;
}
