/*r1*/
import{c as N,h as W,i as q,j as V,k as mt,o as ht}from"./c-IKO5ZXHC.js";import{a as dt,c as Q,d as pt,e as $t}from"./c-QLROWST6.js";import{a as K}from"./c-4YYR7Q7X.js";import{a as bt}from"./c-TJVUXOTM.js";import{b as lt,e as ct,f as Y,h as G,v as ut}from"./c-DFK4MEQ7.js";import{k as it,l as rt}from"./c-IC4QME32.js";import{m as at}from"./c-SL36EOFN.js";import{d as J}from"./c-EEVTOINR.js";import{f as et}from"./c-T3QVEWKF.js";import{b as ot,d as z}from"./c-NHFSODCF.js";import{Ca as y,Ea as v,Ia as E,La as C,P as T,Pa as I,R as U,S as st,Ua as nt,V as F,Va as M,b as g,c as Z,e as tt,f as s,oa as j}from"./c-ZR2N34PP.js";function X(){let[t,n]=g(U());return Z(()=>st(n),[]),t}function Rt(){E(t=>s`<${Et} close=${t} />`,{tall:!0})}function Et({close:t}){let n=X(),c=Date.now(),e=n.fitness.routines,a=!!n.fitness.active,r=l=>{t(),setTimeout(()=>$t(l),350)},i=e.length?it(n,c):null,u=i&&W(i.r,n),b={};for(let l of e)for(let[S,k]of Object.entries(W(l,n).per))b[S]=(b[S]||0)+k*Math.max(1,l.days?.length||1);let h=ht(b,lt),R=Math.max(1,...h.groups.map(l=>l.sets)),f=h.groups.filter(l=>!l.sets).map(l=>l.label),w={Core:"planks or hanging raises",Chest:"push-ups or a bench press",Back:"rows or pull-ups",Shoulders:"an overhead press",Arms:"curls or dips",Legs:"squats or lunges",Glutes:"hip thrusts or deadlifts"},A=J()&&!n.bot?.blocked&&!(j(n.profile)!=null&&j(n.profile)<18)&&!!n.bot?.agreedAt;return s`
    <${C} title="Routines" left=${s`<button class="link" onClick=${()=>H()}>New</button>`} right=${s`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body rt-page">
      ${i&&s`<section class="card ai-card rt-next">
        <span class="ai-k">${z("sparkles")} Up next · ${i.today?"Today":rt(i.k,c)}</span>
        <button class="rt-next-main" onClick=${()=>ft(i.r.id,r)}>
          <span class="rt-next-map" aria-hidden="true"><${K} heat=${u.heat} height=${100} /></span>
          <span class="rt-next-txt"><b>${i.r.name}</b><span>${u.main.join(", ")}</span><small>${N(i.r.ex.length,"exercise")} · about ${u.mins} min</small></span>
        </button>
        <button class="btn btn-primary block" disabled=${a} onClick=${()=>r(i.r)}>${V()} Start ${i.r.name}</button>
      </section>`}
      ${e.length>0&&s`<section class="card rt-cover">
        <div class="rt-cover-h"><b>${e.some(l=>l.days?.length)?"Your week covers":"Your routines cover"}</b><span>${N(e.length,"routine")}</span></div>
        <div class="rt-bars">${h.groups.map(l=>s`<div class="rt-bar" key=${l.id}><span>${l.label}</span><i><em style=${`width:${Math.max(l.sets?6:0,Math.round(l.sets/R*100))}%`}></em></i></div>`)}</div>
        ${f.length>0?s`<p class="rt-cover-note">Nothing for your ${f[0].toLowerCase()} yet${f.length>1?` (or ${f.slice(1).join(", ").toLowerCase()})`:""}. ${w[f[0]]?`Add ${w[f[0]]} to a routine.`:""}</p>`:h.low.length>0&&s`<p class="rt-cover-note soft">Could use more: ${h.low.join(", ").toLowerCase()}.</p>`}
      </section>`}
      ${e.length?s`<h2 class="rt-h">All routines</h2><div class="fx-routines">${e.map(l=>s`<${mt} key=${l.id} r=${l} s=${n} now=${c} busy=${a}
          onOpen=${()=>ft(l.id,r)} onStart=${()=>r(l)} />`)}</div>`:s`<${nt} icon=${v.dumbbell()} color="#30D158" title="No routines yet" text="Save your workouts here and start them in one tap. Add a starter plan or build your own." />`}
      <div class="rt-tiles">
        <button class="card rt-tile tap" onClick=${Tt}>${v.doc()}<b>Starter Plans</b><span>Ready-made weeks</span></button>
        <button class="card rt-tile tap" onClick=${()=>H()}>${v.plus()}<b>Build a Routine</b><span>Pick your exercises</span></button>
      </div>
      ${A&&s`<button class="card ai-card rt-ask tap" onClick=${()=>H()}><span class="ai-k">${z("sparkles")} Ask Renu to build one</span></button>`}
    </div>`}function At(t,n){y(6),F(c=>{let e=c.fitness.routines.find(r=>r.id===t);if(!e)return;let a=e.days||[];e.days=(a.includes(n)?a.filter(r=>r!==n):[...a,n]).sort()})}function ft(t,n){E(c=>s`<${Dt} id=${t} close=${c} onStart=${n} />`,{tall:!0})}function Dt({id:t,close:n,onStart:c}){let e=X(),a=e.fitness.routines.find(i=>i.id===t);if(!a)return s`<${C} title="Routine" right=${s`<button class="link b" onClick=${n}>Done</button>`} /><div class="sheet-body"><p class="muted center">This routine was deleted.</p></div>`;let r=W(a,e);return s`
    <${C} title=${a.name} left=${s`<button class="link" onClick=${n}>Close</button>`} right=${s`<button class="link b" onClick=${()=>H(a.id)}>Edit</button>`} />
    <div class="sheet-body rt-page">
      <section class="card ai-card rt-body">
        <${K} heat=${r.heat} height=${230} />
        ${r.main.length>0&&s`<p class="rt-key"><i class="on"></i>Main: ${r.main.join(", ")}</p>`}
        ${r.also.length>0&&s`<p class="rt-key"><i></i>Also: ${r.also.join(", ")}</p>`}
        <p class="rt-meta">${N(a.ex.length,"exercise")} · ${N(r.sets,"set")} · about ${r.mins} min${q(a)?` · ${q(a)}`:""}</p>
      </section>
      <section class="card rt-days">
        <div class="rt-days-h"><b>Which days</b><span>${q(a)||"Not planned yet"}</span></div>
        <div class="nudge-days">${["M","T","W","T","F","S","S"].map((i,u)=>s`<button key=${u} type="button" class=${`nudge-day ${a.days?.includes(u)?"on":""}`} aria-pressed=${!!a.days?.includes(u)}
          aria-label=${["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"][u]} onClick=${()=>At(a.id,u)}>${i}</button>`)}</div>
        <p class="rt-days-f">It shows as Up next on these days, and in This week. Reminders follow them too.</p>
      </section>
      <div class="card list rt-ex">${a.ex.map((i,u)=>s`<div class="row" key=${u}>
        <span class="rt-n">${u+1}</span>
        <span class="row-main"><span class="row-title">${Y(i.x,e)?.n||"Exercise"}</span></span>
        <span class="row-detail">${i.sets||3} × ${i.reps||"8–12"}</span>
      </div>`)}</div>
      <button class="btn btn-primary block big" disabled=${!!e.fitness.active} onClick=${()=>{n(),c(a)}}>${V()} Start ${a.name}</button>
    </div>`}function Pt(t,{quiet:n}={}){let c=G.find(e=>e.id===t);c&&(F(e=>{c.r.forEach(a=>e.fitness.routines.push({id:T(),name:a.name,prog:c.id,ex:a.ex.map(([r,i,u])=>({x:r,sets:i,reps:u}))}))}),n||(y(15),M(`${c.name} added to your routines`)))}function Tt(){E(t=>s`<${It} close=${t} />`,{tall:!0})}var gt=({p:t,big:n})=>s`<span class="row-ic tinted ${n?"fx-plan-ic-big":""}" style=${`--c:${t.color}`}>${ot({icon:t.icon})?.s()}</span>`,yt=t=>[t.level,t.days.replace(" a week","/wk"),t.eq];function It({close:t}){let n=X(),c=new Set(n.fitness.routines.map(e=>e.prog).filter(Boolean));return s`
    <${C} title="Starter plans" right=${s`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body">
      <p class="muted center sheet-intro">Ready-made plans. Tap one to see its workouts.</p>
      <div class="card list">
        ${G.map(e=>s`<button class="row tap fx-plan-row" key=${e.id} onClick=${()=>Mt(e.id)}>
          <${gt} p=${e} />
          <span class="row-main"><span class="row-title">${e.name}</span>
            <span class="fx-plan-tags">${yt(e).map(a=>s`<span key=${a}>${a}</span>`)}</span></span>
          ${c.has(e.id)&&s`<span class="pill sm ok">Added</span>`}
          <span class="row-chev">${v.chevron()}</span>
        </button>`)}
      </div>
    </div>`}function Mt(t){E(n=>s`<${Bt} id=${t} close=${n} />`,{tall:!0})}function Bt({id:t,close:n}){let c=X(),e=G.find(r=>r.id===t);if(!e)return null;let a=c.fitness.routines.some(r=>r.prog===e.id);return s`
    <${C} title=${e.name} right=${s`<button class="link b" onClick=${n}>Done</button>`} />
    <div class="sheet-body">
      <div class="fx-plan-hero">
        <${gt} p=${e} big />
        <h2>${e.name}</h2>
        <div class="fx-plan-tags center">${yt(e).map(r=>s`<span key=${r}>${r}</span>`)}<span>${e.r.length} workout${e.r.length===1?"":"s"}</span></div>
        <p class="muted">${e.d}</p>
      </div>
      ${e.r.map(r=>s`<${I} key=${r.name} header=${r.name}>
        ${r.ex.map(([i,u,b])=>{let h=Y(i);return s`<button class="row tap" key=${i} onClick=${()=>Q(i)}>
          <${dt} e=${h} /><span class="row-main"><span class="row-title">${h.n}</span></span>
          <span class="row-detail fx-plan-sr">${u} × ${b}</span></button>`})}
      <//>`)}
      ${a?s`<button class="btn btn-tinted block" onClick=${()=>{n(),setTimeout(Rt,350)}}>Added · Open Your Routines</button>`:s`<button class="btn btn-primary block big" onClick=${()=>{Pt(e.id),n()}}>${v.plus()} Add Plan</button>`}
      <p class="tiny muted center">Adding copies these workouts into your routines, where you can change anything.</p>
    </div>`}function H(t=null){E(n=>s`<${Ot} id=${t} close=${n} />`,{tall:!0})}function Ot({id:t,close:n}){let c=U(),e=c.fitness.routines.find(o=>o.id===t),[a,r]=g(e?.name||""),[i,u]=g(()=>(e?.ex||[]).map(o=>({...o,k:T()}))),b=a.trim()&&i.length,h=(o,$)=>u(d=>d.map(m=>m.k===o?{...m,...$}:m)),R=(o,$)=>u(d=>{let m=d.findIndex(Ct=>Ct.k===o),x=m+$;if(m<0||x<0||x>=d.length)return d;let _=[...d],[St]=_.splice(m,1);return _.splice(x,0,St),_}),f=o=>u($=>$.filter(d=>d.k!==o)),w=tt(i);w.current=i;let A=o=>({i:w.current.findIndex($=>$.k===o),n:w.current.length}),[l,S]=g(""),[k,D]=g(!1),[B,L]=g(""),O=J()&&!c.bot?.blocked&&!(j(c.profile)!=null&&j(c.profile)<18)&&!!c.bot?.agreedAt,p=async(o=l)=>{let $=o.trim();if(!(!$||k)){y(12),D(!0),L("");try{let d=U(),m=await et("POST","/bot/routine",{describe:$,library:ct.map(x=>`${x.id}: ${x.n}`).join(`
`),context:d.bot?.useData?bt(d,Date.now(),ut):""});u(m.exercises.map(x=>({x:x.id,sets:x.sets,reps:String(x.reps||"").replace(/(\d)\s*-\s*(\d)/g,"$1–$2"),k:T()}))),a.trim()||r(m.name),L(m.note||""),y([15,30,15]),M(`Renu picked ${m.exercises.length} exercises. Change anything you like`)}catch(d){M(d.message||"Renu couldn’t build that. Try again")}finally{D(!1)}}},P=["Full body, 30 minutes","Push day at the gym","Legs, no equipment","Upper body, dumbbells"],vt=()=>pt(o=>u($=>[...$,...o.map(d=>({x:d,sets:3,reps:"",k:T()}))])),wt=()=>{b&&(F(o=>{let $={id:t||T(),name:a.trim().slice(0,40),prog:e?.prog,...e?.days?.length?{days:e.days}:{},ex:i.map(({k:d,...m})=>m)};t?o.fitness.routines=o.fitness.routines.map(d=>d.id===t?$:d):o.fitness.routines.push($)}),y(15),M(t?"Routine saved":"Routine made"),n())},xt=()=>at({title:"Delete routine",text:`Delete “${e.name}”? Workouts you’ve done with it stay in your history.`,confirm:"Delete Routine",onConfirm:()=>{n(),F(o=>{o.fitness.routines=o.fitness.routines.filter($=>$.id!==t)}),M("Routine deleted")}});return s`
    <${C} title=${t?"Edit routine":"New routine"} left=${s`<button class="link" onClick=${n}>Cancel</button>`} right=${s`<button class="link b" disabled=${!b} onClick=${wt}>Save</button>`} />
    <div class="sheet-body rb-body">
      ${O&&!t&&s`<div class=${`card ai-card rb ${k?"busy":""}`}>
        <div class="rb-k">${v.sparkle()} Build it with Renu</div>
        <form class="rb-form" onSubmit=${o=>{o.preventDefault(),p()}}>
          <input class="rb-in" placeholder="e.g. Upper body, 45 minutes, dumbbells" maxlength="200" value=${l} disabled=${k} onInput=${o=>S(o.target.value)} aria-label="Describe the workout" />
          <button class="btn rb-go" type="submit" disabled=${!l.trim()||k}>${k?"Building…":"Build"}</button>
        </form>
        ${!i.length&&!k&&s`<div class="rb-ideas">${P.map(o=>s`<button key=${o} type="button" onClick=${()=>{S(o),p(o)}}>${o}</button>`)}</div>`}
        ${B&&s`<p class="rb-note">${B}</p>`}
      </div>`}
      <div class="card rb-name"><input class="fx-name in-card" placeholder="Routine name, e.g. Push day" maxlength="40" value=${a} onInput=${o=>r(o.target.value)} /></div>
      <${I} header="Exercises" footer=${i.length?"Tap an exercise to change its sets, reps or order.":""}>
        ${i.length?i.map((o,$)=>{let d=Y(o.x,c);return s`<button class=${`row tap fx-rt ${k?"":"rb-in-anim"}`} key=${o.k} style=${`--i:${$}`} onClick=${()=>jt({e:o,x:d,posOf:A,change:h,move:R,remove:f})}>
            <span class="fx-rt-n">${$+1}</span>
            <span class="row-main"><span class="row-title">${d.n}</span><span class="row-sub">${Ft(o)}</span></span>
            <span class="row-chev">${v.chevron()}</span>
          </button>`}):s`<div class="row"><span class="row-main"><span class="row-sub">${O&&!t?"Ask Renu above, or add your own below.":"No exercises yet. Add some below."}</span></span></div>`}
      <//>
      <button class="btn block big fx-add-ex fx-add-soft" onClick=${vt}>${v.plus()} Add Exercises</button>
      ${t&&s`<button class="fx-discard" onClick=${xt}>Delete Routine</button>`}
    </div>`}var Ft=t=>`${t.sets} ${t.sets===1?"set":"sets"}${t.reps?` × ${t.reps}`:""}`,kt={reps:["5","6–8","8–12","10–15","15–20"],time:["20 s","30 s","45 s","60 s"]};function jt(t){E(n=>s`<${Nt} ...${t} close=${n} />`)}function Nt({e:t,x:n,posOf:c,change:e,move:a,remove:r,close:i}){let u=n.t==="t"?kt.time:kt.reps,[b,h]=g(t.sets||3),[R,f]=g(t.reps||""),[w,A]=g(!!t.reps&&!u.includes(t.reps)),[,l]=g(0),{i:S,n:k}=c(t.k),D=p=>e(t.k,p),B=p=>{y(),h(p),D({sets:p})},L=p=>{y();let P=R===p?"":p;f(P),A(!1),D({reps:P})},O=p=>{y(),a(t.k,p),setTimeout(()=>l(P=>P+1),0)};return s`
    <${C} title=${n.n} right=${s`<button class="link b" onClick=${i}>Done</button>`} />
    <div class="sheet-body">
      <${I} header="Sets">
        <div class="fx-sets-big">
          <button aria-label="Fewer sets" disabled=${b<=1} onClick=${()=>B(b-1)}>−</button>
          <b aria-live="polite">${b}</b>
          <button aria-label="More sets" disabled=${b>=10} onClick=${()=>B(b+1)}>+</button>
        </div>
      <//>
      <${I} header=${n.t==="t"?"Time per set":"Reps per set"} footer="A target to aim for. You can always do more or less on the day.">
        <div class="chip-row pad-chips">
          ${u.map(p=>s`<button key=${p} class="chip big ${R===p&&!w?"on":""}" style="--c:#3B9BFF" onClick=${()=>L(p)}>${p}</button>`)}
          <button class="chip big ${w?"on":""}" style="--c:#3B9BFF" onClick=${()=>{y(),A(!0)}}>Custom</button>
        </div>
        ${w&&s`<div class="pad"><input class="fx-reps-in" autofocus placeholder=${n.t==="t"?"e.g. 90 s":"e.g. 10 each side"} maxlength="12" value=${R}
          onInput=${p=>{f(p.target.value),D({reps:p.target.value})}} aria-label="Your own target" /></div>`}
      <//>
      <${I}>
        <button class="row tap" disabled=${S<=0} onClick=${()=>O(-1)}><span class="row-ic tinted" style="--c:#8E8E93">↑</span><span class="row-main"><span class="row-title">Move up</span></span></button>
        <button class="row tap" disabled=${S<0||S>=k-1} onClick=${()=>O(1)}><span class="row-ic tinted" style="--c:#8E8E93">↓</span><span class="row-main"><span class="row-title">Move down</span></span></button>
        <button class="row tap" onClick=${()=>Q(t.x)}><span class="row-ic tinted" style="--c:#30D158">${v.doc()}</span><span class="row-main"><span class="row-title">How to do it</span></span><span class="row-chev">${v.chevron()}</span></button>
      <//>
      <button class="btn btn-plain danger block" onClick=${()=>{y(12),r(t.k),i()}}>Remove from Routine</button>
    </div>`}export{Rt as a,ft as b,Pt as c,Tt as d,Mt as e,H as f};
