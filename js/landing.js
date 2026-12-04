// The public landing page: what a signed-out visitor sees at renuvia.app in a browser (the Home Screen app goes
// straight to sign-in). Loaded only for visitors, as its own file. Calm on purpose (see the brief in memory): one font
// (Inter, served from renuvia.app), one blue, no gradients or glows, real screenshots of the app, a real Renu reply.
// Its own styles live under .lp in styles.css, and follow the phone's light or dark setting.
// onStart(): sign up (with an optional plan in mind, kept for after sign-up); onSignIn(): log in.
import { useState, useEffect, useRef } from '../vendor/preact-htm.js';
import { html } from './ui.js';
import { BotAvatar } from './renu-core.js';

// Prices as live (Stripe): keep in step with PRICES in billing.js
const PLANS = [
  { id: 'base', name: 'Renuvia', blurb: 'Everything in the app, and Renu when you need it.', month: '£6.49', year: '£59.99', perMonth: '£5.00', saved: '£17.89', messages: 150 },
  { id: 'plus', name: 'Renuvia Plus', blurb: 'Everything, with room to talk to Renu every day.', month: '£9.99', year: '£99.99', perMonth: '£8.33', saved: '£19.89', messages: 400 },
];
// A real reply from Renu (the Renu check's craving case), typed out as Renu writes it
const ASK = 'I really want to vape right now, I’m at my desk and it’s all I can think about';
const REPLY = 'You’ve got 12 days behind you, and this feeling will peak and fade, usually within a few minutes. Let’s ride it out together: the craving screen takes 10 minutes and walks you through it.\n\nIn the meantime, sip some cold water and stand up for a minute if you can. Was it stress that set this off, or something else?';

export const FAQ = [
  ['Is my data private?', 'Yes. Your check-ins, cravings and notes are encrypted before they’re stored. Renu only sees your progress if you switch that on, and you can download or delete everything from Settings at any time.'],
  ['How do I cancel?', 'In the app: Profile, Subscription, Cancel Plan. You keep your plan until the end of the period you’ve paid for, and it won’t renew. You can resume any time before then.'],
  ['Can I get a refund?', 'Within 14 days of first subscribing, yes: tap Cancel and Get a Refund, and you’ll see the amount before anything happens. It’s what you paid, less a fair share for the time and Renu messages you’ve used.'],
  ['What happens after the free week?', 'Nothing is charged: there’s no card on file. Choose a plan to keep using Renu. Your data stays, and SOS, crisis numbers and your data never need a plan.'],
  ['How is billing handled?', 'Stripe takes every payment, so Renuvia never sees your card. Change your card or plan, or see receipts, in Profile, Subscription. Yearly plans get an email a week before they renew.'],
  ['Is Renu a doctor or a crisis line?', 'No. Renu is a coach for over-18s. For medicines it points you to a GP or pharmacist, and in a crisis it gives you Samaritans (116 123) and 999.'],
];

// Ask Renu, the basic version: common questions answered instantly from the FAQ (no Renu call, no cost)
const INSTANT = [
  [/cancel|stop (my|the) plan|unsubscribe/i, 'Yes, any time. Cancel in Profile, Subscription. Your plan runs to the end of what you’ve paid for, then stops.'],
  [/refund|money back/i, FAQ[2][1]],
  [/free|trial|\btry\b/i, 'Yes: 7 days and 25 messages with Renu, no card needed. Nothing is charged when it ends.'],
  [/price|cost|how much|£|pay|plan/i, 'Renuvia is £6.49 a month or £59.99 a year (150 Renu messages in any 30 days). Renuvia Plus is £9.99 a month or £99.99 a year (400). Top-ups: 100 more for £2.49.'],
  [/privac|data|secure|safe|encrypt|delete/i, FAQ[0][1]],
  [/vap|smok|cig|weed|cannabis|alcohol|drink|gambl|snus|pouch|energy/i, 'Renuvia works for vaping, smoking, cannabis, alcohol, gambling, snus and pouches, and energy drinks. You can quit more than one at once.'],
  [/doctor|\bnhs\b|\bgp\b|medic|crisis|suicid|emergenc/i, 'Renu is a coach, not a doctor or crisis line. In an emergency call 999. If you’re struggling, Samaritans are free on 116 123, any time.'],
  [/under ?18|\bteen|i.?m 1[0-7]\b|\bage\b|how old/i, 'Renuvia is for adults (18 and over). If you’re younger, FRANK (talktofrank.com) or your GP can help.'],
  [/workout|gym|fitness|train/i, 'Yes: workouts, routines and progress are built in, and Renu can plan a workout for you, like 20 minutes at home with no kit.'],
  [/android|iphone|ios|download|install|app store/i, 'Renuvia runs in your browser on any phone. Add it to your Home Screen and it works like an app, offline too. No app store needed.'],
];
const CHIPS = ['Can I cancel any time?', 'Is it free to try?', 'Is my data private?'];
export function instantAnswer(q) { return (INSTANT.find(([re]) => re.test(q)) || [])[1] || null; }

const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });

export function Landing({ onStart, onSignIn }) {
  const [yearly, setYearly] = useState(false);
  const [use, setUse] = useState(null);
  const [open, setOpen] = useState(0);
  const pick = use === 'few' ? 'base' : use === 'daily' ? 'plus' : null;
  // A plan picked here is kept for after sign-up, when the app offers it straight away
  const start = (plan) => { try { if (plan) localStorage.setItem('renuvia.wantPlan', JSON.stringify({ plan, interval: yearly ? 'year' : 'month' })); } catch { /* private mode */ } onStart(); };
  useEffect(() => { document.title = 'Renuvia: quit, rebuild and get stronger'; return () => { document.title = 'Renuvia'; }; }, []);
  return html`<div class="lp">
    <header class="lp-top">
      <nav class="lp-wrap lp-nav" aria-label="Main">
        <button type="button" class="lp-brand" onClick=${() => scrollTo('lp-start')}><img src="icons/icon-192-v5.png" alt="" width="28" height="28" />Renuvia</button>
        <div class="lp-links">
          <button type="button" onClick=${() => scrollTo('lp-how')}>How it works</button>
          <button type="button" onClick=${() => scrollTo('lp-renu')}>Renu</button>
          <button type="button" onClick=${() => scrollTo('lp-pricing')}>Pricing</button>
          <button type="button" onClick=${() => scrollTo('lp-faq')}>FAQ</button>
        </div>
        <div class="lp-nav-end">
          <button type="button" class="lp-quiet" onClick=${onSignIn}>Sign In</button>
          <button type="button" class="lp-btn sm" onClick=${() => start()}><span class="lp-long">Start Your Free Week</span><span class="lp-short">Start Free</span></button>
        </div>
      </nav>
    </header>

    <main>
      <section id="lp-start" class="lp-wrap lp-hero">
        <div class="lp-hero-text">
          <p class="lp-eyebrow">For adults in the UK quitting vaping, smoking, cannabis, alcohol or gambling</p>
          <h1>Quit what’s holding you back. Build the days you want instead.</h1>
          <p class="lp-lead">Renuvia counts your days and the money you’ve saved, gets you through a craving in five minutes, and plans your workouts. Renu, its coach, knows your progress and answers whenever you need it.</p>
          <div class="lp-actions">
            <button type="button" class="lp-btn" onClick=${() => start()}>Start Your Free Week</button>
            <button type="button" class="lp-btn ghost" onClick=${() => scrollTo('lp-how')}>See How It Works</button>
          </div>
          <p class="lp-fine">7 days free, 25 messages with Renu, no card needed.</p>
        </div>
        <${Demo} />
      </section>

      <section id="lp-how" class="lp-band-line">
        <div class="lp-wrap lp-rows">
          <div class="lp-row">
            <div class="lp-row-text">
              <h2>Every day counted. Every craving, five minutes at a time.</h2>
              <p>Add what you’re quitting and Renuvia counts the days, hours and money saved, with the next milestone always in view. When a craving hits, tap once: a five-minute breathing timer, your reasons, and what the money could buy instead.</p>
              <ul class="lp-list">
                <li>Vaping, smoking, cannabis, alcohol, gambling, snus and energy drinks</li>
                <li>Craving SOS works with no signal</li>
                <li>A quick daily check-in for mood and sleep</li>
              </ul>
            </div>
            <div class="lp-shots">
              <img src="img/landing/home.png" alt="Renuvia’s home screen: days free and money saved for cannabis and vaping" loading="lazy" width="390" height="844" />
              <img src="img/landing/checkin.png" alt="The daily check-in screen" loading="lazy" width="390" height="844" />
            </div>
          </div>
          <div id="lp-renu" class="lp-row flip">
            <div class="lp-row-text">
              <h2>Renu knows where you are, so it can help with what’s next.</h2>
              <p>Renu sees your streaks, check-ins and workouts, if you let it. Ask for a plan for a hard evening, a 20-minute workout with no kit, or a reminder at 4pm. It answers in a few short lines and builds the workout for you.</p>
              <p class="lp-note">Renu is for over-18s. It points you to the NHS, a GP or Samaritans when that’s the right call.</p>
            </div>
            <div class="lp-shots">
              <img src="img/landing/renu.png" alt="Renu planning a leg day workout in chat" loading="lazy" width="390" height="844" />
              <img src="img/landing/fitness.png" alt="The Fitness tab with workouts and progress" loading="lazy" width="390" height="844" />
            </div>
          </div>
        </div>
      </section>

      <section id="lp-pricing" class="lp-band">
        <div class="lp-wrap">
          <div class="lp-price-head">
            <div>
              <h2>Start free. Pick a plan if it helps.</h2>
              <p>Every plan has everything in the app. The difference is how much you talk to Renu.</p>
            </div>
            <div class="lp-toggle" role="group" aria-label="Billing period">
              <button type="button" aria-pressed=${!yearly} onClick=${() => setYearly(false)}>Monthly</button>
              <button type="button" aria-pressed=${yearly} onClick=${() => setYearly(true)}>Yearly, save up to 23%</button>
            </div>
          </div>
          <div class="lp-plans">
            ${PLANS.map((p) => html`<div key=${p.id} class=${`lp-plan ${pick === p.id ? 'picked' : ''}`}>
              <div class="lp-plan-top"><h3>${p.name}</h3>${pick === p.id && html`<span>Recommended for you</span>`}</div>
              <p class="lp-muted">${p.blurb}</p>
              <p class="lp-amount"><b>${yearly ? p.year : p.month}</b><span>${yearly ? 'a year' : 'a month'}</span></p>
              <p class="lp-fine">${yearly ? `${p.perMonth} a month, you save ${p.saved} a year` : `Or ${p.year} a year, ${p.perMonth} a month`}</p>
              <p class="lp-msgs"><b>${p.messages} Renu messages</b> in any 30 days</p>
              <button type="button" class=${`lp-btn ${pick === p.id ? '' : 'ghost'} block`} onClick=${() => start(p.id)}>Start Free, Then ${p.name}</button>
            </div>`)}
          </div>
          <div class="lp-pair">
            <div class="lp-box">
              <p class="lp-box-h">Not sure which? One question.</p>
              <p class="lp-muted">How often do you think you’d talk to Renu?</p>
              <div class="lp-choices">
                <button type="button" aria-pressed=${use === 'few'} onClick=${() => setUse('few')}>A few times a week</button>
                <button type="button" aria-pressed=${use === 'daily'} onClick=${() => setUse('daily')}>Most days, often</button>
              </div>
              <p class="lp-muted" aria-live="polite">${pick === 'base' ? 'Renuvia fits: 150 messages is about five a day, every day.' : pick === 'plus' ? 'Renuvia Plus fits: 400 messages gives room for long chats most days.' : 'Pick one and we’ll suggest a plan. You can switch any time.'}</p>
            </div>
            <div class="lp-box">
              <p class="lp-box-h">Need more one month? Top up.</p>
              <p class="lp-muted">100 more Renu messages for £2.49, paid once, on top of your plan for 30 days. Nothing renews.</p>
              <p class="lp-muted">The free week: everything in the app and 25 messages with Renu. No card, and nothing is charged when it ends.</p>
            </div>
          </div>
          <p class="lp-fine">Prices include VAT. Cancel any time in the app. Paid by Stripe: Renuvia never sees your card.</p>
        </div>
      </section>

      <section class="lp-band-line">
        <div class="lp-wrap lp-section">
          <h2 class="lp-h-sm">From members</h2>
          <div class="lp-quotes">
            <figure class="lp-quote"><blockquote>[PLACEHOLDER: a real member’s words about quitting, with their permission]</blockquote><figcaption>[First name, what they quit, how long]</figcaption></figure>
            <figure class="lp-quote"><blockquote>[PLACEHOLDER: a real member’s words about Renu or training]</blockquote><figcaption>[First name, what they use it for]</figcaption></figure>
          </div>
        </div>
      </section>

      <section id="lp-faq" class="lp-band-line">
        <div class="lp-narrow lp-section">
          <h2 class="lp-h-sm">Questions</h2>
          ${FAQ.map(([q, a], i) => html`<div key=${q} class="lp-faq">
            <button type="button" aria-expanded=${open === i} onClick=${() => setOpen(open === i ? -1 : i)}>${q}<span aria-hidden="true">${open === i ? '−' : '+'}</span></button>
            ${open === i && html`<p>${a}</p>`}
          </div>`)}
        </div>
      </section>
    </main>

    <footer class="lp-band-line">
      <div class="lp-wrap lp-foot">
        <div><span class="lp-brand static"><img src="icons/icon-192-v5.png" alt="" width="22" height="22" />Renuvia</span><span>Sold by Ioan Humphreys, trading as Renuvia. Llanelli, Wales.</span></div>
        <div class="lp-foot-links"><a href="#terms">Terms of Sale</a><a href="#privacy">Privacy</a><a href="mailto:hello@renuvia.app">hello@renuvia.app</a></div>
      </div>
    </footer>

    <${AskRenu} onStart=${() => start()} />
  </div>`;
}

// The hero's live demo: Renu's real reply typed out as it's written, its buttons, and Replay
function Demo() {
  const [n, setN] = useState(0);
  const timer = useRef(0);
  const play = () => {
    clearInterval(timer.current);
    setN(0);
    // Reduced motion: the whole reply at once
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { setN(REPLY.length); return; }
    setTimeout(() => { timer.current = setInterval(() => setN((x) => { const y = Math.min(REPLY.length, x + 3); if (y >= REPLY.length) clearInterval(timer.current); return y; }), 28); }, 700);
  };
  useEffect(() => { play(); return () => clearInterval(timer.current); }, []);
  const done = n >= REPLY.length;
  return html`<div class="lp-demo">
    <div class="lp-demo-top">
      <${BotAvatar} size=${36} thinking=${n === 0} alive=${n > 0} /><b>Renu</b><span class="lp-status">${done ? '' : n === 0 ? 'Thinking' : 'Writing'}</span>
      <button type="button" class="lp-mini" onClick=${play}>Replay</button>
    </div>
    <div class="lp-demo-chat">
      <p class="lp-me">${ASK}</p>
      <p class="lp-bot" aria-live="polite">${REPLY.slice(0, n)}${!done && html`<span class="lp-caret" aria-hidden="true"></span>`}</p>
      ${done && html`<div class="lp-acts"><span>Start Craving Mode</span><span>Breathe</span></div>`}
    </div>
    <p class="lp-demo-foot">A real reply from Renu, written live. Renu is a coach, not a doctor. In an emergency, call 999.</p>
  </div>`;
}

// Ask Renu (basic): instant answers from the FAQ; anything else points to the free week or an email
function AskRenu({ onStart }) {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState('');
  const [chat, setChat] = useState([]);
  const ask = (text) => {
    const t = text.trim();
    if (!t) return;
    const a = instantAnswer(t);
    setChat((c) => [...c, { q: t, a: a || 'I can’t answer that one here yet. Start your free week and you can ask Renu anything, or email hello@renuvia.app and a person will reply.', instant: !!a }].slice(-6));
    setQ('');
  };
  return html`<aside class=${`lp-ask ${open ? 'open' : ''}`} aria-label="Ask Renu">
    <button type="button" class="lp-ask-head" aria-expanded=${open} onClick=${() => setOpen(!open)}><span class="lp-dot" aria-hidden="true"></span>Questions? Ask Renu<span aria-hidden="true" class="lp-ask-sign">${open ? '−' : '+'}</span></button>
    ${open && html`<div class="lp-ask-body">
      ${chat.map((m, i) => html`<div key=${i} class="lp-ask-turn"><p class="lp-me">${m.q}</p><p>${m.a}</p>${m.instant ? html`<p class="lp-fine">Instant answer from our FAQ</p>` : html`<button type="button" class="lp-btn sm" onClick=${onStart}>Start Your Free Week</button>`}</div>`)}
      <div class="lp-chips">${CHIPS.map((c) => html`<button key=${c} type="button" onClick=${() => ask(c)}>${c}</button>`)}</div>
      <form onSubmit=${(e) => { e.preventDefault(); ask(q); }}>
        <label for="lp-ask-in" class="lp-fine">Or type a question</label>
        <div class="lp-ask-row"><input id="lp-ask-in" value=${q} maxlength="300" placeholder="e.g. Does it work for snus?" onInput=${(e) => setQ(e.target.value)} /><button type="submit" class="lp-btn sm" disabled=${!q.trim()}>Ask</button></div>
      </form>
    </div>`}
  </aside>`;
}
