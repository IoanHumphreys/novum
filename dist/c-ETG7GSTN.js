/*r1*/
import{c as w}from"./c-XMI7YKR4.js";import"./c-T3QVEWKF.js";import{b as u,c as g,e as f,f as a}from"./c-FJ3BFPOT.js";import"./c-SANQD2RH.js";var k=[{id:"base",name:"Renuvia",blurb:"Everything in the app, and Renu when you need it.",month:"£6.49",year:"£59.99",perMonth:"£5.00",saved:"£17.89",messages:150},{id:"plus",name:"Renuvia Plus",blurb:"Everything, with room to talk to Renu every day.",month:"£9.99",year:"£99.99",perMonth:"£8.33",saved:"£19.89",messages:400}],$="I really want to vape right now, I’m at my desk and it’s all I can think about",y=`You’ve got 12 days behind you, and this feeling will peak and fade, usually within a few minutes. Let’s ride it out together: the craving screen takes 10 minutes and walks you through it.

In the meantime, sip some cold water and stand up for a minute if you can. Was it stress that set this off, or something else?`,b=[["Is my data private?","Yes. Your check-ins, cravings and notes are encrypted before they’re stored. Renu only sees your progress if you switch that on, and you can download or delete everything from Settings at any time."],["How do I cancel?","In the app: Profile, Subscription, Cancel Plan. You keep your plan until the end of the period you’ve paid for, and it won’t renew. You can resume any time before then."],["Can I get a refund?","Within 14 days of first subscribing, yes: tap Cancel and Get a Refund, and you’ll see the amount before anything happens. It’s what you paid, less a fair share for the time and Renu messages you’ve used."],["What happens after the free week?","Nothing is charged: there’s no card on file. Choose a plan to keep using Renu. Your data stays, and SOS, crisis numbers and your data never need a plan."],["How is billing handled?","Stripe takes every payment, so Renuvia never sees your card. Change your card or plan, or see receipts, in Profile, Subscription. Yearly plans get an email a week before they renew."],["Is Renu a doctor or a crisis line?","No. Renu is a coach for over-18s. For medicines it points you to a GP or pharmacist, and in a crisis it gives you Samaritans (116 123) and 999."]],R=[[/cancel|stop (my|the) plan|unsubscribe/i,"Yes, any time. Cancel in Profile, Subscription. Your plan runs to the end of what you’ve paid for, then stops."],[/refund|money back/i,b[2][1]],[/free|trial|\btry\b/i,"Yes: 7 days and 25 messages with Renu, no card needed. Nothing is charged when it ends."],[/price|cost|how much|£|pay|plan/i,"Renuvia is £6.49 a month or £59.99 a year (150 Renu messages in any 30 days). Renuvia Plus is £9.99 a month or £99.99 a year (400). Top-ups: 100 more for £2.49."],[/privac|data|secure|safe|encrypt|delete/i,b[0][1]],[/vap|smok|cig|weed|cannabis|alcohol|drink|gambl|snus|pouch|energy/i,"Renuvia works for vaping, smoking, cannabis, alcohol, gambling, snus and pouches, and energy drinks. You can quit more than one at once."],[/doctor|\bnhs\b|\bgp\b|medic|crisis|suicid|emergenc/i,"Renu is a coach, not a doctor or crisis line. In an emergency call 999. If you’re struggling, Samaritans are free on 116 123, any time."],[/under ?18|\bteen|i.?m 1[0-7]\b|\bage\b|how old/i,"Renuvia is for adults (18 and over). If you’re younger, FRANK (talktofrank.com) or your GP can help."],[/workout|gym|fitness|train/i,"Yes: workouts, routines and progress are built in, and Renu can plan a workout for you, like 20 minutes at home with no kit."],[/android|iphone|ios|download|install|app store/i,"Renuvia runs in your browser on any phone. Add it to your Home Screen and it works like an app, offline too. No app store needed."]],S=["Can I cancel any time?","Is it free to try?","Is my data private?"];function I(t){return(R.find(([s])=>s.test(t))||[])[1]||null}var c=t=>document.getElementById(t)?.scrollIntoView({behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth",block:"start"});function x({onStart:t,onSignIn:s}){let[i,r]=u(!1),[o,d]=u(null),[p,m]=u(0),n=o==="few"?"base":o==="daily"?"plus":null,l=e=>{try{e&&localStorage.setItem("renuvia.wantPlan",JSON.stringify({plan:e,interval:i?"year":"month"}))}catch{}t()};return g(()=>(document.title="Renuvia: quit, rebuild and get stronger",()=>{document.title="Renuvia"}),[]),a`<div class="lp">
    <header class="lp-top">
      <nav class="lp-wrap lp-nav" aria-label="Main">
        <button type="button" class="lp-brand" onClick=${()=>c("lp-start")}><img src="icons/icon-192-v5.png" alt="" width="28" height="28" />Renuvia</button>
        <div class="lp-links">
          <button type="button" onClick=${()=>c("lp-how")}>How it works</button>
          <button type="button" onClick=${()=>c("lp-renu")}>Renu</button>
          <button type="button" onClick=${()=>c("lp-pricing")}>Pricing</button>
          <button type="button" onClick=${()=>c("lp-faq")}>FAQ</button>
        </div>
        <div class="lp-nav-end">
          <button type="button" class="lp-quiet" onClick=${s}>Sign In</button>
          <button type="button" class="lp-btn sm" onClick=${()=>l()}><span class="lp-long">Start Your Free Week</span><span class="lp-short">Start Free</span></button>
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
            <button type="button" class="lp-btn" onClick=${()=>l()}>Start Your Free Week</button>
            <button type="button" class="lp-btn ghost" onClick=${()=>c("lp-how")}>See How It Works</button>
          </div>
          <p class="lp-fine">7 days free, 25 messages with Renu, no card needed.</p>
        </div>
        <${C} />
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
              <button type="button" aria-pressed=${!i} onClick=${()=>r(!1)}>Monthly</button>
              <button type="button" aria-pressed=${i} onClick=${()=>r(!0)}>Yearly, save up to 23%</button>
            </div>
          </div>
          <div class="lp-plans">
            ${k.map(e=>a`<div key=${e.id} class=${`lp-plan ${n===e.id?"picked":""}`}>
              <div class="lp-plan-top"><h3>${e.name}</h3>${n===e.id&&a`<span>Recommended for you</span>`}</div>
              <p class="lp-muted">${e.blurb}</p>
              <p class="lp-amount"><b>${i?e.year:e.month}</b><span>${i?"a year":"a month"}</span></p>
              <p class="lp-fine">${i?`${e.perMonth} a month, you save ${e.saved} a year`:`Or ${e.year} a year, ${e.perMonth} a month`}</p>
              <p class="lp-msgs"><b>${e.messages} Renu messages</b> in any 30 days</p>
              <button type="button" class=${`lp-btn ${n===e.id?"":"ghost"} block`} onClick=${()=>l(e.id)}>Start Free, Then ${e.name}</button>
            </div>`)}
          </div>
          <div class="lp-pair">
            <div class="lp-box">
              <p class="lp-box-h">Not sure which? One question.</p>
              <p class="lp-muted">How often do you think you’d talk to Renu?</p>
              <div class="lp-choices">
                <button type="button" aria-pressed=${o==="few"} onClick=${()=>d("few")}>A few times a week</button>
                <button type="button" aria-pressed=${o==="daily"} onClick=${()=>d("daily")}>Most days, often</button>
              </div>
              <p class="lp-muted" aria-live="polite">${n==="base"?"Renuvia fits: 150 messages is about five a day, every day.":n==="plus"?"Renuvia Plus fits: 400 messages gives room for long chats most days.":"Pick one and we’ll suggest a plan. You can switch any time."}</p>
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
          ${b.map(([e,v],h)=>a`<div key=${e} class="lp-faq">
            <button type="button" aria-expanded=${p===h} onClick=${()=>m(p===h?-1:h)}>${e}<span aria-hidden="true">${p===h?"−":"+"}</span></button>
            ${p===h&&a`<p>${v}</p>`}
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

    <${q} onStart=${()=>l()} />
  </div>`}function C(){let[t,s]=u(0),i=f(0),r=()=>{if(clearInterval(i.current),s(0),matchMedia("(prefers-reduced-motion: reduce)").matches){s(y.length);return}setTimeout(()=>{i.current=setInterval(()=>s(d=>{let p=Math.min(y.length,d+3);return p>=y.length&&clearInterval(i.current),p}),28)},700)};g(()=>(r(),()=>clearInterval(i.current)),[]);let o=t>=y.length;return a`<div class="lp-demo">
    <div class="lp-demo-top">
      <${w} size=${36} thinking=${t===0} alive=${t>0} /><b>Renu</b><span class="lp-status">${o?"":t===0?"Thinking":"Writing"}</span>
      <button type="button" class="lp-mini" onClick=${r}>Replay</button>
    </div>
    <div class="lp-demo-chat">
      <p class="lp-me">${$}</p>
      <p class="lp-bot" aria-live="polite">${y.slice(0,t)}${!o&&a`<span class="lp-caret" aria-hidden="true"></span>`}</p>
      ${o&&a`<div class="lp-acts"><span>Start Craving Mode</span><span>Breathe</span></div>`}
    </div>
    <p class="lp-demo-foot">A real reply from Renu, written live. Renu is a coach, not a doctor. In an emergency, call 999.</p>
  </div>`}function q({onStart:t}){let[s,i]=u(!1),[r,o]=u(""),[d,p]=u([]),m=n=>{let l=n.trim();if(!l)return;let e=I(l);p(v=>[...v,{q:l,a:e||"I can’t answer that one here yet. Start your free week and you can ask Renu anything, or email hello@renuvia.app and a person will reply.",instant:!!e}].slice(-6)),o("")};return a`<aside class=${`lp-ask ${s?"open":""}`} aria-label="Ask Renu">
    <button type="button" class="lp-ask-head" aria-expanded=${s} onClick=${()=>i(!s)}><span class="lp-dot" aria-hidden="true"></span>Questions? Ask Renu<span aria-hidden="true" class="lp-ask-sign">${s?"−":"+"}</span></button>
    ${s&&a`<div class="lp-ask-body">
      ${d.map((n,l)=>a`<div key=${l} class="lp-ask-turn"><p class="lp-me">${n.q}</p><p>${n.a}</p>${n.instant?a`<p class="lp-fine">Instant answer from our FAQ</p>`:a`<button type="button" class="lp-btn sm" onClick=${t}>Start Your Free Week</button>`}</div>`)}
      <div class="lp-chips">${S.map(n=>a`<button key=${n} type="button" onClick=${()=>m(n)}>${n}</button>`)}</div>
      <form onSubmit=${n=>{n.preventDefault(),m(r)}}>
        <label for="lp-ask-in" class="lp-fine">Or type a question</label>
        <div class="lp-ask-row"><input id="lp-ask-in" value=${r} maxlength="300" placeholder="e.g. Does it work for snus?" onInput=${n=>o(n.target.value)} /><button type="submit" class="lp-btn sm" disabled=${!r.trim()}>Ask</button></div>
      </form>
    </div>`}
  </aside>`}export{b as FAQ,x as Landing,I as instantAnswer};
