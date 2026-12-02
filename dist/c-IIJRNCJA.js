/*r1*/
import{a as Xt,b as ka,c as Sa,d as Ca,e as Aa,f as Da,g as je,i as Ea,j as pt,l as Zt,m as Fa,n as qa,r as Na,t as Ia}from"./c-P3EQI6LD.js";import{c as Ma,d as es,e as ts,f as Ta}from"./c-QFFCTPFP.js";import{f as Ga}from"./c-DQYNXUAV.js";import{d as _a}from"./c-STQUN7TZ.js";import{d as $t,i as ht}from"./c-TXYA4TPT.js";import{b as ya,c as wa,d as mt,e as ja,f as ft,g as He,j as Ha}from"./c-32OB2B2R.js";import{a as ss,e as xa,g as Oa,h as Ba,i as Se,m as Ra,n as La,o as as,p as Be,q as Pa,u as Wa,v as Ya}from"./c-I4D3LNZ2.js";import{a as j,b as ne,c as xe,d as ge,e as Qt,f as Ut,g as ct,h as dt,i as fa,j as Vt,k as ut,l as Oe,m as se,n as Jt,p as ga,q as ba,t as ce,u as va}from"./c-G7TYAF55.js";import{A as oa,B as ia,C as ra,F as _t,H as la,X as jt,aa as ca,ba as da,c as J,ca as ua,d as Js,f as Yt,fa as Ht,j as Xs,k as Zs,q as ea,r as ta,s as it,t as sa,u as Gt,v as aa,z as na}from"./c-IJ7JMKLI.js";import{a as ma,b as Ie,c as fe,d as $e,e as lt}from"./c-J4PUPDJO.js";import{$ as V,A as Os,Aa as D,Ba as z,Ca as f,E as xt,Ea as we,F as ve,Fa as pa,G,Ga as x,H as Bs,Ha as ke,I as Ye,J as Ge,Ja as T,K as ie,Ka as _e,La as H,M as Rs,Ma as le,N as U,Na as E,O as P,Oa as B,P as me,Pa as Y,Q as Ls,Qa as zt,R as O,Ra as $a,S as re,Sa as ha,Ta as F,U as Ot,Ua as rt,V as W,W as at,Wa as pe,Z as Ps,_ as Ws,aa as I,b as w,ba as Ys,c as _,ca as Bt,d as Ds,da as Gs,e as Ee,ea as _s,f as t,fa as ee,ga as Rt,h as st,ha as js,i as Me,ia as Hs,j as Te,ja as Ks,k as Es,l as Ms,la as zs,m as oe,n as Fe,na as qe,o as Ts,oa as Lt,p as Fs,pa as nt,q as qs,qa as Pt,r as Ns,ra as ot,s as Is,sa as Ne,ta as Qs,ua as Us,v as be,va as ye,w as Nt,wa as Vs,x as xs,y as It,ya as Wt,za as Kt}from"./c-JOKUTVVZ.js";var rs=e=>`novum.sync:${e}`,is=new Set,Ke={state:"idle",at:0,error:""},Ae=null,vt=null,ns=!1,gt=!1,bt=null,ls=()=>{try{return JSON.parse(localStorage.getItem(rs(Ae)))||{version:0,dirty:!1}}catch{return{version:0,dirty:!1}}},cs=e=>{try{localStorage.setItem(rs(Ae),JSON.stringify(e))}catch{}},os=e=>{Ke={...Ke,...e},is.forEach(s=>s(Ke))},za=()=>Ke,Qa=e=>(is.add(e),()=>is.delete(e)),xn=1e6,Ua=()=>`renuvia.dataSize:${Ae}`,Va=()=>{try{return Number(localStorage.getItem(Ua()))||0}catch{return 0}};async function Ka(e){let s=O();try{localStorage.setItem(Ua(),String(JSON.stringify(s).length/xn))}catch{}let n=await Yt("PUT","/data",{data:s,baseVersion:e.version});cs({version:n.version,dirty:!1})}async function ae(){if(!(!Ae||!J())){if(ns){gt=!0;return}ns=!0,os({state:"syncing"});try{let e=ls(),s=await Yt("GET","/data");if(s.version>e.version){let n=O();!e.dirty||(s.data?.savedAt||0)>=(n.savedAt||0)?(at(s.data,{remote:!0}),e={version:s.version,dirty:!1},cs(e)):(e={version:s.version,dirty:!0},await Ka(e))}else(e.dirty||s.version===0)&&await Ka({...e,version:s.version});os({state:"synced",at:Date.now(),error:""})}catch(e){e.status===409?gt=!0:os({state:e.offline?"offline":"error",error:e.message})}finally{ns=!1,gt&&(gt=!1,setTimeout(ae,300))}}}var Ja=()=>{document.visibilityState==="visible"&&ae()};function li(e){return yt(),Ae=e,bt=re((s,n)=>{if(n.remote)return;let a=ls();a.dirty||cs({...a,dirty:!0}),clearTimeout(vt),vt=setTimeout(ae,2e3)}),window.addEventListener("online",ae),document.addEventListener("visibilitychange",Ja),ae()}function yt(){bt&&bt(),bt=null,clearTimeout(vt),window.removeEventListener("online",ae),document.removeEventListener("visibilitychange",Ja),Ae=null,Ke={state:"idle",at:0,error:""}}async function Xa(){clearTimeout(vt),Ae&&ls().dirty&&await ae()}function ds(e){try{localStorage.removeItem(rs(e)),localStorage.removeItem(`novum.activity.${e}`)}catch{}}var On=pe(()=>import("./c-JGM3TGKA.js"),"openRecap"),wt=e=>e.length?e.reduce((s,n)=>s+n,0)/e.length:null;function Bn(e,s=Date.now()){let a=(v,k,c)=>v>=s-k*864e5&&v<s-c*864e5,o=[],i=(e.fitness?.workouts||[]).filter(v=>a(v.start,30,0)).length,r=(e.fitness?.workouts||[]).filter(v=>a(v.start,60,30)).length;(i||r)&&o.push({w:3,t:i>r?`${i} ${i===1?"workout":"workouts"} in the last 30 days, up from ${r}. That’s momentum.`:i===r?`${i} ${i===1?"workout":"workouts"} this month, steady with last month.`:`${i} ${i===1?"workout":"workouts"} this month, down from ${r}. One session this week gets you back on track.`});let u=(e.cravings||[]).filter(v=>v.beaten&&a(v.t,30,0)).length;u&&o.push({w:4,t:`You rode out ${u} ${u===1?"craving":"cravings"} this month. Each one makes the next a little weaker.`});let h=(v,k)=>Object.entries(e.checkins||{}).filter(([c])=>{let b=new Date(`${c}T12:00:00`).getTime();return a(b,v,k)}).map(([,c])=>c),l=wt(h(7,0).map(v=>v.mood).filter(Boolean)),p=wt(h(28,7).map(v=>v.mood).filter(Boolean));l!=null&&p!=null&&Math.abs(l-p)>=.4&&o.push({w:5,t:l>p?"Your mood’s been brighter this week than the weeks before.":"Your mood’s dipped this week. Go easy on yourself, and lean on SOS if cravings spike."});let g=wt(h(7,0).map(v=>v.sleep).filter(Boolean)),d=wt(h(28,7).map(v=>v.sleep).filter(Boolean));g!=null&&d!=null&&Math.abs(g-d)>=.5&&o.push({w:2,t:g>d?"You’re sleeping better than you were.":"Sleep’s been rougher lately. It tends to bring cravings with it."});let $=[...e.quits||[]].sort((v,k)=>I(k,s)-I(v,s))[0];if($){let v=Math.floor(I($,s)/864e5);v>=1&&o.push({w:1,t:`${v} ${v===1?"day":"days"} ${$.label.toLowerCase()} free and counting.`})}let m=h(30,0).length;return!o.length&&m&&o.push({w:0,t:`${m} check-in${m===1?"":"s"} this month. Keep going and I’ll start spotting patterns.`}),o.sort((v,k)=>k.w-v.w).slice(0,2).map(v=>v.t)}function Rn({s:e}){let s=Bn(e);return t`<div class="card ai-card rt">
    <div class="ai-k">${f.sparkle()} Renu’s take · last 30 days</div>
    ${s.length?s.map((n,a)=>t`<p class="rt-line" key=${a} style=${`--i:${a}`}>${n}</p>`):t`<p class="rt-line">Check in, log a workout or ride out a craving, and I’ll sum up how you’re doing here.</p>`}
    ${Ha()&&e.bot?.agreedAt&&!e.bot?.blocked&&t`<button class="rt-go" onClick=${()=>{D(8),ke(),location.hash="#bot"}}>Talk It Through with Renu ${f.chevron()}</button>`}
  </div>`}function kt(){x(e=>t`<${T} title="Progress" right=${t`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body"><${Ln} /></div>`,{tall:!0})}function Ln(){let[e,s]=w(O());return _(()=>re(s),[]),t`<${Pn} s=${e} />`}function Pn({s:e}){let[s,n]=w(30),a=Date.now(),o=e.goals.filter(C=>C.period==="2027"),i=Fe.map(C=>{let M=o.filter(Z=>Z.category===C.id);return M.length?{...C,pct:M.reduce((Z,te)=>Z+ye(te,e).pct,0)/M.length,n:M.length}:null}).filter(Boolean),r=o.length?o.reduce((C,M)=>C+ye(M,e).pct,0)/o.length:0,u=xe.getTime(),h=a>=u?Math.min(365,Math.floor((a-u)/j)+1):0,l=Math.ceil((u-a)/j),g=e.goals.map(C=>ye(C,e)).filter(C=>C.pct>=1).length,d=e.goals.filter(C=>C.type==="habit").reduce((C,M)=>Math.max(C,Ne(M).value),0),$=e.quits.reduce((C,M)=>C+ee(M,I(M,a)),0),m=Array.from({length:s},(C,M)=>G(ie(new Date,M-s+1))),v=m.map(C=>e.checkins[C]?.mood??null),k=e.quits.map(C=>({name:C.label,color:e.quits.length===1?"ai":C.color,values:m.map(M=>e.checkins[M]?.[C.id]??null)})),c=(()=>{let C=v.filter(Q=>Q!=null);if(C.length<3)return null;let M=C.reduce((Q,ue)=>Q+ue,0)/C.length,Z=Array.from({length:s},(Q,ue)=>e.checkins[G(ie(new Date,ue-2*s+1))]?.mood).filter(Q=>Q!=null),te=Q=>(be[Math.round(Q)-1]?.l||"").toLowerCase();if(Z.length<3)return`Your mood has averaged ${te(M)} over these ${s} days.`;let he=Z.reduce((Q,ue)=>Q+ue,0)/Z.length;return Math.abs(M-he)<.25?`Your mood has held steady around ${te(M)}.`:M>he?`Your mood is up on the ${s} days before, averaging ${te(M)}.`:`Your mood is a little lower than the ${s} days before. Go gently.`})(),b=(()=>{let C=Object.keys(e.checkins).sort().filter(ue=>e.quits.some(tt=>e.checkins[ue][tt.id]!=null));if(C.length<6)return null;let M=ue=>{let tt=ue.flatMap(qt=>e.quits.map(We=>e.checkins[qt][We.id]).filter(We=>We!=null));return tt.reduce((qt,We)=>qt+We,0)/tt.length},Z=Math.min(7,Math.floor(C.length/2)),te=M(C.slice(0,Z)),he=M(C.slice(-Z));if(te===0)return null;let Q=Math.round((he-te)/te*100);return Q<0?`Cravings are down ${-Q}% compared with your first check-ins.`:Q>0?`Cravings are up ${Q}% on your first check-ins. Tough patches are normal. Keep going.`:"Cravings are holding steady."})(),y={};e.cravings.forEach(C=>(C.triggers||[]).forEach(M=>{y[M]=(y[M]||0)+1}));let S=Object.entries(y).sort((C,M)=>M[1]-C[1]).slice(0,6),A=Array(24).fill(0);e.cravings.forEach(C=>{A[new Date(C.t).getHours()]++});let N=A.indexOf(Math.max(...A)),K=`${ne(N)}:00–${ne((N+1)%24)}:00`,X=new Set([...Object.keys(e.checkins),...e.goals.flatMap(C=>C.ticks||[])]),R=Array.from({length:12},(C,M)=>{let Z=new Date(2027,M+1,0).getDate(),te=0;for(let he=1;he<=Z;he++)X.has(`2027-${ne(M+1)}-${ne(he)}`)&&te++;return{m:M,pct:te/Z,future:new Date(2027,M,1)>a}});return t`<div class="prog-sheet">
    <${Rn} s=${e} />
    <${_a} s=${e} />
    ${e.quits.length>0&&t`<button class="card rc-card tap" onClick=${On}>
      <span class="row-ic tinted" style="--c:#AEB6C6">${f.calendar()}</span>
      <span class="row-main"><span class="row-title">Your week</span><span class="row-sub">Your last 7 days at a glance</span></span>
      <span class="row-chev">${f.chevron()}</span>
    </button>`}
    ${o.length>0&&t`<section class="group">
      <h2 class="group-h">2027 at a glance</h2>
      <div class="card glance">
        <div class="glance-top">
          <${pa} size=${150} stroke=${14} gap=${3} rings=${i.slice(0,5).map(C=>({pct:C.pct,color:C.color}))}>
            <div class="gl-c"><b>${Math.round(r*100)}%</b><span>overall</span></div>
          <//>
          <div class="gl-legend">${i.map(C=>t`<div class="gl-li"><i style="background:${C.color}"></i><span>${C.label}</span><b>${Math.round(C.pct*100)}%</b></div>`)}</div>
        </div>
        <div class="year-bar">
          <div class="yb-t"><span>${h?`Day ${h} of 365`:`2027 starts in ${l} day${l===1?"":"s"}`}</span><span>${Math.round(h/365*100)}% of the year</span></div>
          <div class="yb"><i style="width:${h/365*100}%"></i></div>
        </div>
        <div class="months">${R.map(C=>t`<div class="mo ${C.future?"future":""}" title=${`${Math.round(C.pct*100)}% of days active`}>
          <div class="mo-bar"><i style="height:${Math.max(C.future?0:4,C.pct*100)}%"></i></div><span>${"JFMAMJJASOND"[C.m]}</span></div>`)}</div>
        <p class="tiny muted">Bars show the share of days each month with a check-in or a ticked habit.</p>
      </div>
    </section>`}

    <${Yn} items=${[...e.quits.map(C=>({k:C.id,q:C,c:C.color,l:`${C.label} free`,v:Math.floor(I(C,a)/j),u:"days"})),...e.quits.length?[{k:"saved",i:"piggy-bank",c:"#FFC21A",l:"Saved",v:P($,0)}]:[],{k:"workouts",i:"dumbbell",c:"#30D158",l:"Workouts",v:(e.fitness?.workouts||[]).length},{k:"checkins",i:"pen-line",c:"#5AC8FA",l:"Check-ins",v:Object.keys(e.checkins).length},{k:"goals",i:"target",c:"#FF375F",l:"Goals done",v:`${g}/${e.goals.length}`},{k:"streak",i:"flame",c:"#FF9F0A",l:"Habit streak",v:d,u:d===1?"day":"days"},...e.quits.length?[{k:"beaten",i:"shield-check",c:"#3B9BFF",l:"Cravings beaten",v:e.cravings.filter(C=>C.beaten).length},{k:"sos",i:"alarm-clock",c:"#BF5AF2",l:"Time in SOS",v:Math.round(e.cravings.reduce((C,M)=>C+(M.secs||0),0)/60),u:"min"}]:[]]} />

    <${Ga} s=${e} />

    <div class="pad-x mt16"><${H} options=${[{value:14,label:"2 weeks"},{value:30,label:"30 days"},{value:90,label:"90 days"}]} value=${s} onChange=${n} /></div>

    <section class="group">
      <h2 class="group-h">Mood</h2>
      <div class="card chart-card">
        <${zt} keys=${m} series=${[{name:"Mood",color:"ai",values:v}]} yMin=${1} yMax=${5} yTicks=${[1,3,5]}
          yFmt=${C=>be[Math.round(C)-1]?.l??C} height=${170} />
        ${c&&t`<p class="insight">${c}</p>`}
      </div>
    </section>

    ${k.length>0&&t`<section class="group">
      <h2 class="group-h">Cravings</h2>
      <div class="card chart-card">
        ${k.length>1&&t`<${$a} series=${k} />`}
        <${zt} keys=${m} series=${k} ends=${k.length<2} yMin=${0} yMax=${10} yTicks=${[0,5,10]} unit="/10" height=${190} />
        ${b&&t`<p class="insight">${b}</p>`}
      </div>
    </section>`}

    <${Gn} s=${e} />
  </div>`}var Za=!1,en=({x:e})=>t`<span class="row-ic tinted st-ic" style="--c:#AEB6C6">${e.q?t`<${ce} q=${e.q} />`:Ie({icon:e.i})?.s()}</span>`,tn=({x:e})=>t`<b>${e.v}${e.u&&t`<em>${e.u}</em>`}</b>`,Wn=({x:e,i:s})=>t`<div class="st-item" style=${`--i:${s}`}><${en} x=${e} /><span class="st-t"><${tn} x=${e} /><small>${e.l}</small></span></div>`;function Yn({items:e}){let[s,n]=w(Za),a=e.slice(0,3),o=e.slice(3);return t`<section class="group">
    <div class="card st-card ${s?"open":""}">
      <button class="st-head" aria-expanded=${s} onClick=${()=>{o.length&&(D(),Za=!s,n(!s))}}>
        <span class="st-row"><span class="st-h">Your numbers</span>
          ${o.length>0&&t`<span class="st-more">${s?"Show less":`${o.length} more`}<span class="st-chev">${f.chevron()}</span></span>`}</span>
        <span class="st-top">${a.map(r=>t`<span key=${r.k} class="st-big"><${en} x=${r} /><${tn} x=${r} /><small>${r.l}</small></span>`)}</span>
      </button>
      ${o.length>0&&t`<div class="st-fold" aria-hidden=${!s}><div class="st-fold-in">
        <div class="st-grid">${o.map((r,u)=>t`<${Wn} key=${r.k} x=${r} i=${u} />`)}</div>
      </div></div>`}
    </div>
  </section>`}var us=["12–4am","4–8am","8am–12","12–4pm","4–8pm","8pm–12"],ps=["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];function Gn({s:e}){let s=[...e.cravings.map($=>new Date($.t)),...e.quits.flatMap($=>($.resets||[]).map(m=>Ye(m.to)))],n=Array.from({length:7},()=>Array(6).fill(0));s.forEach($=>{n[($.getDay()+6)%7][Math.floor($.getHours()/4)]++});let a=Math.max(1,...n.flat()),o=null;n.forEach(($,m)=>$.forEach((v,k)=>{v&&(!o||v>o.n)&&(o={n:v,w:m,b:k})}));let i={};e.cravings.forEach($=>($.triggers||[]).forEach(m=>{i[m]=(i[m]||0)+1})),e.quits.forEach($=>($.resets||[]).forEach(m=>(m.triggers||[]).forEach(v=>{i[v]=(i[v]||0)+1})));let r=Object.entries(i).sort(($,m)=>m[1]-$[1]).slice(0,6),u={};s.forEach($=>{let m=G($);u[m]=(u[m]||0)+1});let h=ga.map(($,m)=>{let v=Object.entries(e.checkins).filter(([,b])=>b.sleep===m+1),k=v.flatMap(([,b])=>e.quits.map(y=>b[y.id]).filter(y=>typeof y=="number")),c=v.reduce((b,[y])=>b+(u[y]||0),0);return{l:$,i:m,days:v.length,perDay:v.length?c/v.length:0,score:k.length?k.reduce((b,y)=>b+y,0)/k.length:null}}).filter($=>$.days>0),l=h.length>=2,p=Math.max(0,...h.map($=>$.perDay)),g=h.reduce(($,m)=>m.perDay>($?.perDay??0)?m:$,null),d=l?p===0?"No cravings logged on these days yet. Use Craving SOS when one hits and this fills in.":`You had the most cravings after ${["a bad","a poor","an OK","a good","a great"][g.i]} night. ${g.i<=1?"Sleep really does help.":"Keep an eye on it."}`:null;return s.length<3&&!r.length&&!l?null:t`
    ${s.length>=3&&t`<section class="group">
      <h2 class="group-h">When cravings hit</h2>
      <div class="card pad heatmap">
        <div class="heat-grid">
          <span></span>${us.map($=>t`<span class="heat-h" key=${$}>${$}</span>`)}
          ${n.map(($,m)=>t`<span class="heat-w" key=${"w"+m}>${ps[m]}</span>${$.map((v,k)=>t`<i key=${m+"-"+k} title=${`${ps[m]} ${us[k]}: ${v}`}
            style=${`--a:${v?.18+v/a*.82:0}`} class=${v?"on":""}>${v||""}</i>`)}`)}
        </div>
        <p class="tiny muted">${o?`Your toughest time is ${ps[o.w]} ${us[o.b]}. Plan something for then.`:""} From ${s.length} craving${s.length===1?"":"s"} and slips you logged.</p>
      </div>
    </section>`}

    ${r.length>0&&t`<section class="group">
      <h2 class="group-h">What sets cravings off</h2>
      <div class="card pad bars">
        ${r.map(([$,m])=>t`<div class="bar-row" key=${$}>
          <span class="bar-l">${$}</span>
          <span class="bar-t"><i style="width:${m/r[0][1]*100}%"></i></span>
          <b>${m}</b>
        </div>`)}
        <p class="tiny muted">From Craving SOS and any slips you logged.</p>
      </div>
    </section>`}

    ${l&&t`<section class="group">
      <h2 class="group-h">Sleep and cravings</h2>
      <div class="card sl-card">
        ${h.map($=>t`<div class="sl-row" key=${$.l} style=${`--c:${ba[$.i]}`}>
          <span class="sl-ic">${Ie({icon:"moon"})?.s()}</span>
          <span class="sl-main">
            <span class="sl-top"><span class="sl-l">${$.l} night</span><span class="sl-v"><b>${+$.perDay.toFixed(1)}</b> craving${$.perDay===1?"":"s"} a day</span></span>
            <span class="sl-bar"><i style=${`width:${p?Math.max(3,$.perDay/p*100):3}%`}></i></span>
            <small>${$.days} day${$.days===1?"":"s"} logged${$.score!=null?` · check-in craving ${+$.score.toFixed(1)}/10`:""}</small>
          </span>
        </div>`)}
        <p class="tiny muted sl-note">${d}</p>
      </div>
    </section>`}`}var fs=()=>{let e=J()?.user?.id;return e?`novum.activity.${e}`:""};function _n(){try{let e=JSON.parse(localStorage.getItem(fs())||"null");return e&&Array.isArray(e.items)?e:null}catch{return null}}function rn(e){try{fs()&&localStorage.setItem(fs(),JSON.stringify({items:e.items,unread:e.unread,at:Date.now()}))}catch{}}var ln=()=>{let e=_n();return e?{items:e.items,unread:e.unread,loaded:!0,cachedAt:e.at}:{items:[],unread:0,loaded:!1}},L=ln(),Qe=new Set,Ve=0,ze=null,St=new Set,Le=()=>St.forEach(e=>e(L));function de(){return ze||(L={...L,refreshing:!0},Le(),ze=(async()=>{try{let e=await ca(),s=e.items.filter(n=>!Qe.has(n.id));L={...e,items:s,unread:s.filter(n=>!n.read).length,loaded:!0,error:""},Ve=Date.now(),rn(L)}catch(e){L={...L,loaded:!0,error:e.offline?"You’re offline.":"Couldn’t load your activity right now."}}return L={...L,refreshing:!1},ze=null,Le(),L})(),ze)}function Ti(){L={items:[],unread:0,loaded:!1},Ve=0,Re=null,Le()}function Fi(){L=ln(),Ve=0,Re=null,Le()}var cn=45e3,At=null,dn=()=>{document.visibilityState==="visible"&&Date.now()-Ve>5e3&&de()};function jn(){At||(At=setInterval(()=>{document.visibilityState==="visible"&&de()},cn),document.addEventListener("visibilitychange",dn))}function Hn(){clearInterval(At),At=null,document.removeEventListener("visibilitychange",dn)}function Je(){let[e,s]=w(L);return _(()=>(St.add(s),jn(),Date.now()-Ve>cn&&de(),()=>{St.delete(s),St.size||Hn()}),[]),e}var Re=null,gs=!1;function qi(){let e=Je(),[s,n]=w(null);if(_(()=>{if(!e.loaded||e.error)return;if(Re===null){Re=new Set(e.items.map(r=>r.id));return}let i=e.items.filter(r=>!Re.has(r.id)&&!r.read);e.items.forEach(r=>Re.add(r.id)),i.length&&!gs&&(D(12),n({x:i[0],more:i.length-1,at:Date.now()}))},[e.items]),_(()=>{if(!s)return;let i=setTimeout(()=>n(null),6e3);return()=>clearTimeout(i)},[s]),!s)return null;let{x:a,more:o}=s;return t`<button class="act-pop" key=${s.at} role="status" onClick=${()=>{D(),n(null),gn()}}>
    <${Se} a=${a.who.avatar} name=${a.who.firstName} size=${38} />
    <span class="act-pop-t">${fn(a)}${o>0&&t` <span class="muted">and ${o} more</span>`}</span>
    <span class="act-pop-x" aria-label="Dismiss" onClick=${i=>{i.stopPropagation(),n(null)}}>${f.plus()}</span>
  </button>`}function un(){let e=Je();return t`<button class="icon-btn bell" aria-label=${`Activity${e.unread?`, ${e.unread} new`:""}`} onClick=${gn}>
    <svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9a6 6 0 1 1 12 0c0 5 2 6.5 2 6.5H4S6 14 6 9"/><path d="M10 19a2 2 0 0 0 4 0"/></svg>
    ${e.unread>0&&t`<i class="bell-dot">${e.unread>9?"9+":e.unread}</i>`}
  </button>`}var $s=(e,s)=>{let n=Math.floor((s-e)/6e4);if(n<1)return"Just now";if(n<60)return`${n}m ago`;let a=Math.floor(n/60);if(a<24)return`${a}h ago`;let o=Math.floor(a/24);return o<7?`${o}d ago`:new Date(e).toLocaleDateString("en-GB",{day:"numeric",month:"short"})},Kn={kind:"water",e:"💧",l:"Watered your garden"},pn=e=>e.data?.kind==="water"?Kn:It.find(s=>s.kind===e.data?.kind)||It[0],$n={cheer:{ic:"heart",c:"#FF375F",f:"cheers"},buddy_request:{ic:"users",c:"#3B9BFF",f:"requests"},buddy_accepted:{ic:"users",c:"#30D158",f:"requests"},follow:{ic:"userPlus",c:"#BF5AF2",f:"requests"},follow_request:{ic:"userPlus",c:"#BF5AF2",f:"requests"},follow_accepted:{ic:"check",c:"#30D158",f:"requests"},sos:{ic:"lifebuoy",c:"#64D2FF",f:"buddies"},milestone:{ic:"medal",c:"#FFB340",f:"buddies"}},hn=e=>e.kind==="milestone"&&e.data?.emoji==="💷";function mn(e){return e.kind==="cheer"&&e.data?.kind==="water"?{ic:"droplet",c:"#5AC8FA"}:hn(e)?{ic:"pound",c:"#30D158"}:$n[e.kind]||{ic:"bell",c:"#3B9BFF"}}var zn=({x:e})=>{let s=mn(e);return t`<i class="act-kind" style=${`--c:${s.c}`} aria-hidden="true">${f[s.ic]()}</i>`};function fn(e){let s=t`<b>${e.who.firstName}</b>`;switch(e.kind){case"cheer":{if(e.data?.kind==="water")return t`${s} watered your garden`;let n=pn(e);return t`${s} sent you <i>${n.l.toLowerCase()}</i>`}case"buddy_request":return t`${s} wants to be buddies`;case"buddy_accepted":return t`You and ${s} are now buddies`;case"follow":return t`${s} started following you`;case"follow_request":return t`${s} wants to follow you`;case"follow_accepted":return t`${s} accepted your follow request`;case"sos":return t`${s} was having a craving and asked for support`;case"milestone":return t`${s} hit <b class="act-hl">${e.data.label}</b> ${e.data.quit}`;default:return t`${s}`}}function Qn(e){let s=[...new Map(e.map(n=>[n.who.username,n.who.firstName])).values()];return s.length===1?t`<b>${s[0]}</b>`:s.length===2?t`<b>${s[0]}</b> and <b>${s[1]}</b>`:t`<b>${s[0]}</b>, <b>${s[1]}</b> and ${s.length-2} other${s.length===3?"":"s"}`}function Un(e,s){let n=new Date(s);n.setHours(0,0,0,0);let a=n.getTime();return e>=a?"Today":e>=a-864e5?"Yesterday":e>=a-6*864e5?"This week":"Earlier"}var Vn={cheer:1,follow:1};function Jn(e,s){let n=[];for(let a of e){let o=Un(a.at,s);(!n.length||n[n.length-1].b!==o)&&n.push({b:o,rows:[]}),n[n.length-1].rows.push(a)}for(let a of n){let o=[],i={};for(let r of a.rows)Vn[r.kind]&&a.rows.filter(u=>u.kind===r.kind).length>=2?(i[r.kind]||(i[r.kind]={group:!0,kind:r.kind,id:`g:${a.b}:${r.kind}`,items:[],at:r.at},o.push(i[r.kind])),i[r.kind].items.push(r)):o.push(r);a.rows=o}return n}var Xn=e=>e.filter(s=>!s.read).length;function Ue(e){L={...L,items:e,unread:Xn(e)},rn(L),Le()}var sn=4500;function Ct(e,s){let n=L.items.filter(r=>e.includes(r.id));if(!n.length)return;e.forEach(r=>Qe.add(r)),Ue(L.items.filter(r=>!e.includes(r.id)));let a=!1,o=!L.items.length&&e.length>1,i=Math.max(...n.map(r=>r.at));F(s,{ms:sn,action:{label:"Undo",onClick:()=>{a=!0,e.forEach(r=>Qe.delete(r)),Ue([...L.items,...n].sort((r,u)=>u.at-r.at))}}}),setTimeout(async()=>{if(!a){try{await(o?Ht(null,i):Promise.all(e.map(r=>Ht(r))))}catch(r){e.forEach(u=>Qe.delete(u)),Ue([...L.items,...n].sort((u,h)=>h.at-u.at)),F(r.offline?"You’re offline, so nothing was cleared.":"Couldn’t clear that. Try again.");return}e.forEach(r=>Qe.delete(r))}},sn+200)}function Zn(){se({title:"Clear all notifications?",text:"This empties Activity on all your devices. Buddy and follow requests still wait for you in Buddies and Profile.",confirm:"Clear All",onConfirm:()=>{D(15),Ct(L.items.map(e=>e.id),"All cleared")}})}async function hs(e){let s=L.items.filter(a=>e.includes(a.id));if(!s.length)return;let n=s.every(a=>a.read);D(10),Ue(L.items.map(a=>e.includes(a.id)?{...a,read:!n}:a));try{await Promise.all(e.map(a=>ua(a,n)))}catch(a){Ue(L.items.map(o=>e.includes(o.id)?{...o,read:n}:o)),F(a.offline?"You’re offline. Try again when you’re back.":"Couldn’t update that. Try again.")}}var an=88;function ms({onClear:e,onToggle:s,unread:n,children:a}){let[o,i]=w(0),[r,u]=w(!1),[h,l]=w(!1),p=Ee(null),g=Ee(0),d=b=>{g.current=b,i(b)},$=()=>{D(12),l(!0),setTimeout(e,260)},m=()=>{d(0),s()},v=b=>{let y=b.touches[0];p.current={x:y.clientX,y:y.clientY,base:g.current,dir:null}},k=b=>{let y=p.current;if(!y)return;let S=b.touches[0],A=S.clientX-y.x,N=S.clientY-y.y;y.dir||(Math.abs(A)>8&&Math.abs(A)>Math.abs(N)?(y.dir="h",u(!0)):Math.abs(N)>8&&(y.dir="v")),y.dir==="h"&&d(Math.max(-220,Math.min(140,y.base+A)))},c=()=>{let b=p.current;p.current=null,u(!1),!(!b||b.dir!=="h")&&(g.current>70?m():g.current<-160?$():d(g.current<-an/2?-an:0))};return t`<div class="act-swipe ${h?"gone":""} ${o<0||r?"open":""} ${o>0?"right":""}">
    <span class="act-mark ${o>70?"go":""}" aria-hidden="true">${n?"✓ Read":"● Unread"}</span>
    <button class="act-clear" tabindex=${o<0?0:-1} aria-hidden=${o<0?"false":"true"} onClick=${$}>Clear</button>
    <div class="act-slide ${r?"drag":""}" style=${`transform:translateX(${h?-420:o}px)`}
      onTouchStart=${v} onTouchMove=${k} onTouchEnd=${c} onTouchCancel=${c}
      onClickCapture=${b=>{g.current&&(b.stopPropagation(),b.preventDefault(),d(0))}}>
      ${a}
    </div>
  </div>`}var nn=[{value:"all",label:"All"},{value:"cheers",label:"Cheers"},{value:"requests",label:"Requests"},{value:"buddies",label:"Buddies"}];function gn(){x(e=>t`<${eo} close=${e} />`,{tall:!0})}function eo({close:e}){let s=Je(),n=z(6e4),[a,o]=w({}),[i,r]=w("all"),[u,h]=w({});_(()=>(gs=!0,()=>{gs=!1}),[]),_(()=>{de().then(c=>{c.unread&&da().then(()=>{L={...L,unread:0},Le()}).catch(()=>{})})},[]);let l=async(c,b,y)=>{D(10);try{await b(),o(S=>({...S,[c.id]:y})),F(y),Be()}catch(S){F(S.message),S.queued&&o(A=>({...A,[c.id]:"Will send when you’re back online"}))}},p=s.items.filter(c=>i==="all"||$n[c.kind]?.f===i),g=Jn(p,n),d=c=>a[c.id]?t`<div class="act-done">✓ ${a[c.id]}</div>`:c.kind==="sos"&&c.who.buddy?t`<${ss} who=${c.who} small class="act-cheers"
        onSent=${(b,y)=>o(S=>({...S,[c.id]:y?"Will send when you’re back online":`Sent ${b.l.toLowerCase()}`}))} />`:c.kind==="cheer"&&c.who.buddy?t`<button class="act-chip" onClick=${()=>l(c,()=>la(c.who.username,"heart"),`Sent a cheer back to ${c.who.firstName}`)}>Send One Back</button>`:(c.kind==="buddy_request"||c.kind==="follow_request")&&c.state&&c.state!=="pending"?c.state==="accepted"?t`<div class="act-done">✓ Accepted</div>`:null:c.kind==="buddy_request"?t`<div class="act-btns">
      <button class="btn btn-primary sm" onClick=${()=>l(c,()=>_t(c.who.username,!0),`You and ${c.who.firstName} are buddies`)}>Accept</button>
      <button class="btn btn-plain sm" onClick=${()=>l(c,()=>_t(c.who.username,!1),"Declined")}>Decline</button></div>`:c.kind==="follow_request"?t`<div class="act-btns">
      <button class="btn btn-primary sm" onClick=${()=>l(c,()=>jt(c.who.username,!0),`${c.who.firstName} can now see your profile`)}>Accept</button>
      <button class="btn btn-plain sm" onClick=${()=>l(c,()=>jt(c.who.username,!1),"Declined")}>Decline</button></div>`:null,$=c=>t`<div class="act-item ${c.read?"":"new"}">
    <button class="act-av" aria-label=${`Open ${c.who.firstName}’s profile`} onClick=${()=>as(c.who.username)}>
      <${Se} a=${c.who.avatar} name=${c.who.firstName} size=${44} />
      <${zn} x=${c} />
    </button>
    <div class="act-main">
      <div class="act-t">${fn(c)}</div>
      ${d(c)}
    </div>
    <span class="act-side"><span class="act-when">${$s(c.at,n)}</span>${!c.read&&t`<i class="act-dot" aria-label="New"></i>`}</span>
  </div>`,m=c=>{let b=hn(c);return t`<div class="act-ms-card ${b?"money":""} ${c.read?"":"new"}">
      <span class="ms-confetti" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i></span>
      <div class="ms-top">
        <button class="act-av" aria-label=${`Open ${c.who.firstName}’s profile`} onClick=${()=>as(c.who.username)}><${Se} a=${c.who.avatar} name=${c.who.firstName} size=${36} /></button>
        <span class="ms-who"><b>${c.who.firstName}</b> hit a milestone</span>
        <span class="act-side act-side-in"><span class="act-when">${$s(c.at,n)}</span>${!c.read&&t`<i class="act-dot" aria-label="New"></i>`}</span>
      </div>
      <div class="ms-ic" style=${`--c:${mn(c).c}`} aria-hidden="true">${b?f.pound():f.medal()}</div>
      <div class="ms-big">${c.data.label}</div>
      <div class="ms-sub">${c.data.quit}</div>
      ${a[c.id]?t`<div class="act-done">✓ ${a[c.id]}</div>`:c.who.buddy&&t`<${ss} who=${c.who} small class="ms-cheers"
          onSent=${(y,S)=>o(A=>({...A,[c.id]:S?"Will send when you’re back online":`Sent ${y.l.toLowerCase()}`}))} />`}
    </div>`},v=c=>{let b=u[c.id],y=c.items.some(A=>!A.read),S=[...new Set(c.items.map(A=>c.kind==="cheer"?pn(A).e:"👤"))].slice(0,3).map(A=>t`<span class="stack-ic">${lt(A)}</span>`);return t`<div class="act-group-row">
      <button class="act-item act-stack ${y?"new":""} ${b?"open":""}" aria-expanded=${!!b} onClick=${()=>{D(),h(A=>({...A,[c.id]:!A[c.id]}))}}>
        <span class="stack-avs" aria-hidden="true">${[...new Map(c.items.map(A=>[A.who.username,A])).values()].slice(0,3).map((A,N)=>t`<span class="stack-av" key=${A.id} style=${`z-index:${3-N}`}><${Se} a=${A.who.avatar} name=${A.who.firstName} size=${34} /></span>`)}</span>
        <span class="act-main">
          <span class="act-t">${Qn(c.items)} ${c.kind==="cheer"?t`sent you ${c.items.length} cheers ${S}`:t`started following you`}</span>
          <span class="act-more">${b?"Hide":`Show all ${c.items.length}`}${f.chevron()}</span>
        </span>
        <span class="act-side"><span class="act-when">${$s(c.items[0].at,n)}</span>${y&&t`<i class="act-dot" aria-label="New"></i>`}</span>
      </button>
      ${b&&t`<div class="stack-list">${c.items.map(A=>t`<${ms} key=${A.id} unread=${!A.read} onClear=${()=>Ct([A.id],"Cleared")} onToggle=${()=>hs([A.id])}>${$(A)}<//>`)}</div>`}
    </div>`},k=c=>c.rows.reduce((b,y)=>b+(y.group?y.items.filter(S=>!S.read).length:y.read?0:1),0);return t`
    <${T} title="Activity"
      left=${s.items.length>0?t`<button class="link act-clear-all" onClick=${Zn}>Clear all</button>`:null}
      right=${t`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body act-sheet">
      ${s.items.length>0&&t`<div class="act-filter"><${H} small options=${nn} value=${i} onChange=${r} /></div>`}
      ${s.error&&s.items.length>0&&t`<div class="act-stale" role="status">
        <span class="act-stale-t">${f.wifiOff()} ${s.error==="You’re offline."?"You’re offline.":"Couldn’t refresh."} Showing your last update.</span>
        <button class="link sm" disabled=${s.refreshing} onClick=${()=>{D(),de()}}>${s.refreshing?"Trying…":"Try again"}</button>
      </div>`}
      ${s.loaded?s.error&&s.items.length===0?t`<div class="card act-empty"><div class="act-empty-ic" style="--c:#FF9F0A">${f.wifiOff()}</div><b>${s.error}</b><p class="muted">Your cheers and requests are safe. They’ll show up once Renuvia can reach the server.</p><button class="btn btn-tinted sm mt12" disabled=${s.refreshing} onClick=${()=>{D(),de()}}>${s.refreshing?"Trying…":"Try Again"}</button></div>`:s.items.length===0?t`<div class="card act-empty"><div class="act-empty-ic" style="--c:#3B9BFF">${f.bell()}</div><b>You’re all caught up</b><p class="muted">Cheers, requests and your buddies’ milestones will show up here.</p></div>`:p.length===0?t`<div class="card act-empty sm"><b>Nothing here</b><p class="muted">No ${nn.find(c=>c.value===i).label.toLowerCase()} in the last 60 days.</p></div>`:g.map(c=>t`<section class="act-group" key=${c.b}>
          <h3 class="act-gh"><span>${c.b}</span>${k(c)>0&&t`<small>${k(c)} new</small>`}</h3>
          <div class="act-card">
            ${c.rows.map(b=>b.group?t`<${ms} key=${b.id} unread=${b.items.some(y=>!y.read)} onClear=${()=>Ct(b.items.map(y=>y.id),`Cleared ${b.items.length}`)} onToggle=${()=>hs(b.items.map(y=>y.id))}>${v(b)}<//>`:t`<${ms} key=${b.id} unread=${!b.read} onClear=${()=>Ct([b.id],"Cleared")} onToggle=${()=>hs([b.id])}>${b.kind==="milestone"?m(b):$(b)}<//>`)}
          </div>
        </section>`):t`<${rt} rows=${5} avatar />`}
      ${s.items.length>0&&t`<p class="muted center tiny act-foot">Swipe left to clear, right to mark as read or unread. Kept for 60 days.</p>`}
    </div>`}var Pe=[{tab:"home",e:"🏠",t:"Home",d:"Your streaks, money saved and what your body is doing right now. Craving? The big “Tap here” button gives you five minutes of guided breathing. The 🔔 at the top shows cheers from buddies."},{tab:"checkin",e:"✍️",t:"Check-in",d:"Twenty seconds a day: mood, cravings and sleep. The red dot means you haven’t checked in yet today. It’s how Renuvia spots your patterns."},{tab:"bot",e:"💬",t:"Renu",d:"Your AI coach, in the middle of the bar. Ask about cravings, workouts, sleep or habits: it knows your progress. Tap its face to make it yours: how it talks, what it focuses on and how it looks."},{tab:"fitness",e:"🏋️",t:"Fitness",d:"Log workouts set by set, follow a starter plan, and keep your goals and habits here too."},{tab:"profile",e:"🤝",t:"Profile",d:"Your Progress is here: charts, Rewind and craving patterns. Add buddies by username, choose what they see, set up notifications and change your avatar. Quitting is easier together."}],bs=new Set,vs=!1;function bn(){vs=!0,bs.forEach(e=>e(!0))}function Bi({s:e,go:s}){let[n,a]=w(!e.tourDone||vs),[o,i]=w(0),[r,u]=w(null);if(_(()=>{let d=$=>{i(0),a($)};return bs.add(d),()=>bs.delete(d)},[]),_(()=>{n&&s(Pe[o].tab,{quiet:!0})},[n,o]),Ds(()=>{if(!n){document.documentElement.classList.remove("touring");return}document.documentElement.classList.add("touring");let d=()=>{let $=document.querySelector(`.tabbar .tab[data-tab="${Pe[o].tab}"]`);if($){let m=$.getBoundingClientRect();u(m.left+m.width/2)}};return d(),window.addEventListener("resize",d),()=>{window.removeEventListener("resize",d),document.documentElement.classList.remove("touring")}},[n,o]),!n)return null;let h=Pe[o],l=o===Pe.length-1,p=()=>{D(15),vs=!1,a(!1),s("home",{quiet:!0}),O().tourDone||W(d=>{d.tourDone=!0})},g=()=>{D(),l?p():i(o+1)};return t`<div class="tour" role="dialog" aria-modal="true" aria-label="Renuvia tour">
    <div class="tour-dim" onClick=${g}></div>
    <div class="tour-card" key=${o}>
      <div class="tour-top"><span class="tour-e">${lt(h.e)}</span><span class="tour-step">${o+1} of ${Pe.length}</span>
        ${!l&&t`<button class="link sm tour-skip" onClick=${p}>Skip</button>`}</div>
      <h3 class="tour-t">${h.t}</h3>
      <p class="tour-d">${h.d}</p>
      <div class="tour-foot">
        <div class="tour-dots">${Pe.map((d,$)=>t`<i class=${$===o?"on":""}></i>`)}</div>
        <div class="tour-btns">
          ${o>0&&t`<button class="btn btn-plain sm" onClick=${()=>{D(),i(o-1)}}>Back</button>`}
          <button class="btn btn-primary sm" onClick=${g}>${l?"Let’s Go":"Next"}</button>
        </div>
      </div>
    </div>
    ${r!=null&&t`<i class="tour-arrow" key=${"a"+o} style=${`left:${r}px`}></i>`}
  </div>`}var to=()=>{try{sessionStorage.setItem("renuPage","history")}catch{}location.hash="#bot"};function Dt({from:e=.7}){let s=Va();if(s<=e)return null;let n=s>=1;return t`<section class="group"><div class=${`card pad data-full ${n?"over":""}`}>
    <b>${n?"Your latest changes aren’t backed up":`Your saved data is ${Math.round(s*100)}% full`}</b>
    <p>${n?"Your saved data has reached its size limit, so new changes are only on this phone for now. Free up space and they’ll back up straight away.":"Renuvia keeps your data in one encrypted save with a size limit. To make room, delete old chats in Renu’s History. Nothing is lost until you choose."}</p>
    <button class="btn sm data-full-btn" onClick=${to}>Free Up Space</button>
  </div></section>`}function Qi({s:e}){let[s,n]=w("active"),o=e.goals.map(i=>({g:i,p:ye(i,e)})).filter(({p:i})=>s==="done"?i.pct>=1:s==="active"?i.pct<1:!0);return t`
    <button class="card ny-mini tap" onClick=${Et}>
      <span class="ny-mini-y">2027</span>
      <span class="row-main"><span class="row-title">New Year ideas</span><span class="row-sub">Ready-made goals, added in a tap</span></span>
      <span class="row-chev">${f.chevron()}</span>
    </button>

    ${e.goals.length===0?t`<${ha} icon=${f.goals()} color="#3B9BFF" title="No goals yet"
        text="Set goals for 2027 or any date. Habits you tick daily, targets you work towards, and one-off milestones."
        action=${t`<div class="empty-actions"><button class="btn btn-primary" onClick=${Et}>Browse Ideas</button>
          <button class="btn btn-tinted" onClick=${()=>ws()}>Create Your Own</button></div>`} />`:t`
      <div class="pad-x mb12"><${H} options=${[{value:"active",label:"Active"},{value:"done",label:"Complete"},{value:"all",label:"All"}]} value=${s} onChange=${n} /></div>
      ${o.length===0&&t`<p class="muted center pad">${s==="done"?"Nothing complete yet. You’ll get there.":"Everything’s complete. Time for a new goal?"}</p>`}
      ${Fe.map(i=>{let r=o.filter(({g:u})=>u.category===i.id);return r.length?t`<${E} key=${i.id} header=${i.label}>
          ${r.map(({g:u,p:h})=>t`<${so} key=${u.id} g=${u} p=${h} />`)}
        <//>`:null})}`}`}function so({g:e,p:s}){let n=(e.ticks||[]).includes(G());return t`<div class="row tap goal-row" role="button" tabindex="0" onClick=${()=>vn(e.id)}>
    <${we} pct=${s.pct} size=${46} stroke=${5} color=${e.color}><span class="ring-emoji ring-gi" style=${`color:${e.color}`}><${fe} g=${e} /></span><//>
    <span class="row-main">
      <span class="row-title">${e.name}</span>
      <span class="row-sub">${Wt(e)?`Counts from ${U(ot(e).start,{day:"numeric",month:"short"})}`:s.label} · ${Vt(e)}</span>
    </span>
    ${e.type==="habit"?t`<button class="tick ${n?"on":""}" style="--c:${e.color}" aria-pressed=${n} aria-label="Done today"
          onClick=${a=>{a.stopPropagation(),Oe(e.id)}}>${f.check()}</button>`:t`<span class="row-detail">${Math.round(s.pct*100)}%</span><span class="row-chev">${f.chevron()}</span>`}
  </div>`}function vn(e){x(s=>t`<${ao} id=${e} close=${s} />`,{tall:!0})}function ao({id:e,close:s}){let n=O(),a=n.goals.find(d=>d.id===e),[o,i]=w("");if(!a)return t`<${T} title="Goal" right=${t`<button class="link b" onClick=${s}>Done</button>`} />`;let r=ye(a,n),u=Ts(a.category),h=G(),l=()=>se({title:"Delete goal",text:`Delete “${a.name}”? Its history will be removed too.`,confirm:"Delete Goal",onConfirm:()=>{s(),W(d=>{d.goals=d.goals.filter($=>$.id!==e)}),F("Goal deleted")}}),p=()=>{let d=parseFloat(o);Number.isNaN(d)||(D(12),W($=>{let m=$.goals.find(v=>v.id===e);m.entries=[...m.entries||[],{id:me(),date:h,value:d}]}),i(""))},g=null;if(a.type==="habit"){let d=(a.ticks||[]).includes(h),$=Ne(a),m=Us(a),v=m.filter(y=>y.done).length,k=Rs(new Date),c=Array.from({length:12},(y,S)=>ie(k,-7*(11-S))),b=new Set(a.ticks||[]);g=t`
      <button class=${`btn block big dh-main ${d?"on":""}`} onClick=${()=>Oe(e)}>
        ${d?t`${f.check()} Done Today`:"Mark Done Today"}</button>
      <div class="stats3">
        <div><b>${$.value}</b><span>${$.unit} streak</span></div>
        ${a.perWeek>=7?t`<div><b>${Qs(a)}</b><span>best streak</span></div>`:t`<div><b>${v}/${a.perWeek}</b><span>this week</span></div>`}
        <div><b>${(a.ticks||[]).length}</b><span>total</span></div>
      </div>
      <div class="card pad">
        <div class="mini-h">This week</div>
        <div class="weekdots">${m.map((y,S)=>t`<button class="wd ${y.done?"on":""} ${y.key===h?"today":""}" style="--c:${a.color}"
          disabled=${y.key>h} onClick=${()=>Oe(e,y.key)}><span>${"MTWTFSS"[S]}</span><i>${y.done?f.check():""}</i></button>`)}</div>
        <div class="mini-h mt16">Last 12 weeks</div>
        <div class="heat" style="--c:${a.color}">
          ${c.map(y=>t`<div class="heat-col">${Array.from({length:7},(S,A)=>{let N=G(ie(y,A));return t`<i class="${b.has(N)?"on":""} ${N>h?"future":""}" title=${U(N)}></i>`})}</div>`)}
        </div>
      </div>`}else if(a.type==="numeric"&&a.auto==="money")g=t`<p class="dh-info">This goal fills itself from your quit counters. Every hour you stay quit adds to it, counting from ${U(ot(a).start)}.</p>`;else if(a.type==="numeric"&&a.auto==="weight")g=t`<p class="dh-info">Uses the latest weight from your Profile.</p>
      <button class="btn block big dh-main" onClick=${ys}>Log Weight</button>`;else if(a.type==="numeric"){let d=[...a.entries||[]].reverse();g=t`
      <div class="card entry-add">
        <input type="number" inputmode="decimal" step="any" placeholder=${a.mode==="level"?`New value${a.unit?" ("+a.unit+")":""}`:a.unit==="£"?"Amount you saved (£)":`Add amount${a.unit?" ("+a.unit+")":""}`}
          value=${o} onInput=${$=>i($.target.value)} onKeyDown=${$=>$.key==="Enter"&&p()} />
        <button class="btn sm dh-add" disabled=${o===""} onClick=${p}>${a.mode==="level"?"Log":"Add"}</button>
      </div>
      ${d.length>0&&t`<${E} header="History">
        ${d.slice(0,30).map($=>t`<div class="row" key=${$.id}>
          <span class="row-main"><span class="row-title">${a.mode==="level"?"":"+"}${$.value}${a.unit?" "+a.unit:""}</span><span class="row-sub">${U($.date)}</span></span>
          <button class="icon-btn muted" aria-label="Delete entry" onClick=${()=>W(m=>{let v=m.goals.find(k=>k.id===e);v.entries=v.entries.filter(k=>k.id!==$.id)})}>${f.trash()}</button>
        </div>`)}
      <//>`}`}else if(a.type==="quit"){let d=n.quits.find($=>$.id===a.quitId)||n.quits[0];g=t`<p class="dh-info">Linked to your ${d.label.toLowerCase()} counter. Every day you stay ${d.label} free ${a.period==="2027"?`from ${U(Vs(a,d))} to the end of 2027 `:""}fills this ring, including the days before you added this goal.</p>`}else g=t`<button class=${`btn block big dh-main ${a.done?"on":""}`}
      onClick=${()=>{D(15),W(d=>{let $=d.goals.find(m=>m.id===e);$.done=!$.done,$.doneDate=$.done?h:null}),a.done||F("Milestone complete")}}>
      ${a.done?t`${f.check()} Completed`:"Mark as Complete"}</button>`;return t`
    <${T} left=${t`<button class="link" onClick=${()=>ws(a)}>Edit</button>`}
      right=${t`<button class="link b" onClick=${s}>Done</button>`} />
    <div class="sheet-body">
      <div class="detail-hero">
        <${we} pct=${r.pct} size=${150} stroke=${8} color=${a.color}>
          <div class="dh-in"><span class="dh-e dh-gi" style=${`color:${a.color}`}><${fe} g=${a} /></span><b>${Math.round(r.pct*100)}%</b></div>
        <//>
        <h2 class="dh-name">${a.name}</h2>
        <div class="dh-label">${r.label} <span class="muted">${r.sub}</span></div>
        ${Wt(a)&&t`<div class="dh-note">Counts from ${U(ot(a).start)}. Ticks before then still build your streak.</div>`}
        <div class="dh-meta">${u.label} · ${ut(a)} · ${Vt(a)}</div>
      </div>
      ${g}
      <button class="fx-discard" onClick=${l}>Delete Goal</button>
    </div>`}function ws(e){x(s=>t`<${no} goal=${e} close=${s} />`,{tall:!0})}function no({goal:e={},close:s}){let n=!!e.id,[a,o]=w(()=>({name:"",icon:"target",emoji:"🎯",color:"#3B9BFF",category:"habits",type:"habit",perWeek:7,remindAt:"",period:"2027",end:"2027-12-31",mode:"sum",auto:"",unit:"",target:"",startValue:"",quitId:O().quits[0]?.id||"",...e})),i=d=>o($=>({...$,...d})),r=O(),u=a.auto==="weight"?"weight":a.mode==="level"?"level":a.unit==="£"?"money":"sum",h=d=>i(d==="money"?{auto:"",unit:"£",mode:"sum"}:d==="weight"?{auto:"weight",unit:"kg",mode:"level",startValue:a.startValue===""?+(qe(r.profile)||0).toFixed(1):a.startValue}:{auto:"",mode:d,unit:a.auto||a.unit==="£"?"":a.unit}),l=a.type!=="numeric"||a.target!==""&&!Number.isNaN(parseFloat(a.target)),p=a.name.trim()&&l&&(a.period==="2027"||a.end),g=()=>{if(!p)return;D(15);let d={...a,name:a.name.trim(),target:a.target===""?"":parseFloat(a.target),startValue:a.startValue===""?"":parseFloat(a.startValue)};W($=>{if(n){let m=$.goals.findIndex(v=>v.id===e.id);m>=0&&($.goals[m]={...$.goals[m],...d})}else $.goals.push({ticks:[],entries:[],...d,id:me(),start:G(),createdAt:new Date().toISOString()})}),s(),F(n?"Goal updated":"Goal added")};return t`
    <${T} title=${n?"Edit goal":"New goal"}
      left=${t`<button class="link" onClick=${s}>Cancel</button>`}
      right=${t`<button class="link b" disabled=${!p} onClick=${g}>${n?"Save":"Add"}</button>`} />
    <div class="sheet-body">
      <div class="editor-hero">
        <div class="eh-icon" style="background:${a.color}"><${fe} g=${a} /></div>
        <input class="eh-name" placeholder="Goal name" value=${a.name} onInput=${d=>i({name:d.target.value})} maxlength="60" />
      </div>

      <${E} header="Icon">
        <div class="icon-grid" style=${`--c:${a.color}`}>${ma.map(d=>t`<button key=${d.k} class="gi-btn ${Ie(a)?.k===d.k?"on":""}" aria-label=${d.l} aria-pressed=${Ie(a)?.k===d.k} onClick=${()=>{D(),i({icon:d.k,emoji:d.e})}}>${d.s()}</button>`)}</div>
      <//>
      <${E} header="Colour">
        <div class="swatches">${Fs.map(d=>t`<button class="sw ${a.color===d?"on":""}" style="--c:${d}" aria-label=${d} onClick=${()=>{D(),i({color:d})}}></button>`)}</div>
      <//>
      <${E} header="Category">
        <div class="chip-row">${Fe.map(d=>t`<button class="chip big ${a.category===d.id?"on":""}" style="--c:${d.color}" onClick=${()=>{D(),i({category:d.id})}}>${d.label}</button>`)}</div>
      <//>

      <${E} header="Type" footer=${{habit:"Tick it off on the days you do it. Builds a streak.",numeric:"Work towards a number, like km run, money saved or a weight.",milestone:"A one-off achievement you mark as done.",quit:"Fills automatically every day you stay quit."}[a.type]}>
        <div class="pad"><${H} options=${[{value:"habit",label:"Habit"},{value:"numeric",label:"Target"},{value:"milestone",label:"Milestone"},...O().quits.length?[{value:"quit",label:"Stay quit"}]:[]]}
          value=${a.type} onChange=${d=>i({type:d})} /></div>
        ${a.type==="habit"&&t`<div class="row stepper-row">
          <span class="row-main"><span class="row-title">How often</span><span class="row-sub stepper-v">${a.perWeek>=7?"Every day":`${a.perWeek}× a week`}</span></span>
          <div class="stepper" role="group" aria-label="How often">
            <button type="button" disabled=${a.perWeek<=1} onClick=${()=>{D(),i({perWeek:Math.max(1,a.perWeek-1)})}} aria-label="Less often"><svg viewBox="0 0 24 24"><path d="M6 12h12"/></svg></button>
            <i></i>
            <button type="button" disabled=${a.perWeek>=7} onClick=${()=>{D(),i({perWeek:Math.min(7,a.perWeek+1)})}} aria-label="More often"><svg viewBox="0 0 24 24"><path d="M12 6v12M6 12h12"/></svg></button>
          </div>
        </div>`}
        ${a.type==="habit"&&t`<div class="row">
          <span class="row-main"><span class="row-title">Reminder</span>
            <span class="row-sub">${a.remindAt?a.perWeek>=7?"Every day, unless it’s ticked":"Only on days you still need it":"A nudge at a time you choose"}</span></span>
          ${a.remindAt&&t`<input type="time" class="time-in" value=${a.remindAt} onChange=${d=>d.target.value&&i({remindAt:d.target.value})} />`}
          <${le} on=${!!a.remindAt} label="Reminder" onChange=${d=>i({remindAt:d?"18:00":""})} />
        </div>`}
        ${a.type==="numeric"&&t`
          <div class="pad"><${H} small options=${[{value:"sum",label:"Add up"},{value:"level",label:"Reach"},{value:"money",label:"£ Saved"},{value:"weight",label:"Weight"}]}
            value=${u} onChange=${h} /></div>
          ${!a.auto&&u!=="money"&&t`<${Y} label="Unit"><input placeholder="km, books, hours…" value=${a.unit} onInput=${d=>i({unit:d.target.value})} /><//>`}
          ${(u==="level"||u==="weight")&&t`<${Y} label="Starting at"><input type="number" inputmode="decimal" step="any" placeholder="0" value=${a.startValue} onInput=${d=>i({startValue:d.target.value})} /><//>`}
          <${Y} label="Target"><input type="number" inputmode="decimal" step="any" placeholder=${u==="money"?"1000":"100"} value=${a.target} onInput=${d=>i({target:d.target.value})} /><//>
`}
        ${a.type==="quit"&&t`<div class="pad"><${H} options=${r.quits.map(d=>({value:d.id,label:`} ${d.label}`}))} value=${a.quitId} onChange=${d=>i({quitId:d})} /></div>`}
      <//>

      <${E} header="Deadline">
        <div class="pad"><${H} options=${[{value:"2027",label:"Until end of 2027"},{value:"date",label:"Pick a date"}]} value=${a.period} onChange=${d=>i({period:d})} /></div>
        ${a.period==="date"&&t`<${Y} label="Finish by"><input type="date" value=${a.end} min=${G()} onInput=${d=>i({end:d.target.value})} /><//>`}
      <//>
      <button class="btn btn-primary block big" disabled=${!p} onClick=${g}>${n?f.check():f.plus()} ${n?"Save Changes":"Add Goal"}</button>
    </div>`}function Et(){x(e=>t`<${oo} close=${e} />`,{tall:!0})}function oo({close:e}){let s=O(),n=Math.ceil((xe-Date.now())/j),a=new Set(s.goals.map(u=>u.preset).filter(Boolean)),o=u=>{D(15),W(h=>h.goals.push({ticks:[],entries:[],...u.make(h),preset:u.key,id:me(),start:G(),createdAt:new Date().toISOString()})),F("Added to your goals")},i=u=>{let h=O().goals.find(p=>p.preset===u.key);if(!h)return;let l=()=>{D(10),W(p=>{p.goals=p.goals.filter(g=>g.preset!==u.key)}),F("Removed from your goals")};(h.ticks||[]).length||(h.entries||[]).length||h.done?se({title:"Remove goal",text:`Remove “${h.name}”? Its progress so far will be deleted.`,confirm:"Remove",onConfirm:l}):l()},r=u=>u.type==="habit"?`${u.perWeek>=7?"Daily":u.perWeek+"× a week"} habit`:u.type==="numeric"?u.unit==="£"?`Log what you save · target £${Number(u.target).toLocaleString("en-GB")}`:u.auto==="weight"?`Target ${u.target} kg · edit to suit you`:`Target · ${u.target} ${u.unit}`:u.type==="quit"?"Linked to your quit counter":"One-off milestone";return t`
    <${T} right=${t`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body">
      <div class="ny-hero">
        <div class="ny-year xl">2027</div>
        <div class="ny-t">A new standard.</div>
        <p class="muted">${n>0?`${n} days until 1 January. `:""}Tap <b>+</b> to add a goal as it is (tap the tick to remove it), or tap a goal to change it first.</p>
      </div>
      ${Fe.map(u=>{let h=[...qs(s),...Ns].filter(l=>l.make(s).category===u.id);return h.length?t`<${E} key=${u.id} header=${u.label}>
          ${h.map(l=>{let p=l.make(s),g=a.has(l.key),d=s.goals.find($=>$.preset===l.key);return t`<div class="row tap" key=${l.key} role="button" onClick=${()=>d?vn(d.id):ws({...p,preset:l.key})}>
              <span class="row-ic tinted" style=${`--c:${p.color}`}><${fe} g=${p} /></span>
              <span class="row-main"><span class="row-title">${p.name}</span><span class="row-sub">${r(p)}</span></span>
              <button class="add-pill ${g?"on":""}" aria-pressed=${g} aria-label=${g?`Remove ${p.name}`:`Add ${p.name}`}
                onClick=${$=>{$.stopPropagation(),g?i(l):o(l)}}>${g?f.check():f.plus()}</button>
            </div>`})}
        <//>`:null})}
    </div>`}var Mt=e=>{let s=e.trim();return s&&s[0].toUpperCase()+s.slice(1)},ks=["✨","🍄","❄️","💊","💉","🌿","🍃","💨","🚬","🍺","🍷","🥃","🎰","🎲","📱","🎮","💻","☕","🥤","⚡","🍫","🍬","🍔","🛒","💳","🔞","🧠","🔥","🚫","🌱"],io=["#3B9BFF","#5AC8FA","#30D158","#A2D96A","#FFD60A","#FF9F0A","#FF453A","#FF375F","#BF5AF2","#AC8E68"];function yn({emoji:e,color:s,onEmoji:n,onColor:a}){let o=ks.includes(e)?ks:[e,...ks];return t`<div class="ql">
    <div class="ql-cols" role="radiogroup" aria-label="Colour">
      ${io.map(i=>t`<button key=${i} role="radio" aria-checked=${i===s} aria-label=${i} class="ql-c ${i===s?"on":""}" style="--c:${i}" onClick=${()=>{D(6),a(i)}}></button>`)}
    </div>
  </div>`}function Xe(){x(e=>t`<${ro} close=${e} />`,{tall:!0})}function ro({close:e}){let s=O(),n=new Set(s.quits.map(A=>A.kind)),a=Te.filter(A=>A.custom||!n.has(A.kind)),[o,i]=w(null),[r,u]=w(""),[h,l]=w(Ge(new Date)),[p,g]=w(""),[d,$]=w("month"),[m,v]=w("✨"),[k,c]=w("#5AC8FA"),b=o?Es(o):null,y=o&&h&&(o!=="other"||r.trim()),S=()=>{D(15),W(A=>A.quits.push({id:o==="other"&&n.has("other")?`other-${me()}`:o,kind:o,label:o==="other"?Mt(r).slice(0,24):b.label,emoji:o==="other"?m:b.emoji,color:o==="other"?k:b.color,start:h,monthly:Bt(parseFloat(p)||0,d),costPer:d,best:0,resets:[]})),e(),F(`${o==="other"?Mt(r):b.label} added`)};return t`
    <${T} title="Add something to quit" left=${t`<button class="link" onClick=${e}>Cancel</button>`} right=${t`<button class="link b" disabled=${!y} onClick=${S}>Add</button>`} />
    <div class="sheet-body">
      <div class="pick-grid">
        ${a.map(A=>t`<button class="pick ${o===A.kind?"on":""}" style="--c:${A.color}" onClick=${()=>{D(),i(A.kind)}}>
          <span class="pick-e"><${ce} q=${A} /></span><span class="pick-l">${A.label}</span><span class="pick-tick">${f.check()}</span></button>`)}
      </div>
      ${o&&t`
        <${E} header="Details" footer="Quitting soon? Pick a future date and Renuvia will count down to it.">
          ${o==="other"&&t`<${Y} label="What is it?"><input placeholder="e.g. Mushrooms, cocaine, social media" autocapitalize="sentences" maxlength="24" value=${r} onInput=${A=>u(A.target.value)} /><//>`}
          <${Y} label="Quit at"><input type="datetime-local" value=${h} onInput=${A=>l(A.target.value)} /><//>
          <${Jt} value=${p} per=${d} onValue=${g} onPer=${$} />
        <//>
        ${o==="other"&&t`<${E} header="Icon and colour" footer="You can change these later in Edit details.">
          <${yn} emoji=${m} color=${k} onEmoji=${v} onColor=${c} />
        <//>`}
        <button class="btn btn-primary block big" disabled=${!y} onClick=${S}>Add</button>`}
    </div>`}function Ze(e){x(s=>t`<${co} id=${e} close=${s} />`,{tall:!0})}function lo(e){x(s=>t`<${uo} id=${e} close=${s} />`,{tall:!0})}function co({id:e,close:s}){let[n,a]=w(O());_(()=>re(a),[]);let o=z(3e4),i=n.quits.find(m=>m.id===e);if(!i)return t`<${T} title="Removed" right=${t`<button class="link b" onClick=${s}>Done</button>`} />`;let r=I(i,o),u=r/j,h=V(i).getTime()>o,l=ct(u),p=Math.max(i.best||0,r),g=ee(i,r),d=Math.floor(r%j/36e5),$=(m,v,k)=>t`<button class="qv-act" onClick=${k}><span style=${`--c:${i.color}`}>${m}</span><small>${v}</small></button>`;return t`
    <${T} title=${i.label} right=${t`<button class="link b" onClick=${s}>Done</button>`} />
    <div class="sheet-body">
      <div class="qv-hero" style=${`--c:${i.color}`}>
        <${we} pct=${h?0:l.pct} size=${188} stroke=${14} color=${i.color}>
          <div class="qv-in">
            ${h?t`<b>${ge(-u)}</b><span>until you start</span>`:t`<b>${Math.floor(u)}</b><span>${Math.floor(u)===1?"day":"days"} free</span><small>+ ${d} hr${d===1?"":"s"}</small>`}
          </div>
        <//>
        ${!h&&l.next&&t`<p class="qv-next">${ge(l.next.days-u)} to <b>${l.next.label}</b></p>`}
      </div>
      <div class="qv-stats">
        <div><b>${Math.floor(p/j)}</b><span>best run</span></div>
        <div><b>${P(g,0)}</b><span>saved</span></div>
        <div><b>${(i.resets||[]).length}</b><span>restart${(i.resets||[]).length===1?"":"s"}</span></div>
      </div>
      ${(i.resets||[]).length>0&&i.monthly>0&&t`<p class="muted center tiny">Saved overall, slips included: <b>${P(Ks(i),0)}</b></p>`}
      <div class="qv-acts">
        ${!h&&$(f.share(),"Share",()=>ht($t([i],u,g)))}
        ${oe(i)&&$(f.pulse(),"Timeline",()=>et(e))}
        ${!h&&$(f.undo(),"I slipped",()=>{s(),setTimeout(()=>Ss(e),350)})}
      </div>
      <button class="card qv-edit tap" onClick=${()=>lo(e)}>
        <span class="row-main"><span class="row-title">Edit details</span>
          <span class="row-sub">Quit ${U(V(i),{day:"numeric",month:"short"})} · ${_s(i)} · ${ve(i)} min a day</span></span>
        <span class="row-chev">${f.chevron()}</span>
      </button>
    </div>`}function uo({id:e,close:s}){let a=O().quits.find(K=>K.id===e),[o,i]=w(a?.start||""),[r,u]=w(Gs(a)),[h,l]=w(a?.costPer||"month"),[p,g]=w(String(a?ve(a):20)),[d,$]=w(a?.emoji||"✨"),[m,v]=w(a?.color||"#5AC8FA"),[k,c]=w(a?.label||"");if(!a)return t`<${T} title="Removed" right=${t`<button class="link b" onClick=${s}>Done</button>`} />`;let b=Ge(ie(new Date,60)),y=a.kind==="other",S=o&&!Number.isNaN(Ye(o).getTime())&&o<=b&&!(parseFloat(r)<0)&&(!y||k.trim()),A=()=>{S&&(D(12),W(K=>{let X=K.quits.find(C=>C.id===e);X.start=o,X.emoji=d,X.color=m,y&&(X.label=Mt(k).slice(0,24)),X.monthly=Bt(parseFloat(r)||0,h),X.costPer=h;let R=parseFloat(p);Number.isFinite(R)&&R>=0&&(X.minutes=Math.min(1440,R))}),s())},N=()=>se({title:`Remove ${a.label}`,danger:!0,text:`This removes the ${a.label.toLowerCase()} counter, its milestones and its money tracking. Check-ins and goals stay.`,confirm:"Remove",onConfirm:()=>{ke(),W(K=>{K.quits=K.quits.filter(X=>X.id!==e)}),F(`${a.label} removed`)}});return t`
    <${T} title="Edit details" left=${t`<button class="link" onClick=${s}>Cancel</button>`} right=${t`<button class="link b" disabled=${!S} onClick=${A}>Save</button>`} />
    <div class="sheet-body">
      <div class="ql-hero"><span class="ql-big" style="--c:${m}">${d}</span><b>${y&&Mt(k)||a.label}</b></div>
      ${y&&t`<${E} header="Name"><${Y} label="What is it?"><input autocapitalize="sentences" maxlength="24" value=${k} onInput=${K=>c(K.target.value)} /><//><//>`}
      <${E} header="Icon and colour">
        <${yn} emoji=${d} color=${m} onEmoji=${$} onColor=${v} />
      <//>
      <${E} header="Quit date and time" footer="Quitting soon? You can pick a date up to 60 days ahead.">
        <${Y} label="Quit at"><input type="datetime-local" value=${o} max=${b} onInput=${K=>i(K.target.value)} /><//>
      <//>
      <${E} header="What it cost you" footer="Whichever is easier to work out. If it varied, use a middle figure.">
        <${Jt} value=${r} per=${h} onValue=${u} onPer=${l} />
      <//>
      <${E} header="Time it took" footer=${`Minutes a day, roughly: buying, using, recovering.${xt[a.kind]?` Usually ${xt[a.kind]} minutes for ${a.kind==="weed"?"cannabis":"nicotine"}.`:""} Used for “time reclaimed” on Home.`}>
        <${Y} label="Per day (min)"><input type="number" inputmode="numeric" min="0" max="1440" value=${p} onInput=${K=>g(K.target.value)} /><//>
      <//>
      <button class="btn btn-plain danger block mt16" onClick=${N}>Remove ${a.label} from Renuvia</button>
    </div>`}function et(e){x(s=>t`<${po} initial=${e} close=${s} />`,{tall:!0})}function po({initial:e,close:s}){let a=O().quits.filter(p=>oe(p)),[o,i]=w(e),r=a.find(p=>p.id===o)||a[0];if(!r)return t`<${T} title="Recovery timeline" right=${t`<button class="link b" onClick=${s}>Done</button>`} />`;let u=I(r)/36e5,h=oe(r)||[],l=p=>p===0?"Before you start":p<1?`${Math.round(p*60)} minutes`:p<48?`${p} hours`:p<336?`${Math.round(p/24)} days`:p<1440?`${Math.round(p/168)} weeks`:p<8760?`${Math.round(p/730)} months`:"1 year";return t`
    <${T} title="Recovery timeline" right=${t`<button class="link b" onClick=${s}>Done</button>`} />
    <div class="sheet-body">
      ${a.length>1&&t`<div class="pad-b"><${H} small=${a.length>3} options=${a.map(p=>({value:p.id,label:p.label}))} value=${r.id} onChange=${i} /></div>`}
      <ol class="timeline" style="--c:${r.color}">
        ${h.map(p=>{let g=u>=p.h;return t`<li class=${g?"done":""}>
            <span class="tl-dot">${g?f.check():""}</span>
            <div class="tl-when">${l(p.h)} · ${p.area}${g?"":t` <em>in ${ge((p.h-u)/24)}</em>`}</div>
            <div class="tl-title">${p.title}</div>
            <div class="tl-text">${p.text}</div>
          </li>`})}
      </ol>
      <p class="disclaimer">${Ms}</p>
    </div>`}function Ss(e){x(s=>t`<${$o} id=${e} close=${s} />`,{tall:!0})}function $o({id:e,close:s}){let n=O(),a=n.quits.filter(R=>V(R)<=new Date),[o,i]=w(e&&a.some(R=>R.id===e)?e:a[0]?.id),[r,u]=w("now"),[h,l]=w(Ge(new Date)),[p,g]=w([]),[d,$]=w(""),[m,v]=w(null),k=n.quits.find(R=>R.id===o);if(!k)return t`<${T} title="Slipped up" right=${t`<button class="link b" onClick=${s}>Done</button>`} />
    <div class="sheet-body"><p class="muted center sheet-intro">There’s no running counter to reset yet.</p></div>`;if(m)return t`
    <${T} right=${t`<button class="link b" onClick=${s}>Done</button>`} />
    <div class="sheet-body slip-done">
      <div class="wiz-emoji">${$e("sprout")}</div>
      <h2 class="auth-title center">Fresh start</h2>
      <p class="wiz-sub center">Your ${k.label.toLowerCase()} counter starts again now. That’s all a slip is: a restart, not a reset of you.</p>
      <div class="stats3">
        <div><b>${Math.floor(m.best/j)}</b><span>best run (days)</span></div>
        <div><b>${P(m.life,0)}</b><span>saved overall</span></div>
        <div><b>1 day</b><span>next milestone</span></div>
      </div>
      <button class="btn btn-primary block big" onClick=${()=>{s(),setTimeout(ft,300)}}>Breathe for a Minute</button>
      <button class="btn btn-plain block big" onClick=${s}>I’m Okay</button>
    </div>`;let c=r==="now"?new Date:Ye(h),b=r==="now"||!Number.isNaN(c.getTime())&&c<=new Date&&c>=V(k),y=Math.max(0,(b?c:new Date)-V(k)),S=Math.max(k.best||0,y),A=Hs(k)-I(k),N=ee(k,A+y),K=R=>{D(6),g(p.includes(R)?p.filter(C=>C!==R):[...p,R])},X=()=>{b&&(js(k.id,{at:c,triggers:p,note:d.trim()}),D(15),v({best:S,life:N}))};return t`
    <${T} title="Slipped up" left=${t`<button class="link" onClick=${s}>Cancel</button>`} />
    <div class="sheet-body">
      <div class="slip-hero">
        <div class="wiz-emoji">${$e("heart")}</div>
        <h2 class="auth-title center">A slip isn’t starting over</h2>
        <p class="wiz-sub center">Most people who quit for good had a few goes first. What matters is the next hour, not the last one.</p>
      </div>
      ${a.length>1&&t`<${E} header="Which one">
        <div class="pad"><${H} options=${a.map(R=>({value:R.id,label:R.label}))} value=${o} onChange=${i} /></div>
      <//>`}
      <${E} header="When" footer=${b?"":t`<span class="err">Pick a time after your quit date and not in the future.</span>`}>
        <div class="pad"><${H} options=${[{value:"now",label:"Just now"},{value:"earlier",label:"Earlier"}]} value=${r} onChange=${u} /></div>
        ${r==="earlier"&&t`<${Y} label="At"><input type="datetime-local" value=${h} max=${Ge(new Date)} onInput=${R=>l(R.target.value)} /><//>`}
      <//>
      <${E} header="What set it off?" footer="Optional. Spotting patterns is how next time goes differently. They show up in Progress.">
        <div class="chip-row">${Is.map(R=>t`<button class="chip big ${p.includes(R)?"on":""}" aria-pressed=${p.includes(R)} onClick=${()=>K(R)}>${R}</button>`)}</div>
      <//>
      <${E} header="Anything else?">
        <div class="note-wrap"><textarea class="note" rows="2" maxlength="280" placeholder="What happened, how you felt, what might help next time…" value=${d} onInput=${R=>$(R.target.value)}></textarea></div>
      <//>
      <div class="card pad slip-keep">
        <div><span>${$e("ui:medal")}</span><span>Your best run of <b>${Math.floor(S/j)} day${Math.floor(S/j)===1?"":"s"}</b> stays on record.</span></div>
        ${k.monthly>0&&t`<div><span>${$e("piggy-bank")}</span><span>You’ve still saved <b>${P(N,0)}</b> overall. That doesn’t go anywhere.</span></div>`}
      </div>
      <button class="btn btn-primary block big" disabled=${!b} onClick=${X}>Restart My Counter</button>
    </div>`}var De=864e5;function wn({s:e}){let[s,n]=w(0),a=Os(e.quits);if(!a.length)return null;let o=new Date,i=Math.floor(Date.UTC(o.getFullYear(),o.getMonth(),o.getDate())/De),r=a[(i*7+s)%a.length];return t`<section class="group">
    <div class="card tip-card">
      <div class="tip-top"><span class="tip-k">${s?"Another tip":"Tip of the day"}</span>
        <button class="link sm tip-next" onClick=${()=>{D(),n(s+1)}} aria-label="Show another tip">Another ↻</button></div>
      <div class="tip-body" key=${r.t}><span class="row-ic tinted tip-ic" style="--c:#5AC8FA" aria-hidden="true">${f.sparkle()}</span><p class="tip-t">${r.t}</p></div>
    </div>
  </section>`}var ho=[{value:182,label:"6 months"},{value:365,label:"1 year"}];function mo(e,s,n=Date.now()){let a=n+s*De,o=e.quits.reduce((p,g)=>p+ee(g,I(g,n)),0),i=e.quits.reduce((p,g)=>p+ee(g,I(g,a)),0),r=[],u=[];for(let p of e.quits){let g=I(p,n),d=I(p,a);for(let m of oe(p)||[])m.h*36e5>g&&m.h*36e5<=d&&r.push({q:p,x:m});let $=Me.filter(m=>m.days*De>g&&m.days*De<=d).pop();$&&u.push({q:p,m:$,days:Math.floor(d/De)})}let h=[...e.wishlist].sort((p,g)=>p.price-g.price).filter(p=>p.price>o&&p.price<=i),l=Math.max(0,...e.quits.map(p=>Math.floor(I(p,a)/De)));return{at:a,savedNow:o,savedThen:i,gain:i-o,unlocks:r,milestones:u,wishes:h,days:l}}function kn({s:e}){let s=z(6e4),[n,a]=w(182);if(!e.quits.length)return null;let o=mo(e,n,s),i=new Date(o.at).toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric"}),r=o.unlocks.slice(-4);return t`<section class="group">
    <div class="group-h-row"><h2 class="group-h">Future you</h2>
      <${H} small options=${ho} value=${n} onChange=${a} /></div>
    <div class="card fy-card">
      <p class="fy-when">On <b>${i}</b>, if you keep going:</p>
      <div class="fy-stats">
        ${o.savedThen>0&&t`<div class="fy-stat fy-saved"><span class="fy-k"><span class="fy-kic" style="--c:#30D158">${f.pound()}</span>Saved</span><b>${P(o.savedThen,0)}</b><small>+${P(o.gain,0)} from today</small></div>`}
        <div class="fy-stat fy-free"><span class="fy-k"><span class="fy-kic" style="--c:#3B9BFF">${f.calendar()}</span>Free for</span><b>${o.days} days</b><small>${o.milestones.length?`${o.milestones[o.milestones.length-1].m.label} badge earned`:"and counting"}</small></div>
      </div>
      ${r.length>0&&t`<div class="fy-list">
        <div class="fy-lh">What your body will have done</div>
        ${r.map(({q:u,x:h})=>t`<div class="fy-row" key=${u.id+h.h}>
          <span class="fy-dot" style="--c:${u.color}"></span>
          <span class="fy-main"><b>${h.title}</b><span>${h.text}</span></span>
        </div>`)}
        ${o.unlocks.length>r.length&&t`<div class="fy-more">and ${o.unlocks.length-r.length} more changes before that</div>`}
      </div>`}
      ${o.wishes.length>0&&t`<div class="fy-wish"><span class="fy-kic" style="--c:#FFD60A">${f.gift()}</span><span>Enough for <b>${o.wishes[o.wishes.length-1].name}</b>${o.wishes.length>1?` and ${o.wishes.length-1} more on your list`:""}</span></div>`}
    </div>
    <p class="group-f">Based on what you used to spend. Health changes are typical timings, not medical advice.</p>
  </section>`}function Sn(e,s=Date.now()){let n=e.quits.reduce((o,i)=>o+I(i,s)/De*ve(i),0),a=e.quits.filter(o=>V(o).getTime()<=s).reduce((o,i)=>o+ve(i),0);return{hours:n/60,perDay:a}}var Cn=e=>e>=60?`${Math.floor(e/60)}h${e%60?` ${Math.round(e%60)}m`:""}`:`${Math.round(e)} min`;function An(){D(),x(e=>t`<${fo} close=${e} />`)}function fo({close:e}){let s=O(),[n,a]=w(Object.fromEntries(s.quits.map(i=>[i.id,String(ve(i))]))),o=()=>{D(12),W(i=>{i.quits.forEach(r=>{let u=parseFloat(n[r.id]);Number.isFinite(u)&&u>=0&&(r.minutes=Math.min(1440,u))})}),e()};return t`
    <${T} title="Time it took" left=${t`<button class="link" onClick=${e}>Cancel</button>`} right=${t`<button class="link b" onClick=${o}>Save</button>`} />
    <div class="sheet-body">
      <p class="muted center sheet-intro">Roughly how many minutes a day did each one take? Buying, using, being away, recovering. A middle guess is fine.</p>
      <div class="card list">${s.quits.map(i=>t`<label class="field" key=${i.id}><span class="field-l">${i.label}</span>
        <span class="field-c"><input type="number" inputmode="numeric" min="0" max="1440" value=${n[i.id]} onInput=${r=>a({...n,[i.id]:r.target.value})} /> min</span></label>`)}</div>
      <p class="muted center tiny mt12">As a guide: nicotine usually takes 10–30 minutes a day, cannabis 10–45.</p>
    </div>`}var go=pe(()=>import("./c-XMY5HRBG.js"),"startWorkout"),bo=pe(()=>import("./c-XMY5HRBG.js"),"openLogger");function Cs(e){let s=Date.now(),n=Math.min(...e.map(a=>I(a,s)/j));ht($t(e,n,e.reduce((a,o)=>a+ee(o,I(o,s)),0)))}function vo(e){let s=Date.now(),n=o=>Math.floor(I(o,s)/j),a=Math.floor(Math.min(...e.map(o=>I(o,s)))/j);x(o=>t`<${T} title="Share a streak" right=${t`<button class="link b" onClick=${o}>Cancel</button>`} />
    <div class="sheet-body">
      <p class="muted center sheet-intro">Which streak would you like to share?</p>
      <div class="card list">
        ${e.map(i=>t`<button class="row tap" key=${i.id} onClick=${()=>{o(),setTimeout(()=>Cs([i]),350)}}>
          <span class="row-ic tinted" style=${`--c:${i.color}`}><${ce} q=${i} /></span>
          <span class="row-main"><span class="row-title">${i.label}</span><span class="row-sub">${n(i)} day${n(i)===1?"":"s"} free</span></span>
          <span class="row-chev">${f.chevron()}</span></button>`)}
        <button class="row tap" onClick=${()=>{o(),setTimeout(()=>Cs(e),350)}}>
          <span class="row-ic tinted" style="--c:#3B9BFF">${f.sparkle()}</span>
          <span class="row-main"><span class="row-title">All of them</span><span class="row-sub">${a} day${a===1?"":"s"} free of every one</span></span>
          <span class="row-chev">${f.chevron()}</span></button>
      </div>
    </div>`)}function Dn({s:e,go:s}){let n=e.fitness||{},a=n.active,o=g=>Math.max(0,...(n.workouts||[]).filter(d=>d.rid===g.id).map(d=>d.start)),i=[...n.routines||[]].sort((g,d)=>o(g)-o(d))[0],r=(n.workouts||[]).some(g=>G(new Date(g.start))===G()),[u,h,l,p]=a?[a.name,"Workout in progress","Resume",bo]:r?["Trained today",i?`Next up: ${i.name}`:"Nice work","Open",()=>s("fitness")]:i?[i.name,`Up next · ${i.ex.length} exercise${i.ex.length===1?"":"s"}`,"Start",()=>go(i)]:["Start training","Pick a starter plan or log a workout","Go",()=>s("fitness")];return t`<button class="card fx-home tap ${a?"live":""}" onClick=${p}>
    <span class="row-ic tinted fx-home-ic" style="--c:#30D158">${r&&!a?f.check():f.dumbbell()}</span>
    <span class="row-main"><span class="row-title">${u}</span><span class="row-sub">${h}</span></span>
    <span class="btn btn-tinted sm">${l}</span>
  </button>`}var En=new Set;function qr({s:e,go:s}){let n=z(6e4),a=G(),o=e.checkins[a],i=e.quits.reduce((S,A)=>S+(A.monthly||0),0),r=new Date(n).getHours(),u=r<5?"Up late":r<12?"Good morning":r<18?"Good afternoon":"Good evening",h=e.goals.filter(S=>S.type==="habit"),l=e.quits.length>0,p=l&&e.quits.every(S=>S.start===e.quits[0].start),[g,d]=w(null),$=e.quits.find(S=>S.id===g)||e.quits[0],m=$?I($,n)/j:0,v=Math.ceil((xe-n)/j),k=e.quits.filter(S=>oe(S)),c=e.quits.filter(S=>I(S,n)>0),b=()=>{D(),c.length===1?Cs(c):vo(c)},y=()=>Promise.all([Promise.resolve(ae()).catch(()=>{}),Be(),de()]);return t`<${_e} title=${t`<span class="brand-mark"><img src="icons/icon-192-v5.png" alt="" width="28" height="28" /><span>Renuvia</span></span>`} brand eyebrow=${new Date(n).toLocaleDateString("en-GB",{weekday:"long",day:"numeric",month:"long"})}
      sub=${st} titleRight=${t`<${un} />`} onRefresh=${y}>
    <p class="greet"><button class="greet-av" aria-label="Your profile" onClick=${()=>s("profile")}><${Se} a=${e.social?.avatar} name=${dt()} size=${36} /></button><span>${u}${dt()?`, ${dt()}`:""}.</span></p>
    <${Ia} />
    <${Dt} from=${.999} />

    ${!l&&t`<section class="group first"><h2 class="group-h">Training</h2><${Dn} s=${e} go=${s} /></section>`}

    <section class="group ${l?"first":""}">
      ${c.length?t`<div class="group-h-row"><h2 class="group-h">Your streaks</h2>
        <button class="link sm b share-link" onClick=${b}>${f.share()} Share</button></div>`:t`<h2 class="group-h">${l?"Your streaks":"Get started"}</h2>`}
      ${l?t`<div class="stack">
        ${e.quits.map(S=>t`<${So} key=${S.id} q=${S} />`)}
        ${e.quits.length<Te.length&&t`<${ko} />`}
      </div>`:t`<button class="card add-first tap" onClick=${Xe}>
        <span class="row-ic" style="background:#3B9BFF">${f.plus()}</span>
        <span class="row-main"><span class="row-title">Track something you’re quitting</span><span class="row-sub">Vaping, smoking, alcohol and more</span></span>
        <span class="row-chev">${f.chevron()}</span>
      </button>`}
    </section>

    <section class="group">
      <h2 class="group-h">Today</h2>
      <button class="card checkin-card tap" onClick=${()=>s("checkin")}>
        ${o&&o.mood?t`
          <span class="row-ic tinted cc-ic" style="--c:#3B9BFF">${f.checks()}</span>
          <span class="cc-main"><b>Checked in · Feeling ${be[o.mood-1].l}</b>
            <span>${e.quits.map(S=>`${S.label} craving ${o[S.id]??"–"}/10`).join(" · ")}</span></span>`:t`
          <span class="row-ic tinted cc-ic" style="--c:#3B9BFF">${f.checkin()}</span>
          <span class="cc-main"><b>How are you today?</b><span>Mood, cravings and sleep in 20 seconds</span></span>`}
        <span class="row-chev">${f.chevron()}</span>
      </button>
      ${l&&t`<div class="mt8"><${Dn} s=${e} go=${s} /></div>`}
      ${h.map(S=>t`<div class="mt8" key=${S.id}><${Co} g=${S} /></div>`)}
    </section>

    ${k.length>0&&t`<section class="group">
      <h2 class="group-h">Right now in your body</h2>
      <div class="card list">
        ${k.map(S=>{let A=I(S,n)/36e5,N=fa(S,A);return t`<button class="row tap body-row" onClick=${()=>et(S.id)}>
            <span class="row-ic tinted" style="--c:${S.color}" title=${N.current?N.current.area:"Getting started"}><${va} area=${N.current?N.current.area:"Long term"} /></span>
            <span class="row-main">
              <span class="row-title">${N.current?N.current.title:"Just getting started"}</span>
              <span class="row-sub">${N.current?N.current.text:"Your first changes start within hours."}</span>
              ${N.next&&t`<span class="row-next">Next: ${N.next.title.toLowerCase()} in ${ge(N.next.h/24-A/24)}</span>`}
            </span>
            <span class="row-chev">${f.chevron()}</span>
          </button>`})}
      </div>
      <p class="group-f">General information, not medical advice.</p>
    </section>`}

    ${l&&t`<section class="group">
      <h2 class="group-h">When it gets hard</h2>
      <div class="card support">
        <button class="sup-sos" onClick=${ft}>
          <span class="row-ic tinted sos-line" style="--c:#5AC8FA"><${fe} g=${{icon:"waves"}} /></span>
          <span class="row-main"><span class="sos-t">Having a craving?</span><span class="sos-s">Breathe through it with SOS. It will pass.</span></span>
          <span class="row-chev">${f.chevron()}</span>
        </button>
        <button class="sup-slip" onClick=${()=>Ss()}>
          <span class="row-ic tinted" style="--c:#30D158">${f.refresh()}</span><span class="row-main">Slipped up? <b>Reset without the guilt</b></span><span class="row-chev">${f.chevron()}</span>
        </button>
        <button class="sup-slip" onClick=${mt}>
          <span class="row-ic tinted" style="--c:#5E5CE6">${f.calendar()}</span><span class="row-main">Tough day coming? <b>Plan ahead</b></span><span class="row-chev">${f.chevron()}</span>
        </button>
        ${e.reasons.length>0?t`<button class="sup-why" onClick=${He}>
              <span class="why-k">Remember why</span>
              <span class="why-t">“${e.reasons[Math.floor(n/864e5)%e.reasons.length].text}”</span>
            </button>`:t`<button class="sup-why add" onClick=${He}>
              <span class="why-k">Remember why</span>
              <span class="why-add">+ Add your reasons for quitting</span>
            </button>`}
      </div>
    </section>`}

    ${l&&t`<${ja} s=${e} />`}

    <${ya} s=${e} />

    ${l&&t`<${wn} s=${e} />`}

    <${Wa} />

    ${l&&t`<${yo} s=${e} monthly=${i} now=${n} />`}

    ${l&&t`<${kn} s=${e} />`}

    ${l&&t`<section class="group">
      <div class="group-h-row">
        <h2 class="group-h">Milestones</h2>
        ${!p&&t`<${H} small options=${e.quits.map(S=>({value:S.id,label:S.label}))} value=${$.id} onChange=${d} />`}
      </div>
      <div class="badges">
        ${Me.map((S,A)=>{let N=m>=S.days,K=!N&&(A===0||m>=Me[A-1].days);return t`<div class="badge ${N?"got":""} ${K?"next":""}">
            <div class="badge-medal">${N?f.check():S.short}</div>
            <div class="badge-l">${S.label}</div>
            <div class="badge-s">${N?"Earned":`in ${ge(S.days-m)}`}</div>
          </div>`})}
      </div>
      ${p&&e.quits.length>1&&t`<p class="group-f">Counting for all of them, since you stopped at the same time.</p>`}
    </section>`}

    ${v>0?t`
      <button class="card ny-card tap" onClick=${Et}>
        <div class="ny-year">2027</div>
        <div class="ny-t">${v} day${v===1?"":"s"} to go. Plan your year.</div>
        <div class="ny-s">Pick goals for health, fitness, money and study. Start with ideas made for you.</div>
        <span class="btn btn-primary sm">See Ideas</span>
      </button>`:t`<button class="card ny-card tap" onClick=${kt}>
        <div class="ny-year">2027</div><div class="ny-t">See your year at a glance</div><span class="btn btn-primary sm">Open</span>
      </button>`}
  <//>`}function yo({s:e,monthly:s,now:n}){let a=Sn(e,n);if(!(s>0)&&!a.perDay)return null;let o=a.hours>=10?Math.round(a.hours):a.hours.toFixed(1),i=e.quits.filter(u=>u.monthly>0),r=i.length>0&&i.every(u=>u.costPer==="week");return t`<section class="group">
    <h2 class="group-h">What you’ve won back</h2>
    <div class="card money-card wb-card">
      <div class="wb-cols">
        ${s>0&&t`<button class="wb-col tap" onClick=${Tt}>
          <span class="kicker">${f.pound()} Money</span>
          <${wo} quits=${e.quits} />
          <span class="mc-sub">${r?`${P(s/Ys,0)} a week`:`${P(s,0)} a month`} · ${P(s*12,0)} a year</span>
        </button>`}
        ${a.perDay>0&&t`<button class="wb-col tap" onClick=${An}>
          <span class="kicker">${f.clock()} Time</span>
          <div class="mc-big">${o}<small> hrs</small></div>
          <span class="mc-sub">About ${Cn(a.perDay)} a day</span>
        </button>`}
      </div>
      ${s>0&&t`<button class="wb-wish tap" onClick=${Tt}><${Eo} s=${e} /></button>`}
    </div>
  </section>`}function wo({quits:e}){let s=z(1e3);return t`<div class="mc-big">${P(e.reduce((n,a)=>n+ee(a,I(a,s)),0))}</div>`}function ko(){return t`<button class="card quit-card qc-add tap" onClick=${Xe} aria-label="Add something else to quit">
    <div class="qc-head"><span class="qc-add-ic">${f.plus()}</span><span class="qc-label">Quitting something else?</span></div>
    <div class="qc-body">
      <div class="qc-time" aria-hidden="true">
        <span><b>0</b><small>days</small></span><span><b>00</b><small>hrs</small></span><span><b>00</b><small>min</small></span>
      </div>
      <span class="qc-add-ring" aria-hidden="true">${f.plus()}</span>
    </div>
    <div class="qc-foot">Smoking, alcohol, gambling, energy drinks and more. Each gets its own counter.</div>
  </button>`}function So({q:e}){let s=z(1e3),n=V(e).getTime();if(n>s){let{d:g,h:d,m:$}=Rt(n-s);return t`<button class="card quit-card tap" onClick=${()=>Ze(e.id)} style="--qc:${e.color}">
      <div class="qc-head"><span class="qc-ic" style=${`--c:${e.color}`}><${ce} q=${e} /></span><span class="qc-label">${e.label}: quit day coming up</span></div>
      <div class="qc-body"><div class="qc-time">
        <span><b>${g}</b><small>${g===1?"day":"days"}</small></span><span><b>${ne(d)}</b><small>hrs</small></span><span><b>${ne($)}</b><small>min</small></span>
      </div></div>
      <div class="qc-foot">Your counter starts ${V(e).toLocaleString("en-GB",{weekday:"short",day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"})}. You’ve got this.</div>
    </button>`}let a=I(e,s),{d:o,h:i,m:r,s:u}=Rt(a),h=a/j,l=ct(h),p=!!l.prev&&h-l.prev.days<1&&!En.has(`${e.id}:${l.prev.days}`);return p&&En.add(`${e.id}:${l.prev.days}`),t`<button class="card quit-card tap" onClick=${()=>Ze(e.id)} style="--qc:${e.color}">
    <div class="qc-head"><span class="qc-ic" style=${`--c:${e.color}`}><${ce} q=${e} /></span><span class="qc-label">${e.label} free</span>
      ${e.monthly>0&&t`<span class="qc-saved">${P(ee(e,a))} saved</span>`}</div>
    <div class="qc-body">
      <div class="qc-time">
        <span><b>${o}</b><small>${o===1?"day":"days"}</small></span>
        <span><b>${ne(i)}</b><small>hrs</small></span>
        <span><b>${ne(r)}</b><small>min</small></span>
        <span class="qc-sec"><b>${ne(u)}</b><small>sec</small></span>
      </div>
      <${we} pct=${l.pct} size=${70} stroke=${8} color=${e.color} live className=${p?"ring-burst":""}>
        ${l.next?t`<span class="ring-txt" aria-label=${`Next milestone ${Qt[l.next.days]}, ${Ut(l.next.days-h)} to go`}><small>next</small><b>${Qt[l.next.days]}</b><small>in ${Ut(l.next.days-h)}</small></span>`:t`<span class="ring-txt">${$e("trophy")}</span>`}
      <//>
    </div>
    <div class="qc-foot">${l.next?`Next milestone: ${l.next.label}, in ${ge(l.next.days-h)}`:"Every milestone earned. Legend."}</div>
  </button>`}function Co({g:e}){let s=(e.ticks||[]).includes(G()),n=Ne(e);return t`<div class="card checkin-card habit-card">
    <span class="row-ic tinted cc-ic" style=${`--c:${e.color}`}><${fe} g=${e} /></span>
    <span class="cc-main"><b>${e.name}</b>
      <span>${n.value>0?`${n.value} ${n.unit} streak`:ut(e)}</span></span>
    <button class="tick ${s?"on":""}" style="--c:${e.color}" aria-pressed=${s} aria-label=${`Mark ${e.name} done today`}
      onClick=${a=>{a.stopPropagation(),Oe(e.id)}}>${f.check()}</button>
  </div>`}var Ft=(e,s=Date.now())=>e.quits.reduce((n,a)=>n+ee(a,I(a,s)),0),Ao=(e,s=Date.now())=>e.quits.filter(n=>I(n,s)>0).reduce((n,a)=>n+(a.monthly||0),0)*12/52;function Mn(e=""){let s=e.toLowerCase();return/game|console|laptop|computer|pc\b/.test(s)?f.laptop():/phone/.test(s)?f.phone():/earbud|headphone|audio|speaker/.test(s)?f.headphones():/gym|weights|bike|fitness/.test(s)?f.dumbbell():/takeaway|meal|dinner|food|restaurant/.test(s)?f.heart():/\b(weekend|trip|holiday|away|flight|travel|city|beach)\b/.test(s)?f.compass():/trainer|shoe|clothes|jacket|outfit/.test(s)?f.person():/gig|festival|ticket|concert|show/.test(s)?f.star():/camera/.test(s)?f.camera():f.gift()}var Tn=(e,s,n)=>s>0?new Date(n+e/s*7*j):null,Fn=e=>e.toLocaleDateString("en-GB",{day:"numeric",month:"short"});function Do(e,s,n,a,o){let i=Math.max(0,...e.quits.map(h=>I(h,o)))/j,r=[...s].sort((h,l)=>h.price-l.price),u=[];for(let h of Me.filter(l=>l.days>i&&l.days>=7).slice(0,5)){let l=n+a*(h.days-i)/7,p=r.findIndex(g=>g.price<=l);p>=0&&(u.push({m:h,w:r[p]}),r.splice(p,1))}return u}function Eo({s:e}){let s=z(6e4),n=Ft(e,s),a=[...e.wishlist].sort((r,u)=>r.price-u.price);if(!a.length)return t`<div class="wish-line add"><span class="wish-ic">${f.gift()}</span> What could it buy? <b>Add something to save for</b></div>`;let o=a.filter(r=>r.price<=n),i=a.find(r=>r.price>n);return t`<div class="wish-line">
    ${o.length>0&&t`<div class="wl-got">${f.check()} That’s ${o[o.length-1].name}${o.length>1?` and ${o.length-1} more`:""}</div>`}
    ${i&&t`<div class="wl-next"><span>Next: ${i.name}</span><b>${Math.floor(n/i.price*100)}%</b></div>
      <div class="wl-bar"><i style="width:${Math.min(100,n/i.price*100)}%"></i></div>`}
  </div>`}function Tt(){x(e=>t`<${Mo} close=${e} />`,{tall:!0})}function Mo({close:e}){let[s,n]=w(O());_(()=>re(n),[]);let a=z(1e3),o=Ft(s,a),i=Ao(s,a),[r,u]=w(""),[h,l]=w(""),p=[...s.wishlist].sort((c,b)=>c.price-b.price),g=new Set(s.wishlist.map(c=>c.name.toLowerCase())),d=c=>{D(10),W(b=>{b.wishlist.push({id:me(),emoji:"",name:c.name.trim().slice(0,40),price:+c.price})})},$=r.trim()&&parseFloat(h)>0,m=Do(s,p,o,i,a),v=p.find(c=>c.price>o),k=p.length?i?v?`At about ${P(i,0)} a week, you’ll have enough for ${v.name.charAt(0).toLowerCase()+v.name.slice(1)} by ${Fn(Tn(v.price-o,i,a))}.${m[0]?` At ${m[0].m.label}, treat yourself to ${m[0].w.name.charAt(0).toLowerCase()+m[0].w.name.slice(1)}?`:""}`:"You could buy everything on your list already. Time to add something bigger, or treat yourself.":"Add what each quit used to cost you (tap a quit on Home) and Renu can say when you’ll get there.":"Add something you’d love, and Renu works out when your savings get you there.";return t`
    <${T} title="What it could buy" right=${t`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body wl-sheet">
      <div class="card ai-card wl-hero">
        <div class="wl-k">Saved by quitting</div>
        <div class="wl-big">${P(o)}</div>
        ${i>0&&t`<div class="wl-rate">About ${P(i,0)} a week</div>`}
        <div class="wl-take"><span class="wl-take-k">${f.sparkle()} Renu’s take</span><p>${k}</p></div>
      </div>

      ${p.length>0&&t`<${E} header="Saving for">
        ${p.map(c=>{let b=Math.min(1,o/c.price),y=b<1?Tn(c.price-o,i,a):null;return t`<div class="row wish-row" key=${c.id}>
            <span class="row-ic ai-ic">${Mn(c.name)}</span>
            <span class="row-main"><span class="row-title">${c.name}</span>
              <span class="row-sub">${b>=1?"You could buy this now":`${P(c.price-o,0)} to go${y?` · ready around ${Fn(y)}`:""}`}</span>
              <span class="wl-bar"><i style="width:${b*100}%"></i></span></span>
            <span class="row-detail">${P(c.price,0)}</span>
            <button class="icon-btn muted" aria-label=${`Remove ${c.name}`} onClick=${()=>W(S=>{S.wishlist=S.wishlist.filter(A=>A.id!==c.id)})}>${f.trash()}</button>
          </div>`})}
      <//>`}

      ${m.length>0&&t`<${E} header="Treat yourself at" footer="Renu matched your list to your next milestones, by what you’ll have saved by then.">
        ${m.map(({m:c,w:b})=>t`<div class="row wl-rw" key=${c.days}>
          <span class="row-ic ai-ic">${f.medal()}</span>
          <span class="row-main"><span class="row-title">${c.label}</span><span class="row-sub">${b.name}</span></span>
          <span class="row-detail">${P(b.price,0)}</span>
        </div>`)}
      <//>`}

      <${E} header="Add your own">
        <div class="wish-add">
          <input placeholder="e.g. Festival ticket" maxlength="40" value=${r} onInput=${c=>u(c.target.value)} aria-label="What you’d like" />
          <span class="wish-price">£<input type="number" inputmode="decimal" placeholder="0" value=${h} onInput=${c=>l(c.target.value)} aria-label="Price" /></span>
          <button class="btn sm wl-add" disabled=${!$} onClick=${()=>{d({name:r,price:parseFloat(h)}),u(""),l("")}}>Add</button>
        </div>
      <//>
      ${Nt.some(c=>!g.has(c.name.toLowerCase()))&&t`<section class="group"><h2 class="group-h">Ideas</h2>
        <div class="wl-ideas">${Nt.filter(c=>!g.has(c.name.toLowerCase())).map(c=>t`<button key=${c.name} class="wl-idea" onClick=${()=>d(c)}>
          <span class="wl-idea-ic">${Mn(c.name)}</span><span>${c.name}</span><b>${P(c.price,0)}</b></button>`)}</div>
        <p class="group-f">Rough prices. Tap one to add it.</p></section>`}
    </div>`}var To="renuvia-dayone",qn=()=>J()?.user?.id||"local";async function As(){if(!(typeof indexedDB>"u"))try{let e=await new Promise((n,a)=>{let o=indexedDB.open(To,1);o.onupgradeneeded=()=>{o.result.createObjectStore("full",{keyPath:"key"}),o.result.createObjectStore("thumbs",{keyPath:"key"})},o.onsuccess=()=>n(o.result),o.onerror=()=>a(o.error)}),s=IDBKeyRange.bound(`${qn()}:`,`${qn()}:￿`);await new Promise(n=>{let a=e.transaction(["full","thumbs"],"readwrite");a.objectStore("full").delete(s),a.objectStore("thumbs").delete(s),a.oncomplete=n,a.onerror=n,a.onabort=n}),e.close()}catch{}}var Fo=pe(()=>import("./c-MGJ6E74B.js"),"openAdmin"),qo=pe(()=>import("./c-6ONMZ2LL.js"),"openPrivacy"),No=pe(()=>import("./c-5NISA5KH.js"),"openCredits"),q={tools:"#3B9BFF",health:"#30D158",social:"#FF9F0A",settings:"#A2A8B8",danger:"#FF453A"};function Io(){let[e,s]=w(za());_(()=>Qa(s),[]),z(3e4);let a={syncing:"Saving…",synced:`Saved to your account ${(i=>{let r=Math.round((Date.now()-i)/6e4);return r<1?"just now":r<60?`${r} min ago`:`${Math.round(r/60)} hr ago`})(e.at)}`,offline:"Offline. Changes save when you’re back online",error:e.error||"Couldn’t save. Tap to retry",idle:"Waiting to save"}[e.state],o={syncing:f.refresh,synced:f.cloud,offline:f.wifiOff,error:f.alert,idle:f.cloud}[e.state]();return t`<${B} icon=${o} tint=${e.state==="error"?q.danger:q.settings} title="Account sync" sub=${a} onClick=${()=>{D(),ae()}} />`}function In(){let[e,s]=w(O());return _(()=>re(n=>s(n)),[]),e}var xo=(e,s)=>`${e} ${s}${e===1?"":"s"}`;function Oo({s:e}){let s=z(6e4),n=e.quits.filter(r=>V(r).getTime()<=s),a=n.length?Math.max(...n.map(r=>Math.floor(I(r,s)/864e5))):0,o=Ft(e,s),i=zs(e);return t`<div class="pstats">
    <div><b>${a}</b><span>${a===1?"day free":"days free"}</span></div>
    <div><b>${P(o,0)}</b><span>saved</span></div>
    <div><b>${i}</b><span>check-in streak</span></div>
  </div>`}function Bo({s:e}){let s=Array.from({length:7},(u,h)=>{let l=ie(new Date,h-6);return{d:l,mood:e.checkins[G(l)]?.mood||0}}),n=s.map(u=>u.mood).filter(Boolean),a=n.length?be[Math.round(n.reduce((u,h)=>u+h,0)/n.length)-1]:null,o=e.cravings.filter(u=>u.beaten&&u.t>Date.now()-7*864e5).length,i=[o&&`${o} ${o===1?"craving":"cravings"} beaten`,a&&`mood ${a.l}`].filter(Boolean).join(" · ")||"Charts, your week and Rewind",r=i.charAt(0).toUpperCase()+i.slice(1);return t`<button class="card prog-card tap" onClick=${kt} aria-label="Progress">
    <div class="pc-top"><span class="row-ic pc-ic">${f.pulse()}</span><span class="pc-t"><b>Progress</b><small>Your last 7 days</small></span><span class="row-chev">${f.chevron()}</span></div>
    <div class="pc-days" aria-hidden="true">${s.map(({d:u,mood:h},l)=>t`<div key=${l} class="pc-day ${l===6?"today":""}">
      <small>${u.toLocaleDateString("en-GB",{weekday:"narrow"})}</small><i class=${h?"has":""} style=${h?`--c:${xs[h-1]}`:""}></i></div>`)}</div>
    <div class="pc-line">${r}</div>
  </button>`}function ol({s:e}){let[s,n]=w(0),a=async()=>{await Promise.all([Promise.resolve(ae()).catch(()=>{}),ta().catch(()=>{}),Be(),de()]),n(k=>k+1)},o=e.profile,i=J()?.user||{},r=qe(o),u=nt(r,o.heightCm),h=Pt(u),l=e.quits.filter(k=>oe(k)),p=Pa(),g=z(6e4),d=je(),$=Je(),m=[...new Set($.items.filter(k=>k.kind==="cheer"&&k.data?.kind==="water"&&g-k.at<7*864e5).map(k=>k.who.firstName))],v=t`<button class="icon-btn gear-btn" aria-label="Account settings" onClick=${zo}>${f.gear()}</button>`;return t`<${_e} title="Profile" titleRight=${v} onRefresh=${a}>
    <${Ra} key=${s} s=${e} />
    ${e.quits.length>0&&t`<${Oo} s=${e} />`}
    <section class="group"><${Ba} s=${e} waterers=${m} /></section>
    <${Dt} />
    <section class="group"><${Bo} s=${e} /></section>
    <section class="group">
      <button class="card ai-card find-card tap" onClick=${()=>La("discover")}>
        <span class="row-ic find-ic ai-ic">${f.search()}</span>
        <span class="row-main"><span class="row-title">Find people</span><span class="row-sub">Search or browse public profiles</span></span>
        <span class="row-chev">${f.chevron()}</span>
      </button>
    </section>
    <section class="group"><${Oa} earned=${xa(e,g)} mine s=${e} /></section>

    <${E} header="Your quits">
      ${e.quits.map(k=>{let c=V(k).getTime(),b=Math.floor((g-c)/864e5);return t`<${B} key=${k.id} icon=${t`<${ce} q=${k} />`} tint=${k.color} title=${k.label}
          detail=${c>g?"Quit day soon":xo(b,"day")} chevron onClick=${()=>Ze(k.id)} />`})}
      ${e.quits.length<Te.length&&t`<${B} icon=${f.plus()} tint=${q.tools} title="Add something to quit" chevron onClick=${Xe} />`}
    <//>

    <${E} header="Staying quit">
      <${B} icon=${f.heart()} tint=${q.tools} title="My reasons" detail=${e.reasons.length||"Add"} chevron onClick=${He} />
      <${B} icon=${f.mail()} tint=${q.tools} title="Letters to future you" detail=${(e.letters||[]).length||"Write one"} chevron onClick=${wa} />
      <${B} icon=${f.calendar()} tint=${q.tools} title="Plan ahead" detail=${Object.keys(e.plans||{}).length+(e.events||[]).filter(k=>!k.outcome&&k.date>=G()).length||"Add"} chevron onClick=${mt} />
      ${e.quits.some(k=>k.monthly>0)&&t`<${B} icon=${f.gift()} tint=${q.tools} title="Saving for" detail=${e.wishlist.length||"Add"} chevron onClick=${Tt} />`}
    <//>

    <${E} header="Health">
      ${l.length>0&&t`<${B} icon=${f.pulse()} tint=${q.health} title="Recovery timeline" chevron onClick=${()=>et(l[0].id)} />`}
      <${B} icon=${f.person()} tint=${q.health} title="Body" chevron onClick=${Lo}
        detail=${t`<span class="body-detail">${r?`${r.toFixed(1)} kg`:"Add weight"}${u&&t`<span class="pill sm ${h.tone}">BMI ${u.toFixed(1)}</span>`}</span>`} />
    <//>

    <${E} header="Friends">
      <${B} icon=${f.users()} tint=${q.social} title="Buddies" detail=${p.loaded?p.incoming.length?`${p.incoming.length} new`:p.buddies.length||"Add":""} chevron onClick=${Ya} />    <//>


    <${E} header="Settings">
      <${B} icon=${f.bell()} tint=${q.settings} title="Notifications" detail=${Xt()?d.enabled?"On":"Off":"Not set up"} chevron onClick=${Wo} />
      <${B} icon=${f.shield()} tint=${q.settings} title="Your data & privacy" chevron onClick=${Go} />
      <${B} icon=${f.compass()} tint=${q.settings} title="Show the tour again" chevron onClick=${bn} />
      ${i.isAdmin&&t`<${B} icon=${f.sliders()} tint=${q.settings} title="Admin" chevron onClick=${Fo} />`}
    <//>

    <div class="about">
      <img src="icons/icon-192-v5.png" alt="" width="56" height="56" />
      <b>RENUVIA</b>
      <span>${st}</span>
      <${Ro} />
    </div>
  <//>`}var Nn=e=>/^\d+$/.test(e)?`v${Math.floor(e/100)}.${String(e%100).padStart(2,"0")}`:`Version ${e}`;function Ro(){let e=navigator.serviceWorker,[s,n]=w(!!e?.controller),[a,o]=w(""),[i,r]=w(!1);_(()=>{if(!e)return;let p=()=>{n(!!e.controller);try{e.controller?.postMessage("version")}catch{}},g=d=>{d.data?.swVersion&&o(String(d.data.swVersion).replace(/^(?:novum|renuvia)-v/,""))};return e.addEventListener("message",g),e.addEventListener("controllerchange",p),p(),()=>{e.removeEventListener("message",g),e.removeEventListener("controllerchange",p)}},[]);let u="renuvia-v153".replace(/^(?:novum|renuvia)-v/,""),h=async()=>{if(!(i||!window.__novumCheckUpdate)){D(),r(!0);try{await window.__novumCheckUpdate(),F(navigator.serviceWorker?.controller?"Checked. If there’s an update, it’s downloading now.":"Checked.")}catch{F("Couldn’t check. Are you online?")}finally{r(!1)}}},l=s?a&&a!==u?`Offline copy ${Nn(a)}`:"Offline copy ready":"Offline copy not running";return t`<button class="tiny app-status" onClick=${h}>${Nn(u)} · ${l}<br />${i?"Checking…":"Tap to check for updates"}</button>`}function Lo(){x(e=>t`<${Po} close=${e} />`,{tall:!0})}function Po({close:e}){let n=In().profile,a=qe(n),o=nt(a,n.heightCm),i=Pt(o),r=Lt(n),u=o?Math.max(0,Math.min(100,(o-15)/20*100)):0;return t`
    <${T} title="Body" right=${t`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body">
      <${E}>
        <${B} icon=${f.ruler()} tint=${q.health} title="Age and height" detail=${`${r??"–"} · ${n.heightCm?`${n.heightCm} cm`:"–"}`} chevron onClick=${Ho} />
        <${B} icon=${f.scale()} tint=${q.health} title="Weight" detail=${a?`${a.toFixed(1)} kg`:"Add"} chevron onClick=${ys} />
      <//>
      <${E} footer="BMI is a rough guide. It doesn’t tell muscle from fat, so use it alongside how you feel and perform.">
        <div class="bmi">
          <div class="bmi-top"><div><div class="kicker">BMI</div><div class="bmi-v">${o?o.toFixed(1):"–"}</div></div><span class="pill ${i.tone}">${i.label}</span></div>
          <div class="bmi-scale"><i class="z1"></i><i class="z2"></i><i class="z3"></i><i class="z4"></i>${o&&t`<b style="left:${u}%"></b>`}</div>
          <div class="bmi-ticks"><span>15</span><span style="left:17.5%">18.5</span><span style="left:50%">25</span><span style="left:75%">30</span><span>35</span></div>
        </div>
      <//>
    </div>`}function Wo(){x(e=>t`<${Yo} close=${e} />`,{tall:!0})}function Yo({close:e}){let s=In();return t`
    <${T} title="Notifications" right=${t`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body"><${ii} s=${s} header=${null} /></div>`}function Go(){x(e=>t`<${_o} close=${e} />`,{tall:!0})}function _o({close:e}){let s=Ee(),n=async a=>{let o=a.target.files[0];if(a.target.value="",!o)return;let i=await o.text(),r="";try{let u=JSON.parse(i);r=u.exportedAt?` from ${U(new Date(u.exportedAt))}`:""}catch{F("That file isn’t valid JSON");return}se({title:"Restore backup",text:`Replace everything in your account with the backup${r}? Your current data will be overwritten on every device.`,confirm:"Restore Backup",onConfirm:()=>{try{Ws(i),F("Backup restored")}catch(u){F(u.message)}}})};return t`
    <${T} title="Your data & privacy" right=${t`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body">
      <${E} footer="Your data is encrypted and saved to your Renuvia account, so it follows you to any device you log in on.">
        <${Io} />
        <${B} icon=${f.doc()} tint=${q.settings} title="Privacy notice" sub="What’s stored, who can see it, your rights" chevron onClick=${qo} />
        <${B} icon=${f.star()} tint=${q.settings} title="Credits & licences" sub="The artists and code Renuvia is built with" chevron onClick=${No} />
      <//>
      <${E} header="Backups">
        <${B} icon=${f.share()} tint=${q.tools} title="Export a copy" sub="Everything: account, profile, check-ins, goals" chevron onClick=${jo} />
        <${B} icon=${f.download()} tint=${q.tools} title="Restore from a file" sub="Replaces your account’s data" chevron onClick=${()=>s.current.click()} />
        <input type="file" accept="application/json,.json" ref=${s} onChange=${n} hidden />
      <//>
      <${E} footer="Clears every counter, check-in, goal and note and takes you back to Day Zero. Your login stays the same.">
        <${B} icon=${f.undo()} tint=${q.danger} title="Start over" danger onClick=${()=>se({title:"Start over",text:"This clears every counter, check-in, goal and note in your account and takes you back to Day Zero. Your login stays the same.",confirm:"Clear and Start Over",onConfirm:()=>{ke(),As(),at(Ls()),F("Fresh start")}})} />
      <//>
    </div>`}async function jo(){let e=J()?.user||{},s=Ps({firstName:e.firstName,lastName:e.lastName,username:e.username,email:e.email,dob:e.dob,memberSince:e.createdAt?new Date(e.createdAt).toISOString():""}),n=`renuvia-backup-${G()}.json`,a=new File([s],n,{type:"application/json"});try{if(navigator.canShare&&navigator.canShare({files:[a]})){await navigator.share({files:[a],title:"Renuvia backup"});return}}catch(i){if(i.name==="AbortError")return}let o=document.createElement("a");o.href=URL.createObjectURL(a),o.download=n,document.body.appendChild(o),o.click(),setTimeout(()=>{URL.revokeObjectURL(o.href),o.remove()},1e3),F("Backup saved")}function Ho(){x(e=>t`<${Ko} close=${e} />`)}function Ko({close:e}){let s=O().profile,[n,a]=w(s.dob||""),[o,i]=w(s.heightCm?String(s.heightCm):""),r=/^\d{4}-\d{2}-\d{2}$/.test(n)&&Bs(n)<new Date,u=r&&+o>=100&&+o<=250,h=async()=>{if(n!==s.dob)try{await it({dob:n})}catch(l){F(l.message);return}W(l=>{l.profile.dob=n,l.profile.heightCm=Math.round(+o)}),D(12),e()};return t`
    <${T} title="Age and height" left=${t`<button class="link" onClick=${e}>Cancel</button>`} right=${t`<button class="link b" disabled=${!u} onClick=${h}>Save</button>`} />
    <div class="sheet-body">
      <${E} footer=${r?`${Lt({dob:n})} years old`:""}>
        <${Y} label="Date of birth"><input type="date" max=${G()} value=${n} onInput=${l=>a(l.target.value)} /><//>
        <${Y} label="Height (cm)"><input type="number" inputmode="decimal" value=${o} onInput=${l=>i(l.target.value)} /><//>
      <//>
    </div>`}function zo(){x(e=>t`<${Qo} close=${e} />`,{tall:!0})}function Qo({close:e}){let s=J()?.user||{},[n,a]=w({firstName:s.firstName||"",lastName:s.lastName||"",username:s.username||""}),[o,i]=w(null),[r,u]=w(!1),h=Object.keys(n).some(d=>n[d].trim()!==(s[d]||"")),l=d=>$=>a({...n,[d]:$.target.value}),p=async()=>{u(!0),i(null);let d=Object.fromEntries(Object.keys(n).filter($=>n[$].trim()!==(s[$]||"")).map($=>[$,n[$].trim()]));try{await it(d),D(15),F("Account updated"),i(null)}catch($){i({err:$.message})}u(!1)},g=()=>se({title:"Log out",danger:!1,confirm:"Log Out",text:"Your data is saved to your account. Log back in on any device to pick up where you left off. This phone stops getting notifications until you log in again.",onConfirm:async()=>{e(),await Uo()}});return t`
    <${T} title="Account" left=${t`<button class="link" onClick=${e}>Close</button>`} right=${t`<button class="link b" disabled=${!h||r} onClick=${p}>${r?"Saving…":"Save"}</button>`} />
    <div class="sheet-body">
      <${E} header="Your details" footer=${o?.err?t`<span class="err">${o.err}</span>`:`Member since ${s.createdAt?U(new Date(s.createdAt)):"–"}`}>
        <${Y} label="First name"><input autocomplete="given-name" autocapitalize="words" value=${n.firstName} onInput=${d=>a({...n,firstName:Kt(d.target.value)})} /><//>
        <${Y} label="Last name"><input autocomplete="family-name" autocapitalize="words" value=${n.lastName} onInput=${d=>a({...n,lastName:Kt(d.target.value)})} /><//>
        <${Y} label="Username"><input autocapitalize="none" autocorrect="off" spellcheck="false" value=${n.username} onInput=${l("username")} /><//>
        <${B} title="Email" detail=${s.email} chevron onClick=${Vo} />
      <//>
      <${E}>
        <${B} icon=${f.key()} tint=${q.settings} title="Change password" chevron onClick=${Xo} />
        <${B} icon=${f.phone()} tint=${q.settings} title="Logged-in devices" chevron onClick=${ni} />
        <${B} icon=${f.logout()} tint=${q.settings} title="Log out" chevron onClick=${g} />
      <//>
      <${E} footer="Deletes your account and all your data from Renuvia’s server. This can’t be undone.">
        <${B} icon=${f.trash()} tint=${q.danger} title="Delete account" danger onClick=${ei} />
      <//>
    </div>`}async function Uo(){let e=J()?.user?.id;try{await Xa()}catch{}try{await pt()}catch{}Zt(),yt(),await ea(),Ot({wipe:!0}),e&&ds(e)}function Vo(){x(e=>t`<${Jo} close=${e} />`)}function Jo({close:e}){let[s,n]=w(""),[a,o]=w("email"),[i,r]=w(""),[u,h]=w(0),[l,p]=w(""),[g,d]=w(!1),$=s.trim().toLowerCase(),m=/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test($)&&$!==(J()?.user?.email||"").toLowerCase(),v=async b=>{await it({email:$,emailToken:b}),D(20),F("Email updated"),e()},k=async()=>{d(!0),p("");try{(await Xs($,J()?.user?.firstName)).skipped?await v():(h(Date.now()),o("code"))}catch(b){p(b.message)}d(!1)},c=async(b=i)=>{if(!(g||b.length!==6)){d(!0),p("");try{let y=await Zs($,b);await v(y.emailToken)}catch(y){p(y.message),r(""),d(!1)}}};return t`
    <${T} title="Change email" left=${t`<button class="link" onClick=${e}>Cancel</button>`} />
    <div class="sheet-body">
      ${a==="email"?t`
        <${E} footer=${l?t`<span class="err">${l}</span>`:"We’ll send a code to the new address to confirm it’s yours."}>
          <${Y} label="New email"><input type="email" inputmode="email" autocapitalize="none" autocorrect="off" value=${s} onInput=${b=>{p(""),n(b.target.value)}} /><//>
        <//>
        <button class="btn btn-primary block" disabled=${!m||g} onClick=${k}>${g?"Sending…":"Send Code"}</button>`:t`
        <p class="confirm-text">Enter the 6-digit code we sent to <b>${$}</b>.</p>
        <${es} value=${i} onChange=${b=>{p(""),r(b)}} onComplete=${c} />
        ${l&&t`<p class="wiz-err">${l}</p>`}
        <button class="btn btn-primary block" disabled=${i.length!==6||g} onClick=${()=>c()}>${g?"Confirming…":"Confirm"}</button>
        <${ts} sentAt=${u} onResend=${k} />`}
    </div>`}function Xo(){x(e=>t`<${Zo} close=${e} />`)}function Zo({close:e}){let[s,n]=w(""),[a,o]=w(""),[i,r]=w(""),[u,h]=w(!1),l=s&&a.length>=8,p=async()=>{h(!0),r("");try{await sa(s,a),D(15),F("Password changed"),e()}catch(g){r(g.message)}h(!1)};return t`
    <${T} title="Change password" left=${t`<button class="link" onClick=${e}>Cancel</button>`} right=${t`<button class="link b" disabled=${!l||u} onClick=${p}>Save</button>`} />
    <div class="sheet-body">
      <${E} footer=${i?t`<span class="err">${i}</span>`:"At least 8 characters. You’ll stay logged in here; other devices are logged out."}>
        <${Y} label="Current"><input type="password" autocomplete="current-password" value=${s} onInput=${g=>n(g.target.value)} /><//>
        <${Y} label="New"><input type="password" autocomplete="new-password" value=${a} onInput=${g=>o(g.target.value)} /><//>
      <//>
    </div>`}function ei(){x(e=>t`<${ti} close=${e} />`)}function ti({close:e}){let[s,n]=w(""),[a,o]=w(!1),[i,r]=w(""),[u,h]=w(!1),[l,p]=w(null),[g,d]=w(""),[$,m]=w(0),v=Ee();_(()=>{l&&setTimeout(()=>v.current?.focus({preventScroll:!0}),350)},[l]);let k=async()=>{let y=J()?.user?.id;Zt(),yt(),ke(),Js(null),Ot({wipe:!0}),y&&(ds(y),na(y,null));try{localStorage.removeItem(`novum.push:${y}`)}catch{}history.replaceState(null,"",location.pathname),window.scrollTo(0,0),F("Account deleted")},c=async(y=g)=>{if(!u){h(!0),r("");try{try{await pt()}catch{}await aa(s,y),await As(),D(20),await k()}catch(S){h(!1),d(""),r(S.message),S.data?.needsCode&&p(l||{emailHint:"your email"})}}},b=async()=>{if(!(u||!s)){h(!0),r("");try{let y=await Gt(s);if(y.skipped)return h(!1),c("");p({emailHint:y.emailHint}),m(Date.now()),d("")}catch(y){r(y.message)}h(!1)}};return t`
    <${T} title="Delete account" left=${t`<button class="link" onClick=${l?()=>{p(null),r(""),d("")}:e}>${l?"Back":"Cancel"}</button>`} />
    <div class="sheet-body">
      ${l?t`
        <div class="del-code">
          <div class="wiz-emoji">${$e("ui:mail")}</div>
          <h2 class="auth-title center">Check your email</h2>
          <p class="wiz-sub center">Step 2 of 2. We sent a 6-digit code to <b class="wiz-em">${l.emailHint}</b>. Enter it to delete your account for good.</p>
          <${Ta} email=${l.emailHint} />
          <${es} inputRef=${v} value=${g} onChange=${y=>{r(""),d(y)}} />
          <${ts} sentAt=${$} onResend=${async()=>{try{await Gt(s),m(Date.now()),d(""),F("New code sent")}catch(y){r(y.message)}}} />
          ${i&&t`<p class="auth-err center">${i}</p>`}
          <button class="btn btn-danger block" disabled=${g.length!==6||u} onClick=${()=>c()}>${u?"Deleting…":"Delete My Account"}</button>
        </div>`:t`
        <p class="confirm-text">This permanently deletes your account, counters, check-ins, goals and notes from Renuvia. Export a copy first if you might want it.</p>
        <${E} header="Step 1 of 2 · Your password" footer=${i?t`<span class="err">${i}</span>`:"Then we’ll email you a code to make sure it’s really you."}>
          <${Y} label="Password"><div class="tf-row"><input type=${a?"text":"password"} autocomplete="current-password" value=${s}
            onInput=${y=>{r(""),n(y.target.value)}} onKeyDown=${y=>y.key==="Enter"&&b()} />
            <${Ma} on=${a} set=${o} /></div><//>
        <//>
        <button class="btn btn-danger block" disabled=${!s||u} onClick=${b}>${u?"Checking…":"Continue"}</button>`}
    </div>`}function ys(){x(e=>t`<${si} close=${e} />`,{tall:!0})}function si({close:e}){let s=O(),[n,a]=w(""),[o,i]=w(G()),r=[...s.profile.weights].sort((h,l)=>l.date.localeCompare(h.date)),u=()=>{let h=parseFloat(n);h>20&&h<400&&(D(12),W(l=>{l.profile.weights=l.profile.weights.filter(p=>p.date!==o),l.profile.weights.push({date:o,kg:h})}),a(""),F("Weight logged"))};return t`
    <${T} title="Weight" right=${t`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body">
      <${E}>
        <${Y} label="Weight (kg)"><input type="number" inputmode="decimal" step="0.1" placeholder=${qe(s.profile)?.toFixed(1)??"70.0"} value=${n}
          onInput=${h=>a(h.target.value)} onKeyDown=${h=>h.key==="Enter"&&u()} /><//>
        <${Y} label="Date"><input type="date" value=${o} max=${G()} onInput=${h=>i(h.target.value)} /><//>
      <//>
      <button class="btn btn-primary block" disabled=${!(parseFloat(n)>20)} onClick=${u}>Log Weight</button>
      <${E} header="History" footer="One entry per day. Logging again on the same day replaces it.">
        ${r.map(h=>t`<div class="row" key=${h.date}>
          <span class="row-main"><span class="row-title">${h.kg.toFixed(1)} kg</span><span class="row-sub">${U(h.date)}</span></span>
          <span class="row-detail">BMI ${nt(h.kg,s.profile.heightCm).toFixed(1)}</span>
          ${r.length>1&&t`<button class="icon-btn muted" aria-label="Delete entry" onClick=${()=>W(l=>{l.profile.weights=l.profile.weights.filter(p=>p.date!==h.date)})}>${f.trash()}</button>`}
        </div>`)}
      <//>
    </div>`}var ai=e=>{let s=Math.floor((Date.now()-e)/6e4);if(s<2)return"active now";if(s<60)return`${s} min ago`;let n=Math.floor(s/60);if(n<24)return`${n} hr${n===1?"":"s"} ago`;let a=Math.floor(n/24);return`${a} day${a===1?"":"s"} ago`};function ni(){x(e=>t`<${oi} close=${e} />`,{tall:!0})}function oi({close:e}){let[s,n]=w(null),[a,o]=w(""),i=async()=>{o("");try{n(await oa())}catch(l){o(l.message)}};_(()=>{i()},[]);let r=async l=>{D();try{await ia(l.id),F(`Logged out of ${l.device}`),i()}catch(p){F(p.message)}},u=()=>se({title:"Log out other devices",confirm:"Log Out Others",text:"Every other phone or computer is logged out and will need your password (and an email code) to get back in. This one stays logged in.",onConfirm:async()=>{try{await ra(),F("Other devices logged out"),i()}catch(l){F(l.message)}}}),h=s?s.sessions.filter(l=>!l.current).length:0;return t`
    <${T} title="Logged-in devices" right=${t`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body">
      ${a&&t`<p class="auth-err center">${a}</p>`}
      ${!s&&!a&&t`<${rt} rows=${2} avatar />`}
      ${s&&t`<${E} footer=${s.trusted?`${s.trusted} device${s.trusted===1?" is":"s are"} remembered, so ${s.trusted===1?"it skips":"they skip"} the login code for 30 days.`:"If you don’t recognise a device, log it out and change your password."}>
        ${s.sessions.map(l=>t`<div class="row" key=${l.id}>
          <span class="row-ic tinted" style="--c:${l.current?q.health:q.settings}">${/iPhone|Android|iPad/.test(l.device)?f.phone():f.laptop()}</span>
          <span class="row-main"><span class="row-title">${l.device}</span>
            <span class="row-sub">${l.current?"This device":`Last active ${ai(l.lastSeen)}`} · since ${U(new Date(l.createdAt),{day:"numeric",month:"short"})}</span></span>
          ${!l.current&&t`<button class="link sm danger" onClick=${()=>r(l)}>Log out</button>`}
        </div>`)}
      <//>
      ${h>0&&t`<button class="btn btn-plain danger block" onClick=${u}>Log Out All Other Devices</button>`}`}
    </div>`}function ii({s:e,header:s="Notifications"}){let n=e.notifyPrefs,[a,o]=w(je()),[i,r]=w(!1),[u,h]=w(""),l=m=>W(v=>{v.notifyPrefs={...v.notifyPrefs,...m}}),p=Xt(),[,g]=w(0);_(()=>{let m=()=>{document.visibilityState==="visible"&&(o(je()),g(v=>v+1))};return document.addEventListener("visibilitychange",m),()=>document.removeEventListener("visibilitychange",m)},[]);let d=async m=>{if(!i){h(""),r(!0);try{m?(await Ea(),F("Notifications on")):(await pt(),F("Notifications off"))}catch(v){h(v.message)}o(je()),r(!1)}},$;return p?Ca()&&!Sa()?$="On iPhone, notifications only work once Renuvia is on your Home Screen. Open it from there, then switch this on.":ka()?Aa()==="denied"&&!a.enabled?$=Da("denied"):$="On or off for this phone. Reminder times follow your account. Renuvia’s server only uses your quit times, reminder times, habit ticks and the dates of tough days you plan for to time these.":$="This browser doesn’t support push notifications.":$="Notifications aren’t set up on the server yet.",t`<${E} header=${s} footer=${u?t`<span class="err">${u}</span>`:$}>
    <div class="row">
      <span class="row-ic tinted" style=${`--c:${q.tools}`}>${f.bell()}</span>
      <span class="row-main"><span class="row-title">Notifications on this phone</span>${i&&t`<span class="row-sub">Working…</span>`}</span>
      ${p?t`<${le} on=${a.enabled} label="Notifications" onChange=${d} />`:t`<span class="row-detail">Not set up</span>`}
    </div>
    ${qa()&&t`<${B} icon=${f.phone()} tint=${q.tools} title=${Fa().kind==="inapp"?"Open Renuvia in Safari":"Add to Home Screen"} sub="Needed for notifications. Shows you how" chevron onClick=${Na} />`}
    ${a.enabled&&p&&t`
      <div class="row">
        <span class="row-ic tinted" style=${`--c:${q.tools}`}>${f.medal()}</span>
        <span class="row-main"><span class="row-title">Milestones</span><span class="row-sub">1 day, 1 week, 1 month… sent between 9am and 10pm</span></span>
        <${le} on=${n.milestones} label="Milestones" onChange=${m=>l({milestones:m})} />
      </div>
      <div class="row">
        <span class="row-ic tinted" style=${`--c:${q.tools}`}>${f.pencil()}</span>
        <span class="row-main"><span class="row-title">Check-in reminder</span><span class="row-sub">Skipped if you’ve already checked in</span></span>
        ${n.checkin&&t`<input type="time" class="time-in" value=${n.checkinAt} onChange=${m=>m.target.value&&l({checkinAt:m.target.value})} />`}
        <${le} on=${n.checkin} label="Check-in reminder" onChange=${m=>l({checkin:m})} />
      </div>
      <div class="row">
        <span class="row-ic tinted" style=${`--c:${q.tools}`}>${f.goals()}</span>
        <span class="row-main"><span class="row-title">Habit nudges</span><span class="row-sub">Habits not ticked yet today</span></span>
        ${n.habits&&t`<input type="time" class="time-in" value=${n.habitsAt} onChange=${m=>m.target.value&&l({habitsAt:m.target.value})} />`}
        <${le} on=${n.habits} label="Habit nudges" onChange=${m=>l({habits:m})} />
      </div>
      <div class="row">
        <span class="row-ic tinted" style=${`--c:${q.tools}`}>${f.progress()}</span>
        <span class="row-main"><span class="row-title">Weekly recap</span><span class="row-sub">Sundays: check-ins, cravings and money saved</span></span>
        ${n.recap&&t`<input type="time" class="time-in" value=${n.recapAt} onChange=${m=>m.target.value&&l({recapAt:m.target.value})} />`}
        <${le} on=${n.recap} label="Weekly recap" onChange=${m=>l({recap:m})} />
      </div>
      <div class="row">
        <span class="row-ic tinted" style=${`--c:${q.tools}`}>${f.users()}</span>
        <span class="row-main"><span class="row-title">Buddies and followers</span><span class="row-sub">Requests, new followers and cheers</span></span>
        <${le} on=${n.buddies} label="Buddy notifications" onChange=${m=>l({buddies:m})} />
      </div>
      <div class="row">
        <span class="row-ic tinted" style=${`--c:${q.tools}`}>${f.sparkle()}</span>
        <span class="row-main"><span class="row-title">Heads-up before tough times</span><span class="row-sub">Learns when cravings usually hit and nudges you 20 minutes before</span></span>
        <${le} on=${n.nudges!==!1} label="Heads-up before tough times" onChange=${m=>l({nudges:m})} />
      </div>`}
  <//>`}export{li as a,yt as b,kt as c,Ti as d,Fi as e,Je as f,qi as g,gn as h,Bi as i,ol as j,Qi as k,ws as l,qr as m};
