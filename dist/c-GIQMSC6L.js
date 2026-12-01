import{a as z,c as N,d as J,e as K}from"./c-QFCYVCY7.js";import{h as L}from"./c-F4FGVP6I.js";import{f as M,h as B}from"./c-M6N4V5QE.js";import{m as _}from"./c-5YG3QPF5.js";import{b as q}from"./c-3KZZ4VWP.js";import{Ba as h,Da as m,Ha as v,Ka as x,Oa as y,Q as E,S as F,T as Y,Ta as j,Ua as P,W as A,b as k,c as H,e as W,f as s}from"./c-MRJ3ZIKL.js";function G(){let[t,o]=k(F());return H(()=>Y(o),[]),t}function tt(){v(t=>s`<${st} close=${t} />`,{tall:!0})}function st({close:t}){let o=G(),u=Date.now(),n=o.fitness.routines;return s`
    <${x} title="Routines" left=${s`<button class="link" onClick=${()=>O()}>New</button>`} right=${s`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body">
      ${n.length?s`<div class="fx-routines">${n.map(c=>s`<${L} key=${c.id} r=${c} s=${o} now=${u} busy=${!!o.fitness.active}
          onOpen=${()=>O(c.id)} onStart=${()=>{t(),setTimeout(()=>K(c),350)}} />`)}</div>`:s`<${j} icon=${m.dumbbell()} color="#30D158" title="No routines yet" text="Save your workouts here and start them in one tap. Add a starter plan or build your own." />`}
      <button class="btn btn-tinted block" onClick=${et}>Browse starter plans</button>
      <button class="btn btn-plain block" onClick=${()=>O()}>${m.plus()} Build a routine</button>
    </div>`}function nt(t,{quiet:o}={}){let u=B.find(n=>n.id===t);u&&(A(n=>{u.r.forEach(c=>n.fitness.routines.push({id:E(),name:c.name,prog:u.id,ex:c.ex.map(([l,p,$])=>({x:l,sets:p,reps:$}))}))}),o||(h(15),P(`${u.name} added to your routines`)))}function et(){v(t=>s`<${ot} close=${t} />`,{tall:!0})}var U=({p:t,big:o})=>s`<span class="row-ic tinted ${o?"fx-plan-ic-big":""}" style=${`--c:${t.color}`}>${q({icon:t.icon})?.s()}</span>`,V=t=>[t.level,t.days.replace(" a week","/wk"),t.eq];function ot({close:t}){let o=G(),u=new Set(o.fitness.routines.map(n=>n.prog).filter(Boolean));return s`
    <${x} title="Starter plans" right=${s`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body">
      <p class="muted center sheet-intro">Ready-made plans. Tap one to see its workouts.</p>
      <div class="card list">
        ${B.map(n=>s`<button class="row tap fx-plan-row" key=${n.id} onClick=${()=>at(n.id)}>
          <${U} p=${n} />
          <span class="row-main"><span class="row-title">${n.name}</span>
            <span class="fx-plan-tags">${V(n).map(c=>s`<span key=${c}>${c}</span>`)}</span></span>
          ${u.has(n.id)&&s`<span class="pill sm ok">Added</span>`}
          <span class="row-chev">${m.chevron()}</span>
        </button>`)}
      </div>
    </div>`}function at(t){v(o=>s`<${it} id=${t} close=${o} />`,{tall:!0})}function it({id:t,close:o}){let u=G(),n=B.find(l=>l.id===t);if(!n)return null;let c=u.fitness.routines.some(l=>l.prog===n.id);return s`
    <${x} title=${n.name} right=${s`<button class="link b" onClick=${o}>Done</button>`} />
    <div class="sheet-body">
      <div class="fx-plan-hero">
        <${U} p=${n} big />
        <h2>${n.name}</h2>
        <div class="fx-plan-tags center">${V(n).map(l=>s`<span key=${l}>${l}</span>`)}<span>${n.r.length} workout${n.r.length===1?"":"s"}</span></div>
        <p class="muted">${n.d}</p>
      </div>
      ${n.r.map(l=>s`<${y} key=${l.name} header=${l.name}>
        ${l.ex.map(([p,$,b])=>{let g=M(p);return s`<button class="row tap" key=${p} onClick=${()=>N(p)}>
          <${z} e=${g} /><span class="row-main"><span class="row-title">${g.n}</span></span>
          <span class="row-detail fx-plan-sr">${$} × ${b}</span></button>`})}
      <//>`)}
      ${c?s`<button class="btn btn-tinted block" onClick=${()=>{o(),setTimeout(tt,350)}}>Added · Open your routines</button>`:s`<button class="btn btn-primary block big" onClick=${()=>{nt(n.id),o()}}>${m.plus()} Add plan</button>`}
      <p class="tiny muted center">Adding copies these workouts into your routines, where you can change anything.</p>
    </div>`}function O(t=null){v(o=>s`<${rt} id=${t} close=${o} />`,{tall:!0})}function rt({id:t,close:o}){let u=F(),n=u.fitness.routines.find(e=>e.id===t),[c,l]=k(n?.name||""),[p,$]=k(()=>(n?.ex||[]).map(e=>({...e,k:E()}))),b=c.trim()&&p.length,g=(e,i)=>$(r=>r.map(d=>d.k===e?{...d,...i}:d)),C=(e,i)=>$(r=>{let d=r.findIndex(Z=>Z.k===e),a=d+i;if(d<0||a<0||a>=r.length)return r;let f=[...r],[X]=f.splice(d,1);return f.splice(a,0,X),f}),R=e=>$(i=>i.filter(r=>r.k!==e)),w=W(p);w.current=p;let D=e=>({i:w.current.findIndex(i=>i.k===e),n:w.current.length}),I=()=>J(e=>$(i=>[...i,...e.map(r=>({x:r,sets:3,reps:"",k:E()}))])),S=()=>{b&&(A(e=>{let i={id:t||E(),name:c.trim().slice(0,40),prog:n?.prog,ex:p.map(({k:r,...d})=>d)};t?e.fitness.routines=e.fitness.routines.map(r=>r.id===t?i:r):e.fitness.routines.push(i)}),h(15),P(t?"Routine saved":"Routine made"),o())},T=()=>_({title:"Delete routine",text:`Delete “${n.name}”? Workouts you’ve done with it stay in your history.`,confirm:"Delete routine",onConfirm:()=>{o(),A(e=>{e.fitness.routines=e.fitness.routines.filter(i=>i.id!==t)}),P("Routine deleted")}});return s`
    <${x} title=${t?"Edit routine":"New routine"} left=${s`<button class="link" onClick=${o}>Cancel</button>`} right=${s`<button class="link b" disabled=${!b} onClick=${S}>Save</button>`} />
    <div class="sheet-body">
      <div class="card"><input class="fx-name in-card" placeholder="Routine name, e.g. Push day" maxlength="40" value=${c} onInput=${e=>l(e.target.value)} /></div>
      <${y} header="Exercises" footer=${p.length?"Tap an exercise to change its sets, reps or order.":""}>
        ${p.length?p.map((e,i)=>{let r=M(e.x,u);return s`<button class="row tap fx-rt" key=${e.k} onClick=${()=>lt({e,x:r,posOf:D,change:g,move:C,remove:R})}>
            <span class="fx-rt-n">${i+1}</span>
            <span class="row-main"><span class="row-title">${r.n}</span><span class="row-sub">${ct(e)}</span></span>
            <span class="row-chev">${m.chevron()}</span>
          </button>`}):s`<div class="row"><span class="row-main"><span class="row-sub">No exercises yet. Add some below.</span></span></div>`}
      <//>
      <button class="btn btn-tinted block big fx-add-ex" onClick=${I}>${m.plus()} Add exercises</button>
      ${t&&s`<button class="btn btn-plain danger block" onClick=${T}>Delete routine</button>`}
    </div>`}var ct=t=>`${t.sets} ${t.sets===1?"set":"sets"}${t.reps?` × ${t.reps}`:""}`,Q={reps:["5","6–8","8–12","10–15","15–20"],time:["20 s","30 s","45 s","60 s"]};function lt(t){v(o=>s`<${pt} ...${t} close=${o} />`)}function pt({e:t,x:o,posOf:u,change:n,move:c,remove:l,close:p}){let $=o.t==="t"?Q.time:Q.reps,[b,g]=k(t.sets||3),[C,R]=k(t.reps||""),[w,D]=k(!!t.reps&&!$.includes(t.reps)),[,I]=k(0),{i:S,n:T}=u(t.k),e=a=>n(t.k,a),i=a=>{h(),g(a),e({sets:a})},r=a=>{h();let f=C===a?"":a;R(f),D(!1),e({reps:f})},d=a=>{h(),c(t.k,a),setTimeout(()=>I(f=>f+1),0)};return s`
    <${x} title=${o.n} right=${s`<button class="link b" onClick=${p}>Done</button>`} />
    <div class="sheet-body">
      <${y} header="Sets">
        <div class="fx-sets-big">
          <button aria-label="Fewer sets" disabled=${b<=1} onClick=${()=>i(b-1)}>−</button>
          <b aria-live="polite">${b}</b>
          <button aria-label="More sets" disabled=${b>=10} onClick=${()=>i(b+1)}>+</button>
        </div>
      <//>
      <${y} header=${o.t==="t"?"Time per set":"Reps per set"} footer="A target to aim for. You can always do more or less on the day.">
        <div class="chip-row pad-chips">
          ${$.map(a=>s`<button key=${a} class="chip big ${C===a&&!w?"on":""}" style="--c:#3B9BFF" onClick=${()=>r(a)}>${a}</button>`)}
          <button class="chip big ${w?"on":""}" style="--c:#3B9BFF" onClick=${()=>{h(),D(!0)}}>Custom</button>
        </div>
        ${w&&s`<div class="pad"><input class="fx-reps-in" autofocus placeholder=${o.t==="t"?"e.g. 90 s":"e.g. 10 each side"} maxlength="12" value=${C}
          onInput=${a=>{R(a.target.value),e({reps:a.target.value})}} aria-label="Your own target" /></div>`}
      <//>
      <${y}>
        <button class="row tap" disabled=${S<=0} onClick=${()=>d(-1)}><span class="row-ic tinted" style="--c:#8E8E93">↑</span><span class="row-main"><span class="row-title">Move up</span></span></button>
        <button class="row tap" disabled=${S<0||S>=T-1} onClick=${()=>d(1)}><span class="row-ic tinted" style="--c:#8E8E93">↓</span><span class="row-main"><span class="row-title">Move down</span></span></button>
        <button class="row tap" onClick=${()=>N(t.x)}><span class="row-ic tinted" style="--c:#30D158">${m.doc()}</span><span class="row-main"><span class="row-title">How to do it</span></span><span class="row-chev">${m.chevron()}</span></button>
      <//>
      <button class="btn btn-plain danger block" onClick=${()=>{h(12),l(t.k),p()}}>Remove from routine</button>
    </div>`}export{tt as a,nt as b,et as c};
