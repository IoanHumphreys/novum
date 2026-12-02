/*r1*/
import{b as tt,f as et}from"./c-KIODQZUF.js";import{m as st}from"./c-PURENTK3.js";import{a as rt,c as lt,e as ct}from"./c-V72NBHBP.js";import"./c-P5IUHI2C.js";import{a as ot,b as N,c as d,d as f,e as T,f as nt,g as at,h as it,j as A}from"./c-JFLIDLLW.js";import{a as Q,b as V,e as b,f as Z,g as _}from"./c-CCMPXCFV.js";import"./c-S23MCSBG.js";import{e as X,f as D,l as j,o as q,p as F,u as J}from"./c-DFK4MEQ7.js";import"./c-LIJ6P4CX.js";import"./c-2SHBFDM5.js";import"./c-IKNSELSJ.js";import"./c-EGNAE2QR.js";import"./c-LQLQAQTB.js";import"./c-RCIYC4UT.js";import"./c-CDL3TNSS.js";import"./c-EBPPYSTK.js";import"./c-JX42MFLJ.js";import"./c-XEAJFTQY.js";import"./c-ONRTLI3P.js";import{d as U}from"./c-JRODXIQ3.js";import{m as K}from"./c-OORZJR3Q.js";import"./c-IJ7JMKLI.js";import"./c-6LSRVEOW.js";import"./c-7JMKYPSV.js";import"./c-E6Q6NT6R.js";import{Aa as S,Ba as Y,Ca as u,G as I,Ga as m,H as B,Ja as k,Ka as M,L as H,N as R,Na as x,P as L,R as y,S as v,Ta as C,V as h,Wa as z,b as w,c as g,f as t,oa as E,va as O}from"./c-JXZVPJEH.js";import"./c-SANQD2RH.js";function W(){let[e,s]=w(y());return g(()=>v(s),[]),e}function ut(){m(e=>t`<${mt} close=${e} />`,{tall:!0})}function mt({close:e}){let s=W(),a=Date.now(),o=T(s,a),n=at(s,a),l=s.fitness.routines.some(i=>i.days?.length),c=i=>{let r=H(new Date(a),B(i));return r===0?"Today":r===1?"Tomorrow":R(B(i),{weekday:"long"})};return t`
    <${k} title="This week" right=${t`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body">
      <div class="card fx-week">
        <${nt} days=${o.days} plan=${n} />
        <${it} items=${[{n:o.list.length,l:o.list.length===1?"workout":"workouts"},{n:o.sets,l:"sets"},{n:o.mins,l:o.mins===1?"minute":"minutes"},{n:N(o.volume),l:"lifted"}]} />
      </div>
      ${o.streak>0&&t`<p class="muted center">${d(o.streak,"week")} in a row with a workout</p>`}
      ${s.fitness.routines.length>0&&t`<${x} header="Coming up"
        footer=${n.length?l?"From the days you planned.":"Suggested from how often you usually train. Plan your own days to fix them.":l?"Nothing else planned this week.":"You’ve done your usual for this week."}>
        ${n.map(i=>t`<div class="row fx-up" key=${i.k+i.r.id}>
          <span class=${`row-ic ${i.planned?"tinted":"fx-up-sug"}`} style="--c:#30D158">${u.calendar()}</span>
          <span class="row-main"><span class="row-title">${i.r.name}</span><span class="row-sub">${c(i.k)}${i.planned?"":" · suggested"}</span></span>
          ${i.k===I(new Date(a))&&t`<button class="btn btn-tinted sm" disabled=${!!s.fitness.active} onClick=${()=>{e(),setTimeout(()=>b(i.r),350)}}>Start</button>`}
        </div>`)}
        <button class="row tap" onClick=${kt}><span class="row-main"><span class="row-title fx-up-plan">${u.pencil()} ${l?"Change Your Plan":"Plan Your Week"}</span></span><span class="row-chev">${u.chevron()}</span></button>
      <//>`}
      <${x} header="Done">
        ${o.list.length?[...o.list].sort((i,r)=>r.start-i.start).map(i=>t`<${A} key=${i.id} w=${i} s=${s} now=${a} onClick=${()=>dt(i.id)} />`):t`<div class="row"><span class="row-main"><span class="row-sub">No workouts yet this week.</span></span></div>`}
      <//>
    </div>`}function kt(){m(e=>t`<${ft} close=${e} />`,{tall:!0})}function ft({close:e}){let s=W(),a=(n,l)=>{S(6),h(c=>{let i=c.fitness.routines.find($=>$.id===n);if(!i)return;let r=i.days||[];i.days=(r.includes(l)?r.filter($=>$!==l):[...r,l]).sort()})},o=s.fitness.routines.some(n=>n.days?.length);return t`<${k} title="Plan your week" right=${t`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body">
      <p class="muted center sheet-intro">Tap the days you'll do each routine. They show in This week, with a reminder that morning if you want one (in Nudges).</p>
      ${s.fitness.routines.map(n=>t`<${x} key=${n.id} header=${n.name}>
        <div class="nudge-days">${"MTWTFSS".split("").map((l,c)=>t`<button key=${c} class=${`nudge-day ${n.days?.includes(c)?"on":""}`} aria-pressed=${!!n.days?.includes(c)}
          aria-label=${`${n.name} on ${["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"][c]}`} onClick=${()=>a(n.id,c)}>${l}</button>`)}</div>
      <//>`)}
      ${o&&t`<button class="fx-discard" onClick=${()=>{S(),h(n=>{n.fitness.routines.forEach(l=>{delete l.days})}),C("Plan cleared. This week goes back to suggestions")}}>Clear Plan</button>`}
    </div>`}function $t(){m(e=>t`<${bt} close=${e} />`,{tall:!0})}function bt({close:e}){let s=W(),a=Date.now(),o=F(s);return t`<${k} title="History" right=${t`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body"><div class="card list">
      ${o.length?o.map(n=>t`<${A} key=${n.id} w=${n} s=${s} now=${a} onClick=${()=>dt(n.id)} />`):t`<div class="row"><span class="row-main"><span class="row-sub">Finished workouts show up here.</span></span></div>`}
    </div></div>`}function dt(e){m(s=>t`<${ht} id=${e} close=${s} />`,{tall:!0})}function ht({id:e,close:s}){let a=W(),o=a.fitness.workouts.find(r=>r.id===e);if(!o)return null;let n=q(o,a),l={id:o.rid,name:o.name,ex:o.ex.map(r=>({x:r.x,sets:r.sets.length,reps:""}))},c=()=>K({title:"Delete workout",text:`Delete “${o.name}” from your history? Any bests set in it go too.`,confirm:"Delete Workout",onConfirm:()=>{s(),h(r=>{r.fitness.workouts=r.fitness.workouts.filter($=>$.id!==e)}),C("Workout deleted")}}),i=()=>{h(r=>{r.fitness.routines.push({id:L(),name:o.name,ex:l.ex})}),S(15),C("Saved as a routine")};return t`
    <${k} title=${o.name} right=${t`<button class="link b" onClick=${s}>Done</button>`} />
    <div class="sheet-body">
      <p class="muted center">${R(new Date(o.start),{weekday:"long",day:"numeric",month:"long",year:"numeric"})} · ${n.mins} min · ${d(n.sets,"set")}${n.volume?` · ${N(n.volume)}`:""}</p>
      ${o.ex.map((r,$)=>{let p=D(r.x,a);return t`<div class="card fx-wex" key=${$}>
          <div class="fx-wex-h"><${Q} e=${p} /><b>${p.n}</b></div>
          ${r.sets.map((P,G)=>t`<div class="fx-wset ${P.pb?"pb":""}" key=${G}><span>${G+1}</span><span>${j(P,p.t)}</span>${P.pb&&t`<span class="pill sm fx-pb">Best</span>`}</div>`)}
        </div>`})}
      <button class="btn btn-primary block" disabled=${!!a.fitness.active} onClick=${()=>{s(),setTimeout(()=>b(l),350)}}>${u.refresh()} Do This Workout Again</button>
      ${!o.rid&&t`<button class="btn btn-tinted block" onClick=${i}>Save as a Routine</button>`}
      <button class="btn btn-plain danger block" onClick=${c}>Delete Workout</button>
    </div>`}var wt=z(()=>import("./c-RFGSGP6G.js"),"openFitnessProgress");function Mt({s:e}){let s=Y(6e4),a=e.fitness,o=a.active,n=J(e),l=T(e,s),c=F(e)[0],i=e.goals.filter(p=>O(p,e).pct<1).length,r=a.workouts.filter(p=>p.start>s-30*864e5).length,$=t`<div class="fx-title-btns"><${st} s=${e} /><button class="icon-btn accent" aria-label="Start an empty workout" onClick=${()=>b()}>${u.plus()}</button></div>`;return t`<${M} title="Fitness" titleRight=${$}>
    <${gt} a=${o} next=${n} s=${e} />

    <div class="fx-tiles-grid">
      <${f} icon=${u.calendar()} color="#30D158" title="This week" value=${d(l.list.length,"workout")}
        sub=${l.streak?`${d(l.streak,"week")} in a row`:`${l.sets} sets · ${l.mins} min`} onClick=${ut} />
      <${f} icon=${u.dumbbell()} color="#3B9BFF" title="Routines" value=${a.routines.length?`${a.routines.length} saved`:"None yet"}
        sub=${a.routines.length?n?`Next: ${n.name}`:"":"Pick a starter plan"} onClick=${a.routines.length?rt:lt} />
      <${f} icon=${u.clock()} color="#FF9F0A" title="History" value=${d(a.workouts.length,"workout")}
        sub=${c?`Last: ${ot(c.start,s).toLowerCase()}`:"Nothing logged yet"} onClick=${$t} />
      <${f} icon=${u.search()} color="#BF5AF2" title="Exercises" value=${String(X.length+a.custom.length)}
        sub="How-to and muscles" onClick=${V} />
      <${f} icon=${u.progress()} color="#FFD60A" title="Progress" value=${d(r,"workout")}
        sub="last 30 days · charts" onClick=${wt} />
      <${f} icon=${u.goals()} color="#FF375F" title="Goals & habits" value=${i?`${i} active`:"None yet"}
        sub=${i?"Tick off habits and track targets":"Set goals for 2027 or any date"} onClick=${yt} />
    </div>
  <//>`}function gt({a:e,next:s,s:a}){if(e)return t`<button class="card fx-live tap" onClick=${Z}>
    <span class="fx-live-dot"></span>
    <span class="row-main"><span class="row-title">${e.name}</span><span class="row-sub">In progress · <${_} start=${e.start} /></span></span>
    <span class="btn btn-primary sm">Resume</span>
  </button>`;let o=U()&&!a.bot?.blocked&&!(E(a.profile)!=null&&E(a.profile)<18)&&!!a.bot?.agreedAt;return t`<div class="card fx-hero">
    <span class="fx-hero-k">${s?"Up next":"Ready when you are"}</span>
    <b>${s?s.name:"Start a workout"}</b>
    <span class="fx-hero-s">${s?`${d(s.ex.length,"exercise")} · ${s.ex.slice(0,3).map(n=>D(n.x,a).n).join(", ")}${s.ex.length>3?"…":""}`:"Add exercises as you go, or pick a routine."}</span>
    <div class="fx-hero-btns">
      <button class="btn fx-hero-btn" onClick=${()=>b(s)}>Start Workout</button>
      ${o&&t`<button class="btn fx-hero-btn renu" onClick=${()=>ct()}>${u.sparkle()} Build With Renu</button>`}
    </div>
  </div>`}function yt(){m(e=>t`<${k} title="Goals & habits" left=${t`<button class="link" onClick=${()=>et()}>New</button>`} right=${t`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body"><${vt} /></div>`,{tall:!0})}function vt(){let[e,s]=w(y());return g(()=>v(s),[]),t`<${tt} s=${e} />`}export{Mt as Fitness};
