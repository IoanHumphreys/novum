import{a as xa,b as Ia,c as qa,d as La,e as us,f as Ba,g as Pa,h as Oa,i as Ra,j as Wa,k as te,m as ja,n as Ce,p as ps,q as Ha,r as Ka,v as za,x as _a}from"./c-OZUMLP5L.js";import{f as sn}from"./c-BYYYVQWO.js";import{a as en,b as Rt,c as At}from"./c-C3NRXORV.js";import{d as an}from"./c-NTI4RQ7U.js";import{a as ms,e as Qa,g as Ua,h as Va,i as vt,m as Ja,n as Xa,o as bs,p as Ot,q as Ee,u as Za,v as tn}from"./c-SBUO3ATK.js";import{d as Ae,j as De}from"./c-7KFL7F3K.js";import{a as H,b as st,c as Lt,d as pt,e as ls,f as rs,g as Bt,h as we,i as Ta,j as Ma,k as cs,l as Se,m as Pt,n as it,o as ds,q as Fa,r as Na}from"./c-Y5ZXJNSZ.js";import{c as Ya,d as $s,e as hs,f as Ga}from"./c-UDYEAPRN.js";import{$ as ye,A as ga,B as fa,E as es,G as ya,W as ss,aa as ka,ba as wa,c as nt,d as ca,ea as as,f as Ze,fa as Sa,ga as ns,i as da,j as ua,p as pa,q as $a,r as fe,s as ha,t as ts,u as ma,y as ba,z as va}from"./c-YJQ2UKYE.js";import{$ as Zs,A as Qs,Aa as os,Ba as D,Ca as _,D as he,Da as g,E as Us,F as Ke,Fa as Ct,G as wt,Ga as Ca,H as R,Ha as x,I as Ut,Ia as Xt,J as Vt,K as Jt,Ka as T,L as tt,La as Zt,M as Vs,Ma as Q,N as ze,Na as ot,O as J,Oa as E,P as j,Pa as B,Q as et,Qa as Y,R as Js,Ra as is,S as N,Sa as Aa,T as yt,Ta as Da,Ua as M,V as _e,Va as ke,W as L,Wa as Ea,X as me,Xa as bt,_ as Xs,aa as X,b as v,ba as P,c as G,ca as ta,d as Rs,da as Qe,e as mt,ea,f as e,fa as sa,ga as V,h as pe,ha as Ue,i as $e,ia as be,j as Ft,ja as aa,k as Ws,ka as na,l as js,m as dt,ma as oa,n as Nt,o as Ys,oa as It,p as Gs,pa as Ve,q as Hs,qa as ve,r as Ks,ra as Je,s as ut,sa as ge,t as zs,ta as qt,u as _s,ua as ia,v as Qt,va as la,w as He,wa as St,xa as ra,y as xt,za as Xe}from"./c-X2F2EE7I.js";var ys=t=>`novum.sync:${t}`,fs=new Set,ee={state:"idle",at:0,error:""},Wt=null,Fe=null,vs=!1,Te=!1,Me=null,ks=()=>{try{return JSON.parse(localStorage.getItem(ys(Wt)))||{version:0,dirty:!1}}catch{return{version:0,dirty:!1}}},ws=t=>{try{localStorage.setItem(ys(Wt),JSON.stringify(t))}catch{}},gs=t=>{ee={...ee,...t},fs.forEach(a=>a(ee))},on=()=>ee,ln=t=>(fs.add(t),()=>fs.delete(t));async function nn(t){let a=await Ze("PUT","/data",{data:N(),baseVersion:t.version});ws({version:a.version,dirty:!1})}async function lt(){if(!(!Wt||!nt())){if(vs){Te=!0;return}vs=!0,gs({state:"syncing"});try{let t=ks(),a=await Ze("GET","/data");if(a.version>t.version){let n=N();!t.dirty||(a.data?.savedAt||0)>=(n.savedAt||0)?(me(a.data,{remote:!0}),t={version:a.version,dirty:!1},ws(t)):(t={version:a.version,dirty:!0},await nn(t))}else(t.dirty||a.version===0)&&await nn({...t,version:a.version});gs({state:"synced",at:Date.now(),error:""})}catch(t){t.status===409?Te=!0:gs({state:t.offline?"offline":"error",error:t.message})}finally{vs=!1,Te&&(Te=!1,setTimeout(lt,300))}}}var rn=()=>{document.visibilityState==="visible"&&lt()};function gi(t){return Ne(),Wt=t,Me=yt((a,n)=>{if(n.remote)return;let s=ks();s.dirty||ws({...s,dirty:!0}),clearTimeout(Fe),Fe=setTimeout(lt,2e3)}),window.addEventListener("online",lt),document.addEventListener("visibilitychange",rn),lt()}function Ne(){Me&&Me(),Me=null,clearTimeout(Fe),window.removeEventListener("online",lt),document.removeEventListener("visibilitychange",rn),Wt=null,ee={state:"idle",at:0,error:""}}async function cn(){clearTimeout(Fe),Wt&&ks().dirty&&await lt()}function Ss(t){try{localStorage.removeItem(ys(t)),localStorage.removeItem(`novum.activity.${t}`)}catch{}}var Yn=bt(()=>import("./c-4LYKO3WH.js"),"openRecap");function xe(){x(t=>e`<${T} title="Progress" right=${e`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body"><${Gn} /></div>`,{tall:!0})}function Gn(){let[t,a]=v(N());return G(()=>yt(a),[]),e`<${Hn} s=${t} />`}function Hn({s:t}){let[a,n]=v(30),s=Date.now(),o=t.goals.filter(f=>f.period==="2027"),i=Nt.map(f=>{let q=o.filter(Z=>Z.category===f.id);return q.length?{...f,pct:q.reduce((Z,ct)=>Z+St(ct,t).pct,0)/q.length,n:q.length}:null}).filter(Boolean),l=o.length?o.reduce((f,q)=>f+St(q,t).pct,0)/o.length:0,c=Lt.getTime(),d=s>=c?Math.min(365,Math.floor((s-c)/H)+1):0,r=Math.ceil((c-s)/H),b=t.goals.map(f=>St(f,t)).filter(f=>f.pct>=1).length,u=t.goals.filter(f=>f.type==="habit").reduce((f,q)=>Math.max(f,qt(q).value),0),h=t.quits.reduce((f,q)=>f+V(q,P(q,s)),0),p=Array.from({length:a},(f,q)=>R(tt(new Date,q-a+1))),S=p.map(f=>t.checkins[f]?.mood??null),w=t.quits.map(f=>({name:f.label,color:f.color,values:p.map(q=>t.checkins[q]?.[f.id]??null)})),m=(()=>{let f=Object.keys(t.checkins).sort().filter(Et=>t.quits.some(ft=>t.checkins[Et][ft.id]!=null));if(f.length<6)return null;let q=Et=>{let ft=Et.flatMap(Tt=>t.quits.map(kt=>t.checkins[Tt][kt.id]).filter(kt=>kt!=null));return ft.reduce((Tt,kt)=>Tt+kt,0)/ft.length},Z=Math.min(7,Math.floor(f.length/2)),ct=q(f.slice(0,Z)),ht=q(f.slice(-Z));if(ct===0)return null;let at=Math.round((ht-ct)/ct*100);return at<0?`Cravings are down ${-at}% compared with your first check-ins.`:at>0?`Cravings are up ${at}% on your first check-ins. Tough patches are normal. Keep going.`:"Cravings are holding steady."})(),k={};t.cravings.forEach(f=>(f.triggers||[]).forEach(q=>{k[q]=(k[q]||0)+1}));let y=Object.entries(k).sort((f,q)=>q[1]-f[1]).slice(0,6),C=Array(24).fill(0);t.cravings.forEach(f=>{C[new Date(f.t).getHours()]++});let A=C.indexOf(Math.max(...C)),O=`${st(A)}:00–${st((A+1)%24)}:00`,K=new Set([...Object.keys(t.checkins),...t.goals.flatMap(f=>f.ticks||[])]),z=Array.from({length:12},(f,q)=>{let Z=new Date(2027,q+1,0).getDate(),ct=0;for(let ht=1;ht<=Z;ht++)K.has(`2027-${st(q+1)}-${st(ht)}`)&&ct++;return{m:q,pct:ct/Z,future:new Date(2027,q,1)>s}});return e`<div class="prog-sheet">
    <${an} s=${t} />
    ${t.quits.length>0&&e`<button class="card rc-card tap" onClick=${Yn}>
      <span class="rc-card-ic">📅</span>
      <span class="row-main"><span class="row-title">Your week</span><span class="row-sub">Check-ins, cravings beaten, money saved and what your body did</span></span>
      <span class="row-chev">${g.chevron()}</span>
    </button>`}
    ${o.length>0&&e`<section class="group">
      <h2 class="group-h">2027 at a glance</h2>
      <div class="card glance">
        <div class="glance-top">
          <${Ca} size=${150} stroke=${14} gap=${3} rings=${i.slice(0,5).map(f=>({pct:f.pct,color:f.color}))}>
            <div class="gl-c"><b>${Math.round(l*100)}%</b><span>overall</span></div>
          <//>
          <div class="gl-legend">${i.map(f=>e`<div class="gl-li"><i style="background:${f.color}"></i><span>${f.label}</span><b>${Math.round(f.pct*100)}%</b></div>`)}</div>
        </div>
        <div class="year-bar">
          <div class="yb-t"><span>${d?`Day ${d} of 365`:`2027 starts in ${r} day${r===1?"":"s"}`}</span><span>${Math.round(d/365*100)}% of the year</span></div>
          <div class="yb"><i style="width:${d/365*100}%"></i></div>
        </div>
        <div class="months">${z.map(f=>e`<div class="mo ${f.future?"future":""}" title=${`${Math.round(f.pct*100)}% of days active`}>
          <div class="mo-bar"><i style="height:${Math.max(f.future?0:4,f.pct*100)}%"></i></div><span>${"JFMAMJJASOND"[f.m]}</span></div>`)}</div>
        <p class="tiny muted">Bars show the share of days each month with a check-in or a ticked habit.</p>
      </div>
    </section>`}

    <${zn} items=${[...t.quits.map(f=>({k:f.id,e:f.emoji,c:f.color,l:`${f.label} free`,v:Math.floor(P(f,s)/H),u:"days"})),...t.quits.length?[{k:"saved",i:"piggy-bank",c:"#FFC21A",l:"Saved",v:j(h,0)}]:[],{k:"workouts",i:"dumbbell",c:"#30D158",l:"Workouts",v:(t.fitness?.workouts||[]).length},{k:"checkins",i:"pen-line",c:"#5AC8FA",l:"Check-ins",v:Object.keys(t.checkins).length},{k:"goals",i:"target",c:"#FF375F",l:"Goals done",v:`${b}/${t.goals.length}`},{k:"streak",i:"flame",c:"#FF9F0A",l:"Habit streak",v:u,u:u===1?"day":"days"},...t.quits.length?[{k:"beaten",i:"shield-check",c:"#3B9BFF",l:"Cravings beaten",v:t.cravings.filter(f=>f.beaten).length},{k:"sos",i:"alarm-clock",c:"#BF5AF2",l:"Time in SOS",v:Math.round(t.cravings.reduce((f,q)=>f+(q.secs||0),0)/60),u:"min"}]:[]]} />

    <${sn} s=${t} />

    <div class="pad-x mt16"><${Q} options=${[{value:14,label:"2 weeks"},{value:30,label:"30 days"},{value:90,label:"90 days"}]} value=${a} onChange=${n} /></div>

    <section class="group">
      <h2 class="group-h">Mood</h2>
      <div class="card chart-card">
        <${is} keys=${p} series=${[{name:"Mood",color:"#5AC8FA",values:S}]} yMin=${1} yMax=${5} yTicks=${[1,3,5]}
          yFmt=${f=>Qt[Math.round(f)-1]?.e??f} height=${170} />
      </div>
    </section>

    ${w.length>0&&e`<section class="group">
      <h2 class="group-h">Cravings</h2>
      <div class="card chart-card">
        ${w.length>1&&e`<${Aa} series=${w} />`}
        <${is} keys=${p} series=${w} yMin=${0} yMax=${10} yTicks=${[0,5,10]} unit="/10" height=${190} />
        ${m&&e`<p class="insight">${m}</p>`}
      </div>
    </section>`}

    <${_n} s=${t} />
  </div>`}var dn=!1,un=({x:t})=>e`<span class="row-ic tinted st-ic" style=${`--c:${t.c}`}>${t.i?Rt({icon:t.i})?.s():t.e}</span>`,pn=({x:t})=>e`<b>${t.v}${t.u&&e`<em>${t.u}</em>`}</b>`,Kn=({x:t,i:a})=>e`<div class="st-item" style=${`--i:${a}`}><${un} x=${t} /><span class="st-t"><${pn} x=${t} /><small>${t.l}</small></span></div>`;function zn({items:t}){let[a,n]=v(dn),s=t.slice(0,3),o=t.slice(3);return e`<section class="group">
    <div class="card st-card ${a?"open":""}">
      <button class="st-head" aria-expanded=${a} onClick=${()=>{o.length&&(D(),dn=!a,n(!a))}}>
        <span class="st-row"><span class="st-h">Your numbers</span>
          ${o.length>0&&e`<span class="st-more">${a?"Show less":`${o.length} more`}<span class="st-chev">${g.chevron()}</span></span>`}</span>
        <span class="st-top">${s.map(l=>e`<span key=${l.k} class="st-big"><${un} x=${l} /><${pn} x=${l} /><small>${l.l}</small></span>`)}</span>
      </button>
      ${o.length>0&&e`<div class="st-fold" aria-hidden=${!a}><div class="st-fold-in">
        <div class="st-grid">${o.map((l,c)=>e`<${Kn} key=${l.k} x=${l} i=${c} />`)}</div>
      </div></div>`}
    </div>
  </section>`}var Cs=["12–4am","4–8am","8am–12","12–4pm","4–8pm","8pm–12"],As=["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];function _n({s:t}){let a=[...t.cravings.map(h=>new Date(h.t)),...t.quits.flatMap(h=>(h.resets||[]).map(p=>Vt(p.to)))],n=Array.from({length:7},()=>Array(6).fill(0));a.forEach(h=>{n[(h.getDay()+6)%7][Math.floor(h.getHours()/4)]++});let s=Math.max(1,...n.flat()),o=null;n.forEach((h,p)=>h.forEach((S,w)=>{S&&(!o||S>o.n)&&(o={n:S,w:p,b:w})}));let i={};t.cravings.forEach(h=>(h.triggers||[]).forEach(p=>{i[p]=(i[p]||0)+1})),t.quits.forEach(h=>(h.resets||[]).forEach(p=>(p.triggers||[]).forEach(S=>{i[S]=(i[S]||0)+1})));let l=Object.entries(i).sort((h,p)=>p[1]-h[1]).slice(0,6),c={};a.forEach(h=>{let p=R(h);c[p]=(c[p]||0)+1});let d=Fa.map((h,p)=>{let S=Object.entries(t.checkins).filter(([,k])=>k.sleep===p+1),w=S.flatMap(([,k])=>t.quits.map(y=>k[y.id]).filter(y=>typeof y=="number")),m=S.reduce((k,[y])=>k+(c[y]||0),0);return{l:h,i:p,days:S.length,perDay:S.length?m/S.length:0,score:w.length?w.reduce((k,y)=>k+y,0)/w.length:null}}).filter(h=>h.days>0),r=d.length>=2,$=Math.max(0,...d.map(h=>h.perDay)),b=d.reduce((h,p)=>p.perDay>(h?.perDay??0)?p:h,null),u=r?$===0?"No cravings logged on these days yet. Use Craving SOS when one hits and this fills in.":`You had the most cravings after ${["a bad","a poor","an OK","a good","a great"][b.i]} night. ${b.i<=1?"Sleep really does help.":"Keep an eye on it."}`:null;return a.length<3&&!l.length&&!r?null:e`
    ${a.length>=3&&e`<section class="group">
      <h2 class="group-h">When cravings hit</h2>
      <div class="card pad heatmap">
        <div class="heat-grid">
          <span></span>${Cs.map(h=>e`<span class="heat-h" key=${h}>${h}</span>`)}
          ${n.map((h,p)=>e`<span class="heat-w" key=${"w"+p}>${As[p]}</span>${h.map((S,w)=>e`<i key=${p+"-"+w} title=${`${As[p]} ${Cs[w]}: ${S}`}
            style=${`--a:${S?.18+S/s*.82:0}`} class=${S?"on":""}>${S||""}</i>`)}`)}
        </div>
        <p class="tiny muted">${o?`Your toughest time is ${As[o.w]} ${Cs[o.b]}. Plan something for then.`:""} From ${a.length} craving${a.length===1?"":"s"} and slips you logged.</p>
      </div>
    </section>`}

    ${l.length>0&&e`<section class="group">
      <h2 class="group-h">What sets cravings off</h2>
      <div class="card pad bars">
        ${l.map(([h,p])=>e`<div class="bar-row" key=${h}>
          <span class="bar-l">${h}</span>
          <span class="bar-t"><i style="width:${p/l[0][1]*100}%"></i></span>
          <b>${p}</b>
        </div>`)}
        <p class="tiny muted">From Craving SOS and any slips you logged.</p>
      </div>
    </section>`}

    ${r&&e`<section class="group">
      <h2 class="group-h">Sleep and cravings</h2>
      <div class="card sl-card">
        ${d.map(h=>e`<div class="sl-row" key=${h.l} style=${`--c:${Na[h.i]}`}>
          <span class="sl-ic">${Rt({icon:"moon"})?.s()}</span>
          <span class="sl-main">
            <span class="sl-top"><span class="sl-l">${h.l} night</span><span class="sl-v"><b>${+h.perDay.toFixed(1)}</b> craving${h.perDay===1?"":"s"} a day</span></span>
            <span class="sl-bar"><i style=${`width:${$?Math.max(3,h.perDay/$*100):3}%`}></i></span>
            <small>${h.days} day${h.days===1?"":"s"} logged${h.score!=null?` · check-in craving ${+h.score.toFixed(1)}/10`:""}</small>
          </span>
        </div>`)}
        <p class="tiny muted sl-note">${u}</p>
      </div>
    </section>`}`}var Ms=()=>{let t=nt()?.user?.id;return t?`novum.activity.${t}`:""};function Qn(){try{let t=JSON.parse(localStorage.getItem(Ms())||"null");return t&&Array.isArray(t.items)?t:null}catch{return null}}function vn(t){try{Ms()&&localStorage.setItem(Ms(),JSON.stringify({items:t.items,unread:t.unread,at:Date.now()}))}catch{}}var gn=()=>{let t=Qn();return t?{items:t.items,unread:t.unread,loaded:!0,cachedAt:t.at}:{items:[],unread:0,loaded:!1}},W=gn(),ae=new Set,oe=0,se=null,Ie=new Set,Yt=()=>Ie.forEach(t=>t(W));function $t(){return se||(W={...W,refreshing:!0},Yt(),se=(async()=>{try{let t=await ye(),a=t.items.filter(n=>!ae.has(n.id));W={...t,items:a,unread:a.filter(n=>!n.read).length,loaded:!0,error:""},oe=Date.now(),vn(W)}catch(t){W={...W,loaded:!0,error:t.offline?"You’re offline.":"Couldn’t load your activity right now."}}return W={...W,refreshing:!1},se=null,Yt(),W})(),se)}function Li(){W={items:[],unread:0,loaded:!1},oe=0,jt=null,Yt()}function Bi(){W=gn(),oe=0,jt=null,Yt()}var fn=45e3,Le=null,yn=()=>{document.visibilityState==="visible"&&Date.now()-oe>5e3&&$t()};function Un(){Le||(Le=setInterval(()=>{document.visibilityState==="visible"&&$t()},fn),document.addEventListener("visibilitychange",yn))}function Vn(){clearInterval(Le),Le=null,document.removeEventListener("visibilitychange",yn)}function ie(){let[t,a]=v(W);return G(()=>(Ie.add(a),Un(),Date.now()-oe>fn&&$t(),()=>{Ie.delete(a),Ie.size||Vn()}),[]),t}var jt=null,Fs=!1;function Pi(){let t=ie(),[a,n]=v(null);if(G(()=>{if(!t.loaded||t.error)return;if(jt===null){jt=new Set(t.items.map(l=>l.id));return}let i=t.items.filter(l=>!jt.has(l.id)&&!l.read);t.items.forEach(l=>jt.add(l.id)),i.length&&!Fs&&(D(12),n({x:i[0],more:i.length-1,at:Date.now()}))},[t.items]),G(()=>{if(!a)return;let i=setTimeout(()=>n(null),6e3);return()=>clearTimeout(i)},[a]),!a)return null;let{x:s,more:o}=a;return e`<button class="act-pop" key=${a.at} role="status" onClick=${()=>{D(),n(null),En()}}>
    <${vt} a=${s.who.avatar} name=${s.who.firstName} size=${38} />
    <span class="act-pop-t">${Dn(s)}${o>0&&e` <span class="muted">and ${o} more</span>`}</span>
    <span class="act-pop-x" aria-label="Dismiss" onClick=${i=>{i.stopPropagation(),n(null)}}>${g.plus()}</span>
  </button>`}function kn(){let t=ie();return e`<button class="icon-btn bell" aria-label=${`Activity${t.unread?`, ${t.unread} new`:""}`} onClick=${En}>
    <svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9a6 6 0 1 1 12 0c0 5 2 6.5 2 6.5H4S6 14 6 9"/><path d="M10 19a2 2 0 0 0 4 0"/></svg>
    ${t.unread>0&&e`<i class="bell-dot">${t.unread>9?"9+":t.unread}</i>`}
  </button>`}var Ds=(t,a)=>{let n=Math.floor((a-t)/6e4);if(n<1)return"Just now";if(n<60)return`${n}m ago`;let s=Math.floor(n/60);if(s<24)return`${s}h ago`;let o=Math.floor(s/24);return o<7?`${o}d ago`:new Date(t).toLocaleDateString("en-GB",{day:"numeric",month:"short"})},Jn={kind:"water",e:"💧",l:"Watered your garden"},wn=t=>t.data?.kind==="water"?Jn:xt.find(a=>a.kind===t.data?.kind)||xt[0],Sn={cheer:{ic:"heart",c:"#FF375F",f:"cheers"},buddy_request:{ic:"users",c:"#3B9BFF",f:"requests"},buddy_accepted:{ic:"users",c:"#30D158",f:"requests"},follow:{ic:"userPlus",c:"#BF5AF2",f:"requests"},follow_request:{ic:"userPlus",c:"#BF5AF2",f:"requests"},follow_accepted:{ic:"check",c:"#30D158",f:"requests"},sos:{ic:"lifebuoy",c:"#64D2FF",f:"buddies"},milestone:{ic:"medal",c:"#FFB340",f:"buddies"}},Cn=t=>t.kind==="milestone"&&t.data?.emoji==="💷";function An(t){return t.kind==="cheer"&&t.data?.kind==="water"?{ic:"droplet",c:"#5AC8FA"}:Cn(t)?{ic:"pound",c:"#30D158"}:Sn[t.kind]||{ic:"bell",c:"#3B9BFF"}}var Xn=({x:t})=>{let a=An(t);return e`<i class="act-kind" style=${`--c:${a.c}`} aria-hidden="true">${g[a.ic]()}</i>`};function Dn(t){let a=e`<b>${t.who.firstName}</b>`;switch(t.kind){case"cheer":{if(t.data?.kind==="water")return e`${a} watered your garden 💧`;let n=wn(t);return e`${a} sent you ${n.e} <i>${n.l.toLowerCase()}</i>`}case"buddy_request":return e`${a} wants to be buddies`;case"buddy_accepted":return e`You and ${a} are now buddies`;case"follow":return e`${a} started following you`;case"follow_request":return e`${a} wants to follow you`;case"follow_accepted":return e`${a} accepted your follow request`;case"sos":return e`${a} was having a craving and asked for support`;case"milestone":return e`${a} hit <b class="act-hl">${t.data.label}</b> ${t.data.quit}`;default:return e`${a}`}}function Zn(t){let a=[...new Map(t.map(n=>[n.who.username,n.who.firstName])).values()];return a.length===1?e`<b>${a[0]}</b>`:a.length===2?e`<b>${a[0]}</b> and <b>${a[1]}</b>`:e`<b>${a[0]}</b>, <b>${a[1]}</b> and ${a.length-2} other${a.length===3?"":"s"}`}function to(t,a){let n=new Date(a);n.setHours(0,0,0,0);let s=n.getTime();return t>=s?"Today":t>=s-864e5?"Yesterday":t>=s-6*864e5?"This week":"Earlier"}var eo={cheer:1,follow:1};function so(t,a){let n=[];for(let s of t){let o=to(s.at,a);(!n.length||n[n.length-1].b!==o)&&n.push({b:o,rows:[]}),n[n.length-1].rows.push(s)}for(let s of n){let o=[],i={};for(let l of s.rows)eo[l.kind]&&s.rows.filter(c=>c.kind===l.kind).length>=2?(i[l.kind]||(i[l.kind]={group:!0,kind:l.kind,id:`g:${s.b}:${l.kind}`,items:[],at:l.at},o.push(i[l.kind])),i[l.kind].items.push(l)):o.push(l);s.rows=o}return n}var ao=t=>t.filter(a=>!a.read).length;function ne(t){W={...W,items:t,unread:ao(t)},vn(W),Yt()}var $n=4500;function qe(t,a){let n=W.items.filter(l=>t.includes(l.id));if(!n.length)return;t.forEach(l=>ae.add(l)),ne(W.items.filter(l=>!t.includes(l.id)));let s=!1,o=!W.items.length&&t.length>1,i=Math.max(...n.map(l=>l.at));M(a,{ms:$n,action:{label:"Undo",onClick:()=>{s=!0,t.forEach(l=>ae.delete(l)),ne([...W.items,...n].sort((l,c)=>c.at-l.at))}}}),setTimeout(async()=>{if(!s){try{await(o?as(null,i):Promise.all(t.map(l=>as(l))))}catch(l){t.forEach(c=>ae.delete(c)),ne([...W.items,...n].sort((c,d)=>d.at-c.at)),M(l.offline?"You’re offline, so nothing was cleared.":"Couldn’t clear that. Try again.");return}t.forEach(l=>ae.delete(l))}},$n+200)}function no(){it({title:"Clear all notifications?",text:"This empties Activity on all your devices. Buddy and follow requests still wait for you in Buddies and Profile.",confirm:"Clear all",onConfirm:()=>{D(15),qe(W.items.map(t=>t.id),"All cleared")}})}async function Es(t){let a=W.items.filter(s=>t.includes(s.id));if(!a.length)return;let n=a.every(s=>s.read);D(10),ne(W.items.map(s=>t.includes(s.id)?{...s,read:!n}:s));try{await Promise.all(t.map(s=>wa(s,n)))}catch(s){ne(W.items.map(o=>t.includes(o.id)?{...o,read:n}:o)),M(s.offline?"You’re offline. Try again when you’re back.":"Couldn’t update that. Try again.")}}var hn=88;function Ts({onClear:t,onToggle:a,unread:n,children:s}){let[o,i]=v(0),[l,c]=v(!1),[d,r]=v(!1),$=mt(null),b=mt(0),u=k=>{b.current=k,i(k)},h=()=>{D(12),r(!0),setTimeout(t,260)},p=()=>{u(0),a()},S=k=>{let y=k.touches[0];$.current={x:y.clientX,y:y.clientY,base:b.current,dir:null}},w=k=>{let y=$.current;if(!y)return;let C=k.touches[0],A=C.clientX-y.x,O=C.clientY-y.y;y.dir||(Math.abs(A)>8&&Math.abs(A)>Math.abs(O)?(y.dir="h",c(!0)):Math.abs(O)>8&&(y.dir="v")),y.dir==="h"&&u(Math.max(-220,Math.min(140,y.base+A)))},m=()=>{let k=$.current;$.current=null,c(!1),!(!k||k.dir!=="h")&&(b.current>70?p():b.current<-160?h():u(b.current<-hn/2?-hn:0))};return e`<div class="act-swipe ${d?"gone":""} ${o<0||l?"open":""} ${o>0?"right":""}">
    <span class="act-mark ${o>70?"go":""}" aria-hidden="true">${n?"✓ Read":"● Unread"}</span>
    <button class="act-clear" tabindex=${o<0?0:-1} aria-hidden=${o<0?"false":"true"} onClick=${h}>Clear</button>
    <div class="act-slide ${l?"drag":""}" style=${`transform:translateX(${d?-420:o}px)`}
      onTouchStart=${S} onTouchMove=${w} onTouchEnd=${m} onTouchCancel=${m}
      onClickCapture=${k=>{b.current&&(k.stopPropagation(),k.preventDefault(),u(0))}}>
      ${s}
    </div>
  </div>`}var mn=[{value:"all",label:"All"},{value:"cheers",label:"Cheers"},{value:"requests",label:"Requests"},{value:"buddies",label:"Buddies"}];function En(){x(t=>e`<${oo} close=${t} />`,{tall:!0})}function oo({close:t}){let a=ie(),n=_(6e4),[s,o]=v({}),[i,l]=v("all"),[c,d]=v({});G(()=>(Fs=!0,()=>{Fs=!1}),[]),G(()=>{$t().then(m=>{m.unread&&ka().then(()=>{W={...W,unread:0},Yt()}).catch(()=>{})})},[]);let r=async(m,k,y)=>{D(10);try{await k(),o(C=>({...C,[m.id]:y})),M(y),Ot()}catch(C){M(C.message),C.queued&&o(A=>({...A,[m.id]:"Will send when you’re back online"}))}},$=a.items.filter(m=>i==="all"||Sn[m.kind]?.f===i),b=so($,n),u=m=>s[m.id]?e`<div class="act-done">✓ ${s[m.id]}</div>`:m.kind==="sos"&&m.who.buddy?e`<${ms} who=${m.who} small class="act-cheers"
        onSent=${(k,y)=>o(C=>({...C,[m.id]:y?"Will send when you’re back online":`Sent ${k.e} ${k.l.toLowerCase()}`}))} />`:m.kind==="cheer"&&m.who.buddy?e`<button class="act-chip" onClick=${()=>r(m,()=>ya(m.who.username,"heart"),`Sent 💙 back to ${m.who.firstName}`)}>💙 Send one back</button>`:(m.kind==="buddy_request"||m.kind==="follow_request")&&m.state&&m.state!=="pending"?m.state==="accepted"?e`<div class="act-done">✓ Accepted</div>`:null:m.kind==="buddy_request"?e`<div class="act-btns">
      <button class="btn btn-primary sm" onClick=${()=>r(m,()=>es(m.who.username,!0),`You and ${m.who.firstName} are buddies`)}>Accept</button>
      <button class="btn btn-plain sm" onClick=${()=>r(m,()=>es(m.who.username,!1),"Declined")}>Decline</button></div>`:m.kind==="follow_request"?e`<div class="act-btns">
      <button class="btn btn-primary sm" onClick=${()=>r(m,()=>ss(m.who.username,!0),`${m.who.firstName} can now see your profile`)}>Accept</button>
      <button class="btn btn-plain sm" onClick=${()=>r(m,()=>ss(m.who.username,!1),"Declined")}>Decline</button></div>`:null,h=m=>e`<div class="act-item ${m.read?"":"new"}">
    <button class="act-av" aria-label=${`Open ${m.who.firstName}’s profile`} onClick=${()=>bs(m.who.username)}>
      <${vt} a=${m.who.avatar} name=${m.who.firstName} size=${44} />
      <${Xn} x=${m} />
    </button>
    <div class="act-main">
      <div class="act-t">${Dn(m)}</div>
      ${u(m)}
    </div>
    <span class="act-side"><span class="act-when">${Ds(m.at,n)}</span>${!m.read&&e`<i class="act-dot" aria-label="New"></i>`}</span>
  </div>`,p=m=>{let k=Cn(m);return e`<div class="act-ms-card ${k?"money":""} ${m.read?"":"new"}">
      <span class="ms-confetti" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i></span>
      <div class="ms-top">
        <button class="act-av" aria-label=${`Open ${m.who.firstName}’s profile`} onClick=${()=>bs(m.who.username)}><${vt} a=${m.who.avatar} name=${m.who.firstName} size=${36} /></button>
        <span class="ms-who"><b>${m.who.firstName}</b> hit a milestone</span>
        <span class="act-side act-side-in"><span class="act-when">${Ds(m.at,n)}</span>${!m.read&&e`<i class="act-dot" aria-label="New"></i>`}</span>
      </div>
      <div class="ms-ic" style=${`--c:${An(m).c}`} aria-hidden="true">${k?g.pound():g.medal()}</div>
      <div class="ms-big">${m.data.label}</div>
      <div class="ms-sub">${m.data.quit}</div>
      ${s[m.id]?e`<div class="act-done">✓ ${s[m.id]}</div>`:m.who.buddy&&e`<${ms} who=${m.who} small class="ms-cheers"
          onSent=${(y,C)=>o(A=>({...A,[m.id]:C?"Will send when you’re back online":`Sent ${y.e} ${y.l.toLowerCase()}`}))} />`}
    </div>`},S=m=>{let k=c[m.id],y=m.items.some(A=>!A.read),C=[...new Set(m.items.map(A=>m.kind==="cheer"?wn(A).e:"👤"))].slice(0,3).join("");return e`<div class="act-group-row">
      <button class="act-item act-stack ${y?"new":""} ${k?"open":""}" aria-expanded=${!!k} onClick=${()=>{D(),d(A=>({...A,[m.id]:!A[m.id]}))}}>
        <span class="stack-avs" aria-hidden="true">${[...new Map(m.items.map(A=>[A.who.username,A])).values()].slice(0,3).map((A,O)=>e`<span class="stack-av" key=${A.id} style=${`z-index:${3-O}`}><${vt} a=${A.who.avatar} name=${A.who.firstName} size=${34} /></span>`)}</span>
        <span class="act-main">
          <span class="act-t">${Zn(m.items)} ${m.kind==="cheer"?e`sent you ${m.items.length} cheers ${C}`:e`started following you`}</span>
          <span class="act-more">${k?"Hide":`Show all ${m.items.length}`}${g.chevron()}</span>
        </span>
        <span class="act-side"><span class="act-when">${Ds(m.items[0].at,n)}</span>${y&&e`<i class="act-dot" aria-label="New"></i>`}</span>
      </button>
      ${k&&e`<div class="stack-list">${m.items.map(A=>e`<${Ts} key=${A.id} unread=${!A.read} onClear=${()=>qe([A.id],"Cleared")} onToggle=${()=>Es([A.id])}>${h(A)}<//>`)}</div>`}
    </div>`},w=m=>m.rows.reduce((k,y)=>k+(y.group?y.items.filter(C=>!C.read).length:y.read?0:1),0);return e`
    <${T} title="Activity"
      left=${a.items.length>0?e`<button class="link act-clear-all" onClick=${no}>Clear all</button>`:null}
      right=${e`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body act-sheet">
      ${a.items.length>0&&e`<div class="act-filter"><${Q} small options=${mn} value=${i} onChange=${l} /></div>`}
      ${a.error&&a.items.length>0&&e`<div class="act-stale" role="status">
        <span class="act-stale-t">${g.wifiOff()} ${a.error==="You’re offline."?"You’re offline.":"Couldn’t refresh."} Showing your last update.</span>
        <button class="link sm" disabled=${a.refreshing} onClick=${()=>{D(),$t()}}>${a.refreshing?"Trying…":"Try again"}</button>
      </div>`}
      ${a.loaded?a.error&&a.items.length===0?e`<div class="card act-empty"><div class="act-empty-ic" style="--c:#FF9F0A">${g.wifiOff()}</div><b>${a.error}</b><p class="muted">Your cheers and requests are safe. They’ll show up once Novum can reach the server.</p><button class="btn btn-tinted sm mt12" disabled=${a.refreshing} onClick=${()=>{D(),$t()}}>${a.refreshing?"Trying…":"Try again"}</button></div>`:a.items.length===0?e`<div class="card act-empty"><div class="act-empty-ic" style="--c:#3B9BFF">${g.bell()}</div><b>You’re all caught up</b><p class="muted">Cheers, requests and your buddies’ milestones will show up here.</p></div>`:$.length===0?e`<div class="card act-empty sm"><b>Nothing here</b><p class="muted">No ${mn.find(m=>m.value===i).label.toLowerCase()} in the last 60 days.</p></div>`:b.map(m=>e`<section class="act-group" key=${m.b}>
          <h3 class="act-gh"><span>${m.b}</span>${w(m)>0&&e`<small>${w(m)} new</small>`}</h3>
          <div class="act-card">
            ${m.rows.map(k=>k.group?e`<${Ts} key=${k.id} unread=${k.items.some(y=>!y.read)} onClear=${()=>qe(k.items.map(y=>y.id),`Cleared ${k.items.length}`)} onToggle=${()=>Es(k.items.map(y=>y.id))}>${S(k)}<//>`:e`<${Ts} key=${k.id} unread=${!k.read} onClear=${()=>qe([k.id],"Cleared")} onToggle=${()=>Es([k.id])}>${k.kind==="milestone"?p(k):h(k)}<//>`)}
          </div>
        </section>`):e`<${ke} rows=${5} avatar />`}
      ${a.items.length>0&&e`<p class="muted center tiny act-foot">Swipe left to clear, right to mark as read or unread. Kept for 60 days.</p>`}
    </div>`}var Gt=[{tab:"home",e:"🏠",t:"Home",d:"Your streaks, money saved and what your body is doing right now. Craving? The big “Tap here” button gives you five minutes of guided breathing. The 🔔 at the top shows cheers from buddies."},{tab:"checkin",e:"✍️",t:"Check-in",d:"Twenty seconds a day: mood, cravings and sleep. The red dot means you haven’t checked in yet today. It’s how Novum spots your patterns."},{tab:"bot",e:"💬",t:"Nova",d:"Your AI coach, in the middle of the bar. Ask about cravings, workouts, sleep or habits: it knows your progress. You can change its look and name."},{tab:"fitness",e:"🏋️",t:"Fitness",d:"Log workouts set by set, follow a starter plan, and keep your goals and habits here too."},{tab:"profile",e:"🤝",t:"Profile",d:"Your Progress is here: charts, Rewind and craving patterns. Add buddies by username, choose what they see, set up notifications and change your avatar. Quitting is easier together."}],Ns=new Set,xs=!1;function Tn(){xs=!0,Ns.forEach(t=>t(!0))}function ji({s:t,go:a}){let[n,s]=v(!t.tourDone||xs),[o,i]=v(0),[l,c]=v(null);if(G(()=>{let u=h=>{i(0),s(h)};return Ns.add(u),()=>Ns.delete(u)},[]),G(()=>{n&&a(Gt[o].tab,{quiet:!0})},[n,o]),Rs(()=>{if(!n){document.documentElement.classList.remove("touring");return}document.documentElement.classList.add("touring");let u=()=>{let h=document.querySelector(`.tabbar .tab[data-tab="${Gt[o].tab}"]`);if(h){let p=h.getBoundingClientRect();c(p.left+p.width/2)}};return u(),window.addEventListener("resize",u),()=>{window.removeEventListener("resize",u),document.documentElement.classList.remove("touring")}},[n,o]),!n)return null;let d=Gt[o],r=o===Gt.length-1,$=()=>{D(15),xs=!1,s(!1),a("home",{quiet:!0}),N().tourDone||L(u=>{u.tourDone=!0})},b=()=>{D(),r?$():i(o+1)};return e`<div class="tour" role="dialog" aria-modal="true" aria-label="Novum tour">
    <div class="tour-dim" onClick=${b}></div>
    <div class="tour-card" key=${o}>
      <div class="tour-top"><span class="tour-e">${d.e}</span><span class="tour-step">${o+1} of ${Gt.length}</span>
        ${!r&&e`<button class="link sm tour-skip" onClick=${$}>Skip</button>`}</div>
      <h3 class="tour-t">${d.t}</h3>
      <p class="tour-d">${d.d}</p>
      <div class="tour-foot">
        <div class="tour-dots">${Gt.map((u,h)=>e`<i class=${h===o?"on":""}></i>`)}</div>
        <div class="tour-btns">
          ${o>0&&e`<button class="btn btn-plain sm" onClick=${()=>{D(),i(o-1)}}>Back</button>`}
          <button class="btn btn-primary sm" onClick=${b}>${r?"Let’s go":"Next"}</button>
        </div>
      </div>
    </div>
    ${l!=null&&e`<i class="tour-arrow" key=${"a"+o} style=${`left:${l}px`}></i>`}
  </div>`}var Mn=t=>Ut(t).toLocaleDateString("en-GB",{weekday:"short",day:"numeric",month:"short"});function le(){D(),x(t=>e`<${io} close=${t} />`,{tall:!0})}function io({close:t}){let[a,n]=v(N()),s=()=>n(N()),o=R(),i=a.events.filter(c=>c.date>=o&&!c.outcome).sort((c,d)=>c.date.localeCompare(d.date)),l=ut.filter(c=>a.plans[c]);return e`
    <${T} title="Plan ahead" right=${e`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body">
      <p class="muted center sheet-intro">Deciding what you’ll do <i>before</i> a craving hits makes you far more likely to stick to it.</p>
      <${E} header="Tough days coming up" footer="Novum reminds you the evening before and on the morning, then asks how it went.">
        ${i.map(c=>e`<${B} key=${c.id} icon=${c.emoji} iconBg="#FF9F0A" title=${c.title} detail=${c.date===o?"Today":Mn(c.date)} chevron
          onClick=${()=>Be(c,s)} />`)}
        <${B} icon=${g.plus()} iconBg="#FF9F0A" title="Add a tough day" chevron onClick=${()=>Be(null,s)} />
      <//>
      <${E} header="If-then plans" footer="When you use Craving SOS and say what set it off, your plan shows straight away.">
        ${l.map(c=>e`<${B} key=${c} icon="🧭" iconBg="#5E5CE6" title=${`If: ${c.toLowerCase()}`} sub=${`Then: ${a.plans[c]}`} chevron onClick=${()=>Is(c,s)} />`)}
        ${ut.filter(c=>!a.plans[c]).length>0&&e`<div class="plan-add">
          <span class="plan-add-k">Add a plan for…</span>
          <div class="chip-row">${ut.filter(c=>!a.plans[c]).map(c=>e`<button key=${c} class="chip" style="--c:#5E5CE6" onClick=${()=>Is(c,s)}>${c}</button>`)}</div>
        </div>`}
      <//>
    </div>`}function Is(t,a){x(n=>e`<${lo} trigger=${t} close=${()=>{n(),a?.()}} />`)}function lo({trigger:t,close:a}){let[n,s]=v(N().plans[t]||""),o=()=>{D(12),L(i=>{i.plans={...i.plans},n.trim()?i.plans[t]=n.trim().slice(0,120):delete i.plans[t]}),M(n.trim()?"Plan saved 🧭":"Plan removed"),a()};return e`
    <${T} title=${`If: ${t.toLowerCase()}`} left=${e`<button class="link" onClick=${a}>Cancel</button>`} right=${e`<button class="link b" onClick=${o}>Save</button>`} />
    <div class="sheet-body">
      <${E} header="Then I’ll…">
        <textarea class="note" rows="2" maxlength="120" placeholder="e.g. go for a 10-minute walk" value=${n} onInput=${i=>s(i.target.value)}></textarea>
      <//>
      <${E} header="Ideas">
        <div class="chip-row">${(he[t]||he.Other).map(i=>e`<button key=${i} class="chip ${n===i?"on":""}" style="--c:#5E5CE6" onClick=${()=>{D(),s(i)}}>${i}</button>`)}</div>
      <//>
      ${N().plans[t]&&e`<button class="btn btn-plain danger block" onClick=${()=>{s(""),L(i=>{i.plans={...i.plans},delete i.plans[t]}),M("Plan removed"),a()}}>Remove this plan</button>`}
    </div>`}function Be(t,a){x(n=>e`<${ro} ev=${t} close=${()=>{n(),a?.()}} />`,{tall:!0})}function ro({ev:t,close:a}){let[n,s]=v(t||{title:"",emoji:"🎉",date:R(tt(new Date,1)),trigger:"",plan:""}),o=r=>$=>s({...n,[r]:$.target.value}),i=n.title.trim()&&n.date,l=()=>{if(!i)return;D(12);let r={...n,title:n.title.trim().slice(0,40),plan:(n.plan||"").trim().slice(0,160)};L($=>{t?$.events=$.events.map(b=>b.id===t.id?{...b,...r}:b):$.events=[...$.events,{...r,id:et(),outcome:null}]}),M(t?"Saved":"Added. You’ll get a reminder the evening before 📅"),a()},c=n.trigger?he[n.trigger]||[]:[],d=n.trigger&&N().plans[n.trigger];return e`
    <${T} title=${t?"Tough day":"Add a tough day"} left=${e`<button class="link" onClick=${a}>Cancel</button>`} right=${e`<button class="link b" disabled=${!i} onClick=${l}>Save</button>`} />
    <div class="sheet-body">
      <${E} header="What’s happening?">
        <div class="ev-title"><input class="ev-emoji-in" aria-label="Emoji" maxlength="4" value=${n.emoji} onInput=${o("emoji")} />
          <input placeholder="e.g. Jake’s party" maxlength="40" value=${n.title} onInput=${o("title")} /></div>
        <div class="emoji-strip">${Us.map(r=>e`<button key=${r} class=${n.emoji===r?"on":""} onClick=${()=>s({...n,emoji:r})}>${r}</button>`)}</div>
      <//>
      <${E} header="When?">
        <label class="field"><span class="field-l">Date</span><span class="field-c"><input type="date" min=${R()} value=${n.date} onInput=${o("date")} /></span></label>
      <//>
      <${E} header="What might set you off?">
        <div class="chip-row">${ut.map(r=>e`<button key=${r} class="chip ${n.trigger===r?"on":""}" style="--c:#FF9F0A" onClick=${()=>{D(),s({...n,trigger:n.trigger===r?"":r})}}>${r}</button>`)}</div>
      <//>
      <${E} header="My plan" footer=${d&&!n.plan?e`Your if-then plan for ${n.trigger.toLowerCase()}: <b>${d}</b>. <button class="link sm" onClick=${()=>s({...n,plan:d})}>Use it</button>`:"Shown on the day and in your reminder."}>
        <textarea class="note" rows="3" maxlength="160" placeholder="e.g. Leave by 11, stick to soft drinks, text Amy if it gets hard" value=${n.plan} onInput=${o("plan")}></textarea>
        ${c.length>0&&e`<div class="chip-row pad-chips">${c.map(r=>e`<button key=${r} class="chip" style="--c:#FF9F0A" onClick=${()=>{D(),s({...n,plan:n.plan?`${n.plan.replace(/[.\s]*$/,"")}. ${r}`:r})}}>＋ ${r}</button>`)}</div>`}
      <//>
      ${t&&e`<button class="btn btn-plain danger block" onClick=${()=>{L(r=>{r.events=r.events.filter($=>$.id!==t.id)}),M("Removed"),a()}}>Delete</button>`}
    </div>`}function Fn({s:t}){let a=R(),n=R(tt(new Date,-3)),s=R(tt(new Date,14)),o=t.events.filter(d=>!d.outcome&&d.date<a&&d.date>=n),i=t.events.filter(d=>!d.outcome&&d.date===a),l=t.events.filter(d=>!d.outcome&&d.date>a&&d.date<=s).sort((d,r)=>d.date.localeCompare(r.date));if(!o.length&&!i.length&&!l.length)return null;let c=(d,r)=>{D(r==="quit"?20:10),L($=>{$.events=$.events.map(b=>b.id===d.id?{...b,outcome:r}:b)}),M(r==="quit"?`You got through ${d.title} 💪 That’s huge.`:"Thanks for being honest. Next time, adjust the plan.")};return e`<section class="group">
    <div class="group-h-row"><h2 class="group-h">Plan ahead</h2><button class="link sm" onClick=${le}>See all</button></div>
    <div class="stack">
      ${o.map(d=>e`<div class="card ev-card ask" key=${d.id}>
        <div class="ev-top"><span class="ev-e">${d.emoji}</span><span class="row-main"><b>How did ${d.title} go?</b><small>${Mn(d.date)}</small></span></div>
        <div class="act-btns"><button class="btn btn-primary sm" onClick=${()=>c(d,"quit")}>Stayed quit 💪</button><button class="btn btn-plain sm" onClick=${()=>c(d,"slip")}>I slipped</button></div>
      </div>`)}
      ${i.map(d=>e`<button class="card ev-card today tap" key=${d.id} onClick=${()=>Be(d)}>
        <div class="ev-top"><span class="ev-e">${d.emoji}</span><span class="row-main"><span class="ev-k">Today</span><b>${d.title}</b></span></div>
        ${d.plan?e`<p class="ev-plan"><span>Your plan</span>${d.plan}</p>`:e`<p class="ev-plan empty">No plan yet. Tap to add one.</p>`}
      </button>`)}
      ${l.length>0&&e`<div class="card list">${l.map(d=>{let r=Vs(new Date,Ut(d.date));return e`<${B} key=${d.id} icon=${d.emoji} iconBg="#FF9F0A" title=${d.title} detail=${r===1?"Tomorrow":`in ${r} days`} chevron onClick=${()=>Be(d)} />`})}</div>`}
    </div>
  </section>`}function Nn({s:t,picked:a,onPick:n}){let s=a.map(i=>t.plans[i]&&{t:i,p:t.plans[i]}).filter(Boolean)[0],o=[...ut].sort((i,l)=>(t.plans[l]?1:0)-(t.plans[i]?1:0));return e`<div class="sos-plan">
    <div class="sos-plan-k">What set it off?</div>
    <div class="sos-plan-chips">${o.map(i=>e`<button key=${i} class="chip sm ${a.includes(i)?"on":""} ${t.plans[i]?"has":""}" style="--c:#5E5CE6" onClick=${()=>{D(),n(i)}}>${t.plans[i]?"🧭 ":""}${i}</button>`)}</div>
    ${s?e`<div class="card sos-plan-card" key=${s.t}><span class="spc-k">Your plan for ${s.t.toLowerCase()}</span><b>${s.p}</b></div>`:a.length>0?e`<button class="link sm sos-plan-add" onClick=${()=>Is(a[0])}>No plan for ${a[0].toLowerCase()} yet. Make one for next time</button>`:null}
  </div>`}var co=Ea(()=>import("./c-KZTCO2N3.js"),"FlowGame",()=>e`<div class="lazy-wait" role="status">Loading the puzzle…</div>`),uo=300,po=["Breathe in","Hold","Breathe out"];function sl({compact:t}){return e`<button class="sos tap ${t?"compact":""}" onClick=${re}>
    <span class="sos-ic">🫁</span>
    <span class="row-main"><span class="sos-t">Craving? Tap here</span>
      ${!t&&e`<span class="sos-s">Breathe through it for 5 minutes. It will pass.</span>`}</span>
    <span class="row-chev">${g.chevron()}</span>
  </button>`}function re(){x(t=>e`<${$o} close=${t} />`,{tall:!0})}function $o({close:t}){let a=N(),[n]=v(Date.now()),s=_(250),[o,i]=v("ride"),[l,c]=v("breathe"),[d,r]=v(!0),[$,b]=v(a.quits.map(F=>F.id)),[u,h]=v([]),[p,S]=v([]),[w,m]=v(0),k=(s-n)/1e3,y=Math.max(0,uo-Math.floor(k)),C=k%14,A=C<4?0:C<8?1:2,O=mt(A);G(()=>{o==="ride"&&O.current!==A&&(O.current=A,D(A===0?12:6))},[A]);let[K]=v(()=>{let F=a.quits,rt=F.reduce((U,Mt)=>U+V(Mt,P(Mt)),0),Kt=[...zs].sort(()=>Math.random()-.5).slice(0,4),zt=a.reasons.map(U=>({k:"Your reason",e:"💙",t:U.text})),_t=[{k:"Money saved",e:"💷",t:`${j(rt)} so far. This craving wants to take that back.`}];F.forEach(U=>{let Mt=P(U)/H,Ge=Bt(Mt);_t.push({k:`${U.label} free`,e:U.emoji,t:`${Math.floor(Mt)} days in.${Ge.next?` ${Ge.next.label} in ${pt(Ge.next.days-Mt)}. Don’t reset the clock for five minutes of nothing.`:""}`})}),Kt.forEach(U=>_t.push({k:"Try this now",e:U.e,t:U.t}));let Ye=[];for(let U=0;U<Math.max(zt.length,_t.length);U++)zt[U]&&Ye.push(zt[U]),_t[U]&&Ye.push(_t[U]);return Ye}),z=K[Math.floor(k/9)%K.length],[f,q]=v(null);G(()=>{ns("open").then(q).catch(()=>{})},[]);let[Z,ct]=v(""),[ht]=v(()=>Ia(a)),at=mo(),Et=F=>{D(15),r(F),m(Math.round(k)),i("log"),F&&ns("beaten").catch(()=>{})},ft=(F,rt,Kt)=>{D(),rt(F.includes(Kt)?F.filter(zt=>zt!==Kt):[...F,Kt])},Tt=()=>{let F=a.cravings.filter(rt=>rt.beaten).length+(d?1:0);L(rt=>rt.cravings.push({id:et(),t:Date.now(),quitIds:$,triggers:u,beaten:d,secs:w})),p.forEach(rt=>be(rt)),t(),M(d?`Craving beaten. That’s ${F} 🛡️`:p.length?"Counter restarted. Go again.":"Logged. Keep going.")};if(o==="log")return e`
      <${T} title=${d?"Craving beaten":"That’s okay"} right=${e`<button class="link b" onClick=${Tt}>Save</button>`} />
      <div class="sheet-body">
        <div class="sos-done">
          <div class="sos-done-e">${d?"🛡️":"🤝"}</div>
          <h2>${d?"You rode it out.":"One slip doesn’t undo the work."}</h2>
          <p class="muted">${d?`${w<60?"Under a minute":`${Math.round(w/60)} minute${Math.round(w/60)===1?"":"s"}`} and it passed. Every craving you beat makes the next one weaker.`:"Most people who quit for good slipped along the way. What matters is the next choice. Logging it honestly helps you spot the pattern."}</p>
        </div>
        <${E} header="Which craving?">
          <div class="chip-row">${a.quits.map(F=>e`<button class="chip big ${$.includes(F.id)?"on":""}" style="--c:${F.color}" onClick=${()=>ft($,b,F.id)}>${F.emoji} ${F.label}</button>`)}</div>
        <//>
        <${E} header="What set it off?" footer="Pick any that fit. Progress shows your most common triggers.">
          <div class="chip-row">${ut.map(F=>e`<button class="chip big ${u.includes(F)?"on":""}" style="--c:#3B9BFF" onClick=${()=>ft(u,h,F)}>${F}</button>`)}</div>
        <//>
        ${!d&&e`<${E} header="Counter" footer="Only restart if you actually used. Thinking about it, or a close call, doesn’t count.">
          ${a.quits.filter(F=>$.includes(F.id)).map(F=>e`<div class="row" key=${F.id}>
            <span class="row-ic tint-ic" style="--c:${F.color}">${F.emoji}</span>
            <span class="row-main"><span class="row-title">Restart ${F.label.toLowerCase()} counter</span><span class="row-sub">Best run is kept on record</span></span>
            <${ot} on=${p.includes(F.id)} label=${`Restart ${F.label}`} onChange=${()=>ft(p,S,F.id)} />
          </div>`)}
        <//>`}
        <button class="btn btn-primary block big" onClick=${Tt}>Save</button>
      </div>`;let kt=Math.floor(y/60),jn=st(y%60);return e`
    <${T} title="Craving SOS" left=${e`<button class="link" onClick=${t}>Close</button>`} />
    <div class="sheet-body sos-body">
      ${l==="game"?e`<${co} onExit=${()=>{D(),c("breathe")}} />`:e`
      <div class="breath-stage">
        <div class="breath-ring"></div>
        <div class="breath"></div>
        <div class="breath-label">${po[A]}</div>
      </div>
      <div class="sos-timer">${y>0?e`<b>${kt}:${jn}</b><span>Cravings peak and fade within 5–10 minutes. Ride the wave.</span>`:e`<b>Done</b><span>Five minutes. How’s the craving now?</span>`}</div>
      <div class="card sos-card" key=${z.t}>
        <span class="sos-card-e">${z.e}</span>
        <div><div class="sos-card-k">${z.k}</div><div class="sos-card-t">${z.t}</div></div>
      </div>
      <div class="sos-tools">
        <${Pe} ic="🧩" c="#845EF7" label="Puzzle" onClick=${()=>c("game")} />
        ${ht&&e`<${Pe} ic="💌" c="#FF375F" label="Letter" dot=${!ht.openedAt} onClick=${()=>La(ht.id)} />`}
        <${Pe} ic="🧭" c="#5E5CE6" label="My plan" on=${Z==="plan"} onClick=${()=>ct(Z==="plan"?"":"plan")} />
        ${at.can&&e`<${Pe} ic="🤝" c="#30D158" label=${at.asked?"Asked":at.busy?"Asking…":"Buddies"} on=${!!at.asked} onClick=${at.go} />`}
      </div>
      ${Z==="plan"&&e`<${Nn} s=${a} picked=${u} onPick=${F=>h(u.includes(F)?u.filter(rt=>rt!==F):[...u,F])} />`}
      ${!!at.asked&&e`<${bo} ask=${at} />`}
      <details class="sos-more">
        <summary>Need more help?${g.chevron()}</summary>
        <div class="sos-more-b">
          ${f&&e`<p class="sos-pulse">🌍 ${f.now>0?e`<b>${f.now===1?"Someone else is":`${f.now} others are`}</b> riding one out right now. `:""}${f.beaten>0?e`<b>${f.beaten}</b> craving${f.beaten===1?"":"s"} beaten on Novum in the last day. You’re next.`:"You’re not alone in this. Every craving passes."}</p>`}
          ${a.reasons.length===0&&e`<button class="link sm center-link" onClick=${Ht}>Add your reasons for quitting, so they show up here</button>`}
          <a class="sos-line" href="tel:03001236600"><b>FRANK</b><span>Drugs advice, 24/7 · 0300 123 6600</span></a>
          <a class="sos-line" href="tel:116123"><b>Samaritans</b><span>If you’re struggling, any time · 116 123</span></a>
        </div>
      </details>`}
      <div class="sos-actions">
        <button class="btn btn-primary block big ${y===0?"glow":""}" onClick=${()=>Et(!0)}>I beat it 💪</button>
        <button class="btn btn-plain block" onClick=${()=>Et(!1)}>I gave in</button>
      </div>
    </div>`}function Ht(){x(t=>e`<${ho} close=${t} />`,{tall:!0})}function ho({close:t}){let a=N(),[n,s]=v(""),o=l=>{l=l.trim(),l&&(D(10),L(c=>c.reasons.push({id:et(),text:l})),s(""))},i=new Set(a.reasons.map(l=>l.text));return e`
    <${T} title="My reasons" right=${e`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body">
      <p class="muted center sheet-intro">Why did you quit? Write it in your own words. These show up in Craving SOS and on Home, when you need them most.</p>
      <div class="card entry-add">
        <input placeholder="I quit because…" value=${n} maxlength="140" onInput=${l=>s(l.target.value)} onKeyDown=${l=>l.key==="Enter"&&o(n)} />
        <button class="btn btn-primary sm" disabled=${!n.trim()} onClick=${()=>o(n)}>Add</button>
      </div>
      ${a.reasons.length>0&&e`<${E} header="Your reasons">
        ${a.reasons.map(l=>e`<div class="row" key=${l.id}>
          <span class="row-ic" style="background:#3B9BFF">💙</span>
          <span class="row-main"><span class="row-title">${l.text}</span></span>
          <button class="icon-btn muted" aria-label="Delete reason" onClick=${()=>L(c=>{c.reasons=c.reasons.filter(d=>d.id!==l.id)})}>${g.trash()}</button>
        </div>`)}
      <//>`}
      <${E} header="Ideas" footer="Tap to add. Edit later by deleting and rewriting in your own words.">
        ${_s.filter(l=>!i.has(l)).map(l=>e`<button class="row tap" key=${l} onClick=${()=>o(l)}>
          <span class="row-main"><span class="row-title">${l}</span></span>
          <span class="add-pill">${g.plus()}</span>
        </button>`)}
      <//>
    </div>`}function Pe({ic:t,c:a,label:n,on:s,dot:o,onClick:i}){return e`<button class="sos-tool ${s?"on":""}" style=${`--c:${a}`} aria-pressed=${s?"true":void 0} onClick=${()=>{D(),i()}}>
    <span class="sos-tool-ic" aria-hidden="true">${t}${o&&e`<i></i>`}</span><span class="sos-tool-l">${n}</span>
  </button>`}function mo(){let t=Ee(),[a,n]=v(0),[s,o]=v(0),[i,l]=v([]),[c,d]=v(!1),r=mt(0);G(()=>{if(!a)return;let b=async()=>{try{let p=(await ye()).items.filter(S=>S.kind==="cheer"&&S.at>=a-2e3).reverse();p.length>r.current&&D([12,40,12]),r.current=p.length,l(p)}catch{}};b();let u=setInterval(b,6e3);return()=>clearInterval(u)},[a]);let $=async()=>{if(!(c||a)){d(!0),D(12);try{let b=await Sa();o(b.sent),n(b.at||Date.now())}catch(b){M(b.message)}d(!1)}};return{can:t.loaded&&t.buddies.length>0,asked:a,sent:s,cheers:i,busy:c,go:$}}function bo({ask:t}){let{sent:a,cheers:n}=t;return e`<div class="card sos-cheers">
    <div class="sos-cheers-h">
      <span class="sos-cheers-ic" aria-hidden="true">${g.check()}</span>
      <span class="sos-cheers-t"><b>Sent to ${a} bud${a===1?"dy":"dies"}</b>
        <small>${n.length?`${n.length} ${n.length===1?"is":"are"} with you right now`:"Their cheers will pop up here"}</small></span>
      ${!n.length&&e`<span class="sos-wait" aria-hidden="true"><i></i><i></i><i></i></span>`}
    </div>
    ${n.length>0&&e`<div class="sos-cheer-list">${[...n].reverse().map(s=>{let o=xt.find(i=>i.kind===s.data?.kind)||xt[0];return e`<div class="sos-cheer" key=${s.id}>
        <${vt} a=${s.who.avatar} name=${s.who.firstName} size=${32} />
        <span class="sos-cheer-t"><b>${s.who.firstName}</b><small>${o.l}</small></span>
        <span class="sos-cheer-e" aria-hidden="true">${o.e}</span>
      </div>`})}</div>`}
  </div>`}function ul({s:t}){let[a,n]=v("active"),o=t.goals.map(i=>({g:i,p:St(i,t)})).filter(({p:i})=>a==="done"?i.pct>=1:a==="active"?i.pct<1:!0);return e`
    <button class="card ny-mini tap" onClick=${Oe}>
      <span class="ny-mini-y">2027</span>
      <span class="row-main"><span class="row-title">New Year ideas</span><span class="row-sub">Ready-made goals you can add in one tap</span></span>
      <span class="row-chev">${g.chevron()}</span>
    </button>

    ${t.goals.length===0?e`<${Da} emoji="🎯" title="No goals yet"
        text="Set goals for 2027 or any date. Habits you tick daily, targets you work towards, and one-off milestones."
        action=${e`<div class="empty-actions"><button class="btn btn-primary" onClick=${Oe}>Browse ideas</button>
          <button class="btn btn-tinted" onClick=${()=>Ls()}>Create your own</button></div>`} />`:e`
      <div class="pad-x mb12"><${Q} options=${[{value:"active",label:"Active"},{value:"done",label:"Complete"},{value:"all",label:"All"}]} value=${a} onChange=${n} /></div>
      ${o.length===0&&e`<p class="muted center pad">${a==="done"?"Nothing complete yet. You’ll get there.":"Everything’s complete. Time for a new goal?"}</p>`}
      ${Nt.map(i=>{let l=o.filter(({g:c})=>c.category===i.id);return l.length?e`<${E} key=${i.id} header=${i.label}>
          ${l.map(({g:c,p:d})=>e`<${vo} key=${c.id} g=${c} p=${d} />`)}
        <//>`:null})}`}`}function vo({g:t,p:a}){let n=(t.ticks||[]).includes(R());return e`<div class="row tap goal-row" role="button" tabindex="0" onClick=${()=>xn(t.id)}>
    <${Ct} pct=${a.pct} size=${46} stroke=${5} color=${t.color}><span class="ring-emoji ring-gi" style=${`color:${t.color}`}><${At} g=${t} /></span><//>
    <span class="row-main">
      <span class="row-title">${t.name}</span>
      <span class="row-sub">${Xe(t)?`Counts from ${J(ge(t).start,{day:"numeric",month:"short"})}`:a.label} · ${cs(t)}</span>
    </span>
    ${t.type==="habit"?e`<button class="tick ${n?"on":""}" style="--c:${t.color}" aria-pressed=${n} aria-label="Done today"
          onClick=${s=>{s.stopPropagation(),Pt(t.id)}}>${g.check()}</button>`:e`<span class="row-detail">${Math.round(a.pct*100)}%</span><span class="row-chev">${g.chevron()}</span>`}
  </div>`}function xn(t){x(a=>e`<${go} id=${t} close=${a} />`,{tall:!0})}function go({id:t,close:a}){let n=N(),s=n.goals.find(u=>u.id===t),[o,i]=v("");if(!s)return e`<${T} title="Goal" right=${e`<button class="link b" onClick=${a}>Done</button>`} />`;let l=St(s,n),c=Ys(s.category),d=R(),r=()=>it({title:"Delete goal",text:`Delete “${s.name}”? Its history will be removed too.`,confirm:"Delete goal",onConfirm:()=>{a(),L(u=>{u.goals=u.goals.filter(h=>h.id!==t)}),M("Goal deleted")}}),$=()=>{let u=parseFloat(o);Number.isNaN(u)||(D(12),L(h=>{let p=h.goals.find(S=>S.id===t);p.entries=[...p.entries||[],{id:et(),date:d,value:u}]}),i(""))},b=null;if(s.type==="habit"){let u=(s.ticks||[]).includes(d),h=qt(s),p=la(s),S=p.filter(y=>y.done).length,w=ze(new Date),m=Array.from({length:12},(y,C)=>tt(w,-7*(11-C))),k=new Set(s.ticks||[]);b=e`
      <button class="btn block big ${u?"btn-done":"btn-primary"}" style="--c:${s.color}" onClick=${()=>Pt(t)}>
        ${u?e`${g.check()} Done today`:"Mark done today"}</button>
      <div class="stats3">
        <div><b>${h.value}</b><span>${h.unit} streak</span></div>
        ${s.perWeek>=7?e`<div><b>${ia(s)}</b><span>best streak</span></div>`:e`<div><b>${S}/${s.perWeek}</b><span>this week</span></div>`}
        <div><b>${(s.ticks||[]).length}</b><span>total</span></div>
      </div>
      <div class="card pad">
        <div class="mini-h">This week</div>
        <div class="weekdots">${p.map((y,C)=>e`<button class="wd ${y.done?"on":""} ${y.key===d?"today":""}" style="--c:${s.color}"
          disabled=${y.key>d} onClick=${()=>Pt(t,y.key)}><span>${"MTWTFSS"[C]}</span><i>${y.done?g.check():""}</i></button>`)}</div>
        <div class="mini-h mt16">Last 12 weeks</div>
        <div class="heat" style="--c:${s.color}">
          ${m.map(y=>e`<div class="heat-col">${Array.from({length:7},(C,A)=>{let O=R(tt(y,A));return e`<i class="${k.has(O)?"on":""} ${O>d?"future":""}" title=${J(O)}></i>`})}</div>`)}
        </div>
      </div>`}else if(s.type==="numeric"&&s.auto==="money")b=e`<div class="card pad info">💷 This goal fills itself from your quit counters. Every hour you stay quit adds to it, counting from ${J(ge(s).start)}.</div>`;else if(s.type==="numeric"&&s.auto==="weight")b=e`<div class="card pad info">⚖️ Uses the latest weight from your Profile.</div>
      <button class="btn btn-tinted block" onClick=${qs}>Log weight</button>`;else if(s.type==="numeric"){let u=[...s.entries||[]].reverse();b=e`
      <div class="card entry-add">
        <input type="number" inputmode="decimal" step="any" placeholder=${s.mode==="level"?`New value${s.unit?" ("+s.unit+")":""}`:s.unit==="£"?"Amount you saved (£)":`Add amount${s.unit?" ("+s.unit+")":""}`}
          value=${o} onInput=${h=>i(h.target.value)} onKeyDown=${h=>h.key==="Enter"&&$()} />
        <button class="btn btn-primary sm" disabled=${o===""} onClick=${$}>${s.mode==="level"?"Log":"Add"}</button>
      </div>
      ${u.length>0&&e`<${E} header="History">
        ${u.slice(0,30).map(h=>e`<div class="row" key=${h.id}>
          <span class="row-main"><span class="row-title">${s.mode==="level"?"":"+"}${h.value}${s.unit?" "+s.unit:""}</span><span class="row-sub">${J(h.date)}</span></span>
          <button class="icon-btn muted" aria-label="Delete entry" onClick=${()=>L(p=>{let S=p.goals.find(w=>w.id===t);S.entries=S.entries.filter(w=>w.id!==h.id)})}>${g.trash()}</button>
        </div>`)}
      <//>`}`}else if(s.type==="quit"){let u=n.quits.find(h=>h.id===s.quitId)||n.quits[0];b=e`<div class="card pad info">${u.emoji} Linked to your ${u.label.toLowerCase()} counter. Every day you stay ${u.label} free ${s.period==="2027"?`from ${J(ra(s,u))} to the end of 2027 `:""}fills this ring, including the days before you added this goal.</div>`}else b=e`<button class="btn block big ${s.done?"btn-done":"btn-primary"}" style="--c:${s.color}"
      onClick=${()=>{D(15),L(u=>{let h=u.goals.find(p=>p.id===t);h.done=!h.done,h.doneDate=h.done?d:null}),s.done||M("Milestone complete 🎉")}}>
      ${s.done?e`${g.check()} Completed`:"Mark as complete"}</button>`;return e`
    <${T} left=${e`<button class="link" onClick=${()=>Ls(s)}>Edit</button>`}
      right=${e`<button class="link b" onClick=${a}>Done</button>`} />
    <div class="sheet-body">
      <div class="detail-hero">
        <${Ct} pct=${l.pct} size=${168} stroke=${18} color=${s.color}>
          <div class="dh-in"><span class="dh-e dh-gi" style=${`color:${s.color}`}><${At} g=${s} /></span><b>${Math.round(l.pct*100)}%</b></div>
        <//>
        <h2 class="dh-name">${s.name}</h2>
        <div class="dh-label">${l.label} <span class="muted">${l.sub}</span></div>
        ${Xe(s)&&e`<div class="dh-note">Counts from ${J(ge(s).start)}. Ticks before then still build your streak.</div>`}
        <div class="chips"><span class="chip" style="--c:${c.color}">${c.label}</span><span class="chip">${Se(s)}</span><span class="chip">${cs(s)}</span></div>
      </div>
      ${b}
      <button class="btn btn-plain danger block mt16" onClick=${r}>Delete goal</button>
    </div>`}function Ls(t){x(a=>e`<${fo} goal=${t} close=${a} />`,{tall:!0})}function fo({goal:t={},close:a}){let n=!!t.id,[s,o]=v(()=>({name:"",icon:"target",emoji:"🎯",color:"#3B9BFF",category:"habits",type:"habit",perWeek:7,remindAt:"",period:"2027",end:"2027-12-31",mode:"sum",auto:"",unit:"",target:"",startValue:"",quitId:N().quits[0]?.id||"",...t})),i=u=>o(h=>({...h,...u})),l=N(),c=s.auto==="weight"?"weight":s.mode==="level"?"level":s.unit==="£"?"money":"sum",d=u=>i(u==="money"?{auto:"",unit:"£",mode:"sum"}:u==="weight"?{auto:"weight",unit:"kg",mode:"level",startValue:s.startValue===""?+(It(l.profile)||0).toFixed(1):s.startValue}:{auto:"",mode:u,unit:s.auto||s.unit==="£"?"":s.unit}),r=s.type!=="numeric"||s.target!==""&&!Number.isNaN(parseFloat(s.target)),$=s.name.trim()&&r&&(s.period==="2027"||s.end),b=()=>{if(!$)return;D(15);let u={...s,name:s.name.trim(),target:s.target===""?"":parseFloat(s.target),startValue:s.startValue===""?"":parseFloat(s.startValue)};L(h=>{if(n){let p=h.goals.findIndex(S=>S.id===t.id);p>=0&&(h.goals[p]={...h.goals[p],...u})}else h.goals.push({ticks:[],entries:[],...u,id:et(),start:R(),createdAt:new Date().toISOString()})}),a(),M(n?"Goal updated":"Goal added")};return e`
    <${T} title=${n?"Edit goal":"New goal"}
      left=${e`<button class="link" onClick=${a}>Cancel</button>`}
      right=${e`<button class="link b" disabled=${!$} onClick=${b}>${n?"Save":"Add"}</button>`} />
    <div class="sheet-body">
      <div class="editor-hero">
        <div class="eh-icon" style="background:${s.color}"><${At} g=${s} /></div>
        <input class="eh-name" placeholder="Goal name" value=${s.name} onInput=${u=>i({name:u.target.value})} maxlength="60" />
      </div>

      <${E} header="Icon">
        <div class="icon-grid" style=${`--c:${s.color}`}>${en.map(u=>e`<button key=${u.k} class="gi-btn ${Rt(s)?.k===u.k?"on":""}" aria-label=${u.l} aria-pressed=${Rt(s)?.k===u.k} onClick=${()=>{D(),i({icon:u.k,emoji:u.e})}}>${u.s()}</button>`)}</div>
      <//>
      <${E} header="Colour">
        <div class="swatches">${Gs.map(u=>e`<button class="sw ${s.color===u?"on":""}" style="--c:${u}" aria-label=${u} onClick=${()=>{D(),i({color:u})}}></button>`)}</div>
      <//>
      <${E} header="Category">
        <div class="chip-row">${Nt.map(u=>e`<button class="chip big ${s.category===u.id?"on":""}" style="--c:${u.color}" onClick=${()=>{D(),i({category:u.id})}}>${u.label}</button>`)}</div>
      <//>

      <${E} header="Type" footer=${{habit:"Tick it off on the days you do it. Builds a streak.",numeric:"Work towards a number, like km run, money saved or a weight.",milestone:"A one-off achievement you mark as done.",quit:"Fills automatically every day you stay quit."}[s.type]}>
        <div class="pad"><${Q} options=${[{value:"habit",label:"Habit"},{value:"numeric",label:"Target"},{value:"milestone",label:"Milestone"},...N().quits.length?[{value:"quit",label:"Stay quit"}]:[]]}
          value=${s.type} onChange=${u=>i({type:u})} /></div>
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
          ${s.remindAt&&e`<input type="time" class="time-in" value=${s.remindAt} onChange=${u=>u.target.value&&i({remindAt:u.target.value})} />`}
          <${ot} on=${!!s.remindAt} label="Reminder" onChange=${u=>i({remindAt:u?"18:00":""})} />
        </div>`}
        ${s.type==="numeric"&&e`
          <div class="pad"><${Q} small options=${[{value:"sum",label:"Add up"},{value:"level",label:"Reach"},{value:"money",label:"£ Saved"},{value:"weight",label:"Weight"}]}
            value=${c} onChange=${d} /></div>
          ${!s.auto&&c!=="money"&&e`<${Y} label="Unit"><input placeholder="km, books, hours…" value=${s.unit} onInput=${u=>i({unit:u.target.value})} /><//>`}
          ${(c==="level"||c==="weight")&&e`<${Y} label="Starting at"><input type="number" inputmode="decimal" step="any" placeholder="0" value=${s.startValue} onInput=${u=>i({startValue:u.target.value})} /><//>`}
          <${Y} label="Target"><input type="number" inputmode="decimal" step="any" placeholder=${c==="money"?"1000":"100"} value=${s.target} onInput=${u=>i({target:u.target.value})} /><//>
`}
        ${s.type==="quit"&&e`<div class="pad"><${Q} options=${l.quits.map(u=>({value:u.id,label:`${u.emoji} ${u.label}`}))} value=${s.quitId} onChange=${u=>i({quitId:u})} /></div>`}
      <//>

      <${E} header="Deadline">
        <div class="pad"><${Q} options=${[{value:"2027",label:"Until end of 2027"},{value:"date",label:"Pick a date"}]} value=${s.period} onChange=${u=>i({period:u})} /></div>
        ${s.period==="date"&&e`<${Y} label="Finish by"><input type="date" value=${s.end} min=${R()} onInput=${u=>i({end:u.target.value})} /><//>`}
      <//>
      <button class="btn btn-primary block big" disabled=${!$} onClick=${b}>${n?g.check():g.plus()} ${n?"Save changes":"Add goal"}</button>
    </div>`}function Oe(){x(t=>e`<${yo} close=${t} />`,{tall:!0})}function yo({close:t}){let a=N(),n=Math.ceil((Lt-Date.now())/H),s=new Set(a.goals.map(c=>c.preset).filter(Boolean)),o=c=>{D(15),L(d=>d.goals.push({ticks:[],entries:[],...c.make(d),preset:c.key,id:et(),start:R(),createdAt:new Date().toISOString()})),M("Added to your goals")},i=c=>{let d=N().goals.find($=>$.preset===c.key);if(!d)return;let r=()=>{D(10),L($=>{$.goals=$.goals.filter(b=>b.preset!==c.key)}),M("Removed from your goals")};(d.ticks||[]).length||(d.entries||[]).length||d.done?it({title:"Remove goal",text:`Remove “${d.name}”? Its progress so far will be deleted.`,confirm:"Remove",onConfirm:r}):r()},l=c=>c.type==="habit"?`${c.perWeek>=7?"Daily":c.perWeek+"× a week"} habit`:c.type==="numeric"?c.unit==="£"?`Log what you save · target £${Number(c.target).toLocaleString("en-GB")}`:c.auto==="weight"?`Target ${c.target} kg · edit to suit you`:`Target · ${c.target} ${c.unit}`:c.type==="quit"?"Linked to your quit counter":"One-off milestone";return e`
    <${T} right=${e`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body">
      <div class="ny-hero">
        <div class="ny-year xl">2027</div>
        <div class="ny-t">A new standard.</div>
        <p class="muted">${n>0?`${n} days until 1 January. `:""}Tap <b>+</b> to add a goal as it is (tap the tick to remove it), or tap a goal to change it first.</p>
      </div>
      ${Nt.map(c=>{let d=[...Hs(a),...Ks].filter(r=>r.make(a).category===c.id);return d.length?e`<${E} key=${c.id} header=${c.label}>
          ${d.map(r=>{let $=r.make(a),b=s.has(r.key),u=a.goals.find(h=>h.preset===r.key);return e`<div class="row tap" key=${r.key} role="button" onClick=${()=>u?xn(u.id):Ls({...$,preset:r.key})}>
              <span class="row-ic tinted" style=${`--c:${$.color}`}><${At} g=${$} /></span>
              <span class="row-main"><span class="row-title">${$.name}</span><span class="row-sub">${l($)}</span></span>
              <button class="add-pill ${b?"on":""}" aria-pressed=${b} aria-label=${b?`Remove ${$.name}`:`Add ${$.name}`}
                onClick=${h=>{h.stopPropagation(),b?i(r):o(r)}}>${b?g.check():g.plus()}</button>
            </div>`})}
        <//>`:null})}
    </div>`}var Re=t=>{let a=t.trim();return a&&a[0].toUpperCase()+a.slice(1)},Bs=["✨","🍄","❄️","💊","💉","🌿","🍃","💨","🚬","🍺","🍷","🥃","🎰","🎲","📱","🎮","💻","☕","🥤","⚡","🍫","🍬","🍔","🛒","💳","🔞","🧠","🔥","🚫","🌱"],ko=["#3B9BFF","#5AC8FA","#30D158","#A2D96A","#FFD60A","#FF9F0A","#FF453A","#FF375F","#BF5AF2","#AC8E68"];function In({emoji:t,color:a,onEmoji:n,onColor:s}){let o=Bs.includes(t)?Bs:[t,...Bs];return e`<div class="ql">
    <div class="ql-grid" role="radiogroup" aria-label="Icon">
      ${o.map(i=>e`<button key=${i} role="radio" aria-checked=${i===t} class="ql-e ${i===t?"on":""}" style="--c:${a}" onClick=${()=>{D(6),n(i)}}>${i}</button>`)}
    </div>
    <div class="ql-cols" role="radiogroup" aria-label="Colour">
      ${ko.map(i=>e`<button key=${i} role="radio" aria-checked=${i===a} aria-label=${i} class="ql-c ${i===a?"on":""}" style="--c:${i}" onClick=${()=>{D(6),s(i)}}></button>`)}
    </div>
  </div>`}function ce(){x(t=>e`<${wo} close=${t} />`,{tall:!0})}function wo({close:t}){let a=N(),n=new Set(a.quits.map(A=>A.kind)),s=Ft.filter(A=>A.custom||!n.has(A.kind)),[o,i]=v(null),[l,c]=v(""),[d,r]=v(Jt(new Date)),[$,b]=v(""),[u,h]=v("month"),[p,S]=v("✨"),[w,m]=v("#5AC8FA"),k=o?Ws(o):null,y=o&&d&&(o!=="other"||l.trim()),C=()=>{D(15),L(A=>A.quits.push({id:o==="other"&&n.has("other")?`other-${et()}`:o,kind:o,label:o==="other"?Re(l).slice(0,24):k.label,emoji:o==="other"?p:k.emoji,color:o==="other"?w:k.color,start:d,monthly:Qe(parseFloat($)||0,u),costPer:u,best:0,resets:[]})),t(),M(`${o==="other"?Re(l):k.label} added`)};return e`
    <${T} title="Add something to quit" left=${e`<button class="link" onClick=${t}>Cancel</button>`} right=${e`<button class="link b" disabled=${!y} onClick=${C}>Add</button>`} />
    <div class="sheet-body">
      <div class="pick-grid">
        ${s.map(A=>e`<button class="pick ${o===A.kind?"on":""}" style="--c:${A.color}" onClick=${()=>{D(),i(A.kind)}}>
          <span class="pick-e">${A.emoji}</span><span class="pick-l">${A.label}</span><span class="pick-tick">${g.check()}</span></button>`)}
      </div>
      ${o&&e`
        <${E} header="Details" footer="Quitting soon? Pick a future date and Novum will count down to it.">
          ${o==="other"&&e`<${Y} label="What is it?"><input placeholder="e.g. Mushrooms, cocaine, social media" autocapitalize="sentences" maxlength="24" value=${l} onInput=${A=>c(A.target.value)} /><//>`}
          <${Y} label="Quit at"><input type="datetime-local" value=${d} onInput=${A=>r(A.target.value)} /><//>
          <${ds} value=${$} per=${u} onValue=${b} onPer=${h} />
        <//>
        ${o==="other"&&e`<${E} header="Icon and colour" footer="You can change these later in Edit details.">
          <${In} emoji=${p} color=${w} onEmoji=${S} onColor=${m} />
        <//>`}
        <button class="btn btn-primary block big" disabled=${!y} onClick=${C}>Add</button>`}
    </div>`}function de(t){x(a=>e`<${Co} id=${t} close=${a} />`,{tall:!0})}function So(t){x(a=>e`<${Ao} id=${t} close=${a} />`,{tall:!0})}function Co({id:t,close:a}){let[n,s]=v(N());G(()=>yt(s),[]);let o=_(3e4),i=n.quits.find(p=>p.id===t);if(!i)return e`<${T} title="Removed" right=${e`<button class="link b" onClick=${a}>Done</button>`} />`;let l=P(i,o),c=l/H,d=X(i).getTime()>o,r=Bt(c),$=Math.max(i.best||0,l),b=V(i,l),u=Math.floor(l%H/36e5),h=(p,S,w)=>e`<button class="qv-act" onClick=${w}><span style=${`--c:${i.color}`}>${p}</span><small>${S}</small></button>`;return e`
    <${T} title=${`${i.emoji} ${i.label}`} right=${e`<button class="link b" onClick=${a}>Done</button>`} />
    <div class="sheet-body">
      <div class="qv-hero" style=${`--c:${i.color}`}>
        <${Ct} pct=${d?0:r.pct} size=${188} stroke=${14} color=${i.color}>
          <div class="qv-in">
            ${d?e`<b>${pt(-c)}</b><span>until you start</span>`:e`<b>${Math.floor(c)}</b><span>${Math.floor(c)===1?"day":"days"} free</span><small>+ ${u} hr${u===1?"":"s"}</small>`}
          </div>
        <//>
        ${!d&&r.next&&e`<p class="qv-next">${pt(r.next.days-c)} to <b>${r.next.label}</b></p>`}
      </div>
      <div class="qv-stats">
        <div><b>${Math.floor($/H)}</b><span>best run</span></div>
        <div><b>${j(b,0)}</b><span>saved</span></div>
        <div><b>${(i.resets||[]).length}</b><span>restart${(i.resets||[]).length===1?"":"s"}</span></div>
      </div>
      ${(i.resets||[]).length>0&&i.monthly>0&&e`<p class="muted center tiny">Saved overall, slips included: <b>${j(na(i),0)}</b></p>`}
      <div class="qv-acts">
        ${!d&&h(g.share(),"Share",()=>De(Ae([i],c,b)))}
        ${dt(i)&&h(g.pulse(),"Timeline",()=>ue(t))}
        ${!d&&h(g.undo(),"I slipped",()=>{a(),setTimeout(()=>Ps(t),350)})}
      </div>
      <button class="card qv-edit tap" onClick=${()=>So(t)}>
        <span class="row-main"><span class="row-title">Edit details</span>
          <span class="row-sub">Quit ${J(X(i),{day:"numeric",month:"short"})} · ${sa(i)} · ${wt(i)} min a day</span></span>
        <span class="row-chev">${g.chevron()}</span>
      </button>
    </div>`}function Ao({id:t,close:a}){let s=N().quits.find(K=>K.id===t),[o,i]=v(s?.start||""),[l,c]=v(ea(s)),[d,r]=v(s?.costPer||"month"),[$,b]=v(String(s?wt(s):20)),[u,h]=v(s?.emoji||"✨"),[p,S]=v(s?.color||"#5AC8FA"),[w,m]=v(s?.label||"");if(!s)return e`<${T} title="Removed" right=${e`<button class="link b" onClick=${a}>Done</button>`} />`;let k=Jt(tt(new Date,60)),y=s.kind==="other",C=o&&!Number.isNaN(Vt(o).getTime())&&o<=k&&!(parseFloat(l)<0)&&(!y||w.trim()),A=()=>{C&&(D(12),L(K=>{let z=K.quits.find(q=>q.id===t);z.start=o,z.emoji=u,z.color=p,y&&(z.label=Re(w).slice(0,24)),z.monthly=Qe(parseFloat(l)||0,d),z.costPer=d;let f=parseFloat($);Number.isFinite(f)&&f>=0&&(z.minutes=Math.min(1440,f))}),a())},O=()=>it({title:`Remove ${s.label}`,danger:!0,text:`This removes the ${s.label.toLowerCase()} counter, its milestones and its money tracking. Check-ins and goals stay.`,confirm:"Remove",onConfirm:()=>{Xt(),L(K=>{K.quits=K.quits.filter(z=>z.id!==t)}),M(`${s.label} removed`)}});return e`
    <${T} title="Edit details" left=${e`<button class="link" onClick=${a}>Cancel</button>`} right=${e`<button class="link b" disabled=${!C} onClick=${A}>Save</button>`} />
    <div class="sheet-body">
      <div class="ql-hero"><span class="ql-big" style="--c:${p}">${u}</span><b>${y&&Re(w)||s.label}</b></div>
      ${y&&e`<${E} header="Name"><${Y} label="What is it?"><input autocapitalize="sentences" maxlength="24" value=${w} onInput=${K=>m(K.target.value)} /><//><//>`}
      <${E} header="Icon and colour">
        <${In} emoji=${u} color=${p} onEmoji=${h} onColor=${S} />
      <//>
      <${E} header="Quit date and time" footer="Quitting soon? You can pick a date up to 60 days ahead.">
        <${Y} label="Quit at"><input type="datetime-local" value=${o} max=${k} onInput=${K=>i(K.target.value)} /><//>
      <//>
      <${E} header="What it cost you" footer="Whichever is easier to work out. If it varied, use a middle figure.">
        <${ds} value=${l} per=${d} onValue=${c} onPer=${r} />
      <//>
      <${E} header="Time it took" footer=${`Minutes a day, roughly: buying, using, recovering.${Ke[s.kind]?` Usually ${Ke[s.kind]} minutes for ${s.kind==="weed"?"cannabis":"nicotine"}.`:""} Used for “time reclaimed” on Home.`}>
        <${Y} label="Per day (min)"><input type="number" inputmode="numeric" min="0" max="1440" value=${$} onInput=${K=>b(K.target.value)} /><//>
      <//>
      <button class="btn btn-plain danger block mt16" onClick=${O}>Remove ${s.label} from Novum</button>
    </div>`}function ue(t){x(a=>e`<${Do} initial=${t} close=${a} />`,{tall:!0})}function Do({initial:t,close:a}){let s=N().quits.filter($=>dt($)),[o,i]=v(t),l=s.find($=>$.id===o)||s[0];if(!l)return e`<${T} title="Recovery timeline" right=${e`<button class="link b" onClick=${a}>Done</button>`} />`;let c=P(l)/36e5,d=dt(l)||[],r=$=>$===0?"Before you start":$<1?`${Math.round($*60)} minutes`:$<48?`${$} hours`:$<336?`${Math.round($/24)} days`:$<1440?`${Math.round($/168)} weeks`:$<8760?`${Math.round($/730)} months`:"1 year";return e`
    <${T} title="Recovery timeline" right=${e`<button class="link b" onClick=${a}>Done</button>`} />
    <div class="sheet-body">
      ${s.length>1&&e`<div class="pad-b"><${Q} small=${s.length>3} options=${s.map($=>({value:$.id,label:`${$.emoji} ${$.label}`}))} value=${l.id} onChange=${i} /></div>`}
      <ol class="timeline" style="--c:${l.color}">
        ${d.map($=>{let b=c>=$.h;return e`<li class=${b?"done":""}>
            <span class="tl-dot">${b?g.check():""}</span>
            <div class="tl-when">${r($.h)} · ${$.area}${b?"":e` <em>in ${pt(($.h-c)/24)}</em>`}</div>
            <div class="tl-title">${$.title}</div>
            <div class="tl-text">${$.text}</div>
          </li>`})}
      </ol>
      <p class="disclaimer">${js}</p>
    </div>`}function Ps(t){x(a=>e`<${Eo} id=${t} close=${a} />`,{tall:!0})}function Eo({id:t,close:a}){let n=N(),s=n.quits.filter(f=>X(f)<=new Date),[o,i]=v(t&&s.some(f=>f.id===t)?t:s[0]?.id),[l,c]=v("now"),[d,r]=v(Jt(new Date)),[$,b]=v([]),[u,h]=v(""),[p,S]=v(null),w=n.quits.find(f=>f.id===o);if(!w)return e`<${T} title="Slipped up" right=${e`<button class="link b" onClick=${a}>Done</button>`} />
    <div class="sheet-body"><p class="muted center sheet-intro">There’s no running counter to reset yet.</p></div>`;if(p)return e`
    <${T} right=${e`<button class="link b" onClick=${a}>Done</button>`} />
    <div class="sheet-body slip-done">
      <div class="wiz-emoji">🌱</div>
      <h2 class="auth-title center">Fresh start</h2>
      <p class="wiz-sub center">Your ${w.label.toLowerCase()} counter starts again now. That’s all a slip is: a restart, not a reset of you.</p>
      <div class="stats3">
        <div><b>${Math.floor(p.best/H)}</b><span>best run (days)</span></div>
        <div><b>${j(p.life,0)}</b><span>saved overall</span></div>
        <div><b>1 day</b><span>next milestone</span></div>
      </div>
      <button class="btn btn-primary block big" onClick=${()=>{a(),setTimeout(re,300)}}>Breathe for a minute</button>
      <button class="btn btn-plain block big" onClick=${a}>I’m okay</button>
    </div>`;let m=l==="now"?new Date:Vt(d),k=l==="now"||!Number.isNaN(m.getTime())&&m<=new Date&&m>=X(w),y=Math.max(0,(k?m:new Date)-X(w)),C=Math.max(w.best||0,y),A=aa(w)-P(w),O=V(w,A+y),K=f=>{D(6),b($.includes(f)?$.filter(q=>q!==f):[...$,f])},z=()=>{k&&(be(w.id,{at:m,triggers:$,note:u.trim()}),D(15),S({best:C,life:O}))};return e`
    <${T} title="Slipped up" left=${e`<button class="link" onClick=${a}>Cancel</button>`} />
    <div class="sheet-body">
      <div class="slip-hero">
        <div class="wiz-emoji">🤍</div>
        <h2 class="auth-title center">A slip isn’t starting over</h2>
        <p class="wiz-sub center">Most people who quit for good had a few goes first. What matters is the next hour, not the last one.</p>
      </div>
      ${s.length>1&&e`<${E} header="Which one">
        <div class="pad"><${Q} options=${s.map(f=>({value:f.id,label:`${f.emoji} ${f.label}`}))} value=${o} onChange=${i} /></div>
      <//>`}
      <${E} header="When" footer=${k?"":e`<span class="err">Pick a time after your quit date and not in the future.</span>`}>
        <div class="pad"><${Q} options=${[{value:"now",label:"Just now"},{value:"earlier",label:"Earlier"}]} value=${l} onChange=${c} /></div>
        ${l==="earlier"&&e`<${Y} label="At"><input type="datetime-local" value=${d} max=${Jt(new Date)} onInput=${f=>r(f.target.value)} /><//>`}
      <//>
      <${E} header="What set it off?" footer="Optional. Spotting patterns is how next time goes differently. They show up in Progress.">
        <div class="chip-row">${ut.map(f=>e`<button class="chip big ${$.includes(f)?"on":""}" aria-pressed=${$.includes(f)} onClick=${()=>K(f)}>${f}</button>`)}</div>
      <//>
      <${E} header="Anything else?">
        <div class="note-wrap"><textarea class="note" rows="2" maxlength="280" placeholder="What happened, how you felt, what might help next time…" value=${u} onInput=${f=>h(f.target.value)}></textarea></div>
      <//>
      <div class="card pad slip-keep">
        <div><span>🏅</span><span>Your best run of <b>${Math.floor(C/H)} day${Math.floor(C/H)===1?"":"s"}</b> stays on record.</span></div>
        ${w.monthly>0&&e`<div><span>💷</span><span>You’ve still saved <b>${j(O,0)}</b> overall. That doesn’t go anywhere.</span></div>`}
      </div>
      <button class="btn btn-primary block big" disabled=${!k} onClick=${z}>Restart my counter</button>
    </div>`}var Dt=864e5;function qn({s:t}){let[a,n]=v(0),s=Qs(t.quits);if(!s.length)return null;let o=new Date,i=Math.floor(Date.UTC(o.getFullYear(),o.getMonth(),o.getDate())/Dt),l=s[(i*7+a)%s.length];return e`<section class="group">
    <div class="card tip-card">
      <div class="tip-top"><span class="tip-k">${a?"Another tip":"Tip of the day"}</span>
        <button class="link sm tip-next" onClick=${()=>{D(),n(a+1)}} aria-label="Show another tip">Another ↻</button></div>
      <div class="tip-body" key=${l.t}><span class="tip-e" aria-hidden="true">${l.e}</span><p class="tip-t">${l.t}</p></div>
    </div>
  </section>`}var To=[{value:182,label:"6 months"},{value:365,label:"1 year"}];function Mo(t,a,n=Date.now()){let s=n+a*Dt,o=t.quits.reduce(($,b)=>$+V(b,P(b,n)),0),i=t.quits.reduce(($,b)=>$+V(b,P(b,s)),0),l=[],c=[];for(let $ of t.quits){let b=P($,n),u=P($,s);for(let p of dt($)||[])p.h*36e5>b&&p.h*36e5<=u&&l.push({q:$,x:p});let h=$e.filter(p=>p.days*Dt>b&&p.days*Dt<=u).pop();h&&c.push({q:$,m:h,days:Math.floor(u/Dt)})}let d=[...t.wishlist].sort(($,b)=>$.price-b.price).filter($=>$.price>o&&$.price<=i),r=Math.max(0,...t.quits.map($=>Math.floor(P($,s)/Dt)));return{at:s,savedNow:o,savedThen:i,gain:i-o,unlocks:l,milestones:c,wishes:d,days:r}}function Ln({s:t}){let a=_(6e4),[n,s]=v(182);if(!t.quits.length)return null;let o=Mo(t,n,a),i=new Date(o.at).toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric"}),l=o.unlocks.slice(-4);return e`<section class="group">
    <div class="group-h-row"><h2 class="group-h">Future you</h2>
      <${Q} small options=${To} value=${n} onChange=${s} /></div>
    <div class="card fy-card">
      <p class="fy-when">On <b>${i}</b>, if you keep going:</p>
      <div class="fy-stats">
        ${o.savedThen>0&&e`<div class="fy-stat fy-saved"><span class="fy-k">💷 Saved</span><b>${j(o.savedThen,0)}</b><small>+${j(o.gain,0)} from today</small></div>`}
        <div class="fy-stat fy-free"><span class="fy-k">🗓️ Free for</span><b>${o.days} days</b><small>${o.milestones.length?`${o.milestones[o.milestones.length-1].m.label} badge earned`:"and counting"}</small></div>
      </div>
      ${l.length>0&&e`<div class="fy-list">
        <div class="fy-lh">What your body will have done</div>
        ${l.map(({q:c,x:d})=>e`<div class="fy-row" key=${c.id+d.h}>
          <span class="fy-ic tint-ic" style="--c:${c.color}">${c.emoji}</span>
          <span class="fy-main"><b>${d.title}</b><span>${d.text}</span></span>
        </div>`)}
        ${o.unlocks.length>l.length&&e`<div class="fy-more">and ${o.unlocks.length-l.length} more changes before that</div>`}
      </div>`}
      ${o.wishes.length>0&&e`<div class="fy-wish">🎁 Enough for ${o.wishes[o.wishes.length-1].emoji} <b>${o.wishes[o.wishes.length-1].name}</b>${o.wishes.length>1?` and ${o.wishes.length-1} more on your list`:""}</div>`}
    </div>
    <p class="group-f">Based on what you used to spend. Health changes are typical timings, not medical advice.</p>
  </section>`}function Bn(t,a=Date.now()){let n=t.quits.reduce((o,i)=>o+P(i,a)/Dt*wt(i),0),s=t.quits.filter(o=>X(o).getTime()<=a).reduce((o,i)=>o+wt(i),0);return{hours:n/60,perDay:s}}var Pn=t=>t>=60?`${Math.floor(t/60)}h${t%60?` ${Math.round(t%60)}m`:""}`:`${Math.round(t)} min`;function On(){D(),x(t=>e`<${Fo} close=${t} />`)}function Fo({close:t}){let a=N(),[n,s]=v(Object.fromEntries(a.quits.map(i=>[i.id,String(wt(i))]))),o=()=>{D(12),L(i=>{i.quits.forEach(l=>{let c=parseFloat(n[l.id]);Number.isFinite(c)&&c>=0&&(l.minutes=Math.min(1440,c))})}),t()};return e`
    <${T} title="Time it took" left=${e`<button class="link" onClick=${t}>Cancel</button>`} right=${e`<button class="link b" onClick=${o}>Save</button>`} />
    <div class="sheet-body">
      <p class="muted center sheet-intro">Roughly how many minutes a day did each one take? Buying, using, being away, recovering. A middle guess is fine.</p>
      <div class="card list">${a.quits.map(i=>e`<label class="field" key=${i.id}><span class="field-l">${i.emoji} ${i.label}</span>
        <span class="field-c"><input type="number" inputmode="numeric" min="0" max="1440" value=${n[i.id]} onInput=${l=>s({...n,[i.id]:l.target.value})} /> min</span></label>`)}</div>
      <p class="muted center tiny mt12">As a guide: nicotine usually takes 10–30 minutes a day, cannabis 10–45.</p>
    </div>`}var No=bt(()=>import("./c-B5ZJXMIJ.js"),"startWorkout"),xo=bt(()=>import("./c-B5ZJXMIJ.js"),"openLogger");function Os(t){let a=Date.now(),n=Math.min(...t.map(s=>P(s,a)/H));De(Ae(t,n,t.reduce((s,o)=>s+V(o,P(o,a)),0)))}function Io(t){let a=Date.now(),n=o=>Math.floor(P(o,a)/H),s=Math.floor(Math.min(...t.map(o=>P(o,a)))/H);x(o=>e`<${T} title="Share a streak" right=${e`<button class="link b" onClick=${o}>Cancel</button>`} />
    <div class="sheet-body">
      <p class="muted center sheet-intro">Which streak would you like to share?</p>
      <div class="card list">
        ${t.map(i=>e`<button class="row tap" key=${i.id} onClick=${()=>{o(),setTimeout(()=>Os([i]),350)}}>
          <span class="row-ic tinted" style=${`--c:${i.color}`}>${i.emoji}</span>
          <span class="row-main"><span class="row-title">${i.label}</span><span class="row-sub">${n(i)} day${n(i)===1?"":"s"} free</span></span>
          <span class="row-chev">${g.chevron()}</span></button>`)}
        <button class="row tap" onClick=${()=>{o(),setTimeout(()=>Os(t),350)}}>
          <span class="row-ic tinted" style="--c:#3B9BFF">${g.sparkle()}</span>
          <span class="row-main"><span class="row-title">All of them</span><span class="row-sub">${s} day${s===1?"":"s"} free of every one</span></span>
          <span class="row-chev">${g.chevron()}</span></button>
      </div>
    </div>`)}function Rn({s:t,go:a}){let n=t.fitness||{},s=n.active,o=b=>Math.max(0,...(n.workouts||[]).filter(u=>u.rid===b.id).map(u=>u.start)),i=[...n.routines||[]].sort((b,u)=>o(b)-o(u))[0],l=(n.workouts||[]).some(b=>R(new Date(b.start))===R()),[c,d,r,$]=s?[s.name,"Workout in progress","Resume",xo]:l?["Trained today",i?`Next up: ${i.name}`:"Nice work","Open",()=>a("fitness")]:i?[i.name,`Up next · ${i.ex.length} exercise${i.ex.length===1?"":"s"}`,"Start",()=>No(i)]:["Start training","Pick a starter plan or log a workout","Go",()=>a("fitness")];return e`<button class="card fx-home tap ${s?"live":""}" onClick=${$}>
    <span class="row-ic tinted fx-home-ic" style="--c:#30D158">${l&&!s?g.check():g.dumbbell()}</span>
    <span class="row-main"><span class="row-title">${c}</span><span class="row-sub">${d}</span></span>
    <span class="btn btn-tinted sm">${r}</span>
  </button>`}function Gl({s:t,go:a}){let n=_(6e4),s=R(),o=t.checkins[s],i=t.quits.reduce((C,A)=>C+(A.monthly||0),0),l=new Date(n).getHours(),c=l<5?"Up late":l<12?"Good morning":l<18?"Good afternoon":"Good evening",d=t.goals.filter(C=>C.type==="habit"),r=t.quits.length>0,$=r&&t.quits.every(C=>C.start===t.quits[0].start),[b,u]=v(null),h=t.quits.find(C=>C.id===b)||t.quits[0],p=h?P(h,n)/H:0,S=Math.ceil((Lt-n)/H),w=t.quits.filter(C=>dt(C)),m=t.quits.filter(C=>P(C,n)>0),k=()=>{D(),m.length===1?Os(m):Io(m)},y=()=>Promise.all([Promise.resolve(lt()).catch(()=>{}),Ot(),$t()]);return e`<${Zt} title="Novum" eyebrow=${new Date(n).toLocaleDateString("en-GB",{weekday:"long",day:"numeric",month:"long"})}
      sub=${pe} titleRight=${e`<${kn} />`} onRefresh=${y}>
    <p class="greet"><button class="greet-av" aria-label="Your profile" onClick=${()=>a("profile")}><${vt} a=${t.social?.avatar} name=${we()} size=${36} /></button><span>${c}${we()?`, ${we()}`:""}.</span></p>
    <${_a} />

    ${!r&&e`<section class="group first"><h2 class="group-h">Training</h2><${Rn} s=${t} go=${a} /></section>`}

    <section class="group ${r?"first":""}">
      ${m.length?e`<div class="group-h-row"><h2 class="group-h">Your streaks</h2>
        <button class="link sm b share-link" onClick=${k}>${g.share()} Share</button></div>`:e`<h2 class="group-h">${r?"Your streaks":"Get started"}</h2>`}
      ${r?e`<div class="stack">
        ${t.quits.map(C=>e`<${Po} key=${C.id} q=${C} />`)}
        ${t.quits.length<Ft.length&&e`<${Bo} />`}
      </div>`:e`<button class="card add-first tap" onClick=${ce}>
        <span class="row-ic" style="background:#3B9BFF">${g.plus()}</span>
        <span class="row-main"><span class="row-title">Track something you’re quitting</span><span class="row-sub">Vaping, smoking, alcohol, gambling and more</span></span>
        <span class="row-chev">${g.chevron()}</span>
      </button>`}
    </section>

    ${r&&e`<section class="group">
      <h2 class="group-h">When it gets hard</h2>
      <div class="card support">
        <button class="sup-sos" onClick=${re}>
          <span class="sos-ic">🫁</span>
          <span class="row-main"><span class="sos-t">Craving? Tap here</span><span class="sos-s">Five minutes of guided breathing. It will pass.</span></span>
          <span class="row-chev">${g.chevron()}</span>
        </button>
        <button class="sup-slip" onClick=${()=>Ps()}>
          <span class="sup-slip-e">🌱</span><span class="row-main">Slipped up? <b>Reset without the guilt</b></span><span class="row-chev">${g.chevron()}</span>
        </button>
        <button class="sup-slip" onClick=${le}>
          <span class="sup-slip-e">🧭</span><span class="row-main">Tough day coming? <b>Plan ahead</b></span><span class="row-chev">${g.chevron()}</span>
        </button>
        ${t.reasons.length>0?e`<button class="sup-why" onClick=${Ht}>
              <span class="why-k">Remember why</span>
              <span class="why-t">“${t.reasons[Math.floor(n/864e5)%t.reasons.length].text}”</span>
            </button>`:e`<button class="sup-why add" onClick=${Ht}>
              <span class="why-k">Remember why</span>
              <span class="why-add">+ Add your reasons for quitting</span>
            </button>`}
      </div>
    </section>`}

    <${xa} s=${t} />

    ${r&&e`<${Fn} s=${t} />`}

    ${r&&e`<${qn} s=${t} />`}

    <${Za} />

    ${r&&e`<${qo} s=${t} monthly=${i} now=${n} />`}

    ${r&&e`<${Ln} s=${t} />`}

    ${r&&e`<section class="group">
      <div class="group-h-row">
        <h2 class="group-h">Milestones</h2>
        ${!$&&e`<${Q} small options=${t.quits.map(C=>({value:C.id,label:C.label}))} value=${h.id} onChange=${u} />`}
      </div>
      <div class="badges">
        ${$e.map(C=>{let A=p>=C.days;return e`<div class="badge ${A?"got":""}">
            <div class="badge-medal">${A?g.check():C.short}</div>
            <div class="badge-l">${C.label}</div>
            <div class="badge-s">${A?"Earned":`in ${pt(C.days-p)}`}</div>
          </div>`})}
      </div>
      ${$&&t.quits.length>1&&e`<p class="group-f">Counting for all of them, since you stopped at the same time.</p>`}
    </section>`}

    <section class="group">
      <h2 class="group-h">Today</h2>
      <button class="card checkin-card tap" onClick=${()=>a("checkin")}>
        ${o&&o.mood?e`
          <span class="cc-emoji">${Qt[o.mood-1].e}</span>
          <span class="cc-main"><b>Checked in · feeling ${Qt[o.mood-1].l.toLowerCase()}</b>
            <span>${t.quits.map(C=>`${C.label} craving ${o[C.id]??"–"}/10`).join(" · ")}</span></span>`:e`
          <span class="cc-emoji pulse">✍️</span>
          <span class="cc-main"><b>How are you today?</b><span>Log mood, cravings and sleep. It takes 20 seconds.</span></span>`}
        <span class="row-chev">${g.chevron()}</span>
      </button>
      ${r&&e`<div class="mt8"><${Rn} s=${t} go=${a} /></div>`}
      ${d.length>0&&e`<div class="card list mt8">
        ${d.map(C=>e`<${Oo} key=${C.id} g=${C} />`)}
      </div>`}
    </section>

    ${w.length>0&&e`<section class="group">
      <h2 class="group-h">Right now in your body</h2>
      <div class="card list">
        ${w.map(C=>{let A=P(C,n)/36e5,O=Ma(C,A);return e`<button class="row tap body-row" onClick=${()=>ue(C.id)}>
            <span class="row-ic tint-ic" style="--c:${C.color}" title=${O.current?O.current.area:"Getting started"}>${O.current?Ta(O.current.area):"🌱"}</span>
            <span class="row-main">
              <span class="row-title">${O.current?O.current.title:"Just getting started"}</span>
              <span class="row-sub">${O.current?O.current.text:"Your first changes start within hours."}</span>
              ${O.next&&e`<span class="row-next">Next: ${O.next.title.toLowerCase()} in ${pt(O.next.h/24-A/24)}</span>`}
            </span>
            <span class="row-chev">${g.chevron()}</span>
          </button>`})}
      </div>
      <p class="group-f">General information, not medical advice.</p>
    </section>`}

    ${S>0?e`
      <button class="card ny-card tap" onClick=${Oe}>
        <div class="ny-year">2027</div>
        <div class="ny-t">${S} day${S===1?"":"s"} to go. Plan your year.</div>
        <div class="ny-s">Pick goals for health, fitness, money and study. Start with ideas made for you.</div>
        <span class="btn btn-primary sm">See ideas</span>
      </button>`:e`<button class="card ny-card tap" onClick=${xe}>
        <div class="ny-year">2027</div><div class="ny-t">See your year at a glance</div><span class="btn btn-primary sm">Open</span>
      </button>`}
  <//>`}function qo({s:t,monthly:a,now:n}){let s=Bn(t,n);if(!(a>0)&&!s.perDay)return null;let o=s.hours>=10?Math.round(s.hours):s.hours.toFixed(1),i=t.quits.filter(c=>c.monthly>0),l=i.length>0&&i.every(c=>c.costPer==="week");return e`<section class="group">
    <h2 class="group-h">What you’ve won back</h2>
    <div class="card money-card wb-card">
      <div class="wb-cols">
        ${a>0&&e`<button class="wb-col tap" onClick=${We}>
          <span class="kicker">${g.pound()} Money</span>
          <${Lo} quits=${t.quits} />
          <span class="mc-sub">${l?`${j(a/ta,0)} a week`:`${j(a,0)} a month`} · ${j(a*12,0)} a year</span>
        </button>`}
        ${s.perDay>0&&e`<button class="wb-col tap" onClick=${On}>
          <span class="kicker">${g.clock()} Time</span>
          <div class="mc-big">${o}<small> hrs</small></div>
          <span class="mc-sub">About ${Pn(s.perDay)} a day</span>
        </button>`}
      </div>
      ${a>0&&e`<button class="wb-wish tap" onClick=${We}><${Ro} s=${t} /></button>`}
    </div>
  </section>`}function Lo({quits:t}){let a=_(1e3);return e`<div class="mc-big">${j(t.reduce((n,s)=>n+V(s,P(s,a)),0))}</div>`}function Bo(){return e`<button class="card quit-card qc-add tap" onClick=${ce} aria-label="Add something else to quit">
    <div class="qc-head"><span class="qc-add-ic">${g.plus()}</span><span class="qc-label">Quitting something else?</span></div>
    <div class="qc-body">
      <div class="qc-time" aria-hidden="true">
        <span><b>0</b><small>days</small></span><span><b>00</b><small>hrs</small></span><span><b>00</b><small>min</small></span>
      </div>
      <span class="qc-add-ring" aria-hidden="true">${g.plus()}</span>
    </div>
    <div class="qc-foot">Smoking, alcohol, gambling, energy drinks and more. Each gets its own counter.</div>
  </button>`}function Po({q:t}){let a=_(1e3),n=X(t).getTime();if(n>a){let{d:$,h:b,m:u}=Ue(n-a);return e`<button class="card quit-card tap" onClick=${()=>de(t.id)} style="--qc:${t.color}">
      <div class="qc-head"><span class="qc-emoji">${t.emoji}</span><span class="qc-label">${t.label}: quit day coming up</span></div>
      <div class="qc-body"><div class="qc-time">
        <span><b>${$}</b><small>${$===1?"day":"days"}</small></span><span><b>${st(b)}</b><small>hrs</small></span><span><b>${st(u)}</b><small>min</small></span>
      </div></div>
      <div class="qc-foot">Your counter starts ${X(t).toLocaleString("en-GB",{weekday:"short",day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"})}. You’ve got this.</div>
    </button>`}let s=P(t,a),{d:o,h:i,m:l,s:c}=Ue(s),d=s/H,r=Bt(d);return e`<button class="card quit-card tap" onClick=${()=>de(t.id)} style="--qc:${t.color}">
    <div class="qc-head"><span class="qc-emoji">${t.emoji}</span><span class="qc-label">${t.label} free</span>
      ${t.monthly>0&&e`<span class="qc-saved">${j(V(t,s))} saved</span>`}</div>
    <div class="qc-body">
      <div class="qc-time">
        <span><b>${o}</b><small>${o===1?"day":"days"}</small></span>
        <span><b>${st(i)}</b><small>hrs</small></span>
        <span><b>${st(l)}</b><small>min</small></span>
        <span class="qc-sec"><b>${st(c)}</b><small>sec</small></span>
      </div>
      <${Ct} pct=${r.pct} size=${70} stroke=${8} color=${t.color}>
        ${r.next?e`<span class="ring-txt" aria-label=${`Next milestone ${ls[r.next.days]}, ${rs(r.next.days-d)} to go`}><small>next</small><b>${ls[r.next.days]}</b><small>in ${rs(r.next.days-d)}</small></span>`:e`<span class="ring-txt">🏆</span>`}
      <//>
    </div>
    <div class="qc-foot">${r.next?`Next milestone: ${r.next.label}, in ${pt(r.next.days-d)}`:"Every milestone earned. Legend."}</div>
  </button>`}function Oo({g:t}){let a=(t.ticks||[]).includes(R()),n=qt(t);return e`<div class="row">
    <span class="row-ic tinted" style=${`--c:${t.color}`}><${At} g=${t} /></span>
    <span class="row-main"><span class="row-title">${t.name}</span>
      <span class="row-sub">${n.value>0?`🔥 ${n.value} ${n.unit} streak`:Se(t)}</span></span>
    <button class="tick ${a?"on":""}" style="--c:${t.color}" aria-pressed=${a} aria-label=${`Mark ${t.name} done today`}
      onClick=${s=>{s.stopPropagation(),Pt(t.id)}}>${g.check()}</button>
  </div>`}var je=(t,a=Date.now())=>t.quits.reduce((n,s)=>n+V(s,P(s,a)),0);function Ro({s:t}){let a=_(6e4),n=je(t,a),s=[...t.wishlist].sort((l,c)=>l.price-c.price);if(!s.length)return e`<div class="wish-line add">🎁 What could it buy? <b>Add something to save for</b></div>`;let o=s.filter(l=>l.price<=n),i=s.find(l=>l.price>n);return e`<div class="wish-line">
    ${o.length>0&&e`<div class="wl-got">✓ That’s ${o[o.length-1].emoji} ${o[o.length-1].name}${o.length>1?` and ${o.length-1} more`:""}</div>`}
    ${i&&e`<div class="wl-next"><span>Next: ${i.emoji} ${i.name}</span><b>${Math.floor(n/i.price*100)}%</b></div>
      <div class="wl-bar"><i style="width:${Math.min(100,n/i.price*100)}%"></i></div>`}
  </div>`}function We(){x(t=>e`<${Wo} close=${t} />`,{tall:!0})}function Wo({close:t}){let a=N(),n=_(1e3),s=je(a,n),[o,i]=v("🎁"),[l,c]=v(""),[d,r]=v(""),$=[...a.wishlist].sort((p,S)=>p.price-S.price),b=new Set(a.wishlist.map(p=>p.name.toLowerCase())),u=p=>{D(10),L(S=>{S.wishlist.push({id:et(),emoji:p.emoji||"🎁",name:p.name.trim().slice(0,40),price:+p.price})})},h=l.trim()&&parseFloat(d)>0;return e`
    <${T} title="What it could buy" right=${e`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body">
      <div class="wish-hero"><div class="kicker">Saved by quitting</div><div class="mc-big">${j(s)}</div>
        <p class="muted">Money you’d have spent. Put some aside and treat yourself when you hit one.</p></div>
      ${$.length>0&&e`<${E} header="Saving for">
        ${$.map(p=>{let S=Math.min(1,s/p.price);return e`<div class="row wish-row" key=${p.id}>
            <span class="row-ic" style="background:var(--fill-2)">${p.emoji}</span>
            <span class="row-main"><span class="row-title">${p.name}</span>
              <span class="row-sub">${S>=1?"✓ You could buy this now":`${j(p.price-s,0)} to go · ${Math.floor(S*100)}%`}</span>
              <span class="wl-bar"><i style="width:${S*100}%;${S>=1?"background:var(--green)":""}"></i></span></span>
            <span class="row-detail">${j(p.price,0)}</span>
            <button class="icon-btn muted" aria-label=${`Remove ${p.name}`} onClick=${()=>L(w=>{w.wishlist=w.wishlist.filter(m=>m.id!==p.id)})}>${g.trash()}</button>
          </div>`})}
      <//>`}
      <${E} header="Add your own">
        <div class="wish-add">
          <input class="wish-emoji" aria-label="Emoji" maxlength="4" value=${o} onInput=${p=>i(p.target.value)} />
          <input placeholder="e.g. Festival ticket" maxlength="40" value=${l} onInput=${p=>c(p.target.value)} />
          <span class="wish-price">£<input type="number" inputmode="decimal" placeholder="0" value=${d} onInput=${p=>r(p.target.value)} /></span>
          <button class="btn btn-primary sm" disabled=${!h} onClick=${()=>{u({emoji:o,name:l,price:parseFloat(d)}),c(""),r(""),i("🎁")}}>Add</button>
        </div>
      <//>
      ${He.some(p=>!b.has(p.name.toLowerCase()))&&e`<${E} header="Ideas" footer="Rough prices. Add one, then delete and re-add it with your own price if it’s different.">
        ${He.filter(p=>!b.has(p.name.toLowerCase())).map(p=>e`<button class="row tap" key=${p.name} onClick=${()=>u(p)}>
          <span class="row-ic" style="background:var(--fill-2)">${p.emoji}</span>
          <span class="row-main"><span class="row-title">${p.name}</span></span>
          <span class="row-detail">${j(p.price,0)}</span>
          <span class="add-pill">${g.plus()}</span>
        </button>`)}
      <//>`}
    </div>`}var jo=bt(()=>import("./c-BQQFSLZP.js"),"openAdmin"),Yo=bt(()=>import("./c-KJENOMBE.js"),"openPrivacy"),Go=bt(()=>import("./c-XNSIWJ7L.js"),"openCredits"),I={tools:"#3B9BFF",health:"#30D158",social:"#FF9F0A",settings:"#A2A8B8",danger:"#FF453A"};function Ho(){let[t,a]=v(on());G(()=>ln(a),[]),_(3e4);let s={syncing:"Saving…",synced:`Saved to your account ${(i=>{let l=Math.round((Date.now()-i)/6e4);return l<1?"just now":l<60?`${l} min ago`:`${Math.round(l/60)} hr ago`})(t.at)}`,offline:"Offline. Changes save when you’re back online",error:t.error||"Couldn’t save. Tap to retry",idle:"Waiting to save"}[t.state],o={syncing:g.refresh,synced:g.cloud,offline:g.wifiOff,error:g.alert,idle:g.cloud}[t.state]();return e`<${B} icon=${o} tint=${t.state==="error"?I.danger:I.settings} title="Account sync" sub=${s} onClick=${()=>{D(),lt()}} />`}function Wn(){let[t,a]=v(N());return G(()=>yt(n=>a(n)),[]),t}var Ko=(t,a)=>`${t} ${a}${t===1?"":"s"}`;function zo({s:t}){let a=_(6e4),n=t.quits.filter(l=>X(l).getTime()<=a),s=n.length?Math.max(...n.map(l=>Math.floor(P(l,a)/864e5))):0,o=je(t,a),i=oa(t);return e`<div class="pstats">
    <div><b>${s}</b><span>${s===1?"day free":"days free"}</span></div>
    <div><b>${j(o,0)}</b><span>saved</span></div>
    <div><b>${i}</b><span>check-in streak</span></div>
  </div>`}function _o({s:t}){let a=Array.from({length:14},(s,o)=>t.checkins[R(tt(new Date,o-13))]?.mood??null),n=a.filter(s=>s!=null);return e`<button class="card find-card prog-card tap" onClick=${xe}>
    <span class="row-ic tinted find-ic" style=${`--c:${I.health}`}>${g.progress()}</span>
    <span class="row-main"><span class="row-title">Progress</span><span class="row-sub">Rewind, your week, charts and craving patterns</span></span>
    ${n.length>=3&&e`<span class="prog-spark" aria-hidden="true">${a.map(s=>e`<i class=${s==null?"off":""} style=${`height:${s==null?12:20+s*16}%`}></i>`)}</span>`}
    <span class="row-chev">${g.chevron()}</span>
  </button>`}function $r({s:t}){let[a,n]=v(0),s=async()=>{await Promise.all([Promise.resolve(lt()).catch(()=>{}),$a().catch(()=>{}),Ot(),$t()]),n(w=>w+1)},o=t.profile,i=nt()?.user||{},l=It(o),c=ve(l,o.heightCm),d=Je(c),r=t.quits.filter(w=>dt(w)),$=Ee(),b=_(6e4),u=te(),h=ie(),p=[...new Set(h.items.filter(w=>w.kind==="cheer"&&w.data?.kind==="water"&&b-w.at<7*864e5).map(w=>w.who.firstName))],S=e`<button class="icon-btn gear-btn" aria-label="Account settings" onClick=${ai}>${g.gear()}</button>`;return e`<${Zt} title="Profile" titleRight=${S} onRefresh=${s}>
    <${Ja} key=${a} s=${t} />
    ${t.quits.length>0&&e`<${zo} s=${t} />`}
    <section class="group"><${_o} s=${t} /></section>
    <section class="group"><${Va} s=${t} waterers=${p} /></section>
    <section class="group"><${Ua} earned=${Qa(t,b)} mine s=${t} /></section>
    <section class="group">
      <button class="card find-card tap" onClick=${()=>Xa("discover")}>
        <span class="row-ic tinted find-ic" style=${`--c:${I.social}`}>${g.search()}</span>
        <span class="row-main"><span class="row-title">Find people</span><span class="row-sub">Search by name or @username, or browse public profiles</span></span>
        <span class="row-chev">${g.chevron()}</span>
      </button>
    </section>

    <${E} header="Your quits">
      ${t.quits.map(w=>{let m=X(w).getTime(),k=Math.floor((b-m)/864e5);return e`<${B} key=${w.id} icon=${w.emoji} tint=${w.color} title=${w.label}
          detail=${m>b?"Quit day soon":Ko(k,"day")} chevron onClick=${()=>de(w.id)} />`})}
      ${t.quits.length<Ft.length&&e`<${B} icon=${g.plus()} tint=${I.tools} title="Add something to quit" chevron onClick=${ce} />`}
    <//>

    <${E} header="Staying quit">
      <${B} icon=${g.heart()} tint=${I.tools} title="My reasons" detail=${t.reasons.length||"Add"} chevron onClick=${Ht} />
      <${B} icon=${g.mail()} tint=${I.tools} title="Letters to future you" detail=${(t.letters||[]).length||"Write one"} chevron onClick=${qa} />
      <${B} icon=${g.calendar()} tint=${I.tools} title="Plan ahead" detail=${Object.keys(t.plans||{}).length+(t.events||[]).filter(w=>!w.outcome&&w.date>=R()).length||"Add"} chevron onClick=${le} />
      ${t.quits.some(w=>w.monthly>0)&&e`<${B} icon=${g.gift()} tint=${I.tools} title="Saving for" detail=${t.wishlist.length||"Add"} chevron onClick=${We} />`}
    <//>

    <${E} header="Health">
      ${r.length>0&&e`<${B} icon=${g.pulse()} tint=${I.health} title="Recovery timeline" chevron onClick=${()=>ue(r[0].id)} />`}
      <${B} icon=${g.person()} tint=${I.health} title="Body" chevron onClick=${Qo}
        detail=${e`<span class="body-detail">${l?`${l.toFixed(1)} kg`:"Add weight"}${c&&e`<span class="pill sm ${d.tone}">BMI ${c.toFixed(1)}</span>`}</span>`} />
    <//>

    <${E} header="Friends">
      <${B} icon=${g.users()} tint=${I.social} title="Buddies" detail=${$.loaded?$.incoming.length?`${$.incoming.length} new`:$.buddies.length||"Add":""} chevron onClick=${tn} />    <//>


    <${E} header="Settings">
      <${B} icon=${g.bell()} tint=${I.settings} title="Notifications" detail=${us()?u.enabled?"On":"Off":"Not set up"} chevron onClick=${Vo} />
      <${B} icon=${g.shield()} tint=${I.settings} title="Your data & privacy" chevron onClick=${Xo} />
      <${B} icon=${g.compass()} tint=${I.settings} title="Show the tour again" chevron onClick=${Tn} />
      ${i.isAdmin&&e`<${B} icon=${g.sliders()} tint=${I.settings} title="Admin" chevron onClick=${jo} />`}
    <//>

    <div class="about">
      <img src="icons/icon-192-v3.png" alt="" width="56" height="56" />
      <b>NOVUM</b>
      <span>${pe}</span>
      <span class="tiny">Version 2.0</span>
    </div>
  <//>`}function Qo(){x(t=>e`<${Uo} close=${t} />`,{tall:!0})}function Uo({close:t}){let n=Wn().profile,s=It(n),o=ve(s,n.heightCm),i=Je(o),l=Ve(n),c=o?Math.max(0,Math.min(100,(o-15)/20*100)):0;return e`
    <${T} title="Body" right=${e`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body">
      <${E}>
        <${B} icon=${g.ruler()} tint=${I.health} title="Age and height" detail=${`${l??"–"} · ${n.heightCm?`${n.heightCm} cm`:"–"}`} chevron onClick=${ei} />
        <${B} icon=${g.scale()} tint=${I.health} title="Weight" detail=${s?`${s.toFixed(1)} kg`:"Add"} chevron onClick=${qs} />
      <//>
      <${E} footer="BMI is a rough guide. It doesn’t tell muscle from fat, so use it alongside how you feel and perform.">
        <div class="bmi">
          <div class="bmi-top"><div><div class="kicker">BMI</div><div class="bmi-v">${o?o.toFixed(1):"–"}</div></div><span class="pill ${i.tone}">${i.label}</span></div>
          <div class="bmi-scale"><i class="z1"></i><i class="z2"></i><i class="z3"></i><i class="z4"></i>${o&&e`<b style="left:${c}%"></b>`}</div>
          <div class="bmi-ticks"><span>15</span><span style="left:17.5%">18.5</span><span style="left:50%">25</span><span style="left:75%">30</span><span>35</span></div>
        </div>
      <//>
    </div>`}function Vo(){x(t=>e`<${Jo} close=${t} />`,{tall:!0})}function Jo({close:t}){let a=Wn();return e`
    <${T} title="Notifications" right=${e`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body"><${bi} s=${a} header=${null} /></div>`}function Xo(){x(t=>e`<${Zo} close=${t} />`,{tall:!0})}function Zo({close:t}){let a=mt(),n=async s=>{let o=s.target.files[0];if(s.target.value="",!o)return;let i=await o.text(),l="";try{let c=JSON.parse(i);l=c.exportedAt?` from ${J(new Date(c.exportedAt))}`:""}catch{M("That file isn’t valid JSON");return}it({title:"Restore backup",text:`Replace everything in your account with the backup${l}? Your current data will be overwritten on every device.`,confirm:"Restore backup",onConfirm:()=>{try{Zs(i),M("Backup restored")}catch(c){M(c.message)}}})};return e`
    <${T} title="Your data & privacy" right=${e`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body">
      <${E} footer="Your data is encrypted and saved to your Novum account, so it follows you to any device you log in on.">
        <${Ho} />
        <${B} icon=${g.doc()} tint=${I.settings} title="Privacy notice" sub="What’s stored, who can see it, your rights" chevron onClick=${Yo} />
        <${B} icon=${g.star()} tint=${I.settings} title="Credits & licences" sub="The artists and code Novum is built with" chevron onClick=${Go} />
      <//>
      <${E} header="Backups">
        <${B} icon=${g.share()} tint=${I.tools} title="Export a copy" sub="Everything: account, profile, check-ins, goals" chevron onClick=${ti} />
        <${B} icon=${g.download()} tint=${I.tools} title="Restore from a file" sub="Replaces your account’s data" chevron onClick=${()=>a.current.click()} />
        <input type="file" accept="application/json,.json" ref=${a} onChange=${n} hidden />
      <//>
      <${E} footer="Clears every counter, check-in, goal and note and takes you back to Day Zero. Your login stays the same.">
        <${B} icon=${g.undo()} tint=${I.danger} title="Start over" danger onClick=${()=>it({title:"Start over",text:"This clears every counter, check-in, goal and note in your account and takes you back to Day Zero. Your login stays the same.",confirm:"Clear and start over",onConfirm:()=>{Xt(),me(Js()),M("Fresh start")}})} />
      <//>
    </div>`}async function ti(){let t=nt()?.user||{},a=Xs({firstName:t.firstName,lastName:t.lastName,username:t.username,email:t.email,dob:t.dob,memberSince:t.createdAt?new Date(t.createdAt).toISOString():""}),n=`novum-backup-${R()}.json`,s=new File([a],n,{type:"application/json"});try{if(navigator.canShare&&navigator.canShare({files:[s]})){await navigator.share({files:[s],title:"Novum backup"});return}}catch(i){if(i.name==="AbortError")return}let o=document.createElement("a");o.href=URL.createObjectURL(s),o.download=n,document.body.appendChild(o),o.click(),setTimeout(()=>{URL.revokeObjectURL(o.href),o.remove()},1e3),M("Backup saved")}function ei(){x(t=>e`<${si} close=${t} />`)}function si({close:t}){let a=N().profile,[n,s]=v(a.dob||""),[o,i]=v(a.heightCm?String(a.heightCm):""),l=/^\d{4}-\d{2}-\d{2}$/.test(n)&&Ut(n)<new Date,c=l&&+o>=100&&+o<=250,d=async()=>{if(n!==a.dob)try{await fe({dob:n})}catch(r){M(r.message);return}L(r=>{r.profile.dob=n,r.profile.heightCm=Math.round(+o)}),D(12),t()};return e`
    <${T} title="Age and height" left=${e`<button class="link" onClick=${t}>Cancel</button>`} right=${e`<button class="link b" disabled=${!c} onClick=${d}>Save</button>`} />
    <div class="sheet-body">
      <${E} footer=${l?`${Ve({dob:n})} years old`:""}>
        <${Y} label="Date of birth"><input type="date" max=${R()} value=${n} onInput=${r=>s(r.target.value)} /><//>
        <${Y} label="Height (cm)"><input type="number" inputmode="decimal" value=${o} onInput=${r=>i(r.target.value)} /><//>
      <//>
    </div>`}function ai(){x(t=>e`<${ni} close=${t} />`,{tall:!0})}function ni({close:t}){let a=nt()?.user||{},[n,s]=v({firstName:a.firstName||"",lastName:a.lastName||"",username:a.username||""}),[o,i]=v(null),[l,c]=v(!1),d=Object.keys(n).some(u=>n[u].trim()!==(a[u]||"")),r=u=>h=>s({...n,[u]:h.target.value}),$=async()=>{c(!0),i(null);let u=Object.fromEntries(Object.keys(n).filter(h=>n[h].trim()!==(a[h]||"")).map(h=>[h,n[h].trim()]));try{await fe(u),D(15),M("Account updated"),i(null)}catch(h){i({err:h.message})}c(!1)},b=()=>it({title:"Log out",danger:!1,confirm:"Log out",text:"Your data is saved to your account. Log back in on any device to pick up where you left off. This phone stops getting notifications until you log in again.",onConfirm:async()=>{t(),await oi()}});return e`
    <${T} title="Account" left=${e`<button class="link" onClick=${t}>Close</button>`} right=${e`<button class="link b" disabled=${!d||l} onClick=${$}>${l?"Saving…":"Save"}</button>`} />
    <div class="sheet-body">
      <${E} header="Your details" footer=${o?.err?e`<span class="err">${o.err}</span>`:`Member since ${a.createdAt?J(new Date(a.createdAt)):"–"}`}>
        <${Y} label="First name"><input autocomplete="given-name" autocapitalize="words" value=${n.firstName} onInput=${u=>s({...n,firstName:os(u.target.value)})} /><//>
        <${Y} label="Last name"><input autocomplete="family-name" autocapitalize="words" value=${n.lastName} onInput=${u=>s({...n,lastName:os(u.target.value)})} /><//>
        <${Y} label="Username"><input autocapitalize="none" autocorrect="off" spellcheck="false" value=${n.username} onInput=${r("username")} /><//>
        <${B} title="Email" detail=${a.email} chevron onClick=${ii} />
      <//>
      <${E}>
        <${B} icon=${g.key()} tint=${I.settings} title="Change password" chevron onClick=${ri} />
        <${B} icon=${g.phone()} tint=${I.settings} title="Logged-in devices" chevron onClick=${hi} />
        <${B} icon=${g.logout()} tint=${I.settings} title="Log out" chevron onClick=${b} />
      <//>
      <${E} footer="Deletes your account and all your data from Novum’s server. This can’t be undone.">
        <${B} icon=${g.trash()} tint=${I.danger} title="Delete account" danger onClick=${di} />
      <//>
    </div>`}async function oi(){let t=nt()?.user?.id;try{await cn()}catch{}try{await Ce()}catch{}ps(),Ne(),await pa(),_e({wipe:!0}),t&&Ss(t)}function ii(){x(t=>e`<${li} close=${t} />`)}function li({close:t}){let[a,n]=v(""),[s,o]=v("email"),[i,l]=v(""),[c,d]=v(0),[r,$]=v(""),[b,u]=v(!1),h=a.trim().toLowerCase(),p=/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(h)&&h!==(nt()?.user?.email||"").toLowerCase(),S=async k=>{await fe({email:h,emailToken:k}),D(20),M("Email updated"),t()},w=async()=>{u(!0),$("");try{(await da(h,nt()?.user?.firstName)).skipped?await S():(d(Date.now()),o("code"))}catch(k){$(k.message)}u(!1)},m=async(k=i)=>{if(!(b||k.length!==6)){u(!0),$("");try{let y=await ua(h,k);await S(y.emailToken)}catch(y){$(y.message),l(""),u(!1)}}};return e`
    <${T} title="Change email" left=${e`<button class="link" onClick=${t}>Cancel</button>`} />
    <div class="sheet-body">
      ${s==="email"?e`
        <${E} footer=${r?e`<span class="err">${r}</span>`:"We’ll send a code to the new address to confirm it’s yours."}>
          <${Y} label="New email"><input type="email" inputmode="email" autocapitalize="none" autocorrect="off" value=${a} onInput=${k=>{$(""),n(k.target.value)}} /><//>
        <//>
        <button class="btn btn-primary block" disabled=${!p||b} onClick=${w}>${b?"Sending…":"Send code"}</button>`:e`
        <p class="confirm-text">Enter the 6-digit code we sent to <b>${h}</b>.</p>
        <${$s} value=${i} onChange=${k=>{$(""),l(k)}} onComplete=${m} />
        ${r&&e`<p class="wiz-err">${r}</p>`}
        <button class="btn btn-primary block" disabled=${i.length!==6||b} onClick=${()=>m()}>${b?"Confirming…":"Confirm"}</button>
        <${hs} sentAt=${c} onResend=${w} />`}
    </div>`}function ri(){x(t=>e`<${ci} close=${t} />`)}function ci({close:t}){let[a,n]=v(""),[s,o]=v(""),[i,l]=v(""),[c,d]=v(!1),r=a&&s.length>=8,$=async()=>{d(!0),l("");try{await ha(a,s),D(15),M("Password changed"),t()}catch(b){l(b.message)}d(!1)};return e`
    <${T} title="Change password" left=${e`<button class="link" onClick=${t}>Cancel</button>`} right=${e`<button class="link b" disabled=${!r||c} onClick=${$}>Save</button>`} />
    <div class="sheet-body">
      <${E} footer=${i?e`<span class="err">${i}</span>`:"At least 8 characters. You’ll stay logged in here; other devices are logged out."}>
        <${Y} label="Current"><input type="password" autocomplete="current-password" value=${a} onInput=${b=>n(b.target.value)} /><//>
        <${Y} label="New"><input type="password" autocomplete="new-password" value=${s} onInput=${b=>o(b.target.value)} /><//>
      <//>
    </div>`}function di(){x(t=>e`<${ui} close=${t} />`)}function ui({close:t}){let[a,n]=v(""),[s,o]=v(!1),[i,l]=v(""),[c,d]=v(!1),[r,$]=v(null),[b,u]=v(""),[h,p]=v(0),S=mt();G(()=>{r&&setTimeout(()=>S.current?.focus({preventScroll:!0}),350)},[r]);let w=async()=>{let y=nt()?.user?.id;ps(),Ne(),Xt(),ca(null),_e({wipe:!0}),y&&(Ss(y),ba(y,null));try{localStorage.removeItem(`novum.push:${y}`)}catch{}history.replaceState(null,"",location.pathname),window.scrollTo(0,0),M("Account deleted")},m=async(y=b)=>{if(!c){d(!0),l("");try{try{await Ce()}catch{}await ma(a,y),D(20),await w()}catch(C){d(!1),u(""),l(C.message),C.data?.needsCode&&$(r||{emailHint:"your email"})}}},k=async()=>{if(!(c||!a)){d(!0),l("");try{let y=await ts(a);if(y.skipped)return d(!1),m("");$({emailHint:y.emailHint}),p(Date.now()),u("")}catch(y){l(y.message)}d(!1)}};return e`
    <${T} title="Delete account" left=${e`<button class="link" onClick=${r?()=>{$(null),l(""),u("")}:t}>${r?"Back":"Cancel"}</button>`} />
    <div class="sheet-body">
      ${r?e`
        <div class="del-code">
          <div class="wiz-emoji">📬</div>
          <h2 class="auth-title center">Check your email</h2>
          <p class="wiz-sub center">Step 2 of 2. We sent a 6-digit code to <b class="wiz-em">${r.emailHint}</b>. Enter it to delete your account for good.</p>
          <${Ga} email=${r.emailHint} />
          <${$s} inputRef=${S} value=${b} onChange=${y=>{l(""),u(y)}} />
          <${hs} sentAt=${h} onResend=${async()=>{try{await ts(a),p(Date.now()),u(""),M("New code sent")}catch(y){l(y.message)}}} />
          ${i&&e`<p class="auth-err center">${i}</p>`}
          <button class="btn btn-danger block" disabled=${b.length!==6||c} onClick=${()=>m()}>${c?"Deleting…":"Delete my account"}</button>
        </div>`:e`
        <p class="confirm-text">This permanently deletes your account, counters, check-ins, goals and notes from Novum. Export a copy first if you might want it.</p>
        <${E} header="Step 1 of 2 · Your password" footer=${i?e`<span class="err">${i}</span>`:"Then we’ll email you a code to make sure it’s really you."}>
          <${Y} label="Password"><div class="tf-row"><input type=${s?"text":"password"} autocomplete="current-password" value=${a}
            onInput=${y=>{l(""),n(y.target.value)}} onKeyDown=${y=>y.key==="Enter"&&k()} />
            <${Ya} on=${s} set=${o} /></div><//>
        <//>
        <button class="btn btn-danger block" disabled=${!a||c} onClick=${k}>${c?"Checking…":"Continue"}</button>`}
    </div>`}function qs(){x(t=>e`<${pi} close=${t} />`,{tall:!0})}function pi({close:t}){let a=N(),[n,s]=v(""),[o,i]=v(R()),l=[...a.profile.weights].sort((d,r)=>r.date.localeCompare(d.date)),c=()=>{let d=parseFloat(n);d>20&&d<400&&(D(12),L(r=>{r.profile.weights=r.profile.weights.filter($=>$.date!==o),r.profile.weights.push({date:o,kg:d})}),s(""),M("Weight logged"))};return e`
    <${T} title="Weight" right=${e`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body">
      <${E}>
        <${Y} label="Weight (kg)"><input type="number" inputmode="decimal" step="0.1" placeholder=${It(a.profile)?.toFixed(1)??"70.0"} value=${n}
          onInput=${d=>s(d.target.value)} onKeyDown=${d=>d.key==="Enter"&&c()} /><//>
        <${Y} label="Date"><input type="date" value=${o} max=${R()} onInput=${d=>i(d.target.value)} /><//>
      <//>
      <button class="btn btn-primary block" disabled=${!(parseFloat(n)>20)} onClick=${c}>Log weight</button>
      <${E} header="History" footer="One entry per day. Logging again on the same day replaces it.">
        ${l.map(d=>e`<div class="row" key=${d.date}>
          <span class="row-main"><span class="row-title">${d.kg.toFixed(1)} kg</span><span class="row-sub">${J(d.date)}</span></span>
          <span class="row-detail">BMI ${ve(d.kg,a.profile.heightCm).toFixed(1)}</span>
          ${l.length>1&&e`<button class="icon-btn muted" aria-label="Delete entry" onClick=${()=>L(r=>{r.profile.weights=r.profile.weights.filter($=>$.date!==d.date)})}>${g.trash()}</button>`}
        </div>`)}
      <//>
    </div>`}var $i=t=>{let a=Math.floor((Date.now()-t)/6e4);if(a<2)return"active now";if(a<60)return`${a} min ago`;let n=Math.floor(a/60);if(n<24)return`${n} hr${n===1?"":"s"} ago`;let s=Math.floor(n/24);return`${s} day${s===1?"":"s"} ago`};function hi(){x(t=>e`<${mi} close=${t} />`,{tall:!0})}function mi({close:t}){let[a,n]=v(null),[s,o]=v(""),i=async()=>{o("");try{n(await va())}catch(r){o(r.message)}};G(()=>{i()},[]);let l=async r=>{D();try{await ga(r.id),M(`Logged out of ${r.device}`),i()}catch($){M($.message)}},c=()=>it({title:"Log out other devices",confirm:"Log out others",text:"Every other phone or computer is logged out and will need your password (and an email code) to get back in. This one stays logged in.",onConfirm:async()=>{try{await fa(),M("Other devices logged out"),i()}catch(r){M(r.message)}}}),d=a?a.sessions.filter(r=>!r.current).length:0;return e`
    <${T} title="Logged-in devices" right=${e`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body">
      ${s&&e`<p class="auth-err center">${s}</p>`}
      ${!a&&!s&&e`<${ke} rows=${2} avatar />`}
      ${a&&e`<${E} footer=${a.trusted?`${a.trusted} device${a.trusted===1?" is":"s are"} remembered, so ${a.trusted===1?"it skips":"they skip"} the login code for 30 days.`:"If you don’t recognise a device, log it out and change your password."}>
        ${a.sessions.map(r=>e`<div class="row" key=${r.id}>
          <span class="row-ic tinted" style="--c:${r.current?I.health:I.settings}">${/iPhone|Android|iPad/.test(r.device)?g.phone():g.laptop()}</span>
          <span class="row-main"><span class="row-title">${r.device}</span>
            <span class="row-sub">${r.current?"This device":`Last active ${$i(r.lastSeen)}`} · since ${J(new Date(r.createdAt),{day:"numeric",month:"short"})}</span></span>
          ${!r.current&&e`<button class="link sm danger" onClick=${()=>l(r)}>Log out</button>`}
        </div>`)}
      <//>
      ${d>0&&e`<button class="btn btn-plain danger block" onClick=${c}>Log out all other devices</button>`}`}
    </div>`}function bi({s:t,header:a="Notifications"}){let n=t.notifyPrefs,[s,o]=v(te()),[i,l]=v(!1),[c,d]=v(""),r=p=>L(S=>{S.notifyPrefs={...S.notifyPrefs,...p}}),$=us(),[,b]=v(0);G(()=>{let p=()=>{document.visibilityState==="visible"&&(o(te()),b(S=>S+1))};return document.addEventListener("visibilitychange",p),()=>document.removeEventListener("visibilitychange",p)},[]);let u=async p=>{if(!i){d(""),l(!0);try{p?(await ja(),M("Notifications on 🔔")):(await Ce(),M("Notifications off"))}catch(S){d(S.message)}o(te()),l(!1)}},h;return $?Oa()&&!Pa()?h="On iPhone, notifications only work once Novum is on your Home Screen. Open it from there, then switch this on.":Ba()?Ra()==="denied"&&!s.enabled?h=Wa("denied"):h="On or off for this phone. Reminder times follow your account. Novum’s server only uses your quit times, reminder times, habit ticks and the dates of tough days you plan for to time these.":h="This browser doesn’t support push notifications.":h="Notifications aren’t set up on the server yet.",e`<${E} header=${a} footer=${c?e`<span class="err">${c}</span>`:h}>
    <div class="row">
      <span class="row-ic tinted" style=${`--c:${I.tools}`}>${g.bell()}</span>
      <span class="row-main"><span class="row-title">Notifications on this phone</span>${i&&e`<span class="row-sub">Working…</span>`}</span>
      ${$?e`<${ot} on=${s.enabled} label="Notifications" onChange=${u} />`:e`<span class="row-detail">Not set up</span>`}
    </div>
    ${Ka()&&e`<${B} icon=${g.phone()} tint=${I.tools} title=${Ha().kind==="inapp"?"Open Novum in Safari":"Add to Home Screen"} sub="Needed for notifications. Shows you how" chevron onClick=${za} />`}
    ${s.enabled&&$&&e`
      <div class="row">
        <span class="row-ic tinted" style=${`--c:${I.tools}`}>${g.medal()}</span>
        <span class="row-main"><span class="row-title">Milestones</span><span class="row-sub">1 day, 1 week, 1 month… sent between 9am and 10pm</span></span>
        <${ot} on=${n.milestones} label="Milestones" onChange=${p=>r({milestones:p})} />
      </div>
      <div class="row">
        <span class="row-ic tinted" style=${`--c:${I.tools}`}>${g.pencil()}</span>
        <span class="row-main"><span class="row-title">Check-in reminder</span><span class="row-sub">Skipped if you’ve already checked in</span></span>
        ${n.checkin&&e`<input type="time" class="time-in" value=${n.checkinAt} onChange=${p=>p.target.value&&r({checkinAt:p.target.value})} />`}
        <${ot} on=${n.checkin} label="Check-in reminder" onChange=${p=>r({checkin:p})} />
      </div>
      <div class="row">
        <span class="row-ic tinted" style=${`--c:${I.tools}`}>${g.goals()}</span>
        <span class="row-main"><span class="row-title">Habit nudges</span><span class="row-sub">Habits not ticked yet today</span></span>
        ${n.habits&&e`<input type="time" class="time-in" value=${n.habitsAt} onChange=${p=>p.target.value&&r({habitsAt:p.target.value})} />`}
        <${ot} on=${n.habits} label="Habit nudges" onChange=${p=>r({habits:p})} />
      </div>
      <div class="row">
        <span class="row-ic tinted" style=${`--c:${I.tools}`}>${g.progress()}</span>
        <span class="row-main"><span class="row-title">Weekly recap</span><span class="row-sub">Sundays: check-ins, cravings and money saved</span></span>
        ${n.recap&&e`<input type="time" class="time-in" value=${n.recapAt} onChange=${p=>p.target.value&&r({recapAt:p.target.value})} />`}
        <${ot} on=${n.recap} label="Weekly recap" onChange=${p=>r({recap:p})} />
      </div>
      <div class="row">
        <span class="row-ic tinted" style=${`--c:${I.tools}`}>${g.users()}</span>
        <span class="row-main"><span class="row-title">Buddies and followers</span><span class="row-sub">Requests, new followers and cheers</span></span>
        <${ot} on=${n.buddies} label="Buddy notifications" onChange=${p=>r({buddies:p})} />
      </div>
      <div class="row">
        <span class="row-ic tinted" style=${`--c:${I.tools}`}>${g.sparkle()}</span>
        <span class="row-main"><span class="row-title">Heads-up before tough times</span><span class="row-sub">Learns when cravings usually hit and nudges you 20 minutes before</span></span>
        <${ot} on=${n.nudges!==!1} label="Heads-up before tough times" onChange=${p=>r({nudges:p})} />
      </div>`}
  <//>`}export{gi as a,Ne as b,xe as c,Li as d,Bi as e,ie as f,Pi as g,En as h,ji as i,le as j,sl as k,re as l,$r as m,ul as n,Ls as o,Gl as p};
