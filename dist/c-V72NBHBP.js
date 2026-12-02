/*r1*/
import{a as at}from"./c-P5IUHI2C.js";import{i as it}from"./c-JFLIDLLW.js";import{a as et,c as U,d as nt,e as ot}from"./c-CCMPXCFV.js";import{e as tt,f as H,h as j,v as st}from"./c-DFK4MEQ7.js";import{d as Z}from"./c-JRODXIQ3.js";import{m as V}from"./c-OORZJR3Q.js";import{f as J}from"./c-IJ7JMKLI.js";import{b as Q}from"./c-E6Q6NT6R.js";import{Aa as k,Ca as h,Ga as R,Ja as E,Na as A,P as C,R as M,S as z,Sa as K,Ta as D,V as Y,b,c as X,e as _,f as s,oa as G}from"./c-JXZVPJEH.js";function L(){let[t,o]=b(M());return X(()=>z(o),[]),t}function mt(){R(t=>s`<${ft} close=${t} />`,{tall:!0})}function ft({close:t}){let o=L(),l=Date.now(),n=o.fitness.routines;return s`
    <${E} title="Routines" left=${s`<button class="link" onClick=${()=>W()}>New</button>`} right=${s`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body">
      ${n.length?s`<div class="fx-routines">${n.map(c=>s`<${it} key=${c.id} r=${c} s=${o} now=${l} busy=${!!o.fitness.active}
          onOpen=${()=>W(c.id)} onStart=${()=>{t(),setTimeout(()=>ot(c),350)}} />`)}</div>`:s`<${K} icon=${h.dumbbell()} color="#30D158" title="No routines yet" text="Save your workouts here and start them in one tap. Add a starter plan or build your own." />`}
      <button class="btn btn-tinted block" onClick=${ht}>Browse Starter Plans</button>
      <button class="btn btn-plain block" onClick=${()=>W()}>${h.plus()} Build a Routine</button>
    </div>`}function kt(t,{quiet:o}={}){let l=j.find(n=>n.id===t);l&&(Y(n=>{l.r.forEach(c=>n.fitness.routines.push({id:C(),name:c.name,prog:l.id,ex:c.ex.map(([u,p,$])=>({x:u,sets:p,reps:$}))}))}),o||(k(15),D(`${l.name} added to your routines`)))}function ht(){R(t=>s`<${gt} close=${t} />`,{tall:!0})}var lt=({p:t,big:o})=>s`<span class="row-ic tinted ${o?"fx-plan-ic-big":""}" style=${`--c:${t.color}`}>${Q({icon:t.icon})?.s()}</span>`,ct=t=>[t.level,t.days.replace(" a week","/wk"),t.eq];function gt({close:t}){let o=L(),l=new Set(o.fitness.routines.map(n=>n.prog).filter(Boolean));return s`
    <${E} title="Starter plans" right=${s`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body">
      <p class="muted center sheet-intro">Ready-made plans. Tap one to see its workouts.</p>
      <div class="card list">
        ${j.map(n=>s`<button class="row tap fx-plan-row" key=${n.id} onClick=${()=>yt(n.id)}>
          <${lt} p=${n} />
          <span class="row-main"><span class="row-title">${n.name}</span>
            <span class="fx-plan-tags">${ct(n).map(c=>s`<span key=${c}>${c}</span>`)}</span></span>
          ${l.has(n.id)&&s`<span class="pill sm ok">Added</span>`}
          <span class="row-chev">${h.chevron()}</span>
        </button>`)}
      </div>
    </div>`}function yt(t){R(o=>s`<${wt} id=${t} close=${o} />`,{tall:!0})}function wt({id:t,close:o}){let l=L(),n=j.find(u=>u.id===t);if(!n)return null;let c=l.fitness.routines.some(u=>u.prog===n.id);return s`
    <${E} title=${n.name} right=${s`<button class="link b" onClick=${o}>Done</button>`} />
    <div class="sheet-body">
      <div class="fx-plan-hero">
        <${lt} p=${n} big />
        <h2>${n.name}</h2>
        <div class="fx-plan-tags center">${ct(n).map(u=>s`<span key=${u}>${u}</span>`)}<span>${n.r.length} workout${n.r.length===1?"":"s"}</span></div>
        <p class="muted">${n.d}</p>
      </div>
      ${n.r.map(u=>s`<${A} key=${u.name} header=${u.name}>
        ${u.ex.map(([p,$,m])=>{let w=H(p);return s`<button class="row tap" key=${p} onClick=${()=>U(p)}>
          <${et} e=${w} /><span class="row-main"><span class="row-title">${w.n}</span></span>
          <span class="row-detail fx-plan-sr">${$} × ${m}</span></button>`})}
      <//>`)}
      ${c?s`<button class="btn btn-tinted block" onClick=${()=>{o(),setTimeout(mt,350)}}>Added · Open Your Routines</button>`:s`<button class="btn btn-primary block big" onClick=${()=>{kt(n.id),o()}}>${h.plus()} Add Plan</button>`}
      <p class="tiny muted center">Adding copies these workouts into your routines, where you can change anything.</p>
    </div>`}function W(t=null){R(o=>s`<${vt} id=${t} close=${o} />`,{tall:!0})}function vt({id:t,close:o}){let l=M(),n=l.fitness.routines.find(e=>e.id===t),[c,u]=b(n?.name||""),[p,$]=b(()=>(n?.ex||[]).map(e=>({...e,k:C()}))),m=c.trim()&&p.length,w=(e,r)=>$(a=>a.map(d=>d.k===e?{...d,...r}:d)),P=(e,r)=>$(a=>{let d=a.findIndex(bt=>bt.k===e),f=d+r;if(d<0||f<0||f>=a.length)return a;let q=[...a],[$t]=q.splice(d,1);return q.splice(f,0,$t),q}),F=e=>$(r=>r.filter(a=>a.k!==e)),y=_(p);y.current=p;let O=e=>({i:y.current.findIndex(r=>r.k===e),n:y.current.length}),[B,v]=b(""),[g,x]=b(!1),[I,N]=b(""),T=Z()&&!l.bot?.blocked&&!(G(l.profile)!=null&&G(l.profile)<18)&&!!l.bot?.agreedAt,i=async(e=B)=>{let r=e.trim();if(!(!r||g)){k(12),x(!0),N("");try{let a=M(),d=await J("POST","/bot/routine",{describe:r,library:tt.map(f=>`${f.id}: ${f.n}`).join(`
`),context:a.bot?.useData?at(a,Date.now(),st):""});$(d.exercises.map(f=>({x:f.id,sets:f.sets,reps:String(f.reps||"").replace(/(\d)\s*-\s*(\d)/g,"$1–$2"),k:C()}))),c.trim()||u(d.name),N(d.note||""),k([15,30,15]),D(`Renu picked ${d.exercises.length} exercises. Change anything you like`)}catch(a){D(a.message||"Renu couldn’t build that. Try again")}finally{x(!1)}}},S=["Full body, 30 minutes","Push day at the gym","Legs, no equipment","Upper body, dumbbells"],ut=()=>nt(e=>$(r=>[...r,...e.map(a=>({x:a,sets:3,reps:"",k:C()}))])),pt=()=>{m&&(Y(e=>{let r={id:t||C(),name:c.trim().slice(0,40),prog:n?.prog,...n?.days?.length?{days:n.days}:{},ex:p.map(({k:a,...d})=>d)};t?e.fitness.routines=e.fitness.routines.map(a=>a.id===t?r:a):e.fitness.routines.push(r)}),k(15),D(t?"Routine saved":"Routine made"),o())},dt=()=>V({title:"Delete routine",text:`Delete “${n.name}”? Workouts you’ve done with it stay in your history.`,confirm:"Delete Routine",onConfirm:()=>{o(),Y(e=>{e.fitness.routines=e.fitness.routines.filter(r=>r.id!==t)}),D("Routine deleted")}});return s`
    <${E} title=${t?"Edit routine":"New routine"} left=${s`<button class="link" onClick=${o}>Cancel</button>`} right=${s`<button class="link b" disabled=${!m} onClick=${pt}>Save</button>`} />
    <div class="sheet-body rb-body">
      ${T&&!t&&s`<div class=${`card ai-card rb ${g?"busy":""}`}>
        <div class="rb-k">${h.sparkle()} Build it with Renu</div>
        <form class="rb-form" onSubmit=${e=>{e.preventDefault(),i()}}>
          <input class="rb-in" placeholder="e.g. Upper body, 45 minutes, dumbbells" maxlength="200" value=${B} disabled=${g} onInput=${e=>v(e.target.value)} aria-label="Describe the workout" />
          <button class="btn rb-go" type="submit" disabled=${!B.trim()||g}>${g?"Building…":"Build"}</button>
        </form>
        ${!p.length&&!g&&s`<div class="rb-ideas">${S.map(e=>s`<button key=${e} type="button" onClick=${()=>{v(e),i(e)}}>${e}</button>`)}</div>`}
        ${I&&s`<p class="rb-note">${I}</p>`}
      </div>`}
      <div class="card rb-name"><input class="fx-name in-card" placeholder="Routine name, e.g. Push day" maxlength="40" value=${c} onInput=${e=>u(e.target.value)} /></div>
      <${A} header="Exercises" footer=${p.length?"Tap an exercise to change its sets, reps or order.":""}>
        ${p.length?p.map((e,r)=>{let a=H(e.x,l);return s`<button class=${`row tap fx-rt ${g?"":"rb-in-anim"}`} key=${e.k} style=${`--i:${r}`} onClick=${()=>St({e,x:a,posOf:O,change:w,move:P,remove:F})}>
            <span class="fx-rt-n">${r+1}</span>
            <span class="row-main"><span class="row-title">${a.n}</span><span class="row-sub">${xt(e)}</span></span>
            <span class="row-chev">${h.chevron()}</span>
          </button>`}):s`<div class="row"><span class="row-main"><span class="row-sub">${T&&!t?"Ask Renu above, or add your own below.":"No exercises yet. Add some below."}</span></span></div>`}
      <//>
      <button class="btn block big fx-add-ex fx-add-soft" onClick=${ut}>${h.plus()} Add Exercises</button>
      ${t&&s`<button class="fx-discard" onClick=${dt}>Delete Routine</button>`}
    </div>`}var xt=t=>`${t.sets} ${t.sets===1?"set":"sets"}${t.reps?` × ${t.reps}`:""}`,rt={reps:["5","6–8","8–12","10–15","15–20"],time:["20 s","30 s","45 s","60 s"]};function St(t){R(o=>s`<${Ct} ...${t} close=${o} />`)}function Ct({e:t,x:o,posOf:l,change:n,move:c,remove:u,close:p}){let $=o.t==="t"?rt.time:rt.reps,[m,w]=b(t.sets||3),[P,F]=b(t.reps||""),[y,O]=b(!!t.reps&&!$.includes(t.reps)),[,B]=b(0),{i:v,n:g}=l(t.k),x=i=>n(t.k,i),I=i=>{k(),w(i),x({sets:i})},N=i=>{k();let S=P===i?"":i;F(S),O(!1),x({reps:S})},T=i=>{k(),c(t.k,i),setTimeout(()=>B(S=>S+1),0)};return s`
    <${E} title=${o.n} right=${s`<button class="link b" onClick=${p}>Done</button>`} />
    <div class="sheet-body">
      <${A} header="Sets">
        <div class="fx-sets-big">
          <button aria-label="Fewer sets" disabled=${m<=1} onClick=${()=>I(m-1)}>−</button>
          <b aria-live="polite">${m}</b>
          <button aria-label="More sets" disabled=${m>=10} onClick=${()=>I(m+1)}>+</button>
        </div>
      <//>
      <${A} header=${o.t==="t"?"Time per set":"Reps per set"} footer="A target to aim for. You can always do more or less on the day.">
        <div class="chip-row pad-chips">
          ${$.map(i=>s`<button key=${i} class="chip big ${P===i&&!y?"on":""}" style="--c:#3B9BFF" onClick=${()=>N(i)}>${i}</button>`)}
          <button class="chip big ${y?"on":""}" style="--c:#3B9BFF" onClick=${()=>{k(),O(!0)}}>Custom</button>
        </div>
        ${y&&s`<div class="pad"><input class="fx-reps-in" autofocus placeholder=${o.t==="t"?"e.g. 90 s":"e.g. 10 each side"} maxlength="12" value=${P}
          onInput=${i=>{F(i.target.value),x({reps:i.target.value})}} aria-label="Your own target" /></div>`}
      <//>
      <${A}>
        <button class="row tap" disabled=${v<=0} onClick=${()=>T(-1)}><span class="row-ic tinted" style="--c:#8E8E93">↑</span><span class="row-main"><span class="row-title">Move up</span></span></button>
        <button class="row tap" disabled=${v<0||v>=g-1} onClick=${()=>T(1)}><span class="row-ic tinted" style="--c:#8E8E93">↓</span><span class="row-main"><span class="row-title">Move down</span></span></button>
        <button class="row tap" onClick=${()=>U(t.x)}><span class="row-ic tinted" style="--c:#30D158">${h.doc()}</span><span class="row-main"><span class="row-title">How to do it</span></span><span class="row-chev">${h.chevron()}</span></button>
      <//>
      <button class="btn btn-plain danger block" onClick=${()=>{k(12),u(t.k),p()}}>Remove from Routine</button>
    </div>`}export{mt as a,kt as b,ht as c,yt as d,W as e};
