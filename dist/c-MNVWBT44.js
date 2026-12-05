/*r1*/
import{b as N,k as L,l as W,o as I,p as K,q as J,s as R}from"./c-HE4WK7UW.js";import"./c-T3QVEWKF.js";import{c as O}from"./c-UCHYTFER.js";import{Ca as h,Ea as u,G as S,H as A,Ia as P,K as M,La as _,Ma as B,N as b,R as T,V as x,Ya as H,b as C,c as F,f as a,sa as E,v as g,x as f}from"./c-VZTQZ4NN.js";import"./c-SANQD2RH.js";var Y=H(()=>import("./c-H7C2YGI2.js"),"openSos");var V=t=>t==null?"#8A93A6":t<=2?"#30D158":t<=4?"#A8D84A":t<=6?"#FFD60A":t<=8?"#FF9F0A":"#FF453A",j=[{l:"None",v:0},{l:"Mild",v:2},{l:"Noticeable",v:5},{l:"Strong",v:7},{l:"Intense",v:10}],z=t=>t==null?-1:t===0?0:t<=3?1:t<=6?2:t<=8?3:4,G=[0,1.6,3,4.4,5.8];function q({level:t}){let n=G[t];return a`<svg class="ci-moon ci-wave" viewBox="0 0 24 24" aria-hidden="true">
    <circle cx="12" cy="12" r="8" class="ci-moon-dark" />
    <path d=${`M5.6 12 q2.1 ${-n} 4.27 0 t4.27 0 t4.27 0`} class="ci-wave-line" />
  </svg>`}var Q=0;function U({level:t}){let[n]=C(()=>`mp${++Q}`),c=t/5;return a`<svg class="ci-moon" viewBox="0 0 24 24" aria-hidden="true">
    <defs><mask id=${n}><rect width="24" height="24" fill="#fff" />${c<1&&a`<circle cx=${12-16*c} cy="12" r="8.6" fill="#000" />`}</mask></defs>
    <circle cx="12" cy="12" r="8" class="ci-moon-dark" />
    <circle cx="12" cy="12" r="8" class="ci-moon-lit" mask=${`url(#${n})`} />
  </svg>`}function ls({s:t}){let n=S(),[c,$]=C(n),l=t.checkins[c]||{},d=s=>x(e=>{e.checkins[c]={...e.checkins[c]||{},...s,t:Date.now()}}),o=s=>{let e=S(M(A(c),s));e<=n&&(h(),$(e))},i=c===n,w=t.goals.filter(s=>s.type==="habit"&&E(s,c)),v=l.mood,D=s=>{$(s),window.scrollTo({top:0,behavior:"smooth"})},y=(s,e,r,p="")=>a`<section class="ci-sec ${p}"><div class="ci-t"><b>${s}</b>${e&&a`<small>${e}</small>`}</div>${r}</section>`;return a`<${B} title="Check-in">
    <div class="ci-day">
      <button class="icon-btn" onClick=${()=>o(-1)} aria-label="Previous day">${u.left()}</button>
      <div class="ci-day-t"><b>${i?"Today":b(c,{weekday:"long"})}</b><span>${b(c,{day:"numeric",month:"long"})}</span></div>
      <button class="icon-btn" onClick=${()=>o(1)} disabled=${i} aria-label="Next day">${u.chevron()}</button>
    </div>

    <div class="card ci-panel">
      ${y(i?"How are you feeling?":"How were you feeling?",v?a`<span class="ci-done">${u.check()} ${i?"Checked in":"Logged"}</span>`:"",a`
        <div class="ci-moods ${v?"picked":""}">
          ${g.map((s,e)=>a`<button key=${s.v} class="ci-m ${v===s.v?"on":""}" style=${`--c:${f[e]}`} onClick=${()=>{h(10),d({mood:s.v})}} aria-pressed=${v===s.v}>
            <${R} level=${s.v} /><span class="ci-m-l">${s.l}</span></button>`)}
        </div>`)}

      ${t.quits.length>0&&y("Cravings","",t.quits.map(s=>{let e=l[s.id],r=V(e);return a`<div class="ci-crave" key=${s.id} style=${`--c:${r}`}>
          <div class="ci-crave-top"><span>${s.label}</span></div>
          <div class="ci-sleep ci-waves" role="radiogroup" aria-label=${`${s.label} craving`}>
            ${j.map((p,m)=>{let k=z(e)===m;return a`<button key=${p.l} class="ci-s ${k?"on":""}" style=${`--c:${V(p.v)}`}
              role="radio" aria-checked=${k} onClick=${()=>{h(8),d({[s.id]:k?void 0:p.v})}}><${q} level=${m} /><small>${p.l}</small></button>`})}
          </div>
        </div>`}))}

      ${y("Sleep last night","",a`<div class="ci-sleep">
        ${K.map((s,e)=>a`<button key=${s} class="ci-s ${l.sleep===e+1?"on":""}" style=${`--c:${J[e]}`} aria-pressed=${l.sleep===e+1}
          onClick=${()=>{h(8),d({sleep:l.sleep===e+1?void 0:e+1})}}><${U} level=${e+1} /><small>${s}</small></button>`)}
      </div>`)}

      ${y("Notes","Optional",a`<div class="ci-note"><${I} key=${c} value=${l.note||""} onSave=${s=>d({note:s})} /></div>`)}

      ${w.length>0&&y(i?"Habits today":"Habits that day","",a`<div class="ci-habits">${w.map(s=>{let e=(s.ticks||[]).includes(c);return a`<div class="ci-habit" key=${s.id}>
          <span class="row-ic tinted" style=${`--c:${s.color}`}><${O} g=${s} /></span>
          <span class="row-main"><span class="row-title">${s.name}</span><span class="row-sub">${L(s)}</span></span>
          <button class="tick ${e?"on":""}" style="--c:${s.color}" aria-pressed=${e} onClick=${()=>W(s.id,c)}>${u.check()}</button>
        </div>`})}</div>`)}
    </div>

    ${t.quits.length>0&&a`<button class="card ci-sos tap" onClick=${()=>{h(),Y()}}>
      <span class="row-ic tinted" style="--c:#5AC8FA"><${O} g=${{icon:"waves"}} /></span>
      <span class="row-main"><span class="row-title">Having a craving?</span><span class="row-sub">Breathe through it with SOS</span></span>
      <span class="row-chev">${u.chevron()}</span>
    </button>`}

    <${X} s=${t} day=${c} onPick=${D} />
  <//>`}function X({s:t,day:n,onPick:c}){let $=new Date,l=Array.from({length:7},(o,i)=>S(M($,i-6))),d=l.filter(o=>t.checkins[o]?.mood).length;return a`<section class="group">
    <div class="group-h-row"><h2 class="group-h">Last 7 days</h2>
      <button class="link sm b" onClick=${()=>Z(t,n,c)}>See month ${u.chevron()}</button></div>
    <div class="card ci-week">
      ${l.map(o=>{let i=t.checkins[o]?.mood;return a`<button key=${o} class=${`ci-wd ${o===n?"sel":""} ${i?"has":""}`} style=${i?`--c:${f[i-1]}`:""}
          onClick=${()=>{h(),c(o)}} aria-label=${`${b(o,{weekday:"long",day:"numeric",month:"long"})}${i?`, ${g[i-1].l}`:", no check-in"}`}>
          <small>${b(o,{weekday:"short"}).slice(0,1)}</small>
          <i></i>
          <b>${A(o).getDate()}</b>
        </button>`})}
    </div>
    <p class="group-f">${d===7?"Every day this week. Brilliant.":`${d} of the last 7 days checked in. Tap a day to see or change it.`}</p>
  </section>`}function Z(t,n,c){P($=>a`<${_} title="Your check-ins" right=${a`<button class="link b" onClick=${$}>Done</button>`} />
    <div class="sheet-body"><${es} s=${T()} day=${n} onPick=${l=>{$(),c(l)}} />
      <p class="group-f">Tap a day to see or change that check-in.</p></div>`,{tall:!0})}var ss=["January","February","March","April","May","June","July","August","September","October","November","December"];function es({s:t,day:n,onPick:c}){let $=S(),[l,d]=C(n.slice(0,7));F(()=>{d(n.slice(0,7))},[n.slice(0,7)]);let[o,i]=l.split("-").map(Number),w=(new Date(o,i-1,1).getDay()+6)%7,v=new Date(o,i,0).getDate(),D=s=>{let e=new Date(o,i-1+s,1),r=`${e.getFullYear()}-${N(e.getMonth()+1)}`;r<=$.slice(0,7)&&(h(),d(r))},y=Object.keys(t.checkins).filter(s=>s.startsWith(l)&&t.checkins[s].mood).length;return a`<div class="card cal">
    <div class="cal-top">
      <button class="icon-btn" onClick=${()=>D(-1)} aria-label="Previous month">${u.left()}</button>
      <div class="cal-t"><b>${ss[i-1]} ${o}</b><span>${y} check-in${y===1?"":"s"}</span></div>
      <button class="icon-btn" onClick=${()=>D(1)} disabled=${l>=$.slice(0,7)} aria-label="Next month">${u.chevron()}</button>
    </div>
    <div class="cal-grid">
      ${["M","T","W","T","F","S","S"].map((s,e)=>a`<span class="cal-wd" key=${"w"+e}>${s}</span>`)}
      ${Array.from({length:w},(s,e)=>a`<span key=${"b"+e}></span>`)}
      ${Array.from({length:v},(s,e)=>{let r=`${l}-${N(e+1)}`,p=t.checkins[r],m=p?.mood,k=r>$;return a`<button key=${r} class="cal-d ${m?"has":""} ${r===$?"today":""} ${r===n?"sel":""}" disabled=${k}
          style=${m?`--mc:${f[m-1]}`:""} aria-label=${`${b(r,{weekday:"long",day:"numeric",month:"long"})}${m?`, ${g[m-1].l}`:""}`}
          onClick=${()=>{h(),c(r)}}>${e+1}${p?.note?a`<i class="cal-note"></i>`:""}</button>`})}
    </div>
    <div class="cal-key">${g.map((s,e)=>a`<span key=${s.v}><i style="background:${f[e]}"></i>${s.l}</span>`)}</div>
  </div>`}export{ls as CheckIn,es as CheckinCalendar,ss as MONTH_NAMES};
