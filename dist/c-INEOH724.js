/*r1*/
import{c as f}from"./c-XMI7YKR4.js";import"./c-T3QVEWKF.js";import{d as I}from"./c-HUXIUMHP.js";import{Aa as c,Ca as u,La as S,b as l,c as R,f as a}from"./c-FJ3BFPOT.js";import"./c-SANQD2RH.js";var m=[{id:"base",name:"Renuvia",month:"£6.49",year:"£59.99",perMonth:"£5.00",saved:"£17.89",messages:150},{id:"plus",name:"Renuvia Plus",month:"£9.99",year:"£99.99",perMonth:"£8.33",saved:"£19.89",messages:400}],C=[{title:"I’m craving",sub:"Ride it out together",c:"#5AC8FA",d:"M2 6c2-2 4-2 6 0s4 2 6 0 4-2 6 0M2 12c2-2 4-2 6 0s4 2 6 0 4-2 6 0M2 18c2-2 4-2 6 0s4 2 6 0 4-2 6 0"},{title:"Plan a workout",sub:"Fits your routines",c:"#30D158",d:"M6 5v14M18 5v14M3 8v8M21 8v8M6 12h12"},{title:"How am I doing?",sub:"A look at your week",c:"#3B9BFF",d:"M6 20V10M12 20V4M18 20v-6"},{title:"Sleep better",sub:"Simple tips tonight",c:"#A26BFF",d:"M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"}],w=[["Is my data private?","Yes. It’s encrypted before it’s stored, Renu only sees your progress if you switch that on, and you can download or delete everything from Settings at any time."],["How do I cancel?","In the app: Profile, Subscription, Cancel Plan. You keep your plan to the end of what you’ve paid for, and you can resume any time before then."],["Can I get a refund?","Within 14 days of first subscribing: tap Cancel and Get a Refund, and you see the amount before anything happens. It’s what you paid, less a fair share for the time and Renu messages you’ve used."],["What happens after the free week?","Nothing is charged: there’s no card on file. Choose a plan to keep using Renu. Your data stays, and SOS, crisis numbers and your data never need a plan."],["How is billing handled?","Stripe takes every payment, so Renuvia never sees your card. Change your card or plan, or see receipts, in Profile, Subscription."],["Is Renu a doctor?","No. Renu is a coach for over-18s. For medicines it points you to a GP or pharmacist. In an emergency call 999; Samaritans are free on 116 123."]],A=[[/cancel|stop (my|the) plan|unsubscribe/i,"Yes, any time. Cancel in Profile, Subscription. Your plan runs to the end of what you’ve paid for, then stops."],[/refund|money back/i,w[2][1]],[/free|trial|\btry\b/i,"Yes: 7 days and 25 messages with Renu, no card needed. Nothing is charged when it ends."],[/price|cost|how much|£|pay|plan/i,"Renuvia is £6.49 a month or £59.99 a year (150 Renu messages a month). Renuvia Plus is £9.99 a month or £99.99 a year (400). Top-ups: 100 more for £2.49."],[/privac|data|secure|safe|encrypt|delete/i,w[0][1]],[/vap|smok|cig|weed|cannabis|alcohol|drink|gambl|snus|pouch|energy/i,"Renuvia works for vaping, smoking, cannabis, alcohol, gambling, snus and pouches, and energy drinks. You can quit more than one at once."],[/doctor|\bnhs\b|\bgp\b|medic|crisis|suicid|emergenc/i,"Renu is a coach, not a doctor or crisis line. In an emergency call 999. If you’re struggling, Samaritans are free on 116 123, any time."],[/under ?18|\bteen|i.?m 1[0-7]\b|\bage\b|how old/i,"Renuvia is for adults (18 and over). If you’re younger, FRANK (talktofrank.com) or your GP can help."],[/workout|gym|fitness|train/i,"Yes: workouts, routines and progress are built in, and Renu can plan a workout for you, like 20 minutes at home with no kit."],[/android|iphone|ios|download|install|app store/i,"Renuvia runs in your browser on any phone. Add it to your Home Screen and it works like an app, offline too. No app store needed."]],P=["Can I cancel any time?","Is it free to try?","Is my data private?"];function M(p){return(A.find(([d])=>d.test(p))||[])[1]||null}function T({onStart:p,onSignIn:d}){let[t,y]=l("month"),[s,k]=l(null),[o,n]=l(-1),[i,h]=l(!1),v=()=>{try{s&&localStorage.setItem("renuvia.wantPlan",JSON.stringify({plan:s,interval:t}))}catch{}},g=()=>{c(),v(),p()};R(()=>(document.title="Renuvia: quit what’s holding you back",()=>{document.title="Renuvia"}),[]);let $=t==="year";return a`<div class="lp">
    <header class="lp-top">
      <span class="lp-brand"><img src="icons/icon-192-v5.png" alt="" width="34" height="34" />Renuvia</span>
      <button type="button" class="btn bill-glass-btn lp-signin" onClick=${()=>{c(),v(),d()}}>Sign In</button>
    </header>

    <main>
      <!-- On a phone: Renu, the words and the button, then the screenshots. On a laptop: words left, screenshots right. -->
      <section class="lp-hero-wrap">
        <div class="lp-hero">
          <div class="bill-hero lp-face"><span class="bill-hero-aurora" aria-hidden="true"></span><span class="bill-hero-face"><${f} size=${128} alive /></span></div>
          <h1>Quit what’s holding you back.</h1>
          <p class="lp-lead">Count your days and money saved, ride out cravings in five minutes, and train with Renu, your coach in your pocket.</p>
          <button type="button" class="btn bill-cta bill-cta-2 lp-cta" onClick=${g}><b>Start Your Free Week${u.chevron()}</b><small>7 days free · 25 messages with Renu · no card</small></button>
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
          ${C.map(e=>a`<div key=${e.title} class="card glass lp-ask-card">
            <span class="lp-ask-ic" style=${`background:color-mix(in srgb, ${e.c} 16%, transparent)`} aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke=${e.c} stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d=${e.d} /></svg></span>
            <b>${e.title}</b><span>${e.sub}</span>
          </div>`)}
        </div>
      </section>

      <section class="lp-sec">
        <h2>A week free. Then a plan if you want one.</h2>
        <p class="lp-sub">Both have everything in the app. Plus gives you more Renu.</p>
        <div class="lp-seg"><${S} value=${t} onChange=${y} options=${[{value:"month",label:"Monthly"},{value:"year",label:"Yearly"}]} /></div>
        <div class="lp-grid">
          ${m.map(e=>{let r=s===e.id;return a`<button key=${e.id} type="button" class=${`card bill-plan lp-plan ${r?"ai-card on":"glass"}`} aria-pressed=${r} onClick=${()=>{c(6),k(r?null:e.id)}}>
            <span class="bill-plan-top"><span class="bill-pick" aria-hidden="true">${r&&u.check()}</span><b>${e.name}</b></span>
            <span class="bill-amount"><b>${$?e.perMonth:e.month}</b><small>/month</small></span>
            <span class="bill-sub">${$?`${e.year} billed once a year`:"Billed monthly · cancel any time"}</span>
            ${$?a`<span class="bill-save">You save ${e.saved} a year</span>`:a`<span class="bill-save soft">Save ${e.saved} a year with yearly</span>`}
            <span class="bill-renu">${I("sparkles")}<span><b>${e.messages} Renu messages</b> a month</span></span>
          </button>`})}
        </div>
        <div class="lp-buy">
          <button type="button" class="btn bill-cta bill-cta-2 lp-cta" onClick=${g}>${s?a`<b>Continue with ${m.find(e=>e.id===s).name}${u.chevron()}</b><small>Free for 7 days, then ${m.find(e=>e.id===s)[t]} a ${t}</small>`:a`<b>Start Your Free Week${u.chevron()}</b><small>Pick a plan now, or choose later</small>`}</button>
        </div>
        <p class="lp-fine center">Need more one month? 100 extra messages for £2.49. Prices include VAT.</p>
      </section>

      <section class="lp-sec">
        <h2>Questions</h2>
        <div class="card lp-faq">
          ${w.map(([e,r],b)=>a`<div key=${e} class="lp-faq-item">
            <button type="button" aria-expanded=${o===b} onClick=${()=>{c(4),n(o===b?-1:b)}}>${e}<span aria-hidden="true">${o===b?"−":"+"}</span></button>
            ${o===b&&a`<p>${r}</p>`}
          </div>`)}
        </div>
      </section>

      <section class="lp-end">
        <button type="button" class="btn bill-cta bill-cta-2 lp-cta" onClick=${g}><b>${s?`Start Free, Then ${m.find(e=>e.id===s).name}`:"Start Your Free Week"}${u.chevron()}</b><small>${s?`${m.find(e=>e.id===s)[t]} a ${t} after your free week`:"7 days free · 25 messages with Renu · no card"}</small></button>
      </section>
    </main>

    <footer class="lp-foot">
      <span>Renuvia · Sold by Ioan Humphreys, trading as Renuvia</span>
      <span class="lp-foot-links"><a href="#terms">Terms of Sale</a><a href="#privacy">Privacy</a><a href="mailto:hello@renuvia.app">hello@renuvia.app</a></span>
    </footer>

    ${i?a`<${F} onClose=${()=>h(!1)} onStart=${g} />`:a`<button type="button" class="lp-renu-btn" aria-label="Ask Renu a question" onClick=${()=>{c(),h(!0)}}><${f} size=${56} alive /></button>`}
  </div>`}function F({onClose:p,onStart:d}){let[t,y]=l(""),[s,k]=l([]),o=n=>{let i=n.trim();if(!i)return;let h=M(i);k(v=>[...v,{q:i,a:h||"I can’t answer that one here yet. Start your free week and you can ask me anything, or email hello@renuvia.app and a person will reply.",instant:!!h}].slice(-6)),y("")};return a`<aside class="card lp-ask" aria-label="Ask Renu">
    <div class="lp-ask-head"><${f} size=${32} alive /><b>Ask Renu</b><button type="button" class="link" onClick=${p}>Close</button></div>
    <div class="lp-ask-body">
      ${!s.length&&a`<p class="lp-ask-hi">Hi, I’m Renu. Ask me anything about Renuvia before you start.</p>`}
      ${s.map((n,i)=>a`<div key=${i} class="lp-ask-turn"><p class="lp-me">${n.q}</p><p>${n.a}</p>${!n.instant&&a`<button type="button" class="btn btn-tinted lp-ask-start" onClick=${d}>Start Your Free Week</button>`}</div>`)}
      <div class="lp-chips">${P.map(n=>a`<button key=${n} type="button" onClick=${()=>o(n)}>${n}</button>`)}</div>
    </div>
    <form class="lp-ask-row" onSubmit=${n=>{n.preventDefault(),o(t)}}>
      <label for="lp-ask-in" class="sr-only">Ask a question</label>
      <input id="lp-ask-in" value=${t} maxlength="300" placeholder="Ask about Renuvia" onInput=${n=>y(n.target.value)} />
      <button type="submit" class="btn btn-primary" disabled=${!t.trim()}>Ask</button>
    </form>
  </aside>`}export{w as FAQ,T as Landing,M as instantAnswer};
