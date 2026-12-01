import{a as ct}from"./c-I4BUYCZA.js";import{a as R,b as B,c as W,d as _,f as N,g as nt,j as at,l as T,m as K,o as ot,q as it,r as Y,s as lt}from"./c-M6N4V5QE.js";import{m as O}from"./c-PTRVT5TM.js";import{Ba as m,Ca as Q,Da as g,Ha as E,Ia as V,Ka as S,Ma as et,O as L,Oa as F,Q as I,Qa as H,S as C,T as st,Ua as A,W as w,b as D,c as G,e as tt,f as o}from"./c-CXTOVRCJ.js";var rt=t=>t.toLowerCase().replace(/[^a-z0-9]+/g," ").trim();function pt(t){let[s,n]=D(""),[a,i]=D("all"),p=B.find(l=>l.id===a),$=rt(s).split(" ").filter(Boolean),c=nt(t).filter(l=>{if(p&&!p.m.includes(l.m))return!1;if(!$.length)return!0;let r=rt(`${l.n} ${R[l.m]} ${W[l.eq]}`);return $.every(d=>r.includes(d))}).sort((l,r)=>l.n.localeCompare(r.n)),e=o`
    <div class="card search"><span class="search-ic">${g.search()}</span><input placeholder="Search exercises" autocapitalize="none" autocorrect="off" spellcheck="false" value=${s} onInput=${l=>n(l.target.value)} /></div>
    <div class="chip-row fx-groups">${[{id:"all",label:"All"},...B].map(l=>o`<button key=${l.id} class="chip ${a===l.id?"on":""}" onClick=${()=>{m(),i(l.id)}}>${l.label}</button>`)}</div>`;return{list:c,bar:e,plain:!$.length&&a==="all"}}var ut=t=>`${R[t.m]} · ${W[t.eq]}`,z=({e:t})=>o`<span class="row-ic tinted fx-ex-ic" style=${`--c:${kt(t.m)}`}>${R[t.m].slice(0,2)}</span>`,gt={chest:"#FF453A",back:"#3B9BFF",shoulders:"#FF9F0A",arms:"#BF5AF2",legs:"#30D158",glutes:"#FF375F",core:"#5AC8FA"},kt=t=>gt[B.find(s=>s.m.includes(t))?.id]||"#8E8E93";function Wt(){E(t=>o`<${vt} close=${t} />`,{tall:!0})}function vt({close:t}){let s=C(),{list:n,bar:a}=pt(s);return o`
    <${S} title="Exercises" left=${o`<button class="link" onClick=${()=>dt()}>New</button>`} right=${o`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body">
      ${a}
      <div class="card list mt8">
        ${n.length?n.map(i=>o`<button class="row tap" key=${i.id} onClick=${()=>P(i.id)}>
          <${z} e=${i} /><span class="row-main"><span class="row-title">${i.n}</span><span class="row-sub">${ut(i)}</span></span><span class="row-chev">${g.chevron()}</span>
        </button>`):o`<div class="row"><span class="row-main"><span class="row-sub">Nothing matches. Tap New to add your own exercise.</span></span></div>`}
      </div>
      <p class="tiny muted center">${n.length} exercise${n.length===1?"":"s"}</p>
    </div>`}function P(t){E(s=>o`<${wt} id=${t} close=${s} />`,{tall:!0})}function wt({id:t,close:s}){let n=C(),a=N(t,n),i=lt(n,t),p=Y(n,t),$=t.startsWith("c_"),c=()=>{s(),w(e=>{e.fitness.custom=e.fitness.custom.filter(l=>l.id!==t)}),A("Exercise deleted")};return o`
    <${S} title=${a.n} right=${o`<button class="link b" onClick=${s}>Done</button>`} />
    <div class="sheet-body">
      <div class="card fx-map"><${ct} primary=${a.m} secondary=${a.s} />
        <div class="fx-tags"><span class="pill">${R[a.m]}</span>${a.s.map(e=>o`<span class="pill muted" key=${e}>${R[e]}</span>`)}<span class="pill muted">${W[a.eq]}</span></div>
      </div>
      ${a.how?.length>0&&o`<${F} header="How to do it"><ol class="fx-how">${a.how.map((e,l)=>o`<li key=${l}>${e}</li>`)}</ol><//>`}
      <${F} header="Your record" footer=${i.length?"":"Log this exercise in a workout and your bests show up here."}>
        <div class="row"><span class="row-main"><span class="row-title">Best set</span></span><span class="row-detail">${p?T(p.set,a.t):"–"}</span></div>
        <div class="row"><span class="row-main"><span class="row-title">Times done</span></span><span class="row-detail">${i.length}</span></div>
      <//>
      ${i.length>0&&o`<${F} header="History">
        ${i.slice(0,12).map(e=>o`<div class="row" key=${e.at}><span class="row-main"><span class="row-title">${T(e.top,a.t)}${e.pb?o`<span class="pb-tag">Best</span>`:""}</span>
          <span class="row-sub">${L(new Date(e.at))} · ${e.sets} set${e.sets===1?"":"s"}</span></span></div>`)}
      <//>`}
      ${$&&o`<button class="btn btn-plain danger block" onClick=${c}>Delete This Exercise</button>`}
    </div>`}function J(t,{title:s="Add exercises",single:n=!1}={}){E(a=>o`<${yt} title=${s} single=${n} close=${a} onPick=${t} />`,{tall:!0})}function St(t,s=6){let n=[],a=i=>{!n.includes(i)&&n.length<s&&n.push(i)};return[...t.fitness?.workouts||[]].sort((i,p)=>p.start-i.start).forEach(i=>i.ex.forEach(p=>a(p.x))),n.length||(t.fitness?.routines||[]).forEach(i=>i.ex.forEach(p=>a(p.x))),n}function yt({title:t,single:s,close:n,onPick:a}){let i=C(),{list:p,bar:$,plain:c}=pt(i),[e,l]=D([]),r=u=>{if(m(),s){n(),a([u]);return}l(e.includes(u)?e.filter(k=>k!==u):[...e,u])},d=()=>{m(12),n(),a(e)},x=u=>o`<button class="row tap ${e.includes(u.id)?"fx-sel":""}" key=${u.id} onClick=${()=>r(u.id)}>
    <${z} e=${u} /><span class="row-main"><span class="row-title">${u.n}</span><span class="row-sub">${ut(u)}</span></span>
    ${!s&&o`<span class="fx-check ${e.includes(u.id)?"on":""}">${e.includes(u.id)?e.indexOf(u.id)+1:""}</span>`}
  </button>`,b;if(!p.length)b=o`<div class="card list mt8"><div class="row"><span class="row-main"><span class="row-sub">Nothing matches. You can make your own exercise below.</span></span></div></div>`;else if(c){let u=St(i).map(f=>p.find(y=>y.id===f)).filter(Boolean),k=[...B.map(f=>({...f,ex:p.filter(y=>f.m.includes(y.m))})),{id:"other",label:"Other",ex:p.filter(f=>!B.some(y=>y.m.includes(f.m)))}].filter(f=>f.ex.length);b=o`
      ${u.length>0&&o`<${F} header="Recent">${u.map(x)}<//>`}
      ${k.map(f=>o`<${F} key=${f.id} header=${f.label}>${f.ex.map(x)}<//>`)}`}else b=o`<div class="card list mt8">${p.map(x)}</div>`;return o`
    <${S} title=${t} left=${o`<button class="link" onClick=${n}>Cancel</button>`} />
    <div class="sheet-body ${e.length?"fx-pick-room":""}">
      ${$}
      ${b}
      <button class="btn btn-plain block" onClick=${()=>dt(u=>s?(n(),a([u])):l([...e,u]))}>${g.plus()} Make Your Own Exercise</button>
    </div>
    ${!s&&e.length>0&&o`<div class="fx-pick-bar"><button class="btn btn-primary block big" onClick=${d}>${g.plus()} Add ${e.length} ${e.length===1?"exercise":"exercises"}</button></div>`}`}function dt(t){E(s=>o`<${Ct} close=${s} onSaved=${t} />`,{tall:!0})}function Ct({close:t,onSaved:s}){let[n,a]=D({n:"",m:"chest",eq:"machine",t:"w"}),i=c=>e=>a({...n,[c]:e.target.value}),p=n.n.trim().length>=2,$=()=>{if(!p)return;let c=`c_${I()}`;w(e=>{e.fitness.custom=[...e.fitness.custom,{id:c,n:n.n.trim().slice(0,40),m:n.m,s:[],eq:n.eq,t:n.t,how:[]}]}),m(15),A("Exercise added"),t(),s?.(c)};return o`
    <${S} title="New exercise" left=${o`<button class="link" onClick=${t}>Cancel</button>`} right=${o`<button class="link b" disabled=${!p} onClick=${$}>Save</button>`} />
    <div class="sheet-body">
      <${F}>
        <${H} label="Name"><input placeholder="e.g. Cable Y-raise" maxlength="40" value=${n.n} onInput=${i("n")} /><//>
        <${H} label="Muscle"><select value=${n.m} onChange=${i("m")}>${Object.entries(R).map(([c,e])=>o`<option value=${c}>${e}</option>`)}</select><//>
        <${H} label="Equipment"><select value=${n.eq} onChange=${i("eq")}>${Object.entries(W).map(([c,e])=>o`<option value=${c}>${e}</option>`)}</select><//>
      <//>
      <${F} header="How you log it">
        <div class="pad"><${et} options=${Object.entries(_).map(([c,e])=>({value:c,label:e.split(" ")[0]}))} value=${n.t} onChange=${c=>a({...n,t:c})} /></div>
        <p class="group-f">${_[n.t]}${n.t==="b"?", with extra weight if you add some":n.t==="t"?", with weight if you hold some":""}.</p>
      <//>
    </div>`}var q=()=>Date.now();function ft(){let[t,s]=D(C());return G(()=>st(s),[]),t}var h=t=>w(s=>{s.fitness.active&&t(s.fitness.active,s)});function Ut(t=null){let s=C();if(s.fitness.active){O({title:"Workout in progress",text:`You’ve already got “${s.fitness.active.name}” going. Finish or discard it first.`,confirm:"Open It",danger:!1,onConfirm:()=>setTimeout($t,350)});return}m(15);let n=(t?.ex||[]).map(p=>({x:p.x,reps:p.reps||"",sets:Array.from({length:Math.max(1,p.sets||3)},()=>({}))})),a=new Date().getHours(),i=t?.name||(a<11?"Morning workout":a<17?"Afternoon workout":"Evening workout");w(p=>{p.fitness.active={id:I(),start:q(),name:i,rid:t?.id||null,note:"",ex:n}}),$t()}function $t(){E(t=>o`<${Ft} close=${t} />`,{tall:!0})}var mt=t=>{let s=Math.max(0,Math.floor(t/1e3)),n=Math.floor(s/3600),a=Math.floor(s%3600/60),i=String(s%60).padStart(2,"0");return n?`${n}:${String(a).padStart(2,"0")}:${i}`:`${a}:${i}`};function Et({start:t}){let s=Q(1e3);return mt(s-t)}function Mt({restEnd:t,rest:s}){let n=Q(250),a=t?t-n:0,i=tt(0);if(G(()=>{t&&a<=0&&i.current!==t&&(i.current=t,m(300),h(c=>{delete c.restEnd}))},[a<=0,t]),!t||a<=0)return null;let p=Math.max(0,Math.min(1,a/(s*1e3))),$=c=>{m(),h(e=>{e.restEnd=Math.max(q()+1e3,(e.restEnd||q())+c*1e3)})};return o`<div class="fx-rest" role="timer" aria-live="off">
    <i style=${`width:${p*100}%`}></i>
    <button class="fx-rest-b" onClick=${()=>$(-15)}>−15</button>
    <span class="fx-rest-t"><small>Rest</small>${mt(a+999)}</span>
    <button class="fx-rest-b" onClick=${()=>$(15)}>+15</button>
    <button class="fx-rest-b skip" onClick=${()=>{m(),h(c=>{delete c.restEnd})}}>Skip</button>
  </div>`}function Ft({close:t}){let s=ft(),n=s.fitness.active;if(!n)return o`<${S} title="Workout" right=${o`<button class="link b" onClick=${t}>Done</button>`} /><div class="sheet-body"><p class="muted center pad">No workout in progress.</p></div>`;let a=n.ex.reduce((c,e)=>c+e.sets.filter(l=>l.d).length,0),i=()=>J(c=>{h(e=>{c.forEach(l=>e.ex.push({x:l,sets:[{},{},{}]}))})}),p=()=>O({title:"Discard workout",text:"Throw this workout away? Nothing from it will be saved.",confirm:"Discard Workout",onConfirm:()=>{V(),w(c=>{c.fitness.active=null}),A("Workout discarded")}}),$=()=>{let c=n.ex.reduce((l,r)=>l+r.sets.filter(d=>!d.d).length,0);if(!a){O({title:"Nothing ticked yet",text:"Tick off at least one set to save this workout, or discard it.",confirm:"Discard Workout",onConfirm:()=>{V(),w(l=>{l.fitness.active=null})}});return}let e=()=>{let l=n.id;w(r=>{let d=r.fitness.active,{restEnd:x,...b}=d;r.fitness.workouts.push({...b,end:q(),ex:d.ex.map(({reps:u,...k})=>({...k,sets:k.sets.filter(f=>f.d)})).filter(u=>u.sets.length)}),r.fitness.active=null}),m(30),t(),setTimeout(()=>Rt(l),380)};c?O({title:"Finish workout?",text:`${c} set${c===1?" isn’t":"s aren’t"} ticked. Unticked sets won’t be saved.`,confirm:"Finish",danger:!1,onConfirm:e}):e()};return o`
    <${S} title=${o`<span class="fx-clock"><${Et} start=${n.start} /></span>`}
      left=${o`<button class="link" aria-label="Minimise" onClick=${t}>Hide</button>`}
      right=${o`<button class="btn btn-primary sm fx-finish" onClick=${$}>Finish</button>`} />
    <div class="sheet-body fx-logger">
      <input class="fx-name" value=${n.name} maxlength="40" aria-label="Workout name" onChange=${c=>h(e=>{e.name=c.target.value.trim().slice(0,40)||e.name})} />
      <div class="fx-meta"><span>${L(new Date(n.start),{weekday:"long",day:"numeric",month:"long"})} · ${a} set${a===1?"":"s"} done</span>
        <button class="chip fx-rest-chip" aria-label="Rest time between sets, tap to change" onClick=${()=>{m();let c=[60,90,120,180],e=s.fitness.rest||90;w(l=>{l.fitness.rest=c[(c.indexOf(e)+1)%c.length]})}}>${g.clock()} Rest ${(s.fitness.rest||90)<120?`${s.fitness.rest||90} s`:`${(s.fitness.rest||90)/60} min`}</button></div>
      ${n.ex.map((c,e)=>o`<${At} key=${`${c.x}-${e}`} e=${c} i=${e} s=${s} count=${n.ex.length} />`)}
      ${!n.ex.length&&o`<p class="muted center pad">Add your first exercise to get going.</p>`}
      <button class="btn btn-tinted block" onClick=${i}>${g.plus()} Add Exercises</button>
      <button class="btn btn-plain danger block" onClick=${p}>Discard Workout</button>
      <div class="fx-rest-space"></div>
    </div>
    <${Mt} restEnd=${n.restEnd} rest=${s.fitness.rest||90} />`}function At({e:t,i:s,s:n,count:a}){let i=N(t.x,n),p=it(n,t.x),$=i.t,c=()=>E(l=>o`
    <${S} title=${i.n} right=${o`<button class="link b" onClick=${l}>Close</button>`} />
    <div class="sheet-body"><div class="card list">
      <button class="row tap" onClick=${()=>{l(),setTimeout(()=>P(t.x),350)}}><span class="row-main"><span class="row-title">How to do it and history</span></span><span class="row-chev">${g.chevron()}</span></button>
      ${s>0&&o`<button class="row tap" onClick=${()=>{l(),h(r=>{let[d]=r.ex.splice(s,1);r.ex.splice(s-1,0,d)})}}><span class="row-main"><span class="row-title">Move up</span></span></button>`}
      ${s<a-1&&o`<button class="row tap" onClick=${()=>{l(),h(r=>{let[d]=r.ex.splice(s,1);r.ex.splice(s+1,0,d)})}}><span class="row-main"><span class="row-title">Move down</span></span></button>`}
      <button class="row tap" onClick=${()=>{l(),setTimeout(()=>J(r=>r[0]&&h(d=>{d.ex[s]={x:r[0],sets:d.ex[s].sets.map(()=>({}))}}),{title:"Swap for",single:!0}),350)}}><span class="row-main"><span class="row-title">Swap exercise</span></span></button>
      <button class="row tap danger" onClick=${()=>{l(),h(r=>{r.ex.splice(s,1)})}}><span class="row-main"><span class="row-title">Remove from workout</span></span></button>
    </div></div>`),e=$==="t"?["kg","Secs"]:$==="b"?["+kg","Reps"]:["kg","Reps"];return o`<div class="card fx-ex">
    <div class="fx-ex-h">
      <button class="fx-ex-name" onClick=${()=>P(t.x)}><${z} e=${i} /><span><b>${i.n}</b>${t.reps&&o`<small>Target ${t.reps}${/\d$/.test(t.reps)&&$!=="t"?" reps":""}</small>`}</span></button>
      <button class="icon-btn muted" aria-label="More" onClick=${c}>•••</button>
    </div>
    <div class="fx-grid fx-grid-h"><span>Set</span><span>Previous</span><span>${e[0]}</span><span>${e[1]}</span><span></span></div>
    ${t.sets.map((l,r)=>o`<${Dt} key=${r} x=${l} j=${r} i=${s} t=${$} prev=${p[r]||p[p.length-1]} />`)}
    <div class="fx-ex-f">
      <button class="link sm" onClick=${()=>{m(),h(l=>{let r=l.ex[s].sets,d=r[r.length-1]||{};r.push({kg:d.kg,r:void 0,s:void 0})})}}>${g.plus()} Add set</button>
      ${t.sets.length>1&&o`<button class="link sm muted" onClick=${()=>h(l=>{l.ex[s].sets.pop()})}>Remove set</button>`}
    </div>
  </div>`}var X=t=>{let s=parseFloat(String(t).replace(",","."));return Number.isFinite(s)&&s>=0?Math.min(s,9999):void 0};function Dt({x:t,j:s,i:n,t:a,prev:i}){let p=a==="t"?"s":"r",$=i?.kg!=null?at(i.kg):a==="w"?"0":"–",c=i?String(a==="t"?i.s||"":i.r||""):"",e=(r,d)=>h(x=>{let b=x.ex[n]?.sets[s];b&&(d===void 0?delete b[r]:b[r]=d)}),l=()=>{let r=C(),d=r.fitness.active,x=d?.ex[n]?.sets[s];if(!x)return;if(x.d){m(),h(M=>{let v=M.ex[n].sets[s];v.d=!1,delete v.pb});return}let b=x.kg??i?.kg??(a==="w"?void 0:0),u=x[p]??(i?i[p]:void 0);if(a==="w"&&!(b>=0&&b!==void 0)||!u){A(a==="t"?"Add the time first":a==="w"?"Add the weight and reps first":"Add the reps first");return}let k=d.ex[n].x,f=Y(r,k,d.start),y={kg:b,[p]:u},Z=K(y,a),bt=Math.max(0,...d.ex.flatMap(M=>M.x===k?M.sets.filter(v=>v.d&&!v.w&&v!==x).map(v=>K(v,a)):[])),U=!x.w&&f&&Z>f.score&&Z>bt;m(U?[20,40,30]:18),h(M=>{let v=M.ex[n].sets[s];Object.assign(v,y,{d:!0}),U&&(M.ex.forEach(j=>j.x===k&&j.sets.forEach(ht=>delete ht.pb)),v.pb=!0),M.restEnd=q()+(C().fitness.rest||90)*1e3}),U&&A(`New best on ${N(k,r).n}: ${T(y,a)}`)};return o`<div class="fx-grid fx-set ${t.d?"done":""} ${t.pb?"pb":""}">
    <span class="fx-setno" aria-label=${`Set ${s+1}`}>${s+1}</span>
    <span class="fx-prev">${i?T(i,a):"–"}</span>
    <input type="number" inputmode="decimal" step="any" enterkeyhint="next" placeholder=${$} value=${t.kg??""} aria-label=${a==="b"?"Extra weight in kg":"Weight in kg"}
      onChange=${r=>e("kg",X(r.target.value))} />
    <input type="number" inputmode=${"numeric"} step="1" enterkeyhint="done" placeholder=${c} value=${t[p]??""} aria-label=${a==="t"?"Seconds":"Reps"}
      onChange=${r=>e(p,X(r.target.value)!==void 0?Math.round(X(r.target.value)):void 0)} />
    <button class="fx-tick ${t.d?"on":""}" aria-pressed=${!!t.d} aria-label="Set done" onClick=${l}>${g.check()}</button>
  </div>`}function Rt(t){E(s=>o`<${Nt} id=${t} close=${s} />`,{tall:!0})}function Nt({id:t,close:s}){let n=ft(),a=n.fitness.workouts.find(e=>e.id===t);if(!a)return null;let i=ot(a,n),p=a.ex.flatMap(e=>e.sets.filter(l=>l.pb).map(l=>({n:N(e.x,n).n,text:T(l,N(e.x,n).t)}))),$=n.fitness.workouts.length,c=()=>{w(e=>{e.fitness.routines.push({id:I(),name:a.name,ex:a.ex.map(l=>({x:l.x,sets:l.sets.filter(r=>!r.w).length||1,reps:""}))})}),A("Saved as a routine"),m(15)};return o`
    <${S} title="Workout done" right=${o`<button class="link b" onClick=${s}>Done</button>`} />
    <div class="sheet-body">
      <div class="fx-done"><div class="ready-ring fx-ring"><span>✓</span></div>
        <h2>${a.name}</h2><p class="muted">Workout number ${$}. Nice work.</p></div>
      <div class="tiles fx-tiles">
        <div class="tile"><span class="tile-k">Time</span><b>${i.mins}</b><span class="tile-u">minute${i.mins===1?"":"s"}</span></div>
        <div class="tile"><span class="tile-k">Sets</span><b>${i.sets}</b><span class="tile-u">done</span></div>
        <div class="tile"><span class="tile-k">Volume</span><b>${i.volume>=1e3?`${(i.volume/1e3).toFixed(1)}t`:Math.round(i.volume)}</b><span class="tile-u">${i.volume>=1e3?"tonnes lifted":"kg lifted"}</span></div>
      </div>
      ${p.length>0&&o`<div class="card list mt12">${p.map((e,l)=>o`<div class="row" key=${l}><span class="row-ic tinted" style="--c:#AEB6C6">${g.star()}</span>
        <span class="row-main"><span class="row-title">New best: ${e.n}</span><span class="row-sub">${e.text}</span></span></div>`)}</div>`}
      ${!a.rid&&o`<button class="btn btn-tinted block" onClick=${c}>Save as a Routine</button>`}
    </div>`}export{z as a,Wt as b,P as c,J as d,Ut as e,$t as f,Et as g,Rt as h};
