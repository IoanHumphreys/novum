/*r1*/
import{b as q,c as P,d as X,e as z,f as J,g as Q,h as Z,i as ee,j as te,k as se,l as ne,m as ae,n as E,o as le,p as re,q as oe,r as ie}from"./c-AHKHWR73.js";import{a as B,b as H,c as R,d as K}from"./c-V7B4MRMP.js";import"./c-SGCQ3UHU.js";import"./c-65DLM475.js";import{L as W,c as I,f as N}from"./c-T3QVEWKF.js";import"./c-HUXIUMHP.js";import{Aa as F,Ca as g,Ma as Y,Ua as j,b as k,c as U,f as n}from"./c-FJ3BFPOT.js";import"./c-SANQD2RH.js";var O=["base_month","base_year","plus_month","plus_year"],x={base:{month:649,year:5999},plus:{month:999,year:9999}},D=249,ce=e=>e*.015+20,be={base_month:90,base_year:85,plus_month:200,plus_year:185},he={base_month:.45,base_year:.225,plus_month:.225,plus_year:.1},$e={too_expensive:"too expensive",unused:"didn’t use it enough",low_quality:"Renu not helpful enough",missing_features:"missing something",switched_service:"using something else",other:"something else",payment_failed:"card kept failing",none:"didn’t say"},m=e=>e==null?"–":`£${(e/100).toFixed(2)}`,T=e=>e==null?"–":`£${Math.round(e/100).toLocaleString("en-GB")}`,de=e=>e==null||!isFinite(e)?"–":`${Math.round(e*100)}%`,we=e=>{let t=Math.round((Date.now()-e)/6e4);return t<60?`${Math.max(1,t)} min ago`:t<1440?`${Math.round(t/60)} hr ago`:t<2880?"Yesterday":`${Math.round(t/1440)} days ago`},ye=e=>new Date(e).toLocaleDateString("en-GB",{day:"numeric",month:"short"}),[C,G]=[e=>e.split("_")[0],e=>e.split("_")[1]],V=[{id:"overview",label:"Overview",icon:g.home()},{id:"members",label:"Members",icon:g.users()},{id:"money",label:"Money",icon:g.pound()},{id:"renu",label:"Renu",icon:g.sparkle()},{id:"health",label:"App health",icon:g.pulse()},{id:"emails",label:"Emails",icon:g.mail()},{id:"log",label:"Action log",icon:g.shield()},{id:"launch",label:"Launch check",icon:g.checks()},{id:"tools",label:"Tools",icon:g.cloud()}];function Ee(){H("Owner hub · Renuvia");let e=I()?.user||{},t=V.some(p=>p.id===location.hash.slice(1))?location.hash.slice(1):"overview",[a,o]=k(t),[l,i]=k(null),[b,d]=k(null),[r,y]=k(null),[h,$]=k(!1),[f,S]=k(""),w=async()=>{S("");try{let[p,L,me]=await Promise.all([W(),N("GET","/admin/money"),N("GET","/admin/hub")]);i(p),d(L),y(me),$(!1)}catch(p){p.data?.adminCode?$(!0):S(p.message||"Couldn’t load the hub. Try again.")}},s=B();U(()=>{e.isAdmin&&s&&w()},[]);let c=p=>{o(p),history.replaceState(null,"",`#${p}`),window.scrollTo(0,0)},u=[{label:"Your Account",href:"/account"},{label:"Open the App",href:"/"},{label:"Sign Out",onClick:K}];if(!e.isAdmin)return n`<${R} brand="Renuvia" items=${[]} links=${u}><header class="web-head"><h1>Owner hub</h1>
      <p>This page is for Renuvia’s owner. Your own account is at <a href="/account">renuvia.app/account</a>.</p></header><//>`;if(!s)return n`<${R} brand="Owner hub" items=${[]} links=${u}><header class="web-head"><h1>Open this on a computer</h1>
      <p>The owner hub is made for a laptop or computer, so it doesn’t open on phones or iPads. Go to <b>renuvia.app/admin</b> on your laptop.</p></header><//>`;let M=V.find(p=>p.id===a)?.label,v;return h?v=n`<div class="web-narrow card web-card"><${ie} onDone=${w} /></div>`:f?v=n`<div class="web-narrow"><p class="auth-err">${f}</p><button type="button" class="btn btn-primary web-btn" onClick=${w}>Try Again</button></div>`:!l||!b||!r?v=n`<div class="web-narrow"><${j} rows=${6} /></div>`:a==="overview"?v=n`<${ve} d=${l} m=${b} h=${r} />`:v=(L=>n`<div class="web-narrow admin">${L}</div>`)({members:n`<${pe} list=${r.nearLimit} full /><${ee} users=${l.users} /><${te} list=${l.reports||[]} />`,money:n`<${X} m=${b} />`,renu:l.renu?n`<${le} r=${l.renu} />`:n`<p class="web-muted">Nothing yet.</p>`,health:n`<${re} h=${l.health} /><${se} versions=${l.versions||[]} errors=${l.errors||[]} />`,emails:n`<${ne} mail=${l.mail} /><${z} />`,log:n`<${J} />`,launch:n`<${Q} />`,tools:n`<${Z} close=${()=>{}} /><${ae} /><${oe} list=${l.backups||[]} />
        ${l.tester&&n`<button type="button" class="btn web-btn web-btn-soft" onClick=${q}>Start My Billing Test Again</button>`}`}[a]),n`<${R} brand="Owner hub" items=${V} current=${a} pick=${c} links=${u}>
    <header class="web-head spread">
      <div><h1>${M}</h1>${a==="overview"&&n`<p>Worked out from your real members, payments and Renu use. Estimates say so.</p>`}</div>
      ${!h&&n`<button type="button" class="btn web-btn web-btn-soft" onClick=${()=>{F(),i(null),w()}}>Refresh</button>`}
    </header>
    ${v}
  <//>`}function ue(e,{scale:t=1,vat:a=!1,renuUsd:o=null,rate:l=1.3,price:i=null}={}){let b=G(e)==="year",d=i??x[C(e)][G(e)],r=b?d/12:d,y=ce(d)*t/(b?12:1),h=a?r/6:0,$=o==null?null:o*100/l;return{month:r,stripe:y,tax:h,renu:$,profit:r-y-h-($||0)}}var fe=()=>{let[e,t]=k(()=>{try{return localStorage.getItem("renuvia.hub.vat")==="1"}catch{return!1}});return[e,a=>{t(a);try{localStorage.setItem("renuvia.hub.vat",a?"1":"0")}catch{}}]};function ve({d:e,m:t,h:a}){let[o,l]=fe(),i=a.stripeFees?.payments?a.stripeFees.scale:1,b=t.renu?.perMessage,d=O.map(s=>{let c=t.plans[s]||0,u=ue(s,{scale:i,vat:o,renuUsd:t.byPlan?.[s]?t.byPlan[s].avg:null});return{k:s,n:c,...u,total:c*u.profit}}),r={month:D,stripe:ce(D)*i,tax:o?D/6:0,renu:b==null?null:b*100*100/1.3};r.profit=r.month-r.stripe-r.tax-(r.renu||0);let y=t.topups?.n||0,h=s=>d.reduce((c,u)=>c+u.n*(u[s]||0),0)+y*(r[s]||0),$=h("month"),f=$?[["Profit",h("profit"),"p"],["Renu",h("renu"),"r"],["Stripe",h("stripe"),"s"],["VAT",h("tax"),"v"]]:null,S=(t.plans.base_month||0)+(t.plans.base_year||0),w=t.trials;return n`<div class="web-stack">
    <div class="web-tiles">
      <${_} label="Monthly revenue" value=${T(t.mrr)} note="Yearly plans as a twelfth" />
      <${_} label="Members paying" value=${t.paying} note=${`${S} Renuvia · ${t.paying-S} Plus`} />
      <${_} label="In free trial" value=${w?w.running:"–"} note=${a.trials?`${a.trials.week} end this week`:"Once paid plans start"} />
      <${_} label="Trials that pay" value=${de(w?.rate)} note=${w?`${w.converted} of ${w.ended} ended trials`:"Once paid plans start"} />
      <${_} label="Left this month" value=${t.left30} note=${`${de(t.churn)} of members`} />
      <${_} label="Average per member" value=${t.paying?m(t.mrr/t.paying):"–"} note="A month" />
    </div>

    <section class="card web-card" aria-labelledby="h-profit">
      <div class="web-card-h spread"><h2 id="h-profit">Profit per plan</h2><span class="web-switch"><span class="web-muted" aria-hidden="true">Take off VAT</span><${Y} on=${o} onChange=${l} label="Take off VAT" /></span></div>
      <p class="web-muted small">Per member, each month (yearly plans spread over 12). Stripe: ${a.stripeFees?.payments?`scaled to your real fees, ${m(a.stripeFees.fees)} on ${a.stripeFees.payments} payments in 30 days`:"the standard UK card fee, 1.5% + 20p, until there are real payments"}. Renu: what each plan’s members actually cost in the last 30 days, at $1.30 to £1.</p>
      <div class="web-table-box"><table class="web-table">
        <thead><tr><th>Plan</th><th class="num">Price</th><th class="num">VAT</th><th class="num">Stripe</th><th class="num">Renu</th><th class="num">Profit each</th><th class="num">Members</th><th class="num">Profit a month</th></tr></thead>
        <tbody>
          ${d.map(s=>n`<tr key=${s.k}><td>${P[s.k]}</td><td class="num">${m(s.month)}</td><td class="num">${m(s.tax)}</td><td class="num">${m(s.stripe)}</td>
            <td class="num">${s.renu==null?"–":m(s.renu)}</td><td class="num b">${m(s.profit)}</td><td class="num">${s.n}</td><td class="num b">${T(s.total)}</td></tr>`)}
          <tr><td>Top-up (100 messages)</td><td class="num">${m(r.month)}</td><td class="num">${m(r.tax)}</td><td class="num">${m(r.stripe)}</td><td class="num">${r.renu==null?"–":m(r.renu)}</td>
            <td class="num b">${m(r.profit)}</td><td class="num">${y} sold</td><td class="num b">${T(y*r.profit)}</td></tr>
        </tbody>
      </table></div>
      <p class="web-muted small">${o?"VAT is taken off as a sixth of each price (20% included).":"VAT is £0 while you aren’t VAT-registered. Switch on Take off VAT once you are."} “–” means no use to go on yet: the profit leaves Renu out.</p>
    </section>

    <div class="web-grid2">
      <section class="card web-card" aria-labelledby="h-pound">
        <h2 id="h-pound">Where each £1 goes</h2>
        ${f?n`
          <div class="web-split" role="img" aria-label=${`Of each pound: ${f.map(([s,c])=>`${Math.round(c/$*100)}p ${s}`).join(", ")}`}>
            ${f.filter(([,s])=>s>0).map(([s,c,u])=>n`<i key=${s} class=${u} style=${`flex:${c}`}></i>`)}</div>
          <dl class="web-split-l">${f.map(([s,c,u])=>n`<div key=${s}><dt><i class=${u}></i>${s}</dt><dd>${Math.round(c/$*100)}p</dd></div>`)}</dl>`:n`<p class="web-muted">Shows once someone’s paying.</p>`}
      </section>
      <${ke} m=${t} h=${a} />
    </div>

    <${Ae} m=${t} vat=${o} scale=${i} />

    <div class="web-grid2">
      <${Se} m=${t} h=${a} />
      <section class="card web-card" aria-labelledby="h-feed">
        <h2 id="h-feed">Activity</h2>
        ${a.feed.length?n`<ul class="web-feed">${a.feed.map((s,c)=>n`<li key=${c}><span>${ge(s)}</span><span class="web-muted">${we(s.at)}</span></li>`)}</ul>`:n`<p class="web-muted">Nothing in the last two weeks.</p>`}
      </section>
    </div>
  </div>`}var _=({label:e,value:t,note:a})=>n`<div class="card web-tile"><span>${e}</span><b>${t}</b><small>${a}</small></div>`,A=e=>e?`@${e}`:"A deleted account";function ge(e){return e.kind==="joined"?`New sign-up: ${A(e.username)}`:e.kind==="started"?`${A(e.username)} started ${P[e.plan]||"a plan"}`:e.kind==="failed"?`${A(e.username)}’s payment failed`:e.kind==="cancelled"?`${A(e.username)} cancelled: ${$e[e.reason]||e.reason}`:e.kind==="refund"?`${A(e.username)} was refunded ${m(e.pence)}`:e.kind==="topup"?`${A(e.username)} bought 100 more messages`:e.kind}function pe({list:e,full:t=!1}){let a=t?e:e.slice(0,4);return t&&!e.length?n`<section class="card web-card"><h2>Near their Renu limit</h2><p class="web-muted">Nobody is close to their limit.</p></section>`:a.map((o,l)=>n`<div key=${`n${l}`} class="web-alert"><i class="warn"></i><div>
    <b>${A(o.username)} is near their hidden Renu limit</b>
    <span>${E(o.cost)} of $${o.cap.toFixed(2)} in 30 days on ${o.plan==="trial"?"the free trial":P[o.plan]}.${o.plan.startsWith("base")?" They may want Plus.":""}</span></div></div>`)}function ke({m:e,h:t}){let a=Object.entries(t.trend||{}).filter(([,l])=>l.before>0&&l.now>l.before*1.1),o=t.nearLimit.length||a.length||e.pastDue;return n`<section class="card web-card" aria-labelledby="h-look">
    <h2 id="h-look">Needs a look</h2>
    ${!o&&n`<p class="web-muted">Nothing needs a look.</p>`}
    ${e.pastDue>0&&n`<div class="web-alert"><i class="warn"></i><div><b>${e.pastDue} ${e.pastDue===1?"payment":"payments"} failed</b><span>Stripe is retrying. They got the card-problem notice.</span></div></div>`}
    <${pe} list=${t.nearLimit} />
    ${t.nearLimit.length>4&&n`<p class="web-muted small">And ${t.nearLimit.length-4} more under Members.</p>`}
    ${a.map(([l,i])=>n`<div key=${l} class="web-alert"><i></i><div><b>Profit per ${P[l]} member is falling</b>
      <span>Renu cost per member went from ${E(i.before)} to ${E(i.now)} a month.</span></div></div>`)}
  </section>`}function Ae({m:e,vat:t,scale:a}){let o=e.paying>0,l={members:o?e.paying:100,base:649,plus:999,cents:e.renu?.perMessage?Math.round(e.renu.perMessage*1e4)/100:1.24,rate:1.3},[i,b]=k(l),d=Object.fromEntries(O.map(s=>[s,o?(e.plans[s]||0)/e.paying:he[s]])),r=Object.fromEntries(O.map(s=>[s,e.byPlan?.[s]?.avgMessages||be[s]])),y=s=>O.reduce((c,u)=>{let M=s.members*d[u],v=u==="base_month"?s.base:u==="plus_month"?s.plus:null,p=ue(u,{scale:a,vat:t,renuUsd:r[u]*s.cents/100,rate:s.rate,price:v});return{rev:c.rev+M*p.month,profit:c.profit+M*p.profit}},{rev:0,profit:0}),h=y(l),$=y(i),f=$.profit-h.profit,S=s=>c=>b({...i,[s]:Number(c.target.value)}),w=[["members","Members",10,3e3,10,String(Math.round(i.members))],["base","Renuvia monthly price",299,1499,50,m(i.base)],["plus","Plus monthly price",499,1999,50,m(i.plus)],["cents","Renu cost per message",.2,4,.02,`${i.cents.toFixed(2)}¢`],["rate","Dollars per £1",1.1,1.5,.01,`$${i.rate.toFixed(2)}`]];return n`<section class="card web-card" aria-labelledby="h-whatif">
    <div class="web-card-h spread"><h2 id="h-whatif">What if</h2><button type="button" class="link" onClick=${()=>{F(),b(l)}}>Reset</button></div>
    <p class="web-muted small">${o?"Starts from today: your members, their mix of plans and how much they use Renu.":"An estimate: 100 members in a typical mix of plans, until people are paying."} Yearly prices stay as they are.</p>
    <div class="web-sliders">${w.map(([s,c,u,M,v,p])=>n`<label key=${s}>
      <span><span class="web-muted">${c}</span><b>${p}</b></span>
      <input type="range" min=${u} max=${M} step=${v} value=${i[s]} onInput=${S(s)} /></label>`)}</div>
    <div class="web-results">
      <div><span>Revenue a month</span><b>${T($.rev)}</b></div>
      <div><span>Profit a month</span><b>${T($.profit)}</b></div>
      <div><span>Against today</span><b>${f>=0?"+":"−"}${T(Math.abs(f))}</b></div>
    </div>
  </section>`}function Se({m:e,h:t}){let a=d=>G(d)==="year"?x[C(d)].year/12:x[C(d)].month,o=t.ending.reduce((d,r)=>d+(x[C(r.plan)]?a(r.plan):0),0),l=e.paying?e.mrr/e.paying:0,i=t.trials&&e.trials?.rate!=null?t.trials.month*e.trials.rate*l:0,b=t.renewals.reduce((d,r)=>d+r.pence,0);return n`<section class="card web-card" aria-labelledby="h-soon">
    <h2 id="h-soon">Coming up</h2>
    <dl class="web-dl wide">
      <dt>Expected next month</dt><dd>${T(e.mrr-o+i)}</dd>
      <dt>Trials ending this week</dt><dd>${t.trials?t.trials.week:"–"}</dd>
      <dt>Yearly renewals in 30 days</dt><dd>${t.renewals.length}${t.renewals.length?` · ${m(b)}`:""}</dd>
      <dt>Plans set to end</dt><dd>${t.ending.length}</dd>
    </dl>
    ${t.renewals.length>0&&n`<p class="web-muted small">Renewing: ${t.renewals.slice(0,6).map(d=>`${A(d.username)} on ${ye(d.at)}`).join(", ")}${t.renewals.length>6?"…":""}</p>`}
    <p class="web-muted small">Forecast: this month’s members, less plans set to end, plus trials ending in 30 days at your trial-to-paid rate. An estimate.</p>
  </section>`}export{Ee as Hub};
