import{a as ct,c as $t}from"./c-DPZFB3RB.js";import{a as K,b as Q,e as w,f as V,g as Y}from"./c-MYQXGGSI.js";import{b as F,d as Z,i as st,k as nt,l as it,m as at,o as rt,p as lt}from"./c-IFLWDZMJ.js";import"./c-YKTUOORS.js";import{a as _,b as A,c,d as $,e as R,f as tt,g as ot,i as et}from"./c-HQSULG56.js";import{e as X,f as C,j,l as q,m as D,r as J}from"./c-TEI7SCNU.js";import{n as z,o as M}from"./c-55YHJRAP.js";import"./c-K4YT4OF2.js";import"./c-FAXRGB2S.js";import"./c-JEPY6WTP.js";import"./c-BBPTH26P.js";import"./c-RVYGWF2L.js";import"./c-FVAYAPZB.js";import"./c-XO2FV4ED.js";import{n as U}from"./c-BT3WJYJV.js";import"./c-JBLDUFEF.js";import"./c-RF73FBG5.js";import{Ba as G,Ca as H,Da as r,Ha as p,Ka as d,La as L,N as T,O as I,Q as N,S,T as x,Ua as B,W,Xa as O,b as v,c as y,f as n,wa as P}from"./c-6F62DJ77.js";var ut=(t,e)=>[...t.map(s=>({w:s,at:s.start})),...e.map(s=>({c:s,at:s.start}))].sort((s,o)=>o.at-s.at),pt=({x:t,s:e,now:s})=>t.w?n`<${et} key=${t.w.id} w=${t.w} s=${e} now=${s} onClick=${()=>ht(t.w.id)} />`:n`<${rt} key=${t.c.id} c=${t.c} U=${F(e)} now=${s} onClick=${()=>lt(t.c.id)} />`;function E(){let[t,e]=v(S());return y(()=>x(e),[]),t}function dt(){p(t=>n`<${bt} close=${t} />`,{tall:!0})}function bt({close:t}){let e=E(),s=Date.now(),o=R(e,s);return n`
    <${d} title="This week" right=${n`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body">
      <div class="card fx-week">
        <${tt} days=${o.days} />
        <${ot} items=${[{n:o.list.length+o.cardio.length,l:o.list.length+o.cardio.length===1?"session":"sessions"},{n:o.sets,l:"sets"},{n:o.mins,l:o.mins===1?"minute":"minutes"},{n:A(o.volume),l:"lifted"}]} />
      </div>
      ${o.streak>0&&n`<p class="muted center">🔥 ${c(o.streak,"week")} in a row with a workout</p>`}
      <div class="card list mt12">
        ${o.list.length+o.cardio.length?ut(o.list,o.cardio).map(i=>n`<${pt} key=${i.w?.id||i.c.id} x=${i} s=${e} now=${s} />`):n`<div class="row"><span class="row-main"><span class="row-sub">No workouts yet this week.</span></span></div>`}
      </div>
    </div>`}function mt(){p(t=>n`<${wt} close=${t} />`,{tall:!0})}function wt({close:t}){let e=E(),s=Date.now(),o=ut(D(e),it(e));return n`<${d} title="History" right=${n`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body"><div class="card list">
      ${o.length?o.map(i=>n`<${pt} key=${i.w?.id||i.c.id} x=${i} s=${e} now=${s} />`):n`<div class="row"><span class="row-main"><span class="row-sub">Finished workouts show up here.</span></span></div>`}
    </div></div>`}function ht(t){p(e=>n`<${gt} id=${t} close=${e} />`,{tall:!0})}function gt({id:t,close:e}){let s=E(),o=s.fitness.workouts.find(a=>a.id===t);if(!o)return null;let i=q(o,s),l={id:o.rid,name:o.name,ex:o.ex.map(a=>({x:a.x,sets:a.sets.length,reps:""}))},h=()=>U({title:"Delete workout",text:`Delete “${o.name}” from your history? Any bests set in it go too.`,confirm:"Delete workout",onConfirm:()=>{e(),W(a=>{a.fitness.workouts=a.fitness.workouts.filter(u=>u.id!==t)}),B("Workout deleted")}}),m=()=>{W(a=>{a.fitness.routines.push({id:N(),name:o.name,ex:l.ex})}),G(15),B("Saved as a routine")};return n`
    <${d} title=${o.name} right=${n`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body">
      <p class="muted center">${I(new Date(o.start),{weekday:"long",day:"numeric",month:"long",year:"numeric"})} · ${i.mins} min · ${c(i.sets,"set")}${i.volume?` · ${A(i.volume)}`:""}</p>
      ${o.ex.map((a,u)=>{let k=C(a.x,s);return n`<div class="card fx-wex" key=${u}>
          <div class="fx-wex-h"><${K} e=${k} /><b>${k.n}</b></div>
          ${a.sets.map((f,g)=>n`<div class="fx-wset ${f.pb?"pb":""}" key=${g}><span>${g+1}</span><span>${j(f,k.t)}</span>${f.pb&&n`<span class="pill sm fx-pb">Best</span>`}</div>`)}
        </div>`})}
      <button class="btn btn-primary block" disabled=${!!s.fitness.active} onClick=${()=>{e(),setTimeout(()=>w(l),350)}}>${r.refresh()} Do this workout again</button>
      ${!o.rid&&n`<button class="btn btn-tinted block" onClick=${m}>Save as a routine</button>`}
      <button class="btn btn-plain danger block" onClick=${h}>Delete workout</button>
    </div>`}var vt=O(()=>import("./c-UFCVVVYW.js"),"openFitnessProgress");function qt({s:t}){let e=H(6e4),s=t.fitness,o=s.active,i=J(t),l=R(t,e),h=D(t)[0],m=t.goals.filter(b=>P(b,t).pct<1).length,a=F(t),u=at(t,T(new Date(e)).getTime()),k=u.reduce((b,kt)=>b+kt.m,0),f=[...s.workouts,...s.cardio||[]].filter(b=>b.start>e-30*864e5).length,g=n`<button class="icon-btn accent" aria-label="Start an empty workout" onClick=${()=>w()}>${r.plus()}</button>`;return n`<${L} title="Fitness" titleRight=${g}>
    <${yt} a=${o} next=${i} s=${t} />
    <${nt} s=${t} />

    <div class="fx-tiles-grid">
      <${$} icon=${r.calendar()} color="#30D158" title="This week" value=${c(l.list.length+l.cardio.length,l.cardio.length&&!l.list.length?"session":"workout")}
        sub=${l.streak?`🔥 ${c(l.streak,"week")} in a row`:`${l.sets} sets · ${l.mins} min`} onClick=${dt} />
      <${$} icon=${r.dumbbell()} color="#3B9BFF" title="Routines" value=${s.routines.length?`${s.routines.length} saved`:"None yet"}
        sub=${s.routines.length?i?`Next: ${i.name}`:"":"Pick a starter plan"} onClick=${s.routines.length?ct:$t} />
      <${$} icon=${r.clock()} color="#FF9F0A" title="History" value=${c(s.workouts.length,"workout")}
        sub=${h?`Last: ${_(h.start,e).toLowerCase()}`:"Nothing logged yet"} onClick=${mt} />
      <${$} icon=${r.search()} color="#BF5AF2" title="Exercises" value=${String(X.length+s.custom.length)}
        sub="How-to and muscles" onClick=${Q} />
      <${$} icon=${r.route()} color="#5AC8FA" title="Cardio" value=${u.length?`${Z(k,a)} ${a.l}`:(t.fitness.cardio||[]).length?c(t.fitness.cardio.length,"session"):"None yet"}
        sub=${u.length?"this week":"Runs, walks and rides"} onClick=${st} />
      <${$} icon=${r.progress()} color="#FFD60A" title="Progress" value=${c(f,"session")}
        sub="last 30 days · charts" onClick=${vt} />
      <${$} wide icon=${r.goals()} color="#FF375F" title="Goals & habits" value=${m?`${m} active`:"None yet"}
        sub=${m?"Tick off habits and track targets":"Set goals for 2027 or any date"} onClick=${St} />
    </div>
  <//>`}function yt({a:t,next:e,s}){return t?n`<button class="card fx-live tap" onClick=${V}>
    <span class="fx-live-dot"></span>
    <span class="row-main"><span class="row-title">${t.name}</span><span class="row-sub">In progress · <${Y} start=${t.start} /></span></span>
    <span class="btn btn-primary sm">Resume</span>
  </button>`:n`<button class="card fx-hero tap" onClick=${()=>w(e)}>
    <span class="fx-hero-k">${e?"Up next":"Ready when you are"}</span>
    <b>${e?e.name:"Start a workout"}</b>
    <span class="fx-hero-s">${e?`${c(e.ex.length,"exercise")} · ${e.ex.slice(0,3).map(o=>C(o.x,s).n).join(", ")}${e.ex.length>3?"…":""}`:"Add exercises as you go, or pick a routine."}</span>
    <span class="btn fx-hero-btn">${r.plus()} Start</span>
  </button>`}function St(){p(t=>n`<${d} title="Goals & habits" left=${n`<button class="link" onClick=${()=>M()}>New</button>`} right=${n`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body"><${xt} /></div>`,{tall:!0})}function xt(){let[t,e]=v(S());return y(()=>x(e),[]),n`<${z} s=${t} />`}export{qt as Fitness};
