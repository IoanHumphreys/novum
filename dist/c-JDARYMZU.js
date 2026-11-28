import{b as f,c as R,e as A,f as Y,g as E,i as j,k as G,l as L}from"./c-WZG67JXG.js";import{n as K}from"./c-JNCYY6XI.js";import{Da as w,Ga as g,H as h,Ka as P,M,N as W,O as F,Q as D,Qa as S,S as k,T as N,W as v,b as x,c as I,f as o,xa as y,za as $}from"./c-64P324KW.js";var B=864e5,O=(t,s=Date.now())=>{let n=M(new Date(t),new Date(s));return n===0?"Today":n===1?"Yesterday":n<7?`${n} days ago`:F(new Date(t),{day:"numeric",month:"short"})},Q=t=>t>=1e3?`${(t/1e3).toFixed(1)} t`:`${Math.round(t)} kg`,U=(t,s)=>`${t} ${s}${t===1?"":"s"}`;function at({icon:t,color:s,title:n,value:e,sub:i,onClick:u,wide:r}){return o`<button class="card fx-tile tap ${r?"wide":""}" onClick=${u}>
    <span class="fx-tile-top"><span class="row-ic tinted" style=${`--c:${s}`}>${t}</span><span class="row-chev">${$.chevron()}</span></span>
    <span class="fx-tile-t">${n}</span>
    <b class="fx-tile-v">${e}</b>
    <span class="fx-tile-s">${i}</span>
  </button>`}function it(t,s=Date.now()){let n=W(new Date(s)).getTime(),e=E(t,n),i=e.reduce((l,m)=>{let d=A(m,t);return{sets:l.sets+d.sets,mins:l.mins+d.mins,volume:l.volume+d.volume}},{sets:0,mins:0,volume:0}),u=Array.from({length:7},(l,m)=>{let d=h(new Date(n+m*B));return{k:d,on:e.some(C=>h(new Date(C.start))===d),today:d===h(new Date(s))}}),r=0;for(let l=e.length?n:n-7*B;E(t,l).length;l-=7*B)r++;return{list:e,days:u,streak:r,...i}}var rt=({days:t})=>o`<div class="fx-days">${t.map((s,n)=>o`<span key=${s.k} class="${s.on?"on":""} ${s.today?"today":""}"><i>${s.on?$.check():""}</i><small>${"MTWTFSS"[n]}</small></span>`)}</div>`,lt=({items:t})=>o`<div class="fx-wstats" style=${`--n:${t.length}`}>${t.map(s=>o`<div key=${s.l}><b>${s.n}</b><span>${s.l}</span></div>`)}</div>`;function _({r:t,s,now:n,onOpen:e,onStart:i,busy:u}){let r=Y(s).find(l=>l.rid===t.id);return o`<div class="card fx-routine">
    <button class="fx-routine-main" onClick=${e}>
      <b>${t.name}</b>
      <span>${t.ex.map(l=>f(l.x,s).n).join(" · ")}</span>
      <small>${r?`Last done ${O(r.start,n).toLowerCase()}`:"Not done yet"}</small>
    </button>
    <button class="btn btn-tinted sm" disabled=${u} onClick=${i}>Start</button>
  </div>`}function ct({w:t,s,now:n,onClick:e}){let i=A(t,s);return o`<button class="row tap" onClick=${e}>
    <span class="row-ic tinted" style="--c:#30D158">${$.check()}</span>
    <span class="row-main"><span class="row-title">${t.name}${t.ex.some(u=>u.sets.some(r=>r.pb))?" 🏆":""}</span>
      <span class="row-sub">${O(t.start,n)} · ${i.mins} min · ${U(i.sets,"set")}${i.volume?` · ${Q(i.volume)}`:""}</span></span>
    <span class="row-chev">${$.chevron()}</span>
  </button>`}function V(){let[t,s]=x(k());return I(()=>N(s),[]),t}function ht(){w(t=>o`<${X} close=${t} />`,{tall:!0})}function X({close:t}){let s=V(),n=Date.now(),e=s.fitness.routines;return o`
    <${g} title="Routines" left=${o`<button class="link" onClick=${()=>T()}>New</button>`} right=${o`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body">
      ${e.length?o`<div class="fx-routines">${e.map(i=>o`<${_} key=${i.id} r=${i} s=${s} now=${n} busy=${!!s.fitness.active}
          onOpen=${()=>T(i.id)} onStart=${()=>{t(),setTimeout(()=>L(i),350)}} />`)}</div>`:o`<p class="muted center sheet-intro">No routines yet. Add a starter plan or build your own.</p>`}
      <button class="btn btn-tinted block" onClick=${tt}>Browse starter plans</button>
      <button class="btn btn-plain block" onClick=${()=>T()}>${$.plus()} Build a routine</button>
    </div>`}function Z(t,{quiet:s}={}){let n=R.find(e=>e.id===t);n&&(v(e=>{n.r.forEach(i=>e.fitness.routines.push({id:D(),name:i.name,prog:n.id,ex:i.ex.map(([u,r,l])=>({x:u,sets:r,reps:l}))}))}),s||(y(15),S(`${n.name} added to your routines`)))}function tt(){w(t=>o`<${st} close=${t} />`,{tall:!0})}function st({close:t}){let s=k(),n=new Set(s.fitness.routines.map(e=>e.prog).filter(Boolean));return o`
    <${g} title="Starter plans" right=${o`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body">
      <p class="muted center sheet-intro">Ready-made plans. Adding one copies its workouts into your routines, where you can change anything.</p>
      ${R.map(e=>o`<div class="card fx-prog" key=${e.id}>
        <div class="fx-prog-h"><span class="fx-prog-e">${e.e}</span><span class="row-main"><b>${e.name}</b><small>${e.days} · ${e.r.length} workout${e.r.length===1?"":"s"}</small></span></div>
        <p>${e.d}</p>
        <div class="fx-prog-r">${e.r.map(i=>o`<div key=${i.name}><b>${i.name}</b><span>${i.ex.map(([u])=>f(u).n).join(" · ")}</span></div>`)}</div>
        ${n.has(e.id)?o`<span class="pill ok">Added</span>`:o`<button class="btn btn-tinted sm" onClick=${()=>{Z(e.id),t()}}>Add plan</button>`}
      </div>`)}
    </div>`}function T(t=null){w(s=>o`<${et} id=${t} close=${s} />`,{tall:!0})}function et({id:t,close:s}){let n=k(),e=n.fitness.routines.find(a=>a.id===t),[i,u]=x(e?.name||""),[r,l]=x(()=>(e?.ex||[]).map(a=>({...a}))),m=i.trim()&&r.length,d=(a,c)=>l(r.map((p,b)=>b===a?{...p,...c}:p)),C=(a,c)=>{let p=[...r],[b]=p.splice(a,1);p.splice(a+c,0,b),l(p),y()},q=()=>{m&&(v(a=>{let c={id:t||D(),name:i.trim().slice(0,40),prog:e?.prog,ex:r};t?a.fitness.routines=a.fitness.routines.map(p=>p.id===t?c:p):a.fitness.routines.push(c)}),y(15),S(t?"Routine saved":"Routine made"),s())},z=()=>K({title:"Delete routine",text:`Delete “${e.name}”? Workouts you’ve done with it stay in your history.`,confirm:"Delete routine",onConfirm:()=>{s(),v(a=>{a.fitness.routines=a.fitness.routines.filter(c=>c.id!==t)}),S("Routine deleted")}});return o`
    <${g} title=${t?"Edit routine":"New routine"} left=${o`<button class="link" onClick=${s}>Cancel</button>`} right=${o`<button class="link b" disabled=${!m} onClick=${q}>Save</button>`} />
    <div class="sheet-body">
      <div class="card"><input class="fx-name in-card" placeholder="Routine name, e.g. Push day" maxlength="40" value=${i} onInput=${a=>u(a.target.value)} /></div>
      <${P} header="Exercises" footer=${r.length?"Sets and a target rep range for each. You can always do more or less on the day.":""}>
        ${r.map((a,c)=>{let p=f(a.x,n);return o`<div class="row fx-rt" key=${`${a.x}-${c}`}>
            <${j} e=${p} />
            <span class="row-main"><span class="row-title">${p.n}</span>
              <span class="fx-rt-c">
                <span class="fx-step"><button aria-label="Fewer sets" disabled=${a.sets<=1} onClick=${()=>d(c,{sets:a.sets-1})}>−</button><b>${a.sets}</b><button aria-label="More sets" disabled=${a.sets>=10} onClick=${()=>d(c,{sets:a.sets+1})}>+</button></span>
                <span class="muted">sets ×</span>
                <input class="fx-reps" placeholder=${p.t==="t"?"30 s":"8–12"} maxlength="10" value=${a.reps||""} onInput=${b=>d(c,{reps:b.target.value})} aria-label="Target reps" />
              </span></span>
            <span class="fx-rt-m">
              <button class="icon-btn muted" aria-label="Move up" disabled=${c===0} onClick=${()=>C(c,-1)}>↑</button>
              <button class="icon-btn muted" aria-label="Remove" onClick=${()=>l(r.filter((b,H)=>H!==c))}>${$.trash()}</button>
            </span>
          </div>`})}
        <button class="row tap" onClick=${()=>G(a=>l([...r,...a.map(c=>({x:c,sets:3,reps:""}))]))}>
          <span class="row-ic tinted" style="--c:#3B9BFF">${$.plus()}</span><span class="row-main"><span class="row-title">Add exercises</span></span>
        </button>
      <//>
      ${t&&o`<button class="btn btn-plain danger block" onClick=${z}>Delete routine</button>`}
    </div>`}export{O as a,Q as b,U as c,at as d,it as e,rt as f,lt as g,ct as h,ht as i,Z as j,tt as k};
