import{a as ot}from"./c-XG55MZZ3.js";import{a as R,b as T,c as O,d as Q,f as A,g as st,j as et,l as N,m as V,o as nt,q as _,r as H,s as at}from"./c-M6N4V5QE.js";import{m as I}from"./c-5SFIYHNO.js";import{Ba as m,Ca as U,Da as k,Ha as y,Ia as G,Ka as S,Ma as tt,O as q,Oa as M,Q as B,Qa as L,S as w,T as j,Ua as F,W as v,b as D,c as P,e as Z,f as i}from"./c-ODXY7OLM.js";var it=t=>t.toLowerCase().replace(/[^a-z0-9]+/g," ").trim();function lt(t){let[s,n]=D(""),[a,o]=D("all"),r=T.find(l=>l.id===a),u=it(s).split(" ").filter(Boolean),c=st(t).filter(l=>{if(r&&!r.m.includes(l.m))return!1;if(!u.length)return!0;let p=it(`${l.n} ${R[l.m]} ${O[l.eq]}`);return u.every($=>p.includes($))}).sort((l,p)=>l.n.localeCompare(p.n)),e=i`
    <div class="card search"><span class="search-ic">${k.search()}</span><input placeholder="Search exercises" autocapitalize="none" autocorrect="off" spellcheck="false" value=${s} onInput=${l=>n(l.target.value)} /></div>
    <div class="chip-row fx-groups">${[{id:"all",label:"All"},...T].map(l=>i`<button key=${l.id} class="chip ${a===l.id?"on":""}" onClick=${()=>{m(),o(l.id)}}>${l.label}</button>`)}</div>`;return{list:c,bar:e,plain:!u.length&&a==="all"}}var ct=t=>`${R[t.m]} · ${O[t.eq]}`,Y=({e:t})=>i`<span class="row-ic tinted fx-ex-ic" style=${`--c:${bt(t.m)}`}>${R[t.m].slice(0,2)}</span>`,mt={chest:"#FF453A",back:"#3B9BFF",shoulders:"#FF9F0A",arms:"#BF5AF2",legs:"#30D158",glutes:"#FF375F",core:"#5AC8FA"},bt=t=>mt[T.find(s=>s.m.includes(t))?.id]||"#8E8E93";function Bt(){y(t=>i`<${ht} close=${t} />`,{tall:!0})}function ht({close:t}){let s=w(),{list:n,bar:a}=lt(s);return i`
    <${S} title="Exercises" left=${i`<button class="link" onClick=${()=>rt()}>New</button>`} right=${i`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body">
      ${a}
      <div class="card list mt8">
        ${n.length?n.map(o=>i`<button class="row tap" key=${o.id} onClick=${()=>z(o.id)}>
          <${Y} e=${o} /><span class="row-main"><span class="row-title">${o.n}</span><span class="row-sub">${ct(o)}</span></span><span class="row-chev">${k.chevron()}</span>
        </button>`):i`<div class="row"><span class="row-main"><span class="row-sub">Nothing matches. Tap New to add your own exercise.</span></span></div>`}
      </div>
      <p class="tiny muted center">${n.length} exercise${n.length===1?"":"s"}</p>
    </div>`}function z(t){y(s=>i`<${xt} id=${t} close=${s} />`,{tall:!0})}function xt({id:t,close:s}){let n=w(),a=A(t,n),o=at(n,t),r=H(n,t),u=t.startsWith("c_"),c=()=>{s(),v(e=>{e.fitness.custom=e.fitness.custom.filter(l=>l.id!==t)}),F("Exercise deleted")};return i`
    <${S} title=${a.n} right=${i`<button class="link b" onClick=${s}>Done</button>`} />
    <div class="sheet-body">
      <div class="card fx-map"><${ot} primary=${a.m} secondary=${a.s} />
        <div class="fx-tags"><span class="pill">${R[a.m]}</span>${a.s.map(e=>i`<span class="pill muted" key=${e}>${R[e]}</span>`)}<span class="pill muted">${O[a.eq]}</span></div>
      </div>
      ${a.how?.length>0&&i`<${M} header="How to do it"><ol class="fx-how">${a.how.map((e,l)=>i`<li key=${l}>${e}</li>`)}</ol><//>`}
      <${M} header="Your record" footer=${o.length?"":"Log this exercise in a workout and your bests show up here."}>
        <div class="row"><span class="row-main"><span class="row-title">Best set</span></span><span class="row-detail">${r?N(r.set,a.t):"–"}</span></div>
        <div class="row"><span class="row-main"><span class="row-title">Times done</span></span><span class="row-detail">${o.length}</span></div>
      <//>
      ${o.length>0&&i`<${M} header="History">
        ${o.slice(0,12).map(e=>i`<div class="row" key=${e.at}><span class="row-main"><span class="row-title">${N(e.top,a.t)}${e.pb?i`<span class="pb-tag">Best</span>`:""}</span>
          <span class="row-sub">${q(new Date(e.at))} · ${e.sets} set${e.sets===1?"":"s"}</span></span></div>`)}
      <//>`}
      ${u&&i`<button class="btn btn-plain danger block" onClick=${c}>Delete This Exercise</button>`}
    </div>`}function K(t,{title:s="Add exercises",single:n=!1}={}){y(a=>i`<${kt} title=${s} single=${n} close=${a} onPick=${t} />`,{tall:!0})}function gt(t,s=6){let n=[],a=o=>{!n.includes(o)&&n.length<s&&n.push(o)};return[...t.fitness?.workouts||[]].sort((o,r)=>r.start-o.start).forEach(o=>o.ex.forEach(r=>a(r.x))),n.length||(t.fitness?.routines||[]).forEach(o=>o.ex.forEach(r=>a(r.x))),n}function kt({title:t,single:s,close:n,onPick:a}){let o=w(),{list:r,bar:u,plain:c}=lt(o),[e,l]=D([]),p=d=>{if(m(),s){n(),a([d]);return}l(e.includes(d)?e.filter(C=>C!==d):[...e,d])},$=()=>{m(12),n(),a(e)},x=d=>i`<button class="row tap ${e.includes(d.id)?"fx-sel":""}" key=${d.id} onClick=${()=>p(d.id)}>
    <${Y} e=${d} /><span class="row-main"><span class="row-title">${d.n}</span><span class="row-sub">${ct(d)}</span></span>
    ${!s&&i`<span class="fx-check ${e.includes(d.id)?"on":""}">${e.includes(d.id)?e.indexOf(d.id)+1:""}</span>`}
  </button>`,b;if(!r.length)b=i`<div class="card list mt8"><div class="row"><span class="row-main"><span class="row-sub">Nothing matches. You can make your own exercise below.</span></span></div></div>`;else if(c){let d=gt(o).map(f=>r.find(g=>g.id===f)).filter(Boolean),C=[...T.map(f=>({...f,ex:r.filter(g=>f.m.includes(g.m))})),{id:"other",label:"Other",ex:r.filter(f=>!T.some(g=>g.m.includes(f.m)))}].filter(f=>f.ex.length);b=i`
      ${d.length>0&&i`<${M} header="Recent">${d.map(x)}<//>`}
      ${C.map(f=>i`<${M} key=${f.id} header=${f.label}>${f.ex.map(x)}<//>`)}`}else b=i`<div class="card list mt8">${r.map(x)}</div>`;return i`
    <${S} title=${t} left=${i`<button class="link" onClick=${n}>Cancel</button>`} />
    <div class="sheet-body ${e.length?"fx-pick-room":""}">
      ${u}
      ${b}
      <button class="btn btn-plain block" onClick=${()=>rt(d=>s?(n(),a([d])):l([...e,d]))}>${k.plus()} Make Your Own Exercise</button>
    </div>
    ${!s&&e.length>0&&i`<div class="fx-pick-bar"><button class="btn btn-primary block big" onClick=${$}>${k.plus()} Add ${e.length} ${e.length===1?"exercise":"exercises"}</button></div>`}`}function rt(t){y(s=>i`<${vt} close=${s} onSaved=${t} />`,{tall:!0})}function vt({close:t,onSaved:s}){let[n,a]=D({n:"",m:"chest",eq:"machine",t:"w"}),o=c=>e=>a({...n,[c]:e.target.value}),r=n.n.trim().length>=2,u=()=>{if(!r)return;let c=`c_${B()}`;v(e=>{e.fitness.custom=[...e.fitness.custom,{id:c,n:n.n.trim().slice(0,40),m:n.m,s:[],eq:n.eq,t:n.t,how:[]}]}),m(15),F("Exercise added"),t(),s?.(c)};return i`
    <${S} title="New exercise" left=${i`<button class="link" onClick=${t}>Cancel</button>`} right=${i`<button class="link b" disabled=${!r} onClick=${u}>Save</button>`} />
    <div class="sheet-body">
      <${M}>
        <${L} label="Name"><input placeholder="e.g. Cable Y-raise" maxlength="40" value=${n.n} onInput=${o("n")} /><//>
        <${L} label="Muscle"><select value=${n.m} onChange=${o("m")}>${Object.entries(R).map(([c,e])=>i`<option value=${c}>${e}</option>`)}</select><//>
        <${L} label="Equipment"><select value=${n.eq} onChange=${o("eq")}>${Object.entries(O).map(([c,e])=>i`<option value=${c}>${e}</option>`)}</select><//>
      <//>
      <${M} header="How you log it">
        <div class="pad"><${tt} options=${Object.entries(Q).map(([c,e])=>({value:c,label:e.split(" ")[0]}))} value=${n.t} onChange=${c=>a({...n,t:c})} /></div>
        <p class="group-f">${Q[n.t]}${n.t==="b"?", with extra weight if you add some":n.t==="t"?", with weight if you hold some":""}.</p>
      <//>
    </div>`}function wt(t,s){let n=w(),a=n.fitness.active,o=a?.ex[t]?.sets[s];if(!o)return!1;let r=a.ex[t].x,u=A(r,n).t,c=u==="t"?"s":"r",e=_(n,r),l=e[s]||e[e.length-1],p=o.kg??l?.kg??(u==="w"?void 0:0),$=o[c]??(l?l[c]:void 0);if(u==="w"&&!(p>=0&&p!==void 0)||!$)return F(u==="t"?"Add the time first":u==="w"?"Add the weight and reps first":"Add the reps first"),!1;let x=H(n,r,a.start),b={kg:p,[c]:$},d=V(b,u),C=Math.max(0,...a.ex.flatMap(g=>g.x===r?g.sets.filter(E=>E.d&&!E.w&&E!==o).map(E=>V(E,u)):[])),f=!o.w&&x&&d>x.score&&d>C;return m(f?[20,40,30]:18),h(g=>{let E=g.ex[t].sets[s];Object.assign(E,b,{d:!0}),f&&(g.ex.forEach(X=>X.x===r&&X.sets.forEach($t=>delete $t.pb)),E.pb=!0),g.restEnd=W()+(w().fitness.rest||90)*1e3}),f&&F(`New best on ${A(r,n).n}: ${N(b,u)}`),!0}var W=()=>Date.now();function ut(){let[t,s]=D(w());return P(()=>j(s),[]),t}var h=t=>v(s=>{s.fitness.active&&t(s.fitness.active,s)});function Yt(t=null){let s=w();if(s.fitness.active){I({title:"Workout in progress",text:`You’ve already got “${s.fitness.active.name}” going. Finish or discard it first.`,confirm:"Open It",danger:!1,onConfirm:()=>setTimeout(pt,350)});return}m(15);let n=(t?.ex||[]).map(r=>({x:r.x,reps:r.reps||"",sets:Array.from({length:Math.max(1,r.sets||3)},()=>({}))})),a=new Date().getHours(),o=t?.name||(a<11?"Morning workout":a<17?"Afternoon workout":"Evening workout");v(r=>{r.fitness.active={id:B(),start:W(),name:o,rid:t?.id||null,note:"",ex:n}}),pt()}function pt(){y(t=>i`<${Ct} close=${t} />`,{tall:!0})}var dt=t=>{let s=Math.max(0,Math.floor(t/1e3)),n=Math.floor(s/3600),a=Math.floor(s%3600/60),o=String(s%60).padStart(2,"0");return n?`${n}:${String(a).padStart(2,"0")}:${o}`:`${a}:${o}`};function St({start:t}){let s=U(1e3);return dt(s-t)}function yt({restEnd:t,rest:s}){let n=U(250),a=t?t-n:0,o=Z(0);if(P(()=>{t&&a<=0&&o.current!==t&&(o.current=t,m(300),h(c=>{delete c.restEnd}))},[a<=0,t]),!t||a<=0)return null;let r=Math.max(0,Math.min(1,a/(s*1e3))),u=c=>{m(),h(e=>{e.restEnd=Math.max(W()+1e3,(e.restEnd||W())+c*1e3)})};return i`<div class="fx-rest" role="timer" aria-live="off">
    <i style=${`width:${r*100}%`}></i>
    <button class="fx-rest-b" onClick=${()=>u(-15)}>−15</button>
    <span class="fx-rest-t"><small>Rest</small>${dt(a+999)}</span>
    <button class="fx-rest-b" onClick=${()=>u(15)}>+15</button>
    <button class="fx-rest-b skip" onClick=${()=>{m(),h(c=>{delete c.restEnd})}}>Skip</button>
  </div>`}function Ct({close:t}){let s=ut(),n=s.fitness.active;if(!n)return i`<${S} title="Workout" right=${i`<button class="link b" onClick=${t}>Done</button>`} /><div class="sheet-body"><p class="muted center pad">No workout in progress.</p></div>`;let a=n.ex.reduce((c,e)=>c+e.sets.filter(l=>l.d).length,0),o=()=>K(c=>{h(e=>{c.forEach(l=>e.ex.push({x:l,sets:[{},{},{}]}))})}),r=()=>I({title:"Discard workout",text:"Throw this workout away? Nothing from it will be saved.",confirm:"Discard Workout",onConfirm:()=>{G(),v(c=>{c.fitness.active=null}),F("Workout discarded")}}),u=()=>{let c=n.ex.reduce((l,p)=>l+p.sets.filter($=>!$.d).length,0);if(!a){I({title:"Nothing ticked yet",text:"Tick off at least one set to save this workout, or discard it.",confirm:"Discard Workout",onConfirm:()=>{G(),v(l=>{l.fitness.active=null})}});return}let e=()=>{let l=n.id;v(p=>{let $=p.fitness.active,{restEnd:x,...b}=$;p.fitness.workouts.push({...b,end:W(),ex:$.ex.map(({reps:d,...C})=>({...C,sets:C.sets.filter(f=>f.d)})).filter(d=>d.sets.length)}),p.fitness.active=null}),m(30),t(),setTimeout(()=>Ft(l),380)};c?I({title:"Finish workout?",text:`${c} set${c===1?" isn’t":"s aren’t"} ticked. Unticked sets won’t be saved.`,confirm:"Finish",danger:!1,onConfirm:e}):e()};return i`
    <${S} title=${i`<span class="fx-clock"><${St} start=${n.start} /></span>`}
      left=${i`<button class="link" aria-label="Minimise" onClick=${t}>Hide</button>`}
      right=${i`<button class="btn btn-primary sm fx-finish" onClick=${u}>Finish</button>`} />
    <div class="sheet-body fx-logger">
      <input class="fx-name" value=${n.name} maxlength="40" aria-label="Workout name" onChange=${c=>h(e=>{e.name=c.target.value.trim().slice(0,40)||e.name})} />
      <div class="fx-meta"><span>${q(new Date(n.start),{weekday:"long",day:"numeric",month:"long"})} · ${a} set${a===1?"":"s"} done</span>
        <button class="chip fx-rest-chip" aria-label="Rest time between sets, tap to change" onClick=${()=>{m();let c=[60,90,120,180],e=s.fitness.rest||90;v(l=>{l.fitness.rest=c[(c.indexOf(e)+1)%c.length]})}}>${k.clock()} Rest ${(s.fitness.rest||90)<120?`${s.fitness.rest||90} s`:`${(s.fitness.rest||90)/60} min`}</button></div>
      ${n.ex.map((c,e)=>i`<${Et} key=${`${c.x}-${e}`} e=${c} i=${e} s=${s} count=${n.ex.length} />`)}
      ${!n.ex.length&&i`<p class="muted center pad">Add your first exercise to get going.</p>`}
      <button class="btn btn-tinted block" onClick=${o}>${k.plus()} Add Exercises</button>
      <button class="btn btn-plain danger block" onClick=${r}>Discard Workout</button>
      <div class="fx-rest-space"></div>
    </div>
    <${yt} restEnd=${n.restEnd} rest=${s.fitness.rest||90} />`}function Et({e:t,i:s,s:n,count:a}){let o=A(t.x,n),r=_(n,t.x),u=o.t,c=()=>y(l=>i`
    <${S} title=${o.n} right=${i`<button class="link b" onClick=${l}>Close</button>`} />
    <div class="sheet-body"><div class="card list">
      <button class="row tap" onClick=${()=>{l(),setTimeout(()=>z(t.x),350)}}><span class="row-main"><span class="row-title">How to do it and history</span></span><span class="row-chev">${k.chevron()}</span></button>
      ${s>0&&i`<button class="row tap" onClick=${()=>{l(),h(p=>{let[$]=p.ex.splice(s,1);p.ex.splice(s-1,0,$)})}}><span class="row-main"><span class="row-title">Move up</span></span></button>`}
      ${s<a-1&&i`<button class="row tap" onClick=${()=>{l(),h(p=>{let[$]=p.ex.splice(s,1);p.ex.splice(s+1,0,$)})}}><span class="row-main"><span class="row-title">Move down</span></span></button>`}
      <button class="row tap" onClick=${()=>{l(),setTimeout(()=>K(p=>p[0]&&h($=>{$.ex[s]={x:p[0],sets:$.ex[s].sets.map(()=>({}))}}),{title:"Swap for",single:!0}),350)}}><span class="row-main"><span class="row-title">Swap exercise</span></span></button>
      <button class="row tap danger" onClick=${()=>{l(),h(p=>{p.ex.splice(s,1)})}}><span class="row-main"><span class="row-title">Remove from workout</span></span></button>
    </div></div>`),e=u==="t"?["kg","Secs"]:u==="b"?["+kg","Reps"]:["kg","Reps"];return i`<div class="card fx-ex">
    <div class="fx-ex-h">
      <button class="fx-ex-name" onClick=${()=>z(t.x)}><${Y} e=${o} /><span><b>${o.n}</b>${t.reps&&i`<small>Target ${t.reps}${/\d$/.test(t.reps)&&u!=="t"?" reps":""}</small>`}</span></button>
      <button class="icon-btn muted" aria-label="More" onClick=${c}>•••</button>
    </div>
    <div class="fx-grid fx-grid-h"><span>Set</span><span>Previous</span><span>${e[0]}</span><span>${e[1]}</span><span></span></div>
    ${t.sets.map((l,p)=>i`<${Mt} key=${p} x=${l} j=${p} i=${s} t=${u} prev=${r[p]||r[r.length-1]} />`)}
    <div class="fx-ex-f">
      <button class="link sm" onClick=${()=>{m(),h(l=>{let p=l.ex[s].sets,$=p[p.length-1]||{};p.push({kg:$.kg,r:void 0,s:void 0})})}}>${k.plus()} Add set</button>
      ${t.sets.length>1&&i`<button class="link sm muted" onClick=${()=>h(l=>{l.ex[s].sets.pop()})}>Remove set</button>`}
    </div>
  </div>`}var J=t=>{let s=parseFloat(String(t).replace(",","."));return Number.isFinite(s)&&s>=0?Math.min(s,9999):void 0};function Mt({x:t,j:s,i:n,t:a,prev:o}){let r=a==="t"?"s":"r",u=o?.kg!=null?et(o.kg):a==="w"?"0":"–",c=o?String(a==="t"?o.s||"":o.r||""):"",e=(p,$)=>h(x=>{let b=x.ex[n]?.sets[s];b&&($===void 0?delete b[p]:b[p]=$)}),l=()=>{let p=w().fitness.active?.ex[n]?.sets[s];if(p){if(p.d){m(),h($=>{let x=$.ex[n].sets[s];x.d=!1,delete x.pb});return}wt(n,s)}};return i`<div class="fx-grid fx-set ${t.d?"done":""} ${t.pb?"pb":""}">
    <span class="fx-setno" aria-label=${`Set ${s+1}`}>${s+1}</span>
    <span class="fx-prev">${o?N(o,a):"–"}</span>
    <input type="number" inputmode="decimal" step="any" enterkeyhint="next" placeholder=${u} value=${t.kg??""} aria-label=${a==="b"?"Extra weight in kg":"Weight in kg"}
      onChange=${p=>e("kg",J(p.target.value))} />
    <input type="number" inputmode=${"numeric"} step="1" enterkeyhint="done" placeholder=${c} value=${t[r]??""} aria-label=${a==="t"?"Seconds":"Reps"}
      onChange=${p=>e(r,J(p.target.value)!==void 0?Math.round(J(p.target.value)):void 0)} />
    <button class="fx-tick ${t.d?"on":""}" aria-pressed=${!!t.d} aria-label="Set done" onClick=${l}>${k.check()}</button>
  </div>`}function Ft(t){y(s=>i`<${At} id=${t} close=${s} />`,{tall:!0})}function At({id:t,close:s}){let n=ut(),a=n.fitness.workouts.find(e=>e.id===t);if(!a)return null;let o=nt(a,n),r=a.ex.flatMap(e=>e.sets.filter(l=>l.pb).map(l=>({n:A(e.x,n).n,text:N(l,A(e.x,n).t)}))),u=n.fitness.workouts.length,c=()=>{v(e=>{e.fitness.routines.push({id:B(),name:a.name,ex:a.ex.map(l=>({x:l.x,sets:l.sets.filter(p=>!p.w).length||1,reps:""}))})}),F("Saved as a routine"),m(15)};return i`
    <${S} title="Workout done" right=${i`<button class="link b" onClick=${s}>Done</button>`} />
    <div class="sheet-body">
      <div class="fx-done"><div class="ready-ring fx-ring"><span>✓</span></div>
        <h2>${a.name}</h2><p class="muted">Workout number ${u}. Nice work.</p></div>
      <div class="tiles fx-tiles">
        <div class="tile"><span class="tile-k">Time</span><b>${o.mins}</b><span class="tile-u">minute${o.mins===1?"":"s"}</span></div>
        <div class="tile"><span class="tile-k">Sets</span><b>${o.sets}</b><span class="tile-u">done</span></div>
        <div class="tile"><span class="tile-k">Volume</span><b>${o.volume>=1e3?`${(o.volume/1e3).toFixed(1)}t`:Math.round(o.volume)}</b><span class="tile-u">${o.volume>=1e3?"tonnes lifted":"kg lifted"}</span></div>
      </div>
      ${r.length>0&&i`<div class="card list mt12">${r.map((e,l)=>i`<div class="row" key=${l}><span class="row-ic tinted" style="--c:#AEB6C6">${k.star()}</span>
        <span class="row-main"><span class="row-title">New best: ${e.n}</span><span class="row-sub">${e.text}</span></span></div>`)}</div>`}
      ${!a.rid&&i`<button class="btn btn-tinted block" onClick=${c}>Save as a Routine</button>`}
    </div>`}export{Y as a,Bt as b,z as c,K as d,Yt as e,pt as f,St as g,Ft as h};
