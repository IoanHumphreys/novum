import{a as pt,c as Ra,d as $t,e as Ye}from"./c-VC455VV7.js";import{a as Qt,b as va,c as ba,d as fa,e as ga,f as ya,g as We,i as wa,j as ct,l as Ut,m as Ca,n as Aa,r as Da,t as Ea}from"./c-IS3JQZVK.js";import{b as ha,d as ma}from"./c-FIDGIDJC.js";import{f as La}from"./c-HUYDPQH7.js";import{d as Ba}from"./c-VD77F42Q.js";import{a as Xt,e as Ma,g as Fa,h as Ta,i as me,m as qa,n as Na,o as Zt,p as Me,q as xa,u as Ia,v as Oa}from"./c-WXDXH4RA.js";import{d as dt,i as ut}from"./c-PLY54763.js";import{c as ka,d as Vt,e as Jt,f as Sa}from"./c-3G5AZC6D.js";import{a as G,b as ee,c as Ae,d as ue,e as _t,f as Ht,g as it,h as rt,i as da,j as Kt,k as lt,l as De,m as X,n as zt,p as ua,q as pa,t as Ee,u as $a}from"./c-PTRVT5TM.js";import{A as ea,B as ta,C as sa,F as Pt,H as aa,X as Wt,aa as na,ba as oa,c as J,ca as ia,d as Ks,f as Bt,fa as Yt,j as zs,k as Qs,q as Us,r as Vs,s as at,t as Js,u as Rt,v as Xs,z as Zs}from"./c-HMICKZE2.js";import{a as ca,b as Ce,c as de}from"./c-FR7P7NK5.js";import{$ as Os,A as Ts,Aa as jt,Ba as D,Ca as K,Da as v,F as Tt,Fa as he,G as pe,Ga as ra,H as W,Ha as x,I as qs,Ia as Re,J as Le,K as Be,Ka as M,L as oe,La as Pe,Ma as H,N as Ns,Na as se,O as z,Oa as E,P as Y,Pa as O,Q as le,Qa as P,R as xs,Ra as Gt,S as I,Sa as la,T as ce,Ta as nt,Ua as F,V as qt,Va as ot,W as R,X as et,Xa as ie,_ as Is,aa as Q,b as g,ba as L,c as j,ca as Ls,d as ws,da as Nt,e as fe,ea as Bs,f as t,fa as Rs,ga as V,h as Ze,ha as xt,i as Oe,ia as Ps,j as ge,ja as Ws,k as ks,ka as Ys,l as Ss,m as te,ma as js,n as ye,o as Cs,oa as ke,p as As,pa as It,q as Ds,qa as tt,r as Es,ra as Ot,s as Ms,sa as st,ta as Se,ua as Gs,v as we,va as _s,w as Mt,wa as $e,x as Fs,xa as Hs,y as Ft,za as Lt}from"./c-CXTOVRCJ.js";var as=e=>`novum.sync:${e}`,ss=new Set,je={state:"idle",at:0,error:""},Fe=null,vt=null,es=!1,ht=!1,mt=null,ns=()=>{try{return JSON.parse(localStorage.getItem(as(Fe)))||{version:0,dirty:!1}}catch{return{version:0,dirty:!1}}},os=e=>{try{localStorage.setItem(as(Fe),JSON.stringify(e))}catch{}},ts=e=>{je={...je,...e},ss.forEach(a=>a(je))},Wa=()=>je,Ya=e=>(ss.add(e),()=>ss.delete(e));async function Pa(e){let a=await Bt("PUT","/data",{data:I(),baseVersion:e.version});os({version:a.version,dirty:!1})}async function Z(){if(!(!Fe||!J())){if(es){ht=!0;return}es=!0,ts({state:"syncing"});try{let e=ns(),a=await Bt("GET","/data");if(a.version>e.version){let o=I();!e.dirty||(a.data?.savedAt||0)>=(o.savedAt||0)?(et(a.data,{remote:!0}),e={version:a.version,dirty:!1},os(e)):(e={version:a.version,dirty:!0},await Pa(e))}else(e.dirty||a.version===0)&&await Pa({...e,version:a.version});ts({state:"synced",at:Date.now(),error:""})}catch(e){e.status===409?ht=!0:ts({state:e.offline?"offline":"error",error:e.message})}finally{es=!1,ht&&(ht=!1,setTimeout(Z,300))}}}var ja=()=>{document.visibilityState==="visible"&&Z()};function Yo(e){return bt(),Fe=e,mt=ce((a,o)=>{if(o.remote)return;let s=ns();s.dirty||os({...s,dirty:!0}),clearTimeout(vt),vt=setTimeout(Z,2e3)}),window.addEventListener("online",Z),document.addEventListener("visibilitychange",ja),Z()}function bt(){mt&&mt(),mt=null,clearTimeout(vt),window.removeEventListener("online",Z),document.removeEventListener("visibilitychange",ja),Fe=null,je={state:"idle",at:0,error:""}}async function Ga(){clearTimeout(vt),Fe&&ns().dirty&&await Z()}function is(e){try{localStorage.removeItem(as(e)),localStorage.removeItem(`novum.activity.${e}`)}catch{}}var gn=ie(()=>import("./c-RA6IWA36.js"),"openRecap");function ft(){x(e=>t`<${M} title="Progress" right=${t`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body"><${yn} /></div>`,{tall:!0})}function yn(){let[e,a]=g(I());return j(()=>ce(a),[]),t`<${wn} s=${e} />`}function wn({s:e}){let[a,o]=g(30),s=Date.now(),n=e.goals.filter(f=>f.period==="2027"),i=ye.map(f=>{let q=n.filter(ne=>ne.category===f.id);return q.length?{...f,pct:q.reduce((ne,re)=>ne+$e(re,e).pct,0)/q.length,n:q.length}:null}).filter(Boolean),r=n.length?n.reduce((f,q)=>f+$e(q,e).pct,0)/n.length:0,d=Ae.getTime(),h=s>=d?Math.min(365,Math.floor((s-d)/G)+1):0,c=Math.ceil((d-s)/G),b=e.goals.map(f=>$e(f,e)).filter(f=>f.pct>=1).length,l=e.goals.filter(f=>f.type==="habit").reduce((f,q)=>Math.max(f,Se(q).value),0),p=e.quits.reduce((f,q)=>f+V(q,L(q,s)),0),u=Array.from({length:a},(f,q)=>W(oe(new Date,q-a+1))),C=u.map(f=>e.checkins[f]?.mood??null),k=e.quits.map(f=>({name:f.label,color:f.color,values:u.map(q=>e.checkins[q]?.[f.id]??null)})),m=(()=>{let f=Object.keys(e.checkins).sort().filter(Dt=>e.quits.some(Xe=>e.checkins[Dt][Xe.id]!=null));if(f.length<6)return null;let q=Dt=>{let Xe=Dt.flatMap(Et=>e.quits.map(Ie=>e.checkins[Et][Ie.id]).filter(Ie=>Ie!=null));return Xe.reduce((Et,Ie)=>Et+Ie,0)/Xe.length},ne=Math.min(7,Math.floor(f.length/2)),re=q(f.slice(0,ne)),xe=q(f.slice(-ne));if(re===0)return null;let Je=Math.round((xe-re)/re*100);return Je<0?`Cravings are down ${-Je}% compared with your first check-ins.`:Je>0?`Cravings are up ${Je}% on your first check-ins. Tough patches are normal. Keep going.`:"Cravings are holding steady."})(),w={};e.cravings.forEach(f=>(f.triggers||[]).forEach(q=>{w[q]=(w[q]||0)+1}));let y=Object.entries(w).sort((f,q)=>q[1]-f[1]).slice(0,6),S=Array(24).fill(0);e.cravings.forEach(f=>{S[new Date(f.t).getHours()]++});let A=S.indexOf(Math.max(...S)),N=`${ee(A)}:00–${ee((A+1)%24)}:00`,_=new Set([...Object.keys(e.checkins),...e.goals.flatMap(f=>f.ticks||[])]),U=Array.from({length:12},(f,q)=>{let ne=new Date(2027,q+1,0).getDate(),re=0;for(let xe=1;xe<=ne;xe++)_.has(`2027-${ee(q+1)}-${ee(xe)}`)&&re++;return{m:q,pct:re/ne,future:new Date(2027,q,1)>s}});return t`<div class="prog-sheet">
    <${Ba} s=${e} />
    ${e.quits.length>0&&t`<button class="card rc-card tap" onClick=${gn}>
      <span class="rc-card-ic">📅</span>
      <span class="row-main"><span class="row-title">Your week</span><span class="row-sub">Your last 7 days at a glance</span></span>
      <span class="row-chev">${v.chevron()}</span>
    </button>`}
    ${n.length>0&&t`<section class="group">
      <h2 class="group-h">2027 at a glance</h2>
      <div class="card glance">
        <div class="glance-top">
          <${ra} size=${150} stroke=${14} gap=${3} rings=${i.slice(0,5).map(f=>({pct:f.pct,color:f.color}))}>
            <div class="gl-c"><b>${Math.round(r*100)}%</b><span>overall</span></div>
          <//>
          <div class="gl-legend">${i.map(f=>t`<div class="gl-li"><i style="background:${f.color}"></i><span>${f.label}</span><b>${Math.round(f.pct*100)}%</b></div>`)}</div>
        </div>
        <div class="year-bar">
          <div class="yb-t"><span>${h?`Day ${h} of 365`:`2027 starts in ${c} day${c===1?"":"s"}`}</span><span>${Math.round(h/365*100)}% of the year</span></div>
          <div class="yb"><i style="width:${h/365*100}%"></i></div>
        </div>
        <div class="months">${U.map(f=>t`<div class="mo ${f.future?"future":""}" title=${`${Math.round(f.pct*100)}% of days active`}>
          <div class="mo-bar"><i style="height:${Math.max(f.future?0:4,f.pct*100)}%"></i></div><span>${"JFMAMJJASOND"[f.m]}</span></div>`)}</div>
        <p class="tiny muted">Bars show the share of days each month with a check-in or a ticked habit.</p>
      </div>
    </section>`}

    <${Sn} items=${[...e.quits.map(f=>({k:f.id,e:f.emoji,c:f.color,l:`${f.label} free`,v:Math.floor(L(f,s)/G),u:"days"})),...e.quits.length?[{k:"saved",i:"piggy-bank",c:"#FFC21A",l:"Saved",v:Y(p,0)}]:[],{k:"workouts",i:"dumbbell",c:"#30D158",l:"Workouts",v:(e.fitness?.workouts||[]).length},{k:"checkins",i:"pen-line",c:"#5AC8FA",l:"Check-ins",v:Object.keys(e.checkins).length},{k:"goals",i:"target",c:"#FF375F",l:"Goals done",v:`${b}/${e.goals.length}`},{k:"streak",i:"flame",c:"#FF9F0A",l:"Habit streak",v:l,u:l===1?"day":"days"},...e.quits.length?[{k:"beaten",i:"shield-check",c:"#3B9BFF",l:"Cravings beaten",v:e.cravings.filter(f=>f.beaten).length},{k:"sos",i:"alarm-clock",c:"#BF5AF2",l:"Time in SOS",v:Math.round(e.cravings.reduce((f,q)=>f+(q.secs||0),0)/60),u:"min"}]:[]]} />

    <${La} s=${e} />

    <div class="pad-x mt16"><${H} options=${[{value:14,label:"2 weeks"},{value:30,label:"30 days"},{value:90,label:"90 days"}]} value=${a} onChange=${o} /></div>

    <section class="group">
      <h2 class="group-h">Mood</h2>
      <div class="card chart-card">
        <${Gt} keys=${u} series=${[{name:"Mood",color:"#5AC8FA",values:C}]} yMin=${1} yMax=${5} yTicks=${[1,3,5]}
          yFmt=${f=>we[Math.round(f)-1]?.e??f} height=${170} />
      </div>
    </section>

    ${k.length>0&&t`<section class="group">
      <h2 class="group-h">Cravings</h2>
      <div class="card chart-card">
        ${k.length>1&&t`<${la} series=${k} />`}
        <${Gt} keys=${u} series=${k} yMin=${0} yMax=${10} yTicks=${[0,5,10]} unit="/10" height=${190} />
        ${m&&t`<p class="insight">${m}</p>`}
      </div>
    </section>`}

    <${Cn} s=${e} />
  </div>`}var _a=!1,Ha=({x:e})=>t`<span class="row-ic tinted st-ic" style=${`--c:${e.c}`}>${e.i?Ce({icon:e.i})?.s():e.e}</span>`,Ka=({x:e})=>t`<b>${e.v}${e.u&&t`<em>${e.u}</em>`}</b>`,kn=({x:e,i:a})=>t`<div class="st-item" style=${`--i:${a}`}><${Ha} x=${e} /><span class="st-t"><${Ka} x=${e} /><small>${e.l}</small></span></div>`;function Sn({items:e}){let[a,o]=g(_a),s=e.slice(0,3),n=e.slice(3);return t`<section class="group">
    <div class="card st-card ${a?"open":""}">
      <button class="st-head" aria-expanded=${a} onClick=${()=>{n.length&&(D(),_a=!a,o(!a))}}>
        <span class="st-row"><span class="st-h">Your numbers</span>
          ${n.length>0&&t`<span class="st-more">${a?"Show less":`${n.length} more`}<span class="st-chev">${v.chevron()}</span></span>`}</span>
        <span class="st-top">${s.map(r=>t`<span key=${r.k} class="st-big"><${Ha} x=${r} /><${Ka} x=${r} /><small>${r.l}</small></span>`)}</span>
      </button>
      ${n.length>0&&t`<div class="st-fold" aria-hidden=${!a}><div class="st-fold-in">
        <div class="st-grid">${n.map((r,d)=>t`<${kn} key=${r.k} x=${r} i=${d} />`)}</div>
      </div></div>`}
    </div>
  </section>`}var rs=["12–4am","4–8am","8am–12","12–4pm","4–8pm","8pm–12"],ls=["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];function Cn({s:e}){let a=[...e.cravings.map(p=>new Date(p.t)),...e.quits.flatMap(p=>(p.resets||[]).map(u=>Le(u.to)))],o=Array.from({length:7},()=>Array(6).fill(0));a.forEach(p=>{o[(p.getDay()+6)%7][Math.floor(p.getHours()/4)]++});let s=Math.max(1,...o.flat()),n=null;o.forEach((p,u)=>p.forEach((C,k)=>{C&&(!n||C>n.n)&&(n={n:C,w:u,b:k})}));let i={};e.cravings.forEach(p=>(p.triggers||[]).forEach(u=>{i[u]=(i[u]||0)+1})),e.quits.forEach(p=>(p.resets||[]).forEach(u=>(u.triggers||[]).forEach(C=>{i[C]=(i[C]||0)+1})));let r=Object.entries(i).sort((p,u)=>u[1]-p[1]).slice(0,6),d={};a.forEach(p=>{let u=W(p);d[u]=(d[u]||0)+1});let h=ua.map((p,u)=>{let C=Object.entries(e.checkins).filter(([,w])=>w.sleep===u+1),k=C.flatMap(([,w])=>e.quits.map(y=>w[y.id]).filter(y=>typeof y=="number")),m=C.reduce((w,[y])=>w+(d[y]||0),0);return{l:p,i:u,days:C.length,perDay:C.length?m/C.length:0,score:k.length?k.reduce((w,y)=>w+y,0)/k.length:null}}).filter(p=>p.days>0),c=h.length>=2,$=Math.max(0,...h.map(p=>p.perDay)),b=h.reduce((p,u)=>u.perDay>(p?.perDay??0)?u:p,null),l=c?$===0?"No cravings logged on these days yet. Use Craving SOS when one hits and this fills in.":`You had the most cravings after ${["a bad","a poor","an OK","a good","a great"][b.i]} night. ${b.i<=1?"Sleep really does help.":"Keep an eye on it."}`:null;return a.length<3&&!r.length&&!c?null:t`
    ${a.length>=3&&t`<section class="group">
      <h2 class="group-h">When cravings hit</h2>
      <div class="card pad heatmap">
        <div class="heat-grid">
          <span></span>${rs.map(p=>t`<span class="heat-h" key=${p}>${p}</span>`)}
          ${o.map((p,u)=>t`<span class="heat-w" key=${"w"+u}>${ls[u]}</span>${p.map((C,k)=>t`<i key=${u+"-"+k} title=${`${ls[u]} ${rs[k]}: ${C}`}
            style=${`--a:${C?.18+C/s*.82:0}`} class=${C?"on":""}>${C||""}</i>`)}`)}
        </div>
        <p class="tiny muted">${n?`Your toughest time is ${ls[n.w]} ${rs[n.b]}. Plan something for then.`:""} From ${a.length} craving${a.length===1?"":"s"} and slips you logged.</p>
      </div>
    </section>`}

    ${r.length>0&&t`<section class="group">
      <h2 class="group-h">What sets cravings off</h2>
      <div class="card pad bars">
        ${r.map(([p,u])=>t`<div class="bar-row" key=${p}>
          <span class="bar-l">${p}</span>
          <span class="bar-t"><i style="width:${u/r[0][1]*100}%"></i></span>
          <b>${u}</b>
        </div>`)}
        <p class="tiny muted">From Craving SOS and any slips you logged.</p>
      </div>
    </section>`}

    ${c&&t`<section class="group">
      <h2 class="group-h">Sleep and cravings</h2>
      <div class="card sl-card">
        ${h.map(p=>t`<div class="sl-row" key=${p.l} style=${`--c:${pa[p.i]}`}>
          <span class="sl-ic">${Ce({icon:"moon"})?.s()}</span>
          <span class="sl-main">
            <span class="sl-top"><span class="sl-l">${p.l} night</span><span class="sl-v"><b>${+p.perDay.toFixed(1)}</b> craving${p.perDay===1?"":"s"} a day</span></span>
            <span class="sl-bar"><i style=${`width:${$?Math.max(3,p.perDay/$*100):3}%`}></i></span>
            <small>${p.days} day${p.days===1?"":"s"} logged${p.score!=null?` · check-in craving ${+p.score.toFixed(1)}/10`:""}</small>
          </span>
        </div>`)}
        <p class="tiny muted sl-note">${l}</p>
      </div>
    </section>`}`}var ps=()=>{let e=J()?.user?.id;return e?`novum.activity.${e}`:""};function Dn(){try{let e=JSON.parse(localStorage.getItem(ps())||"null");return e&&Array.isArray(e.items)?e:null}catch{return null}}function Va(e){try{ps()&&localStorage.setItem(ps(),JSON.stringify({items:e.items,unread:e.unread,at:Date.now()}))}catch{}}var Ja=()=>{let e=Dn();return e?{items:e.items,unread:e.unread,loaded:!0,cachedAt:e.at}:{items:[],unread:0,loaded:!1}},B=Ja(),_e=new Set,Ke=0,Ge=null,gt=new Set,qe=()=>gt.forEach(e=>e(B));function ae(){return Ge||(B={...B,refreshing:!0},qe(),Ge=(async()=>{try{let e=await na(),a=e.items.filter(o=>!_e.has(o.id));B={...e,items:a,unread:a.filter(o=>!o.read).length,loaded:!0,error:""},Ke=Date.now(),Va(B)}catch(e){B={...B,loaded:!0,error:e.offline?"You’re offline.":"Couldn’t load your activity right now."}}return B={...B,refreshing:!1},Ge=null,qe(),B})(),Ge)}function ni(){B={items:[],unread:0,loaded:!1},Ke=0,Te=null,qe()}function oi(){B=Ja(),Ke=0,Te=null,qe()}var Xa=45e3,wt=null,Za=()=>{document.visibilityState==="visible"&&Date.now()-Ke>5e3&&ae()};function En(){wt||(wt=setInterval(()=>{document.visibilityState==="visible"&&ae()},Xa),document.addEventListener("visibilitychange",Za))}function Mn(){clearInterval(wt),wt=null,document.removeEventListener("visibilitychange",Za)}function ze(){let[e,a]=g(B);return j(()=>(gt.add(a),En(),Date.now()-Ke>Xa&&ae(),()=>{gt.delete(a),gt.size||Mn()}),[]),e}var Te=null,$s=!1;function ii(){let e=ze(),[a,o]=g(null);if(j(()=>{if(!e.loaded||e.error)return;if(Te===null){Te=new Set(e.items.map(r=>r.id));return}let i=e.items.filter(r=>!Te.has(r.id)&&!r.read);e.items.forEach(r=>Te.add(r.id)),i.length&&!$s&&(D(12),o({x:i[0],more:i.length-1,at:Date.now()}))},[e.items]),j(()=>{if(!a)return;let i=setTimeout(()=>o(null),6e3);return()=>clearTimeout(i)},[a]),!a)return null;let{x:s,more:n}=a;return t`<button class="act-pop" key=${a.at} role="status" onClick=${()=>{D(),o(null),rn()}}>
    <${me} a=${s.who.avatar} name=${s.who.firstName} size=${38} />
    <span class="act-pop-t">${on(s)}${n>0&&t` <span class="muted">and ${n} more</span>`}</span>
    <span class="act-pop-x" aria-label="Dismiss" onClick=${i=>{i.stopPropagation(),o(null)}}>${v.plus()}</span>
  </button>`}function en(){let e=ze();return t`<button class="icon-btn bell" aria-label=${`Activity${e.unread?`, ${e.unread} new`:""}`} onClick=${rn}>
    <svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9a6 6 0 1 1 12 0c0 5 2 6.5 2 6.5H4S6 14 6 9"/><path d="M10 19a2 2 0 0 0 4 0"/></svg>
    ${e.unread>0&&t`<i class="bell-dot">${e.unread>9?"9+":e.unread}</i>`}
  </button>`}var cs=(e,a)=>{let o=Math.floor((a-e)/6e4);if(o<1)return"Just now";if(o<60)return`${o}m ago`;let s=Math.floor(o/60);if(s<24)return`${s}h ago`;let n=Math.floor(s/24);return n<7?`${n}d ago`:new Date(e).toLocaleDateString("en-GB",{day:"numeric",month:"short"})},Fn={kind:"water",e:"💧",l:"Watered your garden"},tn=e=>e.data?.kind==="water"?Fn:Ft.find(a=>a.kind===e.data?.kind)||Ft[0],sn={cheer:{ic:"heart",c:"#FF375F",f:"cheers"},buddy_request:{ic:"users",c:"#3B9BFF",f:"requests"},buddy_accepted:{ic:"users",c:"#30D158",f:"requests"},follow:{ic:"userPlus",c:"#BF5AF2",f:"requests"},follow_request:{ic:"userPlus",c:"#BF5AF2",f:"requests"},follow_accepted:{ic:"check",c:"#30D158",f:"requests"},sos:{ic:"lifebuoy",c:"#64D2FF",f:"buddies"},milestone:{ic:"medal",c:"#FFB340",f:"buddies"}},an=e=>e.kind==="milestone"&&e.data?.emoji==="💷";function nn(e){return e.kind==="cheer"&&e.data?.kind==="water"?{ic:"droplet",c:"#5AC8FA"}:an(e)?{ic:"pound",c:"#30D158"}:sn[e.kind]||{ic:"bell",c:"#3B9BFF"}}var Tn=({x:e})=>{let a=nn(e);return t`<i class="act-kind" style=${`--c:${a.c}`} aria-hidden="true">${v[a.ic]()}</i>`};function on(e){let a=t`<b>${e.who.firstName}</b>`;switch(e.kind){case"cheer":{if(e.data?.kind==="water")return t`${a} watered your garden 💧`;let o=tn(e);return t`${a} sent you ${o.e} <i>${o.l.toLowerCase()}</i>`}case"buddy_request":return t`${a} wants to be buddies`;case"buddy_accepted":return t`You and ${a} are now buddies`;case"follow":return t`${a} started following you`;case"follow_request":return t`${a} wants to follow you`;case"follow_accepted":return t`${a} accepted your follow request`;case"sos":return t`${a} was having a craving and asked for support`;case"milestone":return t`${a} hit <b class="act-hl">${e.data.label}</b> ${e.data.quit}`;default:return t`${a}`}}function qn(e){let a=[...new Map(e.map(o=>[o.who.username,o.who.firstName])).values()];return a.length===1?t`<b>${a[0]}</b>`:a.length===2?t`<b>${a[0]}</b> and <b>${a[1]}</b>`:t`<b>${a[0]}</b>, <b>${a[1]}</b> and ${a.length-2} other${a.length===3?"":"s"}`}function Nn(e,a){let o=new Date(a);o.setHours(0,0,0,0);let s=o.getTime();return e>=s?"Today":e>=s-864e5?"Yesterday":e>=s-6*864e5?"This week":"Earlier"}var xn={cheer:1,follow:1};function In(e,a){let o=[];for(let s of e){let n=Nn(s.at,a);(!o.length||o[o.length-1].b!==n)&&o.push({b:n,rows:[]}),o[o.length-1].rows.push(s)}for(let s of o){let n=[],i={};for(let r of s.rows)xn[r.kind]&&s.rows.filter(d=>d.kind===r.kind).length>=2?(i[r.kind]||(i[r.kind]={group:!0,kind:r.kind,id:`g:${s.b}:${r.kind}`,items:[],at:r.at},n.push(i[r.kind])),i[r.kind].items.push(r)):n.push(r);s.rows=n}return o}var On=e=>e.filter(a=>!a.read).length;function He(e){B={...B,items:e,unread:On(e)},Va(B),qe()}var za=4500;function yt(e,a){let o=B.items.filter(r=>e.includes(r.id));if(!o.length)return;e.forEach(r=>_e.add(r)),He(B.items.filter(r=>!e.includes(r.id)));let s=!1,n=!B.items.length&&e.length>1,i=Math.max(...o.map(r=>r.at));F(a,{ms:za,action:{label:"Undo",onClick:()=>{s=!0,e.forEach(r=>_e.delete(r)),He([...B.items,...o].sort((r,d)=>d.at-r.at))}}}),setTimeout(async()=>{if(!s){try{await(n?Yt(null,i):Promise.all(e.map(r=>Yt(r))))}catch(r){e.forEach(d=>_e.delete(d)),He([...B.items,...o].sort((d,h)=>h.at-d.at)),F(r.offline?"You’re offline, so nothing was cleared.":"Couldn’t clear that. Try again.");return}e.forEach(r=>_e.delete(r))}},za+200)}function Ln(){X({title:"Clear all notifications?",text:"This empties Activity on all your devices. Buddy and follow requests still wait for you in Buddies and Profile.",confirm:"Clear all",onConfirm:()=>{D(15),yt(B.items.map(e=>e.id),"All cleared")}})}async function ds(e){let a=B.items.filter(s=>e.includes(s.id));if(!a.length)return;let o=a.every(s=>s.read);D(10),He(B.items.map(s=>e.includes(s.id)?{...s,read:!o}:s));try{await Promise.all(e.map(s=>ia(s,o)))}catch(s){He(B.items.map(n=>e.includes(n.id)?{...n,read:o}:n)),F(s.offline?"You’re offline. Try again when you’re back.":"Couldn’t update that. Try again.")}}var Qa=88;function us({onClear:e,onToggle:a,unread:o,children:s}){let[n,i]=g(0),[r,d]=g(!1),[h,c]=g(!1),$=fe(null),b=fe(0),l=w=>{b.current=w,i(w)},p=()=>{D(12),c(!0),setTimeout(e,260)},u=()=>{l(0),a()},C=w=>{let y=w.touches[0];$.current={x:y.clientX,y:y.clientY,base:b.current,dir:null}},k=w=>{let y=$.current;if(!y)return;let S=w.touches[0],A=S.clientX-y.x,N=S.clientY-y.y;y.dir||(Math.abs(A)>8&&Math.abs(A)>Math.abs(N)?(y.dir="h",d(!0)):Math.abs(N)>8&&(y.dir="v")),y.dir==="h"&&l(Math.max(-220,Math.min(140,y.base+A)))},m=()=>{let w=$.current;$.current=null,d(!1),!(!w||w.dir!=="h")&&(b.current>70?u():b.current<-160?p():l(b.current<-Qa/2?-Qa:0))};return t`<div class="act-swipe ${h?"gone":""} ${n<0||r?"open":""} ${n>0?"right":""}">
    <span class="act-mark ${n>70?"go":""}" aria-hidden="true">${o?"✓ Read":"● Unread"}</span>
    <button class="act-clear" tabindex=${n<0?0:-1} aria-hidden=${n<0?"false":"true"} onClick=${p}>Clear</button>
    <div class="act-slide ${r?"drag":""}" style=${`transform:translateX(${h?-420:n}px)`}
      onTouchStart=${C} onTouchMove=${k} onTouchEnd=${m} onTouchCancel=${m}
      onClickCapture=${w=>{b.current&&(w.stopPropagation(),w.preventDefault(),l(0))}}>
      ${s}
    </div>
  </div>`}var Ua=[{value:"all",label:"All"},{value:"cheers",label:"Cheers"},{value:"requests",label:"Requests"},{value:"buddies",label:"Buddies"}];function rn(){x(e=>t`<${Bn} close=${e} />`,{tall:!0})}function Bn({close:e}){let a=ze(),o=K(6e4),[s,n]=g({}),[i,r]=g("all"),[d,h]=g({});j(()=>($s=!0,()=>{$s=!1}),[]),j(()=>{ae().then(m=>{m.unread&&oa().then(()=>{B={...B,unread:0},qe()}).catch(()=>{})})},[]);let c=async(m,w,y)=>{D(10);try{await w(),n(S=>({...S,[m.id]:y})),F(y),Me()}catch(S){F(S.message),S.queued&&n(A=>({...A,[m.id]:"Will send when you’re back online"}))}},$=a.items.filter(m=>i==="all"||sn[m.kind]?.f===i),b=In($,o),l=m=>s[m.id]?t`<div class="act-done">✓ ${s[m.id]}</div>`:m.kind==="sos"&&m.who.buddy?t`<${Xt} who=${m.who} small class="act-cheers"
        onSent=${(w,y)=>n(S=>({...S,[m.id]:y?"Will send when you’re back online":`Sent ${w.e} ${w.l.toLowerCase()}`}))} />`:m.kind==="cheer"&&m.who.buddy?t`<button class="act-chip" onClick=${()=>c(m,()=>aa(m.who.username,"heart"),`Sent 💙 back to ${m.who.firstName}`)}>💙 Send one back</button>`:(m.kind==="buddy_request"||m.kind==="follow_request")&&m.state&&m.state!=="pending"?m.state==="accepted"?t`<div class="act-done">✓ Accepted</div>`:null:m.kind==="buddy_request"?t`<div class="act-btns">
      <button class="btn btn-primary sm" onClick=${()=>c(m,()=>Pt(m.who.username,!0),`You and ${m.who.firstName} are buddies`)}>Accept</button>
      <button class="btn btn-plain sm" onClick=${()=>c(m,()=>Pt(m.who.username,!1),"Declined")}>Decline</button></div>`:m.kind==="follow_request"?t`<div class="act-btns">
      <button class="btn btn-primary sm" onClick=${()=>c(m,()=>Wt(m.who.username,!0),`${m.who.firstName} can now see your profile`)}>Accept</button>
      <button class="btn btn-plain sm" onClick=${()=>c(m,()=>Wt(m.who.username,!1),"Declined")}>Decline</button></div>`:null,p=m=>t`<div class="act-item ${m.read?"":"new"}">
    <button class="act-av" aria-label=${`Open ${m.who.firstName}’s profile`} onClick=${()=>Zt(m.who.username)}>
      <${me} a=${m.who.avatar} name=${m.who.firstName} size=${44} />
      <${Tn} x=${m} />
    </button>
    <div class="act-main">
      <div class="act-t">${on(m)}</div>
      ${l(m)}
    </div>
    <span class="act-side"><span class="act-when">${cs(m.at,o)}</span>${!m.read&&t`<i class="act-dot" aria-label="New"></i>`}</span>
  </div>`,u=m=>{let w=an(m);return t`<div class="act-ms-card ${w?"money":""} ${m.read?"":"new"}">
      <span class="ms-confetti" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i></span>
      <div class="ms-top">
        <button class="act-av" aria-label=${`Open ${m.who.firstName}’s profile`} onClick=${()=>Zt(m.who.username)}><${me} a=${m.who.avatar} name=${m.who.firstName} size=${36} /></button>
        <span class="ms-who"><b>${m.who.firstName}</b> hit a milestone</span>
        <span class="act-side act-side-in"><span class="act-when">${cs(m.at,o)}</span>${!m.read&&t`<i class="act-dot" aria-label="New"></i>`}</span>
      </div>
      <div class="ms-ic" style=${`--c:${nn(m).c}`} aria-hidden="true">${w?v.pound():v.medal()}</div>
      <div class="ms-big">${m.data.label}</div>
      <div class="ms-sub">${m.data.quit}</div>
      ${s[m.id]?t`<div class="act-done">✓ ${s[m.id]}</div>`:m.who.buddy&&t`<${Xt} who=${m.who} small class="ms-cheers"
          onSent=${(y,S)=>n(A=>({...A,[m.id]:S?"Will send when you’re back online":`Sent ${y.e} ${y.l.toLowerCase()}`}))} />`}
    </div>`},C=m=>{let w=d[m.id],y=m.items.some(A=>!A.read),S=[...new Set(m.items.map(A=>m.kind==="cheer"?tn(A).e:"👤"))].slice(0,3).join("");return t`<div class="act-group-row">
      <button class="act-item act-stack ${y?"new":""} ${w?"open":""}" aria-expanded=${!!w} onClick=${()=>{D(),h(A=>({...A,[m.id]:!A[m.id]}))}}>
        <span class="stack-avs" aria-hidden="true">${[...new Map(m.items.map(A=>[A.who.username,A])).values()].slice(0,3).map((A,N)=>t`<span class="stack-av" key=${A.id} style=${`z-index:${3-N}`}><${me} a=${A.who.avatar} name=${A.who.firstName} size=${34} /></span>`)}</span>
        <span class="act-main">
          <span class="act-t">${qn(m.items)} ${m.kind==="cheer"?t`sent you ${m.items.length} cheers ${S}`:t`started following you`}</span>
          <span class="act-more">${w?"Hide":`Show all ${m.items.length}`}${v.chevron()}</span>
        </span>
        <span class="act-side"><span class="act-when">${cs(m.items[0].at,o)}</span>${y&&t`<i class="act-dot" aria-label="New"></i>`}</span>
      </button>
      ${w&&t`<div class="stack-list">${m.items.map(A=>t`<${us} key=${A.id} unread=${!A.read} onClear=${()=>yt([A.id],"Cleared")} onToggle=${()=>ds([A.id])}>${p(A)}<//>`)}</div>`}
    </div>`},k=m=>m.rows.reduce((w,y)=>w+(y.group?y.items.filter(S=>!S.read).length:y.read?0:1),0);return t`
    <${M} title="Activity"
      left=${a.items.length>0?t`<button class="link act-clear-all" onClick=${Ln}>Clear all</button>`:null}
      right=${t`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body act-sheet">
      ${a.items.length>0&&t`<div class="act-filter"><${H} small options=${Ua} value=${i} onChange=${r} /></div>`}
      ${a.error&&a.items.length>0&&t`<div class="act-stale" role="status">
        <span class="act-stale-t">${v.wifiOff()} ${a.error==="You’re offline."?"You’re offline.":"Couldn’t refresh."} Showing your last update.</span>
        <button class="link sm" disabled=${a.refreshing} onClick=${()=>{D(),ae()}}>${a.refreshing?"Trying…":"Try again"}</button>
      </div>`}
      ${a.loaded?a.error&&a.items.length===0?t`<div class="card act-empty"><div class="act-empty-ic" style="--c:#FF9F0A">${v.wifiOff()}</div><b>${a.error}</b><p class="muted">Your cheers and requests are safe. They’ll show up once Renuvia can reach the server.</p><button class="btn btn-tinted sm mt12" disabled=${a.refreshing} onClick=${()=>{D(),ae()}}>${a.refreshing?"Trying…":"Try again"}</button></div>`:a.items.length===0?t`<div class="card act-empty"><div class="act-empty-ic" style="--c:#3B9BFF">${v.bell()}</div><b>You’re all caught up</b><p class="muted">Cheers, requests and your buddies’ milestones will show up here.</p></div>`:$.length===0?t`<div class="card act-empty sm"><b>Nothing here</b><p class="muted">No ${Ua.find(m=>m.value===i).label.toLowerCase()} in the last 60 days.</p></div>`:b.map(m=>t`<section class="act-group" key=${m.b}>
          <h3 class="act-gh"><span>${m.b}</span>${k(m)>0&&t`<small>${k(m)} new</small>`}</h3>
          <div class="act-card">
            ${m.rows.map(w=>w.group?t`<${us} key=${w.id} unread=${w.items.some(y=>!y.read)} onClear=${()=>yt(w.items.map(y=>y.id),`Cleared ${w.items.length}`)} onToggle=${()=>ds(w.items.map(y=>y.id))}>${C(w)}<//>`:t`<${us} key=${w.id} unread=${!w.read} onClear=${()=>yt([w.id],"Cleared")} onToggle=${()=>ds([w.id])}>${w.kind==="milestone"?u(w):p(w)}<//>`)}
          </div>
        </section>`):t`<${ot} rows=${5} avatar />`}
      ${a.items.length>0&&t`<p class="muted center tiny act-foot">Swipe left to clear, right to mark as read or unread. Kept for 60 days.</p>`}
    </div>`}var Ne=[{tab:"home",e:"🏠",t:"Home",d:"Your streaks, money saved and what your body is doing right now. Craving? The big “Tap here” button gives you five minutes of guided breathing. The 🔔 at the top shows cheers from buddies."},{tab:"checkin",e:"✍️",t:"Check-in",d:"Twenty seconds a day: mood, cravings and sleep. The red dot means you haven’t checked in yet today. It’s how Renuvia spots your patterns."},{tab:"bot",e:"💬",t:"Renu",d:"Your AI coach, in the middle of the bar. Ask about cravings, workouts, sleep or habits: it knows your progress. Tap its face to make it yours: how it talks, what it focuses on and how it looks."},{tab:"fitness",e:"🏋️",t:"Fitness",d:"Log workouts set by set, follow a starter plan, and keep your goals and habits here too."},{tab:"profile",e:"🤝",t:"Profile",d:"Your Progress is here: charts, Rewind and craving patterns. Add buddies by username, choose what they see, set up notifications and change your avatar. Quitting is easier together."}],hs=new Set,ms=!1;function ln(){ms=!0,hs.forEach(e=>e(!0))}function di({s:e,go:a}){let[o,s]=g(!e.tourDone||ms),[n,i]=g(0),[r,d]=g(null);if(j(()=>{let l=p=>{i(0),s(p)};return hs.add(l),()=>hs.delete(l)},[]),j(()=>{o&&a(Ne[n].tab,{quiet:!0})},[o,n]),ws(()=>{if(!o){document.documentElement.classList.remove("touring");return}document.documentElement.classList.add("touring");let l=()=>{let p=document.querySelector(`.tabbar .tab[data-tab="${Ne[n].tab}"]`);if(p){let u=p.getBoundingClientRect();d(u.left+u.width/2)}};return l(),window.addEventListener("resize",l),()=>{window.removeEventListener("resize",l),document.documentElement.classList.remove("touring")}},[o,n]),!o)return null;let h=Ne[n],c=n===Ne.length-1,$=()=>{D(15),ms=!1,s(!1),a("home",{quiet:!0}),I().tourDone||R(l=>{l.tourDone=!0})},b=()=>{D(),c?$():i(n+1)};return t`<div class="tour" role="dialog" aria-modal="true" aria-label="Renuvia tour">
    <div class="tour-dim" onClick=${b}></div>
    <div class="tour-card" key=${n}>
      <div class="tour-top"><span class="tour-e">${h.e}</span><span class="tour-step">${n+1} of ${Ne.length}</span>
        ${!c&&t`<button class="link sm tour-skip" onClick=${$}>Skip</button>`}</div>
      <h3 class="tour-t">${h.t}</h3>
      <p class="tour-d">${h.d}</p>
      <div class="tour-foot">
        <div class="tour-dots">${Ne.map((l,p)=>t`<i class=${p===n?"on":""}></i>`)}</div>
        <div class="tour-btns">
          ${n>0&&t`<button class="btn btn-plain sm" onClick=${()=>{D(),i(n-1)}}>Back</button>`}
          <button class="btn btn-primary sm" onClick=${b}>${c?"Let’s go":"Next"}</button>
        </div>
      </div>
    </div>
    ${r!=null&&t`<i class="tour-arrow" key=${"a"+n} style=${`left:${r}px`}></i>`}
  </div>`}function gi({s:e}){let[a,o]=g("active"),n=e.goals.map(i=>({g:i,p:$e(i,e)})).filter(({p:i})=>a==="done"?i.pct>=1:a==="active"?i.pct<1:!0);return t`
    <button class="card ny-mini tap" onClick=${kt}>
      <span class="ny-mini-y">2027</span>
      <span class="row-main"><span class="row-title">New Year ideas</span><span class="row-sub">Ready-made goals, added in a tap</span></span>
      <span class="row-chev">${v.chevron()}</span>
    </button>

    ${e.goals.length===0?t`<${nt} icon=${v.goals()} color="#3B9BFF" title="No goals yet"
        text="Set goals for 2027 or any date. Habits you tick daily, targets you work towards, and one-off milestones."
        action=${t`<div class="empty-actions"><button class="btn btn-primary" onClick=${kt}>Browse ideas</button>
          <button class="btn btn-tinted" onClick=${()=>bs()}>Create your own</button></div>`} />`:t`
      <div class="pad-x mb12"><${H} options=${[{value:"active",label:"Active"},{value:"done",label:"Complete"},{value:"all",label:"All"}]} value=${a} onChange=${o} /></div>
      ${n.length===0&&t`<p class="muted center pad">${a==="done"?"Nothing complete yet. You’ll get there.":"Everything’s complete. Time for a new goal?"}</p>`}
      ${ye.map(i=>{let r=n.filter(({g:d})=>d.category===i.id);return r.length?t`<${E} key=${i.id} header=${i.label}>
          ${r.map(({g:d,p:h})=>t`<${Rn} key=${d.id} g=${d} p=${h} />`)}
        <//>`:null})}`}`}function Rn({g:e,p:a}){let o=(e.ticks||[]).includes(W());return t`<div class="row tap goal-row" role="button" tabindex="0" onClick=${()=>cn(e.id)}>
    <${he} pct=${a.pct} size=${46} stroke=${5} color=${e.color}><span class="ring-emoji ring-gi" style=${`color:${e.color}`}><${de} g=${e} /></span><//>
    <span class="row-main">
      <span class="row-title">${e.name}</span>
      <span class="row-sub">${Lt(e)?`Counts from ${z(st(e).start,{day:"numeric",month:"short"})}`:a.label} · ${Kt(e)}</span>
    </span>
    ${e.type==="habit"?t`<button class="tick ${o?"on":""}" style="--c:${e.color}" aria-pressed=${o} aria-label="Done today"
          onClick=${s=>{s.stopPropagation(),De(e.id)}}>${v.check()}</button>`:t`<span class="row-detail">${Math.round(a.pct*100)}%</span><span class="row-chev">${v.chevron()}</span>`}
  </div>`}function cn(e){x(a=>t`<${Pn} id=${e} close=${a} />`,{tall:!0})}function Pn({id:e,close:a}){let o=I(),s=o.goals.find(l=>l.id===e),[n,i]=g("");if(!s)return t`<${M} title="Goal" right=${t`<button class="link b" onClick=${a}>Done</button>`} />`;let r=$e(s,o),d=Cs(s.category),h=W(),c=()=>X({title:"Delete goal",text:`Delete “${s.name}”? Its history will be removed too.`,confirm:"Delete goal",onConfirm:()=>{a(),R(l=>{l.goals=l.goals.filter(p=>p.id!==e)}),F("Goal deleted")}}),$=()=>{let l=parseFloat(n);Number.isNaN(l)||(D(12),R(p=>{let u=p.goals.find(C=>C.id===e);u.entries=[...u.entries||[],{id:le(),date:h,value:l}]}),i(""))},b=null;if(s.type==="habit"){let l=(s.ticks||[]).includes(h),p=Se(s),u=_s(s),C=u.filter(y=>y.done).length,k=Ns(new Date),m=Array.from({length:12},(y,S)=>oe(k,-7*(11-S))),w=new Set(s.ticks||[]);b=t`
      <button class="btn block big ${l?"btn-done":"btn-primary"}" style="--c:${s.color}" onClick=${()=>De(e)}>
        ${l?t`${v.check()} Done today`:"Mark done today"}</button>
      <div class="stats3">
        <div><b>${p.value}</b><span>${p.unit} streak</span></div>
        ${s.perWeek>=7?t`<div><b>${Gs(s)}</b><span>best streak</span></div>`:t`<div><b>${C}/${s.perWeek}</b><span>this week</span></div>`}
        <div><b>${(s.ticks||[]).length}</b><span>total</span></div>
      </div>
      <div class="card pad">
        <div class="mini-h">This week</div>
        <div class="weekdots">${u.map((y,S)=>t`<button class="wd ${y.done?"on":""} ${y.key===h?"today":""}" style="--c:${s.color}"
          disabled=${y.key>h} onClick=${()=>De(e,y.key)}><span>${"MTWTFSS"[S]}</span><i>${y.done?v.check():""}</i></button>`)}</div>
        <div class="mini-h mt16">Last 12 weeks</div>
        <div class="heat" style="--c:${s.color}">
          ${m.map(y=>t`<div class="heat-col">${Array.from({length:7},(S,A)=>{let N=W(oe(y,A));return t`<i class="${w.has(N)?"on":""} ${N>h?"future":""}" title=${z(N)}></i>`})}</div>`)}
        </div>
      </div>`}else if(s.type==="numeric"&&s.auto==="money")b=t`<div class="card pad info">💷 This goal fills itself from your quit counters. Every hour you stay quit adds to it, counting from ${z(st(s).start)}.</div>`;else if(s.type==="numeric"&&s.auto==="weight")b=t`<div class="card pad info">⚖️ Uses the latest weight from your Profile.</div>
      <button class="btn btn-tinted block" onClick=${vs}>Log weight</button>`;else if(s.type==="numeric"){let l=[...s.entries||[]].reverse();b=t`
      <div class="card entry-add">
        <input type="number" inputmode="decimal" step="any" placeholder=${s.mode==="level"?`New value${s.unit?" ("+s.unit+")":""}`:s.unit==="£"?"Amount you saved (£)":`Add amount${s.unit?" ("+s.unit+")":""}`}
          value=${n} onInput=${p=>i(p.target.value)} onKeyDown=${p=>p.key==="Enter"&&$()} />
        <button class="btn btn-primary sm" disabled=${n===""} onClick=${$}>${s.mode==="level"?"Log":"Add"}</button>
      </div>
      ${l.length>0&&t`<${E} header="History">
        ${l.slice(0,30).map(p=>t`<div class="row" key=${p.id}>
          <span class="row-main"><span class="row-title">${s.mode==="level"?"":"+"}${p.value}${s.unit?" "+s.unit:""}</span><span class="row-sub">${z(p.date)}</span></span>
          <button class="icon-btn muted" aria-label="Delete entry" onClick=${()=>R(u=>{let C=u.goals.find(k=>k.id===e);C.entries=C.entries.filter(k=>k.id!==p.id)})}>${v.trash()}</button>
        </div>`)}
      <//>`}`}else if(s.type==="quit"){let l=o.quits.find(p=>p.id===s.quitId)||o.quits[0];b=t`<div class="card pad info">${l.emoji} Linked to your ${l.label.toLowerCase()} counter. Every day you stay ${l.label} free ${s.period==="2027"?`from ${z(Hs(s,l))} to the end of 2027 `:""}fills this ring, including the days before you added this goal.</div>`}else b=t`<button class="btn block big ${s.done?"btn-done":"btn-primary"}" style="--c:${s.color}"
      onClick=${()=>{D(15),R(l=>{let p=l.goals.find(u=>u.id===e);p.done=!p.done,p.doneDate=p.done?h:null}),s.done||F("Milestone complete 🎉")}}>
      ${s.done?t`${v.check()} Completed`:"Mark as complete"}</button>`;return t`
    <${M} left=${t`<button class="link" onClick=${()=>bs(s)}>Edit</button>`}
      right=${t`<button class="link b" onClick=${a}>Done</button>`} />
    <div class="sheet-body">
      <div class="detail-hero">
        <${he} pct=${r.pct} size=${168} stroke=${18} color=${s.color}>
          <div class="dh-in"><span class="dh-e dh-gi" style=${`color:${s.color}`}><${de} g=${s} /></span><b>${Math.round(r.pct*100)}%</b></div>
        <//>
        <h2 class="dh-name">${s.name}</h2>
        <div class="dh-label">${r.label} <span class="muted">${r.sub}</span></div>
        ${Lt(s)&&t`<div class="dh-note">Counts from ${z(st(s).start)}. Ticks before then still build your streak.</div>`}
        <div class="chips"><span class="chip" style="--c:${d.color}">${d.label}</span><span class="chip">${lt(s)}</span><span class="chip">${Kt(s)}</span></div>
      </div>
      ${b}
      <button class="btn btn-plain danger block mt16" onClick=${c}>Delete goal</button>
    </div>`}function bs(e){x(a=>t`<${Wn} goal=${e} close=${a} />`,{tall:!0})}function Wn({goal:e={},close:a}){let o=!!e.id,[s,n]=g(()=>({name:"",icon:"target",emoji:"🎯",color:"#3B9BFF",category:"habits",type:"habit",perWeek:7,remindAt:"",period:"2027",end:"2027-12-31",mode:"sum",auto:"",unit:"",target:"",startValue:"",quitId:I().quits[0]?.id||"",...e})),i=l=>n(p=>({...p,...l})),r=I(),d=s.auto==="weight"?"weight":s.mode==="level"?"level":s.unit==="£"?"money":"sum",h=l=>i(l==="money"?{auto:"",unit:"£",mode:"sum"}:l==="weight"?{auto:"weight",unit:"kg",mode:"level",startValue:s.startValue===""?+(ke(r.profile)||0).toFixed(1):s.startValue}:{auto:"",mode:l,unit:s.auto||s.unit==="£"?"":s.unit}),c=s.type!=="numeric"||s.target!==""&&!Number.isNaN(parseFloat(s.target)),$=s.name.trim()&&c&&(s.period==="2027"||s.end),b=()=>{if(!$)return;D(15);let l={...s,name:s.name.trim(),target:s.target===""?"":parseFloat(s.target),startValue:s.startValue===""?"":parseFloat(s.startValue)};R(p=>{if(o){let u=p.goals.findIndex(C=>C.id===e.id);u>=0&&(p.goals[u]={...p.goals[u],...l})}else p.goals.push({ticks:[],entries:[],...l,id:le(),start:W(),createdAt:new Date().toISOString()})}),a(),F(o?"Goal updated":"Goal added")};return t`
    <${M} title=${o?"Edit goal":"New goal"}
      left=${t`<button class="link" onClick=${a}>Cancel</button>`}
      right=${t`<button class="link b" disabled=${!$} onClick=${b}>${o?"Save":"Add"}</button>`} />
    <div class="sheet-body">
      <div class="editor-hero">
        <div class="eh-icon" style="background:${s.color}"><${de} g=${s} /></div>
        <input class="eh-name" placeholder="Goal name" value=${s.name} onInput=${l=>i({name:l.target.value})} maxlength="60" />
      </div>

      <${E} header="Icon">
        <div class="icon-grid" style=${`--c:${s.color}`}>${ca.map(l=>t`<button key=${l.k} class="gi-btn ${Ce(s)?.k===l.k?"on":""}" aria-label=${l.l} aria-pressed=${Ce(s)?.k===l.k} onClick=${()=>{D(),i({icon:l.k,emoji:l.e})}}>${l.s()}</button>`)}</div>
      <//>
      <${E} header="Colour">
        <div class="swatches">${As.map(l=>t`<button class="sw ${s.color===l?"on":""}" style="--c:${l}" aria-label=${l} onClick=${()=>{D(),i({color:l})}}></button>`)}</div>
      <//>
      <${E} header="Category">
        <div class="chip-row">${ye.map(l=>t`<button class="chip big ${s.category===l.id?"on":""}" style="--c:${l.color}" onClick=${()=>{D(),i({category:l.id})}}>${l.label}</button>`)}</div>
      <//>

      <${E} header="Type" footer=${{habit:"Tick it off on the days you do it. Builds a streak.",numeric:"Work towards a number, like km run, money saved or a weight.",milestone:"A one-off achievement you mark as done.",quit:"Fills automatically every day you stay quit."}[s.type]}>
        <div class="pad"><${H} options=${[{value:"habit",label:"Habit"},{value:"numeric",label:"Target"},{value:"milestone",label:"Milestone"},...I().quits.length?[{value:"quit",label:"Stay quit"}]:[]]}
          value=${s.type} onChange=${l=>i({type:l})} /></div>
        ${s.type==="habit"&&t`<div class="row stepper-row">
          <span class="row-main"><span class="row-title">How often</span><span class="row-sub stepper-v">${s.perWeek>=7?"Every day":`${s.perWeek}× a week`}</span></span>
          <div class="stepper" role="group" aria-label="How often">
            <button type="button" disabled=${s.perWeek<=1} onClick=${()=>{D(),i({perWeek:Math.max(1,s.perWeek-1)})}} aria-label="Less often"><svg viewBox="0 0 24 24"><path d="M6 12h12"/></svg></button>
            <i></i>
            <button type="button" disabled=${s.perWeek>=7} onClick=${()=>{D(),i({perWeek:Math.min(7,s.perWeek+1)})}} aria-label="More often"><svg viewBox="0 0 24 24"><path d="M12 6v12M6 12h12"/></svg></button>
          </div>
        </div>`}
        ${s.type==="habit"&&t`<div class="row">
          <span class="row-main"><span class="row-title">Reminder</span>
            <span class="row-sub">${s.remindAt?s.perWeek>=7?"Every day, unless it’s ticked":"Only on days you still need it":"A nudge at a time you choose"}</span></span>
          ${s.remindAt&&t`<input type="time" class="time-in" value=${s.remindAt} onChange=${l=>l.target.value&&i({remindAt:l.target.value})} />`}
          <${se} on=${!!s.remindAt} label="Reminder" onChange=${l=>i({remindAt:l?"18:00":""})} />
        </div>`}
        ${s.type==="numeric"&&t`
          <div class="pad"><${H} small options=${[{value:"sum",label:"Add up"},{value:"level",label:"Reach"},{value:"money",label:"£ Saved"},{value:"weight",label:"Weight"}]}
            value=${d} onChange=${h} /></div>
          ${!s.auto&&d!=="money"&&t`<${P} label="Unit"><input placeholder="km, books, hours…" value=${s.unit} onInput=${l=>i({unit:l.target.value})} /><//>`}
          ${(d==="level"||d==="weight")&&t`<${P} label="Starting at"><input type="number" inputmode="decimal" step="any" placeholder="0" value=${s.startValue} onInput=${l=>i({startValue:l.target.value})} /><//>`}
          <${P} label="Target"><input type="number" inputmode="decimal" step="any" placeholder=${d==="money"?"1000":"100"} value=${s.target} onInput=${l=>i({target:l.target.value})} /><//>
`}
        ${s.type==="quit"&&t`<div class="pad"><${H} options=${r.quits.map(l=>({value:l.id,label:`${l.emoji} ${l.label}`}))} value=${s.quitId} onChange=${l=>i({quitId:l})} /></div>`}
      <//>

      <${E} header="Deadline">
        <div class="pad"><${H} options=${[{value:"2027",label:"Until end of 2027"},{value:"date",label:"Pick a date"}]} value=${s.period} onChange=${l=>i({period:l})} /></div>
        ${s.period==="date"&&t`<${P} label="Finish by"><input type="date" value=${s.end} min=${W()} onInput=${l=>i({end:l.target.value})} /><//>`}
      <//>
      <button class="btn btn-primary block big" disabled=${!$} onClick=${b}>${o?v.check():v.plus()} ${o?"Save changes":"Add goal"}</button>
    </div>`}function kt(){x(e=>t`<${Yn} close=${e} />`,{tall:!0})}function Yn({close:e}){let a=I(),o=Math.ceil((Ae-Date.now())/G),s=new Set(a.goals.map(d=>d.preset).filter(Boolean)),n=d=>{D(15),R(h=>h.goals.push({ticks:[],entries:[],...d.make(h),preset:d.key,id:le(),start:W(),createdAt:new Date().toISOString()})),F("Added to your goals")},i=d=>{let h=I().goals.find($=>$.preset===d.key);if(!h)return;let c=()=>{D(10),R($=>{$.goals=$.goals.filter(b=>b.preset!==d.key)}),F("Removed from your goals")};(h.ticks||[]).length||(h.entries||[]).length||h.done?X({title:"Remove goal",text:`Remove “${h.name}”? Its progress so far will be deleted.`,confirm:"Remove",onConfirm:c}):c()},r=d=>d.type==="habit"?`${d.perWeek>=7?"Daily":d.perWeek+"× a week"} habit`:d.type==="numeric"?d.unit==="£"?`Log what you save · target £${Number(d.target).toLocaleString("en-GB")}`:d.auto==="weight"?`Target ${d.target} kg · edit to suit you`:`Target · ${d.target} ${d.unit}`:d.type==="quit"?"Linked to your quit counter":"One-off milestone";return t`
    <${M} right=${t`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body">
      <div class="ny-hero">
        <div class="ny-year xl">2027</div>
        <div class="ny-t">A new standard.</div>
        <p class="muted">${o>0?`${o} days until 1 January. `:""}Tap <b>+</b> to add a goal as it is (tap the tick to remove it), or tap a goal to change it first.</p>
      </div>
      ${ye.map(d=>{let h=[...Ds(a),...Es].filter(c=>c.make(a).category===d.id);return h.length?t`<${E} key=${d.id} header=${d.label}>
          ${h.map(c=>{let $=c.make(a),b=s.has(c.key),l=a.goals.find(p=>p.preset===c.key);return t`<div class="row tap" key=${c.key} role="button" onClick=${()=>l?cn(l.id):bs({...$,preset:c.key})}>
              <span class="row-ic tinted" style=${`--c:${$.color}`}><${de} g=${$} /></span>
              <span class="row-main"><span class="row-title">${$.name}</span><span class="row-sub">${r($)}</span></span>
              <button class="add-pill ${b?"on":""}" aria-pressed=${b} aria-label=${b?`Remove ${$.name}`:`Add ${$.name}`}
                onClick=${p=>{p.stopPropagation(),b?i(c):n(c)}}>${b?v.check():v.plus()}</button>
            </div>`})}
        <//>`:null})}
    </div>`}var St=e=>{let a=e.trim();return a&&a[0].toUpperCase()+a.slice(1)},fs=["✨","🍄","❄️","💊","💉","🌿","🍃","💨","🚬","🍺","🍷","🥃","🎰","🎲","📱","🎮","💻","☕","🥤","⚡","🍫","🍬","🍔","🛒","💳","🔞","🧠","🔥","🚫","🌱"],jn=["#3B9BFF","#5AC8FA","#30D158","#A2D96A","#FFD60A","#FF9F0A","#FF453A","#FF375F","#BF5AF2","#AC8E68"];function dn({emoji:e,color:a,onEmoji:o,onColor:s}){let n=fs.includes(e)?fs:[e,...fs];return t`<div class="ql">
    <div class="ql-grid" role="radiogroup" aria-label="Icon">
      ${n.map(i=>t`<button key=${i} role="radio" aria-checked=${i===e} class="ql-e ${i===e?"on":""}" style="--c:${a}" onClick=${()=>{D(6),o(i)}}>${i}</button>`)}
    </div>
    <div class="ql-cols" role="radiogroup" aria-label="Colour">
      ${jn.map(i=>t`<button key=${i} role="radio" aria-checked=${i===a} aria-label=${i} class="ql-c ${i===a?"on":""}" style="--c:${i}" onClick=${()=>{D(6),s(i)}}></button>`)}
    </div>
  </div>`}function Qe(){x(e=>t`<${Gn} close=${e} />`,{tall:!0})}function Gn({close:e}){let a=I(),o=new Set(a.quits.map(A=>A.kind)),s=ge.filter(A=>A.custom||!o.has(A.kind)),[n,i]=g(null),[r,d]=g(""),[h,c]=g(Be(new Date)),[$,b]=g(""),[l,p]=g("month"),[u,C]=g("✨"),[k,m]=g("#5AC8FA"),w=n?ks(n):null,y=n&&h&&(n!=="other"||r.trim()),S=()=>{D(15),R(A=>A.quits.push({id:n==="other"&&o.has("other")?`other-${le()}`:n,kind:n,label:n==="other"?St(r).slice(0,24):w.label,emoji:n==="other"?u:w.emoji,color:n==="other"?k:w.color,start:h,monthly:Nt(parseFloat($)||0,l),costPer:l,best:0,resets:[]})),e(),F(`${n==="other"?St(r):w.label} added`)};return t`
    <${M} title="Add something to quit" left=${t`<button class="link" onClick=${e}>Cancel</button>`} right=${t`<button class="link b" disabled=${!y} onClick=${S}>Add</button>`} />
    <div class="sheet-body">
      <div class="pick-grid">
        ${s.map(A=>t`<button class="pick ${n===A.kind?"on":""}" style="--c:${A.color}" onClick=${()=>{D(),i(A.kind)}}>
          <span class="pick-e">${A.emoji}</span><span class="pick-l">${A.label}</span><span class="pick-tick">${v.check()}</span></button>`)}
      </div>
      ${n&&t`
        <${E} header="Details" footer="Quitting soon? Pick a future date and Renuvia will count down to it.">
          ${n==="other"&&t`<${P} label="What is it?"><input placeholder="e.g. Mushrooms, cocaine, social media" autocapitalize="sentences" maxlength="24" value=${r} onInput=${A=>d(A.target.value)} /><//>`}
          <${P} label="Quit at"><input type="datetime-local" value=${h} onInput=${A=>c(A.target.value)} /><//>
          <${zt} value=${$} per=${l} onValue=${b} onPer=${p} />
        <//>
        ${n==="other"&&t`<${E} header="Icon and colour" footer="You can change these later in Edit details.">
          <${dn} emoji=${u} color=${k} onEmoji=${C} onColor=${m} />
        <//>`}
        <button class="btn btn-primary block big" disabled=${!y} onClick=${S}>Add</button>`}
    </div>`}function Ue(e){x(a=>t`<${Hn} id=${e} close=${a} />`,{tall:!0})}function _n(e){x(a=>t`<${Kn} id=${e} close=${a} />`,{tall:!0})}function Hn({id:e,close:a}){let[o,s]=g(I());j(()=>ce(s),[]);let n=K(3e4),i=o.quits.find(u=>u.id===e);if(!i)return t`<${M} title="Removed" right=${t`<button class="link b" onClick=${a}>Done</button>`} />`;let r=L(i,n),d=r/G,h=Q(i).getTime()>n,c=it(d),$=Math.max(i.best||0,r),b=V(i,r),l=Math.floor(r%G/36e5),p=(u,C,k)=>t`<button class="qv-act" onClick=${k}><span style=${`--c:${i.color}`}>${u}</span><small>${C}</small></button>`;return t`
    <${M} title=${`${i.emoji} ${i.label}`} right=${t`<button class="link b" onClick=${a}>Done</button>`} />
    <div class="sheet-body">
      <div class="qv-hero" style=${`--c:${i.color}`}>
        <${he} pct=${h?0:c.pct} size=${188} stroke=${14} color=${i.color}>
          <div class="qv-in">
            ${h?t`<b>${ue(-d)}</b><span>until you start</span>`:t`<b>${Math.floor(d)}</b><span>${Math.floor(d)===1?"day":"days"} free</span><small>+ ${l} hr${l===1?"":"s"}</small>`}
          </div>
        <//>
        ${!h&&c.next&&t`<p class="qv-next">${ue(c.next.days-d)} to <b>${c.next.label}</b></p>`}
      </div>
      <div class="qv-stats">
        <div><b>${Math.floor($/G)}</b><span>best run</span></div>
        <div><b>${Y(b,0)}</b><span>saved</span></div>
        <div><b>${(i.resets||[]).length}</b><span>restart${(i.resets||[]).length===1?"":"s"}</span></div>
      </div>
      ${(i.resets||[]).length>0&&i.monthly>0&&t`<p class="muted center tiny">Saved overall, slips included: <b>${Y(Ys(i),0)}</b></p>`}
      <div class="qv-acts">
        ${!h&&p(v.share(),"Share",()=>ut(dt([i],d,b)))}
        ${te(i)&&p(v.pulse(),"Timeline",()=>Ve(e))}
        ${!h&&p(v.undo(),"I slipped",()=>{a(),setTimeout(()=>gs(e),350)})}
      </div>
      <button class="card qv-edit tap" onClick=${()=>_n(e)}>
        <span class="row-main"><span class="row-title">Edit details</span>
          <span class="row-sub">Quit ${z(Q(i),{day:"numeric",month:"short"})} · ${Rs(i)} · ${pe(i)} min a day</span></span>
        <span class="row-chev">${v.chevron()}</span>
      </button>
    </div>`}function Kn({id:e,close:a}){let s=I().quits.find(_=>_.id===e),[n,i]=g(s?.start||""),[r,d]=g(Bs(s)),[h,c]=g(s?.costPer||"month"),[$,b]=g(String(s?pe(s):20)),[l,p]=g(s?.emoji||"✨"),[u,C]=g(s?.color||"#5AC8FA"),[k,m]=g(s?.label||"");if(!s)return t`<${M} title="Removed" right=${t`<button class="link b" onClick=${a}>Done</button>`} />`;let w=Be(oe(new Date,60)),y=s.kind==="other",S=n&&!Number.isNaN(Le(n).getTime())&&n<=w&&!(parseFloat(r)<0)&&(!y||k.trim()),A=()=>{S&&(D(12),R(_=>{let U=_.quits.find(q=>q.id===e);U.start=n,U.emoji=l,U.color=u,y&&(U.label=St(k).slice(0,24)),U.monthly=Nt(parseFloat(r)||0,h),U.costPer=h;let f=parseFloat($);Number.isFinite(f)&&f>=0&&(U.minutes=Math.min(1440,f))}),a())},N=()=>X({title:`Remove ${s.label}`,danger:!0,text:`This removes the ${s.label.toLowerCase()} counter, its milestones and its money tracking. Check-ins and goals stay.`,confirm:"Remove",onConfirm:()=>{Re(),R(_=>{_.quits=_.quits.filter(U=>U.id!==e)}),F(`${s.label} removed`)}});return t`
    <${M} title="Edit details" left=${t`<button class="link" onClick=${a}>Cancel</button>`} right=${t`<button class="link b" disabled=${!S} onClick=${A}>Save</button>`} />
    <div class="sheet-body">
      <div class="ql-hero"><span class="ql-big" style="--c:${u}">${l}</span><b>${y&&St(k)||s.label}</b></div>
      ${y&&t`<${E} header="Name"><${P} label="What is it?"><input autocapitalize="sentences" maxlength="24" value=${k} onInput=${_=>m(_.target.value)} /><//><//>`}
      <${E} header="Icon and colour">
        <${dn} emoji=${l} color=${u} onEmoji=${p} onColor=${C} />
      <//>
      <${E} header="Quit date and time" footer="Quitting soon? You can pick a date up to 60 days ahead.">
        <${P} label="Quit at"><input type="datetime-local" value=${n} max=${w} onInput=${_=>i(_.target.value)} /><//>
      <//>
      <${E} header="What it cost you" footer="Whichever is easier to work out. If it varied, use a middle figure.">
        <${zt} value=${r} per=${h} onValue=${d} onPer=${c} />
      <//>
      <${E} header="Time it took" footer=${`Minutes a day, roughly: buying, using, recovering.${Tt[s.kind]?` Usually ${Tt[s.kind]} minutes for ${s.kind==="weed"?"cannabis":"nicotine"}.`:""} Used for “time reclaimed” on Home.`}>
        <${P} label="Per day (min)"><input type="number" inputmode="numeric" min="0" max="1440" value=${$} onInput=${_=>b(_.target.value)} /><//>
      <//>
      <button class="btn btn-plain danger block mt16" onClick=${N}>Remove ${s.label} from Renuvia</button>
    </div>`}function Ve(e){x(a=>t`<${zn} initial=${e} close=${a} />`,{tall:!0})}function zn({initial:e,close:a}){let s=I().quits.filter($=>te($)),[n,i]=g(e),r=s.find($=>$.id===n)||s[0];if(!r)return t`<${M} title="Recovery timeline" right=${t`<button class="link b" onClick=${a}>Done</button>`} />`;let d=L(r)/36e5,h=te(r)||[],c=$=>$===0?"Before you start":$<1?`${Math.round($*60)} minutes`:$<48?`${$} hours`:$<336?`${Math.round($/24)} days`:$<1440?`${Math.round($/168)} weeks`:$<8760?`${Math.round($/730)} months`:"1 year";return t`
    <${M} title="Recovery timeline" right=${t`<button class="link b" onClick=${a}>Done</button>`} />
    <div class="sheet-body">
      ${s.length>1&&t`<div class="pad-b"><${H} small=${s.length>3} options=${s.map($=>({value:$.id,label:`${$.emoji} ${$.label}`}))} value=${r.id} onChange=${i} /></div>`}
      <ol class="timeline" style="--c:${r.color}">
        ${h.map($=>{let b=d>=$.h;return t`<li class=${b?"done":""}>
            <span class="tl-dot">${b?v.check():""}</span>
            <div class="tl-when">${c($.h)} · ${$.area}${b?"":t` <em>in ${ue(($.h-d)/24)}</em>`}</div>
            <div class="tl-title">${$.title}</div>
            <div class="tl-text">${$.text}</div>
          </li>`})}
      </ol>
      <p class="disclaimer">${Ss}</p>
    </div>`}function gs(e){x(a=>t`<${Qn} id=${e} close=${a} />`,{tall:!0})}function Qn({id:e,close:a}){let o=I(),s=o.quits.filter(f=>Q(f)<=new Date),[n,i]=g(e&&s.some(f=>f.id===e)?e:s[0]?.id),[r,d]=g("now"),[h,c]=g(Be(new Date)),[$,b]=g([]),[l,p]=g(""),[u,C]=g(null),k=o.quits.find(f=>f.id===n);if(!k)return t`<${M} title="Slipped up" right=${t`<button class="link b" onClick=${a}>Done</button>`} />
    <div class="sheet-body"><p class="muted center sheet-intro">There’s no running counter to reset yet.</p></div>`;if(u)return t`
    <${M} right=${t`<button class="link b" onClick=${a}>Done</button>`} />
    <div class="sheet-body slip-done">
      <div class="wiz-emoji">🌱</div>
      <h2 class="auth-title center">Fresh start</h2>
      <p class="wiz-sub center">Your ${k.label.toLowerCase()} counter starts again now. That’s all a slip is: a restart, not a reset of you.</p>
      <div class="stats3">
        <div><b>${Math.floor(u.best/G)}</b><span>best run (days)</span></div>
        <div><b>${Y(u.life,0)}</b><span>saved overall</span></div>
        <div><b>1 day</b><span>next milestone</span></div>
      </div>
      <button class="btn btn-primary block big" onClick=${()=>{a(),setTimeout($t,300)}}>Breathe for a minute</button>
      <button class="btn btn-plain block big" onClick=${a}>I’m okay</button>
    </div>`;let m=r==="now"?new Date:Le(h),w=r==="now"||!Number.isNaN(m.getTime())&&m<=new Date&&m>=Q(k),y=Math.max(0,(w?m:new Date)-Q(k)),S=Math.max(k.best||0,y),A=Ws(k)-L(k),N=V(k,A+y),_=f=>{D(6),b($.includes(f)?$.filter(q=>q!==f):[...$,f])},U=()=>{w&&(Ps(k.id,{at:m,triggers:$,note:l.trim()}),D(15),C({best:S,life:N}))};return t`
    <${M} title="Slipped up" left=${t`<button class="link" onClick=${a}>Cancel</button>`} />
    <div class="sheet-body">
      <div class="slip-hero">
        <div class="wiz-emoji">🤍</div>
        <h2 class="auth-title center">A slip isn’t starting over</h2>
        <p class="wiz-sub center">Most people who quit for good had a few goes first. What matters is the next hour, not the last one.</p>
      </div>
      ${s.length>1&&t`<${E} header="Which one">
        <div class="pad"><${H} options=${s.map(f=>({value:f.id,label:`${f.emoji} ${f.label}`}))} value=${n} onChange=${i} /></div>
      <//>`}
      <${E} header="When" footer=${w?"":t`<span class="err">Pick a time after your quit date and not in the future.</span>`}>
        <div class="pad"><${H} options=${[{value:"now",label:"Just now"},{value:"earlier",label:"Earlier"}]} value=${r} onChange=${d} /></div>
        ${r==="earlier"&&t`<${P} label="At"><input type="datetime-local" value=${h} max=${Be(new Date)} onInput=${f=>c(f.target.value)} /><//>`}
      <//>
      <${E} header="What set it off?" footer="Optional. Spotting patterns is how next time goes differently. They show up in Progress.">
        <div class="chip-row">${Ms.map(f=>t`<button class="chip big ${$.includes(f)?"on":""}" aria-pressed=${$.includes(f)} onClick=${()=>_(f)}>${f}</button>`)}</div>
      <//>
      <${E} header="Anything else?">
        <div class="note-wrap"><textarea class="note" rows="2" maxlength="280" placeholder="What happened, how you felt, what might help next time…" value=${l} onInput=${f=>p(f.target.value)}></textarea></div>
      <//>
      <div class="card pad slip-keep">
        <div><span>🏅</span><span>Your best run of <b>${Math.floor(S/G)} day${Math.floor(S/G)===1?"":"s"}</b> stays on record.</span></div>
        ${k.monthly>0&&t`<div><span>💷</span><span>You’ve still saved <b>${Y(N,0)}</b> overall. That doesn’t go anywhere.</span></div>`}
      </div>
      <button class="btn btn-primary block big" disabled=${!w} onClick=${U}>Restart my counter</button>
    </div>`}var be=864e5;function un({s:e}){let[a,o]=g(0),s=Ts(e.quits);if(!s.length)return null;let n=new Date,i=Math.floor(Date.UTC(n.getFullYear(),n.getMonth(),n.getDate())/be),r=s[(i*7+a)%s.length];return t`<section class="group">
    <div class="card tip-card">
      <div class="tip-top"><span class="tip-k">${a?"Another tip":"Tip of the day"}</span>
        <button class="link sm tip-next" onClick=${()=>{D(),o(a+1)}} aria-label="Show another tip">Another ↻</button></div>
      <div class="tip-body" key=${r.t}><span class="row-ic tinted tip-ic" style="--c:#5AC8FA" aria-hidden="true">${v.sparkle()}</span><p class="tip-t">${r.t}</p></div>
    </div>
  </section>`}var Un=[{value:182,label:"6 months"},{value:365,label:"1 year"}];function Vn(e,a,o=Date.now()){let s=o+a*be,n=e.quits.reduce(($,b)=>$+V(b,L(b,o)),0),i=e.quits.reduce(($,b)=>$+V(b,L(b,s)),0),r=[],d=[];for(let $ of e.quits){let b=L($,o),l=L($,s);for(let u of te($)||[])u.h*36e5>b&&u.h*36e5<=l&&r.push({q:$,x:u});let p=Oe.filter(u=>u.days*be>b&&u.days*be<=l).pop();p&&d.push({q:$,m:p,days:Math.floor(l/be)})}let h=[...e.wishlist].sort(($,b)=>$.price-b.price).filter($=>$.price>n&&$.price<=i),c=Math.max(0,...e.quits.map($=>Math.floor(L($,s)/be)));return{at:s,savedNow:n,savedThen:i,gain:i-n,unlocks:r,milestones:d,wishes:h,days:c}}function pn({s:e}){let a=K(6e4),[o,s]=g(182);if(!e.quits.length)return null;let n=Vn(e,o,a),i=new Date(n.at).toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric"}),r=n.unlocks.slice(-4);return t`<section class="group">
    <div class="group-h-row"><h2 class="group-h">Future you</h2>
      <${H} small options=${Un} value=${o} onChange=${s} /></div>
    <div class="card fy-card">
      <p class="fy-when">On <b>${i}</b>, if you keep going:</p>
      <div class="fy-stats">
        ${n.savedThen>0&&t`<div class="fy-stat fy-saved"><span class="fy-k"><span class="fy-kic" style="--c:#30D158">${v.pound()}</span>Saved</span><b>${Y(n.savedThen,0)}</b><small>+${Y(n.gain,0)} from today</small></div>`}
        <div class="fy-stat fy-free"><span class="fy-k"><span class="fy-kic" style="--c:#3B9BFF">${v.calendar()}</span>Free for</span><b>${n.days} days</b><small>${n.milestones.length?`${n.milestones[n.milestones.length-1].m.label} badge earned`:"and counting"}</small></div>
      </div>
      ${r.length>0&&t`<div class="fy-list">
        <div class="fy-lh">What your body will have done</div>
        ${r.map(({q:d,x:h})=>t`<div class="fy-row" key=${d.id+h.h}>
          <span class="fy-dot" style="--c:${d.color}"></span>
          <span class="fy-main"><b>${h.title}</b><span>${h.text}</span></span>
        </div>`)}
        ${n.unlocks.length>r.length&&t`<div class="fy-more">and ${n.unlocks.length-r.length} more changes before that</div>`}
      </div>`}
      ${n.wishes.length>0&&t`<div class="fy-wish"><span class="fy-kic" style="--c:#FFD60A">${v.gift()}</span><span>Enough for <b>${n.wishes[n.wishes.length-1].name}</b>${n.wishes.length>1?` and ${n.wishes.length-1} more on your list`:""}</span></div>`}
    </div>
    <p class="group-f">Based on what you used to spend. Health changes are typical timings, not medical advice.</p>
  </section>`}function $n(e,a=Date.now()){let o=e.quits.reduce((n,i)=>n+L(i,a)/be*pe(i),0),s=e.quits.filter(n=>Q(n).getTime()<=a).reduce((n,i)=>n+pe(i),0);return{hours:o/60,perDay:s}}var hn=e=>e>=60?`${Math.floor(e/60)}h${e%60?` ${Math.round(e%60)}m`:""}`:`${Math.round(e)} min`;function mn(){D(),x(e=>t`<${Jn} close=${e} />`)}function Jn({close:e}){let a=I(),[o,s]=g(Object.fromEntries(a.quits.map(i=>[i.id,String(pe(i))]))),n=()=>{D(12),R(i=>{i.quits.forEach(r=>{let d=parseFloat(o[r.id]);Number.isFinite(d)&&d>=0&&(r.minutes=Math.min(1440,d))})}),e()};return t`
    <${M} title="Time it took" left=${t`<button class="link" onClick=${e}>Cancel</button>`} right=${t`<button class="link b" onClick=${n}>Save</button>`} />
    <div class="sheet-body">
      <p class="muted center sheet-intro">Roughly how many minutes a day did each one take? Buying, using, being away, recovering. A middle guess is fine.</p>
      <div class="card list">${a.quits.map(i=>t`<label class="field" key=${i.id}><span class="field-l">${i.emoji} ${i.label}</span>
        <span class="field-c"><input type="number" inputmode="numeric" min="0" max="1440" value=${o[i.id]} onInput=${r=>s({...o,[i.id]:r.target.value})} /> min</span></label>`)}</div>
      <p class="muted center tiny mt12">As a guide: nicotine usually takes 10–30 minutes a day, cannabis 10–45.</p>
    </div>`}var Xn=ie(()=>import("./c-IBXZYIGR.js"),"startWorkout"),Zn=ie(()=>import("./c-IBXZYIGR.js"),"openLogger");function ys(e){let a=Date.now(),o=Math.min(...e.map(s=>L(s,a)/G));ut(dt(e,o,e.reduce((s,n)=>s+V(n,L(n,a)),0)))}function eo(e){let a=Date.now(),o=n=>Math.floor(L(n,a)/G),s=Math.floor(Math.min(...e.map(n=>L(n,a)))/G);x(n=>t`<${M} title="Share a streak" right=${t`<button class="link b" onClick=${n}>Cancel</button>`} />
    <div class="sheet-body">
      <p class="muted center sheet-intro">Which streak would you like to share?</p>
      <div class="card list">
        ${e.map(i=>t`<button class="row tap" key=${i.id} onClick=${()=>{n(),setTimeout(()=>ys([i]),350)}}>
          <span class="row-ic tinted" style=${`--c:${i.color}`}><${Ee} q=${i} /></span>
          <span class="row-main"><span class="row-title">${i.label}</span><span class="row-sub">${o(i)} day${o(i)===1?"":"s"} free</span></span>
          <span class="row-chev">${v.chevron()}</span></button>`)}
        <button class="row tap" onClick=${()=>{n(),setTimeout(()=>ys(e),350)}}>
          <span class="row-ic tinted" style="--c:#3B9BFF">${v.sparkle()}</span>
          <span class="row-main"><span class="row-title">All of them</span><span class="row-sub">${s} day${s===1?"":"s"} free of every one</span></span>
          <span class="row-chev">${v.chevron()}</span></button>
      </div>
    </div>`)}function vn({s:e,go:a}){let o=e.fitness||{},s=o.active,n=b=>Math.max(0,...(o.workouts||[]).filter(l=>l.rid===b.id).map(l=>l.start)),i=[...o.routines||[]].sort((b,l)=>n(b)-n(l))[0],r=(o.workouts||[]).some(b=>W(new Date(b.start))===W()),[d,h,c,$]=s?[s.name,"Workout in progress","Resume",Zn]:r?["Trained today",i?`Next up: ${i.name}`:"Nice work","Open",()=>a("fitness")]:i?[i.name,`Up next · ${i.ex.length} exercise${i.ex.length===1?"":"s"}`,"Start",()=>Xn(i)]:["Start training","Pick a starter plan or log a workout","Go",()=>a("fitness")];return t`<button class="card fx-home tap ${s?"live":""}" onClick=${$}>
    <span class="row-ic tinted fx-home-ic" style="--c:#30D158">${r&&!s?v.check():v.dumbbell()}</span>
    <span class="row-main"><span class="row-title">${d}</span><span class="row-sub">${h}</span></span>
    <span class="btn btn-tinted sm">${c}</span>
  </button>`}var bn=new Set;function Zi({s:e,go:a}){let o=K(6e4),s=W(),n=e.checkins[s],i=e.quits.reduce((S,A)=>S+(A.monthly||0),0),r=new Date(o).getHours(),d=r<5?"Up late":r<12?"Good morning":r<18?"Good afternoon":"Good evening",h=e.goals.filter(S=>S.type==="habit"),c=e.quits.length>0,$=c&&e.quits.every(S=>S.start===e.quits[0].start),[b,l]=g(null),p=e.quits.find(S=>S.id===b)||e.quits[0],u=p?L(p,o)/G:0,C=Math.ceil((Ae-o)/G),k=e.quits.filter(S=>te(S)),m=e.quits.filter(S=>L(S,o)>0),w=()=>{D(),m.length===1?ys(m):eo(m)},y=()=>Promise.all([Promise.resolve(Z()).catch(()=>{}),Me(),ae()]);return t`<${Pe} title="RENUVIA" brand eyebrow=${new Date(o).toLocaleDateString("en-GB",{weekday:"long",day:"numeric",month:"long"})}
      sub=${Ze} titleRight=${t`<${en} />`} onRefresh=${y}>
    <p class="greet"><button class="greet-av" aria-label="Your profile" onClick=${()=>a("profile")}><${me} a=${e.social?.avatar} name=${rt()} size=${36} /></button><span>${d}${rt()?`, ${rt()}`:""}.</span></p>
    <${Ea} />

    ${!c&&t`<section class="group first"><h2 class="group-h">Training</h2><${vn} s=${e} go=${a} /></section>`}

    <section class="group ${c?"first":""}">
      ${m.length?t`<div class="group-h-row"><h2 class="group-h">Your streaks</h2>
        <button class="link sm b share-link" onClick=${w}>${v.share()} Share</button></div>`:t`<h2 class="group-h">${c?"Your streaks":"Get started"}</h2>`}
      ${c?t`<div class="stack">
        ${e.quits.map(S=>t`<${no} key=${S.id} q=${S} />`)}
        ${e.quits.length<ge.length&&t`<${ao} />`}
      </div>`:t`<button class="card add-first tap" onClick=${Qe}>
        <span class="row-ic" style="background:#3B9BFF">${v.plus()}</span>
        <span class="row-main"><span class="row-title">Track something you’re quitting</span><span class="row-sub">Vaping, smoking, alcohol and more</span></span>
        <span class="row-chev">${v.chevron()}</span>
      </button>`}
    </section>

    <section class="group">
      <h2 class="group-h">Today</h2>
      <button class="card checkin-card tap" onClick=${()=>a("checkin")}>
        ${n&&n.mood?t`
          <span class="row-ic tinted cc-ic" style="--c:#3B9BFF">${v.check()}</span>
          <span class="cc-main"><b>Checked in · feeling ${we[n.mood-1].l.toLowerCase()}</b>
            <span>${e.quits.map(S=>`${S.label} craving ${n[S.id]??"–"}/10`).join(" · ")}</span></span>`:t`
          <span class="row-ic tinted cc-ic" style="--c:#3B9BFF">${v.checkin()}</span>
          <span class="cc-main"><b>How are you today?</b><span>Log mood, cravings and sleep. It takes 20 seconds.</span></span>`}
        <span class="row-chev">${v.chevron()}</span>
      </button>
      ${c&&t`<div class="mt8"><${vn} s=${e} go=${a} /></div>`}
      ${h.length>0&&t`<div class="card list mt8">
        ${h.map(S=>t`<${oo} key=${S.id} g=${S} />`)}
      </div>`}
    </section>

    ${k.length>0&&t`<section class="group">
      <h2 class="group-h">Right now in your body</h2>
      <div class="card list">
        ${k.map(S=>{let A=L(S,o)/36e5,N=da(S,A);return t`<button class="row tap body-row" onClick=${()=>Ve(S.id)}>
            <span class="row-ic tinted" style="--c:${S.color}" title=${N.current?N.current.area:"Getting started"}><${$a} area=${N.current?N.current.area:"Long term"} /></span>
            <span class="row-main">
              <span class="row-title">${N.current?N.current.title:"Just getting started"}</span>
              <span class="row-sub">${N.current?N.current.text:"Your first changes start within hours."}</span>
              ${N.next&&t`<span class="row-next">Next: ${N.next.title.toLowerCase()} in ${ue(N.next.h/24-A/24)}</span>`}
            </span>
            <span class="row-chev">${v.chevron()}</span>
          </button>`})}
      </div>
      <p class="group-f">General information, not medical advice.</p>
    </section>`}

    ${c&&t`<section class="group">
      <h2 class="group-h">When it gets hard</h2>
      <div class="card support">
        <button class="sup-sos" onClick=${$t}>
          <span class="row-ic tinted sos-line" style="--c:#5AC8FA"><${de} g=${{icon:"waves"}} /></span>
          <span class="row-main"><span class="sos-t">Having a craving?</span><span class="sos-s">Breathe through it with SOS. It will pass.</span></span>
          <span class="row-chev">${v.chevron()}</span>
        </button>
        <button class="sup-slip" onClick=${()=>gs()}>
          <span class="row-ic tinted" style="--c:#30D158">${v.refresh()}</span><span class="row-main">Slipped up? <b>Reset without the guilt</b></span><span class="row-chev">${v.chevron()}</span>
        </button>
        <button class="sup-slip" onClick=${pt}>
          <span class="row-ic tinted" style="--c:#5E5CE6">${v.calendar()}</span><span class="row-main">Tough day coming? <b>Plan ahead</b></span><span class="row-chev">${v.chevron()}</span>
        </button>
        ${e.reasons.length>0?t`<button class="sup-why" onClick=${Ye}>
              <span class="why-k">Remember why</span>
              <span class="why-t">“${e.reasons[Math.floor(o/864e5)%e.reasons.length].text}”</span>
            </button>`:t`<button class="sup-why add" onClick=${Ye}>
              <span class="why-k">Remember why</span>
              <span class="why-add">+ Add your reasons for quitting</span>
            </button>`}
      </div>
    </section>`}

    ${c&&t`<${Ra} s=${e} />`}

    <${ha} s=${e} />

    ${c&&t`<${un} s=${e} />`}

    <${Ia} />

    ${c&&t`<${to} s=${e} monthly=${i} now=${o} />`}

    ${c&&t`<${pn} s=${e} />`}

    ${c&&t`<section class="group">
      <div class="group-h-row">
        <h2 class="group-h">Milestones</h2>
        ${!$&&t`<${H} small options=${e.quits.map(S=>({value:S.id,label:S.label}))} value=${p.id} onChange=${l} />`}
      </div>
      <div class="badges">
        ${Oe.map((S,A)=>{let N=u>=S.days,_=!N&&(A===0||u>=Oe[A-1].days);return t`<div class="badge ${N?"got":""} ${_?"next":""}">
            <div class="badge-medal">${N?v.check():S.short}</div>
            <div class="badge-l">${S.label}</div>
            <div class="badge-s">${N?"Earned":`in ${ue(S.days-u)}`}</div>
          </div>`})}
      </div>
      ${$&&e.quits.length>1&&t`<p class="group-f">Counting for all of them, since you stopped at the same time.</p>`}
    </section>`}

    ${C>0?t`
      <button class="card ny-card tap" onClick=${kt}>
        <div class="ny-year">2027</div>
        <div class="ny-t">${C} day${C===1?"":"s"} to go. Plan your year.</div>
        <div class="ny-s">Pick goals for health, fitness, money and study. Start with ideas made for you.</div>
        <span class="btn btn-primary sm">See ideas</span>
      </button>`:t`<button class="card ny-card tap" onClick=${ft}>
        <div class="ny-year">2027</div><div class="ny-t">See your year at a glance</div><span class="btn btn-primary sm">Open</span>
      </button>`}
  <//>`}function to({s:e,monthly:a,now:o}){let s=$n(e,o);if(!(a>0)&&!s.perDay)return null;let n=s.hours>=10?Math.round(s.hours):s.hours.toFixed(1),i=e.quits.filter(d=>d.monthly>0),r=i.length>0&&i.every(d=>d.costPer==="week");return t`<section class="group">
    <h2 class="group-h">What you’ve won back</h2>
    <div class="card money-card wb-card">
      <div class="wb-cols">
        ${a>0&&t`<button class="wb-col tap" onClick=${Ct}>
          <span class="kicker">${v.pound()} Money</span>
          <${so} quits=${e.quits} />
          <span class="mc-sub">${r?`${Y(a/Ls,0)} a week`:`${Y(a,0)} a month`} · ${Y(a*12,0)} a year</span>
        </button>`}
        ${s.perDay>0&&t`<button class="wb-col tap" onClick=${mn}>
          <span class="kicker">${v.clock()} Time</span>
          <div class="mc-big">${n}<small> hrs</small></div>
          <span class="mc-sub">About ${hn(s.perDay)} a day</span>
        </button>`}
      </div>
      ${a>0&&t`<button class="wb-wish tap" onClick=${Ct}><${io} s=${e} /></button>`}
    </div>
  </section>`}function so({quits:e}){let a=K(1e3);return t`<div class="mc-big">${Y(e.reduce((o,s)=>o+V(s,L(s,a)),0))}</div>`}function ao(){return t`<button class="card quit-card qc-add tap" onClick=${Qe} aria-label="Add something else to quit">
    <div class="qc-head"><span class="qc-add-ic">${v.plus()}</span><span class="qc-label">Quitting something else?</span></div>
    <div class="qc-body">
      <div class="qc-time" aria-hidden="true">
        <span><b>0</b><small>days</small></span><span><b>00</b><small>hrs</small></span><span><b>00</b><small>min</small></span>
      </div>
      <span class="qc-add-ring" aria-hidden="true">${v.plus()}</span>
    </div>
    <div class="qc-foot">Smoking, alcohol, gambling, energy drinks and more. Each gets its own counter.</div>
  </button>`}function no({q:e}){let a=K(1e3),o=Q(e).getTime();if(o>a){let{d:b,h:l,m:p}=xt(o-a);return t`<button class="card quit-card tap" onClick=${()=>Ue(e.id)} style="--qc:${e.color}">
      <div class="qc-head"><span class="qc-ic" style=${`--c:${e.color}`}><${Ee} q=${e} /></span><span class="qc-label">${e.label}: quit day coming up</span></div>
      <div class="qc-body"><div class="qc-time">
        <span><b>${b}</b><small>${b===1?"day":"days"}</small></span><span><b>${ee(l)}</b><small>hrs</small></span><span><b>${ee(p)}</b><small>min</small></span>
      </div></div>
      <div class="qc-foot">Your counter starts ${Q(e).toLocaleString("en-GB",{weekday:"short",day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"})}. You’ve got this.</div>
    </button>`}let s=L(e,a),{d:n,h:i,m:r,s:d}=xt(s),h=s/G,c=it(h),$=!!c.prev&&h-c.prev.days<1&&!bn.has(`${e.id}:${c.prev.days}`);return $&&bn.add(`${e.id}:${c.prev.days}`),t`<button class="card quit-card tap" onClick=${()=>Ue(e.id)} style="--qc:${e.color}">
    <div class="qc-head"><span class="qc-ic" style=${`--c:${e.color}`}><${Ee} q=${e} /></span><span class="qc-label">${e.label} free</span>
      ${e.monthly>0&&t`<span class="qc-saved">${Y(V(e,s))} saved</span>`}</div>
    <div class="qc-body">
      <div class="qc-time">
        <span><b>${n}</b><small>${n===1?"day":"days"}</small></span>
        <span><b>${ee(i)}</b><small>hrs</small></span>
        <span><b>${ee(r)}</b><small>min</small></span>
        <span class="qc-sec"><b>${ee(d)}</b><small>sec</small></span>
      </div>
      <${he} pct=${c.pct} size=${70} stroke=${8} color=${e.color} live className=${$?"ring-burst":""}>
        ${c.next?t`<span class="ring-txt" aria-label=${`Next milestone ${_t[c.next.days]}, ${Ht(c.next.days-h)} to go`}><small>next</small><b>${_t[c.next.days]}</b><small>in ${Ht(c.next.days-h)}</small></span>`:t`<span class="ring-txt">🏆</span>`}
      <//>
    </div>
    <div class="qc-foot">${c.next?`Next milestone: ${c.next.label}, in ${ue(c.next.days-h)}`:"Every milestone earned. Legend."}</div>
  </button>`}function oo({g:e}){let a=(e.ticks||[]).includes(W()),o=Se(e);return t`<div class="row">
    <span class="row-ic tinted" style=${`--c:${e.color}`}><${de} g=${e} /></span>
    <span class="row-main"><span class="row-title">${e.name}</span>
      <span class="row-sub">${o.value>0?`🔥 ${o.value} ${o.unit} streak`:lt(e)}</span></span>
    <button class="tick ${a?"on":""}" style="--c:${e.color}" aria-pressed=${a} aria-label=${`Mark ${e.name} done today`}
      onClick=${s=>{s.stopPropagation(),De(e.id)}}>${v.check()}</button>
  </div>`}var At=(e,a=Date.now())=>e.quits.reduce((o,s)=>o+V(s,L(s,a)),0);function io({s:e}){let a=K(6e4),o=At(e,a),s=[...e.wishlist].sort((r,d)=>r.price-d.price);if(!s.length)return t`<div class="wish-line add"><span class="wish-ic">${v.gift()}</span> What could it buy? <b>Add something to save for</b></div>`;let n=s.filter(r=>r.price<=o),i=s.find(r=>r.price>o);return t`<div class="wish-line">
    ${n.length>0&&t`<div class="wl-got">✓ That’s ${n[n.length-1].emoji} ${n[n.length-1].name}${n.length>1?` and ${n.length-1} more`:""}</div>`}
    ${i&&t`<div class="wl-next"><span>Next: ${i.emoji} ${i.name}</span><b>${Math.floor(o/i.price*100)}%</b></div>
      <div class="wl-bar"><i style="width:${Math.min(100,o/i.price*100)}%"></i></div>`}
  </div>`}function Ct(){x(e=>t`<${ro} close=${e} />`,{tall:!0})}function ro({close:e}){let a=I(),o=K(1e3),s=At(a,o),[n,i]=g("🎁"),[r,d]=g(""),[h,c]=g(""),$=[...a.wishlist].sort((u,C)=>u.price-C.price),b=new Set(a.wishlist.map(u=>u.name.toLowerCase())),l=u=>{D(10),R(C=>{C.wishlist.push({id:le(),emoji:u.emoji||"🎁",name:u.name.trim().slice(0,40),price:+u.price})})},p=r.trim()&&parseFloat(h)>0;return t`
    <${M} title="What it could buy" right=${t`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body">
      <div class="wish-hero"><div class="kicker">Saved by quitting</div><div class="mc-big">${Y(s)}</div>
        <p class="muted">Money you’d have spent. Put some aside and treat yourself when you hit one.</p></div>
      ${$.length===0&&t`<${nt} icon=${v.gift()} color="#FFD60A" title="Nothing to save for yet" text="Pick something below, or add your own, and see how close your savings get you." />`}
      ${$.length>0&&t`<${E} header="Saving for">
        ${$.map(u=>{let C=Math.min(1,s/u.price);return t`<div class="row wish-row" key=${u.id}>
            <span class="row-ic" style="background:var(--fill-2)">${u.emoji}</span>
            <span class="row-main"><span class="row-title">${u.name}</span>
              <span class="row-sub">${C>=1?"✓ You could buy this now":`${Y(u.price-s,0)} to go · ${Math.floor(C*100)}%`}</span>
              <span class="wl-bar"><i style="width:${C*100}%;${C>=1?"background:var(--green)":""}"></i></span></span>
            <span class="row-detail">${Y(u.price,0)}</span>
            <button class="icon-btn muted" aria-label=${`Remove ${u.name}`} onClick=${()=>R(k=>{k.wishlist=k.wishlist.filter(m=>m.id!==u.id)})}>${v.trash()}</button>
          </div>`})}
      <//>`}
      <${E} header="Add your own">
        <div class="wish-add">
          <input class="wish-emoji" aria-label="Emoji" maxlength="4" value=${n} onInput=${u=>i(u.target.value)} />
          <input placeholder="e.g. Festival ticket" maxlength="40" value=${r} onInput=${u=>d(u.target.value)} />
          <span class="wish-price">£<input type="number" inputmode="decimal" placeholder="0" value=${h} onInput=${u=>c(u.target.value)} /></span>
          <button class="btn btn-primary sm" disabled=${!p} onClick=${()=>{l({emoji:n,name:r,price:parseFloat(h)}),d(""),c(""),i("🎁")}}>Add</button>
        </div>
      <//>
      ${Mt.some(u=>!b.has(u.name.toLowerCase()))&&t`<${E} header="Ideas" footer="Rough prices. Add one, then delete and re-add it with your own price if it’s different.">
        ${Mt.filter(u=>!b.has(u.name.toLowerCase())).map(u=>t`<button class="row tap" key=${u.name} onClick=${()=>l(u)}>
          <span class="row-ic" style="background:var(--fill-2)">${u.emoji}</span>
          <span class="row-main"><span class="row-title">${u.name}</span></span>
          <span class="row-detail">${Y(u.price,0)}</span>
          <span class="add-pill">${v.plus()}</span>
        </button>`)}
      <//>`}
    </div>`}var lo=ie(()=>import("./c-YWQGQESL.js"),"openAdmin"),co=ie(()=>import("./c-G5TEZWYU.js"),"openPrivacy"),uo=ie(()=>import("./c-W45NWRCC.js"),"openCredits"),T={tools:"#3B9BFF",health:"#30D158",social:"#FF9F0A",settings:"#A2A8B8",danger:"#FF453A"};function po(){let[e,a]=g(Wa());j(()=>Ya(a),[]),K(3e4);let s={syncing:"Saving…",synced:`Saved to your account ${(i=>{let r=Math.round((Date.now()-i)/6e4);return r<1?"just now":r<60?`${r} min ago`:`${Math.round(r/60)} hr ago`})(e.at)}`,offline:"Offline. Changes save when you’re back online",error:e.error||"Couldn’t save. Tap to retry",idle:"Waiting to save"}[e.state],n={syncing:v.refresh,synced:v.cloud,offline:v.wifiOff,error:v.alert,idle:v.cloud}[e.state]();return t`<${O} icon=${n} tint=${e.state==="error"?T.danger:T.settings} title="Account sync" sub=${s} onClick=${()=>{D(),Z()}} />`}function fn(){let[e,a]=g(I());return j(()=>ce(o=>a(o)),[]),e}var $o=(e,a)=>`${e} ${a}${e===1?"":"s"}`;function ho({s:e}){let a=K(6e4),o=e.quits.filter(r=>Q(r).getTime()<=a),s=o.length?Math.max(...o.map(r=>Math.floor(L(r,a)/864e5))):0,n=At(e,a),i=js(e);return t`<div class="pstats">
    <div><b>${s}</b><span>${s===1?"day free":"days free"}</span></div>
    <div><b>${Y(n,0)}</b><span>saved</span></div>
    <div><b>${i}</b><span>check-in streak</span></div>
  </div>`}function mo({s:e}){let a=Array.from({length:7},(r,d)=>{let h=oe(new Date,d-6);return{d:h,mood:e.checkins[W(h)]?.mood||0}}),o=a.map(r=>r.mood).filter(Boolean),s=o.length?we[Math.round(o.reduce((r,d)=>r+d,0)/o.length)-1]:null,n=e.cravings.filter(r=>r.beaten&&r.t>Date.now()-7*864e5).length,i=[n&&`${n} ${n===1?"craving":"cravings"} beaten`,s&&`mood ${s.l}`].filter(Boolean).join(" · ")||"Charts, your week and Rewind";return t`<button class="card prog-card tap" onClick=${ft} aria-label="Progress">
    <div class="pc-top"><b>Progress</b><span class="row-chev">${v.chevron()}</span></div>
    <div class="pc-days" aria-hidden="true">${a.map(({d:r,mood:d},h)=>t`<div key=${h} class="pc-day ${h===6?"today":""}">
      <small>${r.toLocaleDateString("en-GB",{weekday:"narrow"})}</small><i class=${d?"has":""} style=${d?`--c:${Fs[d-1]}`:""}></i></div>`)}</div>
    <div class="pc-line">${i}</div>
  </button>`}function Sr({s:e}){let[a,o]=g(0),s=async()=>{await Promise.all([Promise.resolve(Z()).catch(()=>{}),Vs().catch(()=>{}),Me(),ae()]),o(k=>k+1)},n=e.profile,i=J()?.user||{},r=ke(n),d=tt(r,n.heightCm),h=Ot(d),c=e.quits.filter(k=>te(k)),$=xa(),b=K(6e4),l=We(),p=ze(),u=[...new Set(p.items.filter(k=>k.kind==="cheer"&&k.data?.kind==="water"&&b-k.at<7*864e5).map(k=>k.who.firstName))],C=t`<button class="icon-btn gear-btn" aria-label="Account settings" onClick=${Do}>${v.gear()}</button>`;return t`<${Pe} title="Profile" titleRight=${C} onRefresh=${s}>
    <${qa} key=${a} s=${e} />
    ${e.quits.length>0&&t`<${ho} s=${e} />`}
    <section class="group"><${Ta} s=${e} waterers=${u} /></section>
    <section class="group"><${mo} s=${e} /></section>
    <section class="group"><${Fa} earned=${Ma(e,b)} mine s=${e} /></section>
    <section class="group">
      <button class="card find-card tap" onClick=${()=>Na("discover")}>
        <span class="row-ic tinted find-ic" style=${`--c:${T.social}`}>${v.search()}</span>
        <span class="row-main"><span class="row-title">Find people</span><span class="row-sub">Search or browse public profiles</span></span>
        <span class="row-chev">${v.chevron()}</span>
      </button>
    </section>

    <${E} header="Your quits">
      ${e.quits.map(k=>{let m=Q(k).getTime(),w=Math.floor((b-m)/864e5);return t`<${O} key=${k.id} icon=${t`<${Ee} q=${k} />`} tint=${k.color} title=${k.label}
          detail=${m>b?"Quit day soon":$o(w,"day")} chevron onClick=${()=>Ue(k.id)} />`})}
      ${e.quits.length<ge.length&&t`<${O} icon=${v.plus()} tint=${T.tools} title="Add something to quit" chevron onClick=${Qe} />`}
    <//>

    <${E} header="Staying quit">
      <${O} icon=${v.heart()} tint=${T.tools} title="My reasons" detail=${e.reasons.length||"Add"} chevron onClick=${Ye} />
      <${O} icon=${v.mail()} tint=${T.tools} title="Letters to future you" detail=${(e.letters||[]).length||"Write one"} chevron onClick=${ma} />
      <${O} icon=${v.calendar()} tint=${T.tools} title="Plan ahead" detail=${Object.keys(e.plans||{}).length+(e.events||[]).filter(k=>!k.outcome&&k.date>=W()).length||"Add"} chevron onClick=${pt} />
      ${e.quits.some(k=>k.monthly>0)&&t`<${O} icon=${v.gift()} tint=${T.tools} title="Saving for" detail=${e.wishlist.length||"Add"} chevron onClick=${Ct} />`}
    <//>

    <${E} header="Health">
      ${c.length>0&&t`<${O} icon=${v.pulse()} tint=${T.health} title="Recovery timeline" chevron onClick=${()=>Ve(c[0].id)} />`}
      <${O} icon=${v.person()} tint=${T.health} title="Body" chevron onClick=${bo}
        detail=${t`<span class="body-detail">${r?`${r.toFixed(1)} kg`:"Add weight"}${d&&t`<span class="pill sm ${h.tone}">BMI ${d.toFixed(1)}</span>`}</span>`} />
    <//>

    <${E} header="Friends">
      <${O} icon=${v.users()} tint=${T.social} title="Buddies" detail=${$.loaded?$.incoming.length?`${$.incoming.length} new`:$.buddies.length||"Add":""} chevron onClick=${Oa} />    <//>


    <${E} header="Settings">
      <${O} icon=${v.bell()} tint=${T.settings} title="Notifications" detail=${Qt()?l.enabled?"On":"Off":"Not set up"} chevron onClick=${go} />
      <${O} icon=${v.shield()} tint=${T.settings} title="Your data & privacy" chevron onClick=${wo} />
      <${O} icon=${v.compass()} tint=${T.settings} title="Show the tour again" chevron onClick=${ln} />
      ${i.isAdmin&&t`<${O} icon=${v.sliders()} tint=${T.settings} title="Admin" chevron onClick=${lo} />`}
    <//>

    <div class="about">
      <img src="icons/icon-192-v5.png" alt="" width="56" height="56" />
      <b>RENUVIA</b>
      <span>${Ze}</span>
      <${vo} />
    </div>
  <//>`}function vo(){let e=navigator.serviceWorker,[a,o]=g(!!e?.controller),[s,n]=g(""),[i,r]=g(!1);j(()=>{if(!e)return;let $=()=>{o(!!e.controller);try{e.controller?.postMessage("version")}catch{}},b=l=>{l.data?.swVersion&&n(String(l.data.swVersion).replace(/^(?:novum|renuvia)-v/,""))};return e.addEventListener("message",b),e.addEventListener("controllerchange",$),$(),()=>{e.removeEventListener("message",b),e.removeEventListener("controllerchange",$)}},[]);let d="renuvia-v121".replace(/^(?:novum|renuvia)-v/,""),h=async()=>{if(!(i||!window.__novumCheckUpdate)){D(),r(!0);try{await window.__novumCheckUpdate(),F(navigator.serviceWorker?.controller?"Checked. If there’s an update, it’s downloading now.":"Checked.")}catch{F("Couldn’t check. Are you online?")}finally{r(!1)}}},c=a?s&&s!==d?`Offline copy ${s}`:"Offline copy ready":"Offline copy not running";return t`<button class="tiny app-status" onClick=${h}>Version ${d} · ${c}<br />${i?"Checking…":"Tap to check for updates"}</button>`}function bo(){x(e=>t`<${fo} close=${e} />`,{tall:!0})}function fo({close:e}){let o=fn().profile,s=ke(o),n=tt(s,o.heightCm),i=Ot(n),r=It(o),d=n?Math.max(0,Math.min(100,(n-15)/20*100)):0;return t`
    <${M} title="Body" right=${t`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body">
      <${E}>
        <${O} icon=${v.ruler()} tint=${T.health} title="Age and height" detail=${`${r??"–"} · ${o.heightCm?`${o.heightCm} cm`:"–"}`} chevron onClick=${Co} />
        <${O} icon=${v.scale()} tint=${T.health} title="Weight" detail=${s?`${s.toFixed(1)} kg`:"Add"} chevron onClick=${vs} />
      <//>
      <${E} footer="BMI is a rough guide. It doesn’t tell muscle from fat, so use it alongside how you feel and perform.">
        <div class="bmi">
          <div class="bmi-top"><div><div class="kicker">BMI</div><div class="bmi-v">${n?n.toFixed(1):"–"}</div></div><span class="pill ${i.tone}">${i.label}</span></div>
          <div class="bmi-scale"><i class="z1"></i><i class="z2"></i><i class="z3"></i><i class="z4"></i>${n&&t`<b style="left:${d}%"></b>`}</div>
          <div class="bmi-ticks"><span>15</span><span style="left:17.5%">18.5</span><span style="left:50%">25</span><span style="left:75%">30</span><span>35</span></div>
        </div>
      <//>
    </div>`}function go(){x(e=>t`<${yo} close=${e} />`,{tall:!0})}function yo({close:e}){let a=fn();return t`
    <${M} title="Notifications" right=${t`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body"><${Po} s=${a} header=${null} /></div>`}function wo(){x(e=>t`<${ko} close=${e} />`,{tall:!0})}function ko({close:e}){let a=fe(),o=async s=>{let n=s.target.files[0];if(s.target.value="",!n)return;let i=await n.text(),r="";try{let d=JSON.parse(i);r=d.exportedAt?` from ${z(new Date(d.exportedAt))}`:""}catch{F("That file isn’t valid JSON");return}X({title:"Restore backup",text:`Replace everything in your account with the backup${r}? Your current data will be overwritten on every device.`,confirm:"Restore backup",onConfirm:()=>{try{Os(i),F("Backup restored")}catch(d){F(d.message)}}})};return t`
    <${M} title="Your data & privacy" right=${t`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body">
      <${E} footer="Your data is encrypted and saved to your Renuvia account, so it follows you to any device you log in on.">
        <${po} />
        <${O} icon=${v.doc()} tint=${T.settings} title="Privacy notice" sub="What’s stored, who can see it, your rights" chevron onClick=${co} />
        <${O} icon=${v.star()} tint=${T.settings} title="Credits & licences" sub="The artists and code Renuvia is built with" chevron onClick=${uo} />
      <//>
      <${E} header="Backups">
        <${O} icon=${v.share()} tint=${T.tools} title="Export a copy" sub="Everything: account, profile, check-ins, goals" chevron onClick=${So} />
        <${O} icon=${v.download()} tint=${T.tools} title="Restore from a file" sub="Replaces your account’s data" chevron onClick=${()=>a.current.click()} />
        <input type="file" accept="application/json,.json" ref=${a} onChange=${o} hidden />
      <//>
      <${E} footer="Clears every counter, check-in, goal and note and takes you back to Day Zero. Your login stays the same.">
        <${O} icon=${v.undo()} tint=${T.danger} title="Start over" danger onClick=${()=>X({title:"Start over",text:"This clears every counter, check-in, goal and note in your account and takes you back to Day Zero. Your login stays the same.",confirm:"Clear and start over",onConfirm:()=>{Re(),et(xs()),F("Fresh start")}})} />
      <//>
    </div>`}async function So(){let e=J()?.user||{},a=Is({firstName:e.firstName,lastName:e.lastName,username:e.username,email:e.email,dob:e.dob,memberSince:e.createdAt?new Date(e.createdAt).toISOString():""}),o=`renuvia-backup-${W()}.json`,s=new File([a],o,{type:"application/json"});try{if(navigator.canShare&&navigator.canShare({files:[s]})){await navigator.share({files:[s],title:"Renuvia backup"});return}}catch(i){if(i.name==="AbortError")return}let n=document.createElement("a");n.href=URL.createObjectURL(s),n.download=o,document.body.appendChild(n),n.click(),setTimeout(()=>{URL.revokeObjectURL(n.href),n.remove()},1e3),F("Backup saved")}function Co(){x(e=>t`<${Ao} close=${e} />`)}function Ao({close:e}){let a=I().profile,[o,s]=g(a.dob||""),[n,i]=g(a.heightCm?String(a.heightCm):""),r=/^\d{4}-\d{2}-\d{2}$/.test(o)&&qs(o)<new Date,d=r&&+n>=100&&+n<=250,h=async()=>{if(o!==a.dob)try{await at({dob:o})}catch(c){F(c.message);return}R(c=>{c.profile.dob=o,c.profile.heightCm=Math.round(+n)}),D(12),e()};return t`
    <${M} title="Age and height" left=${t`<button class="link" onClick=${e}>Cancel</button>`} right=${t`<button class="link b" disabled=${!d} onClick=${h}>Save</button>`} />
    <div class="sheet-body">
      <${E} footer=${r?`${It({dob:o})} years old`:""}>
        <${P} label="Date of birth"><input type="date" max=${W()} value=${o} onInput=${c=>s(c.target.value)} /><//>
        <${P} label="Height (cm)"><input type="number" inputmode="decimal" value=${n} onInput=${c=>i(c.target.value)} /><//>
      <//>
    </div>`}function Do(){x(e=>t`<${Eo} close=${e} />`,{tall:!0})}function Eo({close:e}){let a=J()?.user||{},[o,s]=g({firstName:a.firstName||"",lastName:a.lastName||"",username:a.username||""}),[n,i]=g(null),[r,d]=g(!1),h=Object.keys(o).some(l=>o[l].trim()!==(a[l]||"")),c=l=>p=>s({...o,[l]:p.target.value}),$=async()=>{d(!0),i(null);let l=Object.fromEntries(Object.keys(o).filter(p=>o[p].trim()!==(a[p]||"")).map(p=>[p,o[p].trim()]));try{await at(l),D(15),F("Account updated"),i(null)}catch(p){i({err:p.message})}d(!1)},b=()=>X({title:"Log out",danger:!1,confirm:"Log out",text:"Your data is saved to your account. Log back in on any device to pick up where you left off. This phone stops getting notifications until you log in again.",onConfirm:async()=>{e(),await Mo()}});return t`
    <${M} title="Account" left=${t`<button class="link" onClick=${e}>Close</button>`} right=${t`<button class="link b" disabled=${!h||r} onClick=${$}>${r?"Saving…":"Save"}</button>`} />
    <div class="sheet-body">
      <${E} header="Your details" footer=${n?.err?t`<span class="err">${n.err}</span>`:`Member since ${a.createdAt?z(new Date(a.createdAt)):"–"}`}>
        <${P} label="First name"><input autocomplete="given-name" autocapitalize="words" value=${o.firstName} onInput=${l=>s({...o,firstName:jt(l.target.value)})} /><//>
        <${P} label="Last name"><input autocomplete="family-name" autocapitalize="words" value=${o.lastName} onInput=${l=>s({...o,lastName:jt(l.target.value)})} /><//>
        <${P} label="Username"><input autocapitalize="none" autocorrect="off" spellcheck="false" value=${o.username} onInput=${c("username")} /><//>
        <${O} title="Email" detail=${a.email} chevron onClick=${Fo} />
      <//>
      <${E}>
        <${O} icon=${v.key()} tint=${T.settings} title="Change password" chevron onClick=${qo} />
        <${O} icon=${v.phone()} tint=${T.settings} title="Logged-in devices" chevron onClick=${Bo} />
        <${O} icon=${v.logout()} tint=${T.settings} title="Log out" chevron onClick=${b} />
      <//>
      <${E} footer="Deletes your account and all your data from Renuvia’s server. This can’t be undone.">
        <${O} icon=${v.trash()} tint=${T.danger} title="Delete account" danger onClick=${xo} />
      <//>
    </div>`}async function Mo(){let e=J()?.user?.id;try{await Ga()}catch{}try{await ct()}catch{}Ut(),bt(),await Us(),qt({wipe:!0}),e&&is(e)}function Fo(){x(e=>t`<${To} close=${e} />`)}function To({close:e}){let[a,o]=g(""),[s,n]=g("email"),[i,r]=g(""),[d,h]=g(0),[c,$]=g(""),[b,l]=g(!1),p=a.trim().toLowerCase(),u=/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(p)&&p!==(J()?.user?.email||"").toLowerCase(),C=async w=>{await at({email:p,emailToken:w}),D(20),F("Email updated"),e()},k=async()=>{l(!0),$("");try{(await zs(p,J()?.user?.firstName)).skipped?await C():(h(Date.now()),n("code"))}catch(w){$(w.message)}l(!1)},m=async(w=i)=>{if(!(b||w.length!==6)){l(!0),$("");try{let y=await Qs(p,w);await C(y.emailToken)}catch(y){$(y.message),r(""),l(!1)}}};return t`
    <${M} title="Change email" left=${t`<button class="link" onClick=${e}>Cancel</button>`} />
    <div class="sheet-body">
      ${s==="email"?t`
        <${E} footer=${c?t`<span class="err">${c}</span>`:"We’ll send a code to the new address to confirm it’s yours."}>
          <${P} label="New email"><input type="email" inputmode="email" autocapitalize="none" autocorrect="off" value=${a} onInput=${w=>{$(""),o(w.target.value)}} /><//>
        <//>
        <button class="btn btn-primary block" disabled=${!u||b} onClick=${k}>${b?"Sending…":"Send code"}</button>`:t`
        <p class="confirm-text">Enter the 6-digit code we sent to <b>${p}</b>.</p>
        <${Vt} value=${i} onChange=${w=>{$(""),r(w)}} onComplete=${m} />
        ${c&&t`<p class="wiz-err">${c}</p>`}
        <button class="btn btn-primary block" disabled=${i.length!==6||b} onClick=${()=>m()}>${b?"Confirming…":"Confirm"}</button>
        <${Jt} sentAt=${d} onResend=${k} />`}
    </div>`}function qo(){x(e=>t`<${No} close=${e} />`)}function No({close:e}){let[a,o]=g(""),[s,n]=g(""),[i,r]=g(""),[d,h]=g(!1),c=a&&s.length>=8,$=async()=>{h(!0),r("");try{await Js(a,s),D(15),F("Password changed"),e()}catch(b){r(b.message)}h(!1)};return t`
    <${M} title="Change password" left=${t`<button class="link" onClick=${e}>Cancel</button>`} right=${t`<button class="link b" disabled=${!c||d} onClick=${$}>Save</button>`} />
    <div class="sheet-body">
      <${E} footer=${i?t`<span class="err">${i}</span>`:"At least 8 characters. You’ll stay logged in here; other devices are logged out."}>
        <${P} label="Current"><input type="password" autocomplete="current-password" value=${a} onInput=${b=>o(b.target.value)} /><//>
        <${P} label="New"><input type="password" autocomplete="new-password" value=${s} onInput=${b=>n(b.target.value)} /><//>
      <//>
    </div>`}function xo(){x(e=>t`<${Io} close=${e} />`)}function Io({close:e}){let[a,o]=g(""),[s,n]=g(!1),[i,r]=g(""),[d,h]=g(!1),[c,$]=g(null),[b,l]=g(""),[p,u]=g(0),C=fe();j(()=>{c&&setTimeout(()=>C.current?.focus({preventScroll:!0}),350)},[c]);let k=async()=>{let y=J()?.user?.id;Ut(),bt(),Re(),Ks(null),qt({wipe:!0}),y&&(is(y),Zs(y,null));try{localStorage.removeItem(`novum.push:${y}`)}catch{}history.replaceState(null,"",location.pathname),window.scrollTo(0,0),F("Account deleted")},m=async(y=b)=>{if(!d){h(!0),r("");try{try{await ct()}catch{}await Xs(a,y),D(20),await k()}catch(S){h(!1),l(""),r(S.message),S.data?.needsCode&&$(c||{emailHint:"your email"})}}},w=async()=>{if(!(d||!a)){h(!0),r("");try{let y=await Rt(a);if(y.skipped)return h(!1),m("");$({emailHint:y.emailHint}),u(Date.now()),l("")}catch(y){r(y.message)}h(!1)}};return t`
    <${M} title="Delete account" left=${t`<button class="link" onClick=${c?()=>{$(null),r(""),l("")}:e}>${c?"Back":"Cancel"}</button>`} />
    <div class="sheet-body">
      ${c?t`
        <div class="del-code">
          <div class="wiz-emoji">📬</div>
          <h2 class="auth-title center">Check your email</h2>
          <p class="wiz-sub center">Step 2 of 2. We sent a 6-digit code to <b class="wiz-em">${c.emailHint}</b>. Enter it to delete your account for good.</p>
          <${Sa} email=${c.emailHint} />
          <${Vt} inputRef=${C} value=${b} onChange=${y=>{r(""),l(y)}} />
          <${Jt} sentAt=${p} onResend=${async()=>{try{await Rt(a),u(Date.now()),l(""),F("New code sent")}catch(y){r(y.message)}}} />
          ${i&&t`<p class="auth-err center">${i}</p>`}
          <button class="btn btn-danger block" disabled=${b.length!==6||d} onClick=${()=>m()}>${d?"Deleting…":"Delete my account"}</button>
        </div>`:t`
        <p class="confirm-text">This permanently deletes your account, counters, check-ins, goals and notes from Renuvia. Export a copy first if you might want it.</p>
        <${E} header="Step 1 of 2 · Your password" footer=${i?t`<span class="err">${i}</span>`:"Then we’ll email you a code to make sure it’s really you."}>
          <${P} label="Password"><div class="tf-row"><input type=${s?"text":"password"} autocomplete="current-password" value=${a}
            onInput=${y=>{r(""),o(y.target.value)}} onKeyDown=${y=>y.key==="Enter"&&w()} />
            <${ka} on=${s} set=${n} /></div><//>
        <//>
        <button class="btn btn-danger block" disabled=${!a||d} onClick=${w}>${d?"Checking…":"Continue"}</button>`}
    </div>`}function vs(){x(e=>t`<${Oo} close=${e} />`,{tall:!0})}function Oo({close:e}){let a=I(),[o,s]=g(""),[n,i]=g(W()),r=[...a.profile.weights].sort((h,c)=>c.date.localeCompare(h.date)),d=()=>{let h=parseFloat(o);h>20&&h<400&&(D(12),R(c=>{c.profile.weights=c.profile.weights.filter($=>$.date!==n),c.profile.weights.push({date:n,kg:h})}),s(""),F("Weight logged"))};return t`
    <${M} title="Weight" right=${t`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body">
      <${E}>
        <${P} label="Weight (kg)"><input type="number" inputmode="decimal" step="0.1" placeholder=${ke(a.profile)?.toFixed(1)??"70.0"} value=${o}
          onInput=${h=>s(h.target.value)} onKeyDown=${h=>h.key==="Enter"&&d()} /><//>
        <${P} label="Date"><input type="date" value=${n} max=${W()} onInput=${h=>i(h.target.value)} /><//>
      <//>
      <button class="btn btn-primary block" disabled=${!(parseFloat(o)>20)} onClick=${d}>Log weight</button>
      <${E} header="History" footer="One entry per day. Logging again on the same day replaces it.">
        ${r.map(h=>t`<div class="row" key=${h.date}>
          <span class="row-main"><span class="row-title">${h.kg.toFixed(1)} kg</span><span class="row-sub">${z(h.date)}</span></span>
          <span class="row-detail">BMI ${tt(h.kg,a.profile.heightCm).toFixed(1)}</span>
          ${r.length>1&&t`<button class="icon-btn muted" aria-label="Delete entry" onClick=${()=>R(c=>{c.profile.weights=c.profile.weights.filter($=>$.date!==h.date)})}>${v.trash()}</button>`}
        </div>`)}
      <//>
    </div>`}var Lo=e=>{let a=Math.floor((Date.now()-e)/6e4);if(a<2)return"active now";if(a<60)return`${a} min ago`;let o=Math.floor(a/60);if(o<24)return`${o} hr${o===1?"":"s"} ago`;let s=Math.floor(o/24);return`${s} day${s===1?"":"s"} ago`};function Bo(){x(e=>t`<${Ro} close=${e} />`,{tall:!0})}function Ro({close:e}){let[a,o]=g(null),[s,n]=g(""),i=async()=>{n("");try{o(await ea())}catch(c){n(c.message)}};j(()=>{i()},[]);let r=async c=>{D();try{await ta(c.id),F(`Logged out of ${c.device}`),i()}catch($){F($.message)}},d=()=>X({title:"Log out other devices",confirm:"Log out others",text:"Every other phone or computer is logged out and will need your password (and an email code) to get back in. This one stays logged in.",onConfirm:async()=>{try{await sa(),F("Other devices logged out"),i()}catch(c){F(c.message)}}}),h=a?a.sessions.filter(c=>!c.current).length:0;return t`
    <${M} title="Logged-in devices" right=${t`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body">
      ${s&&t`<p class="auth-err center">${s}</p>`}
      ${!a&&!s&&t`<${ot} rows=${2} avatar />`}
      ${a&&t`<${E} footer=${a.trusted?`${a.trusted} device${a.trusted===1?" is":"s are"} remembered, so ${a.trusted===1?"it skips":"they skip"} the login code for 30 days.`:"If you don’t recognise a device, log it out and change your password."}>
        ${a.sessions.map(c=>t`<div class="row" key=${c.id}>
          <span class="row-ic tinted" style="--c:${c.current?T.health:T.settings}">${/iPhone|Android|iPad/.test(c.device)?v.phone():v.laptop()}</span>
          <span class="row-main"><span class="row-title">${c.device}</span>
            <span class="row-sub">${c.current?"This device":`Last active ${Lo(c.lastSeen)}`} · since ${z(new Date(c.createdAt),{day:"numeric",month:"short"})}</span></span>
          ${!c.current&&t`<button class="link sm danger" onClick=${()=>r(c)}>Log out</button>`}
        </div>`)}
      <//>
      ${h>0&&t`<button class="btn btn-plain danger block" onClick=${d}>Log out all other devices</button>`}`}
    </div>`}function Po({s:e,header:a="Notifications"}){let o=e.notifyPrefs,[s,n]=g(We()),[i,r]=g(!1),[d,h]=g(""),c=u=>R(C=>{C.notifyPrefs={...C.notifyPrefs,...u}}),$=Qt(),[,b]=g(0);j(()=>{let u=()=>{document.visibilityState==="visible"&&(n(We()),b(C=>C+1))};return document.addEventListener("visibilitychange",u),()=>document.removeEventListener("visibilitychange",u)},[]);let l=async u=>{if(!i){h(""),r(!0);try{u?(await wa(),F("Notifications on 🔔")):(await ct(),F("Notifications off"))}catch(C){h(C.message)}n(We()),r(!1)}},p;return $?fa()&&!ba()?p="On iPhone, notifications only work once Renuvia is on your Home Screen. Open it from there, then switch this on.":va()?ga()==="denied"&&!s.enabled?p=ya("denied"):p="On or off for this phone. Reminder times follow your account. Renuvia’s server only uses your quit times, reminder times, habit ticks and the dates of tough days you plan for to time these.":p="This browser doesn’t support push notifications.":p="Notifications aren’t set up on the server yet.",t`<${E} header=${a} footer=${d?t`<span class="err">${d}</span>`:p}>
    <div class="row">
      <span class="row-ic tinted" style=${`--c:${T.tools}`}>${v.bell()}</span>
      <span class="row-main"><span class="row-title">Notifications on this phone</span>${i&&t`<span class="row-sub">Working…</span>`}</span>
      ${$?t`<${se} on=${s.enabled} label="Notifications" onChange=${l} />`:t`<span class="row-detail">Not set up</span>`}
    </div>
    ${Aa()&&t`<${O} icon=${v.phone()} tint=${T.tools} title=${Ca().kind==="inapp"?"Open Renuvia in Safari":"Add to Home Screen"} sub="Needed for notifications. Shows you how" chevron onClick=${Da} />`}
    ${s.enabled&&$&&t`
      <div class="row">
        <span class="row-ic tinted" style=${`--c:${T.tools}`}>${v.medal()}</span>
        <span class="row-main"><span class="row-title">Milestones</span><span class="row-sub">1 day, 1 week, 1 month… sent between 9am and 10pm</span></span>
        <${se} on=${o.milestones} label="Milestones" onChange=${u=>c({milestones:u})} />
      </div>
      <div class="row">
        <span class="row-ic tinted" style=${`--c:${T.tools}`}>${v.pencil()}</span>
        <span class="row-main"><span class="row-title">Check-in reminder</span><span class="row-sub">Skipped if you’ve already checked in</span></span>
        ${o.checkin&&t`<input type="time" class="time-in" value=${o.checkinAt} onChange=${u=>u.target.value&&c({checkinAt:u.target.value})} />`}
        <${se} on=${o.checkin} label="Check-in reminder" onChange=${u=>c({checkin:u})} />
      </div>
      <div class="row">
        <span class="row-ic tinted" style=${`--c:${T.tools}`}>${v.goals()}</span>
        <span class="row-main"><span class="row-title">Habit nudges</span><span class="row-sub">Habits not ticked yet today</span></span>
        ${o.habits&&t`<input type="time" class="time-in" value=${o.habitsAt} onChange=${u=>u.target.value&&c({habitsAt:u.target.value})} />`}
        <${se} on=${o.habits} label="Habit nudges" onChange=${u=>c({habits:u})} />
      </div>
      <div class="row">
        <span class="row-ic tinted" style=${`--c:${T.tools}`}>${v.progress()}</span>
        <span class="row-main"><span class="row-title">Weekly recap</span><span class="row-sub">Sundays: check-ins, cravings and money saved</span></span>
        ${o.recap&&t`<input type="time" class="time-in" value=${o.recapAt} onChange=${u=>u.target.value&&c({recapAt:u.target.value})} />`}
        <${se} on=${o.recap} label="Weekly recap" onChange=${u=>c({recap:u})} />
      </div>
      <div class="row">
        <span class="row-ic tinted" style=${`--c:${T.tools}`}>${v.users()}</span>
        <span class="row-main"><span class="row-title">Buddies and followers</span><span class="row-sub">Requests, new followers and cheers</span></span>
        <${se} on=${o.buddies} label="Buddy notifications" onChange=${u=>c({buddies:u})} />
      </div>
      <div class="row">
        <span class="row-ic tinted" style=${`--c:${T.tools}`}>${v.sparkle()}</span>
        <span class="row-main"><span class="row-title">Heads-up before tough times</span><span class="row-sub">Learns when cravings usually hit and nudges you 20 minutes before</span></span>
        <${se} on=${o.nudges!==!1} label="Heads-up before tough times" onChange=${u=>c({nudges:u})} />
      </div>`}
  <//>`}export{Yo as a,bt as b,ft as c,ni as d,oi as e,ze as f,ii as g,rn as h,di as i,Sr as j,gi as k,bs as l,Zi as m};
