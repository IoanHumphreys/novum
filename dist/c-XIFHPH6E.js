/*r1*/
import{b as N,k as H,l as L,o as W,p as I,q as K,s as J}from"./c-KWZD4ONF.js";import"./c-EIEP73QQ.js";import{c as O}from"./c-KDZGUY6L.js";import{Aa as u,Ca as h,G as S,Ga as E,H as A,Ja as P,K as M,Ka as _,N as b,R as T,V as x,Wa as B,b as C,c as F,f as a,v as g,x as f}from"./c-JFW7XU6C.js";import"./c-SANQD2RH.js";var V=B(()=>import("./c-X6A3EB4M.js"),"openSos");var R=t=>t==null?"#8A93A6":t<=2?"#30D158":t<=4?"#A8D84A":t<=6?"#FFD60A":t<=8?"#FF9F0A":"#FF453A",Y=[{l:"None",v:0},{l:"Mild",v:2},{l:"Noticeable",v:5},{l:"Strong",v:7},{l:"Intense",v:10}],j=t=>t==null?-1:t===0?0:t<=3?1:t<=6?2:t<=8?3:4,z=[0,1.6,3,4.4,5.8];function G({level:t}){let n=z[t];return a`<svg class="ci-moon ci-wave" viewBox="0 0 24 24" aria-hidden="true">
    <circle cx="12" cy="12" r="8" class="ci-moon-dark" />
    <path d=${`M5.6 12 q2.1 ${-n} 4.27 0 t4.27 0 t4.27 0`} class="ci-wave-line" />
  </svg>`}var q=0;function Q({level:t}){let[n]=C(()=>`mp${++q}`),c=t/5;return a`<svg class="ci-moon" viewBox="0 0 24 24" aria-hidden="true">
    <defs><mask id=${n}><rect width="24" height="24" fill="#fff" />${c<1&&a`<circle cx=${12-16*c} cy="12" r="8.6" fill="#000" />`}</mask></defs>
    <circle cx="12" cy="12" r="8" class="ci-moon-dark" />
    <circle cx="12" cy="12" r="8" class="ci-moon-lit" mask=${`url(#${n})`} />
  </svg>`}function is({s:t}){let n=S(),[c,$]=C(n),l=t.checkins[c]||{},d=s=>x(e=>{e.checkins[c]={...e.checkins[c]||{},...s,t:Date.now()}}),o=s=>{let e=S(M(A(c),s));e<=n&&(u(),$(e))},i=c===n,w=t.goals.filter(s=>s.type==="habit"),v=l.mood,D=s=>{$(s),window.scrollTo({top:0,behavior:"smooth"})},y=(s,e,r,p="")=>a`<section class="ci-sec ${p}"><div class="ci-t"><b>${s}</b>${e&&a`<small>${e}</small>`}</div>${r}</section>`;return a`<${_} title="Check-in">
    <div class="ci-day">
      <button class="icon-btn" onClick=${()=>o(-1)} aria-label="Previous day">${h.left()}</button>
      <div class="ci-day-t"><b>${i?"Today":b(c,{weekday:"long"})}</b><span>${b(c,{day:"numeric",month:"long"})}</span></div>
      <button class="icon-btn" onClick=${()=>o(1)} disabled=${i} aria-label="Next day">${h.chevron()}</button>
    </div>

    <div class="card ci-panel">
      ${y(i?"How are you feeling?":"How were you feeling?",v?a`<span class="ci-done">${h.check()} ${i?"Checked in":"Logged"}</span>`:"",a`
        <div class="ci-moods ${v?"picked":""}">
          ${g.map((s,e)=>a`<button key=${s.v} class="ci-m ${v===s.v?"on":""}" style=${`--c:${f[e]}`} onClick=${()=>{u(10),d({mood:s.v})}} aria-pressed=${v===s.v}>
            <${J} level=${s.v} /><span class="ci-m-l">${s.l}</span></button>`)}
        </div>`)}

      ${t.quits.length>0&&y("Cravings","",t.quits.map(s=>{let e=l[s.id],r=R(e);return a`<div class="ci-crave" key=${s.id} style=${`--c:${r}`}>
          <div class="ci-crave-top"><span>${s.label}</span></div>
          <div class="ci-sleep ci-waves" role="radiogroup" aria-label=${`${s.label} craving`}>
            ${Y.map((p,m)=>{let k=j(e)===m;return a`<button key=${p.l} class="ci-s ${k?"on":""}" style=${`--c:${R(p.v)}`}
              role="radio" aria-checked=${k} onClick=${()=>{u(8),d({[s.id]:k?void 0:p.v})}}><${G} level=${m} /><small>${p.l}</small></button>`})}
          </div>
        </div>`}))}

      ${y("Sleep last night","",a`<div class="ci-sleep">
        ${I.map((s,e)=>a`<button key=${s} class="ci-s ${l.sleep===e+1?"on":""}" style=${`--c:${K[e]}`} aria-pressed=${l.sleep===e+1}
          onClick=${()=>{u(8),d({sleep:l.sleep===e+1?void 0:e+1})}}><${Q} level=${e+1} /><small>${s}</small></button>`)}
      </div>`)}

      ${y("Notes","Optional",a`<div class="ci-note"><${W} key=${c} value=${l.note||""} onSave=${s=>d({note:s})} /></div>`)}

      ${w.length>0&&y(i?"Habits today":"Habits that day","",a`<div class="ci-habits">${w.map(s=>{let e=(s.ticks||[]).includes(c);return a`<div class="ci-habit" key=${s.id}>
          <span class="row-ic tinted" style=${`--c:${s.color}`}><${O} g=${s} /></span>
          <span class="row-main"><span class="row-title">${s.name}</span><span class="row-sub">${H(s)}</span></span>
          <button class="tick ${e?"on":""}" style="--c:${s.color}" aria-pressed=${e} onClick=${()=>L(s.id,c)}>${h.check()}</button>
        </div>`})}</div>`)}
    </div>

    ${t.quits.length>0&&a`<button class="card ci-sos tap" onClick=${()=>{u(),V()}}>
      <span class="row-ic tinted" style="--c:#5AC8FA"><${O} g=${{icon:"waves"}} /></span>
      <span class="row-main"><span class="row-title">Having a craving?</span><span class="row-sub">Breathe through it with SOS</span></span>
      <span class="row-chev">${h.chevron()}</span>
    </button>`}

    <${U} s=${t} day=${c} onPick=${D} />
  <//>`}function U({s:t,day:n,onPick:c}){let $=new Date,l=Array.from({length:7},(o,i)=>S(M($,i-6))),d=l.filter(o=>t.checkins[o]?.mood).length;return a`<section class="group">
    <div class="group-h-row"><h2 class="group-h">Last 7 days</h2>
      <button class="link sm b" onClick=${()=>X(t,n,c)}>See month ${h.chevron()}</button></div>
    <div class="card ci-week">
      ${l.map(o=>{let i=t.checkins[o]?.mood;return a`<button key=${o} class=${`ci-wd ${o===n?"sel":""} ${i?"has":""}`} style=${i?`--c:${f[i-1]}`:""}
          onClick=${()=>{u(),c(o)}} aria-label=${`${b(o,{weekday:"long",day:"numeric",month:"long"})}${i?`, ${g[i-1].l}`:", no check-in"}`}>
          <small>${b(o,{weekday:"short"}).slice(0,1)}</small>
          <i></i>
          <b>${A(o).getDate()}</b>
        </button>`})}
    </div>
    <p class="group-f">${d===7?"Every day this week. Brilliant.":`${d} of the last 7 days checked in. Tap a day to see or change it.`}</p>
  </section>`}function X(t,n,c){E($=>a`<${P} title="Your check-ins" right=${a`<button class="link b" onClick=${$}>Done</button>`} />
    <div class="sheet-body"><${ss} s=${T()} day=${n} onPick=${l=>{$(),c(l)}} />
      <p class="group-f">Tap a day to see or change that check-in.</p></div>`,{tall:!0})}var Z=["January","February","March","April","May","June","July","August","September","October","November","December"];function ss({s:t,day:n,onPick:c}){let $=S(),[l,d]=C(n.slice(0,7));F(()=>{d(n.slice(0,7))},[n.slice(0,7)]);let[o,i]=l.split("-").map(Number),w=(new Date(o,i-1,1).getDay()+6)%7,v=new Date(o,i,0).getDate(),D=s=>{let e=new Date(o,i-1+s,1),r=`${e.getFullYear()}-${N(e.getMonth()+1)}`;r<=$.slice(0,7)&&(u(),d(r))},y=Object.keys(t.checkins).filter(s=>s.startsWith(l)&&t.checkins[s].mood).length;return a`<div class="card cal">
    <div class="cal-top">
      <button class="icon-btn" onClick=${()=>D(-1)} aria-label="Previous month">${h.left()}</button>
      <div class="cal-t"><b>${Z[i-1]} ${o}</b><span>${y} check-in${y===1?"":"s"}</span></div>
      <button class="icon-btn" onClick=${()=>D(1)} disabled=${l>=$.slice(0,7)} aria-label="Next month">${h.chevron()}</button>
    </div>
    <div class="cal-grid">
      ${["M","T","W","T","F","S","S"].map((s,e)=>a`<span class="cal-wd" key=${"w"+e}>${s}</span>`)}
      ${Array.from({length:w},(s,e)=>a`<span key=${"b"+e}></span>`)}
      ${Array.from({length:v},(s,e)=>{let r=`${l}-${N(e+1)}`,p=t.checkins[r],m=p?.mood,k=r>$;return a`<button key=${r} class="cal-d ${m?"has":""} ${r===$?"today":""} ${r===n?"sel":""}" disabled=${k}
          style=${m?`--mc:${f[m-1]}`:""} aria-label=${`${b(r,{weekday:"long",day:"numeric",month:"long"})}${m?`, ${g[m-1].l}`:""}`}
          onClick=${()=>{u(),c(r)}}>${e+1}${p?.note?a`<i class="cal-note"></i>`:""}</button>`})}
    </div>
    <div class="cal-key">${g.map((s,e)=>a`<span key=${s.v}><i style="background:${f[e]}"></i>${s.l}</span>`)}</div>
  </div>`}export{is as CheckIn,ss as CheckinCalendar,Z as MONTH_NAMES};
