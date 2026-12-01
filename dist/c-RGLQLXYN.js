import{a as _,c as tt}from"./c-RKWEJCQI.js";import{a as J,b as K,f as b,g as M,h as Q}from"./c-MGHEUJM3.js";import{a as V,b as W,c,d as $,e as S,f as Y,g as Z,i as R}from"./c-ER3E7KIT.js";import"./c-XG55MZZ3.js";import{e as U,f as x,l as X,o as j,p as y,u as q}from"./c-M6N4V5QE.js";import{k as z,l as O}from"./c-XCSBILT7.js";import"./c-KU6P3FJ2.js";import"./c-I4BQ5F2M.js";import"./c-RWSITPUQ.js";import"./c-G3RPJA6C.js";import"./c-KMOE27D3.js";import"./c-IH7QN5BG.js";import"./c-SIV2EWS6.js";import"./c-F3AIC4OF.js";import"./c-ETAHCEYS.js";import"./c-2D3BTUQB.js";import{m as L}from"./c-5SFIYHNO.js";import"./c-HMICKZE2.js";import"./c-FZ7FCHZU.js";import{Ba as N,Ca as P,Da as l,Ha as p,Ka as m,La as G,O as A,Q as T,S as g,T as v,Ua as F,W as D,Xa as H,b as h,c as w,f as e,wa as I}from"./c-ODXY7OLM.js";function B(){let[t,o]=h(g());return w(()=>v(o),[]),t}function st(){p(t=>e`<${it} close=${t} />`,{tall:!0})}function it({close:t}){let o=B(),n=Date.now(),s=S(o,n);return e`
    <${m} title="This week" right=${e`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body">
      <div class="card fx-week">
        <${Y} days=${s.days} />
        <${Z} items=${[{n:s.list.length,l:s.list.length===1?"workout":"workouts"},{n:s.sets,l:"sets"},{n:s.mins,l:s.mins===1?"minute":"minutes"},{n:W(s.volume),l:"lifted"}]} />
      </div>
      ${s.streak>0&&e`<p class="muted center">${c(s.streak,"week")} in a row with a workout</p>`}
      <div class="card list mt12">
        ${s.list.length?[...s.list].sort((i,a)=>a.start-i.start).map(i=>e`<${R} key=${i.id} w=${i} s=${o} now=${n} onClick=${()=>et(i.id)} />`):e`<div class="row"><span class="row-main"><span class="row-sub">No workouts yet this week.</span></span></div>`}
      </div>
    </div>`}function ot(){p(t=>e`<${rt} close=${t} />`,{tall:!0})}function rt({close:t}){let o=B(),n=Date.now(),s=y(o);return e`<${m} title="History" right=${e`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body"><div class="card list">
      ${s.length?s.map(i=>e`<${R} key=${i.id} w=${i} s=${o} now=${n} onClick=${()=>et(i.id)} />`):e`<div class="row"><span class="row-main"><span class="row-sub">Finished workouts show up here.</span></span></div>`}
    </div></div>`}function et(t){p(o=>e`<${at} id=${t} close=${o} />`,{tall:!0})}function at({id:t,close:o}){let n=B(),s=n.fitness.workouts.find(r=>r.id===t);if(!s)return null;let i=j(s,n),a={id:s.rid,name:s.name,ex:s.ex.map(r=>({x:r.x,sets:r.sets.length,reps:""}))},f=()=>L({title:"Delete workout",text:`Delete “${s.name}” from your history? Any bests set in it go too.`,confirm:"Delete Workout",onConfirm:()=>{o(),D(r=>{r.fitness.workouts=r.fitness.workouts.filter(k=>k.id!==t)}),F("Workout deleted")}}),d=()=>{D(r=>{r.fitness.routines.push({id:T(),name:s.name,ex:a.ex})}),N(15),F("Saved as a routine")};return e`
    <${m} title=${s.name} right=${e`<button class="link b" onClick=${o}>Done</button>`} />
    <div class="sheet-body">
      <p class="muted center">${A(new Date(s.start),{weekday:"long",day:"numeric",month:"long",year:"numeric"})} · ${i.mins} min · ${c(i.sets,"set")}${i.volume?` · ${W(i.volume)}`:""}</p>
      ${s.ex.map((r,k)=>{let u=x(r.x,n);return e`<div class="card fx-wex" key=${k}>
          <div class="fx-wex-h"><${J} e=${u} /><b>${u.n}</b></div>
          ${r.sets.map((C,E)=>e`<div class="fx-wset ${C.pb?"pb":""}" key=${E}><span>${E+1}</span><span>${X(C,u.t)}</span>${C.pb&&e`<span class="pill sm fx-pb">Best</span>`}</div>`)}
        </div>`})}
      <button class="btn btn-primary block" disabled=${!!n.fitness.active} onClick=${()=>{o(),setTimeout(()=>b(a),350)}}>${l.refresh()} Do This Workout Again</button>
      ${!s.rid&&e`<button class="btn btn-tinted block" onClick=${d}>Save as a Routine</button>`}
      <button class="btn btn-plain danger block" onClick=${f}>Delete Workout</button>
    </div>`}var lt=H(()=>import("./c-YTNYGIVO.js"),"openFitnessProgress");function Rt({s:t}){let o=P(6e4),n=t.fitness,s=n.active,i=q(t),a=S(t,o),f=y(t)[0],d=t.goals.filter(u=>I(u,t).pct<1).length,r=n.workouts.filter(u=>u.start>o-30*864e5).length,k=e`<button class="icon-btn accent" aria-label="Start an empty workout" onClick=${()=>b()}>${l.plus()}</button>`;return e`<${G} title="Fitness" titleRight=${k}>
    <${ct} a=${s} next=${i} s=${t} />

    <div class="fx-tiles-grid">
      <${$} icon=${l.calendar()} color="#30D158" title="This week" value=${c(a.list.length,"workout")}
        sub=${a.streak?`${c(a.streak,"week")} in a row`:`${a.sets} sets · ${a.mins} min`} onClick=${st} />
      <${$} icon=${l.dumbbell()} color="#3B9BFF" title="Routines" value=${n.routines.length?`${n.routines.length} saved`:"None yet"}
        sub=${n.routines.length?i?`Next: ${i.name}`:"":"Pick a starter plan"} onClick=${n.routines.length?_:tt} />
      <${$} icon=${l.clock()} color="#FF9F0A" title="History" value=${c(n.workouts.length,"workout")}
        sub=${f?`Last: ${V(f.start,o).toLowerCase()}`:"Nothing logged yet"} onClick=${ot} />
      <${$} icon=${l.search()} color="#BF5AF2" title="Exercises" value=${String(U.length+n.custom.length)}
        sub="How-to and muscles" onClick=${K} />
      <${$} icon=${l.progress()} color="#FFD60A" title="Progress" value=${c(r,"workout")}
        sub="last 30 days · charts" onClick=${lt} />
      <${$} icon=${l.goals()} color="#FF375F" title="Goals & habits" value=${d?`${d} active`:"None yet"}
        sub=${d?"Tick off habits and track targets":"Set goals for 2027 or any date"} onClick=${ut} />
    </div>
  <//>`}function ct({a:t,next:o,s:n}){return t?e`<button class="card fx-live tap" onClick=${M}>
    <span class="fx-live-dot"></span>
    <span class="row-main"><span class="row-title">${t.name}</span><span class="row-sub">In progress · <${Q} start=${t.start} /></span></span>
    <span class="btn btn-primary sm">Resume</span>
  </button>`:e`<button class="card fx-hero tap" onClick=${()=>b(o)}>
    <span class="fx-hero-k">${o?"Up next":"Ready when you are"}</span>
    <b>${o?o.name:"Start a workout"}</b>
    <span class="fx-hero-s">${o?`${c(o.ex.length,"exercise")} · ${o.ex.slice(0,3).map(s=>x(s.x,n).n).join(", ")}${o.ex.length>3?"…":""}`:"Add exercises as you go, or pick a routine."}</span>
    <span class="btn fx-hero-btn">Start Workout</span>
  </button>`}function ut(){p(t=>e`<${m} title="Goals & habits" left=${e`<button class="link" onClick=${()=>O()}>New</button>`} right=${e`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body"><${$t} /></div>`,{tall:!0})}function $t(){let[t,o]=h(g());return w(()=>v(o),[]),e`<${z} s=${t} />`}export{Rt as Fitness};
