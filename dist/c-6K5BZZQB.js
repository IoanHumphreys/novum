/* novum-v103 */
import{a as ct}from"./c-UAYOFEGO.js";import{a as N,b as B,c as q,d as _,f as R,g as nt,j as ot,l as T,m as K,o as at,q as it,r as Y,s as lt}from"./c-NTHSMEWD.js";import{m as O}from"./c-DVYATTLG.js";import{Ba as m,Ca as Q,Da as w,Ha as E,Ia as V,Ka as S,Ma as et,O as W,Oa as M,Q as I,Qa as H,S as C,T as st,Ua as A,W as v,b as D,c as G,e as tt,f as i}from"./c-4BVFBXAY.js";var rt=t=>t.toLowerCase().replace(/[^a-z0-9]+/g," ").trim();function ut(t){let[s,n]=D(""),[o,a]=D("all"),u=B.find(l=>l.id===o),$=rt(s).split(" ").filter(Boolean),c=nt(t).filter(l=>{if(u&&!u.m.includes(l.m))return!1;if(!$.length)return!0;let r=rt(`${l.n} ${N[l.m]} ${q[l.eq]}`);return $.every(p=>r.includes(p))}).sort((l,r)=>l.n.localeCompare(r.n)),e=i`
    <div class="card search"><span class="search-ic">${w.search()}</span><input placeholder="Search exercises" autocapitalize="none" autocorrect="off" spellcheck="false" value=${s} onInput=${l=>n(l.target.value)} /></div>
    <div class="chip-row fx-groups">${[{id:"all",label:"All"},...B].map(l=>i`<button key=${l.id} class="chip ${o===l.id?"on":""}" onClick=${()=>{m(),a(l.id)}}>${l.label}</button>`)}</div>`;return{list:c,bar:e,plain:!$.length&&o==="all"}}var dt=t=>`${N[t.m]} · ${q[t.eq]}`,z=({e:t})=>i`<span class="row-ic tinted fx-ex-ic" style=${`--c:${kt(t.m)}`}>${N[t.m].slice(0,2)}</span>`,gt={chest:"#FF453A",back:"#3B9BFF",shoulders:"#FF9F0A",arms:"#BF5AF2",legs:"#30D158",glutes:"#FF375F",core:"#5AC8FA"},kt=t=>gt[B.find(s=>s.m.includes(t))?.id]||"#8E8E93";function qt(){E(t=>i`<${vt} close=${t} />`,{tall:!0})}function vt({close:t}){let s=C(),{list:n,bar:o}=ut(s);return i`
    <${S} title="Exercises" left=${i`<button class="link" onClick=${()=>pt()}>New</button>`} right=${i`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body">
      ${o}
      <div class="card list mt8">
        ${n.length?n.map(a=>i`<button class="row tap" key=${a.id} onClick=${()=>P(a.id)}>
          <${z} e=${a} /><span class="row-main"><span class="row-title">${a.n}</span><span class="row-sub">${dt(a)}</span></span><span class="row-chev">${w.chevron()}</span>
        </button>`):i`<div class="row"><span class="row-main"><span class="row-sub">Nothing matches. Tap New to add your own exercise.</span></span></div>`}
      </div>
      <p class="tiny muted center">${n.length} exercise${n.length===1?"":"s"}</p>
    </div>`}function P(t){E(s=>i`<${wt} id=${t} close=${s} />`,{tall:!0})}function wt({id:t,close:s}){let n=C(),o=R(t,n),a=lt(n,t),u=Y(n,t),$=t.startsWith("c_"),c=()=>{s(),v(e=>{e.fitness.custom=e.fitness.custom.filter(l=>l.id!==t)}),A("Exercise deleted")};return i`
    <${S} title=${o.n} right=${i`<button class="link b" onClick=${s}>Done</button>`} />
    <div class="sheet-body">
      <div class="card fx-map"><${ct} primary=${o.m} secondary=${o.s} />
        <div class="fx-tags"><span class="pill">${N[o.m]}</span>${o.s.map(e=>i`<span class="pill muted" key=${e}>${N[e]}</span>`)}<span class="pill muted">${q[o.eq]}</span></div>
      </div>
      ${o.how?.length>0&&i`<${M} header="How to do it"><ol class="fx-how">${o.how.map((e,l)=>i`<li key=${l}>${e}</li>`)}</ol><//>`}
      <${M} header="Your record" footer=${a.length?"":"Log this exercise in a workout and your bests show up here."}>
        <div class="row"><span class="row-main"><span class="row-title">Best set</span></span><span class="row-detail">${u?T(u.set,o.t):"–"}</span></div>
        <div class="row"><span class="row-main"><span class="row-title">Times done</span></span><span class="row-detail">${a.length}</span></div>
      <//>
      ${a.length>0&&i`<${M} header="History">
        ${a.slice(0,12).map(e=>i`<div class="row" key=${e.at}><span class="row-main"><span class="row-title">${T(e.top,o.t)}${e.pb?" 🏆":""}</span>
          <span class="row-sub">${W(new Date(e.at))} · ${e.sets} set${e.sets===1?"":"s"}</span></span></div>`)}
      <//>`}
      ${$&&i`<button class="btn btn-plain danger block" onClick=${c}>Delete this exercise</button>`}
    </div>`}function J(t,{title:s="Add exercises",single:n=!1}={}){E(o=>i`<${yt} title=${s} single=${n} close=${o} onPick=${t} />`,{tall:!0})}function St(t,s=6){let n=[],o=a=>{!n.includes(a)&&n.length<s&&n.push(a)};return[...t.fitness?.workouts||[]].sort((a,u)=>u.start-a.start).forEach(a=>a.ex.forEach(u=>o(u.x))),n.length||(t.fitness?.routines||[]).forEach(a=>a.ex.forEach(u=>o(u.x))),n}function yt({title:t,single:s,close:n,onPick:o}){let a=C(),{list:u,bar:$,plain:c}=ut(a),[e,l]=D([]),r=d=>{if(m(),s){n(),o([d]);return}l(e.includes(d)?e.filter(g=>g!==d):[...e,d])},p=()=>{m(12),n(),o(e)},x=d=>i`<button class="row tap ${e.includes(d.id)?"fx-sel":""}" key=${d.id} onClick=${()=>r(d.id)}>
    <${z} e=${d} /><span class="row-main"><span class="row-title">${d.n}</span><span class="row-sub">${dt(d)}</span></span>
    ${!s&&i`<span class="fx-check ${e.includes(d.id)?"on":""}">${e.includes(d.id)?e.indexOf(d.id)+1:""}</span>`}
  </button>`,b;if(!u.length)b=i`<div class="card list mt8"><div class="row"><span class="row-main"><span class="row-sub">Nothing matches. You can make your own exercise below.</span></span></div></div>`;else if(c){let d=St(a).map(f=>u.find(y=>y.id===f)).filter(Boolean),g=[...B.map(f=>({...f,ex:u.filter(y=>f.m.includes(y.m))})),{id:"other",label:"Other",ex:u.filter(f=>!B.some(y=>y.m.includes(f.m)))}].filter(f=>f.ex.length);b=i`
      ${d.length>0&&i`<${M} header="Recent">${d.map(x)}<//>`}
      ${g.map(f=>i`<${M} key=${f.id} header=${f.label}>${f.ex.map(x)}<//>`)}`}else b=i`<div class="card list mt8">${u.map(x)}</div>`;return i`
    <${S} title=${t} left=${i`<button class="link" onClick=${n}>Cancel</button>`} />
    <div class="sheet-body ${e.length?"fx-pick-room":""}">
      ${$}
      ${b}
      <button class="btn btn-plain block" onClick=${()=>pt(d=>s?(n(),o([d])):l([...e,d]))}>${w.plus()} Make your own exercise</button>
    </div>
    ${!s&&e.length>0&&i`<div class="fx-pick-bar"><button class="btn btn-primary block big" onClick=${p}>${w.plus()} Add ${e.length} ${e.length===1?"exercise":"exercises"}</button></div>`}`}function pt(t){E(s=>i`<${Ct} close=${s} onSaved=${t} />`,{tall:!0})}function Ct({close:t,onSaved:s}){let[n,o]=D({n:"",m:"chest",eq:"machine",t:"w"}),a=c=>e=>o({...n,[c]:e.target.value}),u=n.n.trim().length>=2,$=()=>{if(!u)return;let c=`c_${I()}`;v(e=>{e.fitness.custom=[...e.fitness.custom,{id:c,n:n.n.trim().slice(0,40),m:n.m,s:[],eq:n.eq,t:n.t,how:[]}]}),m(15),A("Exercise added"),t(),s?.(c)};return i`
    <${S} title="New exercise" left=${i`<button class="link" onClick=${t}>Cancel</button>`} right=${i`<button class="link b" disabled=${!u} onClick=${$}>Save</button>`} />
    <div class="sheet-body">
      <${M}>
        <${H} label="Name"><input placeholder="e.g. Cable Y-raise" maxlength="40" value=${n.n} onInput=${a("n")} /><//>
        <${H} label="Muscle"><select value=${n.m} onChange=${a("m")}>${Object.entries(N).map(([c,e])=>i`<option value=${c}>${e}</option>`)}</select><//>
        <${H} label="Equipment"><select value=${n.eq} onChange=${a("eq")}>${Object.entries(q).map(([c,e])=>i`<option value=${c}>${e}</option>`)}</select><//>
      <//>
      <${M} header="How you log it">
        <div class="pad"><${et} options=${Object.entries(_).map(([c,e])=>({value:c,label:e.split(" ")[0]}))} value=${n.t} onChange=${c=>o({...n,t:c})} /></div>
        <p class="group-f">${_[n.t]}${n.t==="b"?", with extra weight if you add some":n.t==="t"?", with weight if you hold some":""}.</p>
      <//>
    </div>`}var L=()=>Date.now();function ft(){let[t,s]=D(C());return G(()=>st(s),[]),t}var h=t=>v(s=>{s.fitness.active&&t(s.fitness.active,s)});function Ut(t=null){let s=C();if(s.fitness.active){O({title:"Workout in progress",text:`You’ve already got “${s.fitness.active.name}” going. Finish or discard it first.`,confirm:"Open it",danger:!1,onConfirm:()=>setTimeout($t,350)});return}m(15);let n=(t?.ex||[]).map(u=>({x:u.x,reps:u.reps||"",sets:Array.from({length:Math.max(1,u.sets||3)},()=>({}))})),o=new Date().getHours(),a=t?.name||(o<11?"Morning workout":o<17?"Afternoon workout":"Evening workout");v(u=>{u.fitness.active={id:I(),start:L(),name:a,rid:t?.id||null,note:"",ex:n}}),$t()}function $t(){E(t=>i`<${Mt} close=${t} />`,{tall:!0})}var mt=t=>{let s=Math.max(0,Math.floor(t/1e3)),n=Math.floor(s/3600),o=Math.floor(s%3600/60),a=String(s%60).padStart(2,"0");return n?`${n}:${String(o).padStart(2,"0")}:${a}`:`${o}:${a}`};function Et({start:t}){let s=Q(1e3);return mt(s-t)}function Ft({restEnd:t,rest:s}){let n=Q(250),o=t?t-n:0,a=tt(0);if(G(()=>{t&&o<=0&&a.current!==t&&(a.current=t,m(300),h(c=>{delete c.restEnd}))},[o<=0,t]),!t||o<=0)return null;let u=Math.max(0,Math.min(1,o/(s*1e3))),$=c=>{m(),h(e=>{e.restEnd=Math.max(L()+1e3,(e.restEnd||L())+c*1e3)})};return i`<div class="fx-rest" role="timer" aria-live="off">
    <i style=${`width:${u*100}%`}></i>
    <button class="fx-rest-b" onClick=${()=>$(-15)}>−15</button>
    <span class="fx-rest-t"><small>Rest</small>${mt(o+999)}</span>
    <button class="fx-rest-b" onClick=${()=>$(15)}>+15</button>
    <button class="fx-rest-b skip" onClick=${()=>{m(),h(c=>{delete c.restEnd})}}>Skip</button>
  </div>`}function Mt({close:t}){let s=ft(),n=s.fitness.active;if(!n)return i`<${S} title="Workout" right=${i`<button class="link b" onClick=${t}>Done</button>`} /><div class="sheet-body"><p class="muted center pad">No workout in progress.</p></div>`;let o=n.ex.reduce((c,e)=>c+e.sets.filter(l=>l.d).length,0),a=()=>J(c=>{h(e=>{c.forEach(l=>e.ex.push({x:l,sets:[{},{},{}]}))})}),u=()=>O({title:"Discard workout",text:"Throw this workout away? Nothing from it will be saved.",confirm:"Discard workout",onConfirm:()=>{V(),v(c=>{c.fitness.active=null}),A("Workout discarded")}}),$=()=>{let c=n.ex.reduce((l,r)=>l+r.sets.filter(p=>!p.d).length,0);if(!o){O({title:"Nothing ticked yet",text:"Tick off at least one set to save this workout, or discard it.",confirm:"Discard workout",onConfirm:()=>{V(),v(l=>{l.fitness.active=null})}});return}let e=()=>{let l=n.id;v(r=>{let p=r.fitness.active,{restEnd:x,...b}=p;r.fitness.workouts.push({...b,end:L(),ex:p.ex.map(({reps:d,...g})=>({...g,sets:g.sets.filter(f=>f.d)})).filter(d=>d.sets.length)}),r.fitness.active=null}),m(30),t(),setTimeout(()=>Nt(l),380)};c?O({title:"Finish workout?",text:`${c} set${c===1?" isn’t":"s aren’t"} ticked. Unticked sets won’t be saved.`,confirm:"Finish",danger:!1,onConfirm:e}):e()};return i`
    <${S} title=${i`<span class="fx-clock"><${Et} start=${n.start} /></span>`}
      left=${i`<button class="link" aria-label="Minimise" onClick=${t}>Hide</button>`}
      right=${i`<button class="btn btn-primary sm fx-finish" onClick=${$}>Finish</button>`} />
    <div class="sheet-body fx-logger">
      <input class="fx-name" value=${n.name} maxlength="40" aria-label="Workout name" onChange=${c=>h(e=>{e.name=c.target.value.trim().slice(0,40)||e.name})} />
      <div class="fx-meta"><span>${W(new Date(n.start),{weekday:"long",day:"numeric",month:"long"})} · ${o} set${o===1?"":"s"} done</span>
        <button class="chip fx-rest-chip" aria-label="Rest time between sets, tap to change" onClick=${()=>{m();let c=[60,90,120,180],e=s.fitness.rest||90;v(l=>{l.fitness.rest=c[(c.indexOf(e)+1)%c.length]})}}>${w.clock()} Rest ${(s.fitness.rest||90)<120?`${s.fitness.rest||90} s`:`${(s.fitness.rest||90)/60} min`}</button></div>
      ${n.ex.map((c,e)=>i`<${At} key=${`${c.x}-${e}`} e=${c} i=${e} s=${s} count=${n.ex.length} />`)}
      ${!n.ex.length&&i`<p class="muted center pad">Add your first exercise to get going.</p>`}
      <button class="btn btn-tinted block" onClick=${a}>${w.plus()} Add exercises</button>
      <button class="btn btn-plain danger block" onClick=${u}>Discard workout</button>
      <div class="fx-rest-space"></div>
    </div>
    <${Ft} restEnd=${n.restEnd} rest=${s.fitness.rest||90} />`}function At({e:t,i:s,s:n,count:o}){let a=R(t.x,n),u=it(n,t.x),$=a.t,c=()=>E(l=>i`
    <${S} title=${a.n} right=${i`<button class="link b" onClick=${l}>Close</button>`} />
    <div class="sheet-body"><div class="card list">
      <button class="row tap" onClick=${()=>{l(),setTimeout(()=>P(t.x),350)}}><span class="row-main"><span class="row-title">How to do it and history</span></span><span class="row-chev">${w.chevron()}</span></button>
      ${s>0&&i`<button class="row tap" onClick=${()=>{l(),h(r=>{let[p]=r.ex.splice(s,1);r.ex.splice(s-1,0,p)})}}><span class="row-main"><span class="row-title">Move up</span></span></button>`}
      ${s<o-1&&i`<button class="row tap" onClick=${()=>{l(),h(r=>{let[p]=r.ex.splice(s,1);r.ex.splice(s+1,0,p)})}}><span class="row-main"><span class="row-title">Move down</span></span></button>`}
      <button class="row tap" onClick=${()=>{l(),setTimeout(()=>J(r=>r[0]&&h(p=>{p.ex[s]={x:r[0],sets:p.ex[s].sets.map(()=>({}))}}),{title:"Swap for",single:!0}),350)}}><span class="row-main"><span class="row-title">Swap exercise</span></span></button>
      <button class="row tap danger" onClick=${()=>{l(),h(r=>{r.ex.splice(s,1)})}}><span class="row-main"><span class="row-title">Remove from workout</span></span></button>
    </div></div>`),e=$==="t"?["kg","Secs"]:$==="b"?["+kg","Reps"]:["kg","Reps"];return i`<div class="card fx-ex">
    <div class="fx-ex-h">
      <button class="fx-ex-name" onClick=${()=>P(t.x)}><${z} e=${a} /><span><b>${a.n}</b>${t.reps&&i`<small>Target ${t.reps}${/\d$/.test(t.reps)&&$!=="t"?" reps":""}</small>`}</span></button>
      <button class="icon-btn muted" aria-label="More" onClick=${c}>•••</button>
    </div>
    <div class="fx-grid fx-grid-h"><span>Set</span><span>Previous</span><span>${e[0]}</span><span>${e[1]}</span><span></span></div>
    ${t.sets.map((l,r)=>i`<${Dt} key=${r} x=${l} j=${r} i=${s} t=${$} prev=${u[r]||u[u.length-1]} />`)}
    <div class="fx-ex-f">
      <button class="link sm" onClick=${()=>{m(),h(l=>{let r=l.ex[s].sets,p=r[r.length-1]||{};r.push({kg:p.kg,r:void 0,s:void 0})})}}>${w.plus()} Add set</button>
      ${t.sets.length>1&&i`<button class="link sm muted" onClick=${()=>h(l=>{l.ex[s].sets.pop()})}>Remove set</button>`}
    </div>
  </div>`}var X=t=>{let s=parseFloat(String(t).replace(",","."));return Number.isFinite(s)&&s>=0?Math.min(s,9999):void 0};function Dt({x:t,j:s,i:n,t:o,prev:a}){let u=o==="t"?"s":"r",$=a?.kg!=null?ot(a.kg):o==="w"?"0":"–",c=a?String(o==="t"?a.s||"":a.r||""):"",e=(r,p)=>h(x=>{let b=x.ex[n]?.sets[s];b&&(p===void 0?delete b[r]:b[r]=p)}),l=()=>{let r=C(),p=r.fitness.active,x=p?.ex[n]?.sets[s];if(!x)return;if(x.d){m(),h(F=>{let k=F.ex[n].sets[s];k.d=!1,delete k.pb});return}let b=x.kg??a?.kg??(o==="w"?void 0:0),d=x[u]??(a?a[u]:void 0);if(o==="w"&&!(b>=0&&b!==void 0)||!d){A(o==="t"?"Add the time first":o==="w"?"Add the weight and reps first":"Add the reps first");return}let g=p.ex[n].x,f=Y(r,g,p.start),y={kg:b,[u]:d},Z=K(y,o),bt=Math.max(0,...p.ex.flatMap(F=>F.x===g?F.sets.filter(k=>k.d&&!k.w&&k!==x).map(k=>K(k,o)):[])),U=!x.w&&f&&Z>f.score&&Z>bt;m(U?[20,40,30]:18),h(F=>{let k=F.ex[n].sets[s];Object.assign(k,y,{d:!0}),U&&(F.ex.forEach(j=>j.x===g&&j.sets.forEach(ht=>delete ht.pb)),k.pb=!0),F.restEnd=L()+(C().fitness.rest||90)*1e3}),U&&A(`🏆 New best on ${R(g,r).n}: ${T(y,o)}`)};return i`<div class="fx-grid fx-set ${t.d?"done":""} ${t.pb?"pb":""}">
    <span class="fx-setno" aria-label=${`Set ${s+1}`}>${s+1}</span>
    <span class="fx-prev">${a?T(a,o):"–"}</span>
    <input type="number" inputmode="decimal" step="any" enterkeyhint="next" placeholder=${$} value=${t.kg??""} aria-label=${o==="b"?"Extra weight in kg":"Weight in kg"}
      onChange=${r=>e("kg",X(r.target.value))} />
    <input type="number" inputmode=${"numeric"} step="1" enterkeyhint="done" placeholder=${c} value=${t[u]??""} aria-label=${o==="t"?"Seconds":"Reps"}
      onChange=${r=>e(u,X(r.target.value)!==void 0?Math.round(X(r.target.value)):void 0)} />
    <button class="fx-tick ${t.d?"on":""}" aria-pressed=${!!t.d} aria-label="Set done" onClick=${l}>${w.check()}</button>
  </div>`}function Nt(t){E(s=>i`<${Rt} id=${t} close=${s} />`,{tall:!0})}function Rt({id:t,close:s}){let n=ft(),o=n.fitness.workouts.find(e=>e.id===t);if(!o)return null;let a=at(o,n),u=o.ex.flatMap(e=>e.sets.filter(l=>l.pb).map(l=>({n:R(e.x,n).n,text:T(l,R(e.x,n).t)}))),$=n.fitness.workouts.length,c=()=>{v(e=>{e.fitness.routines.push({id:I(),name:o.name,ex:o.ex.map(l=>({x:l.x,sets:l.sets.filter(r=>!r.w).length||1,reps:""}))})}),A("Saved as a routine"),m(15)};return i`
    <${S} title="Workout done" right=${i`<button class="link b" onClick=${s}>Done</button>`} />
    <div class="sheet-body">
      <div class="fx-done"><div class="ready-ring fx-ring"><span>✓</span></div>
        <h2>${o.name}</h2><p class="muted">Workout number ${$}. Nice work.</p></div>
      <div class="tiles fx-tiles">
        <div class="tile"><span class="tile-k">Time</span><b>${a.mins}</b><span class="tile-u">minute${a.mins===1?"":"s"}</span></div>
        <div class="tile"><span class="tile-k">Sets</span><b>${a.sets}</b><span class="tile-u">done</span></div>
        <div class="tile"><span class="tile-k">Volume</span><b>${a.volume>=1e3?`${(a.volume/1e3).toFixed(1)}t`:Math.round(a.volume)}</b><span class="tile-u">${a.volume>=1e3?"tonnes lifted":"kg lifted"}</span></div>
      </div>
      ${u.length>0&&i`<div class="card list mt12">${u.map((e,l)=>i`<div class="row" key=${l}><span class="row-ic tinted" style="--c:#FFC21A">🏆</span>
        <span class="row-main"><span class="row-title">New best: ${e.n}</span><span class="row-sub">${e.text}</span></span></div>`)}</div>`}
      ${!o.rid&&i`<button class="btn btn-tinted block" onClick=${c}>Save as a routine</button>`}
    </div>`}export{z as a,qt as b,P as c,J as d,Ut as e,$t as f,Et as g,Nt as h};
