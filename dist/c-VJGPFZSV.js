/*r1*/
import{a as A,b as Y,c as j,f as z}from"./c-JVHWXQEO.js";import{b as F,k as W,l as I,o as K,p as J,q as R,s as V}from"./c-R7CQ4T2A.js";import"./c-T3QVEWKF.js";import{c as N}from"./c-37DFHWKW.js";import{Ca as u,Ea as h,G as S,H as M,Ia as _,K as O,La as B,Ma as H,N as b,R as x,V as E,Ya as L,b as C,c as T,f as a,sa as P,v as f,x as g}from"./c-3EZ6POZJ.js";import"./c-SANQD2RH.js";var Q=L(()=>import("./c-V5FOSAAX.js"),"openSos");var G=t=>t==null?"#8A93A6":t<=2?"#30D158":t<=4?"#A8D84A":t<=6?"#FFD60A":t<=8?"#FF9F0A":"#FF453A",q=[{l:"None",v:0},{l:"Mild",v:2},{l:"Noticeable",v:5},{l:"Strong",v:7},{l:"Intense",v:10}],U=t=>t==null?-1:t===0?0:t<=3?1:t<=6?2:t<=8?3:4,X=[0,1.6,3,4.4,5.8];function Z({level:t}){let c=X[t];return a`<svg class="ci-moon ci-wave" viewBox="0 0 24 24" aria-hidden="true">
    <circle cx="12" cy="12" r="8" class="ci-moon-dark" />
    <path d=${`M5.6 12 q2.1 ${-c} 4.27 0 t4.27 0 t4.27 0`} class="ci-wave-line" />
  </svg>`}var ss=0;function es({level:t}){let[c]=C(()=>`mp${++ss}`),n=t/5;return a`<svg class="ci-moon" viewBox="0 0 24 24" aria-hidden="true">
    <defs><mask id=${c}><rect width="24" height="24" fill="#fff" />${n<1&&a`<circle cx=${12-16*n} cy="12" r="8.6" fill="#000" />`}</mask></defs>
    <circle cx="12" cy="12" r="8" class="ci-moon-dark" />
    <circle cx="12" cy="12" r="8" class="ci-moon-lit" mask=${`url(#${c})`} />
  </svg>`}function us({s:t}){let c=S(),[n,$]=C(c),l=t.checkins[n]||{},d=s=>E(e=>{e.checkins[n]={...e.checkins[n]||{},...s,t:Date.now()}}),o=s=>{let e=S(O(M(n),s));e<=c&&(u(),$(e))},i=n===c,w=t.goals.filter(s=>s.type==="habit"&&P(s,n)),v=l.mood,D=s=>{$(s),window.scrollTo({top:0,behavior:"smooth"})},y=(s,e,r,p="")=>a`<section class="ci-sec ${p}"><div class="ci-t"><b>${s}</b>${e&&a`<small>${e}</small>`}</div>${r}</section>`;return a`<${H} title="Check-in">
    <div class="ci-day">
      <button class="icon-btn" onClick=${()=>o(-1)} aria-label="Previous day">${h.left()}</button>
      <div class="ci-day-t"><b>${i?"Today":b(n,{weekday:"long"})}</b><span>${b(n,{day:"numeric",month:"long"})}</span></div>
      <button class="icon-btn" onClick=${()=>o(1)} disabled=${i} aria-label="Next day">${h.chevron()}</button>
    </div>

    <div class="card ci-panel">
      ${y(i?"How are you feeling?":"How were you feeling?",v?a`<span class="ci-done">${h.check()} ${i?"Checked in":"Logged"}</span>`:"",a`
        <div class="ci-moods ${v?"picked":""}">
          ${f.map((s,e)=>a`<button key=${s.v} class="ci-m ${v===s.v?"on":""}" style=${`--c:${g[e]}`} onClick=${()=>{u(10),d({mood:s.v})}} aria-pressed=${v===s.v}>
            <${V} level=${s.v} /><span class="ci-m-l">${s.l}</span></button>`)}
        </div>`)}

      ${t.quits.length>0&&y("Cravings","",t.quits.map(s=>{let e=l[s.id],r=G(e);return a`<div class="ci-crave" key=${s.id} style=${`--c:${r}`}>
          <div class="ci-crave-top"><span>${s.label}</span></div>
          <div class="ci-sleep ci-waves" role="radiogroup" aria-label=${`${s.label} craving`}>
            ${q.map((p,m)=>{let k=U(e)===m;return a`<button key=${p.l} class="ci-s ${k?"on":""}" style=${`--c:${G(p.v)}`}
              role="radio" aria-checked=${k} onClick=${()=>{u(8),d({[s.id]:k?void 0:p.v})}}><${Z} level=${m} /><small>${p.l}</small></button>`})}
          </div>
        </div>`}))}

      ${y("Sleep last night","",a`<div class="ci-sleep">
        ${J.map((s,e)=>a`<button key=${s} class="ci-s ${l.sleep===e+1?"on":""}" style=${`--c:${R[e]}`} aria-pressed=${l.sleep===e+1}
          onClick=${()=>{u(8),d({sleep:l.sleep===e+1?void 0:e+1})}}><${es} level=${e+1} /><small>${s}</small></button>`)}
      </div>`)}

      ${y("Notes","Optional",a`<div class="ci-note"><${K} key=${n} value=${l.note||""} onSave=${s=>d({note:s})} /></div>`)}

      ${w.length>0&&y(i?"Habits today":"Habits that day","",a`<div class="ci-habits">${w.map(s=>{let e=(s.ticks||[]).includes(n);return a`<div class="ci-habit" key=${s.id}>
          <span class="row-ic tinted" style=${`--c:${s.color}`}><${N} g=${s} /></span>
          <span class="row-main"><span class="row-title">${s.name}</span><span class="row-sub">${A(s)?Y(s,n):W(s)}</span></span>
          ${A(s)&&!e?a`<${j} g=${s} day=${n} />`:a`<button class="tick ${e?"on":""}" style="--c:${s.color}" aria-pressed=${e} onClick=${()=>A(s)?z(s.id,n):I(s.id,n)}>${h.check()}</button>`}
        </div>`})}</div>`)}
    </div>

    ${t.quits.length>0&&a`<button class="card ci-sos tap" onClick=${()=>{u(),Q()}}>
      <span class="row-ic tinted" style="--c:#5AC8FA"><${N} g=${{icon:"waves"}} /></span>
      <span class="row-main"><span class="row-title">Having a craving?</span><span class="row-sub">Breathe through it with SOS</span></span>
      <span class="row-chev">${h.chevron()}</span>
    </button>`}

    <${ts} s=${t} day=${n} onPick=${D} />
  <//>`}function ts({s:t,day:c,onPick:n}){let $=new Date,l=Array.from({length:7},(o,i)=>S(O($,i-6))),d=l.filter(o=>t.checkins[o]?.mood).length;return a`<section class="group">
    <div class="group-h-row"><h2 class="group-h">Last 7 days</h2>
      <button class="link sm b" onClick=${()=>as(t,c,n)}>See month ${h.chevron()}</button></div>
    <div class="card ci-week">
      ${l.map(o=>{let i=t.checkins[o]?.mood;return a`<button key=${o} class=${`ci-wd ${o===c?"sel":""} ${i?"has":""}`} style=${i?`--c:${g[i-1]}`:""}
          onClick=${()=>{u(),n(o)}} aria-label=${`${b(o,{weekday:"long",day:"numeric",month:"long"})}${i?`, ${f[i-1].l}`:", no check-in"}`}>
          <small>${b(o,{weekday:"short"}).slice(0,1)}</small>
          <i></i>
          <b>${M(o).getDate()}</b>
        </button>`})}
    </div>
    <p class="group-f">${d===7?"Every day this week. Brilliant.":`${d} of the last 7 days checked in. Tap a day to see or change it.`}</p>
  </section>`}function as(t,c,n){_($=>a`<${B} title="Your check-ins" right=${a`<button class="link b" onClick=${$}>Done</button>`} />
    <div class="sheet-body"><${cs} s=${x()} day=${c} onPick=${l=>{$(),n(l)}} />
      <p class="group-f">Tap a day to see or change that check-in.</p></div>`,{tall:!0})}var ns=["January","February","March","April","May","June","July","August","September","October","November","December"];function cs({s:t,day:c,onPick:n}){let $=S(),[l,d]=C(c.slice(0,7));T(()=>{d(c.slice(0,7))},[c.slice(0,7)]);let[o,i]=l.split("-").map(Number),w=(new Date(o,i-1,1).getDay()+6)%7,v=new Date(o,i,0).getDate(),D=s=>{let e=new Date(o,i-1+s,1),r=`${e.getFullYear()}-${F(e.getMonth()+1)}`;r<=$.slice(0,7)&&(u(),d(r))},y=Object.keys(t.checkins).filter(s=>s.startsWith(l)&&t.checkins[s].mood).length;return a`<div class="card cal">
    <div class="cal-top">
      <button class="icon-btn" onClick=${()=>D(-1)} aria-label="Previous month">${h.left()}</button>
      <div class="cal-t"><b>${ns[i-1]} ${o}</b><span>${y} check-in${y===1?"":"s"}</span></div>
      <button class="icon-btn" onClick=${()=>D(1)} disabled=${l>=$.slice(0,7)} aria-label="Next month">${h.chevron()}</button>
    </div>
    <div class="cal-grid">
      ${["M","T","W","T","F","S","S"].map((s,e)=>a`<span class="cal-wd" key=${"w"+e}>${s}</span>`)}
      ${Array.from({length:w},(s,e)=>a`<span key=${"b"+e}></span>`)}
      ${Array.from({length:v},(s,e)=>{let r=`${l}-${F(e+1)}`,p=t.checkins[r],m=p?.mood,k=r>$;return a`<button key=${r} class="cal-d ${m?"has":""} ${r===$?"today":""} ${r===c?"sel":""}" disabled=${k}
          style=${m?`--mc:${g[m-1]}`:""} aria-label=${`${b(r,{weekday:"long",day:"numeric",month:"long"})}${m?`, ${f[m-1].l}`:""}`}
          onClick=${()=>{u(),n(r)}}>${e+1}${p?.note?a`<i class="cal-note"></i>`:""}</button>`})}
    </div>
    <div class="cal-key">${f.map((s,e)=>a`<span key=${s.v}><i style="background:${g[e]}"></i>${s.l}</span>`)}</div>
  </div>`}export{us as CheckIn,cs as CheckinCalendar,ns as MONTH_NAMES};
