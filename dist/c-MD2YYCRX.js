/*r1*/
import{b as V,f as Y}from"./c-XR7QI6NE.js";import{a as ot,c as et,d as st}from"./c-WAGRBTIP.js";import"./c-NJTBMSIO.js";import{a as Z,b as R,c,d as $,e as y,f as _,g as tt,i as B}from"./c-RNTHDDPD.js";import{a as J,b as K,e as b,f as M,g as Q}from"./c-4Z6MBNVS.js";import"./c-NSQ5DDAQ.js";import{e as U,f as x,l as X,o as j,p as S,u as q}from"./c-DFK4MEQ7.js";import"./c-DMVY6VKF.js";import"./c-VDRFH3DV.js";import"./c-WJMS6EEG.js";import"./c-E4LVK7YE.js";import"./c-TXYA4TPT.js";import{d as z}from"./c-X6736KVP.js";import"./c-NN3GD7BC.js";import"./c-QFFCTPFP.js";import"./c-D3VPUN6E.js";import"./c-EMDDDAPW.js";import"./c-3F4IAIO5.js";import"./c-QDFP3NJ3.js";import{m as O}from"./c-G7TYAF55.js";import"./c-IJ7JMKLI.js";import"./c-JGXFSYH2.js";import"./c-DQYNXUAV.js";import"./c-J4PUPDJO.js";import{Aa as P,Ba as G,Ca as a,Ga as p,Ja as m,Ka as H,N as T,P as I,R as g,S as v,Ta as W,V as D,Wa as L,b as h,c as w,f as e,oa as F,va as N}from"./c-JOKUTVVZ.js";import"./c-SANQD2RH.js";function A(){let[t,s]=h(g());return w(()=>v(s),[]),t}function nt(){p(t=>e`<${lt} close=${t} />`,{tall:!0})}function lt({close:t}){let s=A(),n=Date.now(),o=y(s,n);return e`
    <${m} title="This week" right=${e`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body">
      <div class="card fx-week">
        <${_} days=${o.days} />
        <${tt} items=${[{n:o.list.length,l:o.list.length===1?"workout":"workouts"},{n:o.sets,l:"sets"},{n:o.mins,l:o.mins===1?"minute":"minutes"},{n:R(o.volume),l:"lifted"}]} />
      </div>
      ${o.streak>0&&e`<p class="muted center">${c(o.streak,"week")} in a row with a workout</p>`}
      <div class="card list mt12">
        ${o.list.length?[...o.list].sort((i,l)=>l.start-i.start).map(i=>e`<${B} key=${i.id} w=${i} s=${s} now=${n} onClick=${()=>rt(i.id)} />`):e`<div class="row"><span class="row-main"><span class="row-sub">No workouts yet this week.</span></span></div>`}
      </div>
    </div>`}function it(){p(t=>e`<${ct} close=${t} />`,{tall:!0})}function ct({close:t}){let s=A(),n=Date.now(),o=S(s);return e`<${m} title="History" right=${e`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body"><div class="card list">
      ${o.length?o.map(i=>e`<${B} key=${i.id} w=${i} s=${s} now=${n} onClick=${()=>rt(i.id)} />`):e`<div class="row"><span class="row-main"><span class="row-sub">Finished workouts show up here.</span></span></div>`}
    </div></div>`}function rt(t){p(s=>e`<${ut} id=${t} close=${s} />`,{tall:!0})}function ut({id:t,close:s}){let n=A(),o=n.fitness.workouts.find(r=>r.id===t);if(!o)return null;let i=j(o,n),l={id:o.rid,name:o.name,ex:o.ex.map(r=>({x:r.x,sets:r.sets.length,reps:""}))},f=()=>O({title:"Delete workout",text:`Delete “${o.name}” from your history? Any bests set in it go too.`,confirm:"Delete Workout",onConfirm:()=>{s(),D(r=>{r.fitness.workouts=r.fitness.workouts.filter(k=>k.id!==t)}),W("Workout deleted")}}),d=()=>{D(r=>{r.fitness.routines.push({id:I(),name:o.name,ex:l.ex})}),P(15),W("Saved as a routine")};return e`
    <${m} title=${o.name} right=${e`<button class="link b" onClick=${s}>Done</button>`} />
    <div class="sheet-body">
      <p class="muted center">${T(new Date(o.start),{weekday:"long",day:"numeric",month:"long",year:"numeric"})} · ${i.mins} min · ${c(i.sets,"set")}${i.volume?` · ${R(i.volume)}`:""}</p>
      ${o.ex.map((r,k)=>{let u=x(r.x,n);return e`<div class="card fx-wex" key=${k}>
          <div class="fx-wex-h"><${J} e=${u} /><b>${u.n}</b></div>
          ${r.sets.map((C,E)=>e`<div class="fx-wset ${C.pb?"pb":""}" key=${E}><span>${E+1}</span><span>${X(C,u.t)}</span>${C.pb&&e`<span class="pill sm fx-pb">Best</span>`}</div>`)}
        </div>`})}
      <button class="btn btn-primary block" disabled=${!!n.fitness.active} onClick=${()=>{s(),setTimeout(()=>b(l),350)}}>${a.refresh()} Do This Workout Again</button>
      ${!o.rid&&e`<button class="btn btn-tinted block" onClick=${d}>Save as a Routine</button>`}
      <button class="btn btn-plain danger block" onClick=${f}>Delete Workout</button>
    </div>`}var $t=L(()=>import("./c-SWCWXNHF.js"),"openFitnessProgress");function Tt({s:t}){let s=G(6e4),n=t.fitness,o=n.active,i=q(t),l=y(t,s),f=S(t)[0],d=t.goals.filter(u=>N(u,t).pct<1).length,r=n.workouts.filter(u=>u.start>s-30*864e5).length,k=e`<button class="icon-btn accent" aria-label="Start an empty workout" onClick=${()=>b()}>${a.plus()}</button>`;return e`<${H} title="Fitness" titleRight=${k}>
    <${pt} a=${o} next=${i} s=${t} />

    <div class="fx-tiles-grid">
      <${$} icon=${a.calendar()} color="#30D158" title="This week" value=${c(l.list.length,"workout")}
        sub=${l.streak?`${c(l.streak,"week")} in a row`:`${l.sets} sets · ${l.mins} min`} onClick=${nt} />
      <${$} icon=${a.dumbbell()} color="#3B9BFF" title="Routines" value=${n.routines.length?`${n.routines.length} saved`:"None yet"}
        sub=${n.routines.length?i?`Next: ${i.name}`:"":"Pick a starter plan"} onClick=${n.routines.length?ot:et} />
      <${$} icon=${a.clock()} color="#FF9F0A" title="History" value=${c(n.workouts.length,"workout")}
        sub=${f?`Last: ${Z(f.start,s).toLowerCase()}`:"Nothing logged yet"} onClick=${it} />
      <${$} icon=${a.search()} color="#BF5AF2" title="Exercises" value=${String(U.length+n.custom.length)}
        sub="How-to and muscles" onClick=${K} />
      <${$} icon=${a.progress()} color="#FFD60A" title="Progress" value=${c(r,"workout")}
        sub="last 30 days · charts" onClick=${$t} />
      <${$} icon=${a.goals()} color="#FF375F" title="Goals & habits" value=${d?`${d} active`:"None yet"}
        sub=${d?"Tick off habits and track targets":"Set goals for 2027 or any date"} onClick=${mt} />
    </div>
  <//>`}function pt({a:t,next:s,s:n}){if(t)return e`<button class="card fx-live tap" onClick=${M}>
    <span class="fx-live-dot"></span>
    <span class="row-main"><span class="row-title">${t.name}</span><span class="row-sub">In progress · <${Q} start=${t.start} /></span></span>
    <span class="btn btn-primary sm">Resume</span>
  </button>`;let o=z()&&!n.bot?.blocked&&!(F(n.profile)!=null&&F(n.profile)<18)&&!!n.bot?.agreedAt;return e`<div class="card fx-hero">
    <span class="fx-hero-k">${s?"Up next":"Ready when you are"}</span>
    <b>${s?s.name:"Start a workout"}</b>
    <span class="fx-hero-s">${s?`${c(s.ex.length,"exercise")} · ${s.ex.slice(0,3).map(i=>x(i.x,n).n).join(", ")}${s.ex.length>3?"…":""}`:"Add exercises as you go, or pick a routine."}</span>
    <div class="fx-hero-btns">
      <button class="btn fx-hero-btn" onClick=${()=>b(s)}>Start Workout</button>
      ${o&&e`<button class="btn fx-hero-btn renu" onClick=${()=>st()}>${a.sparkle()} Build With Renu</button>`}
    </div>
  </div>`}function mt(){p(t=>e`<${m} title="Goals & habits" left=${e`<button class="link" onClick=${()=>Y()}>New</button>`} right=${e`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body"><${dt} /></div>`,{tall:!0})}function dt(){let[t,s]=h(g());return w(()=>v(s),[]),e`<${V} s=${t} />`}export{Tt as Fitness};
