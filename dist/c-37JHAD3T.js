/*r1*/
import{f as us}from"./c-EOD4BOAI.js";import{d as $s}from"./c-X7ZWOP3M.js";import{a as L,b as Y,c as cs,p as hs,q as ps,t as ds}from"./c-65DLM475.js";import{d as gs}from"./c-XMI7YKR4.js";import{b as _}from"./c-HUXIUMHP.js";import{Aa as N,Ca as F,Fa as ts,G as q,Ga as as,Ha as ns,I as Q,Ja as os,K as j,La as ls,O as U,Qa as W,R as X,Ra as rs,S as Z,Wa as is,aa as O,b as T,c as z,f as r,fa as ss,n as V,sa as es,v as K,va as P}from"./c-FJ3BFPOT.js";var bs=is(()=>import("./c-IA5LR4V3.js"),"openRecap"),R=s=>s.length?s.reduce((n,$)=>n+$,0)/s.length:null;function ws(s,n=Date.now()){let d=(t,c,w)=>t>=n-c*864e5&&t<n-w*864e5,i=[],p=(s.fitness?.workouts||[]).filter(t=>d(t.start,30,0)).length,h=(s.fitness?.workouts||[]).filter(t=>d(t.start,60,30)).length;(p||h)&&i.push({w:3,t:p>h?`${p} ${p===1?"workout":"workouts"} in the last 30 days, up from ${h}. That’s momentum.`:p===h?`${p} ${p===1?"workout":"workouts"} this month, steady with last month.`:`${p} ${p===1?"workout":"workouts"} this month, down from ${h}. One session this week gets you back on track.`});let m=(s.cravings||[]).filter(t=>t.beaten&&d(t.t,30,0)).length;m&&i.push({w:4,t:`You rode out ${m} ${m===1?"craving":"cravings"} this month. Each one makes the next a little weaker.`});let g=(t,c)=>Object.entries(s.checkins||{}).filter(([w])=>{let f=new Date(`${w}T12:00:00`).getTime();return d(f,t,c)}).map(([,w])=>w),b=R(g(7,0).map(t=>t.mood).filter(Boolean)),M=R(g(28,7).map(t=>t.mood).filter(Boolean));b!=null&&M!=null&&Math.abs(b-M)>=.4&&i.push({w:5,t:b>M?"Your mood’s been brighter this week than the weeks before.":"Your mood’s dipped this week. Go easy on yourself, and lean on SOS if cravings spike."});let D=R(g(7,0).map(t=>t.sleep).filter(Boolean)),C=R(g(28,7).map(t=>t.sleep).filter(Boolean));D!=null&&C!=null&&Math.abs(D-C)>=.5&&i.push({w:2,t:D>C?"You’re sleeping better than you were.":"Sleep’s been rougher lately. It tends to bring cravings with it."});let a=[...s.quits||[]].sort((t,c)=>O(c,n)-O(t,n))[0];if(a){let t=Math.floor(O(a,n)/864e5);t>=1&&i.push({w:1,t:`${t} ${t===1?"day":"days"} ${a.label.toLowerCase()} free and counting.`})}let o=g(30,0).length;return!i.length&&o&&i.push({w:0,t:`${o} check-in${o===1?"":"s"} this month. Keep going and I’ll start spotting patterns.`}),i.sort((t,c)=>c.w-t.w).slice(0,2).map(t=>t.t)}function Ss({s}){let n=ws(s);return r`<div class="card ai-card rt">
    <div class="ai-k">${F.sparkle()} Renu’s take · last 30 days</div>
    ${n.length?n.map(($,d)=>r`<p class="rt-line" key=${d} style=${`--i:${d}`}>${$}</p>`):r`<p class="rt-line">Check in, log a workout or ride out a craving, and I’ll sum up how you’re doing here.</p>`}
    ${gs()&&s.bot?.agreedAt&&!s.bot?.blocked&&r`<button class="rt-go" onClick=${()=>{N(8),ns(),location.hash="#bot"}}>Talk It Through with Renu ${F.chevron()}</button>`}
  </div>`}function Ns(){as(s=>r`<${os} title="Progress" right=${r`<button class="link b" onClick=${s}>Done</button>`} />
    <div class="sheet-body"><${Ms} /></div>`,{tall:!0})}function Ms(){let[s,n]=T(X());return z(()=>Z(n),[]),r`<${Ds} s=${s} />`}function Ds({s}){let[n,$]=T(30),d=Date.now(),i=s.goals.filter(e=>e.period==="2027"),p=V.map(e=>{let l=i.filter(v=>v.category===e.id);return l.length?{...e,pct:l.reduce((v,y)=>v+P(y,s).pct,0)/l.length,n:l.length}:null}).filter(Boolean),h=i.length?i.reduce((e,l)=>e+P(l,s).pct,0)/i.length:0,m=cs.getTime(),g=d>=m?Math.min(365,Math.floor((d-m)/L)+1):0,b=Math.ceil((m-d)/L),D=s.goals.map(e=>P(e,s)).filter(e=>e.pct>=1).length,C=s.goals.filter(e=>e.type==="habit").reduce((e,l)=>Math.max(e,es(l).value),0),a=s.quits.reduce((e,l)=>e+ss(l,O(l,d)),0),o=Array.from({length:n},(e,l)=>q(j(new Date,l-n+1))),t=o.map(e=>s.checkins[e]?.mood??null),c=s.quits.map(e=>({name:e.label,color:s.quits.length===1?"ai":e.color,values:o.map(l=>s.checkins[l]?.[e.id]??null)})),w=(()=>{let e=t.filter(u=>u!=null);if(e.length<3)return null;let l=e.reduce((u,S)=>u+S,0)/e.length,v=Array.from({length:n},(u,S)=>s.checkins[q(j(new Date,S-2*n+1))]?.mood).filter(u=>u!=null),y=u=>(K[Math.round(u)-1]?.l||"").toLowerCase();if(v.length<3)return`Your mood has averaged ${y(l)} over these ${n} days.`;let E=v.reduce((u,S)=>u+S,0)/v.length;return Math.abs(l-E)<.25?`Your mood has held steady around ${y(l)}.`:l>E?`Your mood is up on the ${n} days before, averaging ${y(l)}.`:`Your mood is a little lower than the ${n} days before. Go gently.`})(),f=(()=>{let e=Object.keys(s.checkins).sort().filter(S=>s.quits.some(B=>s.checkins[S][B.id]!=null));if(e.length<6)return null;let l=S=>{let B=S.flatMap(I=>s.quits.map(A=>s.checkins[I][A.id]).filter(A=>A!=null));return B.reduce((I,A)=>I+A,0)/B.length},v=Math.min(7,Math.floor(e.length/2)),y=l(e.slice(0,v)),E=l(e.slice(-v));if(y===0)return null;let u=Math.round((E-y)/y*100);return u<0?`Cravings are down ${-u}% compared with your first check-ins.`:u>0?`Cravings are up ${u}% on your first check-ins. Tough patches are normal. Keep going.`:"Cravings are holding steady."})(),k={};s.cravings.forEach(e=>(e.triggers||[]).forEach(l=>{k[l]=(k[l]||0)+1}));let Fs=Object.entries(k).sort((e,l)=>l[1]-e[1]).slice(0,6),x=Array(24).fill(0);s.cravings.forEach(e=>{x[new Date(e.t).getHours()]++});let J=x.indexOf(Math.max(...x)),As=`${Y(J)}:00–${Y((J+1)%24)}:00`,ys=new Set([...Object.keys(s.checkins),...s.goals.flatMap(e=>e.ticks||[])]),ks=Array.from({length:12},(e,l)=>{let v=new Date(2027,l+1,0).getDate(),y=0;for(let E=1;E<=v;E++)ys.has(`2027-${Y(l+1)}-${Y(E)}`)&&y++;return{m:l,pct:y/v,future:new Date(2027,l,1)>d}});return r`<div class="prog-sheet">
    <${Ss} s=${s} />
    <${$s} s=${s} />
    ${s.quits.length>0&&r`<button class="card rc-card tap" onClick=${bs}>
      <span class="row-ic tinted" style="--c:#AEB6C6">${F.calendar()}</span>
      <span class="row-main"><span class="row-title">Your week</span><span class="row-sub">Your last 7 days at a glance</span></span>
      <span class="row-chev">${F.chevron()}</span>
    </button>`}
    ${i.length>0&&r`<section class="group">
      <h2 class="group-h">2027 at a glance</h2>
      <div class="card glance">
        <div class="glance-top">
          <${ts} size=${150} stroke=${14} gap=${3} rings=${p.slice(0,5).map(e=>({pct:e.pct,color:e.color}))}>
            <div class="gl-c"><b>${Math.round(h*100)}%</b><span>overall</span></div>
          <//>
          <div class="gl-legend">${p.map(e=>r`<div class="gl-li"><i style="background:${e.color}"></i><span>${e.label}</span><b>${Math.round(e.pct*100)}%</b></div>`)}</div>
        </div>
        <div class="year-bar">
          <div class="yb-t"><span>${g?`Day ${g} of 365`:`2027 starts in ${b} day${b===1?"":"s"}`}</span><span>${Math.round(g/365*100)}% of the year</span></div>
          <div class="yb"><i style="width:${g/365*100}%"></i></div>
        </div>
        <div class="months">${ks.map(e=>r`<div class="mo ${e.future?"future":""}" title=${`${Math.round(e.pct*100)}% of days active`}>
          <div class="mo-bar"><i style="height:${Math.max(e.future?0:4,e.pct*100)}%"></i></div><span>${"JFMAMJJASOND"[e.m]}</span></div>`)}</div>
        <p class="tiny muted">Bars show the share of days each month with a check-in or a ticked habit.</p>
      </div>
    </section>`}

    <${Es} items=${[...s.quits.map(e=>({k:e.id,q:e,c:e.color,l:`${e.label} free`,v:Math.floor(O(e,d)/L),u:"days"})),...s.quits.length?[{k:"saved",i:"piggy-bank",c:"#FFC21A",l:"Saved",v:U(a,0)}]:[],{k:"workouts",i:"dumbbell",c:"#30D158",l:"Workouts",v:(s.fitness?.workouts||[]).length},{k:"checkins",i:"pen-line",c:"#5AC8FA",l:"Check-ins",v:Object.keys(s.checkins).length},{k:"goals",i:"target",c:"#FF375F",l:"Goals done",v:`${D}/${s.goals.length}`},{k:"streak",i:"flame",c:"#FF9F0A",l:"Habit streak",v:C,u:C===1?"day":"days"},...s.quits.length?[{k:"beaten",i:"shield-check",c:"#3B9BFF",l:"Cravings beaten",v:s.cravings.filter(e=>e.beaten).length},{k:"sos",i:"alarm-clock",c:"#BF5AF2",l:"Time in SOS",v:Math.round(s.cravings.reduce((e,l)=>e+(l.secs||0),0)/60),u:"min"}]:[]]} />

    <${us} s=${s} />

    <div class="pad-x mt16"><${ls} options=${[{value:14,label:"2 weeks"},{value:30,label:"30 days"},{value:90,label:"90 days"}]} value=${n} onChange=${$} /></div>

    <section class="group">
      <h2 class="group-h">Mood</h2>
      <div class="card chart-card">
        <${W} keys=${o} series=${[{name:"Mood",color:"ai",values:t}]} yMin=${1} yMax=${5} yTicks=${[1,3,5]}
          yFmt=${e=>K[Math.round(e)-1]?.l??e} height=${170} />
        ${w&&r`<p class="insight">${w}</p>`}
      </div>
    </section>

    ${c.length>0&&r`<section class="group">
      <h2 class="group-h">Cravings</h2>
      <div class="card chart-card">
        ${c.length>1&&r`<${rs} series=${c} />`}
        <${W} keys=${o} series=${c} ends=${c.length<2} yMin=${0} yMax=${10} yTicks=${[0,5,10]} unit="/10" height=${190} />
        ${f&&r`<p class="insight">${f}</p>`}
      </div>
    </section>`}

    <${Os} s=${s} />
  </div>`}var ms=!1,vs=({x:s})=>r`<span class="row-ic tinted st-ic" style="--c:#AEB6C6">${s.q?r`<${ds} q=${s.q} />`:_({icon:s.i})?.s()}</span>`,fs=({x:s})=>r`<b>${s.v}${s.u&&r`<em>${s.u}</em>`}</b>`,Cs=({x:s,i:n})=>r`<div class="st-item" style=${`--i:${n}`}><${vs} x=${s} /><span class="st-t"><${fs} x=${s} /><small>${s.l}</small></span></div>`;function Es({items:s}){let[n,$]=T(ms),d=s.slice(0,3),i=s.slice(3);return r`<section class="group">
    <div class="card st-card ${n?"open":""}">
      <button class="st-head" aria-expanded=${n} onClick=${()=>{i.length&&(N(),ms=!n,$(!n))}}>
        <span class="st-row"><span class="st-h">Your numbers</span>
          ${i.length>0&&r`<span class="st-more">${n?"Show less":`${i.length} more`}<span class="st-chev">${F.chevron()}</span></span>`}</span>
        <span class="st-top">${d.map(h=>r`<span key=${h.k} class="st-big"><${vs} x=${h} /><${fs} x=${h} /><small>${h.l}</small></span>`)}</span>
      </button>
      ${i.length>0&&r`<div class="st-fold" aria-hidden=${!n}><div class="st-fold-in">
        <div class="st-grid">${i.map((h,m)=>r`<${Cs} key=${h.k} x=${h} i=${m} />`)}</div>
      </div></div>`}
    </div>
  </section>`}var G=["12–4am","4–8am","8am–12","12–4pm","4–8pm","8pm–12"],H=["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];function Os({s}){let n=[...s.cravings.map(a=>new Date(a.t)),...s.quits.flatMap(a=>(a.resets||[]).map(o=>Q(o.to)))],$=Array.from({length:7},()=>Array(6).fill(0));n.forEach(a=>{$[(a.getDay()+6)%7][Math.floor(a.getHours()/4)]++});let d=Math.max(1,...$.flat()),i=null;$.forEach((a,o)=>a.forEach((t,c)=>{t&&(!i||t>i.n)&&(i={n:t,w:o,b:c})}));let p={};s.cravings.forEach(a=>(a.triggers||[]).forEach(o=>{p[o]=(p[o]||0)+1})),s.quits.forEach(a=>(a.resets||[]).forEach(o=>(o.triggers||[]).forEach(t=>{p[t]=(p[t]||0)+1})));let h=Object.entries(p).sort((a,o)=>o[1]-a[1]).slice(0,6),m={};n.forEach(a=>{let o=q(a);m[o]=(m[o]||0)+1});let g=hs.map((a,o)=>{let t=Object.entries(s.checkins).filter(([,f])=>f.sleep===o+1),c=t.flatMap(([,f])=>s.quits.map(k=>f[k.id]).filter(k=>typeof k=="number")),w=t.reduce((f,[k])=>f+(m[k]||0),0);return{l:a,i:o,days:t.length,perDay:t.length?w/t.length:0,score:c.length?c.reduce((f,k)=>f+k,0)/c.length:null}}).filter(a=>a.days>0),b=g.length>=2,M=Math.max(0,...g.map(a=>a.perDay)),D=g.reduce((a,o)=>o.perDay>(a?.perDay??0)?o:a,null),C=b?M===0?"No cravings logged on these days yet. Use Craving SOS when one hits and this fills in.":`You had the most cravings after ${["a bad","a poor","an OK","a good","a great"][D.i]} night. ${D.i<=1?"Sleep really does help.":"Keep an eye on it."}`:null;return n.length<3&&!h.length&&!b?null:r`
    ${n.length>=3&&r`<section class="group">
      <h2 class="group-h">When cravings hit</h2>
      <div class="card pad heatmap">
        <div class="heat-grid">
          <span></span>${G.map(a=>r`<span class="heat-h" key=${a}>${a}</span>`)}
          ${$.map((a,o)=>r`<span class="heat-w" key=${"w"+o}>${H[o]}</span>${a.map((t,c)=>r`<i key=${o+"-"+c} title=${`${H[o]} ${G[c]}: ${t}`}
            style=${`--a:${t?.18+t/d*.82:0}`} class=${t?"on":""}>${t||""}</i>`)}`)}
        </div>
        <p class="tiny muted">${i?`Your toughest time is ${H[i.w]} ${G[i.b]}. Plan something for then.`:""} From ${n.length} craving${n.length===1?"":"s"} and slips you logged.</p>
      </div>
    </section>`}

    ${h.length>0&&r`<section class="group">
      <h2 class="group-h">What sets cravings off</h2>
      <div class="card pad bars">
        ${h.map(([a,o])=>r`<div class="bar-row" key=${a}>
          <span class="bar-l">${a}</span>
          <span class="bar-t"><i style="width:${o/h[0][1]*100}%"></i></span>
          <b>${o}</b>
        </div>`)}
        <p class="tiny muted">From Craving SOS and any slips you logged.</p>
      </div>
    </section>`}

    ${b&&r`<section class="group">
      <h2 class="group-h">Sleep and cravings</h2>
      <div class="card sl-card">
        ${g.map(a=>r`<div class="sl-row" key=${a.l} style=${`--c:${ps[a.i]}`}>
          <span class="sl-ic">${_({icon:"moon"})?.s()}</span>
          <span class="sl-main">
            <span class="sl-top"><span class="sl-l">${a.l} night</span><span class="sl-v"><b>${+a.perDay.toFixed(1)}</b> craving${a.perDay===1?"":"s"} a day</span></span>
            <span class="sl-bar"><i style=${`width:${M?Math.max(3,a.perDay/M*100):3}%`}></i></span>
            <small>${a.days} day${a.days===1?"":"s"} logged${a.score!=null?` · check-in craving ${+a.score.toFixed(1)}/10`:""}</small>
          </span>
        </div>`)}
        <p class="tiny muted sl-note">${C}</p>
      </div>
    </section>`}`}export{ws as a,Ns as b,G as c,H as d,Os as e};
