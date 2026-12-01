/* novum-v103 */
import{a as pe,c as Ra,d as $e,e as Yt}from"./c-PVE5VIXY.js";import{a as Qe,b as ba,c as fa,d as ga,e as ya,f as wa,g as Wt,i as ka,j as ce,l as Ue,m as Aa,n as Da,r as Ea,t as Ma}from"./c-UG27Z2WS.js";import{b as ma,d as va}from"./c-B3KGIIPY.js";import{f as Ba}from"./c-5ASMKJYF.js";import{d as Pa}from"./c-WJZS435F.js";import{a as Xe,e as Fa,g as Ta,h as Na,i as mt,m as qa,n as xa,o as Ze,p as Mt,q as Ia,u as Oa,v as La}from"./c-YDH3VYNO.js";import{d as de,i as ue}from"./c-EYLZWMQK.js";import{a as G,b as tt,c as At,d as dt,e as He,f as _e,g as ie,h as re,i as da,j as Ke,k as le,l as Dt,m as X,n as ze,p as ua,q as pa,s as $a,t as Et,u as ha}from"./c-DVYATTLG.js";import{a as ca,b as Ct,c as ht}from"./c-UVROAWS6.js";import{c as Sa,d as Ve,e as Je,f as Ca}from"./c-MDLSBVY3.js";import{A as Zs,B as ta,C as ea,F as Re,H as sa,X as We,aa,ba as na,c as J,ca as oa,d as _s,f as Be,fa as Ye,j as Ks,k as zs,q as Qs,r as Us,s as ne,t as Vs,u as Pe,v as Js,z as Xs}from"./c-2W4QR3YS.js";import{$ as Is,A as Fs,Aa as je,Ba as D,Ca as K,Da as v,F as Te,Fa as $t,G as ut,Ga as ia,H as W,Ha as x,I as Ts,Ia as Pt,J as Lt,K as Bt,Ka as M,L as ot,La as Rt,Ma as _,N as Ns,Na as st,O as z,Oa as E,P as Y,Pa as O,Q as lt,Qa as R,R as qs,Ra as Ge,S as I,Sa as ra,T as ct,Ta as la,Ua as N,V as Ne,Va as oe,W as P,X as ee,Xa as it,_ as xs,aa as Q,b as w,ba as L,c as j,ca as Os,d as ws,da as qe,e as ft,ea as Ls,f as e,fa as Bs,ga as V,h as Zt,ha as xe,i as Ot,ia as Ps,j as gt,ja as Rs,k as ks,ka as Ws,l as Ss,m as et,ma as Ys,n as yt,o as Cs,oa as kt,p as As,pa as Ie,q as Ds,qa as se,r as Es,ra as Oe,s as Ms,sa as ae,ta as St,ua as js,v as wt,va as Gs,w as Me,wa as pt,x as te,xa as Hs,y as Fe,za as Le}from"./c-4BVFBXAY.js";var as=t=>`novum.sync:${t}`,ss=new Set,jt={state:"idle",at:0,error:""},Ft=null,ve=null,ts=!1,he=!1,me=null,ns=()=>{try{return JSON.parse(localStorage.getItem(as(Ft)))||{version:0,dirty:!1}}catch{return{version:0,dirty:!1}}},os=t=>{try{localStorage.setItem(as(Ft),JSON.stringify(t))}catch{}},es=t=>{jt={...jt,...t},ss.forEach(a=>a(jt))},Ya=()=>jt,ja=t=>(ss.add(t),()=>ss.delete(t));async function Wa(t){let a=await Be("PUT","/data",{data:I(),baseVersion:t.version});os({version:a.version,dirty:!1})}async function Z(){if(!(!Ft||!J())){if(ts){he=!0;return}ts=!0,es({state:"syncing"});try{let t=ns(),a=await Be("GET","/data");if(a.version>t.version){let o=I();!t.dirty||(a.data?.savedAt||0)>=(o.savedAt||0)?(ee(a.data,{remote:!0}),t={version:a.version,dirty:!1},os(t)):(t={version:a.version,dirty:!0},await Wa(t))}else(t.dirty||a.version===0)&&await Wa({...t,version:a.version});es({state:"synced",at:Date.now(),error:""})}catch(t){t.status===409?he=!0:es({state:t.offline?"offline":"error",error:t.message})}finally{ts=!1,he&&(he=!1,setTimeout(Z,300))}}}var Ga=()=>{document.visibilityState==="visible"&&Z()};function Yo(t){return be(),Ft=t,me=ct((a,o)=>{if(o.remote)return;let s=ns();s.dirty||os({...s,dirty:!0}),clearTimeout(ve),ve=setTimeout(Z,2e3)}),window.addEventListener("online",Z),document.addEventListener("visibilitychange",Ga),Z()}function be(){me&&me(),me=null,clearTimeout(ve),window.removeEventListener("online",Z),document.removeEventListener("visibilitychange",Ga),Ft=null,jt={state:"idle",at:0,error:""}}async function Ha(){clearTimeout(ve),Ft&&ns().dirty&&await Z()}function is(t){try{localStorage.removeItem(as(t)),localStorage.removeItem(`novum.activity.${t}`)}catch{}}var gn=it(()=>import("./c-GM6N5S7Z.js"),"openRecap");function fe(){x(t=>e`<${M} title="Progress" right=${e`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body"><${yn} /></div>`,{tall:!0})}function yn(){let[t,a]=w(I());return j(()=>ct(a),[]),e`<${wn} s=${t} />`}function wn({s:t}){let[a,o]=w(30),s=Date.now(),n=t.goals.filter(f=>f.period==="2027"),i=yt.map(f=>{let T=n.filter(nt=>nt.category===f.id);return T.length?{...f,pct:T.reduce((nt,rt)=>nt+pt(rt,t).pct,0)/T.length,n:T.length}:null}).filter(Boolean),r=n.length?n.reduce((f,T)=>f+pt(T,t).pct,0)/n.length:0,d=At.getTime(),h=s>=d?Math.min(365,Math.floor((s-d)/G)+1):0,u=Math.ceil((d-s)/G),b=t.goals.map(f=>pt(f,t)).filter(f=>f.pct>=1).length,l=t.goals.filter(f=>f.type==="habit").reduce((f,T)=>Math.max(f,St(T).value),0),p=t.quits.reduce((f,T)=>f+V(T,L(T,s)),0),c=Array.from({length:a},(f,T)=>W(ot(new Date,T-a+1))),C=c.map(f=>t.checkins[f]?.mood??null),k=t.quits.map(f=>({name:f.label,color:f.color,values:c.map(T=>t.checkins[T]?.[f.id]??null)})),m=(()=>{let f=Object.keys(t.checkins).sort().filter(De=>t.quits.some(Xt=>t.checkins[De][Xt.id]!=null));if(f.length<6)return null;let T=De=>{let Xt=De.flatMap(Ee=>t.quits.map(It=>t.checkins[Ee][It.id]).filter(It=>It!=null));return Xt.reduce((Ee,It)=>Ee+It,0)/Xt.length},nt=Math.min(7,Math.floor(f.length/2)),rt=T(f.slice(0,nt)),xt=T(f.slice(-nt));if(rt===0)return null;let Jt=Math.round((xt-rt)/rt*100);return Jt<0?`Cravings are down ${-Jt}% compared with your first check-ins.`:Jt>0?`Cravings are up ${Jt}% on your first check-ins. Tough patches are normal. Keep going.`:"Cravings are holding steady."})(),y={};t.cravings.forEach(f=>(f.triggers||[]).forEach(T=>{y[T]=(y[T]||0)+1}));let g=Object.entries(y).sort((f,T)=>T[1]-f[1]).slice(0,6),S=Array(24).fill(0);t.cravings.forEach(f=>{S[new Date(f.t).getHours()]++});let A=S.indexOf(Math.max(...S)),q=`${tt(A)}:00–${tt((A+1)%24)}:00`,H=new Set([...Object.keys(t.checkins),...t.goals.flatMap(f=>f.ticks||[])]),U=Array.from({length:12},(f,T)=>{let nt=new Date(2027,T+1,0).getDate(),rt=0;for(let xt=1;xt<=nt;xt++)H.has(`2027-${tt(T+1)}-${tt(xt)}`)&&rt++;return{m:T,pct:rt/nt,future:new Date(2027,T,1)>s}});return e`<div class="prog-sheet">
    <${Pa} s=${t} />
    ${t.quits.length>0&&e`<button class="card rc-card tap" onClick=${gn}>
      <span class="rc-card-ic">📅</span>
      <span class="row-main"><span class="row-title">Your week</span><span class="row-sub">Your last 7 days at a glance</span></span>
      <span class="row-chev">${v.chevron()}</span>
    </button>`}
    ${n.length>0&&e`<section class="group">
      <h2 class="group-h">2027 at a glance</h2>
      <div class="card glance">
        <div class="glance-top">
          <${ia} size=${150} stroke=${14} gap=${3} rings=${i.slice(0,5).map(f=>({pct:f.pct,color:f.color}))}>
            <div class="gl-c"><b>${Math.round(r*100)}%</b><span>overall</span></div>
          <//>
          <div class="gl-legend">${i.map(f=>e`<div class="gl-li"><i style="background:${f.color}"></i><span>${f.label}</span><b>${Math.round(f.pct*100)}%</b></div>`)}</div>
        </div>
        <div class="year-bar">
          <div class="yb-t"><span>${h?`Day ${h} of 365`:`2027 starts in ${u} day${u===1?"":"s"}`}</span><span>${Math.round(h/365*100)}% of the year</span></div>
          <div class="yb"><i style="width:${h/365*100}%"></i></div>
        </div>
        <div class="months">${U.map(f=>e`<div class="mo ${f.future?"future":""}" title=${`${Math.round(f.pct*100)}% of days active`}>
          <div class="mo-bar"><i style="height:${Math.max(f.future?0:4,f.pct*100)}%"></i></div><span>${"JFMAMJJASOND"[f.m]}</span></div>`)}</div>
        <p class="tiny muted">Bars show the share of days each month with a check-in or a ticked habit.</p>
      </div>
    </section>`}

    <${Sn} items=${[...t.quits.map(f=>({k:f.id,e:f.emoji,c:f.color,l:`${f.label} free`,v:Math.floor(L(f,s)/G),u:"days"})),...t.quits.length?[{k:"saved",i:"piggy-bank",c:"#FFC21A",l:"Saved",v:Y(p,0)}]:[],{k:"workouts",i:"dumbbell",c:"#30D158",l:"Workouts",v:(t.fitness?.workouts||[]).length},{k:"checkins",i:"pen-line",c:"#5AC8FA",l:"Check-ins",v:Object.keys(t.checkins).length},{k:"goals",i:"target",c:"#FF375F",l:"Goals done",v:`${b}/${t.goals.length}`},{k:"streak",i:"flame",c:"#FF9F0A",l:"Habit streak",v:l,u:l===1?"day":"days"},...t.quits.length?[{k:"beaten",i:"shield-check",c:"#3B9BFF",l:"Cravings beaten",v:t.cravings.filter(f=>f.beaten).length},{k:"sos",i:"alarm-clock",c:"#BF5AF2",l:"Time in SOS",v:Math.round(t.cravings.reduce((f,T)=>f+(T.secs||0),0)/60),u:"min"}]:[]]} />

    <${Ba} s=${t} />

    <div class="pad-x mt16"><${_} options=${[{value:14,label:"2 weeks"},{value:30,label:"30 days"},{value:90,label:"90 days"}]} value=${a} onChange=${o} /></div>

    <section class="group">
      <h2 class="group-h">Mood</h2>
      <div class="card chart-card">
        <${Ge} keys=${c} series=${[{name:"Mood",color:"#5AC8FA",values:C}]} yMin=${1} yMax=${5} yTicks=${[1,3,5]}
          yFmt=${f=>wt[Math.round(f)-1]?.e??f} height=${170} />
      </div>
    </section>

    ${k.length>0&&e`<section class="group">
      <h2 class="group-h">Cravings</h2>
      <div class="card chart-card">
        ${k.length>1&&e`<${ra} series=${k} />`}
        <${Ge} keys=${c} series=${k} yMin=${0} yMax=${10} yTicks=${[0,5,10]} unit="/10" height=${190} />
        ${m&&e`<p class="insight">${m}</p>`}
      </div>
    </section>`}

    <${Cn} s=${t} />
  </div>`}var _a=!1,Ka=({x:t})=>e`<span class="row-ic tinted st-ic" style=${`--c:${t.c}`}>${t.i?Ct({icon:t.i})?.s():t.e}</span>`,za=({x:t})=>e`<b>${t.v}${t.u&&e`<em>${t.u}</em>`}</b>`,kn=({x:t,i:a})=>e`<div class="st-item" style=${`--i:${a}`}><${Ka} x=${t} /><span class="st-t"><${za} x=${t} /><small>${t.l}</small></span></div>`;function Sn({items:t}){let[a,o]=w(_a),s=t.slice(0,3),n=t.slice(3);return e`<section class="group">
    <div class="card st-card ${a?"open":""}">
      <button class="st-head" aria-expanded=${a} onClick=${()=>{n.length&&(D(),_a=!a,o(!a))}}>
        <span class="st-row"><span class="st-h">Your numbers</span>
          ${n.length>0&&e`<span class="st-more">${a?"Show less":`${n.length} more`}<span class="st-chev">${v.chevron()}</span></span>`}</span>
        <span class="st-top">${s.map(r=>e`<span key=${r.k} class="st-big"><${Ka} x=${r} /><${za} x=${r} /><small>${r.l}</small></span>`)}</span>
      </button>
      ${n.length>0&&e`<div class="st-fold" aria-hidden=${!a}><div class="st-fold-in">
        <div class="st-grid">${n.map((r,d)=>e`<${kn} key=${r.k} x=${r} i=${d} />`)}</div>
      </div></div>`}
    </div>
  </section>`}var rs=["12–4am","4–8am","8am–12","12–4pm","4–8pm","8pm–12"],ls=["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];function Cn({s:t}){let a=[...t.cravings.map(p=>new Date(p.t)),...t.quits.flatMap(p=>(p.resets||[]).map(c=>Lt(c.to)))],o=Array.from({length:7},()=>Array(6).fill(0));a.forEach(p=>{o[(p.getDay()+6)%7][Math.floor(p.getHours()/4)]++});let s=Math.max(1,...o.flat()),n=null;o.forEach((p,c)=>p.forEach((C,k)=>{C&&(!n||C>n.n)&&(n={n:C,w:c,b:k})}));let i={};t.cravings.forEach(p=>(p.triggers||[]).forEach(c=>{i[c]=(i[c]||0)+1})),t.quits.forEach(p=>(p.resets||[]).forEach(c=>(c.triggers||[]).forEach(C=>{i[C]=(i[C]||0)+1})));let r=Object.entries(i).sort((p,c)=>c[1]-p[1]).slice(0,6),d={};a.forEach(p=>{let c=W(p);d[c]=(d[c]||0)+1});let h=ua.map((p,c)=>{let C=Object.entries(t.checkins).filter(([,y])=>y.sleep===c+1),k=C.flatMap(([,y])=>t.quits.map(g=>y[g.id]).filter(g=>typeof g=="number")),m=C.reduce((y,[g])=>y+(d[g]||0),0);return{l:p,i:c,days:C.length,perDay:C.length?m/C.length:0,score:k.length?k.reduce((y,g)=>y+g,0)/k.length:null}}).filter(p=>p.days>0),u=h.length>=2,$=Math.max(0,...h.map(p=>p.perDay)),b=h.reduce((p,c)=>c.perDay>(p?.perDay??0)?c:p,null),l=u?$===0?"No cravings logged on these days yet. Use Craving SOS when one hits and this fills in.":`You had the most cravings after ${["a bad","a poor","an OK","a good","a great"][b.i]} night. ${b.i<=1?"Sleep really does help.":"Keep an eye on it."}`:null;return a.length<3&&!r.length&&!u?null:e`
    ${a.length>=3&&e`<section class="group">
      <h2 class="group-h">When cravings hit</h2>
      <div class="card pad heatmap">
        <div class="heat-grid">
          <span></span>${rs.map(p=>e`<span class="heat-h" key=${p}>${p}</span>`)}
          ${o.map((p,c)=>e`<span class="heat-w" key=${"w"+c}>${ls[c]}</span>${p.map((C,k)=>e`<i key=${c+"-"+k} title=${`${ls[c]} ${rs[k]}: ${C}`}
            style=${`--a:${C?.18+C/s*.82:0}`} class=${C?"on":""}>${C||""}</i>`)}`)}
        </div>
        <p class="tiny muted">${n?`Your toughest time is ${ls[n.w]} ${rs[n.b]}. Plan something for then.`:""} From ${a.length} craving${a.length===1?"":"s"} and slips you logged.</p>
      </div>
    </section>`}

    ${r.length>0&&e`<section class="group">
      <h2 class="group-h">What sets cravings off</h2>
      <div class="card pad bars">
        ${r.map(([p,c])=>e`<div class="bar-row" key=${p}>
          <span class="bar-l">${p}</span>
          <span class="bar-t"><i style="width:${c/r[0][1]*100}%"></i></span>
          <b>${c}</b>
        </div>`)}
        <p class="tiny muted">From Craving SOS and any slips you logged.</p>
      </div>
    </section>`}

    ${u&&e`<section class="group">
      <h2 class="group-h">Sleep and cravings</h2>
      <div class="card sl-card">
        ${h.map(p=>e`<div class="sl-row" key=${p.l} style=${`--c:${pa[p.i]}`}>
          <span class="sl-ic">${Ct({icon:"moon"})?.s()}</span>
          <span class="sl-main">
            <span class="sl-top"><span class="sl-l">${p.l} night</span><span class="sl-v"><b>${+p.perDay.toFixed(1)}</b> craving${p.perDay===1?"":"s"} a day</span></span>
            <span class="sl-bar"><i style=${`width:${$?Math.max(3,p.perDay/$*100):3}%`}></i></span>
            <small>${p.days} day${p.days===1?"":"s"} logged${p.score!=null?` · check-in craving ${+p.score.toFixed(1)}/10`:""}</small>
          </span>
        </div>`)}
        <p class="tiny muted sl-note">${l}</p>
      </div>
    </section>`}`}var ps=()=>{let t=J()?.user?.id;return t?`novum.activity.${t}`:""};function Dn(){try{let t=JSON.parse(localStorage.getItem(ps())||"null");return t&&Array.isArray(t.items)?t:null}catch{return null}}function Ja(t){try{ps()&&localStorage.setItem(ps(),JSON.stringify({items:t.items,unread:t.unread,at:Date.now()}))}catch{}}var Xa=()=>{let t=Dn();return t?{items:t.items,unread:t.unread,loaded:!0,cachedAt:t.at}:{items:[],unread:0,loaded:!1}},B=Xa(),Ht=new Set,Kt=0,Gt=null,ge=new Set,Nt=()=>ge.forEach(t=>t(B));function at(){return Gt||(B={...B,refreshing:!0},Nt(),Gt=(async()=>{try{let t=await aa(),a=t.items.filter(o=>!Ht.has(o.id));B={...t,items:a,unread:a.filter(o=>!o.read).length,loaded:!0,error:""},Kt=Date.now(),Ja(B)}catch(t){B={...B,loaded:!0,error:t.offline?"You’re offline.":"Couldn’t load your activity right now."}}return B={...B,refreshing:!1},Gt=null,Nt(),B})(),Gt)}function ni(){B={items:[],unread:0,loaded:!1},Kt=0,Tt=null,Nt()}function oi(){B=Xa(),Kt=0,Tt=null,Nt()}var Za=45e3,we=null,tn=()=>{document.visibilityState==="visible"&&Date.now()-Kt>5e3&&at()};function En(){we||(we=setInterval(()=>{document.visibilityState==="visible"&&at()},Za),document.addEventListener("visibilitychange",tn))}function Mn(){clearInterval(we),we=null,document.removeEventListener("visibilitychange",tn)}function zt(){let[t,a]=w(B);return j(()=>(ge.add(a),En(),Date.now()-Kt>Za&&at(),()=>{ge.delete(a),ge.size||Mn()}),[]),t}var Tt=null,$s=!1;function ii(){let t=zt(),[a,o]=w(null);if(j(()=>{if(!t.loaded||t.error)return;if(Tt===null){Tt=new Set(t.items.map(r=>r.id));return}let i=t.items.filter(r=>!Tt.has(r.id)&&!r.read);t.items.forEach(r=>Tt.add(r.id)),i.length&&!$s&&(D(12),o({x:i[0],more:i.length-1,at:Date.now()}))},[t.items]),j(()=>{if(!a)return;let i=setTimeout(()=>o(null),6e3);return()=>clearTimeout(i)},[a]),!a)return null;let{x:s,more:n}=a;return e`<button class="act-pop" key=${a.at} role="status" onClick=${()=>{D(),o(null),ln()}}>
    <${mt} a=${s.who.avatar} name=${s.who.firstName} size=${38} />
    <span class="act-pop-t">${rn(s)}${n>0&&e` <span class="muted">and ${n} more</span>`}</span>
    <span class="act-pop-x" aria-label="Dismiss" onClick=${i=>{i.stopPropagation(),o(null)}}>${v.plus()}</span>
  </button>`}function en(){let t=zt();return e`<button class="icon-btn bell" aria-label=${`Activity${t.unread?`, ${t.unread} new`:""}`} onClick=${ln}>
    <svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9a6 6 0 1 1 12 0c0 5 2 6.5 2 6.5H4S6 14 6 9"/><path d="M10 19a2 2 0 0 0 4 0"/></svg>
    ${t.unread>0&&e`<i class="bell-dot">${t.unread>9?"9+":t.unread}</i>`}
  </button>`}var cs=(t,a)=>{let o=Math.floor((a-t)/6e4);if(o<1)return"Just now";if(o<60)return`${o}m ago`;let s=Math.floor(o/60);if(s<24)return`${s}h ago`;let n=Math.floor(s/24);return n<7?`${n}d ago`:new Date(t).toLocaleDateString("en-GB",{day:"numeric",month:"short"})},Fn={kind:"water",e:"💧",l:"Watered your garden"},sn=t=>t.data?.kind==="water"?Fn:Fe.find(a=>a.kind===t.data?.kind)||Fe[0],an={cheer:{ic:"heart",c:"#FF375F",f:"cheers"},buddy_request:{ic:"users",c:"#3B9BFF",f:"requests"},buddy_accepted:{ic:"users",c:"#30D158",f:"requests"},follow:{ic:"userPlus",c:"#BF5AF2",f:"requests"},follow_request:{ic:"userPlus",c:"#BF5AF2",f:"requests"},follow_accepted:{ic:"check",c:"#30D158",f:"requests"},sos:{ic:"lifebuoy",c:"#64D2FF",f:"buddies"},milestone:{ic:"medal",c:"#FFB340",f:"buddies"}},nn=t=>t.kind==="milestone"&&t.data?.emoji==="💷";function on(t){return t.kind==="cheer"&&t.data?.kind==="water"?{ic:"droplet",c:"#5AC8FA"}:nn(t)?{ic:"pound",c:"#30D158"}:an[t.kind]||{ic:"bell",c:"#3B9BFF"}}var Tn=({x:t})=>{let a=on(t);return e`<i class="act-kind" style=${`--c:${a.c}`} aria-hidden="true">${v[a.ic]()}</i>`};function rn(t){let a=e`<b>${t.who.firstName}</b>`;switch(t.kind){case"cheer":{if(t.data?.kind==="water")return e`${a} watered your garden 💧`;let o=sn(t);return e`${a} sent you ${o.e} <i>${o.l.toLowerCase()}</i>`}case"buddy_request":return e`${a} wants to be buddies`;case"buddy_accepted":return e`You and ${a} are now buddies`;case"follow":return e`${a} started following you`;case"follow_request":return e`${a} wants to follow you`;case"follow_accepted":return e`${a} accepted your follow request`;case"sos":return e`${a} was having a craving and asked for support`;case"milestone":return e`${a} hit <b class="act-hl">${t.data.label}</b> ${t.data.quit}`;default:return e`${a}`}}function Nn(t){let a=[...new Map(t.map(o=>[o.who.username,o.who.firstName])).values()];return a.length===1?e`<b>${a[0]}</b>`:a.length===2?e`<b>${a[0]}</b> and <b>${a[1]}</b>`:e`<b>${a[0]}</b>, <b>${a[1]}</b> and ${a.length-2} other${a.length===3?"":"s"}`}function qn(t,a){let o=new Date(a);o.setHours(0,0,0,0);let s=o.getTime();return t>=s?"Today":t>=s-864e5?"Yesterday":t>=s-6*864e5?"This week":"Earlier"}var xn={cheer:1,follow:1};function In(t,a){let o=[];for(let s of t){let n=qn(s.at,a);(!o.length||o[o.length-1].b!==n)&&o.push({b:n,rows:[]}),o[o.length-1].rows.push(s)}for(let s of o){let n=[],i={};for(let r of s.rows)xn[r.kind]&&s.rows.filter(d=>d.kind===r.kind).length>=2?(i[r.kind]||(i[r.kind]={group:!0,kind:r.kind,id:`g:${s.b}:${r.kind}`,items:[],at:r.at},n.push(i[r.kind])),i[r.kind].items.push(r)):n.push(r);s.rows=n}return o}var On=t=>t.filter(a=>!a.read).length;function _t(t){B={...B,items:t,unread:On(t)},Ja(B),Nt()}var Qa=4500;function ye(t,a){let o=B.items.filter(r=>t.includes(r.id));if(!o.length)return;t.forEach(r=>Ht.add(r)),_t(B.items.filter(r=>!t.includes(r.id)));let s=!1,n=!B.items.length&&t.length>1,i=Math.max(...o.map(r=>r.at));N(a,{ms:Qa,action:{label:"Undo",onClick:()=>{s=!0,t.forEach(r=>Ht.delete(r)),_t([...B.items,...o].sort((r,d)=>d.at-r.at))}}}),setTimeout(async()=>{if(!s){try{await(n?Ye(null,i):Promise.all(t.map(r=>Ye(r))))}catch(r){t.forEach(d=>Ht.delete(d)),_t([...B.items,...o].sort((d,h)=>h.at-d.at)),N(r.offline?"You’re offline, so nothing was cleared.":"Couldn’t clear that. Try again.");return}t.forEach(r=>Ht.delete(r))}},Qa+200)}function Ln(){X({title:"Clear all notifications?",text:"This empties Activity on all your devices. Buddy and follow requests still wait for you in Buddies and Profile.",confirm:"Clear all",onConfirm:()=>{D(15),ye(B.items.map(t=>t.id),"All cleared")}})}async function ds(t){let a=B.items.filter(s=>t.includes(s.id));if(!a.length)return;let o=a.every(s=>s.read);D(10),_t(B.items.map(s=>t.includes(s.id)?{...s,read:!o}:s));try{await Promise.all(t.map(s=>oa(s,o)))}catch(s){_t(B.items.map(n=>t.includes(n.id)?{...n,read:o}:n)),N(s.offline?"You’re offline. Try again when you’re back.":"Couldn’t update that. Try again.")}}var Ua=88;function us({onClear:t,onToggle:a,unread:o,children:s}){let[n,i]=w(0),[r,d]=w(!1),[h,u]=w(!1),$=ft(null),b=ft(0),l=y=>{b.current=y,i(y)},p=()=>{D(12),u(!0),setTimeout(t,260)},c=()=>{l(0),a()},C=y=>{let g=y.touches[0];$.current={x:g.clientX,y:g.clientY,base:b.current,dir:null}},k=y=>{let g=$.current;if(!g)return;let S=y.touches[0],A=S.clientX-g.x,q=S.clientY-g.y;g.dir||(Math.abs(A)>8&&Math.abs(A)>Math.abs(q)?(g.dir="h",d(!0)):Math.abs(q)>8&&(g.dir="v")),g.dir==="h"&&l(Math.max(-220,Math.min(140,g.base+A)))},m=()=>{let y=$.current;$.current=null,d(!1),!(!y||y.dir!=="h")&&(b.current>70?c():b.current<-160?p():l(b.current<-Ua/2?-Ua:0))};return e`<div class="act-swipe ${h?"gone":""} ${n<0||r?"open":""} ${n>0?"right":""}">
    <span class="act-mark ${n>70?"go":""}" aria-hidden="true">${o?"✓ Read":"● Unread"}</span>
    <button class="act-clear" tabindex=${n<0?0:-1} aria-hidden=${n<0?"false":"true"} onClick=${p}>Clear</button>
    <div class="act-slide ${r?"drag":""}" style=${`transform:translateX(${h?-420:n}px)`}
      onTouchStart=${C} onTouchMove=${k} onTouchEnd=${m} onTouchCancel=${m}
      onClickCapture=${y=>{b.current&&(y.stopPropagation(),y.preventDefault(),l(0))}}>
      ${s}
    </div>
  </div>`}var Va=[{value:"all",label:"All"},{value:"cheers",label:"Cheers"},{value:"requests",label:"Requests"},{value:"buddies",label:"Buddies"}];function ln(){x(t=>e`<${Bn} close=${t} />`,{tall:!0})}function Bn({close:t}){let a=zt(),o=K(6e4),[s,n]=w({}),[i,r]=w("all"),[d,h]=w({});j(()=>($s=!0,()=>{$s=!1}),[]),j(()=>{at().then(m=>{m.unread&&na().then(()=>{B={...B,unread:0},Nt()}).catch(()=>{})})},[]);let u=async(m,y,g)=>{D(10);try{await y(),n(S=>({...S,[m.id]:g})),N(g),Mt()}catch(S){N(S.message),S.queued&&n(A=>({...A,[m.id]:"Will send when you’re back online"}))}},$=a.items.filter(m=>i==="all"||an[m.kind]?.f===i),b=In($,o),l=m=>s[m.id]?e`<div class="act-done">✓ ${s[m.id]}</div>`:m.kind==="sos"&&m.who.buddy?e`<${Xe} who=${m.who} small class="act-cheers"
        onSent=${(y,g)=>n(S=>({...S,[m.id]:g?"Will send when you’re back online":`Sent ${y.e} ${y.l.toLowerCase()}`}))} />`:m.kind==="cheer"&&m.who.buddy?e`<button class="act-chip" onClick=${()=>u(m,()=>sa(m.who.username,"heart"),`Sent 💙 back to ${m.who.firstName}`)}>💙 Send one back</button>`:(m.kind==="buddy_request"||m.kind==="follow_request")&&m.state&&m.state!=="pending"?m.state==="accepted"?e`<div class="act-done">✓ Accepted</div>`:null:m.kind==="buddy_request"?e`<div class="act-btns">
      <button class="btn btn-primary sm" onClick=${()=>u(m,()=>Re(m.who.username,!0),`You and ${m.who.firstName} are buddies`)}>Accept</button>
      <button class="btn btn-plain sm" onClick=${()=>u(m,()=>Re(m.who.username,!1),"Declined")}>Decline</button></div>`:m.kind==="follow_request"?e`<div class="act-btns">
      <button class="btn btn-primary sm" onClick=${()=>u(m,()=>We(m.who.username,!0),`${m.who.firstName} can now see your profile`)}>Accept</button>
      <button class="btn btn-plain sm" onClick=${()=>u(m,()=>We(m.who.username,!1),"Declined")}>Decline</button></div>`:null,p=m=>e`<div class="act-item ${m.read?"":"new"}">
    <button class="act-av" aria-label=${`Open ${m.who.firstName}’s profile`} onClick=${()=>Ze(m.who.username)}>
      <${mt} a=${m.who.avatar} name=${m.who.firstName} size=${44} />
      <${Tn} x=${m} />
    </button>
    <div class="act-main">
      <div class="act-t">${rn(m)}</div>
      ${l(m)}
    </div>
    <span class="act-side"><span class="act-when">${cs(m.at,o)}</span>${!m.read&&e`<i class="act-dot" aria-label="New"></i>`}</span>
  </div>`,c=m=>{let y=nn(m);return e`<div class="act-ms-card ${y?"money":""} ${m.read?"":"new"}">
      <span class="ms-confetti" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i></span>
      <div class="ms-top">
        <button class="act-av" aria-label=${`Open ${m.who.firstName}’s profile`} onClick=${()=>Ze(m.who.username)}><${mt} a=${m.who.avatar} name=${m.who.firstName} size=${36} /></button>
        <span class="ms-who"><b>${m.who.firstName}</b> hit a milestone</span>
        <span class="act-side act-side-in"><span class="act-when">${cs(m.at,o)}</span>${!m.read&&e`<i class="act-dot" aria-label="New"></i>`}</span>
      </div>
      <div class="ms-ic" style=${`--c:${on(m).c}`} aria-hidden="true">${y?v.pound():v.medal()}</div>
      <div class="ms-big">${m.data.label}</div>
      <div class="ms-sub">${m.data.quit}</div>
      ${s[m.id]?e`<div class="act-done">✓ ${s[m.id]}</div>`:m.who.buddy&&e`<${Xe} who=${m.who} small class="ms-cheers"
          onSent=${(g,S)=>n(A=>({...A,[m.id]:S?"Will send when you’re back online":`Sent ${g.e} ${g.l.toLowerCase()}`}))} />`}
    </div>`},C=m=>{let y=d[m.id],g=m.items.some(A=>!A.read),S=[...new Set(m.items.map(A=>m.kind==="cheer"?sn(A).e:"👤"))].slice(0,3).join("");return e`<div class="act-group-row">
      <button class="act-item act-stack ${g?"new":""} ${y?"open":""}" aria-expanded=${!!y} onClick=${()=>{D(),h(A=>({...A,[m.id]:!A[m.id]}))}}>
        <span class="stack-avs" aria-hidden="true">${[...new Map(m.items.map(A=>[A.who.username,A])).values()].slice(0,3).map((A,q)=>e`<span class="stack-av" key=${A.id} style=${`z-index:${3-q}`}><${mt} a=${A.who.avatar} name=${A.who.firstName} size=${34} /></span>`)}</span>
        <span class="act-main">
          <span class="act-t">${Nn(m.items)} ${m.kind==="cheer"?e`sent you ${m.items.length} cheers ${S}`:e`started following you`}</span>
          <span class="act-more">${y?"Hide":`Show all ${m.items.length}`}${v.chevron()}</span>
        </span>
        <span class="act-side"><span class="act-when">${cs(m.items[0].at,o)}</span>${g&&e`<i class="act-dot" aria-label="New"></i>`}</span>
      </button>
      ${y&&e`<div class="stack-list">${m.items.map(A=>e`<${us} key=${A.id} unread=${!A.read} onClear=${()=>ye([A.id],"Cleared")} onToggle=${()=>ds([A.id])}>${p(A)}<//>`)}</div>`}
    </div>`},k=m=>m.rows.reduce((y,g)=>y+(g.group?g.items.filter(S=>!S.read).length:g.read?0:1),0);return e`
    <${M} title="Activity"
      left=${a.items.length>0?e`<button class="link act-clear-all" onClick=${Ln}>Clear all</button>`:null}
      right=${e`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body act-sheet">
      ${a.items.length>0&&e`<div class="act-filter"><${_} small options=${Va} value=${i} onChange=${r} /></div>`}
      ${a.error&&a.items.length>0&&e`<div class="act-stale" role="status">
        <span class="act-stale-t">${v.wifiOff()} ${a.error==="You’re offline."?"You’re offline.":"Couldn’t refresh."} Showing your last update.</span>
        <button class="link sm" disabled=${a.refreshing} onClick=${()=>{D(),at()}}>${a.refreshing?"Trying…":"Try again"}</button>
      </div>`}
      ${a.loaded?a.error&&a.items.length===0?e`<div class="card act-empty"><div class="act-empty-ic" style="--c:#FF9F0A">${v.wifiOff()}</div><b>${a.error}</b><p class="muted">Your cheers and requests are safe. They’ll show up once Novum can reach the server.</p><button class="btn btn-tinted sm mt12" disabled=${a.refreshing} onClick=${()=>{D(),at()}}>${a.refreshing?"Trying…":"Try again"}</button></div>`:a.items.length===0?e`<div class="card act-empty"><div class="act-empty-ic" style="--c:#3B9BFF">${v.bell()}</div><b>You’re all caught up</b><p class="muted">Cheers, requests and your buddies’ milestones will show up here.</p></div>`:$.length===0?e`<div class="card act-empty sm"><b>Nothing here</b><p class="muted">No ${Va.find(m=>m.value===i).label.toLowerCase()} in the last 60 days.</p></div>`:b.map(m=>e`<section class="act-group" key=${m.b}>
          <h3 class="act-gh"><span>${m.b}</span>${k(m)>0&&e`<small>${k(m)} new</small>`}</h3>
          <div class="act-card">
            ${m.rows.map(y=>y.group?e`<${us} key=${y.id} unread=${y.items.some(g=>!g.read)} onClear=${()=>ye(y.items.map(g=>g.id),`Cleared ${y.items.length}`)} onToggle=${()=>ds(y.items.map(g=>g.id))}>${C(y)}<//>`:e`<${us} key=${y.id} unread=${!y.read} onClear=${()=>ye([y.id],"Cleared")} onToggle=${()=>ds([y.id])}>${y.kind==="milestone"?c(y):p(y)}<//>`)}
          </div>
        </section>`):e`<${oe} rows=${5} avatar />`}
      ${a.items.length>0&&e`<p class="muted center tiny act-foot">Swipe left to clear, right to mark as read or unread. Kept for 60 days.</p>`}
    </div>`}var qt=[{tab:"home",e:"🏠",t:"Home",d:"Your streaks, money saved and what your body is doing right now. Craving? The big “Tap here” button gives you five minutes of guided breathing. The 🔔 at the top shows cheers from buddies."},{tab:"checkin",e:"✍️",t:"Check-in",d:"Twenty seconds a day: mood, cravings and sleep. The red dot means you haven’t checked in yet today. It’s how Novum spots your patterns."},{tab:"bot",e:"💬",t:"Nova",d:"Your AI coach, in the middle of the bar. Ask about cravings, workouts, sleep or habits: it knows your progress. You can change its look and name."},{tab:"fitness",e:"🏋️",t:"Fitness",d:"Log workouts set by set, follow a starter plan, and keep your goals and habits here too."},{tab:"profile",e:"🤝",t:"Profile",d:"Your Progress is here: charts, Rewind and craving patterns. Add buddies by username, choose what they see, set up notifications and change your avatar. Quitting is easier together."}],hs=new Set,ms=!1;function cn(){ms=!0,hs.forEach(t=>t(!0))}function di({s:t,go:a}){let[o,s]=w(!t.tourDone||ms),[n,i]=w(0),[r,d]=w(null);if(j(()=>{let l=p=>{i(0),s(p)};return hs.add(l),()=>hs.delete(l)},[]),j(()=>{o&&a(qt[n].tab,{quiet:!0})},[o,n]),ws(()=>{if(!o){document.documentElement.classList.remove("touring");return}document.documentElement.classList.add("touring");let l=()=>{let p=document.querySelector(`.tabbar .tab[data-tab="${qt[n].tab}"]`);if(p){let c=p.getBoundingClientRect();d(c.left+c.width/2)}};return l(),window.addEventListener("resize",l),()=>{window.removeEventListener("resize",l),document.documentElement.classList.remove("touring")}},[o,n]),!o)return null;let h=qt[n],u=n===qt.length-1,$=()=>{D(15),ms=!1,s(!1),a("home",{quiet:!0}),I().tourDone||P(l=>{l.tourDone=!0})},b=()=>{D(),u?$():i(n+1)};return e`<div class="tour" role="dialog" aria-modal="true" aria-label="Novum tour">
    <div class="tour-dim" onClick=${b}></div>
    <div class="tour-card" key=${n}>
      <div class="tour-top"><span class="tour-e">${h.e}</span><span class="tour-step">${n+1} of ${qt.length}</span>
        ${!u&&e`<button class="link sm tour-skip" onClick=${$}>Skip</button>`}</div>
      <h3 class="tour-t">${h.t}</h3>
      <p class="tour-d">${h.d}</p>
      <div class="tour-foot">
        <div class="tour-dots">${qt.map((l,p)=>e`<i class=${p===n?"on":""}></i>`)}</div>
        <div class="tour-btns">
          ${n>0&&e`<button class="btn btn-plain sm" onClick=${()=>{D(),i(n-1)}}>Back</button>`}
          <button class="btn btn-primary sm" onClick=${b}>${u?"Let’s go":"Next"}</button>
        </div>
      </div>
    </div>
    ${r!=null&&e`<i class="tour-arrow" key=${"a"+n} style=${`left:${r}px`}></i>`}
  </div>`}function gi({s:t}){let[a,o]=w("active"),n=t.goals.map(i=>({g:i,p:pt(i,t)})).filter(({p:i})=>a==="done"?i.pct>=1:a==="active"?i.pct<1:!0);return e`
    <button class="card ny-mini tap" onClick=${ke}>
      <span class="ny-mini-y">2027</span>
      <span class="row-main"><span class="row-title">New Year ideas</span><span class="row-sub">Ready-made goals, added in a tap</span></span>
      <span class="row-chev">${v.chevron()}</span>
    </button>

    ${t.goals.length===0?e`<${la} emoji="🎯" title="No goals yet"
        text="Set goals for 2027 or any date. Habits you tick daily, targets you work towards, and one-off milestones."
        action=${e`<div class="empty-actions"><button class="btn btn-primary" onClick=${ke}>Browse ideas</button>
          <button class="btn btn-tinted" onClick=${()=>bs()}>Create your own</button></div>`} />`:e`
      <div class="pad-x mb12"><${_} options=${[{value:"active",label:"Active"},{value:"done",label:"Complete"},{value:"all",label:"All"}]} value=${a} onChange=${o} /></div>
      ${n.length===0&&e`<p class="muted center pad">${a==="done"?"Nothing complete yet. You’ll get there.":"Everything’s complete. Time for a new goal?"}</p>`}
      ${yt.map(i=>{let r=n.filter(({g:d})=>d.category===i.id);return r.length?e`<${E} key=${i.id} header=${i.label}>
          ${r.map(({g:d,p:h})=>e`<${Pn} key=${d.id} g=${d} p=${h} />`)}
        <//>`:null})}`}`}function Pn({g:t,p:a}){let o=(t.ticks||[]).includes(W());return e`<div class="row tap goal-row" role="button" tabindex="0" onClick=${()=>dn(t.id)}>
    <${$t} pct=${a.pct} size=${46} stroke=${5} color=${t.color}><span class="ring-emoji ring-gi" style=${`color:${t.color}`}><${ht} g=${t} /></span><//>
    <span class="row-main">
      <span class="row-title">${t.name}</span>
      <span class="row-sub">${Le(t)?`Counts from ${z(ae(t).start,{day:"numeric",month:"short"})}`:a.label} · ${Ke(t)}</span>
    </span>
    ${t.type==="habit"?e`<button class="tick ${o?"on":""}" style="--c:${t.color}" aria-pressed=${o} aria-label="Done today"
          onClick=${s=>{s.stopPropagation(),Dt(t.id)}}>${v.check()}</button>`:e`<span class="row-detail">${Math.round(a.pct*100)}%</span><span class="row-chev">${v.chevron()}</span>`}
  </div>`}function dn(t){x(a=>e`<${Rn} id=${t} close=${a} />`,{tall:!0})}function Rn({id:t,close:a}){let o=I(),s=o.goals.find(l=>l.id===t),[n,i]=w("");if(!s)return e`<${M} title="Goal" right=${e`<button class="link b" onClick=${a}>Done</button>`} />`;let r=pt(s,o),d=Cs(s.category),h=W(),u=()=>X({title:"Delete goal",text:`Delete “${s.name}”? Its history will be removed too.`,confirm:"Delete goal",onConfirm:()=>{a(),P(l=>{l.goals=l.goals.filter(p=>p.id!==t)}),N("Goal deleted")}}),$=()=>{let l=parseFloat(n);Number.isNaN(l)||(D(12),P(p=>{let c=p.goals.find(C=>C.id===t);c.entries=[...c.entries||[],{id:lt(),date:h,value:l}]}),i(""))},b=null;if(s.type==="habit"){let l=(s.ticks||[]).includes(h),p=St(s),c=Gs(s),C=c.filter(g=>g.done).length,k=Ns(new Date),m=Array.from({length:12},(g,S)=>ot(k,-7*(11-S))),y=new Set(s.ticks||[]);b=e`
      <button class="btn block big ${l?"btn-done":"btn-primary"}" style="--c:${s.color}" onClick=${()=>Dt(t)}>
        ${l?e`${v.check()} Done today`:"Mark done today"}</button>
      <div class="stats3">
        <div><b>${p.value}</b><span>${p.unit} streak</span></div>
        ${s.perWeek>=7?e`<div><b>${js(s)}</b><span>best streak</span></div>`:e`<div><b>${C}/${s.perWeek}</b><span>this week</span></div>`}
        <div><b>${(s.ticks||[]).length}</b><span>total</span></div>
      </div>
      <div class="card pad">
        <div class="mini-h">This week</div>
        <div class="weekdots">${c.map((g,S)=>e`<button class="wd ${g.done?"on":""} ${g.key===h?"today":""}" style="--c:${s.color}"
          disabled=${g.key>h} onClick=${()=>Dt(t,g.key)}><span>${"MTWTFSS"[S]}</span><i>${g.done?v.check():""}</i></button>`)}</div>
        <div class="mini-h mt16">Last 12 weeks</div>
        <div class="heat" style="--c:${s.color}">
          ${m.map(g=>e`<div class="heat-col">${Array.from({length:7},(S,A)=>{let q=W(ot(g,A));return e`<i class="${y.has(q)?"on":""} ${q>h?"future":""}" title=${z(q)}></i>`})}</div>`)}
        </div>
      </div>`}else if(s.type==="numeric"&&s.auto==="money")b=e`<div class="card pad info">💷 This goal fills itself from your quit counters. Every hour you stay quit adds to it, counting from ${z(ae(s).start)}.</div>`;else if(s.type==="numeric"&&s.auto==="weight")b=e`<div class="card pad info">⚖️ Uses the latest weight from your Profile.</div>
      <button class="btn btn-tinted block" onClick=${vs}>Log weight</button>`;else if(s.type==="numeric"){let l=[...s.entries||[]].reverse();b=e`
      <div class="card entry-add">
        <input type="number" inputmode="decimal" step="any" placeholder=${s.mode==="level"?`New value${s.unit?" ("+s.unit+")":""}`:s.unit==="£"?"Amount you saved (£)":`Add amount${s.unit?" ("+s.unit+")":""}`}
          value=${n} onInput=${p=>i(p.target.value)} onKeyDown=${p=>p.key==="Enter"&&$()} />
        <button class="btn btn-primary sm" disabled=${n===""} onClick=${$}>${s.mode==="level"?"Log":"Add"}</button>
      </div>
      ${l.length>0&&e`<${E} header="History">
        ${l.slice(0,30).map(p=>e`<div class="row" key=${p.id}>
          <span class="row-main"><span class="row-title">${s.mode==="level"?"":"+"}${p.value}${s.unit?" "+s.unit:""}</span><span class="row-sub">${z(p.date)}</span></span>
          <button class="icon-btn muted" aria-label="Delete entry" onClick=${()=>P(c=>{let C=c.goals.find(k=>k.id===t);C.entries=C.entries.filter(k=>k.id!==p.id)})}>${v.trash()}</button>
        </div>`)}
      <//>`}`}else if(s.type==="quit"){let l=o.quits.find(p=>p.id===s.quitId)||o.quits[0];b=e`<div class="card pad info">${l.emoji} Linked to your ${l.label.toLowerCase()} counter. Every day you stay ${l.label} free ${s.period==="2027"?`from ${z(Hs(s,l))} to the end of 2027 `:""}fills this ring, including the days before you added this goal.</div>`}else b=e`<button class="btn block big ${s.done?"btn-done":"btn-primary"}" style="--c:${s.color}"
      onClick=${()=>{D(15),P(l=>{let p=l.goals.find(c=>c.id===t);p.done=!p.done,p.doneDate=p.done?h:null}),s.done||N("Milestone complete 🎉")}}>
      ${s.done?e`${v.check()} Completed`:"Mark as complete"}</button>`;return e`
    <${M} left=${e`<button class="link" onClick=${()=>bs(s)}>Edit</button>`}
      right=${e`<button class="link b" onClick=${a}>Done</button>`} />
    <div class="sheet-body">
      <div class="detail-hero">
        <${$t} pct=${r.pct} size=${168} stroke=${18} color=${s.color}>
          <div class="dh-in"><span class="dh-e dh-gi" style=${`color:${s.color}`}><${ht} g=${s} /></span><b>${Math.round(r.pct*100)}%</b></div>
        <//>
        <h2 class="dh-name">${s.name}</h2>
        <div class="dh-label">${r.label} <span class="muted">${r.sub}</span></div>
        ${Le(s)&&e`<div class="dh-note">Counts from ${z(ae(s).start)}. Ticks before then still build your streak.</div>`}
        <div class="chips"><span class="chip" style="--c:${d.color}">${d.label}</span><span class="chip">${le(s)}</span><span class="chip">${Ke(s)}</span></div>
      </div>
      ${b}
      <button class="btn btn-plain danger block mt16" onClick=${u}>Delete goal</button>
    </div>`}function bs(t){x(a=>e`<${Wn} goal=${t} close=${a} />`,{tall:!0})}function Wn({goal:t={},close:a}){let o=!!t.id,[s,n]=w(()=>({name:"",icon:"target",emoji:"🎯",color:"#3B9BFF",category:"habits",type:"habit",perWeek:7,remindAt:"",period:"2027",end:"2027-12-31",mode:"sum",auto:"",unit:"",target:"",startValue:"",quitId:I().quits[0]?.id||"",...t})),i=l=>n(p=>({...p,...l})),r=I(),d=s.auto==="weight"?"weight":s.mode==="level"?"level":s.unit==="£"?"money":"sum",h=l=>i(l==="money"?{auto:"",unit:"£",mode:"sum"}:l==="weight"?{auto:"weight",unit:"kg",mode:"level",startValue:s.startValue===""?+(kt(r.profile)||0).toFixed(1):s.startValue}:{auto:"",mode:l,unit:s.auto||s.unit==="£"?"":s.unit}),u=s.type!=="numeric"||s.target!==""&&!Number.isNaN(parseFloat(s.target)),$=s.name.trim()&&u&&(s.period==="2027"||s.end),b=()=>{if(!$)return;D(15);let l={...s,name:s.name.trim(),target:s.target===""?"":parseFloat(s.target),startValue:s.startValue===""?"":parseFloat(s.startValue)};P(p=>{if(o){let c=p.goals.findIndex(C=>C.id===t.id);c>=0&&(p.goals[c]={...p.goals[c],...l})}else p.goals.push({ticks:[],entries:[],...l,id:lt(),start:W(),createdAt:new Date().toISOString()})}),a(),N(o?"Goal updated":"Goal added")};return e`
    <${M} title=${o?"Edit goal":"New goal"}
      left=${e`<button class="link" onClick=${a}>Cancel</button>`}
      right=${e`<button class="link b" disabled=${!$} onClick=${b}>${o?"Save":"Add"}</button>`} />
    <div class="sheet-body">
      <div class="editor-hero">
        <div class="eh-icon" style="background:${s.color}"><${ht} g=${s} /></div>
        <input class="eh-name" placeholder="Goal name" value=${s.name} onInput=${l=>i({name:l.target.value})} maxlength="60" />
      </div>

      <${E} header="Icon">
        <div class="icon-grid" style=${`--c:${s.color}`}>${ca.map(l=>e`<button key=${l.k} class="gi-btn ${Ct(s)?.k===l.k?"on":""}" aria-label=${l.l} aria-pressed=${Ct(s)?.k===l.k} onClick=${()=>{D(),i({icon:l.k,emoji:l.e})}}>${l.s()}</button>`)}</div>
      <//>
      <${E} header="Colour">
        <div class="swatches">${As.map(l=>e`<button class="sw ${s.color===l?"on":""}" style="--c:${l}" aria-label=${l} onClick=${()=>{D(),i({color:l})}}></button>`)}</div>
      <//>
      <${E} header="Category">
        <div class="chip-row">${yt.map(l=>e`<button class="chip big ${s.category===l.id?"on":""}" style="--c:${l.color}" onClick=${()=>{D(),i({category:l.id})}}>${l.label}</button>`)}</div>
      <//>

      <${E} header="Type" footer=${{habit:"Tick it off on the days you do it. Builds a streak.",numeric:"Work towards a number, like km run, money saved or a weight.",milestone:"A one-off achievement you mark as done.",quit:"Fills automatically every day you stay quit."}[s.type]}>
        <div class="pad"><${_} options=${[{value:"habit",label:"Habit"},{value:"numeric",label:"Target"},{value:"milestone",label:"Milestone"},...I().quits.length?[{value:"quit",label:"Stay quit"}]:[]]}
          value=${s.type} onChange=${l=>i({type:l})} /></div>
        ${s.type==="habit"&&e`<div class="row stepper-row">
          <span class="row-main"><span class="row-title">How often</span><span class="row-sub stepper-v">${s.perWeek>=7?"Every day":`${s.perWeek}× a week`}</span></span>
          <div class="stepper" role="group" aria-label="How often">
            <button type="button" disabled=${s.perWeek<=1} onClick=${()=>{D(),i({perWeek:Math.max(1,s.perWeek-1)})}} aria-label="Less often"><svg viewBox="0 0 24 24"><path d="M6 12h12"/></svg></button>
            <i></i>
            <button type="button" disabled=${s.perWeek>=7} onClick=${()=>{D(),i({perWeek:Math.min(7,s.perWeek+1)})}} aria-label="More often"><svg viewBox="0 0 24 24"><path d="M12 6v12M6 12h12"/></svg></button>
          </div>
        </div>`}
        ${s.type==="habit"&&e`<div class="row">
          <span class="row-main"><span class="row-title">Reminder</span>
            <span class="row-sub">${s.remindAt?s.perWeek>=7?"Every day, unless it’s ticked":"Only on days you still need it":"A nudge at a time you choose"}</span></span>
          ${s.remindAt&&e`<input type="time" class="time-in" value=${s.remindAt} onChange=${l=>l.target.value&&i({remindAt:l.target.value})} />`}
          <${st} on=${!!s.remindAt} label="Reminder" onChange=${l=>i({remindAt:l?"18:00":""})} />
        </div>`}
        ${s.type==="numeric"&&e`
          <div class="pad"><${_} small options=${[{value:"sum",label:"Add up"},{value:"level",label:"Reach"},{value:"money",label:"£ Saved"},{value:"weight",label:"Weight"}]}
            value=${d} onChange=${h} /></div>
          ${!s.auto&&d!=="money"&&e`<${R} label="Unit"><input placeholder="km, books, hours…" value=${s.unit} onInput=${l=>i({unit:l.target.value})} /><//>`}
          ${(d==="level"||d==="weight")&&e`<${R} label="Starting at"><input type="number" inputmode="decimal" step="any" placeholder="0" value=${s.startValue} onInput=${l=>i({startValue:l.target.value})} /><//>`}
          <${R} label="Target"><input type="number" inputmode="decimal" step="any" placeholder=${d==="money"?"1000":"100"} value=${s.target} onInput=${l=>i({target:l.target.value})} /><//>
`}
        ${s.type==="quit"&&e`<div class="pad"><${_} options=${r.quits.map(l=>({value:l.id,label:`${l.emoji} ${l.label}`}))} value=${s.quitId} onChange=${l=>i({quitId:l})} /></div>`}
      <//>

      <${E} header="Deadline">
        <div class="pad"><${_} options=${[{value:"2027",label:"Until end of 2027"},{value:"date",label:"Pick a date"}]} value=${s.period} onChange=${l=>i({period:l})} /></div>
        ${s.period==="date"&&e`<${R} label="Finish by"><input type="date" value=${s.end} min=${W()} onInput=${l=>i({end:l.target.value})} /><//>`}
      <//>
      <button class="btn btn-primary block big" disabled=${!$} onClick=${b}>${o?v.check():v.plus()} ${o?"Save changes":"Add goal"}</button>
    </div>`}function ke(){x(t=>e`<${Yn} close=${t} />`,{tall:!0})}function Yn({close:t}){let a=I(),o=Math.ceil((At-Date.now())/G),s=new Set(a.goals.map(d=>d.preset).filter(Boolean)),n=d=>{D(15),P(h=>h.goals.push({ticks:[],entries:[],...d.make(h),preset:d.key,id:lt(),start:W(),createdAt:new Date().toISOString()})),N("Added to your goals")},i=d=>{let h=I().goals.find($=>$.preset===d.key);if(!h)return;let u=()=>{D(10),P($=>{$.goals=$.goals.filter(b=>b.preset!==d.key)}),N("Removed from your goals")};(h.ticks||[]).length||(h.entries||[]).length||h.done?X({title:"Remove goal",text:`Remove “${h.name}”? Its progress so far will be deleted.`,confirm:"Remove",onConfirm:u}):u()},r=d=>d.type==="habit"?`${d.perWeek>=7?"Daily":d.perWeek+"× a week"} habit`:d.type==="numeric"?d.unit==="£"?`Log what you save · target £${Number(d.target).toLocaleString("en-GB")}`:d.auto==="weight"?`Target ${d.target} kg · edit to suit you`:`Target · ${d.target} ${d.unit}`:d.type==="quit"?"Linked to your quit counter":"One-off milestone";return e`
    <${M} right=${e`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body">
      <div class="ny-hero">
        <div class="ny-year xl">2027</div>
        <div class="ny-t">A new standard.</div>
        <p class="muted">${o>0?`${o} days until 1 January. `:""}Tap <b>+</b> to add a goal as it is (tap the tick to remove it), or tap a goal to change it first.</p>
      </div>
      ${yt.map(d=>{let h=[...Ds(a),...Es].filter(u=>u.make(a).category===d.id);return h.length?e`<${E} key=${d.id} header=${d.label}>
          ${h.map(u=>{let $=u.make(a),b=s.has(u.key),l=a.goals.find(p=>p.preset===u.key);return e`<div class="row tap" key=${u.key} role="button" onClick=${()=>l?dn(l.id):bs({...$,preset:u.key})}>
              <span class="row-ic tinted" style=${`--c:${$.color}`}><${ht} g=${$} /></span>
              <span class="row-main"><span class="row-title">${$.name}</span><span class="row-sub">${r($)}</span></span>
              <button class="add-pill ${b?"on":""}" aria-pressed=${b} aria-label=${b?`Remove ${$.name}`:`Add ${$.name}`}
                onClick=${p=>{p.stopPropagation(),b?i(u):n(u)}}>${b?v.check():v.plus()}</button>
            </div>`})}
        <//>`:null})}
    </div>`}var Se=t=>{let a=t.trim();return a&&a[0].toUpperCase()+a.slice(1)},fs=["✨","🍄","❄️","💊","💉","🌿","🍃","💨","🚬","🍺","🍷","🥃","🎰","🎲","📱","🎮","💻","☕","🥤","⚡","🍫","🍬","🍔","🛒","💳","🔞","🧠","🔥","🚫","🌱"],jn=["#3B9BFF","#5AC8FA","#30D158","#A2D96A","#FFD60A","#FF9F0A","#FF453A","#FF375F","#BF5AF2","#AC8E68"];function un({emoji:t,color:a,onEmoji:o,onColor:s}){let n=fs.includes(t)?fs:[t,...fs];return e`<div class="ql">
    <div class="ql-grid" role="radiogroup" aria-label="Icon">
      ${n.map(i=>e`<button key=${i} role="radio" aria-checked=${i===t} class="ql-e ${i===t?"on":""}" style="--c:${a}" onClick=${()=>{D(6),o(i)}}>${i}</button>`)}
    </div>
    <div class="ql-cols" role="radiogroup" aria-label="Colour">
      ${jn.map(i=>e`<button key=${i} role="radio" aria-checked=${i===a} aria-label=${i} class="ql-c ${i===a?"on":""}" style="--c:${i}" onClick=${()=>{D(6),s(i)}}></button>`)}
    </div>
  </div>`}function Qt(){x(t=>e`<${Gn} close=${t} />`,{tall:!0})}function Gn({close:t}){let a=I(),o=new Set(a.quits.map(A=>A.kind)),s=gt.filter(A=>A.custom||!o.has(A.kind)),[n,i]=w(null),[r,d]=w(""),[h,u]=w(Bt(new Date)),[$,b]=w(""),[l,p]=w("month"),[c,C]=w("✨"),[k,m]=w("#5AC8FA"),y=n?ks(n):null,g=n&&h&&(n!=="other"||r.trim()),S=()=>{D(15),P(A=>A.quits.push({id:n==="other"&&o.has("other")?`other-${lt()}`:n,kind:n,label:n==="other"?Se(r).slice(0,24):y.label,emoji:n==="other"?c:y.emoji,color:n==="other"?k:y.color,start:h,monthly:qe(parseFloat($)||0,l),costPer:l,best:0,resets:[]})),t(),N(`${n==="other"?Se(r):y.label} added`)};return e`
    <${M} title="Add something to quit" left=${e`<button class="link" onClick=${t}>Cancel</button>`} right=${e`<button class="link b" disabled=${!g} onClick=${S}>Add</button>`} />
    <div class="sheet-body">
      <div class="pick-grid">
        ${s.map(A=>e`<button class="pick ${n===A.kind?"on":""}" style="--c:${A.color}" onClick=${()=>{D(),i(A.kind)}}>
          <span class="pick-e">${A.emoji}</span><span class="pick-l">${A.label}</span><span class="pick-tick">${v.check()}</span></button>`)}
      </div>
      ${n&&e`
        <${E} header="Details" footer="Quitting soon? Pick a future date and Novum will count down to it.">
          ${n==="other"&&e`<${R} label="What is it?"><input placeholder="e.g. Mushrooms, cocaine, social media" autocapitalize="sentences" maxlength="24" value=${r} onInput=${A=>d(A.target.value)} /><//>`}
          <${R} label="Quit at"><input type="datetime-local" value=${h} onInput=${A=>u(A.target.value)} /><//>
          <${ze} value=${$} per=${l} onValue=${b} onPer=${p} />
        <//>
        ${n==="other"&&e`<${E} header="Icon and colour" footer="You can change these later in Edit details.">
          <${un} emoji=${c} color=${k} onEmoji=${C} onColor=${m} />
        <//>`}
        <button class="btn btn-primary block big" disabled=${!g} onClick=${S}>Add</button>`}
    </div>`}function Ut(t){x(a=>e`<${_n} id=${t} close=${a} />`,{tall:!0})}function Hn(t){x(a=>e`<${Kn} id=${t} close=${a} />`,{tall:!0})}function _n({id:t,close:a}){let[o,s]=w(I());j(()=>ct(s),[]);let n=K(3e4),i=o.quits.find(c=>c.id===t);if(!i)return e`<${M} title="Removed" right=${e`<button class="link b" onClick=${a}>Done</button>`} />`;let r=L(i,n),d=r/G,h=Q(i).getTime()>n,u=ie(d),$=Math.max(i.best||0,r),b=V(i,r),l=Math.floor(r%G/36e5),p=(c,C,k)=>e`<button class="qv-act" onClick=${k}><span style=${`--c:${i.color}`}>${c}</span><small>${C}</small></button>`;return e`
    <${M} title=${`${i.emoji} ${i.label}`} right=${e`<button class="link b" onClick=${a}>Done</button>`} />
    <div class="sheet-body">
      <div class="qv-hero" style=${`--c:${i.color}`}>
        <${$t} pct=${h?0:u.pct} size=${188} stroke=${14} color=${i.color}>
          <div class="qv-in">
            ${h?e`<b>${dt(-d)}</b><span>until you start</span>`:e`<b>${Math.floor(d)}</b><span>${Math.floor(d)===1?"day":"days"} free</span><small>+ ${l} hr${l===1?"":"s"}</small>`}
          </div>
        <//>
        ${!h&&u.next&&e`<p class="qv-next">${dt(u.next.days-d)} to <b>${u.next.label}</b></p>`}
      </div>
      <div class="qv-stats">
        <div><b>${Math.floor($/G)}</b><span>best run</span></div>
        <div><b>${Y(b,0)}</b><span>saved</span></div>
        <div><b>${(i.resets||[]).length}</b><span>restart${(i.resets||[]).length===1?"":"s"}</span></div>
      </div>
      ${(i.resets||[]).length>0&&i.monthly>0&&e`<p class="muted center tiny">Saved overall, slips included: <b>${Y(Ws(i),0)}</b></p>`}
      <div class="qv-acts">
        ${!h&&p(v.share(),"Share",()=>ue(de([i],d,b)))}
        ${et(i)&&p(v.pulse(),"Timeline",()=>Vt(t))}
        ${!h&&p(v.undo(),"I slipped",()=>{a(),setTimeout(()=>gs(t),350)})}
      </div>
      <button class="card qv-edit tap" onClick=${()=>Hn(t)}>
        <span class="row-main"><span class="row-title">Edit details</span>
          <span class="row-sub">Quit ${z(Q(i),{day:"numeric",month:"short"})} · ${Bs(i)} · ${ut(i)} min a day</span></span>
        <span class="row-chev">${v.chevron()}</span>
      </button>
    </div>`}function Kn({id:t,close:a}){let s=I().quits.find(H=>H.id===t),[n,i]=w(s?.start||""),[r,d]=w(Ls(s)),[h,u]=w(s?.costPer||"month"),[$,b]=w(String(s?ut(s):20)),[l,p]=w(s?.emoji||"✨"),[c,C]=w(s?.color||"#5AC8FA"),[k,m]=w(s?.label||"");if(!s)return e`<${M} title="Removed" right=${e`<button class="link b" onClick=${a}>Done</button>`} />`;let y=Bt(ot(new Date,60)),g=s.kind==="other",S=n&&!Number.isNaN(Lt(n).getTime())&&n<=y&&!(parseFloat(r)<0)&&(!g||k.trim()),A=()=>{S&&(D(12),P(H=>{let U=H.quits.find(T=>T.id===t);U.start=n,U.emoji=l,U.color=c,g&&(U.label=Se(k).slice(0,24)),U.monthly=qe(parseFloat(r)||0,h),U.costPer=h;let f=parseFloat($);Number.isFinite(f)&&f>=0&&(U.minutes=Math.min(1440,f))}),a())},q=()=>X({title:`Remove ${s.label}`,danger:!0,text:`This removes the ${s.label.toLowerCase()} counter, its milestones and its money tracking. Check-ins and goals stay.`,confirm:"Remove",onConfirm:()=>{Pt(),P(H=>{H.quits=H.quits.filter(U=>U.id!==t)}),N(`${s.label} removed`)}});return e`
    <${M} title="Edit details" left=${e`<button class="link" onClick=${a}>Cancel</button>`} right=${e`<button class="link b" disabled=${!S} onClick=${A}>Save</button>`} />
    <div class="sheet-body">
      <div class="ql-hero"><span class="ql-big" style="--c:${c}">${l}</span><b>${g&&Se(k)||s.label}</b></div>
      ${g&&e`<${E} header="Name"><${R} label="What is it?"><input autocapitalize="sentences" maxlength="24" value=${k} onInput=${H=>m(H.target.value)} /><//><//>`}
      <${E} header="Icon and colour">
        <${un} emoji=${l} color=${c} onEmoji=${p} onColor=${C} />
      <//>
      <${E} header="Quit date and time" footer="Quitting soon? You can pick a date up to 60 days ahead.">
        <${R} label="Quit at"><input type="datetime-local" value=${n} max=${y} onInput=${H=>i(H.target.value)} /><//>
      <//>
      <${E} header="What it cost you" footer="Whichever is easier to work out. If it varied, use a middle figure.">
        <${ze} value=${r} per=${h} onValue=${d} onPer=${u} />
      <//>
      <${E} header="Time it took" footer=${`Minutes a day, roughly: buying, using, recovering.${Te[s.kind]?` Usually ${Te[s.kind]} minutes for ${s.kind==="weed"?"cannabis":"nicotine"}.`:""} Used for “time reclaimed” on Home.`}>
        <${R} label="Per day (min)"><input type="number" inputmode="numeric" min="0" max="1440" value=${$} onInput=${H=>b(H.target.value)} /><//>
      <//>
      <button class="btn btn-plain danger block mt16" onClick=${q}>Remove ${s.label} from Novum</button>
    </div>`}function Vt(t){x(a=>e`<${zn} initial=${t} close=${a} />`,{tall:!0})}function zn({initial:t,close:a}){let s=I().quits.filter($=>et($)),[n,i]=w(t),r=s.find($=>$.id===n)||s[0];if(!r)return e`<${M} title="Recovery timeline" right=${e`<button class="link b" onClick=${a}>Done</button>`} />`;let d=L(r)/36e5,h=et(r)||[],u=$=>$===0?"Before you start":$<1?`${Math.round($*60)} minutes`:$<48?`${$} hours`:$<336?`${Math.round($/24)} days`:$<1440?`${Math.round($/168)} weeks`:$<8760?`${Math.round($/730)} months`:"1 year";return e`
    <${M} title="Recovery timeline" right=${e`<button class="link b" onClick=${a}>Done</button>`} />
    <div class="sheet-body">
      ${s.length>1&&e`<div class="pad-b"><${_} small=${s.length>3} options=${s.map($=>({value:$.id,label:`${$.emoji} ${$.label}`}))} value=${r.id} onChange=${i} /></div>`}
      <ol class="timeline" style="--c:${r.color}">
        ${h.map($=>{let b=d>=$.h;return e`<li class=${b?"done":""}>
            <span class="tl-dot">${b?v.check():""}</span>
            <div class="tl-when">${u($.h)} · ${$.area}${b?"":e` <em>in ${dt(($.h-d)/24)}</em>`}</div>
            <div class="tl-title">${$.title}</div>
            <div class="tl-text">${$.text}</div>
          </li>`})}
      </ol>
      <p class="disclaimer">${Ss}</p>
    </div>`}function gs(t){x(a=>e`<${Qn} id=${t} close=${a} />`,{tall:!0})}function Qn({id:t,close:a}){let o=I(),s=o.quits.filter(f=>Q(f)<=new Date),[n,i]=w(t&&s.some(f=>f.id===t)?t:s[0]?.id),[r,d]=w("now"),[h,u]=w(Bt(new Date)),[$,b]=w([]),[l,p]=w(""),[c,C]=w(null),k=o.quits.find(f=>f.id===n);if(!k)return e`<${M} title="Slipped up" right=${e`<button class="link b" onClick=${a}>Done</button>`} />
    <div class="sheet-body"><p class="muted center sheet-intro">There’s no running counter to reset yet.</p></div>`;if(c)return e`
    <${M} right=${e`<button class="link b" onClick=${a}>Done</button>`} />
    <div class="sheet-body slip-done">
      <div class="wiz-emoji">🌱</div>
      <h2 class="auth-title center">Fresh start</h2>
      <p class="wiz-sub center">Your ${k.label.toLowerCase()} counter starts again now. That’s all a slip is: a restart, not a reset of you.</p>
      <div class="stats3">
        <div><b>${Math.floor(c.best/G)}</b><span>best run (days)</span></div>
        <div><b>${Y(c.life,0)}</b><span>saved overall</span></div>
        <div><b>1 day</b><span>next milestone</span></div>
      </div>
      <button class="btn btn-primary block big" onClick=${()=>{a(),setTimeout($e,300)}}>Breathe for a minute</button>
      <button class="btn btn-plain block big" onClick=${a}>I’m okay</button>
    </div>`;let m=r==="now"?new Date:Lt(h),y=r==="now"||!Number.isNaN(m.getTime())&&m<=new Date&&m>=Q(k),g=Math.max(0,(y?m:new Date)-Q(k)),S=Math.max(k.best||0,g),A=Rs(k)-L(k),q=V(k,A+g),H=f=>{D(6),b($.includes(f)?$.filter(T=>T!==f):[...$,f])},U=()=>{y&&(Ps(k.id,{at:m,triggers:$,note:l.trim()}),D(15),C({best:S,life:q}))};return e`
    <${M} title="Slipped up" left=${e`<button class="link" onClick=${a}>Cancel</button>`} />
    <div class="sheet-body">
      <div class="slip-hero">
        <div class="wiz-emoji">🤍</div>
        <h2 class="auth-title center">A slip isn’t starting over</h2>
        <p class="wiz-sub center">Most people who quit for good had a few goes first. What matters is the next hour, not the last one.</p>
      </div>
      ${s.length>1&&e`<${E} header="Which one">
        <div class="pad"><${_} options=${s.map(f=>({value:f.id,label:`${f.emoji} ${f.label}`}))} value=${n} onChange=${i} /></div>
      <//>`}
      <${E} header="When" footer=${y?"":e`<span class="err">Pick a time after your quit date and not in the future.</span>`}>
        <div class="pad"><${_} options=${[{value:"now",label:"Just now"},{value:"earlier",label:"Earlier"}]} value=${r} onChange=${d} /></div>
        ${r==="earlier"&&e`<${R} label="At"><input type="datetime-local" value=${h} max=${Bt(new Date)} onInput=${f=>u(f.target.value)} /><//>`}
      <//>
      <${E} header="What set it off?" footer="Optional. Spotting patterns is how next time goes differently. They show up in Progress.">
        <div class="chip-row">${Ms.map(f=>e`<button class="chip big ${$.includes(f)?"on":""}" aria-pressed=${$.includes(f)} onClick=${()=>H(f)}>${f}</button>`)}</div>
      <//>
      <${E} header="Anything else?">
        <div class="note-wrap"><textarea class="note" rows="2" maxlength="280" placeholder="What happened, how you felt, what might help next time…" value=${l} onInput=${f=>p(f.target.value)}></textarea></div>
      <//>
      <div class="card pad slip-keep">
        <div><span>🏅</span><span>Your best run of <b>${Math.floor(S/G)} day${Math.floor(S/G)===1?"":"s"}</b> stays on record.</span></div>
        ${k.monthly>0&&e`<div><span>💷</span><span>You’ve still saved <b>${Y(q,0)}</b> overall. That doesn’t go anywhere.</span></div>`}
      </div>
      <button class="btn btn-primary block big" disabled=${!y} onClick=${U}>Restart my counter</button>
    </div>`}var bt=864e5;function pn({s:t}){let[a,o]=w(0),s=Fs(t.quits);if(!s.length)return null;let n=new Date,i=Math.floor(Date.UTC(n.getFullYear(),n.getMonth(),n.getDate())/bt),r=s[(i*7+a)%s.length];return e`<section class="group">
    <div class="card tip-card">
      <div class="tip-top"><span class="tip-k">${a?"Another tip":"Tip of the day"}</span>
        <button class="link sm tip-next" onClick=${()=>{D(),o(a+1)}} aria-label="Show another tip">Another ↻</button></div>
      <div class="tip-body" key=${r.t}><span class="row-ic tinted tip-ic" style="--c:#5AC8FA" aria-hidden="true">${v.sparkle()}</span><p class="tip-t">${r.t}</p></div>
    </div>
  </section>`}var Un=[{value:182,label:"6 months"},{value:365,label:"1 year"}];function Vn(t,a,o=Date.now()){let s=o+a*bt,n=t.quits.reduce(($,b)=>$+V(b,L(b,o)),0),i=t.quits.reduce(($,b)=>$+V(b,L(b,s)),0),r=[],d=[];for(let $ of t.quits){let b=L($,o),l=L($,s);for(let c of et($)||[])c.h*36e5>b&&c.h*36e5<=l&&r.push({q:$,x:c});let p=Ot.filter(c=>c.days*bt>b&&c.days*bt<=l).pop();p&&d.push({q:$,m:p,days:Math.floor(l/bt)})}let h=[...t.wishlist].sort(($,b)=>$.price-b.price).filter($=>$.price>n&&$.price<=i),u=Math.max(0,...t.quits.map($=>Math.floor(L($,s)/bt)));return{at:s,savedNow:n,savedThen:i,gain:i-n,unlocks:r,milestones:d,wishes:h,days:u}}function $n({s:t}){let a=K(6e4),[o,s]=w(182);if(!t.quits.length)return null;let n=Vn(t,o,a),i=new Date(n.at).toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric"}),r=n.unlocks.slice(-4);return e`<section class="group">
    <div class="group-h-row"><h2 class="group-h">Future you</h2>
      <${_} small options=${Un} value=${o} onChange=${s} /></div>
    <div class="card fy-card">
      <p class="fy-when">On <b>${i}</b>, if you keep going:</p>
      <div class="fy-stats">
        ${n.savedThen>0&&e`<div class="fy-stat fy-saved"><span class="fy-k"><span class="fy-kic" style="--c:#30D158">${v.pound()}</span>Saved</span><b>${Y(n.savedThen,0)}</b><small>+${Y(n.gain,0)} from today</small></div>`}
        <div class="fy-stat fy-free"><span class="fy-k"><span class="fy-kic" style="--c:#3B9BFF">${v.calendar()}</span>Free for</span><b>${n.days} days</b><small>${n.milestones.length?`${n.milestones[n.milestones.length-1].m.label} badge earned`:"and counting"}</small></div>
      </div>
      ${r.length>0&&e`<div class="fy-list">
        <div class="fy-lh">What your body will have done</div>
        ${r.map(({q:d,x:h})=>e`<div class="fy-row" key=${d.id+h.h}>
          <span class="fy-dot" style="--c:${d.color}"></span>
          <span class="fy-main"><b>${h.title}</b><span>${h.text}</span></span>
        </div>`)}
        ${n.unlocks.length>r.length&&e`<div class="fy-more">and ${n.unlocks.length-r.length} more changes before that</div>`}
      </div>`}
      ${n.wishes.length>0&&e`<div class="fy-wish"><span class="fy-kic" style="--c:#FFD60A">${v.gift()}</span><span>Enough for <b>${n.wishes[n.wishes.length-1].name}</b>${n.wishes.length>1?` and ${n.wishes.length-1} more on your list`:""}</span></div>`}
    </div>
    <p class="group-f">Based on what you used to spend. Health changes are typical timings, not medical advice.</p>
  </section>`}function hn(t,a=Date.now()){let o=t.quits.reduce((n,i)=>n+L(i,a)/bt*ut(i),0),s=t.quits.filter(n=>Q(n).getTime()<=a).reduce((n,i)=>n+ut(i),0);return{hours:o/60,perDay:s}}var mn=t=>t>=60?`${Math.floor(t/60)}h${t%60?` ${Math.round(t%60)}m`:""}`:`${Math.round(t)} min`;function vn(){D(),x(t=>e`<${Jn} close=${t} />`)}function Jn({close:t}){let a=I(),[o,s]=w(Object.fromEntries(a.quits.map(i=>[i.id,String(ut(i))]))),n=()=>{D(12),P(i=>{i.quits.forEach(r=>{let d=parseFloat(o[r.id]);Number.isFinite(d)&&d>=0&&(r.minutes=Math.min(1440,d))})}),t()};return e`
    <${M} title="Time it took" left=${e`<button class="link" onClick=${t}>Cancel</button>`} right=${e`<button class="link b" onClick=${n}>Save</button>`} />
    <div class="sheet-body">
      <p class="muted center sheet-intro">Roughly how many minutes a day did each one take? Buying, using, being away, recovering. A middle guess is fine.</p>
      <div class="card list">${a.quits.map(i=>e`<label class="field" key=${i.id}><span class="field-l">${i.emoji} ${i.label}</span>
        <span class="field-c"><input type="number" inputmode="numeric" min="0" max="1440" value=${o[i.id]} onInput=${r=>s({...o,[i.id]:r.target.value})} /> min</span></label>`)}</div>
      <p class="muted center tiny mt12">As a guide: nicotine usually takes 10–30 minutes a day, cannabis 10–45.</p>
    </div>`}var Xn=it(()=>import("./c-NZ4LTXZO.js"),"startWorkout"),Zn=it(()=>import("./c-NZ4LTXZO.js"),"openLogger");function ys(t){let a=Date.now(),o=Math.min(...t.map(s=>L(s,a)/G));ue(de(t,o,t.reduce((s,n)=>s+V(n,L(n,a)),0)))}function to(t){let a=Date.now(),o=n=>Math.floor(L(n,a)/G),s=Math.floor(Math.min(...t.map(n=>L(n,a)))/G);x(n=>e`<${M} title="Share a streak" right=${e`<button class="link b" onClick=${n}>Cancel</button>`} />
    <div class="sheet-body">
      <p class="muted center sheet-intro">Which streak would you like to share?</p>
      <div class="card list">
        ${t.map(i=>e`<button class="row tap" key=${i.id} onClick=${()=>{n(),setTimeout(()=>ys([i]),350)}}>
          <span class="row-ic tinted" style=${`--c:${i.color}`}><${Et} q=${i} /></span>
          <span class="row-main"><span class="row-title">${i.label}</span><span class="row-sub">${o(i)} day${o(i)===1?"":"s"} free</span></span>
          <span class="row-chev">${v.chevron()}</span></button>`)}
        <button class="row tap" onClick=${()=>{n(),setTimeout(()=>ys(t),350)}}>
          <span class="row-ic tinted" style="--c:#3B9BFF">${v.sparkle()}</span>
          <span class="row-main"><span class="row-title">All of them</span><span class="row-sub">${s} day${s===1?"":"s"} free of every one</span></span>
          <span class="row-chev">${v.chevron()}</span></button>
      </div>
    </div>`)}function bn({s:t,go:a}){let o=t.fitness||{},s=o.active,n=b=>Math.max(0,...(o.workouts||[]).filter(l=>l.rid===b.id).map(l=>l.start)),i=[...o.routines||[]].sort((b,l)=>n(b)-n(l))[0],r=(o.workouts||[]).some(b=>W(new Date(b.start))===W()),[d,h,u,$]=s?[s.name,"Workout in progress","Resume",Zn]:r?["Trained today",i?`Next up: ${i.name}`:"Nice work","Open",()=>a("fitness")]:i?[i.name,`Up next · ${i.ex.length} exercise${i.ex.length===1?"":"s"}`,"Start",()=>Xn(i)]:["Start training","Pick a starter plan or log a workout","Go",()=>a("fitness")];return e`<button class="card fx-home tap ${s?"live":""}" onClick=${$}>
    <span class="row-ic tinted fx-home-ic" style="--c:#30D158">${r&&!s?v.check():v.dumbbell()}</span>
    <span class="row-main"><span class="row-title">${d}</span><span class="row-sub">${h}</span></span>
    <span class="btn btn-tinted sm">${u}</span>
  </button>`}function Ji({s:t,go:a}){let o=K(6e4),s=W(),n=t.checkins[s],i=t.quits.reduce((S,A)=>S+(A.monthly||0),0),r=new Date(o).getHours(),d=r<5?"Up late":r<12?"Good morning":r<18?"Good afternoon":"Good evening",h=t.goals.filter(S=>S.type==="habit"),u=t.quits.length>0,$=u&&t.quits.every(S=>S.start===t.quits[0].start),[b,l]=w(null),p=t.quits.find(S=>S.id===b)||t.quits[0],c=p?L(p,o)/G:0,C=Math.ceil((At-o)/G),k=t.quits.filter(S=>et(S)),m=t.quits.filter(S=>L(S,o)>0),y=()=>{D(),m.length===1?ys(m):to(m)},g=()=>Promise.all([Promise.resolve(Z()).catch(()=>{}),Mt(),at()]);return e`<${Rt} title="Novum" eyebrow=${new Date(o).toLocaleDateString("en-GB",{weekday:"long",day:"numeric",month:"long"})}
      sub=${Zt} titleRight=${e`<${en} />`} onRefresh=${g}>
    <p class="greet"><button class="greet-av" aria-label="Your profile" onClick=${()=>a("profile")}><${mt} a=${t.social?.avatar} name=${re()} size=${36} /></button><span>${d}${re()?`, ${re()}`:""}.</span></p>
    <${Ma} />

    ${!u&&e`<section class="group first"><h2 class="group-h">Training</h2><${bn} s=${t} go=${a} /></section>`}

    <section class="group ${u?"first":""}">
      ${m.length?e`<div class="group-h-row"><h2 class="group-h">Your streaks</h2>
        <button class="link sm b share-link" onClick=${y}>${v.share()} Share</button></div>`:e`<h2 class="group-h">${u?"Your streaks":"Get started"}</h2>`}
      ${u?e`<div class="stack">
        ${t.quits.map(S=>e`<${no} key=${S.id} q=${S} />`)}
        ${t.quits.length<gt.length&&e`<${ao} />`}
      </div>`:e`<button class="card add-first tap" onClick=${Qt}>
        <span class="row-ic" style="background:#3B9BFF">${v.plus()}</span>
        <span class="row-main"><span class="row-title">Track something you’re quitting</span><span class="row-sub">Vaping, smoking, alcohol and more</span></span>
        <span class="row-chev">${v.chevron()}</span>
      </button>`}
    </section>

    <section class="group">
      <h2 class="group-h">Today</h2>
      <button class="card checkin-card tap" onClick=${()=>a("checkin")}>
        ${n&&n.mood?e`
          <span class="cc-face" style=${`--c:${te[n.mood-1]}`}><${$a} level=${n.mood} /></span>
          <span class="cc-main"><b>Checked in · feeling ${wt[n.mood-1].l.toLowerCase()}</b>
            <span>${t.quits.map(S=>`${S.label} craving ${n[S.id]??"–"}/10`).join(" · ")}</span></span>`:e`
          <span class="row-ic tinted cc-ic" style="--c:#3B9BFF">${v.checkin()}</span>
          <span class="cc-main"><b>How are you today?</b><span>Log mood, cravings and sleep. It takes 20 seconds.</span></span>`}
        <span class="row-chev">${v.chevron()}</span>
      </button>
      ${u&&e`<div class="mt8"><${bn} s=${t} go=${a} /></div>`}
      ${h.length>0&&e`<div class="card list mt8">
        ${h.map(S=>e`<${oo} key=${S.id} g=${S} />`)}
      </div>`}
    </section>

    ${k.length>0&&e`<section class="group">
      <h2 class="group-h">Right now in your body</h2>
      <div class="card list">
        ${k.map(S=>{let A=L(S,o)/36e5,q=da(S,A);return e`<button class="row tap body-row" onClick=${()=>Vt(S.id)}>
            <span class="row-ic tinted" style="--c:${S.color}" title=${q.current?q.current.area:"Getting started"}><${ha} area=${q.current?q.current.area:"Long term"} /></span>
            <span class="row-main">
              <span class="row-title">${q.current?q.current.title:"Just getting started"}</span>
              <span class="row-sub">${q.current?q.current.text:"Your first changes start within hours."}</span>
              ${q.next&&e`<span class="row-next">Next: ${q.next.title.toLowerCase()} in ${dt(q.next.h/24-A/24)}</span>`}
            </span>
            <span class="row-chev">${v.chevron()}</span>
          </button>`})}
      </div>
      <p class="group-f">General information, not medical advice.</p>
    </section>`}

    ${u&&e`<section class="group">
      <h2 class="group-h">When it gets hard</h2>
      <div class="card support">
        <button class="sup-sos" onClick=${$e}>
          <span class="row-ic tinted sos-line" style="--c:#FF9F0A">${v.lifebuoy()}</span>
          <span class="row-main"><span class="sos-t">Having a craving?</span><span class="sos-s">Breathe through it with SOS. It will pass.</span></span>
          <span class="row-chev">${v.chevron()}</span>
        </button>
        <button class="sup-slip" onClick=${()=>gs()}>
          <span class="row-ic tinted" style="--c:#30D158">${v.refresh()}</span><span class="row-main">Slipped up? <b>Reset without the guilt</b></span><span class="row-chev">${v.chevron()}</span>
        </button>
        <button class="sup-slip" onClick=${pe}>
          <span class="row-ic tinted" style="--c:#5E5CE6">${v.calendar()}</span><span class="row-main">Tough day coming? <b>Plan ahead</b></span><span class="row-chev">${v.chevron()}</span>
        </button>
        ${t.reasons.length>0?e`<button class="sup-why" onClick=${Yt}>
              <span class="why-k">Remember why</span>
              <span class="why-t">“${t.reasons[Math.floor(o/864e5)%t.reasons.length].text}”</span>
            </button>`:e`<button class="sup-why add" onClick=${Yt}>
              <span class="why-k">Remember why</span>
              <span class="why-add">+ Add your reasons for quitting</span>
            </button>`}
      </div>
    </section>`}

    ${u&&e`<${Ra} s=${t} />`}

    <${ma} s=${t} />

    ${u&&e`<${pn} s=${t} />`}

    <${Oa} />

    ${u&&e`<${eo} s=${t} monthly=${i} now=${o} />`}

    ${u&&e`<${$n} s=${t} />`}

    ${u&&e`<section class="group">
      <div class="group-h-row">
        <h2 class="group-h">Milestones</h2>
        ${!$&&e`<${_} small options=${t.quits.map(S=>({value:S.id,label:S.label}))} value=${p.id} onChange=${l} />`}
      </div>
      <div class="badges">
        ${Ot.map((S,A)=>{let q=c>=S.days,H=!q&&(A===0||c>=Ot[A-1].days);return e`<div class="badge ${q?"got":""} ${H?"next":""}">
            <div class="badge-medal">${q?v.check():S.short}</div>
            <div class="badge-l">${S.label}</div>
            <div class="badge-s">${q?"Earned":`in ${dt(S.days-c)}`}</div>
          </div>`})}
      </div>
      ${$&&t.quits.length>1&&e`<p class="group-f">Counting for all of them, since you stopped at the same time.</p>`}
    </section>`}

    ${C>0?e`
      <button class="card ny-card tap" onClick=${ke}>
        <div class="ny-year">2027</div>
        <div class="ny-t">${C} day${C===1?"":"s"} to go. Plan your year.</div>
        <div class="ny-s">Pick goals for health, fitness, money and study. Start with ideas made for you.</div>
        <span class="btn btn-primary sm">See ideas</span>
      </button>`:e`<button class="card ny-card tap" onClick=${fe}>
        <div class="ny-year">2027</div><div class="ny-t">See your year at a glance</div><span class="btn btn-primary sm">Open</span>
      </button>`}
  <//>`}function eo({s:t,monthly:a,now:o}){let s=hn(t,o);if(!(a>0)&&!s.perDay)return null;let n=s.hours>=10?Math.round(s.hours):s.hours.toFixed(1),i=t.quits.filter(d=>d.monthly>0),r=i.length>0&&i.every(d=>d.costPer==="week");return e`<section class="group">
    <h2 class="group-h">What you’ve won back</h2>
    <div class="card money-card wb-card">
      <div class="wb-cols">
        ${a>0&&e`<button class="wb-col tap" onClick=${Ce}>
          <span class="kicker">${v.pound()} Money</span>
          <${so} quits=${t.quits} />
          <span class="mc-sub">${r?`${Y(a/Os,0)} a week`:`${Y(a,0)} a month`} · ${Y(a*12,0)} a year</span>
        </button>`}
        ${s.perDay>0&&e`<button class="wb-col tap" onClick=${vn}>
          <span class="kicker">${v.clock()} Time</span>
          <div class="mc-big">${n}<small> hrs</small></div>
          <span class="mc-sub">About ${mn(s.perDay)} a day</span>
        </button>`}
      </div>
      ${a>0&&e`<button class="wb-wish tap" onClick=${Ce}><${io} s=${t} /></button>`}
    </div>
  </section>`}function so({quits:t}){let a=K(1e3);return e`<div class="mc-big">${Y(t.reduce((o,s)=>o+V(s,L(s,a)),0))}</div>`}function ao(){return e`<button class="card quit-card qc-add tap" onClick=${Qt} aria-label="Add something else to quit">
    <div class="qc-head"><span class="qc-add-ic">${v.plus()}</span><span class="qc-label">Quitting something else?</span></div>
    <div class="qc-body">
      <div class="qc-time" aria-hidden="true">
        <span><b>0</b><small>days</small></span><span><b>00</b><small>hrs</small></span><span><b>00</b><small>min</small></span>
      </div>
      <span class="qc-add-ring" aria-hidden="true">${v.plus()}</span>
    </div>
    <div class="qc-foot">Smoking, alcohol, gambling, energy drinks and more. Each gets its own counter.</div>
  </button>`}function no({q:t}){let a=K(1e3),o=Q(t).getTime();if(o>a){let{d:$,h:b,m:l}=xe(o-a);return e`<button class="card quit-card tap" onClick=${()=>Ut(t.id)} style="--qc:${t.color}">
      <div class="qc-head"><span class="qc-ic" style=${`--c:${t.color}`}><${Et} q=${t} /></span><span class="qc-label">${t.label}: quit day coming up</span></div>
      <div class="qc-body"><div class="qc-time">
        <span><b>${$}</b><small>${$===1?"day":"days"}</small></span><span><b>${tt(b)}</b><small>hrs</small></span><span><b>${tt(l)}</b><small>min</small></span>
      </div></div>
      <div class="qc-foot">Your counter starts ${Q(t).toLocaleString("en-GB",{weekday:"short",day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"})}. You’ve got this.</div>
    </button>`}let s=L(t,a),{d:n,h:i,m:r,s:d}=xe(s),h=s/G,u=ie(h);return e`<button class="card quit-card tap" onClick=${()=>Ut(t.id)} style="--qc:${t.color}">
    <div class="qc-head"><span class="qc-ic" style=${`--c:${t.color}`}><${Et} q=${t} /></span><span class="qc-label">${t.label} free</span>
      ${t.monthly>0&&e`<span class="qc-saved">${Y(V(t,s))} saved</span>`}</div>
    <div class="qc-body">
      <div class="qc-time">
        <span><b>${n}</b><small>${n===1?"day":"days"}</small></span>
        <span><b>${tt(i)}</b><small>hrs</small></span>
        <span><b>${tt(r)}</b><small>min</small></span>
        <span class="qc-sec"><b>${tt(d)}</b><small>sec</small></span>
      </div>
      <${$t} pct=${u.pct} size=${70} stroke=${8} color=${t.color}>
        ${u.next?e`<span class="ring-txt" aria-label=${`Next milestone ${He[u.next.days]}, ${_e(u.next.days-h)} to go`}><small>next</small><b>${He[u.next.days]}</b><small>in ${_e(u.next.days-h)}</small></span>`:e`<span class="ring-txt">🏆</span>`}
      <//>
    </div>
    <div class="qc-foot">${u.next?`Next milestone: ${u.next.label}, in ${dt(u.next.days-h)}`:"Every milestone earned. Legend."}</div>
  </button>`}function oo({g:t}){let a=(t.ticks||[]).includes(W()),o=St(t);return e`<div class="row">
    <span class="row-ic tinted" style=${`--c:${t.color}`}><${ht} g=${t} /></span>
    <span class="row-main"><span class="row-title">${t.name}</span>
      <span class="row-sub">${o.value>0?`🔥 ${o.value} ${o.unit} streak`:le(t)}</span></span>
    <button class="tick ${a?"on":""}" style="--c:${t.color}" aria-pressed=${a} aria-label=${`Mark ${t.name} done today`}
      onClick=${s=>{s.stopPropagation(),Dt(t.id)}}>${v.check()}</button>
  </div>`}var Ae=(t,a=Date.now())=>t.quits.reduce((o,s)=>o+V(s,L(s,a)),0);function io({s:t}){let a=K(6e4),o=Ae(t,a),s=[...t.wishlist].sort((r,d)=>r.price-d.price);if(!s.length)return e`<div class="wish-line add"><span class="wish-ic">${v.gift()}</span> What could it buy? <b>Add something to save for</b></div>`;let n=s.filter(r=>r.price<=o),i=s.find(r=>r.price>o);return e`<div class="wish-line">
    ${n.length>0&&e`<div class="wl-got">✓ That’s ${n[n.length-1].emoji} ${n[n.length-1].name}${n.length>1?` and ${n.length-1} more`:""}</div>`}
    ${i&&e`<div class="wl-next"><span>Next: ${i.emoji} ${i.name}</span><b>${Math.floor(o/i.price*100)}%</b></div>
      <div class="wl-bar"><i style="width:${Math.min(100,o/i.price*100)}%"></i></div>`}
  </div>`}function Ce(){x(t=>e`<${ro} close=${t} />`,{tall:!0})}function ro({close:t}){let a=I(),o=K(1e3),s=Ae(a,o),[n,i]=w("🎁"),[r,d]=w(""),[h,u]=w(""),$=[...a.wishlist].sort((c,C)=>c.price-C.price),b=new Set(a.wishlist.map(c=>c.name.toLowerCase())),l=c=>{D(10),P(C=>{C.wishlist.push({id:lt(),emoji:c.emoji||"🎁",name:c.name.trim().slice(0,40),price:+c.price})})},p=r.trim()&&parseFloat(h)>0;return e`
    <${M} title="What it could buy" right=${e`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body">
      <div class="wish-hero"><div class="kicker">Saved by quitting</div><div class="mc-big">${Y(s)}</div>
        <p class="muted">Money you’d have spent. Put some aside and treat yourself when you hit one.</p></div>
      ${$.length>0&&e`<${E} header="Saving for">
        ${$.map(c=>{let C=Math.min(1,s/c.price);return e`<div class="row wish-row" key=${c.id}>
            <span class="row-ic" style="background:var(--fill-2)">${c.emoji}</span>
            <span class="row-main"><span class="row-title">${c.name}</span>
              <span class="row-sub">${C>=1?"✓ You could buy this now":`${Y(c.price-s,0)} to go · ${Math.floor(C*100)}%`}</span>
              <span class="wl-bar"><i style="width:${C*100}%;${C>=1?"background:var(--green)":""}"></i></span></span>
            <span class="row-detail">${Y(c.price,0)}</span>
            <button class="icon-btn muted" aria-label=${`Remove ${c.name}`} onClick=${()=>P(k=>{k.wishlist=k.wishlist.filter(m=>m.id!==c.id)})}>${v.trash()}</button>
          </div>`})}
      <//>`}
      <${E} header="Add your own">
        <div class="wish-add">
          <input class="wish-emoji" aria-label="Emoji" maxlength="4" value=${n} onInput=${c=>i(c.target.value)} />
          <input placeholder="e.g. Festival ticket" maxlength="40" value=${r} onInput=${c=>d(c.target.value)} />
          <span class="wish-price">£<input type="number" inputmode="decimal" placeholder="0" value=${h} onInput=${c=>u(c.target.value)} /></span>
          <button class="btn btn-primary sm" disabled=${!p} onClick=${()=>{l({emoji:n,name:r,price:parseFloat(h)}),d(""),u(""),i("🎁")}}>Add</button>
        </div>
      <//>
      ${Me.some(c=>!b.has(c.name.toLowerCase()))&&e`<${E} header="Ideas" footer="Rough prices. Add one, then delete and re-add it with your own price if it’s different.">
        ${Me.filter(c=>!b.has(c.name.toLowerCase())).map(c=>e`<button class="row tap" key=${c.name} onClick=${()=>l(c)}>
          <span class="row-ic" style="background:var(--fill-2)">${c.emoji}</span>
          <span class="row-main"><span class="row-title">${c.name}</span></span>
          <span class="row-detail">${Y(c.price,0)}</span>
          <span class="add-pill">${v.plus()}</span>
        </button>`)}
      <//>`}
    </div>`}var lo=it(()=>import("./c-TMK3Z2GM.js"),"openAdmin"),co=it(()=>import("./c-3J5ENHR4.js"),"openPrivacy"),uo=it(()=>import("./c-YOPMDBRE.js"),"openCredits"),F={tools:"#3B9BFF",health:"#30D158",social:"#FF9F0A",settings:"#A2A8B8",danger:"#FF453A"};function po(){let[t,a]=w(Ya());j(()=>ja(a),[]),K(3e4);let s={syncing:"Saving…",synced:`Saved to your account ${(i=>{let r=Math.round((Date.now()-i)/6e4);return r<1?"just now":r<60?`${r} min ago`:`${Math.round(r/60)} hr ago`})(t.at)}`,offline:"Offline. Changes save when you’re back online",error:t.error||"Couldn’t save. Tap to retry",idle:"Waiting to save"}[t.state],n={syncing:v.refresh,synced:v.cloud,offline:v.wifiOff,error:v.alert,idle:v.cloud}[t.state]();return e`<${O} icon=${n} tint=${t.state==="error"?F.danger:F.settings} title="Account sync" sub=${s} onClick=${()=>{D(),Z()}} />`}function fn(){let[t,a]=w(I());return j(()=>ct(o=>a(o)),[]),t}var $o=(t,a)=>`${t} ${a}${t===1?"":"s"}`;function ho({s:t}){let a=K(6e4),o=t.quits.filter(r=>Q(r).getTime()<=a),s=o.length?Math.max(...o.map(r=>Math.floor(L(r,a)/864e5))):0,n=Ae(t,a),i=Ys(t);return e`<div class="pstats">
    <div><b>${s}</b><span>${s===1?"day free":"days free"}</span></div>
    <div><b>${Y(n,0)}</b><span>saved</span></div>
    <div><b>${i}</b><span>check-in streak</span></div>
  </div>`}function mo({s:t}){let a=Array.from({length:7},(r,d)=>{let h=ot(new Date,d-6);return{d:h,mood:t.checkins[W(h)]?.mood||0}}),o=a.map(r=>r.mood).filter(Boolean),s=o.length?wt[Math.round(o.reduce((r,d)=>r+d,0)/o.length)-1]:null,n=t.cravings.filter(r=>r.beaten&&r.t>Date.now()-7*864e5).length,i=[n&&`${n} ${n===1?"craving":"cravings"} beaten`,s&&`mood ${s.l}`].filter(Boolean).join(" · ")||"Charts, your week and Rewind";return e`<button class="card prog-card tap" onClick=${fe} aria-label="Progress">
    <div class="pc-top"><b>Progress</b><span class="row-chev">${v.chevron()}</span></div>
    <div class="pc-days" aria-hidden="true">${a.map(({d:r,mood:d},h)=>e`<div key=${h} class="pc-day ${h===6?"today":""}">
      <small>${r.toLocaleDateString("en-GB",{weekday:"narrow"})}</small><i class=${d?"has":""} style=${d?`--c:${te[d-1]}`:""}></i></div>`)}</div>
    <div class="pc-line">${i}</div>
  </button>`}function wr({s:t}){let[a,o]=w(0),s=async()=>{await Promise.all([Promise.resolve(Z()).catch(()=>{}),Us().catch(()=>{}),Mt(),at()]),o(k=>k+1)},n=t.profile,i=J()?.user||{},r=kt(n),d=se(r,n.heightCm),h=Oe(d),u=t.quits.filter(k=>et(k)),$=Ia(),b=K(6e4),l=Wt(),p=zt(),c=[...new Set(p.items.filter(k=>k.kind==="cheer"&&k.data?.kind==="water"&&b-k.at<7*864e5).map(k=>k.who.firstName))],C=e`<button class="icon-btn gear-btn" aria-label="Account settings" onClick=${Do}>${v.gear()}</button>`;return e`<${Rt} title="Profile" titleRight=${C} onRefresh=${s}>
    <${qa} key=${a} s=${t} />
    ${t.quits.length>0&&e`<${ho} s=${t} />`}
    <section class="group"><${Na} s=${t} waterers=${c} /></section>
    <section class="group"><${mo} s=${t} /></section>
    <section class="group"><${Ta} earned=${Fa(t,b)} mine s=${t} /></section>
    <section class="group">
      <button class="card find-card tap" onClick=${()=>xa("discover")}>
        <span class="row-ic tinted find-ic" style=${`--c:${F.social}`}>${v.search()}</span>
        <span class="row-main"><span class="row-title">Find people</span><span class="row-sub">Search or browse public profiles</span></span>
        <span class="row-chev">${v.chevron()}</span>
      </button>
    </section>

    <${E} header="Your quits">
      ${t.quits.map(k=>{let m=Q(k).getTime(),y=Math.floor((b-m)/864e5);return e`<${O} key=${k.id} icon=${e`<${Et} q=${k} />`} tint=${k.color} title=${k.label}
          detail=${m>b?"Quit day soon":$o(y,"day")} chevron onClick=${()=>Ut(k.id)} />`})}
      ${t.quits.length<gt.length&&e`<${O} icon=${v.plus()} tint=${F.tools} title="Add something to quit" chevron onClick=${Qt} />`}
    <//>

    <${E} header="Staying quit">
      <${O} icon=${v.heart()} tint=${F.tools} title="My reasons" detail=${t.reasons.length||"Add"} chevron onClick=${Yt} />
      <${O} icon=${v.mail()} tint=${F.tools} title="Letters to future you" detail=${(t.letters||[]).length||"Write one"} chevron onClick=${va} />
      <${O} icon=${v.calendar()} tint=${F.tools} title="Plan ahead" detail=${Object.keys(t.plans||{}).length+(t.events||[]).filter(k=>!k.outcome&&k.date>=W()).length||"Add"} chevron onClick=${pe} />
      ${t.quits.some(k=>k.monthly>0)&&e`<${O} icon=${v.gift()} tint=${F.tools} title="Saving for" detail=${t.wishlist.length||"Add"} chevron onClick=${Ce} />`}
    <//>

    <${E} header="Health">
      ${u.length>0&&e`<${O} icon=${v.pulse()} tint=${F.health} title="Recovery timeline" chevron onClick=${()=>Vt(u[0].id)} />`}
      <${O} icon=${v.person()} tint=${F.health} title="Body" chevron onClick=${bo}
        detail=${e`<span class="body-detail">${r?`${r.toFixed(1)} kg`:"Add weight"}${d&&e`<span class="pill sm ${h.tone}">BMI ${d.toFixed(1)}</span>`}</span>`} />
    <//>

    <${E} header="Friends">
      <${O} icon=${v.users()} tint=${F.social} title="Buddies" detail=${$.loaded?$.incoming.length?`${$.incoming.length} new`:$.buddies.length||"Add":""} chevron onClick=${La} />    <//>


    <${E} header="Settings">
      <${O} icon=${v.bell()} tint=${F.settings} title="Notifications" detail=${Qe()?l.enabled?"On":"Off":"Not set up"} chevron onClick=${go} />
      <${O} icon=${v.shield()} tint=${F.settings} title="Your data & privacy" chevron onClick=${wo} />
      <${O} icon=${v.compass()} tint=${F.settings} title="Show the tour again" chevron onClick=${cn} />
      ${i.isAdmin&&e`<${O} icon=${v.sliders()} tint=${F.settings} title="Admin" chevron onClick=${lo} />`}
    <//>

    <div class="about">
      <img src="icons/icon-192-v3.png" alt="" width="56" height="56" />
      <b>NOVUM</b>
      <span>${Zt}</span>
      <${vo} />
    </div>
  <//>`}function vo(){let[t,a]=w(!!navigator.serviceWorker?.controller);j(()=>{let s=navigator.serviceWorker;if(!s)return;let n=()=>a(!!s.controller);return s.addEventListener("controllerchange",n),()=>s.removeEventListener("controllerchange",n)},[]);let o="novum-v103".replace("novum-v","");return e`<span class="tiny">Version ${o} · ${t?"Offline copy ready":"Offline copy not running"}</span>`}function bo(){x(t=>e`<${fo} close=${t} />`,{tall:!0})}function fo({close:t}){let o=fn().profile,s=kt(o),n=se(s,o.heightCm),i=Oe(n),r=Ie(o),d=n?Math.max(0,Math.min(100,(n-15)/20*100)):0;return e`
    <${M} title="Body" right=${e`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body">
      <${E}>
        <${O} icon=${v.ruler()} tint=${F.health} title="Age and height" detail=${`${r??"–"} · ${o.heightCm?`${o.heightCm} cm`:"–"}`} chevron onClick=${Co} />
        <${O} icon=${v.scale()} tint=${F.health} title="Weight" detail=${s?`${s.toFixed(1)} kg`:"Add"} chevron onClick=${vs} />
      <//>
      <${E} footer="BMI is a rough guide. It doesn’t tell muscle from fat, so use it alongside how you feel and perform.">
        <div class="bmi">
          <div class="bmi-top"><div><div class="kicker">BMI</div><div class="bmi-v">${n?n.toFixed(1):"–"}</div></div><span class="pill ${i.tone}">${i.label}</span></div>
          <div class="bmi-scale"><i class="z1"></i><i class="z2"></i><i class="z3"></i><i class="z4"></i>${n&&e`<b style="left:${d}%"></b>`}</div>
          <div class="bmi-ticks"><span>15</span><span style="left:17.5%">18.5</span><span style="left:50%">25</span><span style="left:75%">30</span><span>35</span></div>
        </div>
      <//>
    </div>`}function go(){x(t=>e`<${yo} close=${t} />`,{tall:!0})}function yo({close:t}){let a=fn();return e`
    <${M} title="Notifications" right=${e`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body"><${Ro} s=${a} header=${null} /></div>`}function wo(){x(t=>e`<${ko} close=${t} />`,{tall:!0})}function ko({close:t}){let a=ft(),o=async s=>{let n=s.target.files[0];if(s.target.value="",!n)return;let i=await n.text(),r="";try{let d=JSON.parse(i);r=d.exportedAt?` from ${z(new Date(d.exportedAt))}`:""}catch{N("That file isn’t valid JSON");return}X({title:"Restore backup",text:`Replace everything in your account with the backup${r}? Your current data will be overwritten on every device.`,confirm:"Restore backup",onConfirm:()=>{try{Is(i),N("Backup restored")}catch(d){N(d.message)}}})};return e`
    <${M} title="Your data & privacy" right=${e`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body">
      <${E} footer="Your data is encrypted and saved to your Novum account, so it follows you to any device you log in on.">
        <${po} />
        <${O} icon=${v.doc()} tint=${F.settings} title="Privacy notice" sub="What’s stored, who can see it, your rights" chevron onClick=${co} />
        <${O} icon=${v.star()} tint=${F.settings} title="Credits & licences" sub="The artists and code Novum is built with" chevron onClick=${uo} />
      <//>
      <${E} header="Backups">
        <${O} icon=${v.share()} tint=${F.tools} title="Export a copy" sub="Everything: account, profile, check-ins, goals" chevron onClick=${So} />
        <${O} icon=${v.download()} tint=${F.tools} title="Restore from a file" sub="Replaces your account’s data" chevron onClick=${()=>a.current.click()} />
        <input type="file" accept="application/json,.json" ref=${a} onChange=${o} hidden />
      <//>
      <${E} footer="Clears every counter, check-in, goal and note and takes you back to Day Zero. Your login stays the same.">
        <${O} icon=${v.undo()} tint=${F.danger} title="Start over" danger onClick=${()=>X({title:"Start over",text:"This clears every counter, check-in, goal and note in your account and takes you back to Day Zero. Your login stays the same.",confirm:"Clear and start over",onConfirm:()=>{Pt(),ee(qs()),N("Fresh start")}})} />
      <//>
    </div>`}async function So(){let t=J()?.user||{},a=xs({firstName:t.firstName,lastName:t.lastName,username:t.username,email:t.email,dob:t.dob,memberSince:t.createdAt?new Date(t.createdAt).toISOString():""}),o=`novum-backup-${W()}.json`,s=new File([a],o,{type:"application/json"});try{if(navigator.canShare&&navigator.canShare({files:[s]})){await navigator.share({files:[s],title:"Novum backup"});return}}catch(i){if(i.name==="AbortError")return}let n=document.createElement("a");n.href=URL.createObjectURL(s),n.download=o,document.body.appendChild(n),n.click(),setTimeout(()=>{URL.revokeObjectURL(n.href),n.remove()},1e3),N("Backup saved")}function Co(){x(t=>e`<${Ao} close=${t} />`)}function Ao({close:t}){let a=I().profile,[o,s]=w(a.dob||""),[n,i]=w(a.heightCm?String(a.heightCm):""),r=/^\d{4}-\d{2}-\d{2}$/.test(o)&&Ts(o)<new Date,d=r&&+n>=100&&+n<=250,h=async()=>{if(o!==a.dob)try{await ne({dob:o})}catch(u){N(u.message);return}P(u=>{u.profile.dob=o,u.profile.heightCm=Math.round(+n)}),D(12),t()};return e`
    <${M} title="Age and height" left=${e`<button class="link" onClick=${t}>Cancel</button>`} right=${e`<button class="link b" disabled=${!d} onClick=${h}>Save</button>`} />
    <div class="sheet-body">
      <${E} footer=${r?`${Ie({dob:o})} years old`:""}>
        <${R} label="Date of birth"><input type="date" max=${W()} value=${o} onInput=${u=>s(u.target.value)} /><//>
        <${R} label="Height (cm)"><input type="number" inputmode="decimal" value=${n} onInput=${u=>i(u.target.value)} /><//>
      <//>
    </div>`}function Do(){x(t=>e`<${Eo} close=${t} />`,{tall:!0})}function Eo({close:t}){let a=J()?.user||{},[o,s]=w({firstName:a.firstName||"",lastName:a.lastName||"",username:a.username||""}),[n,i]=w(null),[r,d]=w(!1),h=Object.keys(o).some(l=>o[l].trim()!==(a[l]||"")),u=l=>p=>s({...o,[l]:p.target.value}),$=async()=>{d(!0),i(null);let l=Object.fromEntries(Object.keys(o).filter(p=>o[p].trim()!==(a[p]||"")).map(p=>[p,o[p].trim()]));try{await ne(l),D(15),N("Account updated"),i(null)}catch(p){i({err:p.message})}d(!1)},b=()=>X({title:"Log out",danger:!1,confirm:"Log out",text:"Your data is saved to your account. Log back in on any device to pick up where you left off. This phone stops getting notifications until you log in again.",onConfirm:async()=>{t(),await Mo()}});return e`
    <${M} title="Account" left=${e`<button class="link" onClick=${t}>Close</button>`} right=${e`<button class="link b" disabled=${!h||r} onClick=${$}>${r?"Saving…":"Save"}</button>`} />
    <div class="sheet-body">
      <${E} header="Your details" footer=${n?.err?e`<span class="err">${n.err}</span>`:`Member since ${a.createdAt?z(new Date(a.createdAt)):"–"}`}>
        <${R} label="First name"><input autocomplete="given-name" autocapitalize="words" value=${o.firstName} onInput=${l=>s({...o,firstName:je(l.target.value)})} /><//>
        <${R} label="Last name"><input autocomplete="family-name" autocapitalize="words" value=${o.lastName} onInput=${l=>s({...o,lastName:je(l.target.value)})} /><//>
        <${R} label="Username"><input autocapitalize="none" autocorrect="off" spellcheck="false" value=${o.username} onInput=${u("username")} /><//>
        <${O} title="Email" detail=${a.email} chevron onClick=${Fo} />
      <//>
      <${E}>
        <${O} icon=${v.key()} tint=${F.settings} title="Change password" chevron onClick=${No} />
        <${O} icon=${v.phone()} tint=${F.settings} title="Logged-in devices" chevron onClick=${Bo} />
        <${O} icon=${v.logout()} tint=${F.settings} title="Log out" chevron onClick=${b} />
      <//>
      <${E} footer="Deletes your account and all your data from Novum’s server. This can’t be undone.">
        <${O} icon=${v.trash()} tint=${F.danger} title="Delete account" danger onClick=${xo} />
      <//>
    </div>`}async function Mo(){let t=J()?.user?.id;try{await Ha()}catch{}try{await ce()}catch{}Ue(),be(),await Qs(),Ne({wipe:!0}),t&&is(t)}function Fo(){x(t=>e`<${To} close=${t} />`)}function To({close:t}){let[a,o]=w(""),[s,n]=w("email"),[i,r]=w(""),[d,h]=w(0),[u,$]=w(""),[b,l]=w(!1),p=a.trim().toLowerCase(),c=/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(p)&&p!==(J()?.user?.email||"").toLowerCase(),C=async y=>{await ne({email:p,emailToken:y}),D(20),N("Email updated"),t()},k=async()=>{l(!0),$("");try{(await Ks(p,J()?.user?.firstName)).skipped?await C():(h(Date.now()),n("code"))}catch(y){$(y.message)}l(!1)},m=async(y=i)=>{if(!(b||y.length!==6)){l(!0),$("");try{let g=await zs(p,y);await C(g.emailToken)}catch(g){$(g.message),r(""),l(!1)}}};return e`
    <${M} title="Change email" left=${e`<button class="link" onClick=${t}>Cancel</button>`} />
    <div class="sheet-body">
      ${s==="email"?e`
        <${E} footer=${u?e`<span class="err">${u}</span>`:"We’ll send a code to the new address to confirm it’s yours."}>
          <${R} label="New email"><input type="email" inputmode="email" autocapitalize="none" autocorrect="off" value=${a} onInput=${y=>{$(""),o(y.target.value)}} /><//>
        <//>
        <button class="btn btn-primary block" disabled=${!c||b} onClick=${k}>${b?"Sending…":"Send code"}</button>`:e`
        <p class="confirm-text">Enter the 6-digit code we sent to <b>${p}</b>.</p>
        <${Ve} value=${i} onChange=${y=>{$(""),r(y)}} onComplete=${m} />
        ${u&&e`<p class="wiz-err">${u}</p>`}
        <button class="btn btn-primary block" disabled=${i.length!==6||b} onClick=${()=>m()}>${b?"Confirming…":"Confirm"}</button>
        <${Je} sentAt=${d} onResend=${k} />`}
    </div>`}function No(){x(t=>e`<${qo} close=${t} />`)}function qo({close:t}){let[a,o]=w(""),[s,n]=w(""),[i,r]=w(""),[d,h]=w(!1),u=a&&s.length>=8,$=async()=>{h(!0),r("");try{await Vs(a,s),D(15),N("Password changed"),t()}catch(b){r(b.message)}h(!1)};return e`
    <${M} title="Change password" left=${e`<button class="link" onClick=${t}>Cancel</button>`} right=${e`<button class="link b" disabled=${!u||d} onClick=${$}>Save</button>`} />
    <div class="sheet-body">
      <${E} footer=${i?e`<span class="err">${i}</span>`:"At least 8 characters. You’ll stay logged in here; other devices are logged out."}>
        <${R} label="Current"><input type="password" autocomplete="current-password" value=${a} onInput=${b=>o(b.target.value)} /><//>
        <${R} label="New"><input type="password" autocomplete="new-password" value=${s} onInput=${b=>n(b.target.value)} /><//>
      <//>
    </div>`}function xo(){x(t=>e`<${Io} close=${t} />`)}function Io({close:t}){let[a,o]=w(""),[s,n]=w(!1),[i,r]=w(""),[d,h]=w(!1),[u,$]=w(null),[b,l]=w(""),[p,c]=w(0),C=ft();j(()=>{u&&setTimeout(()=>C.current?.focus({preventScroll:!0}),350)},[u]);let k=async()=>{let g=J()?.user?.id;Ue(),be(),Pt(),_s(null),Ne({wipe:!0}),g&&(is(g),Xs(g,null));try{localStorage.removeItem(`novum.push:${g}`)}catch{}history.replaceState(null,"",location.pathname),window.scrollTo(0,0),N("Account deleted")},m=async(g=b)=>{if(!d){h(!0),r("");try{try{await ce()}catch{}await Js(a,g),D(20),await k()}catch(S){h(!1),l(""),r(S.message),S.data?.needsCode&&$(u||{emailHint:"your email"})}}},y=async()=>{if(!(d||!a)){h(!0),r("");try{let g=await Pe(a);if(g.skipped)return h(!1),m("");$({emailHint:g.emailHint}),c(Date.now()),l("")}catch(g){r(g.message)}h(!1)}};return e`
    <${M} title="Delete account" left=${e`<button class="link" onClick=${u?()=>{$(null),r(""),l("")}:t}>${u?"Back":"Cancel"}</button>`} />
    <div class="sheet-body">
      ${u?e`
        <div class="del-code">
          <div class="wiz-emoji">📬</div>
          <h2 class="auth-title center">Check your email</h2>
          <p class="wiz-sub center">Step 2 of 2. We sent a 6-digit code to <b class="wiz-em">${u.emailHint}</b>. Enter it to delete your account for good.</p>
          <${Ca} email=${u.emailHint} />
          <${Ve} inputRef=${C} value=${b} onChange=${g=>{r(""),l(g)}} />
          <${Je} sentAt=${p} onResend=${async()=>{try{await Pe(a),c(Date.now()),l(""),N("New code sent")}catch(g){r(g.message)}}} />
          ${i&&e`<p class="auth-err center">${i}</p>`}
          <button class="btn btn-danger block" disabled=${b.length!==6||d} onClick=${()=>m()}>${d?"Deleting…":"Delete my account"}</button>
        </div>`:e`
        <p class="confirm-text">This permanently deletes your account, counters, check-ins, goals and notes from Novum. Export a copy first if you might want it.</p>
        <${E} header="Step 1 of 2 · Your password" footer=${i?e`<span class="err">${i}</span>`:"Then we’ll email you a code to make sure it’s really you."}>
          <${R} label="Password"><div class="tf-row"><input type=${s?"text":"password"} autocomplete="current-password" value=${a}
            onInput=${g=>{r(""),o(g.target.value)}} onKeyDown=${g=>g.key==="Enter"&&y()} />
            <${Sa} on=${s} set=${n} /></div><//>
        <//>
        <button class="btn btn-danger block" disabled=${!a||d} onClick=${y}>${d?"Checking…":"Continue"}</button>`}
    </div>`}function vs(){x(t=>e`<${Oo} close=${t} />`,{tall:!0})}function Oo({close:t}){let a=I(),[o,s]=w(""),[n,i]=w(W()),r=[...a.profile.weights].sort((h,u)=>u.date.localeCompare(h.date)),d=()=>{let h=parseFloat(o);h>20&&h<400&&(D(12),P(u=>{u.profile.weights=u.profile.weights.filter($=>$.date!==n),u.profile.weights.push({date:n,kg:h})}),s(""),N("Weight logged"))};return e`
    <${M} title="Weight" right=${e`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body">
      <${E}>
        <${R} label="Weight (kg)"><input type="number" inputmode="decimal" step="0.1" placeholder=${kt(a.profile)?.toFixed(1)??"70.0"} value=${o}
          onInput=${h=>s(h.target.value)} onKeyDown=${h=>h.key==="Enter"&&d()} /><//>
        <${R} label="Date"><input type="date" value=${n} max=${W()} onInput=${h=>i(h.target.value)} /><//>
      <//>
      <button class="btn btn-primary block" disabled=${!(parseFloat(o)>20)} onClick=${d}>Log weight</button>
      <${E} header="History" footer="One entry per day. Logging again on the same day replaces it.">
        ${r.map(h=>e`<div class="row" key=${h.date}>
          <span class="row-main"><span class="row-title">${h.kg.toFixed(1)} kg</span><span class="row-sub">${z(h.date)}</span></span>
          <span class="row-detail">BMI ${se(h.kg,a.profile.heightCm).toFixed(1)}</span>
          ${r.length>1&&e`<button class="icon-btn muted" aria-label="Delete entry" onClick=${()=>P(u=>{u.profile.weights=u.profile.weights.filter($=>$.date!==h.date)})}>${v.trash()}</button>`}
        </div>`)}
      <//>
    </div>`}var Lo=t=>{let a=Math.floor((Date.now()-t)/6e4);if(a<2)return"active now";if(a<60)return`${a} min ago`;let o=Math.floor(a/60);if(o<24)return`${o} hr${o===1?"":"s"} ago`;let s=Math.floor(o/24);return`${s} day${s===1?"":"s"} ago`};function Bo(){x(t=>e`<${Po} close=${t} />`,{tall:!0})}function Po({close:t}){let[a,o]=w(null),[s,n]=w(""),i=async()=>{n("");try{o(await Zs())}catch(u){n(u.message)}};j(()=>{i()},[]);let r=async u=>{D();try{await ta(u.id),N(`Logged out of ${u.device}`),i()}catch($){N($.message)}},d=()=>X({title:"Log out other devices",confirm:"Log out others",text:"Every other phone or computer is logged out and will need your password (and an email code) to get back in. This one stays logged in.",onConfirm:async()=>{try{await ea(),N("Other devices logged out"),i()}catch(u){N(u.message)}}}),h=a?a.sessions.filter(u=>!u.current).length:0;return e`
    <${M} title="Logged-in devices" right=${e`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body">
      ${s&&e`<p class="auth-err center">${s}</p>`}
      ${!a&&!s&&e`<${oe} rows=${2} avatar />`}
      ${a&&e`<${E} footer=${a.trusted?`${a.trusted} device${a.trusted===1?" is":"s are"} remembered, so ${a.trusted===1?"it skips":"they skip"} the login code for 30 days.`:"If you don’t recognise a device, log it out and change your password."}>
        ${a.sessions.map(u=>e`<div class="row" key=${u.id}>
          <span class="row-ic tinted" style="--c:${u.current?F.health:F.settings}">${/iPhone|Android|iPad/.test(u.device)?v.phone():v.laptop()}</span>
          <span class="row-main"><span class="row-title">${u.device}</span>
            <span class="row-sub">${u.current?"This device":`Last active ${Lo(u.lastSeen)}`} · since ${z(new Date(u.createdAt),{day:"numeric",month:"short"})}</span></span>
          ${!u.current&&e`<button class="link sm danger" onClick=${()=>r(u)}>Log out</button>`}
        </div>`)}
      <//>
      ${h>0&&e`<button class="btn btn-plain danger block" onClick=${d}>Log out all other devices</button>`}`}
    </div>`}function Ro({s:t,header:a="Notifications"}){let o=t.notifyPrefs,[s,n]=w(Wt()),[i,r]=w(!1),[d,h]=w(""),u=c=>P(C=>{C.notifyPrefs={...C.notifyPrefs,...c}}),$=Qe(),[,b]=w(0);j(()=>{let c=()=>{document.visibilityState==="visible"&&(n(Wt()),b(C=>C+1))};return document.addEventListener("visibilitychange",c),()=>document.removeEventListener("visibilitychange",c)},[]);let l=async c=>{if(!i){h(""),r(!0);try{c?(await ka(),N("Notifications on 🔔")):(await ce(),N("Notifications off"))}catch(C){h(C.message)}n(Wt()),r(!1)}},p;return $?ga()&&!fa()?p="On iPhone, notifications only work once Novum is on your Home Screen. Open it from there, then switch this on.":ba()?ya()==="denied"&&!s.enabled?p=wa("denied"):p="On or off for this phone. Reminder times follow your account. Novum’s server only uses your quit times, reminder times, habit ticks and the dates of tough days you plan for to time these.":p="This browser doesn’t support push notifications.":p="Notifications aren’t set up on the server yet.",e`<${E} header=${a} footer=${d?e`<span class="err">${d}</span>`:p}>
    <div class="row">
      <span class="row-ic tinted" style=${`--c:${F.tools}`}>${v.bell()}</span>
      <span class="row-main"><span class="row-title">Notifications on this phone</span>${i&&e`<span class="row-sub">Working…</span>`}</span>
      ${$?e`<${st} on=${s.enabled} label="Notifications" onChange=${l} />`:e`<span class="row-detail">Not set up</span>`}
    </div>
    ${Da()&&e`<${O} icon=${v.phone()} tint=${F.tools} title=${Aa().kind==="inapp"?"Open Novum in Safari":"Add to Home Screen"} sub="Needed for notifications. Shows you how" chevron onClick=${Ea} />`}
    ${s.enabled&&$&&e`
      <div class="row">
        <span class="row-ic tinted" style=${`--c:${F.tools}`}>${v.medal()}</span>
        <span class="row-main"><span class="row-title">Milestones</span><span class="row-sub">1 day, 1 week, 1 month… sent between 9am and 10pm</span></span>
        <${st} on=${o.milestones} label="Milestones" onChange=${c=>u({milestones:c})} />
      </div>
      <div class="row">
        <span class="row-ic tinted" style=${`--c:${F.tools}`}>${v.pencil()}</span>
        <span class="row-main"><span class="row-title">Check-in reminder</span><span class="row-sub">Skipped if you’ve already checked in</span></span>
        ${o.checkin&&e`<input type="time" class="time-in" value=${o.checkinAt} onChange=${c=>c.target.value&&u({checkinAt:c.target.value})} />`}
        <${st} on=${o.checkin} label="Check-in reminder" onChange=${c=>u({checkin:c})} />
      </div>
      <div class="row">
        <span class="row-ic tinted" style=${`--c:${F.tools}`}>${v.goals()}</span>
        <span class="row-main"><span class="row-title">Habit nudges</span><span class="row-sub">Habits not ticked yet today</span></span>
        ${o.habits&&e`<input type="time" class="time-in" value=${o.habitsAt} onChange=${c=>c.target.value&&u({habitsAt:c.target.value})} />`}
        <${st} on=${o.habits} label="Habit nudges" onChange=${c=>u({habits:c})} />
      </div>
      <div class="row">
        <span class="row-ic tinted" style=${`--c:${F.tools}`}>${v.progress()}</span>
        <span class="row-main"><span class="row-title">Weekly recap</span><span class="row-sub">Sundays: check-ins, cravings and money saved</span></span>
        ${o.recap&&e`<input type="time" class="time-in" value=${o.recapAt} onChange=${c=>c.target.value&&u({recapAt:c.target.value})} />`}
        <${st} on=${o.recap} label="Weekly recap" onChange=${c=>u({recap:c})} />
      </div>
      <div class="row">
        <span class="row-ic tinted" style=${`--c:${F.tools}`}>${v.users()}</span>
        <span class="row-main"><span class="row-title">Buddies and followers</span><span class="row-sub">Requests, new followers and cheers</span></span>
        <${st} on=${o.buddies} label="Buddy notifications" onChange=${c=>u({buddies:c})} />
      </div>
      <div class="row">
        <span class="row-ic tinted" style=${`--c:${F.tools}`}>${v.sparkle()}</span>
        <span class="row-main"><span class="row-title">Heads-up before tough times</span><span class="row-sub">Learns when cravings usually hit and nudges you 20 minutes before</span></span>
        <${st} on=${o.nudges!==!1} label="Heads-up before tough times" onChange=${c=>u({nudges:c})} />
      </div>`}
  <//>`}export{Yo as a,be as b,fe as c,ni as d,oi as e,zt as f,ii as g,ln as h,di as i,wr as j,gi as k,bs as l,Ji as m};
