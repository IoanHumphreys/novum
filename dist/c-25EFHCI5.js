import{a as E,c as F,d as M,e as N}from"./c-MHOP2ZJ5.js";import{h as O}from"./c-LYA5OH4I.js";import{f as R,h as x}from"./c-YMEKV4NN.js";import{b as T}from"./c-K5WHGLRQ.js";import{n as I}from"./c-SDXQNI4O.js";import{Ba as v,Da as m,Ha as b,Ka as f,Oa as C,Q as y,S,T as B,Ua as w,W as g,b as k,c as P,f as s}from"./c-ZL34QBAF.js";function D(){let[t,o]=k(S());return P(()=>B(o),[]),t}function z(){b(t=>s`<${H} close=${t} />`,{tall:!0})}function H({close:t}){let o=D(),c=Date.now(),n=o.fitness.routines;return s`
    <${f} title="Routines" left=${s`<button class="link" onClick=${()=>A()}>New</button>`} right=${s`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body">
      ${n.length?s`<div class="fx-routines">${n.map(i=>s`<${O} key=${i.id} r=${i} s=${o} now=${c} busy=${!!o.fitness.active}
          onOpen=${()=>A(i.id)} onStart=${()=>{t(),setTimeout(()=>N(i),350)}} />`)}</div>`:s`<p class="muted center sheet-intro">No routines yet. Add a starter plan or build your own.</p>`}
      <button class="btn btn-tinted block" onClick=${K}>Browse starter plans</button>
      <button class="btn btn-plain block" onClick=${()=>A()}>${m.plus()} Build a routine</button>
    </div>`}function J(t,{quiet:o}={}){let c=x.find(n=>n.id===t);c&&(g(n=>{c.r.forEach(i=>n.fitness.routines.push({id:y(),name:i.name,prog:c.id,ex:i.ex.map(([r,l,p])=>({x:r,sets:l,reps:p}))}))}),o||(v(15),w(`${c.name} added to your routines`)))}function K(){b(t=>s`<${L} close=${t} />`,{tall:!0})}var G=({p:t,big:o})=>s`<span class="row-ic tinted ${o?"fx-plan-ic-big":""}" style=${`--c:${t.color}`}>${T({icon:t.icon})?.s()}</span>`,W=t=>[t.level,t.days.replace(" a week","/wk"),t.eq];function L({close:t}){let o=D(),c=new Set(o.fitness.routines.map(n=>n.prog).filter(Boolean));return s`
    <${f} title="Starter plans" right=${s`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body">
      <p class="muted center sheet-intro">Ready-made plans. Tap one to see its workouts.</p>
      <div class="card list">
        ${x.map(n=>s`<button class="row tap fx-plan-row" key=${n.id} onClick=${()=>Q(n.id)}>
          <${G} p=${n} />
          <span class="row-main"><span class="row-title">${n.name}</span>
            <span class="fx-plan-tags">${W(n).map(i=>s`<span key=${i}>${i}</span>`)}</span></span>
          ${c.has(n.id)&&s`<span class="pill sm ok">Added</span>`}
          <span class="row-chev">${m.chevron()}</span>
        </button>`)}
      </div>
    </div>`}function Q(t){b(o=>s`<${U} id=${t} close=${o} />`,{tall:!0})}function U({id:t,close:o}){let c=D(),n=x.find(r=>r.id===t);if(!n)return null;let i=c.fitness.routines.some(r=>r.prog===n.id);return s`
    <${f} title=${n.name} right=${s`<button class="link b" onClick=${o}>Done</button>`} />
    <div class="sheet-body">
      <div class="fx-plan-hero">
        <${G} p=${n} big />
        <h2>${n.name}</h2>
        <div class="fx-plan-tags center">${W(n).map(r=>s`<span key=${r}>${r}</span>`)}<span>${n.r.length} workout${n.r.length===1?"":"s"}</span></div>
        <p class="muted">${n.d}</p>
      </div>
      ${n.r.map(r=>s`<${C} key=${r.name} header=${r.name}>
        ${r.ex.map(([l,p,h])=>{let $=R(l);return s`<button class="row tap" key=${l} onClick=${()=>F(l)}>
          <${E} e=${$} /><span class="row-main"><span class="row-title">${$.n}</span></span>
          <span class="row-detail fx-plan-sr">${p} × ${h}</span></button>`})}
      <//>`)}
      ${i?s`<button class="btn btn-tinted block" onClick=${()=>{o(),setTimeout(z,350)}}>Added · Open your routines</button>`:s`<button class="btn btn-primary block big" onClick=${()=>{J(n.id),o()}}>${m.plus()} Add plan</button>`}
      <p class="tiny muted center">Adding copies these workouts into your routines, where you can change anything.</p>
    </div>`}function A(t=null){b(o=>s`<${V} id=${t} close=${o} />`,{tall:!0})}function V({id:t,close:o}){let c=S(),n=c.fitness.routines.find(e=>e.id===t),[i,r]=k(n?.name||""),[l,p]=k(()=>(n?.ex||[]).map(e=>({...e}))),h=i.trim()&&l.length,$=(e,a)=>p(l.map((u,d)=>d===e?{...u,...a}:u)),q=(e,a)=>{let u=[...l],[d]=u.splice(e,1);u.splice(e+a,0,d),p(u),v()},Y=()=>{h&&(g(e=>{let a={id:t||y(),name:i.trim().slice(0,40),prog:n?.prog,ex:l};t?e.fitness.routines=e.fitness.routines.map(u=>u.id===t?a:u):e.fitness.routines.push(a)}),v(15),w(t?"Routine saved":"Routine made"),o())},_=()=>I({title:"Delete routine",text:`Delete “${n.name}”? Workouts you’ve done with it stay in your history.`,confirm:"Delete routine",onConfirm:()=>{o(),g(e=>{e.fitness.routines=e.fitness.routines.filter(a=>a.id!==t)}),w("Routine deleted")}});return s`
    <${f} title=${t?"Edit routine":"New routine"} left=${s`<button class="link" onClick=${o}>Cancel</button>`} right=${s`<button class="link b" disabled=${!h} onClick=${Y}>Save</button>`} />
    <div class="sheet-body">
      <div class="card"><input class="fx-name in-card" placeholder="Routine name, e.g. Push day" maxlength="40" value=${i} onInput=${e=>r(e.target.value)} /></div>
      <${C} header="Exercises" footer=${l.length?"Sets and a target rep range for each. You can always do more or less on the day.":""}>
        ${l.map((e,a)=>{let u=R(e.x,c);return s`<div class="row fx-rt" key=${`${e.x}-${a}`}>
            <${E} e=${u} />
            <span class="row-main"><span class="row-title">${u.n}</span>
              <span class="fx-rt-c">
                <span class="fx-step"><button aria-label="Fewer sets" disabled=${e.sets<=1} onClick=${()=>$(a,{sets:e.sets-1})}>−</button><b>${e.sets}</b><button aria-label="More sets" disabled=${e.sets>=10} onClick=${()=>$(a,{sets:e.sets+1})}>+</button></span>
                <span class="muted">sets ×</span>
                <input class="fx-reps" placeholder=${u.t==="t"?"30 s":"8–12"} maxlength="10" value=${e.reps||""} onInput=${d=>$(a,{reps:d.target.value})} aria-label="Target reps" />
              </span></span>
            <span class="fx-rt-m">
              <button class="icon-btn muted" aria-label="Move up" disabled=${a===0} onClick=${()=>q(a,-1)}>↑</button>
              <button class="icon-btn muted" aria-label="Remove" onClick=${()=>p(l.filter((d,j)=>j!==a))}>${m.trash()}</button>
            </span>
          </div>`})}
        <button class="row tap" onClick=${()=>M(e=>p([...l,...e.map(a=>({x:a,sets:3,reps:""}))]))}>
          <span class="row-ic tinted" style="--c:#3B9BFF">${m.plus()}</span><span class="row-main"><span class="row-title">Add exercises</span></span>
        </button>
      <//>
      ${t&&s`<button class="btn btn-plain danger block" onClick=${_}>Delete routine</button>`}
    </div>`}export{z as a,J as b,K as c};
