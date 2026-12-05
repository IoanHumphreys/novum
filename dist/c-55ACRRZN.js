/*r1*/
import{a as lt}from"./c-7OFE3HZY.js";import{a as R,b as N,c as O,d as K,f as F,g as nt,j as at,l as T,m as Q,o as ot,q as V,r as H,s as it}from"./c-DFK4MEQ7.js";import{m as I}from"./c-YONXVR6D.js";import{G as j,Ha as h,Ia as U,Ja as v,N as q,Na as C,Oa as G,P as B,Qa as y,R as S,S as tt,Sa as et,Ua as E,V as k,Wa as L,_a as M,b as D,c as P,e as Z,f as i,ya as st}from"./c-3EOO2NLC.js";var ct=t=>t.toLowerCase().replace(/[^a-z0-9]+/g," ").trim();function rt(t){let[s,e]=D(""),[n,o]=D("all"),r=N.find(l=>l.id===n),p=ct(s).split(" ").filter(Boolean),u=nt(t).filter(l=>{if(r&&!r.m.includes(l.m))return!1;if(!p.length)return!0;let c=ct(`${l.n} ${R[l.m]} ${O[l.eq]}`);return p.every(d=>c.includes(d))}).sort((l,c)=>l.n.localeCompare(c.n)),a=i`
    <div class="card search"><span class="search-ic">${v.search()}</span><input placeholder="Search exercises" autocapitalize="none" autocorrect="off" spellcheck="false" value=${s} onInput=${l=>e(l.target.value)} /></div>
    <div class="chip-row fx-groups">${[{id:"all",label:"All"},...N].map(l=>i`<button key=${l.id} class="chip ${n===l.id?"on":""}" onClick=${()=>{h(),o(l.id)}}>${l.label}</button>`)}</div>`;return{list:u,bar:a,plain:!p.length&&n==="all"}}var dt=t=>`${R[t.m]} · ${O[t.eq]}`,Y=({e:t})=>i`<span class="row-ic tinted fx-ex-ic" style=${`--c:${xt(t.m)}`}>${(R[t.m]||t.n||"").slice(0,2)}</span>`,ht={chest:"#FF453A",back:"#3B9BFF",shoulders:"#FF9F0A",arms:"#BF5AF2",legs:"#30D158",glutes:"#FF375F",core:"#5AC8FA"},xt=t=>ht[N.find(s=>s.m.includes(t))?.id]||"#8E8E93";function Ot(){C(t=>i`<${gt} close=${t} />`,{tall:!0})}function gt({close:t}){let s=S(),{list:e,bar:n}=rt(s);return i`
    <${y} title="Exercises" left=${i`<button class="link" onClick=${()=>ut()}>New</button>`} right=${i`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body">
      ${n}
      <div class="card list mt8">
        ${e.length?e.map(o=>i`<button class="row tap" key=${o.id} onClick=${()=>z(o.id)}>
          <${Y} e=${o} /><span class="row-main"><span class="row-title">${o.n}</span><span class="row-sub">${dt(o)}</span></span><span class="row-chev">${v.chevron()}</span>
        </button>`):i`<div class="row"><span class="row-main"><span class="row-sub">Nothing matches. Tap New to add your own exercise.</span></span></div>`}
      </div>
      <p class="tiny muted center">${e.length} exercise${e.length===1?"":"s"}</p>
    </div>`}function z(t){C(s=>i`<${vt} id=${t} close=${s} />`,{tall:!0})}function vt({id:t,close:s}){let e=S(),n=F(t,e),o=it(e,t),r=H(e,t),p=t.startsWith("c_"),u=()=>{s(),k(a=>{a.fitness.custom=a.fitness.custom.filter(l=>l.id!==t)}),M("Exercise deleted")};return i`
    <${y} title=${n.n} right=${i`<button class="link b" onClick=${s}>Done</button>`} />
    <div class="sheet-body">
      <div class="card fx-map"><${lt} primary=${n.m} secondary=${n.s} />
        <div class="fx-tags"><span class="pill">${R[n.m]}</span>${n.s.map(a=>i`<span class="pill muted" key=${a}>${R[a]}</span>`)}<span class="pill muted">${O[n.eq]}</span></div>
      </div>
      ${n.how?.length>0&&i`<${E} header="How to do it"><ol class="fx-how">${n.how.map((a,l)=>i`<li key=${l}>${a}</li>`)}</ol><//>`}
      <${E} header="Your record" footer=${o.length?"":"Log this exercise in a workout and your bests show up here."}>
        <div class="row"><span class="row-main"><span class="row-title">Best set</span></span><span class="row-detail">${r?T(r.set,n.t):"–"}</span></div>
        <div class="row"><span class="row-main"><span class="row-title">Times done</span></span><span class="row-detail">${o.length}</span></div>
      <//>
      ${o.length>0&&i`<${E} header="History">
        ${o.slice(0,12).map(a=>i`<div class="row" key=${a.at}><span class="row-main"><span class="row-title">${T(a.top,n.t)}${a.pb?i`<span class="pb-tag">Best</span>`:""}</span>
          <span class="row-sub">${q(new Date(a.at))} · ${a.sets} set${a.sets===1?"":"s"}</span></span></div>`)}
      <//>`}
      ${p&&i`<button class="btn btn-plain danger block" onClick=${u}>Delete This Exercise</button>`}
    </div>`}function _(t,{title:s="Add exercises",single:e=!1}={}){C(n=>i`<${wt} title=${s} single=${e} close=${n} onPick=${t} />`,{tall:!0})}function kt(t,s=6){let e=[],n=o=>{!e.includes(o)&&e.length<s&&e.push(o)};return[...t.fitness?.workouts||[]].sort((o,r)=>r.start-o.start).forEach(o=>o.ex.forEach(r=>n(r.x))),e.length||(t.fitness?.routines||[]).forEach(o=>o.ex.forEach(r=>n(r.x))),e}function wt({title:t,single:s,close:e,onPick:n}){let o=S(),{list:r,bar:p,plain:u}=rt(o),[a,l]=D([]),c=f=>{if(h(),s){e(),n([f]);return}l(a.includes(f)?a.filter(A=>A!==f):[...a,f])},d=()=>{h(12),e(),n(a)},$=f=>i`<button class="row tap ${a.includes(f.id)?"fx-sel":""}" key=${f.id} onClick=${()=>c(f.id)}>
    <${Y} e=${f} /><span class="row-main"><span class="row-title">${f.n}</span><span class="row-sub">${dt(f)}</span></span>
    ${!s&&i`<span class="fx-check ${a.includes(f.id)?"on":""}">${a.includes(f.id)?a.indexOf(f.id)+1:""}</span>`}
  </button>`,b;if(!r.length)b=i`<div class="card list mt8"><div class="row"><span class="row-main"><span class="row-sub">Nothing matches. You can make your own exercise below.</span></span></div></div>`;else if(u){let f=kt(o).map(m=>r.find(x=>x.id===m)).filter(Boolean),A=[...N.map(m=>({...m,ex:r.filter(x=>m.m.includes(x.m))})),{id:"other",label:"Other",ex:r.filter(m=>!N.some(x=>x.m.includes(m.m)))}].filter(m=>m.ex.length);b=i`
      ${f.length>0&&i`<${E} header="Recent">${f.map($)}<//>`}
      ${A.map(m=>i`<${E} key=${m.id} header=${m.label}>${m.ex.map($)}<//>`)}`}else b=i`<div class="card list mt8">${r.map($)}</div>`;return i`
    <${y} title=${t} left=${i`<button class="link" onClick=${e}>Cancel</button>`} />
    <div class="sheet-body ${a.length?"fx-pick-room":""}">
      ${p}
      ${b}
      <button class="btn btn-plain block" onClick=${()=>ut(f=>s?(e(),n([f])):l([...a,f]))}>${v.plus()} Make Your Own Exercise</button>
    </div>
    ${!s&&a.length>0&&i`<div class="fx-pick-bar"><button class="btn btn-primary block big" onClick=${d}>${v.plus()} Add ${a.length} ${a.length===1?"exercise":"exercises"}</button></div>`}`}function ut(t){C(s=>i`<${St} close=${s} onSaved=${t} />`,{tall:!0})}function St({close:t,onSaved:s}){let[e,n]=D({n:"",m:"chest",eq:"machine",t:"w"}),o=u=>a=>n({...e,[u]:a.target.value}),r=e.n.trim().length>=2,p=()=>{if(!r)return;let u=`c_${B()}`;k(a=>{a.fitness.custom=[...a.fitness.custom,{id:u,n:e.n.trim().slice(0,40),m:e.m,s:[],eq:e.eq,t:e.t,how:[]}]}),h(15),M("Exercise added"),t(),s?.(u)};return i`
    <${y} title="New exercise" left=${i`<button class="link" onClick=${t}>Cancel</button>`} right=${i`<button class="link b" disabled=${!r} onClick=${p}>Save</button>`} />
    <div class="sheet-body">
      <${E}>
        <${L} label="Name"><input placeholder="e.g. Cable Y-raise" maxlength="40" value=${e.n} onInput=${o("n")} /><//>
        <${L} label="Muscle"><select value=${e.m} onChange=${o("m")}>${Object.entries(R).map(([u,a])=>i`<option value=${u}>${a}</option>`)}</select><//>
        <${L} label="Equipment"><select value=${e.eq} onChange=${o("eq")}>${Object.entries(O).map(([u,a])=>i`<option value=${u}>${a}</option>`)}</select><//>
      <//>
      <${E} header="How you log it">
        <div class="pad"><${et} options=${Object.entries(K).map(([u,a])=>({value:u,label:a.split(" ")[0]}))} value=${e.t} onChange=${u=>n({...e,t:u})} /></div>
        <p class="group-f">${K[e.t]}${e.t==="b"?", with extra weight if you add some":e.t==="t"?", with weight if you hold some":""}.</p>
      <//>
    </div>`}function yt(t,s){let e=S(),n=e.fitness.active,o=n?.ex[t]?.sets[s];if(!o)return!1;let r=n.ex[t].x,p=F(r,e).t,u=p==="t"?"s":"r",a=V(e,r),l=a[s]||a[a.length-1],c=o.kg??l?.kg??(p==="w"?void 0:0),d=o[u]??(l?l[u]:void 0);if(p==="w"&&!(c>=0&&c!==void 0)||!d)return M(p==="t"?"Add the time first":p==="w"?"Add the weight and reps first":"Add the reps first"),!1;let $=H(e,r,n.start),b={kg:c,[u]:d},f=Q(b,p),A=Math.max(0,...n.ex.flatMap(x=>x.x===r?x.sets.filter(w=>w.d&&!w.w&&w!==o).map(w=>Q(w,p)):[])),m=!o.w&&$&&f>$.score&&f>A;return h(m?[20,40,30]:18),g(x=>{let w=x.ex[t].sets[s];Object.assign(w,b,{d:!0}),m&&(x.ex.forEach(X=>X.x===r&&X.sets.forEach(mt=>delete mt.pb)),w.pb=!0),x.restEnd=W()+(S().fitness.rest||90)*1e3}),m&&M(`New best on ${F(r,e).n}: ${T(b,p)}`),!0}var W=()=>Date.now();function $t(){let[t,s]=D(S());return P(()=>tt(s),[]),t}var g=t=>k(s=>{s.fitness.active&&t(s.fitness.active,s)});function Pt(t=null){let s=S();if(s.fitness.active){I({title:"Workout in progress",text:`You’ve already got “${s.fitness.active.name}” going. Finish or discard it first.`,confirm:"Open It",danger:!1,onConfirm:()=>setTimeout(pt,350)});return}h(15);let e=(t?.ex||[]).map(r=>({x:r.x,reps:r.reps||"",sets:Array.from({length:Math.max(1,r.sets||3)},()=>({}))})),n=new Date().getHours(),o=t?.name||(n<11?"Morning workout":n<17?"Afternoon workout":"Evening workout");k(r=>{r.fitness.active={id:B(),start:W(),name:o,rid:t?.id||null,note:"",ex:e}}),pt()}function pt(){C(t=>i`<${Mt} close=${t} />`,{tall:!0})}var ft=t=>{let s=Math.max(0,Math.floor(t/1e3)),e=Math.floor(s/3600),n=Math.floor(s%3600/60),o=String(s%60).padStart(2,"0");return e?`${e}:${String(n).padStart(2,"0")}:${o}`:`${n}:${o}`};function Ct({start:t}){let s=U(1e3);return ft(s-t)}function Et({restEnd:t,rest:s}){let e=U(250),n=t?t-e:0,o=Z(0);if(P(()=>{t&&n<=0&&o.current!==t&&(o.current=t,h(300),g(u=>{delete u.restEnd}))},[n<=0,t]),!t||n<=0)return null;let r=Math.max(0,Math.min(1,n/(s*1e3))),p=u=>{h(),g(a=>{a.restEnd=Math.max(W()+1e3,(a.restEnd||W())+u*1e3)})};return i`<div class="fx-rest" role="timer" aria-live="off">
    <i style=${`width:${r*100}%`}></i>
    <button class="fx-rest-b" aria-label="15 seconds less" onClick=${()=>p(-15)}>−15s</button>
    <span class="fx-rest-t"><small>Rest</small>${ft(n+999)}</span>
    <button class="fx-rest-b" aria-label="15 seconds more" onClick=${()=>p(15)}>+15s</button>
    <button class="fx-rest-b skip" onClick=${()=>{h(),g(u=>{delete u.restEnd})}}>Skip</button>
  </div>`}function Mt({close:t}){let s=$t(),e=s.fitness.active;if(!e)return i`<${y} title="Workout" right=${i`<button class="link b" onClick=${t}>Done</button>`} /><div class="sheet-body"><p class="muted center pad">No workout in progress.</p></div>`;let n=e.ex.reduce((l,c)=>l+c.sets.filter(d=>d.d).length,0),o=e.ex.reduce((l,c)=>l+c.sets.length,0),r=e.ex.findIndex(l=>l.sets.some(c=>!c.d)),p=()=>_(l=>{g(c=>{l.forEach(d=>c.ex.push({x:d,sets:[{},{},{}]}))})}),u=()=>I({title:"Discard workout",text:"Throw this workout away? Nothing from it will be saved.",confirm:"Discard Workout",onConfirm:()=>{G(),k(l=>{l.fitness.active=null}),M("Workout discarded")}}),a=()=>{let l=e.ex.reduce((d,$)=>d+$.sets.filter(b=>!b.d).length,0);if(!n){I({title:"Nothing ticked yet",text:"Tick off at least one set to save this workout, or discard it.",confirm:"Discard Workout",onConfirm:()=>{G(),k(d=>{d.fitness.active=null})}});return}let c=()=>{let d=e.id;k($=>{let b=$.fitness.active,{restEnd:f,...A}=b;$.fitness.workouts.push({...A,end:W(),ex:b.ex.map(({reps:m,...x})=>({...x,sets:x.sets.filter(w=>w.d)})).filter(m=>m.sets.length)}),$.fitness.active=null,st($,j(new Date(b.start)))}),h(30),t(),setTimeout(()=>Dt(d),380)};l?I({title:"Finish workout?",text:`${l} set${l===1?" isn’t":"s aren’t"} ticked. Unticked sets won’t be saved.`,confirm:"Finish",danger:!1,onConfirm:c}):c()};return i`
    <${y} title=${i`<span class="fx-clock"><${Ct} start=${e.start} /></span>`}
      left=${i`<button class="link" aria-label="Minimise" onClick=${t}>Hide</button>`}
      right=${i`<button class="btn btn-primary sm fx-finish" onClick=${a}>Finish</button>`} />
    <div class="sheet-body fx-logger">
      <input class="fx-name" value=${e.name} maxlength="40" aria-label="Workout name" onChange=${l=>g(c=>{c.name=l.target.value.trim().slice(0,40)||c.name})} />
      <div class="fx-meta"><span>${q(new Date(e.start),{weekday:"long",day:"numeric",month:"long"})} · ${n} set${n===1?"":"s"} done</span>
        <button class="chip fx-rest-chip" aria-label="Rest time between sets, tap to change" onClick=${()=>{h();let l=[60,90,120,180],c=s.fitness.rest||90;k(d=>{d.fitness.rest=l[(l.indexOf(c)+1)%l.length]})}}>${v.clock()} Rest ${(s.fitness.rest||90)<120?`${s.fitness.rest||90} s`:`${(s.fitness.rest||90)/60} min`}</button></div>
      ${o>0&&i`<div class="fx-prog" aria-label=${`${n} of ${o} sets done`}><i style=${`width:${n/o*100}%`}></i></div>`}
      ${e.ex.map((l,c)=>i`<${Ft} key=${`${l.x}-${c}`} e=${l} i=${c} s=${s} count=${e.ex.length} current=${c===r} />`)}
      ${!e.ex.length&&i`<p class="muted center pad">Add your first exercise to get going.</p>`}
      <button class="btn block fx-add-soft" onClick=${p}>${v.plus()} Add Exercises</button>
      <button class="fx-discard" onClick=${u}>Discard Workout</button>
      <div class="fx-rest-space"></div>
    </div>
    <${Et} restEnd=${e.restEnd} rest=${s.fitness.rest||90} />`}function Ft({e:t,i:s,s:e,count:n,current:o}){let r=F(t.x,e),p=V(e,t.x),u=r.t,a=()=>C(c=>i`
    <${y} title=${r.n} right=${i`<button class="link b" onClick=${c}>Close</button>`} />
    <div class="sheet-body"><div class="card list">
      <button class="row tap" onClick=${()=>{c(),setTimeout(()=>z(t.x),350)}}><span class="row-main"><span class="row-title">How to do it and history</span></span><span class="row-chev">${v.chevron()}</span></button>
      ${s>0&&i`<button class="row tap" onClick=${()=>{c(),g(d=>{let[$]=d.ex.splice(s,1);d.ex.splice(s-1,0,$)})}}><span class="row-main"><span class="row-title">Move up</span></span></button>`}
      ${s<n-1&&i`<button class="row tap" onClick=${()=>{c(),g(d=>{let[$]=d.ex.splice(s,1);d.ex.splice(s+1,0,$)})}}><span class="row-main"><span class="row-title">Move down</span></span></button>`}
      <button class="row tap" onClick=${()=>{c(),setTimeout(()=>_(d=>d[0]&&g($=>{$.ex[s]={x:d[0],sets:$.ex[s].sets.map(()=>({}))}}),{title:"Swap for",single:!0}),350)}}><span class="row-main"><span class="row-title">Swap exercise</span></span></button>
      <button class="row tap danger" onClick=${()=>{c(),g(d=>{d.ex.splice(s,1)})}}><span class="row-main"><span class="row-title">Remove from workout</span></span></button>
    </div></div>`),l=u==="t"?["kg","Secs"]:u==="b"?["+kg","Reps"]:["kg","Reps"];return i`<div class=${`card fx-ex ${o?"ai-card on-now":""}`}>
    <div class="fx-ex-h">
      <button class="fx-ex-name" onClick=${()=>z(t.x)}><${Y} e=${r} /><span><b>${r.n}</b>${t.reps&&i`<small>Target ${t.reps}${/\d$/.test(t.reps)&&u!=="t"?" reps":""}</small>`}</span></button>
      <button class="icon-btn muted" aria-label="More" onClick=${a}>•••</button>
    </div>
    <div class="fx-grid fx-grid-h"><span>Set</span><span>Previous</span><span>${l[0]}</span><span>${l[1]}</span><span></span></div>
    ${t.sets.map((c,d)=>i`<${At} key=${d} x=${c} j=${d} i=${s} t=${u} prev=${p[d]||p[p.length-1]} />`)}
    <div class="fx-ex-f">
      <button class="link sm" onClick=${()=>{h(),g(c=>{let d=c.ex[s].sets,$=d[d.length-1]||{};d.push({kg:$.kg,r:void 0,s:void 0})})}}>${v.plus()} Add set</button>
      ${t.sets.length>1&&i`<button class="link sm muted" onClick=${()=>g(c=>{c.ex[s].sets.pop()})}>Remove set</button>`}
    </div>
  </div>`}var J=t=>{let s=parseFloat(String(t).replace(",","."));return Number.isFinite(s)&&s>=0?Math.min(s,9999):void 0};function At({x:t,j:s,i:e,t:n,prev:o}){let r=n==="t"?"s":"r",p=o?.kg!=null?at(o.kg):n==="w"?"0":"–",u=o?String(n==="t"?o.s||"":o.r||""):"",a=(c,d)=>g($=>{let b=$.ex[e]?.sets[s];b&&(d===void 0?delete b[c]:b[c]=d)}),l=()=>{let c=S().fitness.active?.ex[e]?.sets[s];if(c){if(c.d){h(),g(d=>{let $=d.ex[e].sets[s];$.d=!1,delete $.pb});return}yt(e,s)}};return i`<div class="fx-grid fx-set ${t.d?"done":""} ${t.pb?"pb":""}">
    <span class="fx-setno" aria-label=${`Set ${s+1}`}>${s+1}</span>
    <span class="fx-prev">${o?T(o,n):"–"}</span>
    <input type="number" inputmode="decimal" step="any" enterkeyhint="next" placeholder=${p} value=${t.kg??""} aria-label=${n==="b"?"Extra weight in kg":"Weight in kg"}
      onChange=${c=>a("kg",J(c.target.value))} />
    <input type="number" inputmode=${"numeric"} step="1" enterkeyhint="done" placeholder=${u} value=${t[r]??""} aria-label=${n==="t"?"Seconds":"Reps"}
      onChange=${c=>a(r,J(c.target.value)!==void 0?Math.round(J(c.target.value)):void 0)} />
    <button class="fx-tick ${t.d?"on":""}" aria-pressed=${!!t.d} aria-label="Set done" onClick=${l}>${v.check()}</button>
  </div>`}function Dt(t){C(s=>i`<${Rt} id=${t} close=${s} />`,{tall:!0})}function Rt({id:t,close:s}){let e=$t(),n=e.fitness.workouts.find(a=>a.id===t);if(!n)return null;let o=ot(n,e),r=n.ex.flatMap(a=>a.sets.filter(l=>l.pb).map(l=>({n:F(a.x,e).n,text:T(l,F(a.x,e).t)}))),p=e.fitness.workouts.length,u=()=>{k(a=>{a.fitness.routines.push({id:B(),name:n.name,ex:n.ex.map(l=>({x:l.x,sets:l.sets.filter(c=>!c.w).length||1,reps:""}))})}),M("Saved as a routine"),h(15)};return i`
    <${y} title="Workout done" right=${i`<button class="link b" onClick=${s}>Done</button>`} />
    <div class="sheet-body">
      <div class="fx-done"><div class="ready-ring fx-ring"><span>✓</span></div>
        <h2>${n.name}</h2><p class="muted">Workout number ${p}. Nice work.</p></div>
      <div class="tiles fx-tiles">
        <div class="tile"><span class="tile-k">Time</span><b>${o.mins}</b><span class="tile-u">minute${o.mins===1?"":"s"}</span></div>
        <div class="tile"><span class="tile-k">Sets</span><b>${o.sets}</b><span class="tile-u">done</span></div>
        <div class="tile"><span class="tile-k">Volume</span><b>${o.volume>=1e3?`${(o.volume/1e3).toFixed(1)}t`:Math.round(o.volume)}</b><span class="tile-u">${o.volume>=1e3?"tonnes lifted":"kg lifted"}</span></div>
      </div>
      ${r.length>0&&i`<div class="card list mt12">${r.map((a,l)=>i`<div class="row" key=${l}><span class="row-ic tinted" style="--c:#AEB6C6">${v.star()}</span>
        <span class="row-main"><span class="row-title">New best: ${a.n}</span><span class="row-sub">${a.text}</span></span></div>`)}</div>`}
      ${!n.rid&&i`<button class="btn btn-tinted block" onClick=${u}>Save as a Routine</button>`}
    </div>`}export{Y as a,Ot as b,z as c,_ as d,Pt as e,pt as f,Ct as g,Dt as h};
