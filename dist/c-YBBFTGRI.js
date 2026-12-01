import{a as ot}from"./c-GDK6LKOT.js";import{a as N,b as I,c as O,d as Q,f as A,g as st,j as et,l as R,m as V,o as nt,q as _,r as H,s as at}from"./c-2RLH57TW.js";import{m as B}from"./c-AN22LMYZ.js";import{Ba as m,Ca as U,Da as x,Ha as y,Ia as G,Ka as S,Ma as tt,O as q,Oa as M,Q as T,Qa as L,S as w,T as j,Ua as F,W as v,b as D,c as P,e as Z,f as i}from"./c-NYFOZZJ6.js";var it=t=>t.toLowerCase().replace(/[^a-z0-9]+/g," ").trim();function lt(t){let[e,n]=D(""),[a,o]=D("all"),r=I.find(l=>l.id===a),u=it(e).split(" ").filter(Boolean),c=st(t).filter(l=>{if(r&&!r.m.includes(l.m))return!1;if(!u.length)return!0;let p=it(`${l.n} ${N[l.m]} ${O[l.eq]}`);return u.every($=>p.includes($))}).sort((l,p)=>l.n.localeCompare(p.n)),s=i`
    <div class="card search"><span class="search-ic">${x.search()}</span><input placeholder="Search exercises" autocapitalize="none" autocorrect="off" spellcheck="false" value=${e} onInput=${l=>n(l.target.value)} /></div>
    <div class="chip-row fx-groups">${[{id:"all",label:"All"},...I].map(l=>i`<button key=${l.id} class="chip ${a===l.id?"on":""}" onClick=${()=>{m(),o(l.id)}}>${l.label}</button>`)}</div>`;return{list:c,bar:s,plain:!u.length&&a==="all"}}var ct=t=>`${N[t.m]} · ${O[t.eq]}`,Y=()=>i`<span class="row-ic tinted fx-ex-ic" style="--c:#AEB6C6">${x.dumbbell()}</span>`;function Nt(){y(t=>i`<${mt} close=${t} />`,{tall:!0})}function mt({close:t}){let e=w(),{list:n,bar:a}=lt(e);return i`
    <${S} title="Exercises" left=${i`<button class="link" onClick=${()=>rt()}>New</button>`} right=${i`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body">
      ${a}
      <div class="card list mt8">
        ${n.length?n.map(o=>i`<button class="row tap" key=${o.id} onClick=${()=>z(o.id)}>
          <${Y} e=${o} /><span class="row-main"><span class="row-title">${o.n}</span><span class="row-sub">${ct(o)}</span></span><span class="row-chev">${x.chevron()}</span>
        </button>`):i`<div class="row"><span class="row-main"><span class="row-sub">Nothing matches. Tap New to add your own exercise.</span></span></div>`}
      </div>
      <p class="tiny muted center">${n.length} exercise${n.length===1?"":"s"}</p>
    </div>`}function z(t){y(e=>i`<${bt} id=${t} close=${e} />`,{tall:!0})}function bt({id:t,close:e}){let n=w(),a=A(t,n),o=at(n,t),r=H(n,t),u=t.startsWith("c_"),c=()=>{e(),v(s=>{s.fitness.custom=s.fitness.custom.filter(l=>l.id!==t)}),F("Exercise deleted")};return i`
    <${S} title=${a.n} right=${i`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body">
      <div class="card fx-map"><${ot} primary=${a.m} secondary=${a.s} />
        <div class="fx-tags"><span class="pill">${N[a.m]}</span>${a.s.map(s=>i`<span class="pill muted" key=${s}>${N[s]}</span>`)}<span class="pill muted">${O[a.eq]}</span></div>
      </div>
      ${a.how?.length>0&&i`<${M} header="How to do it"><ol class="fx-how">${a.how.map((s,l)=>i`<li key=${l}>${s}</li>`)}</ol><//>`}
      <${M} header="Your record" footer=${o.length?"":"Log this exercise in a workout and your bests show up here."}>
        <div class="row"><span class="row-main"><span class="row-title">Best set</span></span><span class="row-detail">${r?R(r.set,a.t):"–"}</span></div>
        <div class="row"><span class="row-main"><span class="row-title">Times done</span></span><span class="row-detail">${o.length}</span></div>
      <//>
      ${o.length>0&&i`<${M} header="History">
        ${o.slice(0,12).map(s=>i`<div class="row" key=${s.at}><span class="row-main"><span class="row-title">${R(s.top,a.t)}${s.pb?i`<span class="pb-tag">Best</span>`:""}</span>
          <span class="row-sub">${q(new Date(s.at))} · ${s.sets} set${s.sets===1?"":"s"}</span></span></div>`)}
      <//>`}
      ${u&&i`<button class="btn btn-plain danger block" onClick=${c}>Delete This Exercise</button>`}
    </div>`}function K(t,{title:e="Add exercises",single:n=!1}={}){y(a=>i`<${xt} title=${e} single=${n} close=${a} onPick=${t} />`,{tall:!0})}function ht(t,e=6){let n=[],a=o=>{!n.includes(o)&&n.length<e&&n.push(o)};return[...t.fitness?.workouts||[]].sort((o,r)=>r.start-o.start).forEach(o=>o.ex.forEach(r=>a(r.x))),n.length||(t.fitness?.routines||[]).forEach(o=>o.ex.forEach(r=>a(r.x))),n}function xt({title:t,single:e,close:n,onPick:a}){let o=w(),{list:r,bar:u,plain:c}=lt(o),[s,l]=D([]),p=d=>{if(m(),e){n(),a([d]);return}l(s.includes(d)?s.filter(C=>C!==d):[...s,d])},$=()=>{m(12),n(),a(s)},g=d=>i`<button class="row tap ${s.includes(d.id)?"fx-sel":""}" key=${d.id} onClick=${()=>p(d.id)}>
    <${Y} e=${d} /><span class="row-main"><span class="row-title">${d.n}</span><span class="row-sub">${ct(d)}</span></span>
    ${!e&&i`<span class="fx-check ${s.includes(d.id)?"on":""}">${s.includes(d.id)?s.indexOf(d.id)+1:""}</span>`}
  </button>`,b;if(!r.length)b=i`<div class="card list mt8"><div class="row"><span class="row-main"><span class="row-sub">Nothing matches. You can make your own exercise below.</span></span></div></div>`;else if(c){let d=ht(o).map(f=>r.find(k=>k.id===f)).filter(Boolean),C=[...I.map(f=>({...f,ex:r.filter(k=>f.m.includes(k.m))})),{id:"other",label:"Other",ex:r.filter(f=>!I.some(k=>k.m.includes(f.m)))}].filter(f=>f.ex.length);b=i`
      ${d.length>0&&i`<${M} header="Recent">${d.map(g)}<//>`}
      ${C.map(f=>i`<${M} key=${f.id} header=${f.label}>${f.ex.map(g)}<//>`)}`}else b=i`<div class="card list mt8">${r.map(g)}</div>`;return i`
    <${S} title=${t} left=${i`<button class="link" onClick=${n}>Cancel</button>`} />
    <div class="sheet-body ${s.length?"fx-pick-room":""}">
      ${u}
      ${b}
      <button class="btn btn-plain block" onClick=${()=>rt(d=>e?(n(),a([d])):l([...s,d]))}>${x.plus()} Make Your Own Exercise</button>
    </div>
    ${!e&&s.length>0&&i`<div class="fx-pick-bar"><button class="btn btn-primary block big" onClick=${$}>${x.plus()} Add ${s.length} ${s.length===1?"exercise":"exercises"}</button></div>`}`}function rt(t){y(e=>i`<${gt} close=${e} onSaved=${t} />`,{tall:!0})}function gt({close:t,onSaved:e}){let[n,a]=D({n:"",m:"chest",eq:"machine",t:"w"}),o=c=>s=>a({...n,[c]:s.target.value}),r=n.n.trim().length>=2,u=()=>{if(!r)return;let c=`c_${T()}`;v(s=>{s.fitness.custom=[...s.fitness.custom,{id:c,n:n.n.trim().slice(0,40),m:n.m,s:[],eq:n.eq,t:n.t,how:[]}]}),m(15),F("Exercise added"),t(),e?.(c)};return i`
    <${S} title="New exercise" left=${i`<button class="link" onClick=${t}>Cancel</button>`} right=${i`<button class="link b" disabled=${!r} onClick=${u}>Save</button>`} />
    <div class="sheet-body">
      <${M}>
        <${L} label="Name"><input placeholder="e.g. Cable Y-raise" maxlength="40" value=${n.n} onInput=${o("n")} /><//>
        <${L} label="Muscle"><select value=${n.m} onChange=${o("m")}>${Object.entries(N).map(([c,s])=>i`<option value=${c}>${s}</option>`)}</select><//>
        <${L} label="Equipment"><select value=${n.eq} onChange=${o("eq")}>${Object.entries(O).map(([c,s])=>i`<option value=${c}>${s}</option>`)}</select><//>
      <//>
      <${M} header="How you log it">
        <div class="pad"><${tt} options=${Object.entries(Q).map(([c,s])=>({value:c,label:s.split(" ")[0]}))} value=${n.t} onChange=${c=>a({...n,t:c})} /></div>
        <p class="group-f">${Q[n.t]}${n.t==="b"?", with extra weight if you add some":n.t==="t"?", with weight if you hold some":""}.</p>
      <//>
    </div>`}function kt(t,e){let n=w(),a=n.fitness.active,o=a?.ex[t]?.sets[e];if(!o)return!1;let r=a.ex[t].x,u=A(r,n).t,c=u==="t"?"s":"r",s=_(n,r),l=s[e]||s[s.length-1],p=o.kg??l?.kg??(u==="w"?void 0:0),$=o[c]??(l?l[c]:void 0);if(u==="w"&&!(p>=0&&p!==void 0)||!$)return F(u==="t"?"Add the time first":u==="w"?"Add the weight and reps first":"Add the reps first"),!1;let g=H(n,r,a.start),b={kg:p,[c]:$},d=V(b,u),C=Math.max(0,...a.ex.flatMap(k=>k.x===r?k.sets.filter(E=>E.d&&!E.w&&E!==o).map(E=>V(E,u)):[])),f=!o.w&&g&&d>g.score&&d>C;return m(f?[20,40,30]:18),h(k=>{let E=k.ex[t].sets[e];Object.assign(E,b,{d:!0}),f&&(k.ex.forEach(X=>X.x===r&&X.sets.forEach($t=>delete $t.pb)),E.pb=!0),k.restEnd=W()+(w().fitness.rest||90)*1e3}),f&&F(`New best on ${A(r,n).n}: ${R(b,u)}`),!0}var W=()=>Date.now();function ut(){let[t,e]=D(w());return P(()=>j(e),[]),t}var h=t=>v(e=>{e.fitness.active&&t(e.fitness.active,e)});function Lt(t=null){let e=w();if(e.fitness.active){B({title:"Workout in progress",text:`You’ve already got “${e.fitness.active.name}” going. Finish or discard it first.`,confirm:"Open It",danger:!1,onConfirm:()=>setTimeout(pt,350)});return}m(15);let n=(t?.ex||[]).map(r=>({x:r.x,reps:r.reps||"",sets:Array.from({length:Math.max(1,r.sets||3)},()=>({}))})),a=new Date().getHours(),o=t?.name||(a<11?"Morning workout":a<17?"Afternoon workout":"Evening workout");v(r=>{r.fitness.active={id:T(),start:W(),name:o,rid:t?.id||null,note:"",ex:n}}),pt()}function pt(){y(t=>i`<${St} close=${t} />`,{tall:!0})}var dt=t=>{let e=Math.max(0,Math.floor(t/1e3)),n=Math.floor(e/3600),a=Math.floor(e%3600/60),o=String(e%60).padStart(2,"0");return n?`${n}:${String(a).padStart(2,"0")}:${o}`:`${a}:${o}`};function vt({start:t}){let e=U(1e3);return dt(e-t)}function wt({restEnd:t,rest:e}){let n=U(250),a=t?t-n:0,o=Z(0);if(P(()=>{t&&a<=0&&o.current!==t&&(o.current=t,m(300),h(c=>{delete c.restEnd}))},[a<=0,t]),!t||a<=0)return null;let r=Math.max(0,Math.min(1,a/(e*1e3))),u=c=>{m(),h(s=>{s.restEnd=Math.max(W()+1e3,(s.restEnd||W())+c*1e3)})};return i`<div class="fx-rest" role="timer" aria-live="off">
    <i style=${`width:${r*100}%`}></i>
    <button class="fx-rest-b" onClick=${()=>u(-15)}>−15</button>
    <span class="fx-rest-t"><small>Rest</small>${dt(a+999)}</span>
    <button class="fx-rest-b" onClick=${()=>u(15)}>+15</button>
    <button class="fx-rest-b skip" onClick=${()=>{m(),h(c=>{delete c.restEnd})}}>Skip</button>
  </div>`}function St({close:t}){let e=ut(),n=e.fitness.active;if(!n)return i`<${S} title="Workout" right=${i`<button class="link b" onClick=${t}>Done</button>`} /><div class="sheet-body"><p class="muted center pad">No workout in progress.</p></div>`;let a=n.ex.reduce((c,s)=>c+s.sets.filter(l=>l.d).length,0),o=()=>K(c=>{h(s=>{c.forEach(l=>s.ex.push({x:l,sets:[{},{},{}]}))})}),r=()=>B({title:"Discard workout",text:"Throw this workout away? Nothing from it will be saved.",confirm:"Discard Workout",onConfirm:()=>{G(),v(c=>{c.fitness.active=null}),F("Workout discarded")}}),u=()=>{let c=n.ex.reduce((l,p)=>l+p.sets.filter($=>!$.d).length,0);if(!a){B({title:"Nothing ticked yet",text:"Tick off at least one set to save this workout, or discard it.",confirm:"Discard Workout",onConfirm:()=>{G(),v(l=>{l.fitness.active=null})}});return}let s=()=>{let l=n.id;v(p=>{let $=p.fitness.active,{restEnd:g,...b}=$;p.fitness.workouts.push({...b,end:W(),ex:$.ex.map(({reps:d,...C})=>({...C,sets:C.sets.filter(f=>f.d)})).filter(d=>d.sets.length)}),p.fitness.active=null}),m(30),t(),setTimeout(()=>Et(l),380)};c?B({title:"Finish workout?",text:`${c} set${c===1?" isn’t":"s aren’t"} ticked. Unticked sets won’t be saved.`,confirm:"Finish",danger:!1,onConfirm:s}):s()};return i`
    <${S} title=${i`<span class="fx-clock"><${vt} start=${n.start} /></span>`}
      left=${i`<button class="link" aria-label="Minimise" onClick=${t}>Hide</button>`}
      right=${i`<button class="btn btn-primary sm fx-finish" onClick=${u}>Finish</button>`} />
    <div class="sheet-body fx-logger">
      <input class="fx-name" value=${n.name} maxlength="40" aria-label="Workout name" onChange=${c=>h(s=>{s.name=c.target.value.trim().slice(0,40)||s.name})} />
      <div class="fx-meta"><span>${q(new Date(n.start),{weekday:"long",day:"numeric",month:"long"})} · ${a} set${a===1?"":"s"} done</span>
        <button class="chip fx-rest-chip" aria-label="Rest time between sets, tap to change" onClick=${()=>{m();let c=[60,90,120,180],s=e.fitness.rest||90;v(l=>{l.fitness.rest=c[(c.indexOf(s)+1)%c.length]})}}>${x.clock()} Rest ${(e.fitness.rest||90)<120?`${e.fitness.rest||90} s`:`${(e.fitness.rest||90)/60} min`}</button></div>
      ${n.ex.map((c,s)=>i`<${yt} key=${`${c.x}-${s}`} e=${c} i=${s} s=${e} count=${n.ex.length} />`)}
      ${!n.ex.length&&i`<p class="muted center pad">Add your first exercise to get going.</p>`}
      <button class="btn btn-tinted block" onClick=${o}>${x.plus()} Add Exercises</button>
      <button class="btn btn-plain danger block" onClick=${r}>Discard Workout</button>
      <div class="fx-rest-space"></div>
    </div>
    <${wt} restEnd=${n.restEnd} rest=${e.fitness.rest||90} />`}function yt({e:t,i:e,s:n,count:a}){let o=A(t.x,n),r=_(n,t.x),u=o.t,c=()=>y(l=>i`
    <${S} title=${o.n} right=${i`<button class="link b" onClick=${l}>Close</button>`} />
    <div class="sheet-body"><div class="card list">
      <button class="row tap" onClick=${()=>{l(),setTimeout(()=>z(t.x),350)}}><span class="row-main"><span class="row-title">How to do it and history</span></span><span class="row-chev">${x.chevron()}</span></button>
      ${e>0&&i`<button class="row tap" onClick=${()=>{l(),h(p=>{let[$]=p.ex.splice(e,1);p.ex.splice(e-1,0,$)})}}><span class="row-main"><span class="row-title">Move up</span></span></button>`}
      ${e<a-1&&i`<button class="row tap" onClick=${()=>{l(),h(p=>{let[$]=p.ex.splice(e,1);p.ex.splice(e+1,0,$)})}}><span class="row-main"><span class="row-title">Move down</span></span></button>`}
      <button class="row tap" onClick=${()=>{l(),setTimeout(()=>K(p=>p[0]&&h($=>{$.ex[e]={x:p[0],sets:$.ex[e].sets.map(()=>({}))}}),{title:"Swap for",single:!0}),350)}}><span class="row-main"><span class="row-title">Swap exercise</span></span></button>
      <button class="row tap danger" onClick=${()=>{l(),h(p=>{p.ex.splice(e,1)})}}><span class="row-main"><span class="row-title">Remove from workout</span></span></button>
    </div></div>`),s=u==="t"?["kg","Secs"]:u==="b"?["+kg","Reps"]:["kg","Reps"];return i`<div class="card fx-ex">
    <div class="fx-ex-h">
      <button class="fx-ex-name" onClick=${()=>z(t.x)}><${Y} e=${o} /><span><b>${o.n}</b>${t.reps&&i`<small>Target ${t.reps}${/\d$/.test(t.reps)&&u!=="t"?" reps":""}</small>`}</span></button>
      <button class="icon-btn muted" aria-label="More" onClick=${c}>•••</button>
    </div>
    <div class="fx-grid fx-grid-h"><span>Set</span><span>Previous</span><span>${s[0]}</span><span>${s[1]}</span><span></span></div>
    ${t.sets.map((l,p)=>i`<${Ct} key=${p} x=${l} j=${p} i=${e} t=${u} prev=${r[p]||r[r.length-1]} />`)}
    <div class="fx-ex-f">
      <button class="link sm" onClick=${()=>{m(),h(l=>{let p=l.ex[e].sets,$=p[p.length-1]||{};p.push({kg:$.kg,r:void 0,s:void 0})})}}>${x.plus()} Add set</button>
      ${t.sets.length>1&&i`<button class="link sm muted" onClick=${()=>h(l=>{l.ex[e].sets.pop()})}>Remove set</button>`}
    </div>
  </div>`}var J=t=>{let e=parseFloat(String(t).replace(",","."));return Number.isFinite(e)&&e>=0?Math.min(e,9999):void 0};function Ct({x:t,j:e,i:n,t:a,prev:o}){let r=a==="t"?"s":"r",u=o?.kg!=null?et(o.kg):a==="w"?"0":"–",c=o?String(a==="t"?o.s||"":o.r||""):"",s=(p,$)=>h(g=>{let b=g.ex[n]?.sets[e];b&&($===void 0?delete b[p]:b[p]=$)}),l=()=>{let p=w().fitness.active?.ex[n]?.sets[e];if(p){if(p.d){m(),h($=>{let g=$.ex[n].sets[e];g.d=!1,delete g.pb});return}kt(n,e)}};return i`<div class="fx-grid fx-set ${t.d?"done":""} ${t.pb?"pb":""}">
    <span class="fx-setno" aria-label=${`Set ${e+1}`}>${e+1}</span>
    <span class="fx-prev">${o?R(o,a):"–"}</span>
    <input type="number" inputmode="decimal" step="any" enterkeyhint="next" placeholder=${u} value=${t.kg??""} aria-label=${a==="b"?"Extra weight in kg":"Weight in kg"}
      onChange=${p=>s("kg",J(p.target.value))} />
    <input type="number" inputmode=${"numeric"} step="1" enterkeyhint="done" placeholder=${c} value=${t[r]??""} aria-label=${a==="t"?"Seconds":"Reps"}
      onChange=${p=>s(r,J(p.target.value)!==void 0?Math.round(J(p.target.value)):void 0)} />
    <button class="fx-tick ${t.d?"on":""}" aria-pressed=${!!t.d} aria-label="Set done" onClick=${l}>${x.check()}</button>
  </div>`}function Et(t){y(e=>i`<${Mt} id=${t} close=${e} />`,{tall:!0})}function Mt({id:t,close:e}){let n=ut(),a=n.fitness.workouts.find(s=>s.id===t);if(!a)return null;let o=nt(a,n),r=a.ex.flatMap(s=>s.sets.filter(l=>l.pb).map(l=>({n:A(s.x,n).n,text:R(l,A(s.x,n).t)}))),u=n.fitness.workouts.length,c=()=>{v(s=>{s.fitness.routines.push({id:T(),name:a.name,ex:a.ex.map(l=>({x:l.x,sets:l.sets.filter(p=>!p.w).length||1,reps:""}))})}),F("Saved as a routine"),m(15)};return i`
    <${S} title="Workout done" right=${i`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body">
      <div class="fx-done"><div class="ready-ring fx-ring"><span>✓</span></div>
        <h2>${a.name}</h2><p class="muted">Workout number ${u}. Nice work.</p></div>
      <div class="tiles fx-tiles">
        <div class="tile"><span class="tile-k">Time</span><b>${o.mins}</b><span class="tile-u">minute${o.mins===1?"":"s"}</span></div>
        <div class="tile"><span class="tile-k">Sets</span><b>${o.sets}</b><span class="tile-u">done</span></div>
        <div class="tile"><span class="tile-k">Volume</span><b>${o.volume>=1e3?`${(o.volume/1e3).toFixed(1)}t`:Math.round(o.volume)}</b><span class="tile-u">${o.volume>=1e3?"tonnes lifted":"kg lifted"}</span></div>
      </div>
      ${r.length>0&&i`<div class="card list mt12">${r.map((s,l)=>i`<div class="row" key=${l}><span class="row-ic tinted" style="--c:#AEB6C6">${x.star()}</span>
        <span class="row-main"><span class="row-title">New best: ${s.n}</span><span class="row-sub">${s.text}</span></span></div>`)}</div>`}
      ${!a.rid&&i`<button class="btn btn-tinted block" onClick=${c}>Save as a Routine</button>`}
    </div>`}export{Y as a,Nt as b,z as c,K as d,Lt as e,pt as f,vt as g,Et as h};
