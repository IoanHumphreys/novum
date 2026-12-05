/*r1*/
import{b as nt,f as at}from"./c-WCZTJ37C.js";import{a as ct,d as ut,f as $t}from"./c-UUIAQPE5.js";import{a as it,b as N,c as d,d as f,e as R,f as rt,g as lt,l as A}from"./c-XCWDNAQS.js";import{a as tt,b as et,e as b,f as st,g as ot}from"./c-ERTUSN6O.js";import"./c-WZJMED4U.js";import{e as Q,f as W,l as V,o as Z,p as P,u as _}from"./c-DFK4MEQ7.js";import"./c-GLSXFMUS.js";import"./c-NO7QW2VY.js";import"./c-AAFMFFAF.js";import"./c-E34YKDR4.js";import"./c-NAJ5XUJI.js";import"./c-6JJONLDE.js";import"./c-NXDNXNUX.js";import"./c-4SCTDC3T.js";import{a as X,b as j,c as q,d as J}from"./c-LCINK5OG.js";import"./c-IKIGKNUL.js";import"./c-7EIBXWT6.js";import"./c-P3L4YWNP.js";import"./c-HTYEDXQU.js";import"./c-LMGENGJV.js";import"./c-IYP74E6C.js";import"./c-WCDDBS5G.js";import"./c-PCJOF64R.js";import{m as z}from"./c-D3S6JCLC.js";import{d as K}from"./c-RBRED3DO.js";import"./c-T3QVEWKF.js";import"./c-AOPAD55D.js";import"./c-HYSIRDJJ.js";import{Ca as O,G as H,H as v,Ha as D,Ia as M,Ja as u,L as I,N as S,Na as m,P as L,Qa as k,R as x,Ra as Y,S as C,Ua as F,V as w,_a as T,b as g,bb as U,c as y,f as s,oa as E}from"./c-PUCBQL4Z.js";import"./c-SANQD2RH.js";function B(){let[o,e]=g(x());return y(()=>C(e),[]),o}function dt(){m(o=>s`<${ft} close=${o} />`,{tall:!0})}function ft({close:o}){let e=B(),i=Date.now(),n=R(e,i),a=X(e,i),r=J(e,i),l=e.fitness.routines.some(t=>t.days?.length),$=t=>{let c=I(new Date(i),v(t));return c===0?"Today":c===1?"Tomorrow":S(v(t),{weekday:"long"})};return s`
    <${k} title="This week" right=${s`<button class="link b" onClick=${o}>Done</button>`} />
    <div class="sheet-body">
      <div class="card fx-week">
        <${rt} days=${n.days} plan=${a} missed=${r} />
        <${lt} items=${[{n:n.list.length,l:n.list.length===1?"workout":"workouts"},{n:n.sets,l:"sets"},{n:n.mins,l:n.mins===1?"minute":"minutes"},{n:N(n.volume),l:"lifted"}]} />
      </div>
      ${n.streak>0&&s`<p class="muted center">${d(n.streak,"week")} in a row with a workout</p>`}
      ${e.fitness.routines.length>0&&s`<${F} header="Coming up"
        footer=${r.length?`Missed ${r.length===1?`${S(v(r[0].k),{weekday:"long"})}’s ${r[0].r.name}`:`${r.length} planned workouts`} this week? No stress. Pick it up when you can, or move it in your plan.`:a.length?l?"From the days you planned.":"Suggested from how often you usually train. Plan your own days to fix them.":l?"Nothing else planned this week.":"You’ve done your usual for this week."}>
        ${a.map(t=>s`<div class="row fx-up" key=${t.k+t.r.id}>
          <span class=${`row-ic ${t.planned?"tinted":"fx-up-sug"}`} style="--c:#30D158">${u.calendar()}</span>
          <span class="row-main"><span class="row-title">${t.r.name}</span><span class="row-sub">${$(t.k)}${t.planned?"":" · suggested"}</span></span>
          ${t.k===H(new Date(i))&&s`<button class="btn btn-tinted sm" disabled=${!!e.fitness.active} onClick=${()=>{o(),setTimeout(()=>b(t.r),350)}}>Start</button>`}
        </div>`)}
        <button class="row tap" onClick=${bt}><span class="row-main"><span class="row-title fx-up-plan">${u.pencil()} ${l?"Change Your Plan":"Plan Your Week"}</span></span><span class="row-chev">${u.chevron()}</span></button>
      <//>`}
      <${F} header="Done">
        ${n.list.length?[...n.list].sort((t,c)=>c.start-t.start).map(t=>s`<${A} key=${t.id} w=${t} s=${e} now=${i} onClick=${()=>mt(t.id)} />`):s`<div class="row"><span class="row-main"><span class="row-sub">No workouts yet this week.</span></span></div>`}
      <//>
    </div>`}function bt(){m(o=>s`<${ht} close=${o} />`,{tall:!0})}function ht({close:o}){let e=B(),i=(a,r)=>{D(6),w(l=>{let $=l.fitness.routines.find(c=>c.id===a);if(!$)return;let t=$.days||[];$.days=(t.includes(r)?t.filter(c=>c!==r):[...t,r]).sort()})},n=e.fitness.routines.some(a=>a.days?.length);return s`<${k} title="Plan your week" right=${s`<button class="link b" onClick=${o}>Done</button>`} />
    <div class="sheet-body">
      <p class="muted center sheet-intro">Tap the days you'll do each routine. They show in This week, and a gym goal follows them. Reminders are in Profile → Notifications.</p>
      ${e.fitness.routines.map(a=>s`<${F} key=${a.id} header=${a.name}>
        <div class="nudge-days">${"MTWTFSS".split("").map((r,l)=>s`<button key=${l} class=${`nudge-day ${a.days?.includes(l)?"on":""}`} aria-pressed=${!!a.days?.includes(l)}
          aria-label=${`${a.name} on ${["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"][l]}`} onClick=${()=>i(a.id,l)}>${r}</button>`)}</div>
      <//>`)}
      ${n&&s`<button class="fx-discard" onClick=${()=>{D(),w(a=>{a.fitness.routines.forEach(r=>{delete r.days})}),T("Plan cleared. This week goes back to suggestions")}}>Clear Plan</button>`}
    </div>`}function pt(){m(o=>s`<${wt} close=${o} />`,{tall:!0})}function wt({close:o}){let e=B(),i=Date.now(),n=P(e);return s`<${k} title="History" right=${s`<button class="link b" onClick=${o}>Done</button>`} />
    <div class="sheet-body"><div class="card list">
      ${n.length?n.map(a=>s`<${A} key=${a.id} w=${a} s=${e} now=${i} onClick=${()=>mt(a.id)} />`):s`<div class="row"><span class="row-main"><span class="row-sub">Finished workouts show up here.</span></span></div>`}
    </div></div>`}function mt(o){m(e=>s`<${gt} id=${o} close=${e} />`,{tall:!0})}function gt({id:o,close:e}){let i=B(),n=i.fitness.workouts.find(t=>t.id===o);if(!n)return null;let a=Z(n,i),r={id:n.rid,name:n.name,ex:n.ex.map(t=>({x:t.x,sets:t.sets.length,reps:""}))},l=()=>z({title:"Delete workout",text:`Delete “${n.name}” from your history? Any bests set in it go too.`,confirm:"Delete Workout",onConfirm:()=>{e(),w(t=>{t.fitness.workouts=t.fitness.workouts.filter(c=>c.id!==o)}),T("Workout deleted")}}),$=()=>{w(t=>{t.fitness.routines.push({id:L(),name:n.name,ex:r.ex})}),D(15),T("Saved as a routine")};return s`
    <${k} title=${n.name} right=${s`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body">
      <p class="muted center">${S(new Date(n.start),{weekday:"long",day:"numeric",month:"long",year:"numeric"})} · ${a.mins} min · ${d(a.sets,"set")}${a.volume?` · ${N(a.volume)}`:""}</p>
      ${n.ex.map((t,c)=>{let h=W(t.x,i);return s`<div class="card fx-wex" key=${c}>
          <div class="fx-wex-h"><${tt} e=${h} /><b>${h.n}</b></div>
          ${t.sets.map((p,G)=>s`<div class="fx-wset ${p.pb?"pb":""}" key=${G}><span>${G+1}</span><span>${V(p,h.t)}</span>${p.pb&&s`<span class="pill sm fx-pb">Best</span>`}</div>`)}
        </div>`})}
      <button class="btn btn-primary block" disabled=${!!i.fitness.active} onClick=${()=>{e(),setTimeout(()=>b(r),350)}}>${u.refresh()} Do This Workout Again</button>
      ${!n.rid&&s`<button class="btn btn-tinted block" onClick=${$}>Save as a Routine</button>`}
      <button class="btn btn-plain danger block" onClick=${l}>Delete Workout</button>
    </div>`}var yt=U(()=>import("./c-2NBV2JWH.js"),"openFitnessProgress");function Kt({s:o}){let e=M(6e4),i=o.fitness,n=i.active,a=j(o,e),r=a?.r||_(o),l=R(o,e),$=P(o)[0],t=o.goals.filter(p=>O(p,o).pct<1).length,c=i.workouts.filter(p=>p.start>e-30*864e5).length,h=s`<div class="fx-title-btns"><button class="icon-btn accent" aria-label="Start an empty workout" onClick=${()=>b()}>${u.plus()}</button></div>`;return s`<${Y} title="Fitness" titleRight=${h}>
    <${vt} a=${n} next=${r} when=${a&&!a.today?q(a.k,e):"Up next"} s=${o} />

    <div class="fx-tiles-grid">
      <${f} icon=${u.calendar()} color="#30D158" title="This week" value=${d(l.list.length,"workout")}
        sub=${l.streak?`${d(l.streak,"week")} in a row`:`${l.sets} sets · ${l.mins} min`} onClick=${dt} />
      <${f} icon=${u.dumbbell()} color="#3B9BFF" title="Routines" value=${i.routines.length?`${i.routines.length} saved`:"None yet"}
        sub=${i.routines.length?r?`Next: ${r.name}`:"":"Pick a starter plan"} onClick=${i.routines.length?ct:ut} />
      <${f} icon=${u.clock()} color="#FF9F0A" title="History" value=${d(i.workouts.length,"workout")}
        sub=${$?`Last: ${it($.start,e).toLowerCase()}`:"Nothing logged yet"} onClick=${pt} />
      <${f} icon=${u.search()} color="#BF5AF2" title="Exercises" value=${String(Q.length+i.custom.length)}
        sub="How-to and muscles" onClick=${et} />
      <${f} icon=${u.progress()} color="#FFD60A" title="Progress" value=${d(c,"workout")}
        sub="last 30 days · charts" onClick=${yt} />
      <${f} icon=${u.goals()} color="#FF375F" title="Goals & Habits" value=${t?`${t} active`:"None yet"}
        sub=${t?"Tick off habits and track targets":"Set goals for 2027 or any date"} onClick=${St} />
    </div>
  <//>`}function vt({a:o,next:e,when:i,s:n}){if(o)return s`<button class="card fx-live tap" onClick=${st}>
    <span class="fx-live-dot"></span>
    <span class="row-main"><span class="row-title">${o.name}</span><span class="row-sub">In progress · <${ot} start=${o.start} /></span></span>
    <span class="btn btn-primary sm">Resume</span>
  </button>`;let a=K()&&!n.bot?.blocked&&!(E(n.profile)!=null&&E(n.profile)<18)&&!!n.bot?.agreedAt;return s`<div class="card fx-hero">
    <span class="fx-hero-k">${e?i:"Ready when you are"}</span>
    <b>${e?e.name:"Start a workout"}</b>
    <span class="fx-hero-s">${e?`${d(e.ex.length,"exercise")} · ${e.ex.slice(0,3).map(r=>W(r.x,n).n).join(", ")}${e.ex.length>3?"…":""}`:"Add exercises as you go, or pick a routine."}</span>
    <div class="fx-hero-btns">
      <button class="btn fx-hero-btn" onClick=${()=>b(e)}>Start Workout</button>
      ${a&&s`<button class="btn fx-hero-btn renu" onClick=${()=>$t()}>${u.sparkle()} Build With Renu</button>`}
    </div>
  </div>`}function St(){m(o=>s`<${k} title="Goals & Habits" left=${s`<button class="link" onClick=${()=>at()}>New</button>`} right=${s`<button class="link b" onClick=${o}>Done</button>`} />
    <div class="sheet-body"><${xt} /></div>`,{tall:!0})}function xt(){let[o,e]=g(x());return y(()=>C(e),[]),s`<${nt} s=${o} />`}export{Kt as Fitness};
