/*r1*/
import{c as b}from"./c-XMI7YKR4.js";import"./c-T3QVEWKF.js";import{Aa as l,La as f,b as r,c as k,f as a}from"./c-FJ3BFPOT.js";import"./c-SANQD2RH.js";var $=[{id:"base",name:"Renuvia",month:"£6.49",year:"£59.99",perMonth:"£5.00",saved:"£17.89",messages:150},{id:"plus",name:"Renuvia Plus",month:"£9.99",year:"£99.99",perMonth:"£8.33",saved:"£19.89",messages:400}],R=[{title:"I’m craving",sub:"Ride it out together",c:"#5AC8FA",d:"M2 6c2-2 4-2 6 0s4 2 6 0 4-2 6 0M2 12c2-2 4-2 6 0s4 2 6 0 4-2 6 0M2 18c2-2 4-2 6 0s4 2 6 0 4-2 6 0"},{title:"Plan a workout",sub:"Fits your routines",c:"#30D158",d:"M6 5v14M18 5v14M3 8v8M21 8v8M6 12h12"},{title:"How am I doing?",sub:"A look at your week",c:"#3B9BFF",d:"M6 20V10M12 20V4M18 20v-6"},{title:"Sleep better",sub:"Simple tips tonight",c:"#A26BFF",d:"M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"}],g=[["Is my data private?","Yes. It’s encrypted before it’s stored, Renu only sees your progress if you switch that on, and you can download or delete everything from Settings at any time."],["How do I cancel?","In the app: Profile, Subscription, Cancel Plan. You keep your plan to the end of what you’ve paid for, and you can resume any time before then."],["Can I get a refund?","Within 14 days of first subscribing: tap Cancel and Get a Refund, and you see the amount before anything happens. It’s what you paid, less a fair share for the time and Renu messages you’ve used."],["What happens after the free week?","Nothing is charged: there’s no card on file. Choose a plan to keep using Renu. Your data stays, and SOS, crisis numbers and your data never need a plan."],["How is billing handled?","Stripe takes every payment, so Renuvia never sees your card. Change your card or plan, or see receipts, in Profile, Subscription."],["Is Renu a doctor?","No. Renu is a coach for over-18s. For medicines it points you to a GP or pharmacist. In an emergency call 999; Samaritans are free on 116 123."]],S=[[/cancel|stop (my|the) plan|unsubscribe/i,"Yes, any time. Cancel in Profile, Subscription. Your plan runs to the end of what you’ve paid for, then stops."],[/refund|money back/i,g[2][1]],[/free|trial|\btry\b/i,"Yes: 7 days and 25 messages with Renu, no card needed. Nothing is charged when it ends."],[/price|cost|how much|£|pay|plan/i,"Renuvia is £6.49 a month or £59.99 a year (150 Renu messages a month). Renuvia Plus is £9.99 a month or £99.99 a year (400). Top-ups: 100 more for £2.49."],[/privac|data|secure|safe|encrypt|delete/i,g[0][1]],[/vap|smok|cig|weed|cannabis|alcohol|drink|gambl|snus|pouch|energy/i,"Renuvia works for vaping, smoking, cannabis, alcohol, gambling, snus and pouches, and energy drinks. You can quit more than one at once."],[/doctor|\bnhs\b|\bgp\b|medic|crisis|suicid|emergenc/i,"Renu is a coach, not a doctor or crisis line. In an emergency call 999. If you’re struggling, Samaritans are free on 116 123, any time."],[/under ?18|\bteen|i.?m 1[0-7]\b|\bage\b|how old/i,"Renuvia is for adults (18 and over). If you’re younger, FRANK (talktofrank.com) or your GP can help."],[/workout|gym|fitness|train/i,"Yes: workouts, routines and progress are built in, and Renu can plan a workout for you, like 20 minutes at home with no kit."],[/android|iphone|ios|download|install|app store/i,"Renuvia runs in your browser on any phone. Add it to your Home Screen and it works like an app, offline too. No app store needed."]],I=["Can I cancel any time?","Is it free to try?","Is my data private?"];function A(u){return(S.find(([c])=>c.test(u))||[])[1]||null}function Y({onStart:u,onSignIn:c}){let[s,y]=r("month"),[t,v]=r(null),[o,n]=r(-1),[i,p]=r(!1),d=()=>{l();try{t&&localStorage.setItem("renuvia.wantPlan",JSON.stringify({plan:t,interval:s}))}catch{}u()};k(()=>(document.title="Renuvia: quit what’s holding you back",()=>{document.title="Renuvia"}),[]);let m=s==="year";return a`<div class="lp">
    <header class="lp-top">
      <span class="lp-brand"><img src="icons/icon-192-v5.png" alt="" width="34" height="34" />Renuvia</span>
      <button type="button" class="btn btn-plain lp-signin" onClick=${()=>{l(),c()}}>Sign In</button>
    </header>

    <main>
      <section class="lp-hero">
        <${b} size=${128} alive />
        <h1>Quit what’s holding you back.</h1>
        <p class="lp-lead">Count your days and money saved, ride out cravings in five minutes, and train with Renu, your coach in your pocket.</p>
        <button type="button" class="btn btn-primary lp-cta" onClick=${d}>Start Your Free Week</button>
        <p class="lp-fine">7 days free · 25 messages with Renu · no card</p>
      </section>

      <section class="lp-shots" aria-label="The app">
        <img src="img/landing/home.png" alt="Renuvia’s home screen: days free and money saved" width="390" height="844" />
        <img src="img/landing/renu.png" alt="Chatting with Renu, who builds a workout" width="390" height="844" loading="lazy" />
      </section>

      <section class="lp-sec">
        <h2>Ask Renu anything</h2>
        <p class="lp-sub">It knows your streaks, check-ins and workouts, if you let it.</p>
        <div class="lp-grid">
          ${R.map(e=>a`<div key=${e.title} class="card lp-ask-card">
            <span class="lp-ask-ic" style=${`background:color-mix(in srgb, ${e.c} 16%, transparent)`} aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke=${e.c} stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d=${e.d} /></svg></span>
            <b>${e.title}</b><span>${e.sub}</span>
          </div>`)}
        </div>
      </section>

      <section class="lp-sec">
        <h2>A week free. Then a plan if you want one.</h2>
        <p class="lp-sub">Both have everything in the app. Plus gives you more Renu.</p>
        <div class="lp-seg"><${f} value=${s} onChange=${y} options=${[{value:"month",label:"Monthly"},{value:"year",label:"Yearly"}]} /></div>
        <div class="lp-grid">
          ${$.map(e=>a`<button key=${e.id} type="button" class=${`card lp-plan ${t===e.id?"on":""}`} aria-pressed=${t===e.id} onClick=${()=>{l(6),v(t===e.id?null:e.id)}}>
            <b>${e.name}</b>
            <span class="lp-price"><strong>${m?e.year:e.month}</strong> ${m?"a year":"a month"}</span>
            <span class=${`lp-note ${m?"save":""}`}>${m?`${e.perMonth} a month · save ${e.saved}`:`or ${e.year} a year`}</span>
            <span class="lp-msgs"><b>${e.messages}</b> Renu messages a month</span>
          </button>`)}
        </div>
        <p class="lp-fine center">Need more one month? 100 extra messages for £2.49. Prices include VAT.</p>
      </section>

      <section class="lp-sec">
        <h2>Questions</h2>
        <div class="card lp-faq">
          ${g.map(([e,w],h)=>a`<div key=${e} class="lp-faq-item">
            <button type="button" aria-expanded=${o===h} onClick=${()=>{l(4),n(o===h?-1:h)}}>${e}<span aria-hidden="true">${o===h?"−":"+"}</span></button>
            ${o===h&&a`<p>${w}</p>`}
          </div>`)}
        </div>
      </section>

      <section class="lp-end">
        <button type="button" class="btn btn-primary lp-cta" onClick=${d}>${t?`Start Free, Then ${$.find(e=>e.id===t).name}`:"Start Your Free Week"}</button>
      </section>
    </main>

    <footer class="lp-foot">
      <span>Renuvia · Sold by Ioan Humphreys, trading as Renuvia</span>
      <span class="lp-foot-links"><a href="#terms">Terms of Sale</a><a href="#privacy">Privacy</a><a href="mailto:hello@renuvia.app">hello@renuvia.app</a></span>
    </footer>

    ${i?a`<${C} onClose=${()=>p(!1)} onStart=${d} />`:a`<button type="button" class="lp-renu-btn" aria-label="Ask Renu a question" onClick=${()=>{l(),p(!0)}}><${b} size=${56} alive /></button>`}
  </div>`}function C({onClose:u,onStart:c}){let[s,y]=r(""),[t,v]=r([]),o=n=>{let i=n.trim();if(!i)return;let p=A(i);v(d=>[...d,{q:i,a:p||"I can’t answer that one here yet. Start your free week and you can ask me anything, or email hello@renuvia.app and a person will reply.",instant:!!p}].slice(-6)),y("")};return a`<aside class="card lp-ask" aria-label="Ask Renu">
    <div class="lp-ask-head"><${b} size=${32} alive /><b>Ask Renu</b><button type="button" class="link" onClick=${u}>Close</button></div>
    <div class="lp-ask-body">
      ${!t.length&&a`<p class="lp-ask-hi">Hi, I’m Renu. Ask me anything about Renuvia before you start.</p>`}
      ${t.map((n,i)=>a`<div key=${i} class="lp-ask-turn"><p class="lp-me">${n.q}</p><p>${n.a}</p>${!n.instant&&a`<button type="button" class="btn btn-tinted lp-ask-start" onClick=${c}>Start Your Free Week</button>`}</div>`)}
      <div class="lp-chips">${I.map(n=>a`<button key=${n} type="button" onClick=${()=>o(n)}>${n}</button>`)}</div>
    </div>
    <form class="lp-ask-row" onSubmit=${n=>{n.preventDefault(),o(s)}}>
      <label for="lp-ask-in" class="sr-only">Ask a question</label>
      <input id="lp-ask-in" value=${s} maxlength="300" placeholder="Ask about Renuvia" onInput=${n=>y(n.target.value)} />
      <button type="submit" class="btn btn-primary" disabled=${!s.trim()}>Ask</button>
    </form>
  </aside>`}export{g as FAQ,Y as Landing,A as instantAnswer};
