import{a as D,b as V,g as et,i as ot,j as st,k as nt,m as it,n as at}from"./c-2ROSPIN7.js";import{a as rt,c as lt}from"./c-LJ3OMHRS.js";import{a as z,b as J,e as w,f as K,g as Q}from"./c-KUBRA6NW.js";import{a as Y,b as B,c,d as u,e as F,f as Z,g as _,i as tt}from"./c-HQSULG56.js";import{e as M,f as x,j as X,l as j,m as C,r as q}from"./c-TEI7SCNU.js";import{n as U,o as O}from"./c-LJQI6IGK.js";import"./c-K4YT4OF2.js";import"./c-FAXRGB2S.js";import"./c-JEPY6WTP.js";import"./c-BBPTH26P.js";import"./c-RVYGWF2L.js";import"./c-FVAYAPZB.js";import"./c-XO2FV4ED.js";import{n as P}from"./c-BT3WJYJV.js";import"./c-JBLDUFEF.js";import"./c-RF73FBG5.js";import{Ba as G,Ca as H,Da as l,Ha as d,Ka as m,La as L,N as T,O as A,Q as I,S,T as y,Ua as W,W as R,b as g,c as v,f as n,wa as N}from"./c-6F62DJ77.js";var ct=(t,o)=>[...t.map(s=>({w:s,at:s.start})),...o.map(s=>({c:s,at:s.start}))].sort((s,e)=>e.at-s.at),$t=({x:t,s:o,now:s})=>t.w?n`<${tt} key=${t.w.id} w=${t.w} s=${o} now=${s} onClick=${()=>bt(t.w.id)} />`:n`<${it} key=${t.c.id} c=${t.c} U=${D(o)} now=${s} onClick=${()=>at(t.c.id)} />`;function E(){let[t,o]=g(S());return v(()=>y(o),[]),t}function ut(){d(t=>n`<${kt} close=${t} />`,{tall:!0})}function kt({close:t}){let o=E(),s=Date.now(),e=F(o,s);return n`
    <${m} title="This week" right=${n`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body">
      <div class="card fx-week">
        <${Z} days=${e.days} />
        <${_} items=${[{n:e.list.length+e.cardio.length,l:e.list.length+e.cardio.length===1?"session":"sessions"},{n:e.sets,l:"sets"},{n:e.mins,l:e.mins===1?"minute":"minutes"},{n:B(e.volume),l:"lifted"}]} />
      </div>
      ${e.streak>0&&n`<p class="muted center">🔥 ${c(e.streak,"week")} in a row with a workout</p>`}
      <div class="card list mt12">
        ${e.list.length+e.cardio.length?ct(e.list,e.cardio).map(i=>n`<${$t} key=${i.w?.id||i.c.id} x=${i} s=${o} now=${s} />`):n`<div class="row"><span class="row-main"><span class="row-sub">No workouts yet this week.</span></span></div>`}
      </div>
    </div>`}function pt(){d(t=>n`<${ft} close=${t} />`,{tall:!0})}function ft({close:t}){let o=E(),s=Date.now(),e=ct(C(o),st(o));return n`<${m} title="History" right=${n`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body"><div class="card list">
      ${e.length?e.map(i=>n`<${$t} key=${i.w?.id||i.c.id} x=${i} s=${o} now=${s} />`):n`<div class="row"><span class="row-main"><span class="row-sub">Finished workouts show up here.</span></span></div>`}
    </div></div>`}function bt(t){d(o=>n`<${wt} id=${t} close=${o} />`,{tall:!0})}function wt({id:t,close:o}){let s=E(),e=s.fitness.workouts.find(a=>a.id===t);if(!e)return null;let i=j(e,s),r={id:e.rid,name:e.name,ex:e.ex.map(a=>({x:a.x,sets:a.sets.length,reps:""}))},h=()=>P({title:"Delete workout",text:`Delete “${e.name}” from your history? Any bests set in it go too.`,confirm:"Delete workout",onConfirm:()=>{o(),R(a=>{a.fitness.workouts=a.fitness.workouts.filter($=>$.id!==t)}),W("Workout deleted")}}),k=()=>{R(a=>{a.fitness.routines.push({id:I(),name:e.name,ex:r.ex})}),G(15),W("Saved as a routine")};return n`
    <${m} title=${e.name} right=${n`<button class="link b" onClick=${o}>Done</button>`} />
    <div class="sheet-body">
      <p class="muted center">${A(new Date(e.start),{weekday:"long",day:"numeric",month:"long",year:"numeric"})} · ${i.mins} min · ${c(i.sets,"set")}${i.volume?` · ${B(i.volume)}`:""}</p>
      ${e.ex.map((a,$)=>{let f=x(a.x,s);return n`<div class="card fx-wex" key=${$}>
          <div class="fx-wex-h"><${z} e=${f} /><b>${f.n}</b></div>
          ${a.sets.map((b,p)=>n`<div class="fx-wset ${b.pb?"pb":""}" key=${p}><span>${p+1}</span><span>${X(b,f.t)}</span>${b.pb&&n`<span class="pill sm fx-pb">Best</span>`}</div>`)}
        </div>`})}
      <button class="btn btn-primary block" disabled=${!!s.fitness.active} onClick=${()=>{o(),setTimeout(()=>w(r),350)}}>${l.refresh()} Do this workout again</button>
      ${!e.rid&&n`<button class="btn btn-tinted block" onClick=${k}>Save as a routine</button>`}
      <button class="btn btn-plain danger block" onClick=${h}>Delete workout</button>
    </div>`}function Xt({s:t}){let o=H(6e4),s=t.fitness,e=s.active,i=q(t),r=F(t,o),h=C(t)[0],k=t.goals.filter(p=>N(p,t).pct<1).length,a=D(t),$=nt(t,T(new Date(o)).getTime()),f=$.reduce((p,dt)=>p+dt.m,0),b=n`<button class="icon-btn accent" aria-label="Start an empty workout" onClick=${()=>w()}>${l.plus()}</button>`;return n`<${L} title="Fitness" titleRight=${b}>
    <${ht} a=${e} next=${i} s=${t} />
    <${ot} s=${t} />

    <div class="fx-tiles-grid">
      <${u} icon=${l.calendar()} color="#30D158" title="This week" value=${c(r.list.length+r.cardio.length,r.cardio.length&&!r.list.length?"session":"workout")}
        sub=${r.streak?`🔥 ${c(r.streak,"week")} in a row`:`${r.sets} sets · ${r.mins} min`} onClick=${ut} />
      <${u} icon=${l.dumbbell()} color="#3B9BFF" title="Routines" value=${s.routines.length?`${s.routines.length} saved`:"None yet"}
        sub=${s.routines.length?i?`Next: ${i.name}`:"":"Pick a starter plan"} onClick=${s.routines.length?rt:lt} />
      <${u} icon=${l.clock()} color="#FF9F0A" title="History" value=${c(s.workouts.length,"workout")}
        sub=${h?`Last: ${Y(h.start,o).toLowerCase()}`:"Nothing logged yet"} onClick=${pt} />
      <${u} icon=${l.search()} color="#BF5AF2" title="Exercises" value=${String(M.length+s.custom.length)}
        sub="How-to and muscles" onClick=${J} />
      <${u} icon=${l.route()} color="#5AC8FA" title="Cardio" value=${$.length?`${V(f,a)} ${a.l}`:(t.fitness.cardio||[]).length?c(t.fitness.cardio.length,"session"):"None yet"}
        sub=${$.length?"this week":"Runs, walks and rides"} onClick=${et} />
      <${u} icon=${l.goals()} color="#FF375F" title="Goals & habits" value=${k?`${k} active`:"None yet"}
        sub=${k?"Tick off habits and track targets":"Set goals for 2027 or any date"} onClick=${gt} />
    </div>
  <//>`}function ht({a:t,next:o,s}){return t?n`<button class="card fx-live tap" onClick=${K}>
    <span class="fx-live-dot"></span>
    <span class="row-main"><span class="row-title">${t.name}</span><span class="row-sub">In progress · <${Q} start=${t.start} /></span></span>
    <span class="btn btn-primary sm">Resume</span>
  </button>`:n`<button class="card fx-hero tap" onClick=${()=>w(o)}>
    <span class="fx-hero-k">${o?"Up next":"Ready when you are"}</span>
    <b>${o?o.name:"Start a workout"}</b>
    <span class="fx-hero-s">${o?`${c(o.ex.length,"exercise")} · ${o.ex.slice(0,3).map(e=>x(e.x,s).n).join(", ")}${o.ex.length>3?"…":""}`:"Add exercises as you go, or pick a routine."}</span>
    <span class="btn fx-hero-btn">${l.plus()} Start</span>
  </button>`}function gt(){d(t=>n`<${m} title="Goals & habits" left=${n`<button class="link" onClick=${()=>O()}>New</button>`} right=${n`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body"><${vt} /></div>`,{tall:!0})}function vt(){let[t,o]=g(S());return v(()=>y(o),[]),n`<${U} s=${t} />`}export{Xt as Fitness};
