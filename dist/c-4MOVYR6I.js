/* novum-v102 */
import{a as ut,c as Pa,d as pt,e as Re}from"./c-26WLVIFM.js";import{a as zt,b as ma,c as va,d as ba,e as fa,f as ga,g as Pe,i as ya,j as lt,l as Qt,m as Sa,n as Ca,r as Aa,t as Da}from"./c-JKBRVPVW.js";import{b as $a,d as ha}from"./c-5DCHVVFX.js";import{f as La}from"./c-S6LSJ27H.js";import{a as Oa,b as Ee,c as me}from"./c-2KZNU4WJ.js";import{d as Ba}from"./c-223ZQLSG.js";import{a as Jt,e as Ea,g as Ma,h as Ta,i as he,m as Fa,n as Na,o as Xt,p as De,q as qa,u as xa,v as Ia}from"./c-XG7AJQDA.js";import{d as ct,j as dt}from"./c-CKDJ3SFJ.js";import{a as G,b as ee,c as Ce,d as de,e as Gt,f as Ht,g as ot,h as it,i as la,j as ca,k as _t,l as rt,m as Ae,n as X,o as Kt,q as da,r as ua,t as pa}from"./c-HBM5CQKS.js";import{c as ka,d as Ut,e as Vt,f as wa}from"./c-ZRQHVGHJ.js";import{A as Xs,B as Zs,C as ea,F as Pt,H as ta,X as Rt,aa as sa,ba as aa,c as J,ca as na,d as Hs,f as Lt,fa as Wt,j as _s,k as Ks,q as zs,r as Qs,s as at,t as Us,u as Bt,v as Vs,z as Js}from"./c-WXF3UMFU.js";import{$ as xs,A as Ms,Aa as jt,Ba as D,Ca as K,Da as v,F as Tt,Fa as $e,G as ue,Ga as oa,H as W,Ha as q,I as Ts,Ia as Le,J as Ie,K as Oe,Ka as M,L as oe,La as Be,Ma as H,N as Fs,Na as se,O as z,Oa as E,P as j,Pa as I,Q as le,Qa as R,R as Ns,Ra as Yt,S as x,Sa as ia,T as ce,Ta as ra,Ua as N,V as Ft,Va as nt,W as P,X as et,Xa as ie,_ as qs,aa as Q,b as k,ba as O,c as Y,ca as Is,d as ys,da as Nt,e as fe,ea as Os,f as t,fa as Ls,ga as V,h as Je,ha as qt,i as Xe,ia as Bs,j as ge,ja as Ps,k as ks,ka as Rs,l as ws,m as te,ma as Ws,n as ye,o as Ss,oa as we,p as Cs,pa as xt,q as As,qa as tt,r as Ds,ra as It,s as Es,sa as st,ta as Se,ua as js,v as ke,va as Ys,w as Et,wa as pe,x as Ze,xa as Gs,y as Mt,za as Ot}from"./c-O5QNCYTS.js";var ss=e=>`novum.sync:${e}`,ts=new Set,We={state:"idle",at:0,error:""},Me=null,mt=null,Zt=!1,$t=!1,ht=null,as=()=>{try{return JSON.parse(localStorage.getItem(ss(Me)))||{version:0,dirty:!1}}catch{return{version:0,dirty:!1}}},ns=e=>{try{localStorage.setItem(ss(Me),JSON.stringify(e))}catch{}},es=e=>{We={...We,...e},ts.forEach(a=>a(We))},Wa=()=>We,ja=e=>(ts.add(e),()=>ts.delete(e));async function Ra(e){let a=await Lt("PUT","/data",{data:x(),baseVersion:e.version});ns({version:a.version,dirty:!1})}async function Z(){if(!(!Me||!J())){if(Zt){$t=!0;return}Zt=!0,es({state:"syncing"});try{let e=as(),a=await Lt("GET","/data");if(a.version>e.version){let o=x();!e.dirty||(a.data?.savedAt||0)>=(o.savedAt||0)?(et(a.data,{remote:!0}),e={version:a.version,dirty:!1},ns(e)):(e={version:a.version,dirty:!0},await Ra(e))}else(e.dirty||a.version===0)&&await Ra({...e,version:a.version});es({state:"synced",at:Date.now(),error:""})}catch(e){e.status===409?$t=!0:es({state:e.offline?"offline":"error",error:e.message})}finally{Zt=!1,$t&&($t=!1,setTimeout(Z,300))}}}var Ya=()=>{document.visibilityState==="visible"&&Z()};function Wo(e){return vt(),Me=e,ht=ce((a,o)=>{if(o.remote)return;let s=as();s.dirty||ns({...s,dirty:!0}),clearTimeout(mt),mt=setTimeout(Z,2e3)}),window.addEventListener("online",Z),document.addEventListener("visibilitychange",Ya),Z()}function vt(){ht&&ht(),ht=null,clearTimeout(mt),window.removeEventListener("online",Z),document.removeEventListener("visibilitychange",Ya),Me=null,We={state:"idle",at:0,error:""}}async function Ga(){clearTimeout(mt),Me&&as().dirty&&await Z()}function os(e){try{localStorage.removeItem(ss(e)),localStorage.removeItem(`novum.activity.${e}`)}catch{}}var fn=ie(()=>import("./c-EV6LPKQX.js"),"openRecap");function bt(){q(e=>t`<${M} title="Progress" right=${t`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body"><${gn} /></div>`,{tall:!0})}function gn(){let[e,a]=k(x());return Y(()=>ce(a),[]),t`<${yn} s=${e} />`}function yn({s:e}){let[a,o]=k(30),s=Date.now(),n=e.goals.filter(f=>f.period==="2027"),i=ye.map(f=>{let F=n.filter(ne=>ne.category===f.id);return F.length?{...f,pct:F.reduce((ne,re)=>ne+pe(re,e).pct,0)/F.length,n:F.length}:null}).filter(Boolean),r=n.length?n.reduce((f,F)=>f+pe(F,e).pct,0)/n.length:0,c=Ce.getTime(),h=s>=c?Math.min(365,Math.floor((s-c)/G)+1):0,d=Math.ceil((c-s)/G),b=e.goals.map(f=>pe(f,e)).filter(f=>f.pct>=1).length,l=e.goals.filter(f=>f.type==="habit").reduce((f,F)=>Math.max(f,Se(F).value),0),p=e.quits.reduce((f,F)=>f+V(F,O(F,s)),0),u=Array.from({length:a},(f,F)=>W(oe(new Date,F-a+1))),C=u.map(f=>e.checkins[f]?.mood??null),w=e.quits.map(f=>({name:f.label,color:f.color,values:u.map(F=>e.checkins[F]?.[f.id]??null)})),m=(()=>{let f=Object.keys(e.checkins).sort().filter(At=>e.quits.some(Ve=>e.checkins[At][Ve.id]!=null));if(f.length<6)return null;let F=At=>{let Ve=At.flatMap(Dt=>e.quits.map(xe=>e.checkins[Dt][xe.id]).filter(xe=>xe!=null));return Ve.reduce((Dt,xe)=>Dt+xe,0)/Ve.length},ne=Math.min(7,Math.floor(f.length/2)),re=F(f.slice(0,ne)),qe=F(f.slice(-ne));if(re===0)return null;let Ue=Math.round((qe-re)/re*100);return Ue<0?`Cravings are down ${-Ue}% compared with your first check-ins.`:Ue>0?`Cravings are up ${Ue}% on your first check-ins. Tough patches are normal. Keep going.`:"Cravings are holding steady."})(),y={};e.cravings.forEach(f=>(f.triggers||[]).forEach(F=>{y[F]=(y[F]||0)+1}));let g=Object.entries(y).sort((f,F)=>F[1]-f[1]).slice(0,6),S=Array(24).fill(0);e.cravings.forEach(f=>{S[new Date(f.t).getHours()]++});let A=S.indexOf(Math.max(...S)),B=`${ee(A)}:00–${ee((A+1)%24)}:00`,_=new Set([...Object.keys(e.checkins),...e.goals.flatMap(f=>f.ticks||[])]),U=Array.from({length:12},(f,F)=>{let ne=new Date(2027,F+1,0).getDate(),re=0;for(let qe=1;qe<=ne;qe++)_.has(`2027-${ee(F+1)}-${ee(qe)}`)&&re++;return{m:F,pct:re/ne,future:new Date(2027,F,1)>s}});return t`<div class="prog-sheet">
    <${Ba} s=${e} />
    ${e.quits.length>0&&t`<button class="card rc-card tap" onClick=${fn}>
      <span class="rc-card-ic">📅</span>
      <span class="row-main"><span class="row-title">Your week</span><span class="row-sub">Check-ins, cravings beaten, money saved and what your body did</span></span>
      <span class="row-chev">${v.chevron()}</span>
    </button>`}
    ${n.length>0&&t`<section class="group">
      <h2 class="group-h">2027 at a glance</h2>
      <div class="card glance">
        <div class="glance-top">
          <${oa} size=${150} stroke=${14} gap=${3} rings=${i.slice(0,5).map(f=>({pct:f.pct,color:f.color}))}>
            <div class="gl-c"><b>${Math.round(r*100)}%</b><span>overall</span></div>
          <//>
          <div class="gl-legend">${i.map(f=>t`<div class="gl-li"><i style="background:${f.color}"></i><span>${f.label}</span><b>${Math.round(f.pct*100)}%</b></div>`)}</div>
        </div>
        <div class="year-bar">
          <div class="yb-t"><span>${h?`Day ${h} of 365`:`2027 starts in ${d} day${d===1?"":"s"}`}</span><span>${Math.round(h/365*100)}% of the year</span></div>
          <div class="yb"><i style="width:${h/365*100}%"></i></div>
        </div>
        <div class="months">${U.map(f=>t`<div class="mo ${f.future?"future":""}" title=${`${Math.round(f.pct*100)}% of days active`}>
          <div class="mo-bar"><i style="height:${Math.max(f.future?0:4,f.pct*100)}%"></i></div><span>${"JFMAMJJASOND"[f.m]}</span></div>`)}</div>
        <p class="tiny muted">Bars show the share of days each month with a check-in or a ticked habit.</p>
      </div>
    </section>`}

    <${wn} items=${[...e.quits.map(f=>({k:f.id,e:f.emoji,c:f.color,l:`${f.label} free`,v:Math.floor(O(f,s)/G),u:"days"})),...e.quits.length?[{k:"saved",i:"piggy-bank",c:"#FFC21A",l:"Saved",v:j(p,0)}]:[],{k:"workouts",i:"dumbbell",c:"#30D158",l:"Workouts",v:(e.fitness?.workouts||[]).length},{k:"checkins",i:"pen-line",c:"#5AC8FA",l:"Check-ins",v:Object.keys(e.checkins).length},{k:"goals",i:"target",c:"#FF375F",l:"Goals done",v:`${b}/${e.goals.length}`},{k:"streak",i:"flame",c:"#FF9F0A",l:"Habit streak",v:l,u:l===1?"day":"days"},...e.quits.length?[{k:"beaten",i:"shield-check",c:"#3B9BFF",l:"Cravings beaten",v:e.cravings.filter(f=>f.beaten).length},{k:"sos",i:"alarm-clock",c:"#BF5AF2",l:"Time in SOS",v:Math.round(e.cravings.reduce((f,F)=>f+(F.secs||0),0)/60),u:"min"}]:[]]} />

    <${La} s=${e} />

    <div class="pad-x mt16"><${H} options=${[{value:14,label:"2 weeks"},{value:30,label:"30 days"},{value:90,label:"90 days"}]} value=${a} onChange=${o} /></div>

    <section class="group">
      <h2 class="group-h">Mood</h2>
      <div class="card chart-card">
        <${Yt} keys=${u} series=${[{name:"Mood",color:"#5AC8FA",values:C}]} yMin=${1} yMax=${5} yTicks=${[1,3,5]}
          yFmt=${f=>ke[Math.round(f)-1]?.e??f} height=${170} />
      </div>
    </section>

    ${w.length>0&&t`<section class="group">
      <h2 class="group-h">Cravings</h2>
      <div class="card chart-card">
        ${w.length>1&&t`<${ia} series=${w} />`}
        <${Yt} keys=${u} series=${w} yMin=${0} yMax=${10} yTicks=${[0,5,10]} unit="/10" height=${190} />
        ${m&&t`<p class="insight">${m}</p>`}
      </div>
    </section>`}

    <${Sn} s=${e} />
  </div>`}var Ha=!1,_a=({x:e})=>t`<span class="row-ic tinted st-ic" style=${`--c:${e.c}`}>${e.i?Ee({icon:e.i})?.s():e.e}</span>`,Ka=({x:e})=>t`<b>${e.v}${e.u&&t`<em>${e.u}</em>`}</b>`,kn=({x:e,i:a})=>t`<div class="st-item" style=${`--i:${a}`}><${_a} x=${e} /><span class="st-t"><${Ka} x=${e} /><small>${e.l}</small></span></div>`;function wn({items:e}){let[a,o]=k(Ha),s=e.slice(0,3),n=e.slice(3);return t`<section class="group">
    <div class="card st-card ${a?"open":""}">
      <button class="st-head" aria-expanded=${a} onClick=${()=>{n.length&&(D(),Ha=!a,o(!a))}}>
        <span class="st-row"><span class="st-h">Your numbers</span>
          ${n.length>0&&t`<span class="st-more">${a?"Show less":`${n.length} more`}<span class="st-chev">${v.chevron()}</span></span>`}</span>
        <span class="st-top">${s.map(r=>t`<span key=${r.k} class="st-big"><${_a} x=${r} /><${Ka} x=${r} /><small>${r.l}</small></span>`)}</span>
      </button>
      ${n.length>0&&t`<div class="st-fold" aria-hidden=${!a}><div class="st-fold-in">
        <div class="st-grid">${n.map((r,c)=>t`<${kn} key=${r.k} x=${r} i=${c} />`)}</div>
      </div></div>`}
    </div>
  </section>`}var is=["12–4am","4–8am","8am–12","12–4pm","4–8pm","8pm–12"],rs=["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];function Sn({s:e}){let a=[...e.cravings.map(p=>new Date(p.t)),...e.quits.flatMap(p=>(p.resets||[]).map(u=>Ie(u.to)))],o=Array.from({length:7},()=>Array(6).fill(0));a.forEach(p=>{o[(p.getDay()+6)%7][Math.floor(p.getHours()/4)]++});let s=Math.max(1,...o.flat()),n=null;o.forEach((p,u)=>p.forEach((C,w)=>{C&&(!n||C>n.n)&&(n={n:C,w:u,b:w})}));let i={};e.cravings.forEach(p=>(p.triggers||[]).forEach(u=>{i[u]=(i[u]||0)+1})),e.quits.forEach(p=>(p.resets||[]).forEach(u=>(u.triggers||[]).forEach(C=>{i[C]=(i[C]||0)+1})));let r=Object.entries(i).sort((p,u)=>u[1]-p[1]).slice(0,6),c={};a.forEach(p=>{let u=W(p);c[u]=(c[u]||0)+1});let h=da.map((p,u)=>{let C=Object.entries(e.checkins).filter(([,y])=>y.sleep===u+1),w=C.flatMap(([,y])=>e.quits.map(g=>y[g.id]).filter(g=>typeof g=="number")),m=C.reduce((y,[g])=>y+(c[g]||0),0);return{l:p,i:u,days:C.length,perDay:C.length?m/C.length:0,score:w.length?w.reduce((y,g)=>y+g,0)/w.length:null}}).filter(p=>p.days>0),d=h.length>=2,$=Math.max(0,...h.map(p=>p.perDay)),b=h.reduce((p,u)=>u.perDay>(p?.perDay??0)?u:p,null),l=d?$===0?"No cravings logged on these days yet. Use Craving SOS when one hits and this fills in.":`You had the most cravings after ${["a bad","a poor","an OK","a good","a great"][b.i]} night. ${b.i<=1?"Sleep really does help.":"Keep an eye on it."}`:null;return a.length<3&&!r.length&&!d?null:t`
    ${a.length>=3&&t`<section class="group">
      <h2 class="group-h">When cravings hit</h2>
      <div class="card pad heatmap">
        <div class="heat-grid">
          <span></span>${is.map(p=>t`<span class="heat-h" key=${p}>${p}</span>`)}
          ${o.map((p,u)=>t`<span class="heat-w" key=${"w"+u}>${rs[u]}</span>${p.map((C,w)=>t`<i key=${u+"-"+w} title=${`${rs[u]} ${is[w]}: ${C}`}
            style=${`--a:${C?.18+C/s*.82:0}`} class=${C?"on":""}>${C||""}</i>`)}`)}
        </div>
        <p class="tiny muted">${n?`Your toughest time is ${rs[n.w]} ${is[n.b]}. Plan something for then.`:""} From ${a.length} craving${a.length===1?"":"s"} and slips you logged.</p>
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

    ${d&&t`<section class="group">
      <h2 class="group-h">Sleep and cravings</h2>
      <div class="card sl-card">
        ${h.map(p=>t`<div class="sl-row" key=${p.l} style=${`--c:${ua[p.i]}`}>
          <span class="sl-ic">${Ee({icon:"moon"})?.s()}</span>
          <span class="sl-main">
            <span class="sl-top"><span class="sl-l">${p.l} night</span><span class="sl-v"><b>${+p.perDay.toFixed(1)}</b> craving${p.perDay===1?"":"s"} a day</span></span>
            <span class="sl-bar"><i style=${`width:${$?Math.max(3,p.perDay/$*100):3}%`}></i></span>
            <small>${p.days} day${p.days===1?"":"s"} logged${p.score!=null?` · check-in craving ${+p.score.toFixed(1)}/10`:""}</small>
          </span>
        </div>`)}
        <p class="tiny muted sl-note">${l}</p>
      </div>
    </section>`}`}var us=()=>{let e=J()?.user?.id;return e?`novum.activity.${e}`:""};function An(){try{let e=JSON.parse(localStorage.getItem(us())||"null");return e&&Array.isArray(e.items)?e:null}catch{return null}}function Va(e){try{us()&&localStorage.setItem(us(),JSON.stringify({items:e.items,unread:e.unread,at:Date.now()}))}catch{}}var Ja=()=>{let e=An();return e?{items:e.items,unread:e.unread,loaded:!0,cachedAt:e.at}:{items:[],unread:0,loaded:!1}},L=Ja(),Ye=new Set,He=0,je=null,ft=new Set,Fe=()=>ft.forEach(e=>e(L));function ae(){return je||(L={...L,refreshing:!0},Fe(),je=(async()=>{try{let e=await sa(),a=e.items.filter(o=>!Ye.has(o.id));L={...e,items:a,unread:a.filter(o=>!o.read).length,loaded:!0,error:""},He=Date.now(),Va(L)}catch(e){L={...L,loaded:!0,error:e.offline?"You’re offline.":"Couldn’t load your activity right now."}}return L={...L,refreshing:!1},je=null,Fe(),L})(),je)}function ai(){L={items:[],unread:0,loaded:!1},He=0,Te=null,Fe()}function ni(){L=Ja(),He=0,Te=null,Fe()}var Xa=45e3,yt=null,Za=()=>{document.visibilityState==="visible"&&Date.now()-He>5e3&&ae()};function Dn(){yt||(yt=setInterval(()=>{document.visibilityState==="visible"&&ae()},Xa),document.addEventListener("visibilitychange",Za))}function En(){clearInterval(yt),yt=null,document.removeEventListener("visibilitychange",Za)}function _e(){let[e,a]=k(L);return Y(()=>(ft.add(a),Dn(),Date.now()-He>Xa&&ae(),()=>{ft.delete(a),ft.size||En()}),[]),e}var Te=null,ps=!1;function oi(){let e=_e(),[a,o]=k(null);if(Y(()=>{if(!e.loaded||e.error)return;if(Te===null){Te=new Set(e.items.map(r=>r.id));return}let i=e.items.filter(r=>!Te.has(r.id)&&!r.read);e.items.forEach(r=>Te.add(r.id)),i.length&&!ps&&(D(12),o({x:i[0],more:i.length-1,at:Date.now()}))},[e.items]),Y(()=>{if(!a)return;let i=setTimeout(()=>o(null),6e3);return()=>clearTimeout(i)},[a]),!a)return null;let{x:s,more:n}=a;return t`<button class="act-pop" key=${a.at} role="status" onClick=${()=>{D(),o(null),rn()}}>
    <${he} a=${s.who.avatar} name=${s.who.firstName} size=${38} />
    <span class="act-pop-t">${on(s)}${n>0&&t` <span class="muted">and ${n} more</span>`}</span>
    <span class="act-pop-x" aria-label="Dismiss" onClick=${i=>{i.stopPropagation(),o(null)}}>${v.plus()}</span>
  </button>`}function en(){let e=_e();return t`<button class="icon-btn bell" aria-label=${`Activity${e.unread?`, ${e.unread} new`:""}`} onClick=${rn}>
    <svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9a6 6 0 1 1 12 0c0 5 2 6.5 2 6.5H4S6 14 6 9"/><path d="M10 19a2 2 0 0 0 4 0"/></svg>
    ${e.unread>0&&t`<i class="bell-dot">${e.unread>9?"9+":e.unread}</i>`}
  </button>`}var ls=(e,a)=>{let o=Math.floor((a-e)/6e4);if(o<1)return"Just now";if(o<60)return`${o}m ago`;let s=Math.floor(o/60);if(s<24)return`${s}h ago`;let n=Math.floor(s/24);return n<7?`${n}d ago`:new Date(e).toLocaleDateString("en-GB",{day:"numeric",month:"short"})},Mn={kind:"water",e:"💧",l:"Watered your garden"},tn=e=>e.data?.kind==="water"?Mn:Mt.find(a=>a.kind===e.data?.kind)||Mt[0],sn={cheer:{ic:"heart",c:"#FF375F",f:"cheers"},buddy_request:{ic:"users",c:"#3B9BFF",f:"requests"},buddy_accepted:{ic:"users",c:"#30D158",f:"requests"},follow:{ic:"userPlus",c:"#BF5AF2",f:"requests"},follow_request:{ic:"userPlus",c:"#BF5AF2",f:"requests"},follow_accepted:{ic:"check",c:"#30D158",f:"requests"},sos:{ic:"lifebuoy",c:"#64D2FF",f:"buddies"},milestone:{ic:"medal",c:"#FFB340",f:"buddies"}},an=e=>e.kind==="milestone"&&e.data?.emoji==="💷";function nn(e){return e.kind==="cheer"&&e.data?.kind==="water"?{ic:"droplet",c:"#5AC8FA"}:an(e)?{ic:"pound",c:"#30D158"}:sn[e.kind]||{ic:"bell",c:"#3B9BFF"}}var Tn=({x:e})=>{let a=nn(e);return t`<i class="act-kind" style=${`--c:${a.c}`} aria-hidden="true">${v[a.ic]()}</i>`};function on(e){let a=t`<b>${e.who.firstName}</b>`;switch(e.kind){case"cheer":{if(e.data?.kind==="water")return t`${a} watered your garden 💧`;let o=tn(e);return t`${a} sent you ${o.e} <i>${o.l.toLowerCase()}</i>`}case"buddy_request":return t`${a} wants to be buddies`;case"buddy_accepted":return t`You and ${a} are now buddies`;case"follow":return t`${a} started following you`;case"follow_request":return t`${a} wants to follow you`;case"follow_accepted":return t`${a} accepted your follow request`;case"sos":return t`${a} was having a craving and asked for support`;case"milestone":return t`${a} hit <b class="act-hl">${e.data.label}</b> ${e.data.quit}`;default:return t`${a}`}}function Fn(e){let a=[...new Map(e.map(o=>[o.who.username,o.who.firstName])).values()];return a.length===1?t`<b>${a[0]}</b>`:a.length===2?t`<b>${a[0]}</b> and <b>${a[1]}</b>`:t`<b>${a[0]}</b>, <b>${a[1]}</b> and ${a.length-2} other${a.length===3?"":"s"}`}function Nn(e,a){let o=new Date(a);o.setHours(0,0,0,0);let s=o.getTime();return e>=s?"Today":e>=s-864e5?"Yesterday":e>=s-6*864e5?"This week":"Earlier"}var qn={cheer:1,follow:1};function xn(e,a){let o=[];for(let s of e){let n=Nn(s.at,a);(!o.length||o[o.length-1].b!==n)&&o.push({b:n,rows:[]}),o[o.length-1].rows.push(s)}for(let s of o){let n=[],i={};for(let r of s.rows)qn[r.kind]&&s.rows.filter(c=>c.kind===r.kind).length>=2?(i[r.kind]||(i[r.kind]={group:!0,kind:r.kind,id:`g:${s.b}:${r.kind}`,items:[],at:r.at},n.push(i[r.kind])),i[r.kind].items.push(r)):n.push(r);s.rows=n}return o}var In=e=>e.filter(a=>!a.read).length;function Ge(e){L={...L,items:e,unread:In(e)},Va(L),Fe()}var za=4500;function gt(e,a){let o=L.items.filter(r=>e.includes(r.id));if(!o.length)return;e.forEach(r=>Ye.add(r)),Ge(L.items.filter(r=>!e.includes(r.id)));let s=!1,n=!L.items.length&&e.length>1,i=Math.max(...o.map(r=>r.at));N(a,{ms:za,action:{label:"Undo",onClick:()=>{s=!0,e.forEach(r=>Ye.delete(r)),Ge([...L.items,...o].sort((r,c)=>c.at-r.at))}}}),setTimeout(async()=>{if(!s){try{await(n?Wt(null,i):Promise.all(e.map(r=>Wt(r))))}catch(r){e.forEach(c=>Ye.delete(c)),Ge([...L.items,...o].sort((c,h)=>h.at-c.at)),N(r.offline?"You’re offline, so nothing was cleared.":"Couldn’t clear that. Try again.");return}e.forEach(r=>Ye.delete(r))}},za+200)}function On(){X({title:"Clear all notifications?",text:"This empties Activity on all your devices. Buddy and follow requests still wait for you in Buddies and Profile.",confirm:"Clear all",onConfirm:()=>{D(15),gt(L.items.map(e=>e.id),"All cleared")}})}async function cs(e){let a=L.items.filter(s=>e.includes(s.id));if(!a.length)return;let o=a.every(s=>s.read);D(10),Ge(L.items.map(s=>e.includes(s.id)?{...s,read:!o}:s));try{await Promise.all(e.map(s=>na(s,o)))}catch(s){Ge(L.items.map(n=>e.includes(n.id)?{...n,read:o}:n)),N(s.offline?"You’re offline. Try again when you’re back.":"Couldn’t update that. Try again.")}}var Qa=88;function ds({onClear:e,onToggle:a,unread:o,children:s}){let[n,i]=k(0),[r,c]=k(!1),[h,d]=k(!1),$=fe(null),b=fe(0),l=y=>{b.current=y,i(y)},p=()=>{D(12),d(!0),setTimeout(e,260)},u=()=>{l(0),a()},C=y=>{let g=y.touches[0];$.current={x:g.clientX,y:g.clientY,base:b.current,dir:null}},w=y=>{let g=$.current;if(!g)return;let S=y.touches[0],A=S.clientX-g.x,B=S.clientY-g.y;g.dir||(Math.abs(A)>8&&Math.abs(A)>Math.abs(B)?(g.dir="h",c(!0)):Math.abs(B)>8&&(g.dir="v")),g.dir==="h"&&l(Math.max(-220,Math.min(140,g.base+A)))},m=()=>{let y=$.current;$.current=null,c(!1),!(!y||y.dir!=="h")&&(b.current>70?u():b.current<-160?p():l(b.current<-Qa/2?-Qa:0))};return t`<div class="act-swipe ${h?"gone":""} ${n<0||r?"open":""} ${n>0?"right":""}">
    <span class="act-mark ${n>70?"go":""}" aria-hidden="true">${o?"✓ Read":"● Unread"}</span>
    <button class="act-clear" tabindex=${n<0?0:-1} aria-hidden=${n<0?"false":"true"} onClick=${p}>Clear</button>
    <div class="act-slide ${r?"drag":""}" style=${`transform:translateX(${h?-420:n}px)`}
      onTouchStart=${C} onTouchMove=${w} onTouchEnd=${m} onTouchCancel=${m}
      onClickCapture=${y=>{b.current&&(y.stopPropagation(),y.preventDefault(),l(0))}}>
      ${s}
    </div>
  </div>`}var Ua=[{value:"all",label:"All"},{value:"cheers",label:"Cheers"},{value:"requests",label:"Requests"},{value:"buddies",label:"Buddies"}];function rn(){q(e=>t`<${Ln} close=${e} />`,{tall:!0})}function Ln({close:e}){let a=_e(),o=K(6e4),[s,n]=k({}),[i,r]=k("all"),[c,h]=k({});Y(()=>(ps=!0,()=>{ps=!1}),[]),Y(()=>{ae().then(m=>{m.unread&&aa().then(()=>{L={...L,unread:0},Fe()}).catch(()=>{})})},[]);let d=async(m,y,g)=>{D(10);try{await y(),n(S=>({...S,[m.id]:g})),N(g),De()}catch(S){N(S.message),S.queued&&n(A=>({...A,[m.id]:"Will send when you’re back online"}))}},$=a.items.filter(m=>i==="all"||sn[m.kind]?.f===i),b=xn($,o),l=m=>s[m.id]?t`<div class="act-done">✓ ${s[m.id]}</div>`:m.kind==="sos"&&m.who.buddy?t`<${Jt} who=${m.who} small class="act-cheers"
        onSent=${(y,g)=>n(S=>({...S,[m.id]:g?"Will send when you’re back online":`Sent ${y.e} ${y.l.toLowerCase()}`}))} />`:m.kind==="cheer"&&m.who.buddy?t`<button class="act-chip" onClick=${()=>d(m,()=>ta(m.who.username,"heart"),`Sent 💙 back to ${m.who.firstName}`)}>💙 Send one back</button>`:(m.kind==="buddy_request"||m.kind==="follow_request")&&m.state&&m.state!=="pending"?m.state==="accepted"?t`<div class="act-done">✓ Accepted</div>`:null:m.kind==="buddy_request"?t`<div class="act-btns">
      <button class="btn btn-primary sm" onClick=${()=>d(m,()=>Pt(m.who.username,!0),`You and ${m.who.firstName} are buddies`)}>Accept</button>
      <button class="btn btn-plain sm" onClick=${()=>d(m,()=>Pt(m.who.username,!1),"Declined")}>Decline</button></div>`:m.kind==="follow_request"?t`<div class="act-btns">
      <button class="btn btn-primary sm" onClick=${()=>d(m,()=>Rt(m.who.username,!0),`${m.who.firstName} can now see your profile`)}>Accept</button>
      <button class="btn btn-plain sm" onClick=${()=>d(m,()=>Rt(m.who.username,!1),"Declined")}>Decline</button></div>`:null,p=m=>t`<div class="act-item ${m.read?"":"new"}">
    <button class="act-av" aria-label=${`Open ${m.who.firstName}’s profile`} onClick=${()=>Xt(m.who.username)}>
      <${he} a=${m.who.avatar} name=${m.who.firstName} size=${44} />
      <${Tn} x=${m} />
    </button>
    <div class="act-main">
      <div class="act-t">${on(m)}</div>
      ${l(m)}
    </div>
    <span class="act-side"><span class="act-when">${ls(m.at,o)}</span>${!m.read&&t`<i class="act-dot" aria-label="New"></i>`}</span>
  </div>`,u=m=>{let y=an(m);return t`<div class="act-ms-card ${y?"money":""} ${m.read?"":"new"}">
      <span class="ms-confetti" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i></span>
      <div class="ms-top">
        <button class="act-av" aria-label=${`Open ${m.who.firstName}’s profile`} onClick=${()=>Xt(m.who.username)}><${he} a=${m.who.avatar} name=${m.who.firstName} size=${36} /></button>
        <span class="ms-who"><b>${m.who.firstName}</b> hit a milestone</span>
        <span class="act-side act-side-in"><span class="act-when">${ls(m.at,o)}</span>${!m.read&&t`<i class="act-dot" aria-label="New"></i>`}</span>
      </div>
      <div class="ms-ic" style=${`--c:${nn(m).c}`} aria-hidden="true">${y?v.pound():v.medal()}</div>
      <div class="ms-big">${m.data.label}</div>
      <div class="ms-sub">${m.data.quit}</div>
      ${s[m.id]?t`<div class="act-done">✓ ${s[m.id]}</div>`:m.who.buddy&&t`<${Jt} who=${m.who} small class="ms-cheers"
          onSent=${(g,S)=>n(A=>({...A,[m.id]:S?"Will send when you’re back online":`Sent ${g.e} ${g.l.toLowerCase()}`}))} />`}
    </div>`},C=m=>{let y=c[m.id],g=m.items.some(A=>!A.read),S=[...new Set(m.items.map(A=>m.kind==="cheer"?tn(A).e:"👤"))].slice(0,3).join("");return t`<div class="act-group-row">
      <button class="act-item act-stack ${g?"new":""} ${y?"open":""}" aria-expanded=${!!y} onClick=${()=>{D(),h(A=>({...A,[m.id]:!A[m.id]}))}}>
        <span class="stack-avs" aria-hidden="true">${[...new Map(m.items.map(A=>[A.who.username,A])).values()].slice(0,3).map((A,B)=>t`<span class="stack-av" key=${A.id} style=${`z-index:${3-B}`}><${he} a=${A.who.avatar} name=${A.who.firstName} size=${34} /></span>`)}</span>
        <span class="act-main">
          <span class="act-t">${Fn(m.items)} ${m.kind==="cheer"?t`sent you ${m.items.length} cheers ${S}`:t`started following you`}</span>
          <span class="act-more">${y?"Hide":`Show all ${m.items.length}`}${v.chevron()}</span>
        </span>
        <span class="act-side"><span class="act-when">${ls(m.items[0].at,o)}</span>${g&&t`<i class="act-dot" aria-label="New"></i>`}</span>
      </button>
      ${y&&t`<div class="stack-list">${m.items.map(A=>t`<${ds} key=${A.id} unread=${!A.read} onClear=${()=>gt([A.id],"Cleared")} onToggle=${()=>cs([A.id])}>${p(A)}<//>`)}</div>`}
    </div>`},w=m=>m.rows.reduce((y,g)=>y+(g.group?g.items.filter(S=>!S.read).length:g.read?0:1),0);return t`
    <${M} title="Activity"
      left=${a.items.length>0?t`<button class="link act-clear-all" onClick=${On}>Clear all</button>`:null}
      right=${t`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body act-sheet">
      ${a.items.length>0&&t`<div class="act-filter"><${H} small options=${Ua} value=${i} onChange=${r} /></div>`}
      ${a.error&&a.items.length>0&&t`<div class="act-stale" role="status">
        <span class="act-stale-t">${v.wifiOff()} ${a.error==="You’re offline."?"You’re offline.":"Couldn’t refresh."} Showing your last update.</span>
        <button class="link sm" disabled=${a.refreshing} onClick=${()=>{D(),ae()}}>${a.refreshing?"Trying…":"Try again"}</button>
      </div>`}
      ${a.loaded?a.error&&a.items.length===0?t`<div class="card act-empty"><div class="act-empty-ic" style="--c:#FF9F0A">${v.wifiOff()}</div><b>${a.error}</b><p class="muted">Your cheers and requests are safe. They’ll show up once Novum can reach the server.</p><button class="btn btn-tinted sm mt12" disabled=${a.refreshing} onClick=${()=>{D(),ae()}}>${a.refreshing?"Trying…":"Try again"}</button></div>`:a.items.length===0?t`<div class="card act-empty"><div class="act-empty-ic" style="--c:#3B9BFF">${v.bell()}</div><b>You’re all caught up</b><p class="muted">Cheers, requests and your buddies’ milestones will show up here.</p></div>`:$.length===0?t`<div class="card act-empty sm"><b>Nothing here</b><p class="muted">No ${Ua.find(m=>m.value===i).label.toLowerCase()} in the last 60 days.</p></div>`:b.map(m=>t`<section class="act-group" key=${m.b}>
          <h3 class="act-gh"><span>${m.b}</span>${w(m)>0&&t`<small>${w(m)} new</small>`}</h3>
          <div class="act-card">
            ${m.rows.map(y=>y.group?t`<${ds} key=${y.id} unread=${y.items.some(g=>!g.read)} onClear=${()=>gt(y.items.map(g=>g.id),`Cleared ${y.items.length}`)} onToggle=${()=>cs(y.items.map(g=>g.id))}>${C(y)}<//>`:t`<${ds} key=${y.id} unread=${!y.read} onClear=${()=>gt([y.id],"Cleared")} onToggle=${()=>cs([y.id])}>${y.kind==="milestone"?u(y):p(y)}<//>`)}
          </div>
        </section>`):t`<${nt} rows=${5} avatar />`}
      ${a.items.length>0&&t`<p class="muted center tiny act-foot">Swipe left to clear, right to mark as read or unread. Kept for 60 days.</p>`}
    </div>`}var Ne=[{tab:"home",e:"🏠",t:"Home",d:"Your streaks, money saved and what your body is doing right now. Craving? The big “Tap here” button gives you five minutes of guided breathing. The 🔔 at the top shows cheers from buddies."},{tab:"checkin",e:"✍️",t:"Check-in",d:"Twenty seconds a day: mood, cravings and sleep. The red dot means you haven’t checked in yet today. It’s how Novum spots your patterns."},{tab:"bot",e:"💬",t:"Nova",d:"Your AI coach, in the middle of the bar. Ask about cravings, workouts, sleep or habits: it knows your progress. You can change its look and name."},{tab:"fitness",e:"🏋️",t:"Fitness",d:"Log workouts set by set, follow a starter plan, and keep your goals and habits here too."},{tab:"profile",e:"🤝",t:"Profile",d:"Your Progress is here: charts, Rewind and craving patterns. Add buddies by username, choose what they see, set up notifications and change your avatar. Quitting is easier together."}],$s=new Set,hs=!1;function ln(){hs=!0,$s.forEach(e=>e(!0))}function ci({s:e,go:a}){let[o,s]=k(!e.tourDone||hs),[n,i]=k(0),[r,c]=k(null);if(Y(()=>{let l=p=>{i(0),s(p)};return $s.add(l),()=>$s.delete(l)},[]),Y(()=>{o&&a(Ne[n].tab,{quiet:!0})},[o,n]),ys(()=>{if(!o){document.documentElement.classList.remove("touring");return}document.documentElement.classList.add("touring");let l=()=>{let p=document.querySelector(`.tabbar .tab[data-tab="${Ne[n].tab}"]`);if(p){let u=p.getBoundingClientRect();c(u.left+u.width/2)}};return l(),window.addEventListener("resize",l),()=>{window.removeEventListener("resize",l),document.documentElement.classList.remove("touring")}},[o,n]),!o)return null;let h=Ne[n],d=n===Ne.length-1,$=()=>{D(15),hs=!1,s(!1),a("home",{quiet:!0}),x().tourDone||P(l=>{l.tourDone=!0})},b=()=>{D(),d?$():i(n+1)};return t`<div class="tour" role="dialog" aria-modal="true" aria-label="Novum tour">
    <div class="tour-dim" onClick=${b}></div>
    <div class="tour-card" key=${n}>
      <div class="tour-top"><span class="tour-e">${h.e}</span><span class="tour-step">${n+1} of ${Ne.length}</span>
        ${!d&&t`<button class="link sm tour-skip" onClick=${$}>Skip</button>`}</div>
      <h3 class="tour-t">${h.t}</h3>
      <p class="tour-d">${h.d}</p>
      <div class="tour-foot">
        <div class="tour-dots">${Ne.map((l,p)=>t`<i class=${p===n?"on":""}></i>`)}</div>
        <div class="tour-btns">
          ${n>0&&t`<button class="btn btn-plain sm" onClick=${()=>{D(),i(n-1)}}>Back</button>`}
          <button class="btn btn-primary sm" onClick=${b}>${d?"Let’s go":"Next"}</button>
        </div>
      </div>
    </div>
    ${r!=null&&t`<i class="tour-arrow" key=${"a"+n} style=${`left:${r}px`}></i>`}
  </div>`}function fi({s:e}){let[a,o]=k("active"),n=e.goals.map(i=>({g:i,p:pe(i,e)})).filter(({p:i})=>a==="done"?i.pct>=1:a==="active"?i.pct<1:!0);return t`
    <button class="card ny-mini tap" onClick=${kt}>
      <span class="ny-mini-y">2027</span>
      <span class="row-main"><span class="row-title">New Year ideas</span><span class="row-sub">Ready-made goals you can add in one tap</span></span>
      <span class="row-chev">${v.chevron()}</span>
    </button>

    ${e.goals.length===0?t`<${ra} emoji="🎯" title="No goals yet"
        text="Set goals for 2027 or any date. Habits you tick daily, targets you work towards, and one-off milestones."
        action=${t`<div class="empty-actions"><button class="btn btn-primary" onClick=${kt}>Browse ideas</button>
          <button class="btn btn-tinted" onClick=${()=>vs()}>Create your own</button></div>`} />`:t`
      <div class="pad-x mb12"><${H} options=${[{value:"active",label:"Active"},{value:"done",label:"Complete"},{value:"all",label:"All"}]} value=${a} onChange=${o} /></div>
      ${n.length===0&&t`<p class="muted center pad">${a==="done"?"Nothing complete yet. You’ll get there.":"Everything’s complete. Time for a new goal?"}</p>`}
      ${ye.map(i=>{let r=n.filter(({g:c})=>c.category===i.id);return r.length?t`<${E} key=${i.id} header=${i.label}>
          ${r.map(({g:c,p:h})=>t`<${Bn} key=${c.id} g=${c} p=${h} />`)}
        <//>`:null})}`}`}function Bn({g:e,p:a}){let o=(e.ticks||[]).includes(W());return t`<div class="row tap goal-row" role="button" tabindex="0" onClick=${()=>cn(e.id)}>
    <${$e} pct=${a.pct} size=${46} stroke=${5} color=${e.color}><span class="ring-emoji ring-gi" style=${`color:${e.color}`}><${me} g=${e} /></span><//>
    <span class="row-main">
      <span class="row-title">${e.name}</span>
      <span class="row-sub">${Ot(e)?`Counts from ${z(st(e).start,{day:"numeric",month:"short"})}`:a.label} · ${_t(e)}</span>
    </span>
    ${e.type==="habit"?t`<button class="tick ${o?"on":""}" style="--c:${e.color}" aria-pressed=${o} aria-label="Done today"
          onClick=${s=>{s.stopPropagation(),Ae(e.id)}}>${v.check()}</button>`:t`<span class="row-detail">${Math.round(a.pct*100)}%</span><span class="row-chev">${v.chevron()}</span>`}
  </div>`}function cn(e){q(a=>t`<${Pn} id=${e} close=${a} />`,{tall:!0})}function Pn({id:e,close:a}){let o=x(),s=o.goals.find(l=>l.id===e),[n,i]=k("");if(!s)return t`<${M} title="Goal" right=${t`<button class="link b" onClick=${a}>Done</button>`} />`;let r=pe(s,o),c=Ss(s.category),h=W(),d=()=>X({title:"Delete goal",text:`Delete “${s.name}”? Its history will be removed too.`,confirm:"Delete goal",onConfirm:()=>{a(),P(l=>{l.goals=l.goals.filter(p=>p.id!==e)}),N("Goal deleted")}}),$=()=>{let l=parseFloat(n);Number.isNaN(l)||(D(12),P(p=>{let u=p.goals.find(C=>C.id===e);u.entries=[...u.entries||[],{id:le(),date:h,value:l}]}),i(""))},b=null;if(s.type==="habit"){let l=(s.ticks||[]).includes(h),p=Se(s),u=Ys(s),C=u.filter(g=>g.done).length,w=Fs(new Date),m=Array.from({length:12},(g,S)=>oe(w,-7*(11-S))),y=new Set(s.ticks||[]);b=t`
      <button class="btn block big ${l?"btn-done":"btn-primary"}" style="--c:${s.color}" onClick=${()=>Ae(e)}>
        ${l?t`${v.check()} Done today`:"Mark done today"}</button>
      <div class="stats3">
        <div><b>${p.value}</b><span>${p.unit} streak</span></div>
        ${s.perWeek>=7?t`<div><b>${js(s)}</b><span>best streak</span></div>`:t`<div><b>${C}/${s.perWeek}</b><span>this week</span></div>`}
        <div><b>${(s.ticks||[]).length}</b><span>total</span></div>
      </div>
      <div class="card pad">
        <div class="mini-h">This week</div>
        <div class="weekdots">${u.map((g,S)=>t`<button class="wd ${g.done?"on":""} ${g.key===h?"today":""}" style="--c:${s.color}"
          disabled=${g.key>h} onClick=${()=>Ae(e,g.key)}><span>${"MTWTFSS"[S]}</span><i>${g.done?v.check():""}</i></button>`)}</div>
        <div class="mini-h mt16">Last 12 weeks</div>
        <div class="heat" style="--c:${s.color}">
          ${m.map(g=>t`<div class="heat-col">${Array.from({length:7},(S,A)=>{let B=W(oe(g,A));return t`<i class="${y.has(B)?"on":""} ${B>h?"future":""}" title=${z(B)}></i>`})}</div>`)}
        </div>
      </div>`}else if(s.type==="numeric"&&s.auto==="money")b=t`<div class="card pad info">💷 This goal fills itself from your quit counters. Every hour you stay quit adds to it, counting from ${z(st(s).start)}.</div>`;else if(s.type==="numeric"&&s.auto==="weight")b=t`<div class="card pad info">⚖️ Uses the latest weight from your Profile.</div>
      <button class="btn btn-tinted block" onClick=${ms}>Log weight</button>`;else if(s.type==="numeric"){let l=[...s.entries||[]].reverse();b=t`
      <div class="card entry-add">
        <input type="number" inputmode="decimal" step="any" placeholder=${s.mode==="level"?`New value${s.unit?" ("+s.unit+")":""}`:s.unit==="£"?"Amount you saved (£)":`Add amount${s.unit?" ("+s.unit+")":""}`}
          value=${n} onInput=${p=>i(p.target.value)} onKeyDown=${p=>p.key==="Enter"&&$()} />
        <button class="btn btn-primary sm" disabled=${n===""} onClick=${$}>${s.mode==="level"?"Log":"Add"}</button>
      </div>
      ${l.length>0&&t`<${E} header="History">
        ${l.slice(0,30).map(p=>t`<div class="row" key=${p.id}>
          <span class="row-main"><span class="row-title">${s.mode==="level"?"":"+"}${p.value}${s.unit?" "+s.unit:""}</span><span class="row-sub">${z(p.date)}</span></span>
          <button class="icon-btn muted" aria-label="Delete entry" onClick=${()=>P(u=>{let C=u.goals.find(w=>w.id===e);C.entries=C.entries.filter(w=>w.id!==p.id)})}>${v.trash()}</button>
        </div>`)}
      <//>`}`}else if(s.type==="quit"){let l=o.quits.find(p=>p.id===s.quitId)||o.quits[0];b=t`<div class="card pad info">${l.emoji} Linked to your ${l.label.toLowerCase()} counter. Every day you stay ${l.label} free ${s.period==="2027"?`from ${z(Gs(s,l))} to the end of 2027 `:""}fills this ring, including the days before you added this goal.</div>`}else b=t`<button class="btn block big ${s.done?"btn-done":"btn-primary"}" style="--c:${s.color}"
      onClick=${()=>{D(15),P(l=>{let p=l.goals.find(u=>u.id===e);p.done=!p.done,p.doneDate=p.done?h:null}),s.done||N("Milestone complete 🎉")}}>
      ${s.done?t`${v.check()} Completed`:"Mark as complete"}</button>`;return t`
    <${M} left=${t`<button class="link" onClick=${()=>vs(s)}>Edit</button>`}
      right=${t`<button class="link b" onClick=${a}>Done</button>`} />
    <div class="sheet-body">
      <div class="detail-hero">
        <${$e} pct=${r.pct} size=${168} stroke=${18} color=${s.color}>
          <div class="dh-in"><span class="dh-e dh-gi" style=${`color:${s.color}`}><${me} g=${s} /></span><b>${Math.round(r.pct*100)}%</b></div>
        <//>
        <h2 class="dh-name">${s.name}</h2>
        <div class="dh-label">${r.label} <span class="muted">${r.sub}</span></div>
        ${Ot(s)&&t`<div class="dh-note">Counts from ${z(st(s).start)}. Ticks before then still build your streak.</div>`}
        <div class="chips"><span class="chip" style="--c:${c.color}">${c.label}</span><span class="chip">${rt(s)}</span><span class="chip">${_t(s)}</span></div>
      </div>
      ${b}
      <button class="btn btn-plain danger block mt16" onClick=${d}>Delete goal</button>
    </div>`}function vs(e){q(a=>t`<${Rn} goal=${e} close=${a} />`,{tall:!0})}function Rn({goal:e={},close:a}){let o=!!e.id,[s,n]=k(()=>({name:"",icon:"target",emoji:"🎯",color:"#3B9BFF",category:"habits",type:"habit",perWeek:7,remindAt:"",period:"2027",end:"2027-12-31",mode:"sum",auto:"",unit:"",target:"",startValue:"",quitId:x().quits[0]?.id||"",...e})),i=l=>n(p=>({...p,...l})),r=x(),c=s.auto==="weight"?"weight":s.mode==="level"?"level":s.unit==="£"?"money":"sum",h=l=>i(l==="money"?{auto:"",unit:"£",mode:"sum"}:l==="weight"?{auto:"weight",unit:"kg",mode:"level",startValue:s.startValue===""?+(we(r.profile)||0).toFixed(1):s.startValue}:{auto:"",mode:l,unit:s.auto||s.unit==="£"?"":s.unit}),d=s.type!=="numeric"||s.target!==""&&!Number.isNaN(parseFloat(s.target)),$=s.name.trim()&&d&&(s.period==="2027"||s.end),b=()=>{if(!$)return;D(15);let l={...s,name:s.name.trim(),target:s.target===""?"":parseFloat(s.target),startValue:s.startValue===""?"":parseFloat(s.startValue)};P(p=>{if(o){let u=p.goals.findIndex(C=>C.id===e.id);u>=0&&(p.goals[u]={...p.goals[u],...l})}else p.goals.push({ticks:[],entries:[],...l,id:le(),start:W(),createdAt:new Date().toISOString()})}),a(),N(o?"Goal updated":"Goal added")};return t`
    <${M} title=${o?"Edit goal":"New goal"}
      left=${t`<button class="link" onClick=${a}>Cancel</button>`}
      right=${t`<button class="link b" disabled=${!$} onClick=${b}>${o?"Save":"Add"}</button>`} />
    <div class="sheet-body">
      <div class="editor-hero">
        <div class="eh-icon" style="background:${s.color}"><${me} g=${s} /></div>
        <input class="eh-name" placeholder="Goal name" value=${s.name} onInput=${l=>i({name:l.target.value})} maxlength="60" />
      </div>

      <${E} header="Icon">
        <div class="icon-grid" style=${`--c:${s.color}`}>${Oa.map(l=>t`<button key=${l.k} class="gi-btn ${Ee(s)?.k===l.k?"on":""}" aria-label=${l.l} aria-pressed=${Ee(s)?.k===l.k} onClick=${()=>{D(),i({icon:l.k,emoji:l.e})}}>${l.s()}</button>`)}</div>
      <//>
      <${E} header="Colour">
        <div class="swatches">${Cs.map(l=>t`<button class="sw ${s.color===l?"on":""}" style="--c:${l}" aria-label=${l} onClick=${()=>{D(),i({color:l})}}></button>`)}</div>
      <//>
      <${E} header="Category">
        <div class="chip-row">${ye.map(l=>t`<button class="chip big ${s.category===l.id?"on":""}" style="--c:${l.color}" onClick=${()=>{D(),i({category:l.id})}}>${l.label}</button>`)}</div>
      <//>

      <${E} header="Type" footer=${{habit:"Tick it off on the days you do it. Builds a streak.",numeric:"Work towards a number, like km run, money saved or a weight.",milestone:"A one-off achievement you mark as done.",quit:"Fills automatically every day you stay quit."}[s.type]}>
        <div class="pad"><${H} options=${[{value:"habit",label:"Habit"},{value:"numeric",label:"Target"},{value:"milestone",label:"Milestone"},...x().quits.length?[{value:"quit",label:"Stay quit"}]:[]]}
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
            value=${c} onChange=${h} /></div>
          ${!s.auto&&c!=="money"&&t`<${R} label="Unit"><input placeholder="km, books, hours…" value=${s.unit} onInput=${l=>i({unit:l.target.value})} /><//>`}
          ${(c==="level"||c==="weight")&&t`<${R} label="Starting at"><input type="number" inputmode="decimal" step="any" placeholder="0" value=${s.startValue} onInput=${l=>i({startValue:l.target.value})} /><//>`}
          <${R} label="Target"><input type="number" inputmode="decimal" step="any" placeholder=${c==="money"?"1000":"100"} value=${s.target} onInput=${l=>i({target:l.target.value})} /><//>
`}
        ${s.type==="quit"&&t`<div class="pad"><${H} options=${r.quits.map(l=>({value:l.id,label:`${l.emoji} ${l.label}`}))} value=${s.quitId} onChange=${l=>i({quitId:l})} /></div>`}
      <//>

      <${E} header="Deadline">
        <div class="pad"><${H} options=${[{value:"2027",label:"Until end of 2027"},{value:"date",label:"Pick a date"}]} value=${s.period} onChange=${l=>i({period:l})} /></div>
        ${s.period==="date"&&t`<${R} label="Finish by"><input type="date" value=${s.end} min=${W()} onInput=${l=>i({end:l.target.value})} /><//>`}
      <//>
      <button class="btn btn-primary block big" disabled=${!$} onClick=${b}>${o?v.check():v.plus()} ${o?"Save changes":"Add goal"}</button>
    </div>`}function kt(){q(e=>t`<${Wn} close=${e} />`,{tall:!0})}function Wn({close:e}){let a=x(),o=Math.ceil((Ce-Date.now())/G),s=new Set(a.goals.map(c=>c.preset).filter(Boolean)),n=c=>{D(15),P(h=>h.goals.push({ticks:[],entries:[],...c.make(h),preset:c.key,id:le(),start:W(),createdAt:new Date().toISOString()})),N("Added to your goals")},i=c=>{let h=x().goals.find($=>$.preset===c.key);if(!h)return;let d=()=>{D(10),P($=>{$.goals=$.goals.filter(b=>b.preset!==c.key)}),N("Removed from your goals")};(h.ticks||[]).length||(h.entries||[]).length||h.done?X({title:"Remove goal",text:`Remove “${h.name}”? Its progress so far will be deleted.`,confirm:"Remove",onConfirm:d}):d()},r=c=>c.type==="habit"?`${c.perWeek>=7?"Daily":c.perWeek+"× a week"} habit`:c.type==="numeric"?c.unit==="£"?`Log what you save · target £${Number(c.target).toLocaleString("en-GB")}`:c.auto==="weight"?`Target ${c.target} kg · edit to suit you`:`Target · ${c.target} ${c.unit}`:c.type==="quit"?"Linked to your quit counter":"One-off milestone";return t`
    <${M} right=${t`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body">
      <div class="ny-hero">
        <div class="ny-year xl">2027</div>
        <div class="ny-t">A new standard.</div>
        <p class="muted">${o>0?`${o} days until 1 January. `:""}Tap <b>+</b> to add a goal as it is (tap the tick to remove it), or tap a goal to change it first.</p>
      </div>
      ${ye.map(c=>{let h=[...As(a),...Ds].filter(d=>d.make(a).category===c.id);return h.length?t`<${E} key=${c.id} header=${c.label}>
          ${h.map(d=>{let $=d.make(a),b=s.has(d.key),l=a.goals.find(p=>p.preset===d.key);return t`<div class="row tap" key=${d.key} role="button" onClick=${()=>l?cn(l.id):vs({...$,preset:d.key})}>
              <span class="row-ic tinted" style=${`--c:${$.color}`}><${me} g=${$} /></span>
              <span class="row-main"><span class="row-title">${$.name}</span><span class="row-sub">${r($)}</span></span>
              <button class="add-pill ${b?"on":""}" aria-pressed=${b} aria-label=${b?`Remove ${$.name}`:`Add ${$.name}`}
                onClick=${p=>{p.stopPropagation(),b?i(d):n(d)}}>${b?v.check():v.plus()}</button>
            </div>`})}
        <//>`:null})}
    </div>`}var wt=e=>{let a=e.trim();return a&&a[0].toUpperCase()+a.slice(1)},bs=["✨","🍄","❄️","💊","💉","🌿","🍃","💨","🚬","🍺","🍷","🥃","🎰","🎲","📱","🎮","💻","☕","🥤","⚡","🍫","🍬","🍔","🛒","💳","🔞","🧠","🔥","🚫","🌱"],jn=["#3B9BFF","#5AC8FA","#30D158","#A2D96A","#FFD60A","#FF9F0A","#FF453A","#FF375F","#BF5AF2","#AC8E68"];function dn({emoji:e,color:a,onEmoji:o,onColor:s}){let n=bs.includes(e)?bs:[e,...bs];return t`<div class="ql">
    <div class="ql-grid" role="radiogroup" aria-label="Icon">
      ${n.map(i=>t`<button key=${i} role="radio" aria-checked=${i===e} class="ql-e ${i===e?"on":""}" style="--c:${a}" onClick=${()=>{D(6),o(i)}}>${i}</button>`)}
    </div>
    <div class="ql-cols" role="radiogroup" aria-label="Colour">
      ${jn.map(i=>t`<button key=${i} role="radio" aria-checked=${i===a} aria-label=${i} class="ql-c ${i===a?"on":""}" style="--c:${i}" onClick=${()=>{D(6),s(i)}}></button>`)}
    </div>
  </div>`}function Ke(){q(e=>t`<${Yn} close=${e} />`,{tall:!0})}function Yn({close:e}){let a=x(),o=new Set(a.quits.map(A=>A.kind)),s=ge.filter(A=>A.custom||!o.has(A.kind)),[n,i]=k(null),[r,c]=k(""),[h,d]=k(Oe(new Date)),[$,b]=k(""),[l,p]=k("month"),[u,C]=k("✨"),[w,m]=k("#5AC8FA"),y=n?ks(n):null,g=n&&h&&(n!=="other"||r.trim()),S=()=>{D(15),P(A=>A.quits.push({id:n==="other"&&o.has("other")?`other-${le()}`:n,kind:n,label:n==="other"?wt(r).slice(0,24):y.label,emoji:n==="other"?u:y.emoji,color:n==="other"?w:y.color,start:h,monthly:Nt(parseFloat($)||0,l),costPer:l,best:0,resets:[]})),e(),N(`${n==="other"?wt(r):y.label} added`)};return t`
    <${M} title="Add something to quit" left=${t`<button class="link" onClick=${e}>Cancel</button>`} right=${t`<button class="link b" disabled=${!g} onClick=${S}>Add</button>`} />
    <div class="sheet-body">
      <div class="pick-grid">
        ${s.map(A=>t`<button class="pick ${n===A.kind?"on":""}" style="--c:${A.color}" onClick=${()=>{D(),i(A.kind)}}>
          <span class="pick-e">${A.emoji}</span><span class="pick-l">${A.label}</span><span class="pick-tick">${v.check()}</span></button>`)}
      </div>
      ${n&&t`
        <${E} header="Details" footer="Quitting soon? Pick a future date and Novum will count down to it.">
          ${n==="other"&&t`<${R} label="What is it?"><input placeholder="e.g. Mushrooms, cocaine, social media" autocapitalize="sentences" maxlength="24" value=${r} onInput=${A=>c(A.target.value)} /><//>`}
          <${R} label="Quit at"><input type="datetime-local" value=${h} onInput=${A=>d(A.target.value)} /><//>
          <${Kt} value=${$} per=${l} onValue=${b} onPer=${p} />
        <//>
        ${n==="other"&&t`<${E} header="Icon and colour" footer="You can change these later in Edit details.">
          <${dn} emoji=${u} color=${w} onEmoji=${C} onColor=${m} />
        <//>`}
        <button class="btn btn-primary block big" disabled=${!g} onClick=${S}>Add</button>`}
    </div>`}function ze(e){q(a=>t`<${Hn} id=${e} close=${a} />`,{tall:!0})}function Gn(e){q(a=>t`<${_n} id=${e} close=${a} />`,{tall:!0})}function Hn({id:e,close:a}){let[o,s]=k(x());Y(()=>ce(s),[]);let n=K(3e4),i=o.quits.find(u=>u.id===e);if(!i)return t`<${M} title="Removed" right=${t`<button class="link b" onClick=${a}>Done</button>`} />`;let r=O(i,n),c=r/G,h=Q(i).getTime()>n,d=ot(c),$=Math.max(i.best||0,r),b=V(i,r),l=Math.floor(r%G/36e5),p=(u,C,w)=>t`<button class="qv-act" onClick=${w}><span style=${`--c:${i.color}`}>${u}</span><small>${C}</small></button>`;return t`
    <${M} title=${`${i.emoji} ${i.label}`} right=${t`<button class="link b" onClick=${a}>Done</button>`} />
    <div class="sheet-body">
      <div class="qv-hero" style=${`--c:${i.color}`}>
        <${$e} pct=${h?0:d.pct} size=${188} stroke=${14} color=${i.color}>
          <div class="qv-in">
            ${h?t`<b>${de(-c)}</b><span>until you start</span>`:t`<b>${Math.floor(c)}</b><span>${Math.floor(c)===1?"day":"days"} free</span><small>+ ${l} hr${l===1?"":"s"}</small>`}
          </div>
        <//>
        ${!h&&d.next&&t`<p class="qv-next">${de(d.next.days-c)} to <b>${d.next.label}</b></p>`}
      </div>
      <div class="qv-stats">
        <div><b>${Math.floor($/G)}</b><span>best run</span></div>
        <div><b>${j(b,0)}</b><span>saved</span></div>
        <div><b>${(i.resets||[]).length}</b><span>restart${(i.resets||[]).length===1?"":"s"}</span></div>
      </div>
      ${(i.resets||[]).length>0&&i.monthly>0&&t`<p class="muted center tiny">Saved overall, slips included: <b>${j(Rs(i),0)}</b></p>`}
      <div class="qv-acts">
        ${!h&&p(v.share(),"Share",()=>dt(ct([i],c,b)))}
        ${te(i)&&p(v.pulse(),"Timeline",()=>Qe(e))}
        ${!h&&p(v.undo(),"I slipped",()=>{a(),setTimeout(()=>fs(e),350)})}
      </div>
      <button class="card qv-edit tap" onClick=${()=>Gn(e)}>
        <span class="row-main"><span class="row-title">Edit details</span>
          <span class="row-sub">Quit ${z(Q(i),{day:"numeric",month:"short"})} · ${Ls(i)} · ${ue(i)} min a day</span></span>
        <span class="row-chev">${v.chevron()}</span>
      </button>
    </div>`}function _n({id:e,close:a}){let s=x().quits.find(_=>_.id===e),[n,i]=k(s?.start||""),[r,c]=k(Os(s)),[h,d]=k(s?.costPer||"month"),[$,b]=k(String(s?ue(s):20)),[l,p]=k(s?.emoji||"✨"),[u,C]=k(s?.color||"#5AC8FA"),[w,m]=k(s?.label||"");if(!s)return t`<${M} title="Removed" right=${t`<button class="link b" onClick=${a}>Done</button>`} />`;let y=Oe(oe(new Date,60)),g=s.kind==="other",S=n&&!Number.isNaN(Ie(n).getTime())&&n<=y&&!(parseFloat(r)<0)&&(!g||w.trim()),A=()=>{S&&(D(12),P(_=>{let U=_.quits.find(F=>F.id===e);U.start=n,U.emoji=l,U.color=u,g&&(U.label=wt(w).slice(0,24)),U.monthly=Nt(parseFloat(r)||0,h),U.costPer=h;let f=parseFloat($);Number.isFinite(f)&&f>=0&&(U.minutes=Math.min(1440,f))}),a())},B=()=>X({title:`Remove ${s.label}`,danger:!0,text:`This removes the ${s.label.toLowerCase()} counter, its milestones and its money tracking. Check-ins and goals stay.`,confirm:"Remove",onConfirm:()=>{Le(),P(_=>{_.quits=_.quits.filter(U=>U.id!==e)}),N(`${s.label} removed`)}});return t`
    <${M} title="Edit details" left=${t`<button class="link" onClick=${a}>Cancel</button>`} right=${t`<button class="link b" disabled=${!S} onClick=${A}>Save</button>`} />
    <div class="sheet-body">
      <div class="ql-hero"><span class="ql-big" style="--c:${u}">${l}</span><b>${g&&wt(w)||s.label}</b></div>
      ${g&&t`<${E} header="Name"><${R} label="What is it?"><input autocapitalize="sentences" maxlength="24" value=${w} onInput=${_=>m(_.target.value)} /><//><//>`}
      <${E} header="Icon and colour">
        <${dn} emoji=${l} color=${u} onEmoji=${p} onColor=${C} />
      <//>
      <${E} header="Quit date and time" footer="Quitting soon? You can pick a date up to 60 days ahead.">
        <${R} label="Quit at"><input type="datetime-local" value=${n} max=${y} onInput=${_=>i(_.target.value)} /><//>
      <//>
      <${E} header="What it cost you" footer="Whichever is easier to work out. If it varied, use a middle figure.">
        <${Kt} value=${r} per=${h} onValue=${c} onPer=${d} />
      <//>
      <${E} header="Time it took" footer=${`Minutes a day, roughly: buying, using, recovering.${Tt[s.kind]?` Usually ${Tt[s.kind]} minutes for ${s.kind==="weed"?"cannabis":"nicotine"}.`:""} Used for “time reclaimed” on Home.`}>
        <${R} label="Per day (min)"><input type="number" inputmode="numeric" min="0" max="1440" value=${$} onInput=${_=>b(_.target.value)} /><//>
      <//>
      <button class="btn btn-plain danger block mt16" onClick=${B}>Remove ${s.label} from Novum</button>
    </div>`}function Qe(e){q(a=>t`<${Kn} initial=${e} close=${a} />`,{tall:!0})}function Kn({initial:e,close:a}){let s=x().quits.filter($=>te($)),[n,i]=k(e),r=s.find($=>$.id===n)||s[0];if(!r)return t`<${M} title="Recovery timeline" right=${t`<button class="link b" onClick=${a}>Done</button>`} />`;let c=O(r)/36e5,h=te(r)||[],d=$=>$===0?"Before you start":$<1?`${Math.round($*60)} minutes`:$<48?`${$} hours`:$<336?`${Math.round($/24)} days`:$<1440?`${Math.round($/168)} weeks`:$<8760?`${Math.round($/730)} months`:"1 year";return t`
    <${M} title="Recovery timeline" right=${t`<button class="link b" onClick=${a}>Done</button>`} />
    <div class="sheet-body">
      ${s.length>1&&t`<div class="pad-b"><${H} small=${s.length>3} options=${s.map($=>({value:$.id,label:`${$.emoji} ${$.label}`}))} value=${r.id} onChange=${i} /></div>`}
      <ol class="timeline" style="--c:${r.color}">
        ${h.map($=>{let b=c>=$.h;return t`<li class=${b?"done":""}>
            <span class="tl-dot">${b?v.check():""}</span>
            <div class="tl-when">${d($.h)} · ${$.area}${b?"":t` <em>in ${de(($.h-c)/24)}</em>`}</div>
            <div class="tl-title">${$.title}</div>
            <div class="tl-text">${$.text}</div>
          </li>`})}
      </ol>
      <p class="disclaimer">${ws}</p>
    </div>`}function fs(e){q(a=>t`<${zn} id=${e} close=${a} />`,{tall:!0})}function zn({id:e,close:a}){let o=x(),s=o.quits.filter(f=>Q(f)<=new Date),[n,i]=k(e&&s.some(f=>f.id===e)?e:s[0]?.id),[r,c]=k("now"),[h,d]=k(Oe(new Date)),[$,b]=k([]),[l,p]=k(""),[u,C]=k(null),w=o.quits.find(f=>f.id===n);if(!w)return t`<${M} title="Slipped up" right=${t`<button class="link b" onClick=${a}>Done</button>`} />
    <div class="sheet-body"><p class="muted center sheet-intro">There’s no running counter to reset yet.</p></div>`;if(u)return t`
    <${M} right=${t`<button class="link b" onClick=${a}>Done</button>`} />
    <div class="sheet-body slip-done">
      <div class="wiz-emoji">🌱</div>
      <h2 class="auth-title center">Fresh start</h2>
      <p class="wiz-sub center">Your ${w.label.toLowerCase()} counter starts again now. That’s all a slip is: a restart, not a reset of you.</p>
      <div class="stats3">
        <div><b>${Math.floor(u.best/G)}</b><span>best run (days)</span></div>
        <div><b>${j(u.life,0)}</b><span>saved overall</span></div>
        <div><b>1 day</b><span>next milestone</span></div>
      </div>
      <button class="btn btn-primary block big" onClick=${()=>{a(),setTimeout(pt,300)}}>Breathe for a minute</button>
      <button class="btn btn-plain block big" onClick=${a}>I’m okay</button>
    </div>`;let m=r==="now"?new Date:Ie(h),y=r==="now"||!Number.isNaN(m.getTime())&&m<=new Date&&m>=Q(w),g=Math.max(0,(y?m:new Date)-Q(w)),S=Math.max(w.best||0,g),A=Ps(w)-O(w),B=V(w,A+g),_=f=>{D(6),b($.includes(f)?$.filter(F=>F!==f):[...$,f])},U=()=>{y&&(Bs(w.id,{at:m,triggers:$,note:l.trim()}),D(15),C({best:S,life:B}))};return t`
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
      <${E} header="When" footer=${y?"":t`<span class="err">Pick a time after your quit date and not in the future.</span>`}>
        <div class="pad"><${H} options=${[{value:"now",label:"Just now"},{value:"earlier",label:"Earlier"}]} value=${r} onChange=${c} /></div>
        ${r==="earlier"&&t`<${R} label="At"><input type="datetime-local" value=${h} max=${Oe(new Date)} onInput=${f=>d(f.target.value)} /><//>`}
      <//>
      <${E} header="What set it off?" footer="Optional. Spotting patterns is how next time goes differently. They show up in Progress.">
        <div class="chip-row">${Es.map(f=>t`<button class="chip big ${$.includes(f)?"on":""}" aria-pressed=${$.includes(f)} onClick=${()=>_(f)}>${f}</button>`)}</div>
      <//>
      <${E} header="Anything else?">
        <div class="note-wrap"><textarea class="note" rows="2" maxlength="280" placeholder="What happened, how you felt, what might help next time…" value=${l} onInput=${f=>p(f.target.value)}></textarea></div>
      <//>
      <div class="card pad slip-keep">
        <div><span>🏅</span><span>Your best run of <b>${Math.floor(S/G)} day${Math.floor(S/G)===1?"":"s"}</b> stays on record.</span></div>
        ${w.monthly>0&&t`<div><span>💷</span><span>You’ve still saved <b>${j(B,0)}</b> overall. That doesn’t go anywhere.</span></div>`}
      </div>
      <button class="btn btn-primary block big" disabled=${!y} onClick=${U}>Restart my counter</button>
    </div>`}var be=864e5;function un({s:e}){let[a,o]=k(0),s=Ms(e.quits);if(!s.length)return null;let n=new Date,i=Math.floor(Date.UTC(n.getFullYear(),n.getMonth(),n.getDate())/be),r=s[(i*7+a)%s.length];return t`<section class="group">
    <div class="card tip-card">
      <div class="tip-top"><span class="tip-k">${a?"Another tip":"Tip of the day"}</span>
        <button class="link sm tip-next" onClick=${()=>{D(),o(a+1)}} aria-label="Show another tip">Another ↻</button></div>
      <div class="tip-body" key=${r.t}><span class="tip-e" aria-hidden="true">${r.e}</span><p class="tip-t">${r.t}</p></div>
    </div>
  </section>`}var Qn=[{value:182,label:"6 months"},{value:365,label:"1 year"}];function Un(e,a,o=Date.now()){let s=o+a*be,n=e.quits.reduce(($,b)=>$+V(b,O(b,o)),0),i=e.quits.reduce(($,b)=>$+V(b,O(b,s)),0),r=[],c=[];for(let $ of e.quits){let b=O($,o),l=O($,s);for(let u of te($)||[])u.h*36e5>b&&u.h*36e5<=l&&r.push({q:$,x:u});let p=Xe.filter(u=>u.days*be>b&&u.days*be<=l).pop();p&&c.push({q:$,m:p,days:Math.floor(l/be)})}let h=[...e.wishlist].sort(($,b)=>$.price-b.price).filter($=>$.price>n&&$.price<=i),d=Math.max(0,...e.quits.map($=>Math.floor(O($,s)/be)));return{at:s,savedNow:n,savedThen:i,gain:i-n,unlocks:r,milestones:c,wishes:h,days:d}}function pn({s:e}){let a=K(6e4),[o,s]=k(182);if(!e.quits.length)return null;let n=Un(e,o,a),i=new Date(n.at).toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric"}),r=n.unlocks.slice(-4);return t`<section class="group">
    <div class="group-h-row"><h2 class="group-h">Future you</h2>
      <${H} small options=${Qn} value=${o} onChange=${s} /></div>
    <div class="card fy-card">
      <p class="fy-when">On <b>${i}</b>, if you keep going:</p>
      <div class="fy-stats">
        ${n.savedThen>0&&t`<div class="fy-stat fy-saved"><span class="fy-k"><span class="fy-kic" style="--c:#30D158">${v.pound()}</span>Saved</span><b>${j(n.savedThen,0)}</b><small>+${j(n.gain,0)} from today</small></div>`}
        <div class="fy-stat fy-free"><span class="fy-k"><span class="fy-kic" style="--c:#3B9BFF">${v.calendar()}</span>Free for</span><b>${n.days} days</b><small>${n.milestones.length?`${n.milestones[n.milestones.length-1].m.label} badge earned`:"and counting"}</small></div>
      </div>
      ${r.length>0&&t`<div class="fy-list">
        <div class="fy-lh">What your body will have done</div>
        ${r.map(({q:c,x:h})=>t`<div class="fy-row" key=${c.id+h.h}>
          <span class="fy-dot" style="--c:${c.color}"></span>
          <span class="fy-main"><b>${h.title}</b><span>${h.text}</span></span>
        </div>`)}
        ${n.unlocks.length>r.length&&t`<div class="fy-more">and ${n.unlocks.length-r.length} more changes before that</div>`}
      </div>`}
      ${n.wishes.length>0&&t`<div class="fy-wish"><span class="fy-kic" style="--c:#FFD60A">${v.gift()}</span><span>Enough for <b>${n.wishes[n.wishes.length-1].name}</b>${n.wishes.length>1?` and ${n.wishes.length-1} more on your list`:""}</span></div>`}
    </div>
    <p class="group-f">Based on what you used to spend. Health changes are typical timings, not medical advice.</p>
  </section>`}function $n(e,a=Date.now()){let o=e.quits.reduce((n,i)=>n+O(i,a)/be*ue(i),0),s=e.quits.filter(n=>Q(n).getTime()<=a).reduce((n,i)=>n+ue(i),0);return{hours:o/60,perDay:s}}var hn=e=>e>=60?`${Math.floor(e/60)}h${e%60?` ${Math.round(e%60)}m`:""}`:`${Math.round(e)} min`;function mn(){D(),q(e=>t`<${Vn} close=${e} />`)}function Vn({close:e}){let a=x(),[o,s]=k(Object.fromEntries(a.quits.map(i=>[i.id,String(ue(i))]))),n=()=>{D(12),P(i=>{i.quits.forEach(r=>{let c=parseFloat(o[r.id]);Number.isFinite(c)&&c>=0&&(r.minutes=Math.min(1440,c))})}),e()};return t`
    <${M} title="Time it took" left=${t`<button class="link" onClick=${e}>Cancel</button>`} right=${t`<button class="link b" onClick=${n}>Save</button>`} />
    <div class="sheet-body">
      <p class="muted center sheet-intro">Roughly how many minutes a day did each one take? Buying, using, being away, recovering. A middle guess is fine.</p>
      <div class="card list">${a.quits.map(i=>t`<label class="field" key=${i.id}><span class="field-l">${i.emoji} ${i.label}</span>
        <span class="field-c"><input type="number" inputmode="numeric" min="0" max="1440" value=${o[i.id]} onInput=${r=>s({...o,[i.id]:r.target.value})} /> min</span></label>`)}</div>
      <p class="muted center tiny mt12">As a guide: nicotine usually takes 10–30 minutes a day, cannabis 10–45.</p>
    </div>`}var Jn=ie(()=>import("./c-FUY3AG5R.js"),"startWorkout"),Xn=ie(()=>import("./c-FUY3AG5R.js"),"openLogger");function gs(e){let a=Date.now(),o=Math.min(...e.map(s=>O(s,a)/G));dt(ct(e,o,e.reduce((s,n)=>s+V(n,O(n,a)),0)))}function Zn(e){let a=Date.now(),o=n=>Math.floor(O(n,a)/G),s=Math.floor(Math.min(...e.map(n=>O(n,a)))/G);q(n=>t`<${M} title="Share a streak" right=${t`<button class="link b" onClick=${n}>Cancel</button>`} />
    <div class="sheet-body">
      <p class="muted center sheet-intro">Which streak would you like to share?</p>
      <div class="card list">
        ${e.map(i=>t`<button class="row tap" key=${i.id} onClick=${()=>{n(),setTimeout(()=>gs([i]),350)}}>
          <span class="row-ic tinted" style=${`--c:${i.color}`}>${i.emoji}</span>
          <span class="row-main"><span class="row-title">${i.label}</span><span class="row-sub">${o(i)} day${o(i)===1?"":"s"} free</span></span>
          <span class="row-chev">${v.chevron()}</span></button>`)}
        <button class="row tap" onClick=${()=>{n(),setTimeout(()=>gs(e),350)}}>
          <span class="row-ic tinted" style="--c:#3B9BFF">${v.sparkle()}</span>
          <span class="row-main"><span class="row-title">All of them</span><span class="row-sub">${s} day${s===1?"":"s"} free of every one</span></span>
          <span class="row-chev">${v.chevron()}</span></button>
      </div>
    </div>`)}function vn({s:e,go:a}){let o=e.fitness||{},s=o.active,n=b=>Math.max(0,...(o.workouts||[]).filter(l=>l.rid===b.id).map(l=>l.start)),i=[...o.routines||[]].sort((b,l)=>n(b)-n(l))[0],r=(o.workouts||[]).some(b=>W(new Date(b.start))===W()),[c,h,d,$]=s?[s.name,"Workout in progress","Resume",Xn]:r?["Trained today",i?`Next up: ${i.name}`:"Nice work","Open",()=>a("fitness")]:i?[i.name,`Up next · ${i.ex.length} exercise${i.ex.length===1?"":"s"}`,"Start",()=>Jn(i)]:["Start training","Pick a starter plan or log a workout","Go",()=>a("fitness")];return t`<button class="card fx-home tap ${s?"live":""}" onClick=${$}>
    <span class="row-ic tinted fx-home-ic" style="--c:#30D158">${r&&!s?v.check():v.dumbbell()}</span>
    <span class="row-main"><span class="row-title">${c}</span><span class="row-sub">${h}</span></span>
    <span class="btn btn-tinted sm">${d}</span>
  </button>`}function Vi({s:e,go:a}){let o=K(6e4),s=W(),n=e.checkins[s],i=e.quits.reduce((S,A)=>S+(A.monthly||0),0),r=new Date(o).getHours(),c=r<5?"Up late":r<12?"Good morning":r<18?"Good afternoon":"Good evening",h=e.goals.filter(S=>S.type==="habit"),d=e.quits.length>0,$=d&&e.quits.every(S=>S.start===e.quits[0].start),[b,l]=k(null),p=e.quits.find(S=>S.id===b)||e.quits[0],u=p?O(p,o)/G:0,C=Math.ceil((Ce-o)/G),w=e.quits.filter(S=>te(S)),m=e.quits.filter(S=>O(S,o)>0),y=()=>{D(),m.length===1?gs(m):Zn(m)},g=()=>Promise.all([Promise.resolve(Z()).catch(()=>{}),De(),ae()]);return t`<${Be} title="Novum" eyebrow=${new Date(o).toLocaleDateString("en-GB",{weekday:"long",day:"numeric",month:"long"})}
      sub=${Je} titleRight=${t`<${en} />`} onRefresh=${g}>
    <p class="greet"><button class="greet-av" aria-label="Your profile" onClick=${()=>a("profile")}><${he} a=${e.social?.avatar} name=${it()} size=${36} /></button><span>${c}${it()?`, ${it()}`:""}.</span></p>
    <${Da} />

    ${!d&&t`<section class="group first"><h2 class="group-h">Training</h2><${vn} s=${e} go=${a} /></section>`}

    <section class="group ${d?"first":""}">
      ${m.length?t`<div class="group-h-row"><h2 class="group-h">Your streaks</h2>
        <button class="link sm b share-link" onClick=${y}>${v.share()} Share</button></div>`:t`<h2 class="group-h">${d?"Your streaks":"Get started"}</h2>`}
      ${d?t`<div class="stack">
        ${e.quits.map(S=>t`<${ao} key=${S.id} q=${S} />`)}
        ${e.quits.length<ge.length&&t`<${so} />`}
      </div>`:t`<button class="card add-first tap" onClick=${Ke}>
        <span class="row-ic" style="background:#3B9BFF">${v.plus()}</span>
        <span class="row-main"><span class="row-title">Track something you’re quitting</span><span class="row-sub">Vaping, smoking, alcohol, gambling and more</span></span>
        <span class="row-chev">${v.chevron()}</span>
      </button>`}
    </section>

    ${d&&t`<section class="group">
      <h2 class="group-h">When it gets hard</h2>
      <div class="card support">
        <button class="sup-sos" onClick=${pt}>
          <span class="sos-ic">🫁</span>
          <span class="row-main"><span class="sos-t">Craving? Tap here</span><span class="sos-s">Five minutes of guided breathing. It will pass.</span></span>
          <span class="row-chev">${v.chevron()}</span>
        </button>
        <button class="sup-slip" onClick=${()=>fs()}>
          <span class="sup-slip-e">🌱</span><span class="row-main">Slipped up? <b>Reset without the guilt</b></span><span class="row-chev">${v.chevron()}</span>
        </button>
        <button class="sup-slip" onClick=${ut}>
          <span class="sup-slip-e">🧭</span><span class="row-main">Tough day coming? <b>Plan ahead</b></span><span class="row-chev">${v.chevron()}</span>
        </button>
        ${e.reasons.length>0?t`<button class="sup-why" onClick=${Re}>
              <span class="why-k">Remember why</span>
              <span class="why-t">“${e.reasons[Math.floor(o/864e5)%e.reasons.length].text}”</span>
            </button>`:t`<button class="sup-why add" onClick=${Re}>
              <span class="why-k">Remember why</span>
              <span class="why-add">+ Add your reasons for quitting</span>
            </button>`}
      </div>
    </section>`}

    <${$a} s=${e} />

    ${d&&t`<${Pa} s=${e} />`}

    ${d&&t`<${un} s=${e} />`}

    <${xa} />

    ${d&&t`<${eo} s=${e} monthly=${i} now=${o} />`}

    ${d&&t`<${pn} s=${e} />`}

    ${d&&t`<section class="group">
      <div class="group-h-row">
        <h2 class="group-h">Milestones</h2>
        ${!$&&t`<${H} small options=${e.quits.map(S=>({value:S.id,label:S.label}))} value=${p.id} onChange=${l} />`}
      </div>
      <div class="badges">
        ${Xe.map(S=>{let A=u>=S.days;return t`<div class="badge ${A?"got":""}">
            <div class="badge-medal">${A?v.check():S.short}</div>
            <div class="badge-l">${S.label}</div>
            <div class="badge-s">${A?"Earned":`in ${de(S.days-u)}`}</div>
          </div>`})}
      </div>
      ${$&&e.quits.length>1&&t`<p class="group-f">Counting for all of them, since you stopped at the same time.</p>`}
    </section>`}

    <section class="group">
      <h2 class="group-h">Today</h2>
      <button class="card checkin-card tap" onClick=${()=>a("checkin")}>
        ${n&&n.mood?t`
          <span class="cc-face" style=${`--c:${Ze[n.mood-1]}`}><${pa} level=${n.mood} /></span>
          <span class="cc-main"><b>Checked in · feeling ${ke[n.mood-1].l.toLowerCase()}</b>
            <span>${e.quits.map(S=>`${S.label} craving ${n[S.id]??"–"}/10`).join(" · ")}</span></span>`:t`
          <span class="row-ic tinted cc-ic" style="--c:#3B9BFF">${v.checkin()}</span>
          <span class="cc-main"><b>How are you today?</b><span>Log mood, cravings and sleep. It takes 20 seconds.</span></span>`}
        <span class="row-chev">${v.chevron()}</span>
      </button>
      ${d&&t`<div class="mt8"><${vn} s=${e} go=${a} /></div>`}
      ${h.length>0&&t`<div class="card list mt8">
        ${h.map(S=>t`<${no} key=${S.id} g=${S} />`)}
      </div>`}
    </section>

    ${w.length>0&&t`<section class="group">
      <h2 class="group-h">Right now in your body</h2>
      <div class="card list">
        ${w.map(S=>{let A=O(S,o)/36e5,B=ca(S,A);return t`<button class="row tap body-row" onClick=${()=>Qe(S.id)}>
            <span class="row-ic tint-ic" style="--c:${S.color}" title=${B.current?B.current.area:"Getting started"}>${B.current?la(B.current.area):"🌱"}</span>
            <span class="row-main">
              <span class="row-title">${B.current?B.current.title:"Just getting started"}</span>
              <span class="row-sub">${B.current?B.current.text:"Your first changes start within hours."}</span>
              ${B.next&&t`<span class="row-next">Next: ${B.next.title.toLowerCase()} in ${de(B.next.h/24-A/24)}</span>`}
            </span>
            <span class="row-chev">${v.chevron()}</span>
          </button>`})}
      </div>
      <p class="group-f">General information, not medical advice.</p>
    </section>`}

    ${C>0?t`
      <button class="card ny-card tap" onClick=${kt}>
        <div class="ny-year">2027</div>
        <div class="ny-t">${C} day${C===1?"":"s"} to go. Plan your year.</div>
        <div class="ny-s">Pick goals for health, fitness, money and study. Start with ideas made for you.</div>
        <span class="btn btn-primary sm">See ideas</span>
      </button>`:t`<button class="card ny-card tap" onClick=${bt}>
        <div class="ny-year">2027</div><div class="ny-t">See your year at a glance</div><span class="btn btn-primary sm">Open</span>
      </button>`}
  <//>`}function eo({s:e,monthly:a,now:o}){let s=$n(e,o);if(!(a>0)&&!s.perDay)return null;let n=s.hours>=10?Math.round(s.hours):s.hours.toFixed(1),i=e.quits.filter(c=>c.monthly>0),r=i.length>0&&i.every(c=>c.costPer==="week");return t`<section class="group">
    <h2 class="group-h">What you’ve won back</h2>
    <div class="card money-card wb-card">
      <div class="wb-cols">
        ${a>0&&t`<button class="wb-col tap" onClick=${St}>
          <span class="kicker">${v.pound()} Money</span>
          <${to} quits=${e.quits} />
          <span class="mc-sub">${r?`${j(a/Is,0)} a week`:`${j(a,0)} a month`} · ${j(a*12,0)} a year</span>
        </button>`}
        ${s.perDay>0&&t`<button class="wb-col tap" onClick=${mn}>
          <span class="kicker">${v.clock()} Time</span>
          <div class="mc-big">${n}<small> hrs</small></div>
          <span class="mc-sub">About ${hn(s.perDay)} a day</span>
        </button>`}
      </div>
      ${a>0&&t`<button class="wb-wish tap" onClick=${St}><${oo} s=${e} /></button>`}
    </div>
  </section>`}function to({quits:e}){let a=K(1e3);return t`<div class="mc-big">${j(e.reduce((o,s)=>o+V(s,O(s,a)),0))}</div>`}function so(){return t`<button class="card quit-card qc-add tap" onClick=${Ke} aria-label="Add something else to quit">
    <div class="qc-head"><span class="qc-add-ic">${v.plus()}</span><span class="qc-label">Quitting something else?</span></div>
    <div class="qc-body">
      <div class="qc-time" aria-hidden="true">
        <span><b>0</b><small>days</small></span><span><b>00</b><small>hrs</small></span><span><b>00</b><small>min</small></span>
      </div>
      <span class="qc-add-ring" aria-hidden="true">${v.plus()}</span>
    </div>
    <div class="qc-foot">Smoking, alcohol, gambling, energy drinks and more. Each gets its own counter.</div>
  </button>`}function ao({q:e}){let a=K(1e3),o=Q(e).getTime();if(o>a){let{d:$,h:b,m:l}=qt(o-a);return t`<button class="card quit-card tap" onClick=${()=>ze(e.id)} style="--qc:${e.color}">
      <div class="qc-head"><span class="qc-emoji">${e.emoji}</span><span class="qc-label">${e.label}: quit day coming up</span></div>
      <div class="qc-body"><div class="qc-time">
        <span><b>${$}</b><small>${$===1?"day":"days"}</small></span><span><b>${ee(b)}</b><small>hrs</small></span><span><b>${ee(l)}</b><small>min</small></span>
      </div></div>
      <div class="qc-foot">Your counter starts ${Q(e).toLocaleString("en-GB",{weekday:"short",day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"})}. You’ve got this.</div>
    </button>`}let s=O(e,a),{d:n,h:i,m:r,s:c}=qt(s),h=s/G,d=ot(h);return t`<button class="card quit-card tap" onClick=${()=>ze(e.id)} style="--qc:${e.color}">
    <div class="qc-head"><span class="qc-emoji">${e.emoji}</span><span class="qc-label">${e.label} free</span>
      ${e.monthly>0&&t`<span class="qc-saved">${j(V(e,s))} saved</span>`}</div>
    <div class="qc-body">
      <div class="qc-time">
        <span><b>${n}</b><small>${n===1?"day":"days"}</small></span>
        <span><b>${ee(i)}</b><small>hrs</small></span>
        <span><b>${ee(r)}</b><small>min</small></span>
        <span class="qc-sec"><b>${ee(c)}</b><small>sec</small></span>
      </div>
      <${$e} pct=${d.pct} size=${70} stroke=${8} color=${e.color}>
        ${d.next?t`<span class="ring-txt" aria-label=${`Next milestone ${Gt[d.next.days]}, ${Ht(d.next.days-h)} to go`}><small>next</small><b>${Gt[d.next.days]}</b><small>in ${Ht(d.next.days-h)}</small></span>`:t`<span class="ring-txt">🏆</span>`}
      <//>
    </div>
    <div class="qc-foot">${d.next?`Next milestone: ${d.next.label}, in ${de(d.next.days-h)}`:"Every milestone earned. Legend."}</div>
  </button>`}function no({g:e}){let a=(e.ticks||[]).includes(W()),o=Se(e);return t`<div class="row">
    <span class="row-ic tinted" style=${`--c:${e.color}`}><${me} g=${e} /></span>
    <span class="row-main"><span class="row-title">${e.name}</span>
      <span class="row-sub">${o.value>0?`🔥 ${o.value} ${o.unit} streak`:rt(e)}</span></span>
    <button class="tick ${a?"on":""}" style="--c:${e.color}" aria-pressed=${a} aria-label=${`Mark ${e.name} done today`}
      onClick=${s=>{s.stopPropagation(),Ae(e.id)}}>${v.check()}</button>
  </div>`}var Ct=(e,a=Date.now())=>e.quits.reduce((o,s)=>o+V(s,O(s,a)),0);function oo({s:e}){let a=K(6e4),o=Ct(e,a),s=[...e.wishlist].sort((r,c)=>r.price-c.price);if(!s.length)return t`<div class="wish-line add">🎁 What could it buy? <b>Add something to save for</b></div>`;let n=s.filter(r=>r.price<=o),i=s.find(r=>r.price>o);return t`<div class="wish-line">
    ${n.length>0&&t`<div class="wl-got">✓ That’s ${n[n.length-1].emoji} ${n[n.length-1].name}${n.length>1?` and ${n.length-1} more`:""}</div>`}
    ${i&&t`<div class="wl-next"><span>Next: ${i.emoji} ${i.name}</span><b>${Math.floor(o/i.price*100)}%</b></div>
      <div class="wl-bar"><i style="width:${Math.min(100,o/i.price*100)}%"></i></div>`}
  </div>`}function St(){q(e=>t`<${io} close=${e} />`,{tall:!0})}function io({close:e}){let a=x(),o=K(1e3),s=Ct(a,o),[n,i]=k("🎁"),[r,c]=k(""),[h,d]=k(""),$=[...a.wishlist].sort((u,C)=>u.price-C.price),b=new Set(a.wishlist.map(u=>u.name.toLowerCase())),l=u=>{D(10),P(C=>{C.wishlist.push({id:le(),emoji:u.emoji||"🎁",name:u.name.trim().slice(0,40),price:+u.price})})},p=r.trim()&&parseFloat(h)>0;return t`
    <${M} title="What it could buy" right=${t`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body">
      <div class="wish-hero"><div class="kicker">Saved by quitting</div><div class="mc-big">${j(s)}</div>
        <p class="muted">Money you’d have spent. Put some aside and treat yourself when you hit one.</p></div>
      ${$.length>0&&t`<${E} header="Saving for">
        ${$.map(u=>{let C=Math.min(1,s/u.price);return t`<div class="row wish-row" key=${u.id}>
            <span class="row-ic" style="background:var(--fill-2)">${u.emoji}</span>
            <span class="row-main"><span class="row-title">${u.name}</span>
              <span class="row-sub">${C>=1?"✓ You could buy this now":`${j(u.price-s,0)} to go · ${Math.floor(C*100)}%`}</span>
              <span class="wl-bar"><i style="width:${C*100}%;${C>=1?"background:var(--green)":""}"></i></span></span>
            <span class="row-detail">${j(u.price,0)}</span>
            <button class="icon-btn muted" aria-label=${`Remove ${u.name}`} onClick=${()=>P(w=>{w.wishlist=w.wishlist.filter(m=>m.id!==u.id)})}>${v.trash()}</button>
          </div>`})}
      <//>`}
      <${E} header="Add your own">
        <div class="wish-add">
          <input class="wish-emoji" aria-label="Emoji" maxlength="4" value=${n} onInput=${u=>i(u.target.value)} />
          <input placeholder="e.g. Festival ticket" maxlength="40" value=${r} onInput=${u=>c(u.target.value)} />
          <span class="wish-price">£<input type="number" inputmode="decimal" placeholder="0" value=${h} onInput=${u=>d(u.target.value)} /></span>
          <button class="btn btn-primary sm" disabled=${!p} onClick=${()=>{l({emoji:n,name:r,price:parseFloat(h)}),c(""),d(""),i("🎁")}}>Add</button>
        </div>
      <//>
      ${Et.some(u=>!b.has(u.name.toLowerCase()))&&t`<${E} header="Ideas" footer="Rough prices. Add one, then delete and re-add it with your own price if it’s different.">
        ${Et.filter(u=>!b.has(u.name.toLowerCase())).map(u=>t`<button class="row tap" key=${u.name} onClick=${()=>l(u)}>
          <span class="row-ic" style="background:var(--fill-2)">${u.emoji}</span>
          <span class="row-main"><span class="row-title">${u.name}</span></span>
          <span class="row-detail">${j(u.price,0)}</span>
          <span class="add-pill">${v.plus()}</span>
        </button>`)}
      <//>`}
    </div>`}var ro=ie(()=>import("./c-WJ5IMH5A.js"),"openAdmin"),lo=ie(()=>import("./c-MCQDGHIM.js"),"openPrivacy"),co=ie(()=>import("./c-IIFCIDB2.js"),"openCredits"),T={tools:"#3B9BFF",health:"#30D158",social:"#FF9F0A",settings:"#A2A8B8",danger:"#FF453A"};function uo(){let[e,a]=k(Wa());Y(()=>ja(a),[]),K(3e4);let s={syncing:"Saving…",synced:`Saved to your account ${(i=>{let r=Math.round((Date.now()-i)/6e4);return r<1?"just now":r<60?`${r} min ago`:`${Math.round(r/60)} hr ago`})(e.at)}`,offline:"Offline. Changes save when you’re back online",error:e.error||"Couldn’t save. Tap to retry",idle:"Waiting to save"}[e.state],n={syncing:v.refresh,synced:v.cloud,offline:v.wifiOff,error:v.alert,idle:v.cloud}[e.state]();return t`<${I} icon=${n} tint=${e.state==="error"?T.danger:T.settings} title="Account sync" sub=${s} onClick=${()=>{D(),Z()}} />`}function bn(){let[e,a]=k(x());return Y(()=>ce(o=>a(o)),[]),e}var po=(e,a)=>`${e} ${a}${e===1?"":"s"}`;function $o({s:e}){let a=K(6e4),o=e.quits.filter(r=>Q(r).getTime()<=a),s=o.length?Math.max(...o.map(r=>Math.floor(O(r,a)/864e5))):0,n=Ct(e,a),i=Ws(e);return t`<div class="pstats">
    <div><b>${s}</b><span>${s===1?"day free":"days free"}</span></div>
    <div><b>${j(n,0)}</b><span>saved</span></div>
    <div><b>${i}</b><span>check-in streak</span></div>
  </div>`}function ho({s:e}){let a=Array.from({length:7},(r,c)=>{let h=oe(new Date,c-6);return{d:h,mood:e.checkins[W(h)]?.mood||0}}),o=a.map(r=>r.mood).filter(Boolean),s=o.length?ke[Math.round(o.reduce((r,c)=>r+c,0)/o.length)-1]:null,n=e.cravings.filter(r=>r.beaten&&r.t>Date.now()-7*864e5).length,i=[n&&`${n} ${n===1?"craving":"cravings"} beaten`,s&&`mood ${s.l}`].filter(Boolean).join(" · ")||"Charts, your week and Rewind";return t`<button class="card prog-card tap" onClick=${bt} aria-label="Progress">
    <div class="pc-top"><b>Progress</b><span class="row-chev">${v.chevron()}</span></div>
    <div class="pc-days" aria-hidden="true">${a.map(({d:r,mood:c},h)=>t`<div key=${h} class="pc-day ${h===6?"today":""}">
      <small>${r.toLocaleDateString("en-GB",{weekday:"narrow"})}</small><i class=${c?"has":""} style=${c?`--c:${Ze[c-1]}`:""}></i></div>`)}</div>
    <div class="pc-line">${i}</div>
  </button>`}function yr({s:e}){let[a,o]=k(0),s=async()=>{await Promise.all([Promise.resolve(Z()).catch(()=>{}),Qs().catch(()=>{}),De(),ae()]),o(w=>w+1)},n=e.profile,i=J()?.user||{},r=we(n),c=tt(r,n.heightCm),h=It(c),d=e.quits.filter(w=>te(w)),$=qa(),b=K(6e4),l=Pe(),p=_e(),u=[...new Set(p.items.filter(w=>w.kind==="cheer"&&w.data?.kind==="water"&&b-w.at<7*864e5).map(w=>w.who.firstName))],C=t`<button class="icon-btn gear-btn" aria-label="Account settings" onClick=${Ao}>${v.gear()}</button>`;return t`<${Be} title="Profile" titleRight=${C} onRefresh=${s}>
    <${Fa} key=${a} s=${e} />
    ${e.quits.length>0&&t`<${$o} s=${e} />`}
    <section class="group"><${Ta} s=${e} waterers=${u} /></section>
    <section class="group"><${ho} s=${e} /></section>
    <section class="group"><${Ma} earned=${Ea(e,b)} mine s=${e} /></section>
    <section class="group">
      <button class="card find-card tap" onClick=${()=>Na("discover")}>
        <span class="row-ic tinted find-ic" style=${`--c:${T.social}`}>${v.search()}</span>
        <span class="row-main"><span class="row-title">Find people</span><span class="row-sub">Search by name or @username, or browse public profiles</span></span>
        <span class="row-chev">${v.chevron()}</span>
      </button>
    </section>

    <${E} header="Your quits">
      ${e.quits.map(w=>{let m=Q(w).getTime(),y=Math.floor((b-m)/864e5);return t`<${I} key=${w.id} icon=${w.emoji} tint=${w.color} title=${w.label}
          detail=${m>b?"Quit day soon":po(y,"day")} chevron onClick=${()=>ze(w.id)} />`})}
      ${e.quits.length<ge.length&&t`<${I} icon=${v.plus()} tint=${T.tools} title="Add something to quit" chevron onClick=${Ke} />`}
    <//>

    <${E} header="Staying quit">
      <${I} icon=${v.heart()} tint=${T.tools} title="My reasons" detail=${e.reasons.length||"Add"} chevron onClick=${Re} />
      <${I} icon=${v.mail()} tint=${T.tools} title="Letters to future you" detail=${(e.letters||[]).length||"Write one"} chevron onClick=${ha} />
      <${I} icon=${v.calendar()} tint=${T.tools} title="Plan ahead" detail=${Object.keys(e.plans||{}).length+(e.events||[]).filter(w=>!w.outcome&&w.date>=W()).length||"Add"} chevron onClick=${ut} />
      ${e.quits.some(w=>w.monthly>0)&&t`<${I} icon=${v.gift()} tint=${T.tools} title="Saving for" detail=${e.wishlist.length||"Add"} chevron onClick=${St} />`}
    <//>

    <${E} header="Health">
      ${d.length>0&&t`<${I} icon=${v.pulse()} tint=${T.health} title="Recovery timeline" chevron onClick=${()=>Qe(d[0].id)} />`}
      <${I} icon=${v.person()} tint=${T.health} title="Body" chevron onClick=${vo}
        detail=${t`<span class="body-detail">${r?`${r.toFixed(1)} kg`:"Add weight"}${c&&t`<span class="pill sm ${h.tone}">BMI ${c.toFixed(1)}</span>`}</span>`} />
    <//>

    <${E} header="Friends">
      <${I} icon=${v.users()} tint=${T.social} title="Buddies" detail=${$.loaded?$.incoming.length?`${$.incoming.length} new`:$.buddies.length||"Add":""} chevron onClick=${Ia} />    <//>


    <${E} header="Settings">
      <${I} icon=${v.bell()} tint=${T.settings} title="Notifications" detail=${zt()?l.enabled?"On":"Off":"Not set up"} chevron onClick=${fo} />
      <${I} icon=${v.shield()} tint=${T.settings} title="Your data & privacy" chevron onClick=${yo} />
      <${I} icon=${v.compass()} tint=${T.settings} title="Show the tour again" chevron onClick=${ln} />
      ${i.isAdmin&&t`<${I} icon=${v.sliders()} tint=${T.settings} title="Admin" chevron onClick=${ro} />`}
    <//>

    <div class="about">
      <img src="icons/icon-192-v3.png" alt="" width="56" height="56" />
      <b>NOVUM</b>
      <span>${Je}</span>
      <${mo} />
    </div>
  <//>`}function mo(){let[e,a]=k(!!navigator.serviceWorker?.controller);Y(()=>{let s=navigator.serviceWorker;if(!s)return;let n=()=>a(!!s.controller);return s.addEventListener("controllerchange",n),()=>s.removeEventListener("controllerchange",n)},[]);let o="novum-v102".replace("novum-v","");return t`<span class="tiny">Version ${o} · ${e?"Offline copy ready":"Offline copy not running"}</span>`}function vo(){q(e=>t`<${bo} close=${e} />`,{tall:!0})}function bo({close:e}){let o=bn().profile,s=we(o),n=tt(s,o.heightCm),i=It(n),r=xt(o),c=n?Math.max(0,Math.min(100,(n-15)/20*100)):0;return t`
    <${M} title="Body" right=${t`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body">
      <${E}>
        <${I} icon=${v.ruler()} tint=${T.health} title="Age and height" detail=${`${r??"–"} · ${o.heightCm?`${o.heightCm} cm`:"–"}`} chevron onClick=${So} />
        <${I} icon=${v.scale()} tint=${T.health} title="Weight" detail=${s?`${s.toFixed(1)} kg`:"Add"} chevron onClick=${ms} />
      <//>
      <${E} footer="BMI is a rough guide. It doesn’t tell muscle from fat, so use it alongside how you feel and perform.">
        <div class="bmi">
          <div class="bmi-top"><div><div class="kicker">BMI</div><div class="bmi-v">${n?n.toFixed(1):"–"}</div></div><span class="pill ${i.tone}">${i.label}</span></div>
          <div class="bmi-scale"><i class="z1"></i><i class="z2"></i><i class="z3"></i><i class="z4"></i>${n&&t`<b style="left:${c}%"></b>`}</div>
          <div class="bmi-ticks"><span>15</span><span style="left:17.5%">18.5</span><span style="left:50%">25</span><span style="left:75%">30</span><span>35</span></div>
        </div>
      <//>
    </div>`}function fo(){q(e=>t`<${go} close=${e} />`,{tall:!0})}function go({close:e}){let a=bn();return t`
    <${M} title="Notifications" right=${t`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body"><${Po} s=${a} header=${null} /></div>`}function yo(){q(e=>t`<${ko} close=${e} />`,{tall:!0})}function ko({close:e}){let a=fe(),o=async s=>{let n=s.target.files[0];if(s.target.value="",!n)return;let i=await n.text(),r="";try{let c=JSON.parse(i);r=c.exportedAt?` from ${z(new Date(c.exportedAt))}`:""}catch{N("That file isn’t valid JSON");return}X({title:"Restore backup",text:`Replace everything in your account with the backup${r}? Your current data will be overwritten on every device.`,confirm:"Restore backup",onConfirm:()=>{try{xs(i),N("Backup restored")}catch(c){N(c.message)}}})};return t`
    <${M} title="Your data & privacy" right=${t`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body">
      <${E} footer="Your data is encrypted and saved to your Novum account, so it follows you to any device you log in on.">
        <${uo} />
        <${I} icon=${v.doc()} tint=${T.settings} title="Privacy notice" sub="What’s stored, who can see it, your rights" chevron onClick=${lo} />
        <${I} icon=${v.star()} tint=${T.settings} title="Credits & licences" sub="The artists and code Novum is built with" chevron onClick=${co} />
      <//>
      <${E} header="Backups">
        <${I} icon=${v.share()} tint=${T.tools} title="Export a copy" sub="Everything: account, profile, check-ins, goals" chevron onClick=${wo} />
        <${I} icon=${v.download()} tint=${T.tools} title="Restore from a file" sub="Replaces your account’s data" chevron onClick=${()=>a.current.click()} />
        <input type="file" accept="application/json,.json" ref=${a} onChange=${o} hidden />
      <//>
      <${E} footer="Clears every counter, check-in, goal and note and takes you back to Day Zero. Your login stays the same.">
        <${I} icon=${v.undo()} tint=${T.danger} title="Start over" danger onClick=${()=>X({title:"Start over",text:"This clears every counter, check-in, goal and note in your account and takes you back to Day Zero. Your login stays the same.",confirm:"Clear and start over",onConfirm:()=>{Le(),et(Ns()),N("Fresh start")}})} />
      <//>
    </div>`}async function wo(){let e=J()?.user||{},a=qs({firstName:e.firstName,lastName:e.lastName,username:e.username,email:e.email,dob:e.dob,memberSince:e.createdAt?new Date(e.createdAt).toISOString():""}),o=`novum-backup-${W()}.json`,s=new File([a],o,{type:"application/json"});try{if(navigator.canShare&&navigator.canShare({files:[s]})){await navigator.share({files:[s],title:"Novum backup"});return}}catch(i){if(i.name==="AbortError")return}let n=document.createElement("a");n.href=URL.createObjectURL(s),n.download=o,document.body.appendChild(n),n.click(),setTimeout(()=>{URL.revokeObjectURL(n.href),n.remove()},1e3),N("Backup saved")}function So(){q(e=>t`<${Co} close=${e} />`)}function Co({close:e}){let a=x().profile,[o,s]=k(a.dob||""),[n,i]=k(a.heightCm?String(a.heightCm):""),r=/^\d{4}-\d{2}-\d{2}$/.test(o)&&Ts(o)<new Date,c=r&&+n>=100&&+n<=250,h=async()=>{if(o!==a.dob)try{await at({dob:o})}catch(d){N(d.message);return}P(d=>{d.profile.dob=o,d.profile.heightCm=Math.round(+n)}),D(12),e()};return t`
    <${M} title="Age and height" left=${t`<button class="link" onClick=${e}>Cancel</button>`} right=${t`<button class="link b" disabled=${!c} onClick=${h}>Save</button>`} />
    <div class="sheet-body">
      <${E} footer=${r?`${xt({dob:o})} years old`:""}>
        <${R} label="Date of birth"><input type="date" max=${W()} value=${o} onInput=${d=>s(d.target.value)} /><//>
        <${R} label="Height (cm)"><input type="number" inputmode="decimal" value=${n} onInput=${d=>i(d.target.value)} /><//>
      <//>
    </div>`}function Ao(){q(e=>t`<${Do} close=${e} />`,{tall:!0})}function Do({close:e}){let a=J()?.user||{},[o,s]=k({firstName:a.firstName||"",lastName:a.lastName||"",username:a.username||""}),[n,i]=k(null),[r,c]=k(!1),h=Object.keys(o).some(l=>o[l].trim()!==(a[l]||"")),d=l=>p=>s({...o,[l]:p.target.value}),$=async()=>{c(!0),i(null);let l=Object.fromEntries(Object.keys(o).filter(p=>o[p].trim()!==(a[p]||"")).map(p=>[p,o[p].trim()]));try{await at(l),D(15),N("Account updated"),i(null)}catch(p){i({err:p.message})}c(!1)},b=()=>X({title:"Log out",danger:!1,confirm:"Log out",text:"Your data is saved to your account. Log back in on any device to pick up where you left off. This phone stops getting notifications until you log in again.",onConfirm:async()=>{e(),await Eo()}});return t`
    <${M} title="Account" left=${t`<button class="link" onClick=${e}>Close</button>`} right=${t`<button class="link b" disabled=${!h||r} onClick=${$}>${r?"Saving…":"Save"}</button>`} />
    <div class="sheet-body">
      <${E} header="Your details" footer=${n?.err?t`<span class="err">${n.err}</span>`:`Member since ${a.createdAt?z(new Date(a.createdAt)):"–"}`}>
        <${R} label="First name"><input autocomplete="given-name" autocapitalize="words" value=${o.firstName} onInput=${l=>s({...o,firstName:jt(l.target.value)})} /><//>
        <${R} label="Last name"><input autocomplete="family-name" autocapitalize="words" value=${o.lastName} onInput=${l=>s({...o,lastName:jt(l.target.value)})} /><//>
        <${R} label="Username"><input autocapitalize="none" autocorrect="off" spellcheck="false" value=${o.username} onInput=${d("username")} /><//>
        <${I} title="Email" detail=${a.email} chevron onClick=${Mo} />
      <//>
      <${E}>
        <${I} icon=${v.key()} tint=${T.settings} title="Change password" chevron onClick=${Fo} />
        <${I} icon=${v.phone()} tint=${T.settings} title="Logged-in devices" chevron onClick=${Lo} />
        <${I} icon=${v.logout()} tint=${T.settings} title="Log out" chevron onClick=${b} />
      <//>
      <${E} footer="Deletes your account and all your data from Novum’s server. This can’t be undone.">
        <${I} icon=${v.trash()} tint=${T.danger} title="Delete account" danger onClick=${qo} />
      <//>
    </div>`}async function Eo(){let e=J()?.user?.id;try{await Ga()}catch{}try{await lt()}catch{}Qt(),vt(),await zs(),Ft({wipe:!0}),e&&os(e)}function Mo(){q(e=>t`<${To} close=${e} />`)}function To({close:e}){let[a,o]=k(""),[s,n]=k("email"),[i,r]=k(""),[c,h]=k(0),[d,$]=k(""),[b,l]=k(!1),p=a.trim().toLowerCase(),u=/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(p)&&p!==(J()?.user?.email||"").toLowerCase(),C=async y=>{await at({email:p,emailToken:y}),D(20),N("Email updated"),e()},w=async()=>{l(!0),$("");try{(await _s(p,J()?.user?.firstName)).skipped?await C():(h(Date.now()),n("code"))}catch(y){$(y.message)}l(!1)},m=async(y=i)=>{if(!(b||y.length!==6)){l(!0),$("");try{let g=await Ks(p,y);await C(g.emailToken)}catch(g){$(g.message),r(""),l(!1)}}};return t`
    <${M} title="Change email" left=${t`<button class="link" onClick=${e}>Cancel</button>`} />
    <div class="sheet-body">
      ${s==="email"?t`
        <${E} footer=${d?t`<span class="err">${d}</span>`:"We’ll send a code to the new address to confirm it’s yours."}>
          <${R} label="New email"><input type="email" inputmode="email" autocapitalize="none" autocorrect="off" value=${a} onInput=${y=>{$(""),o(y.target.value)}} /><//>
        <//>
        <button class="btn btn-primary block" disabled=${!u||b} onClick=${w}>${b?"Sending…":"Send code"}</button>`:t`
        <p class="confirm-text">Enter the 6-digit code we sent to <b>${p}</b>.</p>
        <${Ut} value=${i} onChange=${y=>{$(""),r(y)}} onComplete=${m} />
        ${d&&t`<p class="wiz-err">${d}</p>`}
        <button class="btn btn-primary block" disabled=${i.length!==6||b} onClick=${()=>m()}>${b?"Confirming…":"Confirm"}</button>
        <${Vt} sentAt=${c} onResend=${w} />`}
    </div>`}function Fo(){q(e=>t`<${No} close=${e} />`)}function No({close:e}){let[a,o]=k(""),[s,n]=k(""),[i,r]=k(""),[c,h]=k(!1),d=a&&s.length>=8,$=async()=>{h(!0),r("");try{await Us(a,s),D(15),N("Password changed"),e()}catch(b){r(b.message)}h(!1)};return t`
    <${M} title="Change password" left=${t`<button class="link" onClick=${e}>Cancel</button>`} right=${t`<button class="link b" disabled=${!d||c} onClick=${$}>Save</button>`} />
    <div class="sheet-body">
      <${E} footer=${i?t`<span class="err">${i}</span>`:"At least 8 characters. You’ll stay logged in here; other devices are logged out."}>
        <${R} label="Current"><input type="password" autocomplete="current-password" value=${a} onInput=${b=>o(b.target.value)} /><//>
        <${R} label="New"><input type="password" autocomplete="new-password" value=${s} onInput=${b=>n(b.target.value)} /><//>
      <//>
    </div>`}function qo(){q(e=>t`<${xo} close=${e} />`)}function xo({close:e}){let[a,o]=k(""),[s,n]=k(!1),[i,r]=k(""),[c,h]=k(!1),[d,$]=k(null),[b,l]=k(""),[p,u]=k(0),C=fe();Y(()=>{d&&setTimeout(()=>C.current?.focus({preventScroll:!0}),350)},[d]);let w=async()=>{let g=J()?.user?.id;Qt(),vt(),Le(),Hs(null),Ft({wipe:!0}),g&&(os(g),Js(g,null));try{localStorage.removeItem(`novum.push:${g}`)}catch{}history.replaceState(null,"",location.pathname),window.scrollTo(0,0),N("Account deleted")},m=async(g=b)=>{if(!c){h(!0),r("");try{try{await lt()}catch{}await Vs(a,g),D(20),await w()}catch(S){h(!1),l(""),r(S.message),S.data?.needsCode&&$(d||{emailHint:"your email"})}}},y=async()=>{if(!(c||!a)){h(!0),r("");try{let g=await Bt(a);if(g.skipped)return h(!1),m("");$({emailHint:g.emailHint}),u(Date.now()),l("")}catch(g){r(g.message)}h(!1)}};return t`
    <${M} title="Delete account" left=${t`<button class="link" onClick=${d?()=>{$(null),r(""),l("")}:e}>${d?"Back":"Cancel"}</button>`} />
    <div class="sheet-body">
      ${d?t`
        <div class="del-code">
          <div class="wiz-emoji">📬</div>
          <h2 class="auth-title center">Check your email</h2>
          <p class="wiz-sub center">Step 2 of 2. We sent a 6-digit code to <b class="wiz-em">${d.emailHint}</b>. Enter it to delete your account for good.</p>
          <${wa} email=${d.emailHint} />
          <${Ut} inputRef=${C} value=${b} onChange=${g=>{r(""),l(g)}} />
          <${Vt} sentAt=${p} onResend=${async()=>{try{await Bt(a),u(Date.now()),l(""),N("New code sent")}catch(g){r(g.message)}}} />
          ${i&&t`<p class="auth-err center">${i}</p>`}
          <button class="btn btn-danger block" disabled=${b.length!==6||c} onClick=${()=>m()}>${c?"Deleting…":"Delete my account"}</button>
        </div>`:t`
        <p class="confirm-text">This permanently deletes your account, counters, check-ins, goals and notes from Novum. Export a copy first if you might want it.</p>
        <${E} header="Step 1 of 2 · Your password" footer=${i?t`<span class="err">${i}</span>`:"Then we’ll email you a code to make sure it’s really you."}>
          <${R} label="Password"><div class="tf-row"><input type=${s?"text":"password"} autocomplete="current-password" value=${a}
            onInput=${g=>{r(""),o(g.target.value)}} onKeyDown=${g=>g.key==="Enter"&&y()} />
            <${ka} on=${s} set=${n} /></div><//>
        <//>
        <button class="btn btn-danger block" disabled=${!a||c} onClick=${y}>${c?"Checking…":"Continue"}</button>`}
    </div>`}function ms(){q(e=>t`<${Io} close=${e} />`,{tall:!0})}function Io({close:e}){let a=x(),[o,s]=k(""),[n,i]=k(W()),r=[...a.profile.weights].sort((h,d)=>d.date.localeCompare(h.date)),c=()=>{let h=parseFloat(o);h>20&&h<400&&(D(12),P(d=>{d.profile.weights=d.profile.weights.filter($=>$.date!==n),d.profile.weights.push({date:n,kg:h})}),s(""),N("Weight logged"))};return t`
    <${M} title="Weight" right=${t`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body">
      <${E}>
        <${R} label="Weight (kg)"><input type="number" inputmode="decimal" step="0.1" placeholder=${we(a.profile)?.toFixed(1)??"70.0"} value=${o}
          onInput=${h=>s(h.target.value)} onKeyDown=${h=>h.key==="Enter"&&c()} /><//>
        <${R} label="Date"><input type="date" value=${n} max=${W()} onInput=${h=>i(h.target.value)} /><//>
      <//>
      <button class="btn btn-primary block" disabled=${!(parseFloat(o)>20)} onClick=${c}>Log weight</button>
      <${E} header="History" footer="One entry per day. Logging again on the same day replaces it.">
        ${r.map(h=>t`<div class="row" key=${h.date}>
          <span class="row-main"><span class="row-title">${h.kg.toFixed(1)} kg</span><span class="row-sub">${z(h.date)}</span></span>
          <span class="row-detail">BMI ${tt(h.kg,a.profile.heightCm).toFixed(1)}</span>
          ${r.length>1&&t`<button class="icon-btn muted" aria-label="Delete entry" onClick=${()=>P(d=>{d.profile.weights=d.profile.weights.filter($=>$.date!==h.date)})}>${v.trash()}</button>`}
        </div>`)}
      <//>
    </div>`}var Oo=e=>{let a=Math.floor((Date.now()-e)/6e4);if(a<2)return"active now";if(a<60)return`${a} min ago`;let o=Math.floor(a/60);if(o<24)return`${o} hr${o===1?"":"s"} ago`;let s=Math.floor(o/24);return`${s} day${s===1?"":"s"} ago`};function Lo(){q(e=>t`<${Bo} close=${e} />`,{tall:!0})}function Bo({close:e}){let[a,o]=k(null),[s,n]=k(""),i=async()=>{n("");try{o(await Xs())}catch(d){n(d.message)}};Y(()=>{i()},[]);let r=async d=>{D();try{await Zs(d.id),N(`Logged out of ${d.device}`),i()}catch($){N($.message)}},c=()=>X({title:"Log out other devices",confirm:"Log out others",text:"Every other phone or computer is logged out and will need your password (and an email code) to get back in. This one stays logged in.",onConfirm:async()=>{try{await ea(),N("Other devices logged out"),i()}catch(d){N(d.message)}}}),h=a?a.sessions.filter(d=>!d.current).length:0;return t`
    <${M} title="Logged-in devices" right=${t`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body">
      ${s&&t`<p class="auth-err center">${s}</p>`}
      ${!a&&!s&&t`<${nt} rows=${2} avatar />`}
      ${a&&t`<${E} footer=${a.trusted?`${a.trusted} device${a.trusted===1?" is":"s are"} remembered, so ${a.trusted===1?"it skips":"they skip"} the login code for 30 days.`:"If you don’t recognise a device, log it out and change your password."}>
        ${a.sessions.map(d=>t`<div class="row" key=${d.id}>
          <span class="row-ic tinted" style="--c:${d.current?T.health:T.settings}">${/iPhone|Android|iPad/.test(d.device)?v.phone():v.laptop()}</span>
          <span class="row-main"><span class="row-title">${d.device}</span>
            <span class="row-sub">${d.current?"This device":`Last active ${Oo(d.lastSeen)}`} · since ${z(new Date(d.createdAt),{day:"numeric",month:"short"})}</span></span>
          ${!d.current&&t`<button class="link sm danger" onClick=${()=>r(d)}>Log out</button>`}
        </div>`)}
      <//>
      ${h>0&&t`<button class="btn btn-plain danger block" onClick=${c}>Log out all other devices</button>`}`}
    </div>`}function Po({s:e,header:a="Notifications"}){let o=e.notifyPrefs,[s,n]=k(Pe()),[i,r]=k(!1),[c,h]=k(""),d=u=>P(C=>{C.notifyPrefs={...C.notifyPrefs,...u}}),$=zt(),[,b]=k(0);Y(()=>{let u=()=>{document.visibilityState==="visible"&&(n(Pe()),b(C=>C+1))};return document.addEventListener("visibilitychange",u),()=>document.removeEventListener("visibilitychange",u)},[]);let l=async u=>{if(!i){h(""),r(!0);try{u?(await ya(),N("Notifications on 🔔")):(await lt(),N("Notifications off"))}catch(C){h(C.message)}n(Pe()),r(!1)}},p;return $?ba()&&!va()?p="On iPhone, notifications only work once Novum is on your Home Screen. Open it from there, then switch this on.":ma()?fa()==="denied"&&!s.enabled?p=ga("denied"):p="On or off for this phone. Reminder times follow your account. Novum’s server only uses your quit times, reminder times, habit ticks and the dates of tough days you plan for to time these.":p="This browser doesn’t support push notifications.":p="Notifications aren’t set up on the server yet.",t`<${E} header=${a} footer=${c?t`<span class="err">${c}</span>`:p}>
    <div class="row">
      <span class="row-ic tinted" style=${`--c:${T.tools}`}>${v.bell()}</span>
      <span class="row-main"><span class="row-title">Notifications on this phone</span>${i&&t`<span class="row-sub">Working…</span>`}</span>
      ${$?t`<${se} on=${s.enabled} label="Notifications" onChange=${l} />`:t`<span class="row-detail">Not set up</span>`}
    </div>
    ${Ca()&&t`<${I} icon=${v.phone()} tint=${T.tools} title=${Sa().kind==="inapp"?"Open Novum in Safari":"Add to Home Screen"} sub="Needed for notifications. Shows you how" chevron onClick=${Aa} />`}
    ${s.enabled&&$&&t`
      <div class="row">
        <span class="row-ic tinted" style=${`--c:${T.tools}`}>${v.medal()}</span>
        <span class="row-main"><span class="row-title">Milestones</span><span class="row-sub">1 day, 1 week, 1 month… sent between 9am and 10pm</span></span>
        <${se} on=${o.milestones} label="Milestones" onChange=${u=>d({milestones:u})} />
      </div>
      <div class="row">
        <span class="row-ic tinted" style=${`--c:${T.tools}`}>${v.pencil()}</span>
        <span class="row-main"><span class="row-title">Check-in reminder</span><span class="row-sub">Skipped if you’ve already checked in</span></span>
        ${o.checkin&&t`<input type="time" class="time-in" value=${o.checkinAt} onChange=${u=>u.target.value&&d({checkinAt:u.target.value})} />`}
        <${se} on=${o.checkin} label="Check-in reminder" onChange=${u=>d({checkin:u})} />
      </div>
      <div class="row">
        <span class="row-ic tinted" style=${`--c:${T.tools}`}>${v.goals()}</span>
        <span class="row-main"><span class="row-title">Habit nudges</span><span class="row-sub">Habits not ticked yet today</span></span>
        ${o.habits&&t`<input type="time" class="time-in" value=${o.habitsAt} onChange=${u=>u.target.value&&d({habitsAt:u.target.value})} />`}
        <${se} on=${o.habits} label="Habit nudges" onChange=${u=>d({habits:u})} />
      </div>
      <div class="row">
        <span class="row-ic tinted" style=${`--c:${T.tools}`}>${v.progress()}</span>
        <span class="row-main"><span class="row-title">Weekly recap</span><span class="row-sub">Sundays: check-ins, cravings and money saved</span></span>
        ${o.recap&&t`<input type="time" class="time-in" value=${o.recapAt} onChange=${u=>u.target.value&&d({recapAt:u.target.value})} />`}
        <${se} on=${o.recap} label="Weekly recap" onChange=${u=>d({recap:u})} />
      </div>
      <div class="row">
        <span class="row-ic tinted" style=${`--c:${T.tools}`}>${v.users()}</span>
        <span class="row-main"><span class="row-title">Buddies and followers</span><span class="row-sub">Requests, new followers and cheers</span></span>
        <${se} on=${o.buddies} label="Buddy notifications" onChange=${u=>d({buddies:u})} />
      </div>
      <div class="row">
        <span class="row-ic tinted" style=${`--c:${T.tools}`}>${v.sparkle()}</span>
        <span class="row-main"><span class="row-title">Heads-up before tough times</span><span class="row-sub">Learns when cravings usually hit and nudges you 20 minutes before</span></span>
        <${se} on=${o.nudges!==!1} label="Heads-up before tough times" onChange=${u=>d({nudges:u})} />
      </div>`}
  <//>`}export{Wo as a,vt as b,bt as c,ai as d,ni as e,_e as f,oi as g,rn as h,ci as i,yr as j,fi as k,vs as l,Vi as m};
