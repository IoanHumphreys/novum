// The public landing page: what a signed-out visitor sees at renuvia.app in a browser (the Home Screen app goes
// straight to sign-in). Loaded only for visitors, as its own file. It looks like the app on purpose (the user's
// call, 4 Dec 2026: "direction B"): the app's own background, font, cards, button, switch and Renu's face, with
// little on the page: Renu, one line, one button, the real app, what Renu helps with, pricing, questions.
// onStart(): sign up; onSignIn(): log in (a plan picked here is kept for after either).
import { useState, useEffect } from '../vendor/preact-htm.js';
import { html, haptic, Segmented, Icon } from './ui.js';
import { lineIcon } from './goal-icons.js';
import { BotAvatar } from './renu-core.js';

// Prices as live (Stripe): keep in step with PRICES in billing.js
const PLANS = [
  { id: 'base', name: 'Renuvia', month: '£6.49', year: '£59.99', perMonth: '£5.00', saved: '£17.89', messages: 150 },
  { id: 'plus', name: 'Renuvia Plus', month: '£9.99', year: '£99.99', perMonth: '£8.33', saved: '£19.89', messages: 400 },
];
// The same four cards as the Renu tab, with the same icons and colours
const ASKS = [
  { title: 'I’m craving', sub: 'Ride it out together', c: '#5AC8FA', d: 'M2 6c2-2 4-2 6 0s4 2 6 0 4-2 6 0M2 12c2-2 4-2 6 0s4 2 6 0 4-2 6 0M2 18c2-2 4-2 6 0s4 2 6 0 4-2 6 0' },
  { title: 'Plan a workout', sub: 'Fits your routines', c: '#30D158', d: 'M6 5v14M18 5v14M3 8v8M21 8v8M6 12h12' },
  { title: 'How am I doing?', sub: 'A look at your week', c: '#3B9BFF', d: 'M6 20V10M12 20V4M18 20v-6' },
  { title: 'Sleep better', sub: 'Simple tips tonight', c: '#A26BFF', d: 'M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z' },
];

export const FAQ = [
  ['Is my data private?', 'Yes. It’s encrypted before it’s stored, Renu only sees your progress if you switch that on, and you can download or delete everything from Settings at any time.'],
  ['How do I cancel?', 'In the app: Profile, Subscription, Cancel Plan. You keep your plan to the end of what you’ve paid for, and you can resume any time before then.'],
  ['Can I get a refund?', 'Within 14 days of first subscribing: tap Cancel and Get a Refund, and you see the amount before anything happens. It’s what you paid, less a fair share for the time and Renu messages you’ve used.'],
  ['What happens after the free week?', 'Nothing is charged: there’s no card on file. Choose a plan to keep using Renu. Your data stays, and SOS, crisis numbers and your data never need a plan.'],
  ['How is billing handled?', 'Stripe takes every payment, so Renuvia never sees your card. Change your card or plan, or see receipts, in Profile, Subscription.'],
  ['Is Renu a doctor?', 'No. Renu is a coach for over-18s. For medicines it points you to a GP or pharmacist. In an emergency call 999; Samaritans are free on 116 123.'],
];

// Ask Renu (for now): common questions answered instantly from the FAQ, with no Renu call and no cost
const INSTANT = [
  [/cancel|stop (my|the) plan|unsubscribe/i, 'Yes, any time. Cancel in Profile, Subscription. Your plan runs to the end of what you’ve paid for, then stops.'],
  [/refund|money back/i, FAQ[2][1]],
  [/free|trial|\btry\b/i, 'Yes: 7 days and 25 messages with Renu, no card needed. Nothing is charged when it ends.'],
  [/price|cost|how much|£|pay|plan/i, 'Renuvia is £6.49 a month or £59.99 a year (150 Renu messages a month). Renuvia Plus is £9.99 a month or £99.99 a year (400). Top-ups: 100 more for £2.49.'],
  [/privac|data|secure|safe|encrypt|delete/i, FAQ[0][1]],
  [/vap|smok|cig|weed|cannabis|alcohol|drink|gambl|snus|pouch|energy/i, 'Renuvia works for vaping, smoking, cannabis, alcohol, gambling, snus and pouches, and energy drinks. You can quit more than one at once.'],
  [/doctor|\bnhs\b|\bgp\b|medic|crisis|suicid|emergenc/i, 'Renu is a coach, not a doctor or crisis line. In an emergency call 999. If you’re struggling, Samaritans are free on 116 123, any time.'],
  [/under ?18|\bteen|i.?m 1[0-7]\b|\bage\b|how old/i, 'Renuvia is for adults (18 and over). If you’re younger, FRANK (talktofrank.com) or your GP can help.'],
  [/workout|gym|fitness|train/i, 'Yes: workouts, routines and progress are built in, and Renu can plan a workout for you, like 20 minutes at home with no kit.'],
  [/android|iphone|ios|download|install|app store/i, 'Renuvia runs in your browser on any phone. Add it to your Home Screen and it works like an app, offline too. No app store needed.'],
];
const CHIPS = ['Can I cancel any time?', 'Is it free to try?', 'Is my data private?'];
export function instantAnswer(q) { return (INSTANT.find(([re]) => re.test(q)) || [])[1] || null; }

export function Landing({ onStart, onSignIn }) {
  const [interval, setInterval] = useState('month');
  const [plan, setPlan] = useState(null);
  const [open, setOpen] = useState(-1);
  const [asking, setAsking] = useState(false);
  // A plan picked here is kept for after sign-up or sign-in, when the app offers it straight away
  const keepPlan = () => { try { if (plan) localStorage.setItem('renuvia.wantPlan', JSON.stringify({ plan, interval })); } catch { /* private mode */ } };
  const start = () => { haptic(); keepPlan(); onStart(); };
  useEffect(() => { document.title = 'Renuvia: quit what’s holding you back'; return () => { document.title = 'Renuvia'; }; }, []);
  const yearly = interval === 'year';
  return html`<div class="lp">
    <header class="lp-top">
      <span class="lp-brand"><img src="icons/icon-192-v5.png" alt="" width="34" height="34" />Renuvia</span>
      <button type="button" class="btn bill-glass-btn lp-signin" onClick=${() => { haptic(); keepPlan(); onSignIn(); }}>Sign In</button>
    </header>

    <main>
      <!-- On a phone: Renu, the words and the button, then the screenshots. On a laptop: words left, screenshots right. -->
      <section class="lp-hero-wrap">
        <div class="lp-hero">
          <div class="bill-hero lp-face"><span class="bill-hero-aurora" aria-hidden="true"></span><span class="bill-hero-face"><${BotAvatar} size=${128} alive /></span></div>
          <h1>Quit what’s holding you back.</h1>
          <p class="lp-lead">Count your days and money saved, ride out cravings in five minutes, and train with Renu, your coach in your pocket.</p>
          <button type="button" class="btn bill-cta bill-cta-2 lp-cta" onClick=${start}><b>Start Your Free Week${Icon.chevron()}</b><small>7 days free · 25 messages with Renu · no card</small></button>
        </div>
        <div class="lp-shots" aria-label="The app">
          <img src="img/landing/home.png" alt="Renuvia’s home screen: days free and money saved" width="390" height="844" />
          <img src="img/landing/renu.png" alt="Chatting with Renu, who builds a workout" width="390" height="844" loading="lazy" />
        </div>
      </section>

      <section class="lp-sec">
        <h2>Ask Renu anything</h2>
        <p class="lp-sub">It knows your streaks, check-ins and workouts, if you let it.</p>
        <div class="lp-grid">
          ${ASKS.map((a) => html`<div key=${a.title} class="card glass lp-ask-card">
            <span class="lp-ask-ic" style=${`background:color-mix(in srgb, ${a.c} 16%, transparent)`} aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke=${a.c} stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d=${a.d} /></svg></span>
            <b>${a.title}</b><span>${a.sub}</span>
          </div>`)}
        </div>
      </section>

      <section class="lp-sec">
        <h2>A week free. Then a plan if you want one.</h2>
        <p class="lp-sub">Both have everything in the app. Plus gives you more Renu.</p>
        <div class="lp-seg"><${Segmented} value=${interval} onChange=${setInterval} options=${[{ value: 'month', label: 'Monthly' }, { value: 'year', label: 'Yearly' }]} /></div>
        <div class="lp-grid">
          ${PLANS.map((p) => { const on = plan === p.id; return html`<button key=${p.id} type="button" class=${`card bill-plan lp-plan ${on ? 'ai-card on' : 'glass'}`} aria-pressed=${on} onClick=${() => { haptic(6); setPlan(on ? null : p.id); }}>
            <span class="bill-plan-top"><span class="bill-pick" aria-hidden="true">${on && Icon.check()}</span><b>${p.name}</b></span>
            <span class="bill-amount"><b>${yearly ? p.perMonth : p.month}</b><small>/month</small></span>
            <span class="bill-sub">${yearly ? `${p.year} billed once a year` : 'Billed monthly · cancel any time'}</span>
            ${yearly ? html`<span class="bill-save">You save ${p.saved} a year</span>` : html`<span class="bill-save soft">Save ${p.saved} a year with yearly</span>`}
            <span class="bill-renu">${lineIcon('sparkles')}<span><b>${p.messages} Renu messages</b> a month</span></span>
          </button>`; })}
        </div>
        <div class="lp-buy">
          <button type="button" class="btn bill-cta bill-cta-2 lp-cta" onClick=${start}>${plan
            ? html`<b>Continue with ${PLANS.find((p) => p.id === plan).name}${Icon.chevron()}</b><small>Free for 7 days, then ${PLANS.find((p) => p.id === plan)[interval]} a ${interval}</small>`
            : html`<b>Start Your Free Week${Icon.chevron()}</b><small>Pick a plan now, or choose later</small>`}</button>
        </div>
        <p class="lp-fine center">Need more one month? 100 extra messages for £2.49. Prices include VAT.</p>
      </section>

      <section class="lp-sec">
        <h2>Questions</h2>
        <div class="card lp-faq">
          ${FAQ.map(([q, a], i) => html`<div key=${q} class="lp-faq-item">
            <button type="button" aria-expanded=${open === i} onClick=${() => { haptic(4); setOpen(open === i ? -1 : i); }}>${q}<span aria-hidden="true">${open === i ? '−' : '+'}</span></button>
            ${open === i && html`<p>${a}</p>`}
          </div>`)}
        </div>
      </section>

      <section class="lp-end">
        <button type="button" class="btn bill-cta bill-cta-2 lp-cta" onClick=${start}><b>${plan ? `Start Free, Then ${PLANS.find((p) => p.id === plan).name}` : 'Start Your Free Week'}${Icon.chevron()}</b><small>${plan ? `${PLANS.find((p) => p.id === plan)[interval]} a ${interval} after your free week` : '7 days free · 25 messages with Renu · no card'}</small></button>
      </section>
    </main>

    <footer class="lp-foot">
      <span>Renuvia · Sold by Ioan Humphreys, trading as Renuvia</span>
      <span class="lp-foot-links"><a href="#terms">Terms of Sale</a><a href="#privacy">Privacy</a><a href="mailto:hello@renuvia.app">hello@renuvia.app</a></span>
    </footer>

    ${asking ? html`<${AskRenu} onClose=${() => setAsking(false)} onStart=${start} />`
      : html`<button type="button" class="lp-renu-btn" aria-label="Ask Renu a question" onClick=${() => { haptic(); setAsking(true); }}><${BotAvatar} size=${56} alive /></button>`}
  </div>`;
}

// Ask Renu: a small panel in the app's card style; instant answers from the FAQ, anything else to the free week
function AskRenu({ onClose, onStart }) {
  const [q, setQ] = useState('');
  const [chat, setChat] = useState([]);
  const ask = (text) => {
    const t = text.trim();
    if (!t) return;
    const a = instantAnswer(t);
    setChat((c) => [...c, { q: t, a: a || 'I can’t answer that one here yet. Start your free week and you can ask me anything, or email hello@renuvia.app and a person will reply.', instant: !!a }].slice(-6));
    setQ('');
  };
  return html`<aside class="card lp-ask" aria-label="Ask Renu">
    <div class="lp-ask-head"><${BotAvatar} size=${32} alive /><b>Ask Renu</b><button type="button" class="link" onClick=${onClose}>Close</button></div>
    <div class="lp-ask-body">
      ${!chat.length && html`<p class="lp-ask-hi">Hi, I’m Renu. Ask me anything about Renuvia before you start.</p>`}
      ${chat.map((m, i) => html`<div key=${i} class="lp-ask-turn"><p class="lp-me">${m.q}</p><p>${m.a}</p>${!m.instant && html`<button type="button" class="btn btn-tinted lp-ask-start" onClick=${onStart}>Start Your Free Week</button>`}</div>`)}
      <div class="lp-chips">${CHIPS.map((c) => html`<button key=${c} type="button" onClick=${() => ask(c)}>${c}</button>`)}</div>
    </div>
    <form class="lp-ask-row" onSubmit=${(e) => { e.preventDefault(); ask(q); }}>
      <label for="lp-ask-in" class="sr-only">Ask a question</label>
      <input id="lp-ask-in" value=${q} maxlength="300" placeholder="Ask about Renuvia" onInput=${(e) => setQ(e.target.value)} />
      <button type="submit" class="btn btn-primary" disabled=${!q.trim()}>Ask</button>
    </form>
  </aside>`;
}
