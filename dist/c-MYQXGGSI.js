import{a as ct}from"./c-YKTUOORS.js";import{a as F,b as W,c as q,d as _,f as M,g as nt,i as ot,j as A,k as K,l as at,n as it,o as H,p as lt}from"./c-TEI7SCNU.js";import{n as T}from"./c-BT3WJYJV.js";import{Ba as $,Ca as Q,Da as h,Ha as w,Ia as V,Ka as x,Ma as et,O,Oa as D,Q as R,Qa as L,S as v,T as st,Ua as C,W as b,b as E,c as G,e as tt,f as l}from"./c-6F62DJ77.js";var rt=t=>t.toLowerCase().replace(/[^a-z0-9]+/g," ").trim();function ut(t){let[s,n]=E(""),[o,c]=E("all"),u=W.find(i=>i.id===o),d=rt(s).split(" ").filter(Boolean),r=nt(t).filter(i=>{if(u&&!u.m.includes(i.m))return!1;if(!d.length)return!0;let a=rt(`${i.n} ${F[i.m]} ${q[i.eq]}`);return d.every(p=>a.includes(p))}).sort((i,a)=>i.n.localeCompare(a.n)),e=l`
    <div class="card search"><span class="search-ic">${h.search()}</span><input placeholder="Search exercises" autocapitalize="none" autocorrect="off" spellcheck="false" value=${s} onInput=${i=>n(i.target.value)} /></div>
    <div class="chip-row fx-groups">${[{id:"all",label:"All"},...W].map(i=>l`<button key=${i.id} class="chip ${o===i.id?"on":""}" onClick=${()=>{$(),c(i.id)}}>${i.label}</button>`)}</div>`;return{list:r,bar:e}}var dt=t=>`${F[t.m]} · ${q[t.eq]}`,P=({e:t})=>l`<span class="row-ic tinted fx-ex-ic" style=${`--c:${kt(t.m)}`}>${F[t.m].slice(0,2)}</span>`,gt={chest:"#FF453A",back:"#3B9BFF",shoulders:"#FF9F0A",arms:"#BF5AF2",legs:"#30D158",glutes:"#FF375F",core:"#5AC8FA"},kt=t=>gt[W.find(s=>s.m.includes(t))?.id]||"#8E8E93";function It(){w(t=>l`<${vt} close=${t} />`,{tall:!0})}function vt({close:t}){let s=v(),{list:n,bar:o}=ut(s);return l`
    <${x} title="Exercises" left=${l`<button class="link" onClick=${()=>pt()}>New</button>`} right=${l`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body">
      ${o}
      <div class="card list mt8">
        ${n.length?n.map(c=>l`<button class="row tap" key=${c.id} onClick=${()=>z(c.id)}>
          <${P} e=${c} /><span class="row-main"><span class="row-title">${c.n}</span><span class="row-sub">${dt(c)}</span></span><span class="row-chev">${h.chevron()}</span>
        </button>`):l`<div class="row"><span class="row-main"><span class="row-sub">Nothing matches. Tap New to add your own exercise.</span></span></div>`}
      </div>
      <p class="tiny muted center">${n.length} exercise${n.length===1?"":"s"}</p>
    </div>`}function z(t){w(s=>l`<${wt} id=${t} close=${s} />`,{tall:!0})}function wt({id:t,close:s}){let n=v(),o=M(t,n),c=lt(n,t),u=H(n,t),d=t.startsWith("c_"),r=()=>{s(),b(e=>{e.fitness.custom=e.fitness.custom.filter(i=>i.id!==t)}),C("Exercise deleted")};return l`
    <${x} title=${o.n} right=${l`<button class="link b" onClick=${s}>Done</button>`} />
    <div class="sheet-body">
      <div class="card fx-map"><${ct} primary=${o.m} secondary=${o.s} />
        <div class="fx-tags"><span class="pill">${F[o.m]}</span>${o.s.map(e=>l`<span class="pill muted" key=${e}>${F[e]}</span>`)}<span class="pill muted">${q[o.eq]}</span></div>
      </div>
      ${o.how?.length>0&&l`<${D} header="How to do it"><ol class="fx-how">${o.how.map((e,i)=>l`<li key=${i}>${e}</li>`)}</ol><//>`}
      <${D} header="Your record" footer=${c.length?"":"Log this exercise in a workout and your bests show up here."}>
        <div class="row"><span class="row-main"><span class="row-title">Best set</span></span><span class="row-detail">${u?A(u.set,o.t):"–"}</span></div>
        <div class="row"><span class="row-main"><span class="row-title">Times done</span></span><span class="row-detail">${c.length}</span></div>
      <//>
      ${c.length>0&&l`<${D} header="History">
        ${c.slice(0,12).map(e=>l`<div class="row" key=${e.at}><span class="row-main"><span class="row-title">${A(e.top,o.t)}${e.pb?" 🏆":""}</span>
          <span class="row-sub">${O(new Date(e.at))} · ${e.sets} set${e.sets===1?"":"s"}</span></span></div>`)}
      <//>`}
      ${d&&l`<button class="btn btn-plain danger block" onClick=${r}>Delete this exercise</button>`}
    </div>`}function J(t,{title:s="Add exercises"}={}){w(n=>l`<${St} title=${s} close=${n} onPick=${t} />`,{tall:!0})}function St({title:t,close:s,onPick:n}){let o=v(),{list:c,bar:u}=ut(o),[d,r]=E([]),e=a=>{$(),r(d.includes(a)?d.filter(p=>p!==a):[...d,a])},i=()=>{s(),n(d)};return l`
    <${x} title=${t} left=${l`<button class="link" onClick=${s}>Cancel</button>`}
      right=${l`<button class="link b" disabled=${!d.length} onClick=${i}>Add${d.length?` (${d.length})`:""}</button>`} />
    <div class="sheet-body">
      ${u}
      <div class="card list mt8">
        ${c.map(a=>l`<button class="row tap ${d.includes(a.id)?"fx-sel":""}" key=${a.id} onClick=${()=>e(a.id)}>
          <${P} e=${a} /><span class="row-main"><span class="row-title">${a.n}</span><span class="row-sub">${dt(a)}</span></span>
          <span class="fx-check ${d.includes(a.id)?"on":""}">${d.includes(a.id)?d.indexOf(a.id)+1:""}</span>
        </button>`)}
      </div>
      <button class="btn btn-plain block" onClick=${()=>pt(a=>r([...d,a]))}>${h.plus()} Make your own exercise</button>
    </div>`}function pt(t){w(s=>l`<${Ct} close=${s} onSaved=${t} />`,{tall:!0})}function Ct({close:t,onSaved:s}){let[n,o]=E({n:"",m:"chest",eq:"machine",t:"w"}),c=r=>e=>o({...n,[r]:e.target.value}),u=n.n.trim().length>=2,d=()=>{if(!u)return;let r=`c_${R()}`;b(e=>{e.fitness.custom=[...e.fitness.custom,{id:r,n:n.n.trim().slice(0,40),m:n.m,s:[],eq:n.eq,t:n.t,how:[]}]}),$(15),C("Exercise added"),t(),s?.(r)};return l`
    <${x} title="New exercise" left=${l`<button class="link" onClick=${t}>Cancel</button>`} right=${l`<button class="link b" disabled=${!u} onClick=${d}>Save</button>`} />
    <div class="sheet-body">
      <${D}>
        <${L} label="Name"><input placeholder="e.g. Cable Y-raise" maxlength="40" value=${n.n} onInput=${c("n")} /><//>
        <${L} label="Muscle"><select value=${n.m} onChange=${c("m")}>${Object.entries(F).map(([r,e])=>l`<option value=${r}>${e}</option>`)}</select><//>
        <${L} label="Equipment"><select value=${n.eq} onChange=${c("eq")}>${Object.entries(q).map(([r,e])=>l`<option value=${r}>${e}</option>`)}</select><//>
      <//>
      <${D} header="How you log it">
        <div class="pad"><${et} options=${Object.entries(_).map(([r,e])=>({value:r,label:e.split(" ")[0]}))} value=${n.t} onChange=${r=>o({...n,t:r})} /></div>
        <p class="group-f">${_[n.t]}${n.t==="b"?", with extra weight if you add some":n.t==="t"?", with weight if you hold some":""}.</p>
      <//>
    </div>`}var B=()=>Date.now();function ft(){let[t,s]=E(v());return G(()=>st(s),[]),t}var f=t=>b(s=>{s.fitness.active&&t(s.fitness.active,s)});function Ut(t=null){let s=v();if(s.fitness.active){T({title:"Workout in progress",text:`You’ve already got “${s.fitness.active.name}” going. Finish or discard it first.`,confirm:"Open it",danger:!1,onConfirm:()=>setTimeout($t,350)});return}$(15);let n=(t?.ex||[]).map(u=>({x:u.x,reps:u.reps||"",sets:Array.from({length:Math.max(1,u.sets||3)},()=>({}))})),o=new Date().getHours(),c=t?.name||(o<11?"Morning workout":o<17?"Afternoon workout":"Evening workout");b(u=>{u.fitness.active={id:R(),start:B(),name:c,rid:t?.id||null,note:"",ex:n}}),$t()}function $t(){w(t=>l`<${Ft} close=${t} />`,{tall:!0})}var mt=t=>{let s=Math.max(0,Math.floor(t/1e3)),n=Math.floor(s/3600),o=Math.floor(s%3600/60),c=String(s%60).padStart(2,"0");return n?`${n}:${String(o).padStart(2,"0")}:${c}`:`${o}:${c}`};function yt({start:t}){let s=Q(1e3);return mt(s-t)}function Et({restEnd:t,rest:s}){let n=Q(250),o=t?t-n:0,c=tt(0);if(G(()=>{t&&o<=0&&c.current!==t&&(c.current=t,$(300),f(r=>{delete r.restEnd}))},[o<=0,t]),!t||o<=0)return null;let u=Math.max(0,Math.min(1,o/(s*1e3))),d=r=>{$(),f(e=>{e.restEnd=Math.max(B()+1e3,(e.restEnd||B())+r*1e3)})};return l`<div class="fx-rest" role="timer" aria-live="off">
    <i style=${`width:${u*100}%`}></i>
    <button class="fx-rest-b" onClick=${()=>d(-15)}>−15</button>
    <span class="fx-rest-t"><small>Rest</small>${mt(o+999)}</span>
    <button class="fx-rest-b" onClick=${()=>d(15)}>+15</button>
    <button class="fx-rest-b skip" onClick=${()=>{$(),f(r=>{delete r.restEnd})}}>Skip</button>
  </div>`}function Ft({close:t}){let s=ft(),n=s.fitness.active;if(!n)return l`<${x} title="Workout" right=${l`<button class="link b" onClick=${t}>Done</button>`} /><div class="sheet-body"><p class="muted center pad">No workout in progress.</p></div>`;let o=n.ex.reduce((r,e)=>r+e.sets.filter(i=>i.d).length,0),c=()=>J(r=>{f(e=>{r.forEach(i=>e.ex.push({x:i,sets:[{},{},{}]}))})}),u=()=>T({title:"Discard workout",text:"Throw this workout away? Nothing from it will be saved.",confirm:"Discard workout",onConfirm:()=>{V(),b(r=>{r.fitness.active=null}),C("Workout discarded")}}),d=()=>{let r=n.ex.reduce((i,a)=>i+a.sets.filter(p=>!p.d).length,0);if(!o){T({title:"Nothing ticked yet",text:"Tick off at least one set to save this workout, or discard it.",confirm:"Discard workout",onConfirm:()=>{V(),b(i=>{i.fitness.active=null})}});return}let e=()=>{let i=n.id;b(a=>{let p=a.fitness.active,{restEnd:g,...k}=p;a.fitness.workouts.push({...k,end:B(),ex:p.ex.map(({reps:N,...y})=>({...y,sets:y.sets.filter(I=>I.d)})).filter(N=>N.sets.length)}),a.fitness.active=null}),$(30),t(),setTimeout(()=>Dt(i),380)};r?T({title:"Finish workout?",text:`${r} set${r===1?" isn’t":"s aren’t"} ticked. Unticked sets won’t be saved.`,confirm:"Finish",danger:!1,onConfirm:e}):e()};return l`
    <${x} title=${l`<span class="fx-clock"><${yt} start=${n.start} /></span>`}
      left=${l`<button class="link" aria-label="Minimise" onClick=${t}>Hide</button>`}
      right=${l`<button class="btn btn-primary sm fx-finish" onClick=${d}>Finish</button>`} />
    <div class="sheet-body fx-logger">
      <input class="fx-name" value=${n.name} maxlength="40" aria-label="Workout name" onChange=${r=>f(e=>{e.name=r.target.value.trim().slice(0,40)||e.name})} />
      <div class="fx-meta"><span>${O(new Date(n.start),{weekday:"long",day:"numeric",month:"long"})} · ${o} set${o===1?"":"s"} done</span>
        <button class="chip fx-rest-chip" aria-label="Rest time between sets, tap to change" onClick=${()=>{$();let r=[60,90,120,180],e=s.fitness.rest||90;b(i=>{i.fitness.rest=r[(r.indexOf(e)+1)%r.length]})}}>${h.clock()} Rest ${(s.fitness.rest||90)<120?`${s.fitness.rest||90} s`:`${(s.fitness.rest||90)/60} min`}</button></div>
      ${n.ex.map((r,e)=>l`<${Mt} key=${`${r.x}-${e}`} e=${r} i=${e} s=${s} count=${n.ex.length} />`)}
      ${!n.ex.length&&l`<p class="muted center pad">Add your first exercise to get going.</p>`}
      <button class="btn btn-tinted block" onClick=${c}>${h.plus()} Add exercises</button>
      <button class="btn btn-plain danger block" onClick=${u}>Discard workout</button>
      <div class="fx-rest-space"></div>
    </div>
    <${Et} restEnd=${n.restEnd} rest=${s.fitness.rest||90} />`}function Mt({e:t,i:s,s:n,count:o}){let c=M(t.x,n),u=it(n,t.x),d=c.t,r=()=>w(i=>l`
    <${x} title=${c.n} right=${l`<button class="link b" onClick=${i}>Close</button>`} />
    <div class="sheet-body"><div class="card list">
      <button class="row tap" onClick=${()=>{i(),setTimeout(()=>z(t.x),350)}}><span class="row-main"><span class="row-title">How to do it and history</span></span><span class="row-chev">${h.chevron()}</span></button>
      ${s>0&&l`<button class="row tap" onClick=${()=>{i(),f(a=>{let[p]=a.ex.splice(s,1);a.ex.splice(s-1,0,p)})}}><span class="row-main"><span class="row-title">Move up</span></span></button>`}
      ${s<o-1&&l`<button class="row tap" onClick=${()=>{i(),f(a=>{let[p]=a.ex.splice(s,1);a.ex.splice(s+1,0,p)})}}><span class="row-main"><span class="row-title">Move down</span></span></button>`}
      <button class="row tap" onClick=${()=>{i(),setTimeout(()=>J(a=>a[0]&&f(p=>{p.ex[s]={x:a[0],sets:p.ex[s].sets.map(()=>({}))}}),{title:"Swap for"}),350)}}><span class="row-main"><span class="row-title">Swap exercise</span></span></button>
      <button class="row tap danger" onClick=${()=>{i(),f(a=>{a.ex.splice(s,1)})}}><span class="row-main"><span class="row-title">Remove from workout</span></span></button>
    </div></div>`),e=d==="t"?["kg","Secs"]:d==="b"?["+kg","Reps"]:["kg","Reps"];return l`<div class="card fx-ex">
    <div class="fx-ex-h">
      <button class="fx-ex-name" onClick=${()=>z(t.x)}><${P} e=${c} /><span><b>${c.n}</b>${t.reps&&l`<small>Target ${t.reps}${/\d$/.test(t.reps)&&d!=="t"?" reps":""}</small>`}</span></button>
      <button class="icon-btn muted" aria-label="More" onClick=${r}>•••</button>
    </div>
    <div class="fx-grid fx-grid-h"><span>Set</span><span>Previous</span><span>${e[0]}</span><span>${e[1]}</span><span></span></div>
    ${t.sets.map((i,a)=>l`<${At} key=${a} x=${i} j=${a} i=${s} t=${d} prev=${u[a]||u[u.length-1]} />`)}
    <div class="fx-ex-f">
      <button class="link sm" onClick=${()=>{$(),f(i=>{let a=i.ex[s].sets,p=a[a.length-1]||{};a.push({kg:p.kg,r:void 0,s:void 0})})}}>${h.plus()} Add set</button>
      ${t.sets.length>1&&l`<button class="link sm muted" onClick=${()=>f(i=>{i.ex[s].sets.pop()})}>Remove set</button>`}
    </div>
  </div>`}var X=t=>{let s=parseFloat(String(t).replace(",","."));return Number.isFinite(s)&&s>=0?Math.min(s,9999):void 0};function At({x:t,j:s,i:n,t:o,prev:c}){let u=o==="t"?"s":"r",d=c?.kg!=null?ot(c.kg):o==="w"?"0":"–",r=c?String(o==="t"?c.s||"":c.r||""):"",e=(a,p)=>f(g=>{let k=g.ex[n]?.sets[s];k&&(p===void 0?delete k[a]:k[a]=p)}),i=()=>{let a=v(),p=a.fitness.active,g=p?.ex[n]?.sets[s];if(!g)return;if(g.d){$(),f(S=>{let m=S.ex[n].sets[s];m.d=!1,delete m.pb});return}let k=g.kg??c?.kg??(o==="w"?void 0:0),N=g[u]??(c?c[u]:void 0);if(o==="w"&&!(k>=0&&k!==void 0)||!N){C(o==="t"?"Add the time first":o==="w"?"Add the weight and reps first":"Add the reps first");return}let y=p.ex[n].x,I=H(a,y,p.start),U={kg:k,[u]:N},Z=K(U,o),bt=Math.max(0,...p.ex.flatMap(S=>S.x===y?S.sets.filter(m=>m.d&&!m.w&&m!==g).map(m=>K(m,o)):[])),Y=!g.w&&I&&Z>I.score&&Z>bt;$(Y?[20,40,30]:18),f(S=>{let m=S.ex[n].sets[s];Object.assign(m,U,{d:!0}),Y&&(S.ex.forEach(j=>j.x===y&&j.sets.forEach(ht=>delete ht.pb)),m.pb=!0),S.restEnd=B()+(v().fitness.rest||90)*1e3}),Y&&C(`🏆 New best on ${M(y,a).n}: ${A(U,o)}`)};return l`<div class="fx-grid fx-set ${t.d?"done":""} ${t.pb?"pb":""}">
    <span class="fx-setno" aria-label=${`Set ${s+1}`}>${s+1}</span>
    <span class="fx-prev">${c?A(c,o):"–"}</span>
    <input type="number" inputmode="decimal" step="any" enterkeyhint="next" placeholder=${d} value=${t.kg??""} aria-label=${o==="b"?"Extra weight in kg":"Weight in kg"}
      onChange=${a=>e("kg",X(a.target.value))} />
    <input type="number" inputmode=${"numeric"} step="1" enterkeyhint="done" placeholder=${r} value=${t[u]??""} aria-label=${o==="t"?"Seconds":"Reps"}
      onChange=${a=>e(u,X(a.target.value)!==void 0?Math.round(X(a.target.value)):void 0)} />
    <button class="fx-tick ${t.d?"on":""}" aria-pressed=${!!t.d} aria-label="Set done" onClick=${i}>${h.check()}</button>
  </div>`}function Dt(t){w(s=>l`<${Nt} id=${t} close=${s} />`,{tall:!0})}function Nt({id:t,close:s}){let n=ft(),o=n.fitness.workouts.find(e=>e.id===t);if(!o)return null;let c=at(o,n),u=o.ex.flatMap(e=>e.sets.filter(i=>i.pb).map(i=>({n:M(e.x,n).n,text:A(i,M(e.x,n).t)}))),d=n.fitness.workouts.length,r=()=>{b(e=>{e.fitness.routines.push({id:R(),name:o.name,ex:o.ex.map(i=>({x:i.x,sets:i.sets.filter(a=>!a.w).length||1,reps:""}))})}),C("Saved as a routine"),$(15)};return l`
    <${x} title="Workout done" right=${l`<button class="link b" onClick=${s}>Done</button>`} />
    <div class="sheet-body">
      <div class="fx-done"><div class="ready-ring fx-ring"><span>✓</span></div>
        <h2>${o.name}</h2><p class="muted">Workout number ${d}. Nice work.</p></div>
      <div class="tiles fx-tiles">
        <div class="tile"><span class="tile-k">Time</span><b>${c.mins}</b><span class="tile-u">minute${c.mins===1?"":"s"}</span></div>
        <div class="tile"><span class="tile-k">Sets</span><b>${c.sets}</b><span class="tile-u">done</span></div>
        <div class="tile"><span class="tile-k">Volume</span><b>${c.volume>=1e3?`${(c.volume/1e3).toFixed(1)}t`:Math.round(c.volume)}</b><span class="tile-u">${c.volume>=1e3?"tonnes lifted":"kg lifted"}</span></div>
      </div>
      ${u.length>0&&l`<div class="card list mt12">${u.map((e,i)=>l`<div class="row" key=${i}><span class="row-ic tinted" style="--c:#FFC21A">🏆</span>
        <span class="row-main"><span class="row-title">New best: ${e.n}</span><span class="row-sub">${e.text}</span></span></div>`)}</div>`}
      ${!o.rid&&l`<button class="btn btn-tinted block" onClick=${r}>Save as a routine</button>`}
    </div>`}export{P as a,It as b,z as c,J as d,Ut as e,$t as f,yt as g,Dt as h};
