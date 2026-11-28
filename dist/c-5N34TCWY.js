import{a as Q,b as B,c,d as p,e as S,f as V,g as Y,h as R,i as Z,k as _}from"./c-NYS3AXC5.js";import{a as X,b as v,d as j,e as q,f as x,h as z,i as J,j as K,m as k,n as M,o as O}from"./c-CZEZ5VF6.js";import{n as P,o as U}from"./c-BRQW2Q6I.js";import"./c-ZIC6HEM2.js";import"./c-SXFVOXCF.js";import"./c-K5WHGLRQ.js";import"./c-ZOS7S745.js";import"./c-2YYNJWC4.js";import"./c-7BQXAOSQ.js";import"./c-7J5BLFQR.js";import{n as L}from"./c-SDXQNI4O.js";import"./c-QEBLP6XR.js";import"./c-YJQ2UKYE.js";import{Ba as A,Ca as G,Da as l,Ha as u,Ka as $,La as H,O as I,Q as N,S as h,T as g,Ua as F,W as D,b as f,c as w,f as o,wa as T}from"./c-ZL34QBAF.js";function W(){let[t,e]=f(h());return w(()=>g(e),[]),t}function tt(){u(t=>o`<${nt} close=${t} />`,{tall:!0})}function nt({close:t}){let e=W(),n=Date.now(),s=S(e,n);return o`
    <${$} title="This week" right=${o`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body">
      <div class="card fx-week">
        <${V} days=${s.days} />
        <${Y} items=${[{n:s.list.length,l:s.list.length===1?"workout":"workouts"},{n:s.sets,l:"sets"},{n:s.mins,l:s.mins===1?"minute":"minutes"},{n:B(s.volume),l:"lifted"}]} />
      </div>
      ${s.streak>0&&o`<p class="muted center">🔥 ${c(s.streak,"week")} in a row with a workout</p>`}
      <div class="card list mt12">
        ${s.list.length?[...s.list].sort((i,r)=>r.start-i.start).map(i=>o`<${R} key=${i.id} w=${i} s=${e} now=${n} onClick=${()=>ot(i.id)} />`):o`<div class="row"><span class="row-main"><span class="row-sub">No workouts yet this week.</span></span></div>`}
      </div>
    </div>`}function st(){u(t=>o`<${it} close=${t} />`,{tall:!0})}function it({close:t}){let e=W(),n=Date.now(),s=x(e);return o`<${$} title="History" right=${o`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body"><div class="card list">
      ${s.length?s.map(i=>o`<${R} key=${i.id} w=${i} s=${e} now=${n} onClick=${()=>ot(i.id)} />`):o`<div class="row"><span class="row-main"><span class="row-sub">Finished workouts show up here.</span></span></div>`}
    </div></div>`}function ot(t){u(e=>o`<${at} id=${t} close=${e} />`,{tall:!0})}function at({id:t,close:e}){let n=W(),s=n.fitness.workouts.find(a=>a.id===t);if(!s)return null;let i=q(s,n),r={id:s.rid,name:s.name,ex:s.ex.map(a=>({x:a.x,sets:a.sets.length,reps:""}))},b=()=>L({title:"Delete workout",text:`Delete “${s.name}” from your history? Any bests set in it go too.`,confirm:"Delete workout",onConfirm:()=>{e(),D(a=>{a.fitness.workouts=a.fitness.workouts.filter(d=>d.id!==t)}),F("Workout deleted")}}),m=()=>{D(a=>{a.fitness.routines.push({id:N(),name:s.name,ex:r.ex})}),A(15),F("Saved as a routine")};return o`
    <${$} title=${s.name} right=${o`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body">
      <p class="muted center">${I(new Date(s.start),{weekday:"long",day:"numeric",month:"long",year:"numeric"})} · ${i.mins} min · ${c(i.sets,"set")}${i.volume?` · ${B(i.volume)}`:""}</p>
      ${s.ex.map((a,d)=>{let y=v(a.x,n);return o`<div class="card fx-wex" key=${d}>
          <div class="fx-wex-h"><${J} e=${y} /><b>${y.n}</b></div>
          ${a.sets.map((C,E)=>o`<div class="fx-wset ${C.pb?"pb":""}" key=${E}><span>${E+1}</span><span>${j(C,y.t)}</span>${C.pb&&o`<span class="pill sm fx-pb">Best</span>`}</div>`)}
        </div>`})}
      <button class="btn btn-primary block" disabled=${!!n.fitness.active} onClick=${()=>{e(),setTimeout(()=>k(r),350)}}>${l.refresh()} Do this workout again</button>
      ${!s.rid&&o`<button class="btn btn-tinted block" onClick=${m}>Save as a routine</button>`}
      <button class="btn btn-plain danger block" onClick=${b}>Delete workout</button>
    </div>`}function Ft({s:t}){let e=G(6e4),n=t.fitness,s=n.active,i=z(t),r=S(t,e),b=x(t)[0],m=t.goals.filter(d=>T(d,t).pct<1).length,a=o`<button class="icon-btn accent" aria-label="Start an empty workout" onClick=${()=>k()}>${l.plus()}</button>`;return o`<${H} title="Fitness" titleRight=${a}>
    <${rt} a=${s} next=${i} s=${t} />

    <div class="fx-tiles-grid">
      <${p} icon=${l.calendar()} color="#30D158" title="This week" value=${c(r.list.length,"workout")}
        sub=${r.streak?`🔥 ${c(r.streak,"week")} in a row`:`${r.sets} sets · ${r.mins} min`} onClick=${tt} />
      <${p} icon=${l.dumbbell()} color="#3B9BFF" title="Routines" value=${n.routines.length?`${n.routines.length} saved`:"None yet"}
        sub=${n.routines.length?i?`Next: ${i.name}`:"":"Pick a starter plan"} onClick=${n.routines.length?Z:_} />
      <${p} icon=${l.clock()} color="#FF9F0A" title="History" value=${c(n.workouts.length,"workout")}
        sub=${b?`Last: ${Q(b.start,e).toLowerCase()}`:"Nothing logged yet"} onClick=${st} />
      <${p} icon=${l.search()} color="#BF5AF2" title="Exercises" value=${String(X.length+n.custom.length)}
        sub="How-to and muscles" onClick=${K} />
      <${p} wide icon=${l.goals()} color="#FF375F" title="Goals & habits" value=${m?`${m} active`:"None yet"}
        sub=${m?"Tick off habits and track targets":"Set goals for 2027 or any date"} onClick=${lt} />
    </div>
  <//>`}function rt({a:t,next:e,s:n}){return t?o`<button class="card fx-live tap" onClick=${M}>
    <span class="fx-live-dot"></span>
    <span class="row-main"><span class="row-title">${t.name}</span><span class="row-sub">In progress · <${O} start=${t.start} /></span></span>
    <span class="btn btn-primary sm">Resume</span>
  </button>`:o`<button class="card fx-hero tap" onClick=${()=>k(e)}>
    <span class="fx-hero-k">${e?"Up next":"Ready when you are"}</span>
    <b>${e?e.name:"Start a workout"}</b>
    <span class="fx-hero-s">${e?`${c(e.ex.length,"exercise")} · ${e.ex.slice(0,3).map(s=>v(s.x,n).n).join(", ")}${e.ex.length>3?"…":""}`:"Add exercises as you go, or pick a routine."}</span>
    <span class="btn fx-hero-btn">${l.plus()} Start</span>
  </button>`}function lt(){u(t=>o`<${$} title="Goals & habits" left=${o`<button class="link" onClick=${()=>U()}>New</button>`} right=${o`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body"><${ct} /></div>`,{tall:!0})}function ct(){let[t,e]=f(h());return w(()=>g(e),[]),o`<${P} s=${t} />`}export{Ft as Fitness};
