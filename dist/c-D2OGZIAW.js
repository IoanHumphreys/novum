/*r1*/
import{a as ut,d as $t,f as dt}from"./c-YLM2TKV2.js";import{a as rt,b as E,c as d,d as f,e as B,f as lt,g as ct,l as A}from"./c-ZT6YUVBW.js";import{a as ot,b as nt,e as b,f as at,g as it}from"./c-QLROWST6.js";import"./c-4YYR7Q7X.js";import{e as _,f as W,l as tt,o as et,p as P,u as st}from"./c-DFK4MEQ7.js";import"./c-YEKQNQPR.js";import{b as Q,f as V}from"./c-4MKKF55E.js";import"./c-RSJDQX5U.js";import"./c-MFVXXYFL.js";import"./c-6GMNSNCN.js";import"./c-6FYOREYG.js";import{g as Z}from"./c-H7XXK5PS.js";import"./c-TC6U2SZD.js";import"./c-VZC7CJNS.js";import"./c-AB2BU65F.js";import"./c-VIAVFUJH.js";import"./c-7UT2C2PS.js";import"./c-X6S4S5FH.js";import{n as X,o as j,p as q,q as J}from"./c-2QLDTSGM.js";import"./c-A42OVMQP.js";import"./c-UT5JBVZX.js";import"./c-UBOLS4GH.js";import"./c-FV74RV37.js";import"./c-6ZARIJDN.js";import{d as K}from"./c-EEVTOINR.js";import{m as z}from"./c-SL36EOFN.js";import"./c-T3QVEWKF.js";import"./c-JRTPDJQR.js";import"./c-NHFSODCF.js";import{Ca as D,Da as M,Ea as u,G as H,H as v,Ia as m,L as I,La as k,Ma as Y,N as S,P as L,Pa as F,R as x,S as C,V as w,Va as T,Ya as U,b as g,c as y,f as s,oa as N,xa as O}from"./c-ZR2N34PP.js";import"./c-SANQD2RH.js";function R(){let[o,e]=g(x());return y(()=>C(e),[]),o}function pt(){m(o=>s`<${bt} close=${o} />`,{tall:!0})}function bt({close:o}){let e=R(),i=Date.now(),n=B(e,i),a=X(e,i),r=J(e,i),l=e.fitness.routines.some(t=>t.days?.length),$=t=>{let c=I(new Date(i),v(t));return c===0?"Today":c===1?"Tomorrow":S(v(t),{weekday:"long"})};return s`
    <${k} title="This week" right=${s`<button class="link b" onClick=${o}>Done</button>`} />
    <div class="sheet-body">
      <div class="card fx-week">
        <${lt} days=${n.days} plan=${a} missed=${r} />
        <${ct} items=${[{n:n.list.length,l:n.list.length===1?"workout":"workouts"},{n:n.sets,l:"sets"},{n:n.mins,l:n.mins===1?"minute":"minutes"},{n:E(n.volume),l:"lifted"}]} />
      </div>
      ${n.streak>0&&s`<p class="muted center">${d(n.streak,"week")} in a row with a workout</p>`}
      ${e.fitness.routines.length>0&&s`<${F} header="Coming up"
        footer=${r.length?`Missed ${r.length===1?`${S(v(r[0].k),{weekday:"long"})}’s ${r[0].r.name}`:`${r.length} planned workouts`} this week? No stress. Pick it up when you can, or move it in your plan.`:a.length?l?"From the days you planned.":"Suggested from how often you usually train. Plan your own days to fix them.":l?"Nothing else planned this week.":"You’ve done your usual for this week."}>
        ${a.map(t=>s`<div class="row fx-up" key=${t.k+t.r.id}>
          <span class=${`row-ic ${t.planned?"tinted":"fx-up-sug"}`} style="--c:#30D158">${u.calendar()}</span>
          <span class="row-main"><span class="row-title">${t.r.name}</span><span class="row-sub">${$(t.k)}${t.planned?"":" · suggested"}</span></span>
          ${t.k===H(new Date(i))&&s`<button class="btn btn-tinted sm" disabled=${!!e.fitness.active} onClick=${()=>{o(),setTimeout(()=>b(t.r),350)}}>Start</button>`}
        </div>`)}
        <button class="row tap" onClick=${ht}><span class="row-main"><span class="row-title fx-up-plan">${u.pencil()} ${l?"Change Your Plan":"Plan Your Week"}</span></span><span class="row-chev">${u.chevron()}</span></button>
      <//>`}
      <${F} header="Done">
        ${n.list.length?[...n.list].sort((t,c)=>c.start-t.start).map(t=>s`<${A} key=${t.id} w=${t} s=${e} now=${i} onClick=${()=>kt(t.id)} />`):s`<div class="row"><span class="row-main"><span class="row-sub">No workouts yet this week.</span></span></div>`}
      <//>
    </div>`}function ht(){m(o=>s`<${wt} close=${o} />`,{tall:!0})}function wt({close:o}){let e=R(),i=(a,r)=>{D(6),w(l=>{let $=l.fitness.routines.find(c=>c.id===a);if(!$)return;let t=$.days||[];$.days=(t.includes(r)?t.filter(c=>c!==r):[...t,r]).sort()})},n=e.fitness.routines.some(a=>a.days?.length);return s`<${k} title="Plan your week" right=${s`<button class="link b" onClick=${o}>Done</button>`} />
    <div class="sheet-body">
      <p class="muted center sheet-intro">Tap the days you'll do each routine. They show in This week, with a reminder that morning if you want one (in Nudges).</p>
      ${e.fitness.routines.map(a=>s`<${F} key=${a.id} header=${a.name}>
        <div class="nudge-days">${"MTWTFSS".split("").map((r,l)=>s`<button key=${l} class=${`nudge-day ${a.days?.includes(l)?"on":""}`} aria-pressed=${!!a.days?.includes(l)}
          aria-label=${`${a.name} on ${["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"][l]}`} onClick=${()=>i(a.id,l)}>${r}</button>`)}</div>
      <//>`)}
      ${n&&s`<button class="fx-discard" onClick=${()=>{D(),w(a=>{a.fitness.routines.forEach(r=>{delete r.days})}),T("Plan cleared. This week goes back to suggestions")}}>Clear Plan</button>`}
    </div>`}function mt(){m(o=>s`<${gt} close=${o} />`,{tall:!0})}function gt({close:o}){let e=R(),i=Date.now(),n=P(e);return s`<${k} title="History" right=${s`<button class="link b" onClick=${o}>Done</button>`} />
    <div class="sheet-body"><div class="card list">
      ${n.length?n.map(a=>s`<${A} key=${a.id} w=${a} s=${e} now=${i} onClick=${()=>kt(a.id)} />`):s`<div class="row"><span class="row-main"><span class="row-sub">Finished workouts show up here.</span></span></div>`}
    </div></div>`}function kt(o){m(e=>s`<${yt} id=${o} close=${e} />`,{tall:!0})}function yt({id:o,close:e}){let i=R(),n=i.fitness.workouts.find(t=>t.id===o);if(!n)return null;let a=et(n,i),r={id:n.rid,name:n.name,ex:n.ex.map(t=>({x:t.x,sets:t.sets.length,reps:""}))},l=()=>z({title:"Delete workout",text:`Delete “${n.name}” from your history? Any bests set in it go too.`,confirm:"Delete Workout",onConfirm:()=>{e(),w(t=>{t.fitness.workouts=t.fitness.workouts.filter(c=>c.id!==o)}),T("Workout deleted")}}),$=()=>{w(t=>{t.fitness.routines.push({id:L(),name:n.name,ex:r.ex})}),D(15),T("Saved as a routine")};return s`
    <${k} title=${n.name} right=${s`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body">
      <p class="muted center">${S(new Date(n.start),{weekday:"long",day:"numeric",month:"long",year:"numeric"})} · ${a.mins} min · ${d(a.sets,"set")}${a.volume?` · ${E(a.volume)}`:""}</p>
      ${n.ex.map((t,c)=>{let h=W(t.x,i);return s`<div class="card fx-wex" key=${c}>
          <div class="fx-wex-h"><${ot} e=${h} /><b>${h.n}</b></div>
          ${t.sets.map((p,G)=>s`<div class="fx-wset ${p.pb?"pb":""}" key=${G}><span>${G+1}</span><span>${tt(p,h.t)}</span>${p.pb&&s`<span class="pill sm fx-pb">Best</span>`}</div>`)}
        </div>`})}
      <button class="btn btn-primary block" disabled=${!!i.fitness.active} onClick=${()=>{e(),setTimeout(()=>b(r),350)}}>${u.refresh()} Do This Workout Again</button>
      ${!n.rid&&s`<button class="btn btn-tinted block" onClick=${$}>Save as a Routine</button>`}
      <button class="btn btn-plain danger block" onClick=${l}>Delete Workout</button>
    </div>`}var vt=U(()=>import("./c-J26H75UY.js"),"openFitnessProgress");function jt({s:o}){let e=M(6e4),i=o.fitness,n=i.active,a=j(o,e),r=a?.r||st(o),l=B(o,e),$=P(o)[0],t=o.goals.filter(p=>O(p,o).pct<1).length,c=i.workouts.filter(p=>p.start>e-30*864e5).length,h=s`<div class="fx-title-btns"><${Z} s=${o} /><button class="icon-btn accent" aria-label="Start an empty workout" onClick=${()=>b()}>${u.plus()}</button></div>`;return s`<${Y} title="Fitness" titleRight=${h}>
    <${St} a=${n} next=${r} when=${a&&!a.today?q(a.k,e):"Up next"} s=${o} />

    <div class="fx-tiles-grid">
      <${f} icon=${u.calendar()} color="#30D158" title="This week" value=${d(l.list.length,"workout")}
        sub=${l.streak?`${d(l.streak,"week")} in a row`:`${l.sets} sets · ${l.mins} min`} onClick=${pt} />
      <${f} icon=${u.dumbbell()} color="#3B9BFF" title="Routines" value=${i.routines.length?`${i.routines.length} saved`:"None yet"}
        sub=${i.routines.length?r?`Next: ${r.name}`:"":"Pick a starter plan"} onClick=${i.routines.length?ut:$t} />
      <${f} icon=${u.clock()} color="#FF9F0A" title="History" value=${d(i.workouts.length,"workout")}
        sub=${$?`Last: ${rt($.start,e).toLowerCase()}`:"Nothing logged yet"} onClick=${mt} />
      <${f} icon=${u.search()} color="#BF5AF2" title="Exercises" value=${String(_.length+i.custom.length)}
        sub="How-to and muscles" onClick=${nt} />
      <${f} icon=${u.progress()} color="#FFD60A" title="Progress" value=${d(c,"workout")}
        sub="last 30 days · charts" onClick=${vt} />
      <${f} icon=${u.goals()} color="#FF375F" title="Goals & Habits" value=${t?`${t} active`:"None yet"}
        sub=${t?"Tick off habits and track targets":"Set goals for 2027 or any date"} onClick=${xt} />
    </div>
  <//>`}function St({a:o,next:e,when:i,s:n}){if(o)return s`<button class="card fx-live tap" onClick=${at}>
    <span class="fx-live-dot"></span>
    <span class="row-main"><span class="row-title">${o.name}</span><span class="row-sub">In progress · <${it} start=${o.start} /></span></span>
    <span class="btn btn-primary sm">Resume</span>
  </button>`;let a=K()&&!n.bot?.blocked&&!(N(n.profile)!=null&&N(n.profile)<18)&&!!n.bot?.agreedAt;return s`<div class="card fx-hero">
    <span class="fx-hero-k">${e?i:"Ready when you are"}</span>
    <b>${e?e.name:"Start a workout"}</b>
    <span class="fx-hero-s">${e?`${d(e.ex.length,"exercise")} · ${e.ex.slice(0,3).map(r=>W(r.x,n).n).join(", ")}${e.ex.length>3?"…":""}`:"Add exercises as you go, or pick a routine."}</span>
    <div class="fx-hero-btns">
      <button class="btn fx-hero-btn" onClick=${()=>b(e)}>Start Workout</button>
      ${a&&s`<button class="btn fx-hero-btn renu" onClick=${()=>dt()}>${u.sparkle()} Build With Renu</button>`}
    </div>
  </div>`}function xt(){m(o=>s`<${k} title="Goals & Habits" left=${s`<button class="link" onClick=${()=>V()}>New</button>`} right=${s`<button class="link b" onClick=${o}>Done</button>`} />
    <div class="sheet-body"><${Ct} /></div>`,{tall:!0})}function Ct(){let[o,e]=g(x());return y(()=>C(e),[]),s`<${Q} s=${o} />`}export{jt as Fitness};
