/*r1*/
import{c as j,h as q,i as Q,j as V,k as mt,o as ht}from"./c-IKO5ZXHC.js";import{a as ut,c as K,d as dt,e as $t}from"./c-QLROWST6.js";import{a as J}from"./c-4YYR7Q7X.js";import{a as bt}from"./c-ZJMVHU66.js";import{b as lt,e as ct,f as G,h as U,v as pt}from"./c-DFK4MEQ7.js";import{k as it,l as rt}from"./c-IC4QME32.js";import{m as at}from"./c-SL36EOFN.js";import{d as z}from"./c-EEVTOINR.js";import{f as et}from"./c-T3QVEWKF.js";import{b as ot,d as _}from"./c-NHFSODCF.js";import{Ca as x,Ea as y,Ia as E,La as C,P as I,Pa as T,R as L,S as st,Ua as nt,V as Y,Va as B,b as g,c as Z,e as tt,f as s,oa as F}from"./c-ZR2N34PP.js";function W(){let[t,n]=g(L());return Z(()=>st(n),[]),t}function Rt(){E(t=>s`<${Et} close=${t} />`,{tall:!0})}function Et({close:t}){let n=W(),c=Date.now(),e=n.fitness.routines,r=!!n.fitness.active,i=l=>{t(),setTimeout(()=>$t(l),350)},a=e.length?it(n,c):null,$=a&&q(a.r,n),b={};for(let l of e)for(let[S,k]of Object.entries(q(l,n).per))b[S]=(b[S]||0)+k*Math.max(1,l.days?.length||1);let h=ht(b,lt),R=Math.max(1,...h.groups.map(l=>l.sets)),f=h.groups.filter(l=>!l.sets).map(l=>l.label),v={Core:"planks or hanging raises",Chest:"push-ups or a bench press",Back:"rows or pull-ups",Shoulders:"an overhead press",Arms:"curls or dips",Legs:"squats or lunges",Glutes:"hip thrusts or deadlifts"},A=z()&&!n.bot?.blocked&&!(F(n.profile)!=null&&F(n.profile)<18)&&!!n.bot?.agreedAt;return s`
    <${C} title="Routines" left=${s`<button class="link" onClick=${()=>H()}>New</button>`} right=${s`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body rt-page">
      ${a&&s`<section class="card ai-card rt-next">
        <span class="ai-k">${_("sparkles")} Up next · ${a.today?"Today":rt(a.k,c)}</span>
        <button class="rt-next-main" onClick=${()=>ft(a.r.id,i)}>
          <span class="rt-next-map" aria-hidden="true"><${J} heat=${$.heat} height=${116} /></span>
          <span class="rt-next-txt"><b>${a.r.name}</b><span>${$.main.join(", ")}</span><small>${j(a.r.ex.length,"exercise")} · about ${$.mins} min</small></span>
        </button>
        <button class="btn btn-primary block" disabled=${r} onClick=${()=>i(a.r)}>${V()} Start ${a.r.name}</button>
      </section>`}
      ${e.length>0&&s`<section class="card rt-cover">
        <div class="rt-cover-h"><b>${e.some(l=>l.days?.length)?"Your week covers":"Your routines cover"}</b><span>${j(e.length,"routine")}</span></div>
        <div class="rt-bars">${h.groups.map(l=>s`<div class="rt-bar" key=${l.id}><span>${l.label}</span><i><em style=${`width:${Math.max(l.sets?6:0,Math.round(l.sets/R*100))}%`}></em></i></div>`)}</div>
        ${f.length>0?s`<p class="rt-cover-note">Nothing for your ${f[0].toLowerCase()} yet${f.length>1?` (or ${f.slice(1).join(", ").toLowerCase()})`:""}. ${v[f[0]]?`Add ${v[f[0]]} to a routine.`:""}</p>`:h.low.length>0&&s`<p class="rt-cover-note soft">Could use more: ${h.low.join(", ").toLowerCase()}.</p>`}
      </section>`}
      ${e.length?s`<h2 class="rt-h">All routines</h2><div class="fx-routines">${e.map(l=>s`<${mt} key=${l.id} r=${l} s=${n} now=${c} busy=${r}
          onOpen=${()=>ft(l.id,i)} onStart=${()=>i(l)} />`)}</div>`:s`<${nt} icon=${y.dumbbell()} color="#30D158" title="No routines yet" text="Save your workouts here and start them in one tap. Add a starter plan or build your own." />`}
      <div class="rt-tiles">
        <button class="card rt-tile tap" onClick=${Dt}>${y.doc()}<b>Starter Plans</b><span>Ready-made weeks</span></button>
        <button class="card rt-tile tap" onClick=${()=>H()}>${y.plus()}<b>Build a Routine</b><span>Pick your exercises</span></button>
      </div>
      ${A&&s`<button class="card ai-card rt-ask tap" onClick=${()=>H()}><span class="ai-k">${_("sparkles")} Ask Renu to build one</span></button>`}
    </div>`}function ft(t,n){E(c=>s`<${At} id=${t} close=${c} onStart=${n} />`,{tall:!0})}function At({id:t,close:n,onStart:c}){let e=W(),r=e.fitness.routines.find(a=>a.id===t);if(!r)return s`<${C} title="Routine" right=${s`<button class="link b" onClick=${n}>Done</button>`} /><div class="sheet-body"><p class="muted center">This routine was deleted.</p></div>`;let i=q(r,e);return s`
    <${C} title=${r.name} left=${s`<button class="link" onClick=${n}>Close</button>`} right=${s`<button class="link b" onClick=${()=>H(r.id)}>Edit</button>`} />
    <div class="sheet-body rt-page">
      <section class="card ai-card rt-body">
        <${J} heat=${i.heat} height=${230} />
        ${i.main.length>0&&s`<p class="rt-key"><i class="on"></i>Main: ${i.main.join(", ")}</p>`}
        ${i.also.length>0&&s`<p class="rt-key"><i></i>Also: ${i.also.join(", ")}</p>`}
        <p class="rt-meta">${j(r.ex.length,"exercise")} · ${j(i.sets,"set")} · about ${i.mins} min${Q(r)?` · ${Q(r)}`:""}</p>
      </section>
      <div class="card list rt-ex">${r.ex.map((a,$)=>s`<div class="row" key=${$}>
        <span class="rt-n">${$+1}</span>
        <span class="row-main"><span class="row-title">${G(a.x,e)?.n||"Exercise"}</span></span>
        <span class="row-detail">${a.sets||3} × ${a.reps||"8–12"}</span>
      </div>`)}</div>
      <button class="btn btn-primary block big" disabled=${!!e.fitness.active} onClick=${()=>{n(),c(r)}}>${V()} Start ${r.name}</button>
    </div>`}function Pt(t,{quiet:n}={}){let c=U.find(e=>e.id===t);c&&(Y(e=>{c.r.forEach(r=>e.fitness.routines.push({id:I(),name:r.name,prog:c.id,ex:r.ex.map(([i,a,$])=>({x:i,sets:a,reps:$}))}))}),n||(x(15),B(`${c.name} added to your routines`)))}function Dt(){E(t=>s`<${It} close=${t} />`,{tall:!0})}var gt=({p:t,big:n})=>s`<span class="row-ic tinted ${n?"fx-plan-ic-big":""}" style=${`--c:${t.color}`}>${ot({icon:t.icon})?.s()}</span>`,yt=t=>[t.level,t.days.replace(" a week","/wk"),t.eq];function It({close:t}){let n=W(),c=new Set(n.fitness.routines.map(e=>e.prog).filter(Boolean));return s`
    <${C} title="Starter plans" right=${s`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body">
      <p class="muted center sheet-intro">Ready-made plans. Tap one to see its workouts.</p>
      <div class="card list">
        ${U.map(e=>s`<button class="row tap fx-plan-row" key=${e.id} onClick=${()=>Tt(e.id)}>
          <${gt} p=${e} />
          <span class="row-main"><span class="row-title">${e.name}</span>
            <span class="fx-plan-tags">${yt(e).map(r=>s`<span key=${r}>${r}</span>`)}</span></span>
          ${c.has(e.id)&&s`<span class="pill sm ok">Added</span>`}
          <span class="row-chev">${y.chevron()}</span>
        </button>`)}
      </div>
    </div>`}function Tt(t){E(n=>s`<${Bt} id=${t} close=${n} />`,{tall:!0})}function Bt({id:t,close:n}){let c=W(),e=U.find(i=>i.id===t);if(!e)return null;let r=c.fitness.routines.some(i=>i.prog===e.id);return s`
    <${C} title=${e.name} right=${s`<button class="link b" onClick=${n}>Done</button>`} />
    <div class="sheet-body">
      <div class="fx-plan-hero">
        <${gt} p=${e} big />
        <h2>${e.name}</h2>
        <div class="fx-plan-tags center">${yt(e).map(i=>s`<span key=${i}>${i}</span>`)}<span>${e.r.length} workout${e.r.length===1?"":"s"}</span></div>
        <p class="muted">${e.d}</p>
      </div>
      ${e.r.map(i=>s`<${T} key=${i.name} header=${i.name}>
        ${i.ex.map(([a,$,b])=>{let h=G(a);return s`<button class="row tap" key=${a} onClick=${()=>K(a)}>
          <${ut} e=${h} /><span class="row-main"><span class="row-title">${h.n}</span></span>
          <span class="row-detail fx-plan-sr">${$} × ${b}</span></button>`})}
      <//>`)}
      ${r?s`<button class="btn btn-tinted block" onClick=${()=>{n(),setTimeout(Rt,350)}}>Added · Open Your Routines</button>`:s`<button class="btn btn-primary block big" onClick=${()=>{Pt(e.id),n()}}>${y.plus()} Add Plan</button>`}
      <p class="tiny muted center">Adding copies these workouts into your routines, where you can change anything.</p>
    </div>`}function H(t=null){E(n=>s`<${Ot} id=${t} close=${n} />`,{tall:!0})}function Ot({id:t,close:n}){let c=L(),e=c.fitness.routines.find(o=>o.id===t),[r,i]=g(e?.name||""),[a,$]=g(()=>(e?.ex||[]).map(o=>({...o,k:I()}))),b=r.trim()&&a.length,h=(o,d)=>$(p=>p.map(m=>m.k===o?{...m,...d}:m)),R=(o,d)=>$(p=>{let m=p.findIndex(Ct=>Ct.k===o),w=m+d;if(m<0||w<0||w>=p.length)return p;let X=[...p],[St]=X.splice(m,1);return X.splice(w,0,St),X}),f=o=>$(d=>d.filter(p=>p.k!==o)),v=tt(a);v.current=a;let A=o=>({i:v.current.findIndex(d=>d.k===o),n:v.current.length}),[l,S]=g(""),[k,P]=g(!1),[O,N]=g(""),M=z()&&!c.bot?.blocked&&!(F(c.profile)!=null&&F(c.profile)<18)&&!!c.bot?.agreedAt,u=async(o=l)=>{let d=o.trim();if(!(!d||k)){x(12),P(!0),N("");try{let p=L(),m=await et("POST","/bot/routine",{describe:d,library:ct.map(w=>`${w.id}: ${w.n}`).join(`
`),context:p.bot?.useData?bt(p,Date.now(),pt):""});$(m.exercises.map(w=>({x:w.id,sets:w.sets,reps:String(w.reps||"").replace(/(\d)\s*-\s*(\d)/g,"$1–$2"),k:I()}))),r.trim()||i(m.name),N(m.note||""),x([15,30,15]),B(`Renu picked ${m.exercises.length} exercises. Change anything you like`)}catch(p){B(p.message||"Renu couldn’t build that. Try again")}finally{P(!1)}}},D=["Full body, 30 minutes","Push day at the gym","Legs, no equipment","Upper body, dumbbells"],vt=()=>dt(o=>$(d=>[...d,...o.map(p=>({x:p,sets:3,reps:"",k:I()}))])),wt=()=>{b&&(Y(o=>{let d={id:t||I(),name:r.trim().slice(0,40),prog:e?.prog,...e?.days?.length?{days:e.days}:{},ex:a.map(({k:p,...m})=>m)};t?o.fitness.routines=o.fitness.routines.map(p=>p.id===t?d:p):o.fitness.routines.push(d)}),x(15),B(t?"Routine saved":"Routine made"),n())},xt=()=>at({title:"Delete routine",text:`Delete “${e.name}”? Workouts you’ve done with it stay in your history.`,confirm:"Delete Routine",onConfirm:()=>{n(),Y(o=>{o.fitness.routines=o.fitness.routines.filter(d=>d.id!==t)}),B("Routine deleted")}});return s`
    <${C} title=${t?"Edit routine":"New routine"} left=${s`<button class="link" onClick=${n}>Cancel</button>`} right=${s`<button class="link b" disabled=${!b} onClick=${wt}>Save</button>`} />
    <div class="sheet-body rb-body">
      ${M&&!t&&s`<div class=${`card ai-card rb ${k?"busy":""}`}>
        <div class="rb-k">${y.sparkle()} Build it with Renu</div>
        <form class="rb-form" onSubmit=${o=>{o.preventDefault(),u()}}>
          <input class="rb-in" placeholder="e.g. Upper body, 45 minutes, dumbbells" maxlength="200" value=${l} disabled=${k} onInput=${o=>S(o.target.value)} aria-label="Describe the workout" />
          <button class="btn rb-go" type="submit" disabled=${!l.trim()||k}>${k?"Building…":"Build"}</button>
        </form>
        ${!a.length&&!k&&s`<div class="rb-ideas">${D.map(o=>s`<button key=${o} type="button" onClick=${()=>{S(o),u(o)}}>${o}</button>`)}</div>`}
        ${O&&s`<p class="rb-note">${O}</p>`}
      </div>`}
      <div class="card rb-name"><input class="fx-name in-card" placeholder="Routine name, e.g. Push day" maxlength="40" value=${r} onInput=${o=>i(o.target.value)} /></div>
      <${T} header="Exercises" footer=${a.length?"Tap an exercise to change its sets, reps or order.":""}>
        ${a.length?a.map((o,d)=>{let p=G(o.x,c);return s`<button class=${`row tap fx-rt ${k?"":"rb-in-anim"}`} key=${o.k} style=${`--i:${d}`} onClick=${()=>Ft({e:o,x:p,posOf:A,change:h,move:R,remove:f})}>
            <span class="fx-rt-n">${d+1}</span>
            <span class="row-main"><span class="row-title">${p.n}</span><span class="row-sub">${Mt(o)}</span></span>
            <span class="row-chev">${y.chevron()}</span>
          </button>`}):s`<div class="row"><span class="row-main"><span class="row-sub">${M&&!t?"Ask Renu above, or add your own below.":"No exercises yet. Add some below."}</span></span></div>`}
      <//>
      <button class="btn block big fx-add-ex fx-add-soft" onClick=${vt}>${y.plus()} Add Exercises</button>
      ${t&&s`<button class="fx-discard" onClick=${xt}>Delete Routine</button>`}
    </div>`}var Mt=t=>`${t.sets} ${t.sets===1?"set":"sets"}${t.reps?` × ${t.reps}`:""}`,kt={reps:["5","6–8","8–12","10–15","15–20"],time:["20 s","30 s","45 s","60 s"]};function Ft(t){E(n=>s`<${jt} ...${t} close=${n} />`)}function jt({e:t,x:n,posOf:c,change:e,move:r,remove:i,close:a}){let $=n.t==="t"?kt.time:kt.reps,[b,h]=g(t.sets||3),[R,f]=g(t.reps||""),[v,A]=g(!!t.reps&&!$.includes(t.reps)),[,l]=g(0),{i:S,n:k}=c(t.k),P=u=>e(t.k,u),O=u=>{x(),h(u),P({sets:u})},N=u=>{x();let D=R===u?"":u;f(D),A(!1),P({reps:D})},M=u=>{x(),r(t.k,u),setTimeout(()=>l(D=>D+1),0)};return s`
    <${C} title=${n.n} right=${s`<button class="link b" onClick=${a}>Done</button>`} />
    <div class="sheet-body">
      <${T} header="Sets">
        <div class="fx-sets-big">
          <button aria-label="Fewer sets" disabled=${b<=1} onClick=${()=>O(b-1)}>−</button>
          <b aria-live="polite">${b}</b>
          <button aria-label="More sets" disabled=${b>=10} onClick=${()=>O(b+1)}>+</button>
        </div>
      <//>
      <${T} header=${n.t==="t"?"Time per set":"Reps per set"} footer="A target to aim for. You can always do more or less on the day.">
        <div class="chip-row pad-chips">
          ${$.map(u=>s`<button key=${u} class="chip big ${R===u&&!v?"on":""}" style="--c:#3B9BFF" onClick=${()=>N(u)}>${u}</button>`)}
          <button class="chip big ${v?"on":""}" style="--c:#3B9BFF" onClick=${()=>{x(),A(!0)}}>Custom</button>
        </div>
        ${v&&s`<div class="pad"><input class="fx-reps-in" autofocus placeholder=${n.t==="t"?"e.g. 90 s":"e.g. 10 each side"} maxlength="12" value=${R}
          onInput=${u=>{f(u.target.value),P({reps:u.target.value})}} aria-label="Your own target" /></div>`}
      <//>
      <${T}>
        <button class="row tap" disabled=${S<=0} onClick=${()=>M(-1)}><span class="row-ic tinted" style="--c:#8E8E93">↑</span><span class="row-main"><span class="row-title">Move up</span></span></button>
        <button class="row tap" disabled=${S<0||S>=k-1} onClick=${()=>M(1)}><span class="row-ic tinted" style="--c:#8E8E93">↓</span><span class="row-main"><span class="row-title">Move down</span></span></button>
        <button class="row tap" onClick=${()=>K(t.x)}><span class="row-ic tinted" style="--c:#30D158">${y.doc()}</span><span class="row-main"><span class="row-title">How to do it</span></span><span class="row-chev">${y.chevron()}</span></button>
      <//>
      <button class="btn btn-plain danger block" onClick=${()=>{x(12),i(t.k),a()}}>Remove from Routine</button>
    </div>`}export{Rt as a,ft as b,Pt as c,Dt as d,Tt as e,H as f};
