import{b as h,c as S,e as E,f as L,g as T,i as B,k as _,l as j,m as q}from"./c-LS4UISMF.js";import{b as G}from"./c-4SON5BPM.js";import{n as Y}from"./c-JO4SYYRQ.js";import{Ba as v,Da as d,H as y,Ha as f,Ka as k,M as W,N,O as K,Oa as A,Q as D,S as R,T as O,Ua as g,W as x,b as w,c as M,f as e}from"./c-CUYLUQWN.js";var I=864e5,z=(t,s=Date.now())=>{let o=W(new Date(t),new Date(s));return o===0?"Today":o===1?"Yesterday":o<7?`${o} days ago`:K(new Date(t),{day:"numeric",month:"short"})},tt=t=>t>=1e3?`${(t/1e3).toFixed(1)} t`:`${Math.round(t)} kg`,st=(t,s)=>`${t} ${s}${t===1?"":"s"}`;function $t({icon:t,color:s,title:o,value:n,sub:i,onClick:l,wide:r}){return e`<button class="card fx-tile tap ${r?"wide":""}" onClick=${l}>
    <span class="fx-tile-top"><span class="row-ic tinted" style=${`--c:${s}`}>${t}</span><span class="row-chev">${d.chevron()}</span></span>
    <span class="fx-tile-t">${o}</span>
    <b class="fx-tile-v">${n}</b>
    <span class="fx-tile-s">${i}</span>
  </button>`}function dt(t,s=Date.now()){let o=N(new Date(s)).getTime(),n=T(t,o),i=n.reduce((c,m)=>{let u=E(m,t);return{sets:c.sets+u.sets,mins:c.mins+u.mins,volume:c.volume+u.volume}},{sets:0,mins:0,volume:0}),l=Array.from({length:7},(c,m)=>{let u=y(new Date(o+m*I));return{k:u,on:n.some(C=>y(new Date(C.start))===u),today:u===y(new Date(s))}}),r=0;for(let c=n.length?o:o-7*I;T(t,c).length;c-=7*I)r++;return{list:n,days:l,streak:r,...i}}var mt=({days:t})=>e`<div class="fx-days">${t.map((s,o)=>e`<span key=${s.k} class="${s.on?"on":""} ${s.today?"today":""}"><i>${s.on?d.check():""}</i><small>${"MTWTFSS"[o]}</small></span>`)}</div>`,bt=({items:t})=>e`<div class="fx-wstats" style=${`--n:${t.length}`}>${t.map(s=>e`<div key=${s.l}><b>${s.n}</b><span>${s.l}</span></div>`)}</div>`;function H({r:t,s,now:o,onOpen:n,onStart:i,busy:l}){let r=L(s).find(c=>c.rid===t.id);return e`<div class="card fx-routine">
    <button class="fx-routine-main" onClick=${n}>
      <b>${t.name}</b>
      <span>${t.ex.map(c=>h(c.x,s).n).join(" · ")}</span>
      <small>${r?`Last done ${z(r.start,o).toLowerCase()}`:"Not done yet"}</small>
    </button>
    <button class="btn btn-tinted sm" disabled=${l} onClick=${i}>Start</button>
  </div>`}function ft({w:t,s,now:o,onClick:n}){let i=E(t,s);return e`<button class="row tap" onClick=${n}>
    <span class="row-ic tinted" style="--c:#30D158">${d.check()}</span>
    <span class="row-main"><span class="row-title">${t.name}${t.ex.some(l=>l.sets.some(r=>r.pb))?" 🏆":""}</span>
      <span class="row-sub">${z(t.start,o)} · ${i.mins} min · ${st(i.sets,"set")}${i.volume?` · ${tt(i.volume)}`:""}</span></span>
    <span class="row-chev">${d.chevron()}</span>
  </button>`}function F(){let[t,s]=w(R());return M(()=>O(s),[]),t}function nt(){f(t=>e`<${et} close=${t} />`,{tall:!0})}function et({close:t}){let s=F(),o=Date.now(),n=s.fitness.routines;return e`
    <${k} title="Routines" left=${e`<button class="link" onClick=${()=>P()}>New</button>`} right=${e`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body">
      ${n.length?e`<div class="fx-routines">${n.map(i=>e`<${H} key=${i.id} r=${i} s=${s} now=${o} busy=${!!s.fitness.active}
          onOpen=${()=>P(i.id)} onStart=${()=>{t(),setTimeout(()=>q(i),350)}} />`)}</div>`:e`<p class="muted center sheet-intro">No routines yet. Add a starter plan or build your own.</p>`}
      <button class="btn btn-tinted block" onClick=${at}>Browse starter plans</button>
      <button class="btn btn-plain block" onClick=${()=>P()}>${d.plus()} Build a routine</button>
    </div>`}function ot(t,{quiet:s}={}){let o=S.find(n=>n.id===t);o&&(x(n=>{o.r.forEach(i=>n.fitness.routines.push({id:D(),name:i.name,prog:o.id,ex:i.ex.map(([l,r,c])=>({x:l,sets:r,reps:c}))}))}),s||(v(15),g(`${o.name} added to your routines`)))}function at(){f(t=>e`<${it} close=${t} />`,{tall:!0})}var J=({p:t,big:s})=>e`<span class="row-ic tinted ${s?"fx-plan-ic-big":""}" style=${`--c:${t.color}`}>${G({icon:t.icon})?.s()}</span>`,Q=t=>[t.level,t.days.replace(" a week","/wk"),t.eq];function it({close:t}){let s=F(),o=new Set(s.fitness.routines.map(n=>n.prog).filter(Boolean));return e`
    <${k} title="Starter plans" right=${e`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body">
      <p class="muted center sheet-intro">Ready-made plans. Tap one to see its workouts.</p>
      <div class="card list">
        ${S.map(n=>e`<button class="row tap fx-plan-row" key=${n.id} onClick=${()=>rt(n.id)}>
          <${J} p=${n} />
          <span class="row-main"><span class="row-title">${n.name}</span>
            <span class="fx-plan-tags">${Q(n).map(i=>e`<span key=${i}>${i}</span>`)}</span></span>
          ${o.has(n.id)&&e`<span class="pill sm ok">Added</span>`}
          <span class="row-chev">${d.chevron()}</span>
        </button>`)}
      </div>
    </div>`}function rt(t){f(s=>e`<${lt} id=${t} close=${s} />`,{tall:!0})}function lt({id:t,close:s}){let o=F(),n=S.find(l=>l.id===t);if(!n)return null;let i=o.fitness.routines.some(l=>l.prog===n.id);return e`
    <${k} title=${n.name} right=${e`<button class="link b" onClick=${s}>Done</button>`} />
    <div class="sheet-body">
      <div class="fx-plan-hero">
        <${J} p=${n} big />
        <h2>${n.name}</h2>
        <div class="fx-plan-tags center">${Q(n).map(l=>e`<span key=${l}>${l}</span>`)}<span>${n.r.length} workout${n.r.length===1?"":"s"}</span></div>
        <p class="muted">${n.d}</p>
      </div>
      ${n.r.map(l=>e`<${A} key=${l.name} header=${l.name}>
        ${l.ex.map(([r,c,m])=>{let u=h(r);return e`<button class="row tap" key=${r} onClick=${()=>_(r)}>
          <${B} e=${u} /><span class="row-main"><span class="row-title">${u.n}</span></span>
          <span class="row-detail fx-plan-sr">${c} × ${m}</span></button>`})}
      <//>`)}
      ${i?e`<button class="btn btn-tinted block" onClick=${()=>{s(),setTimeout(nt,350)}}>Added · Open your routines</button>`:e`<button class="btn btn-primary block big" onClick=${()=>{ot(n.id),s()}}>${d.plus()} Add plan</button>`}
      <p class="tiny muted center">Adding copies these workouts into your routines, where you can change anything.</p>
    </div>`}function P(t=null){f(s=>e`<${ct} id=${t} close=${s} />`,{tall:!0})}function ct({id:t,close:s}){let o=R(),n=o.fitness.routines.find(a=>a.id===t),[i,l]=w(n?.name||""),[r,c]=w(()=>(n?.ex||[]).map(a=>({...a}))),m=i.trim()&&r.length,u=(a,p)=>c(r.map(($,b)=>b===a?{...$,...p}:$)),C=(a,p)=>{let $=[...r],[b]=$.splice(a,1);$.splice(a+p,0,b),c($),v()},U=()=>{m&&(x(a=>{let p={id:t||D(),name:i.trim().slice(0,40),prog:n?.prog,ex:r};t?a.fitness.routines=a.fitness.routines.map($=>$.id===t?p:$):a.fitness.routines.push(p)}),v(15),g(t?"Routine saved":"Routine made"),s())},V=()=>Y({title:"Delete routine",text:`Delete “${n.name}”? Workouts you’ve done with it stay in your history.`,confirm:"Delete routine",onConfirm:()=>{s(),x(a=>{a.fitness.routines=a.fitness.routines.filter(p=>p.id!==t)}),g("Routine deleted")}});return e`
    <${k} title=${t?"Edit routine":"New routine"} left=${e`<button class="link" onClick=${s}>Cancel</button>`} right=${e`<button class="link b" disabled=${!m} onClick=${U}>Save</button>`} />
    <div class="sheet-body">
      <div class="card"><input class="fx-name in-card" placeholder="Routine name, e.g. Push day" maxlength="40" value=${i} onInput=${a=>l(a.target.value)} /></div>
      <${A} header="Exercises" footer=${r.length?"Sets and a target rep range for each. You can always do more or less on the day.":""}>
        ${r.map((a,p)=>{let $=h(a.x,o);return e`<div class="row fx-rt" key=${`${a.x}-${p}`}>
            <${B} e=${$} />
            <span class="row-main"><span class="row-title">${$.n}</span>
              <span class="fx-rt-c">
                <span class="fx-step"><button aria-label="Fewer sets" disabled=${a.sets<=1} onClick=${()=>u(p,{sets:a.sets-1})}>−</button><b>${a.sets}</b><button aria-label="More sets" disabled=${a.sets>=10} onClick=${()=>u(p,{sets:a.sets+1})}>+</button></span>
                <span class="muted">sets ×</span>
                <input class="fx-reps" placeholder=${$.t==="t"?"30 s":"8–12"} maxlength="10" value=${a.reps||""} onInput=${b=>u(p,{reps:b.target.value})} aria-label="Target reps" />
              </span></span>
            <span class="fx-rt-m">
              <button class="icon-btn muted" aria-label="Move up" disabled=${p===0} onClick=${()=>C(p,-1)}>↑</button>
              <button class="icon-btn muted" aria-label="Remove" onClick=${()=>c(r.filter((b,X)=>X!==p))}>${d.trash()}</button>
            </span>
          </div>`})}
        <button class="row tap" onClick=${()=>j(a=>c([...r,...a.map(p=>({x:p,sets:3,reps:""}))]))}>
          <span class="row-ic tinted" style="--c:#3B9BFF">${d.plus()}</span><span class="row-main"><span class="row-title">Add exercises</span></span>
        </button>
      <//>
      ${t&&e`<button class="btn btn-plain danger block" onClick=${V}>Delete routine</button>`}
    </div>`}export{z as a,tt as b,st as c,$t as d,dt as e,mt as f,bt as g,ft as h,nt as i,ot as j,at as k};
