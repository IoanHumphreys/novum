/*r1*/
import{a as le,b as C,c as re}from"./c-3NQESIYG.js";import{b as j,c as P,d as B,e as H,f as K,g as q,h as X,i as z,j as J,k as Q,l as Z,m as ee,n as R,o as te,p as se,q as ne,r as ae}from"./c-TZEHMHSI.js";import"./c-SGCQ3UHU.js";import"./c-65DLM475.js";import{L as I,c as G,f as L}from"./c-T3QVEWKF.js";import"./c-HUXIUMHP.js";import{Aa as N,Ca as g,Ma as W,Ua as Y,b as k,c as U,f as n}from"./c-FJ3BFPOT.js";import"./c-SANQD2RH.js";var E=["base_month","base_year","plus_month","plus_year"],O={base:{month:649,year:5999},plus:{month:999,year:9999}},F=249,oe=e=>e*.015+20,pe={base_month:90,base_year:85,plus_month:200,plus_year:185},me={base_month:.45,base_year:.225,plus_month:.225,plus_year:.1},be={too_expensive:"too expensive",unused:"didn’t use it enough",low_quality:"Renu not helpful enough",missing_features:"missing something",switched_service:"using something else",other:"something else",payment_failed:"card kept failing",none:"didn’t say"},m=e=>e==null?"–":`£${(e/100).toFixed(2)}`,T=e=>e==null?"–":`£${Math.round(e/100).toLocaleString("en-GB")}`,ie=e=>e==null||!isFinite(e)?"–":`${Math.round(e*100)}%`,he=e=>{let t=Math.round((Date.now()-e)/6e4);return t<60?`${Math.max(1,t)} min ago`:t<1440?`${Math.round(t/60)} hr ago`:t<2880?"Yesterday":`${Math.round(t/1440)} days ago`},$e=e=>new Date(e).toLocaleDateString("en-GB",{day:"numeric",month:"short"}),[x,V]=[e=>e.split("_")[0],e=>e.split("_")[1]],D=[{id:"overview",label:"Overview",icon:g.home()},{id:"members",label:"Members",icon:g.users()},{id:"money",label:"Money",icon:g.pound()},{id:"renu",label:"Renu",icon:g.sparkle()},{id:"health",label:"App health",icon:g.pulse()},{id:"emails",label:"Emails",icon:g.mail()},{id:"log",label:"Action log",icon:g.shield()},{id:"launch",label:"Launch check",icon:g.checks()},{id:"tools",label:"Tools",icon:g.cloud()}];function Pe(){le("Owner hub · Renuvia");let e=G()?.user||{},t=D.some(p=>p.id===location.hash.slice(1))?location.hash.slice(1):"overview",[a,i]=k(t),[l,o]=k(null),[b,d]=k(null),[r,w]=k(null),[h,$]=k(!1),[v,M]=k(""),y=async()=>{M("");try{let[p,A,ue]=await Promise.all([I(),L("GET","/admin/money"),L("GET","/admin/hub")]);o(p),d(A),w(ue),$(!1)}catch(p){p.data?.adminCode?$(!0):M(p.message||"Couldn’t load the hub. Try again.")}};U(()=>{e.isAdmin&&y()},[]);let s=p=>{i(p),history.replaceState(null,"",`#${p}`),window.scrollTo(0,0)},c=[{label:"Your Account",href:"/account"},{label:"Open the App",href:"/"},{label:"Sign Out",onClick:re}];if(!e.isAdmin)return n`<${C} brand="Renuvia" items=${[]} links=${c}><header class="web-head"><h1>Owner hub</h1>
      <p>This page is for Renuvia’s owner. Your own account is at <a href="/account">renuvia.app/account</a>.</p></header><//>`;let u=D.find(p=>p.id===a)?.label,f;return h?f=n`<div class="web-narrow card web-card"><${ae} onDone=${y} /></div>`:v?f=n`<div class="web-narrow"><p class="auth-err">${v}</p><button type="button" class="btn btn-primary web-btn" onClick=${y}>Try Again</button></div>`:!l||!b||!r?f=n`<div class="web-narrow"><${Y} rows=${6} /></div>`:a==="overview"?f=n`<${we} d=${l} m=${b} h=${r} />`:f=(A=>n`<div class="web-narrow admin">${A}</div>`)({members:n`<${de} list=${r.nearLimit} full /><${z} users=${l.users} /><${J} list=${l.reports||[]} />`,money:n`<${B} m=${b} />`,renu:l.renu?n`<${te} r=${l.renu} />`:n`<p class="web-muted">Nothing yet.</p>`,health:n`<${se} h=${l.health} /><${Q} versions=${l.versions||[]} errors=${l.errors||[]} />`,emails:n`<${Z} mail=${l.mail} /><${H} />`,log:n`<${K} />`,launch:n`<${q} />`,tools:n`<${X} close=${()=>{}} /><${ee} /><${ne} list=${l.backups||[]} />
        ${l.tester&&n`<button type="button" class="btn web-btn web-btn-soft" onClick=${j}>Start My Billing Test Again</button>`}`}[a]),n`<${C} brand="Owner hub" items=${D} current=${a} pick=${s} links=${c}>
    <header class="web-head spread">
      <div><h1>${u}</h1>${a==="overview"&&n`<p>Worked out from your real members, payments and Renu use. Estimates say so.</p>`}</div>
      ${!h&&n`<button type="button" class="btn web-btn web-btn-soft" onClick=${()=>{N(),o(null),y()}}>Refresh</button>`}
    </header>
    ${f}
  <//>`}function ce(e,{scale:t=1,vat:a=!1,renuUsd:i=null,rate:l=1.3,price:o=null}={}){let b=V(e)==="year",d=o??O[x(e)][V(e)],r=b?d/12:d,w=oe(d)*t/(b?12:1),h=a?r/6:0,$=i==null?null:i*100/l;return{month:r,stripe:w,tax:h,renu:$,profit:r-w-h-($||0)}}var ye=()=>{let[e,t]=k(()=>{try{return localStorage.getItem("renuvia.hub.vat")==="1"}catch{return!1}});return[e,a=>{t(a);try{localStorage.setItem("renuvia.hub.vat",a?"1":"0")}catch{}}]};function we({d:e,m:t,h:a}){let[i,l]=ye(),o=a.stripeFees?.payments?a.stripeFees.scale:1,b=t.renu?.perMessage,d=E.map(s=>{let c=t.plans[s]||0,u=ce(s,{scale:o,vat:i,renuUsd:t.byPlan?.[s]?t.byPlan[s].avg:null});return{k:s,n:c,...u,total:c*u.profit}}),r={month:F,stripe:oe(F)*o,tax:i?F/6:0,renu:b==null?null:b*100*100/1.3};r.profit=r.month-r.stripe-r.tax-(r.renu||0);let w=t.topups?.n||0,h=s=>d.reduce((c,u)=>c+u.n*(u[s]||0),0)+w*(r[s]||0),$=h("month"),v=$?[["Profit",h("profit"),"p"],["Renu",h("renu"),"r"],["Stripe",h("stripe"),"s"],["VAT",h("tax"),"v"]]:null,M=(t.plans.base_month||0)+(t.plans.base_year||0),y=t.trials;return n`<div class="web-stack">
    <div class="web-tiles">
      <${_} label="Monthly revenue" value=${T(t.mrr)} note="Yearly plans as a twelfth" />
      <${_} label="Members paying" value=${t.paying} note=${`${M} Renuvia · ${t.paying-M} Plus`} />
      <${_} label="In free trial" value=${y?y.running:"–"} note=${a.trials?`${a.trials.week} end this week`:"Once paid plans start"} />
      <${_} label="Trials that pay" value=${ie(y?.rate)} note=${y?`${y.converted} of ${y.ended} ended trials`:"Once paid plans start"} />
      <${_} label="Left this month" value=${t.left30} note=${`${ie(t.churn)} of members`} />
      <${_} label="Average per member" value=${t.paying?m(t.mrr/t.paying):"–"} note="A month" />
    </div>

    <section class="card web-card" aria-labelledby="h-profit">
      <div class="web-card-h spread"><h2 id="h-profit">Profit per plan</h2><span class="web-switch"><span class="web-muted" aria-hidden="true">Take off VAT</span><${W} on=${i} onChange=${l} label="Take off VAT" /></span></div>
      <p class="web-muted small">Per member, each month (yearly plans spread over 12). Stripe: ${a.stripeFees?.payments?`scaled to your real fees, ${m(a.stripeFees.fees)} on ${a.stripeFees.payments} payments in 30 days`:"the standard UK card fee, 1.5% + 20p, until there are real payments"}. Renu: what each plan’s members actually cost in the last 30 days, at $1.30 to £1.</p>
      <div class="web-table-box"><table class="web-table">
        <thead><tr><th>Plan</th><th class="num">Price</th><th class="num">VAT</th><th class="num">Stripe</th><th class="num">Renu</th><th class="num">Profit each</th><th class="num">Members</th><th class="num">Profit a month</th></tr></thead>
        <tbody>
          ${d.map(s=>n`<tr key=${s.k}><td>${P[s.k]}</td><td class="num">${m(s.month)}</td><td class="num">${m(s.tax)}</td><td class="num">${m(s.stripe)}</td>
            <td class="num">${s.renu==null?"–":m(s.renu)}</td><td class="num b">${m(s.profit)}</td><td class="num">${s.n}</td><td class="num b">${T(s.total)}</td></tr>`)}
          <tr><td>Top-up (100 messages)</td><td class="num">${m(r.month)}</td><td class="num">${m(r.tax)}</td><td class="num">${m(r.stripe)}</td><td class="num">${r.renu==null?"–":m(r.renu)}</td>
            <td class="num b">${m(r.profit)}</td><td class="num">${w} sold</td><td class="num b">${T(w*r.profit)}</td></tr>
        </tbody>
      </table></div>
      <p class="web-muted small">${i?"VAT is taken off as a sixth of each price (20% included).":"VAT is £0 while you aren’t VAT-registered. Switch on Take off VAT once you are."} “–” means no use to go on yet: the profit leaves Renu out.</p>
    </section>

    <div class="web-grid2">
      <section class="card web-card" aria-labelledby="h-pound">
        <h2 id="h-pound">Where each £1 goes</h2>
        ${v?n`
          <div class="web-split" role="img" aria-label=${`Of each pound: ${v.map(([s,c])=>`${Math.round(c/$*100)}p ${s}`).join(", ")}`}>
            ${v.filter(([,s])=>s>0).map(([s,c,u])=>n`<i key=${s} class=${u} style=${`flex:${c}`}></i>`)}</div>
          <dl class="web-split-l">${v.map(([s,c,u])=>n`<div key=${s}><dt><i class=${u}></i>${s}</dt><dd>${Math.round(c/$*100)}p</dd></div>`)}</dl>`:n`<p class="web-muted">Shows once someone’s paying.</p>`}
      </section>
      <${ve} m=${t} h=${a} />
    </div>

    <${ge} m=${t} vat=${i} scale=${o} />

    <div class="web-grid2">
      <${ke} m=${t} h=${a} />
      <section class="card web-card" aria-labelledby="h-feed">
        <h2 id="h-feed">Activity</h2>
        ${a.feed.length?n`<ul class="web-feed">${a.feed.map((s,c)=>n`<li key=${c}><span>${fe(s)}</span><span class="web-muted">${he(s.at)}</span></li>`)}</ul>`:n`<p class="web-muted">Nothing in the last two weeks.</p>`}
      </section>
    </div>
  </div>`}var _=({label:e,value:t,note:a})=>n`<div class="card web-tile"><span>${e}</span><b>${t}</b><small>${a}</small></div>`,S=e=>e?`@${e}`:"A deleted account";function fe(e){return e.kind==="joined"?`New sign-up: ${S(e.username)}`:e.kind==="started"?`${S(e.username)} started ${P[e.plan]||"a plan"}`:e.kind==="failed"?`${S(e.username)}’s payment failed`:e.kind==="cancelled"?`${S(e.username)} cancelled: ${be[e.reason]||e.reason}`:e.kind==="refund"?`${S(e.username)} was refunded ${m(e.pence)}`:e.kind==="topup"?`${S(e.username)} bought 100 more messages`:e.kind}function de({list:e,full:t=!1}){let a=t?e:e.slice(0,4);return t&&!e.length?n`<section class="card web-card"><h2>Near their Renu limit</h2><p class="web-muted">Nobody is close to their limit.</p></section>`:a.map((i,l)=>n`<div key=${`n${l}`} class="web-alert"><i class="warn"></i><div>
    <b>${S(i.username)} is near their hidden Renu limit</b>
    <span>${R(i.cost)} of $${i.cap.toFixed(2)} in 30 days on ${i.plan==="trial"?"the free trial":P[i.plan]}.${i.plan.startsWith("base")?" They may want Plus.":""}</span></div></div>`)}function ve({m:e,h:t}){let a=Object.entries(t.trend||{}).filter(([,l])=>l.before>0&&l.now>l.before*1.1),i=t.nearLimit.length||a.length||e.pastDue;return n`<section class="card web-card" aria-labelledby="h-look">
    <h2 id="h-look">Needs a look</h2>
    ${!i&&n`<p class="web-muted">Nothing needs a look.</p>`}
    ${e.pastDue>0&&n`<div class="web-alert"><i class="warn"></i><div><b>${e.pastDue} ${e.pastDue===1?"payment":"payments"} failed</b><span>Stripe is retrying. They got the card-problem notice.</span></div></div>`}
    <${de} list=${t.nearLimit} />
    ${t.nearLimit.length>4&&n`<p class="web-muted small">And ${t.nearLimit.length-4} more under Members.</p>`}
    ${a.map(([l,o])=>n`<div key=${l} class="web-alert"><i></i><div><b>Profit per ${P[l]} member is falling</b>
      <span>Renu cost per member went from ${R(o.before)} to ${R(o.now)} a month.</span></div></div>`)}
  </section>`}function ge({m:e,vat:t,scale:a}){let i=e.paying>0,l={members:i?e.paying:100,base:649,plus:999,cents:e.renu?.perMessage?Math.round(e.renu.perMessage*1e4)/100:1.24,rate:1.3},[o,b]=k(l),d=Object.fromEntries(E.map(s=>[s,i?(e.plans[s]||0)/e.paying:me[s]])),r=Object.fromEntries(E.map(s=>[s,e.byPlan?.[s]?.avgMessages||pe[s]])),w=s=>E.reduce((c,u)=>{let f=s.members*d[u],p=u==="base_month"?s.base:u==="plus_month"?s.plus:null,A=ce(u,{scale:a,vat:t,renuUsd:r[u]*s.cents/100,rate:s.rate,price:p});return{rev:c.rev+f*A.month,profit:c.profit+f*A.profit}},{rev:0,profit:0}),h=w(l),$=w(o),v=$.profit-h.profit,M=s=>c=>b({...o,[s]:Number(c.target.value)}),y=[["members","Members",10,3e3,10,String(Math.round(o.members))],["base","Renuvia monthly price",299,1499,50,m(o.base)],["plus","Plus monthly price",499,1999,50,m(o.plus)],["cents","Renu cost per message",.2,4,.02,`${o.cents.toFixed(2)}¢`],["rate","Dollars per £1",1.1,1.5,.01,`$${o.rate.toFixed(2)}`]];return n`<section class="card web-card" aria-labelledby="h-whatif">
    <div class="web-card-h spread"><h2 id="h-whatif">What if</h2><button type="button" class="link" onClick=${()=>{N(),b(l)}}>Reset</button></div>
    <p class="web-muted small">${i?"Starts from today: your members, their mix of plans and how much they use Renu.":"An estimate: 100 members in a typical mix of plans, until people are paying."} Yearly prices stay as they are.</p>
    <div class="web-sliders">${y.map(([s,c,u,f,p,A])=>n`<label key=${s}>
      <span><span class="web-muted">${c}</span><b>${A}</b></span>
      <input type="range" min=${u} max=${f} step=${p} value=${o[s]} onInput=${M(s)} /></label>`)}</div>
    <div class="web-results">
      <div><span>Revenue a month</span><b>${T($.rev)}</b></div>
      <div><span>Profit a month</span><b>${T($.profit)}</b></div>
      <div><span>Against today</span><b>${v>=0?"+":"−"}${T(Math.abs(v))}</b></div>
    </div>
  </section>`}function ke({m:e,h:t}){let a=d=>V(d)==="year"?O[x(d)].year/12:O[x(d)].month,i=t.ending.reduce((d,r)=>d+(O[x(r.plan)]?a(r.plan):0),0),l=e.paying?e.mrr/e.paying:0,o=t.trials&&e.trials?.rate!=null?t.trials.month*e.trials.rate*l:0,b=t.renewals.reduce((d,r)=>d+r.pence,0);return n`<section class="card web-card" aria-labelledby="h-soon">
    <h2 id="h-soon">Coming up</h2>
    <dl class="web-dl wide">
      <dt>Expected next month</dt><dd>${T(e.mrr-i+o)}</dd>
      <dt>Trials ending this week</dt><dd>${t.trials?t.trials.week:"–"}</dd>
      <dt>Yearly renewals in 30 days</dt><dd>${t.renewals.length}${t.renewals.length?` · ${m(b)}`:""}</dd>
      <dt>Plans set to end</dt><dd>${t.ending.length}</dd>
    </dl>
    ${t.renewals.length>0&&n`<p class="web-muted small">Renewing: ${t.renewals.slice(0,6).map(d=>`${S(d.username)} on ${$e(d.at)}`).join(", ")}${t.renewals.length>6?"…":""}</p>`}
    <p class="web-muted small">Forecast: this month’s members, less plans set to end, plus trials ending in 30 days at your trial-to-paid rate. An estimate.</p>
  </section>`}export{Pe as Hub};
