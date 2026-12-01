import{a as kt}from"./c-XG55MZZ3.js";import{a as L,b as O,c as Y,d as it,f as A,g as bt,j as rt,l as N,m as ct,o as gt,q as _,r as K,s as xt}from"./c-M6N4V5QE.js";import{a as et,b as q,c as mt,d as st,f as nt,g as H,h as ot,j as at,l as ht}from"./c-G3RPJA6C.js";import{m as W}from"./c-5SFIYHNO.js";import{Ba as b,Ca as j,Da as g,Ha as R,Ia as tt,Ka as M,Ma as ft,O as V,Oa as D,Q as I,Qa as Q,S,T as $t,Ua as E,W as y,b as T,c as B,e as Z,f as i}from"./c-ODXY7OLM.js";var vt=t=>t.toLowerCase().replace(/[^a-z0-9]+/g," ").trim();function wt(t){let[e,s]=T(""),[o,n]=T("all"),r=O.find(c=>c.id===o),d=vt(e).split(" ").filter(Boolean),u=bt(t).filter(c=>{if(r&&!r.m.includes(c.m))return!1;if(!d.length)return!0;let l=vt(`${c.n} ${L[c.m]} ${Y[c.eq]}`);return d.every(f=>l.includes(f))}).sort((c,l)=>c.n.localeCompare(l.n)),a=i`
    <div class="card search"><span class="search-ic">${g.search()}</span><input placeholder="Search exercises" autocapitalize="none" autocorrect="off" spellcheck="false" value=${e} onInput=${c=>s(c.target.value)} /></div>
    <div class="chip-row fx-groups">${[{id:"all",label:"All"},...O].map(c=>i`<button key=${c.id} class="chip ${o===c.id?"on":""}" onClick=${()=>{b(),n(c.id)}}>${c.label}</button>`)}</div>`;return{list:u,bar:a,plain:!d.length&&o==="all"}}var St=t=>`${L[t.m]} · ${Y[t.eq]}`,J=({e:t})=>i`<span class="row-ic tinted fx-ex-ic" style=${`--c:${Lt(t.m)}`}>${L[t.m].slice(0,2)}</span>`,Dt={chest:"#FF453A",back:"#3B9BFF",shoulders:"#FF9F0A",arms:"#BF5AF2",legs:"#30D158",glutes:"#FF375F",core:"#5AC8FA"},Lt=t=>Dt[O.find(e=>e.m.includes(t))?.id]||"#8E8E93";function Zt(){R(t=>i`<${Nt} close=${t} />`,{tall:!0})}function Nt({close:t}){let e=S(),{list:s,bar:o}=wt(e);return i`
    <${M} title="Exercises" left=${i`<button class="link" onClick=${()=>yt()}>New</button>`} right=${i`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body">
      ${o}
      <div class="card list mt8">
        ${s.length?s.map(n=>i`<button class="row tap" key=${n.id} onClick=${()=>X(n.id)}>
          <${J} e=${n} /><span class="row-main"><span class="row-title">${n.n}</span><span class="row-sub">${St(n)}</span></span><span class="row-chev">${g.chevron()}</span>
        </button>`):i`<div class="row"><span class="row-main"><span class="row-sub">Nothing matches. Tap New to add your own exercise.</span></span></div>`}
      </div>
      <p class="tiny muted center">${s.length} exercise${s.length===1?"":"s"}</p>
    </div>`}function X(t){R(e=>i`<${Bt} id=${t} close=${e} />`,{tall:!0})}function Bt({id:t,close:e}){let s=S(),o=A(t,s),n=xt(s,t),r=K(s,t),d=t.startsWith("c_"),u=()=>{e(),y(a=>{a.fitness.custom=a.fitness.custom.filter(c=>c.id!==t)}),E("Exercise deleted")};return i`
    <${M} title=${o.n} right=${i`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body">
      <div class="card fx-map"><${kt} primary=${o.m} secondary=${o.s} />
        <div class="fx-tags"><span class="pill">${L[o.m]}</span>${o.s.map(a=>i`<span class="pill muted" key=${a}>${L[a]}</span>`)}<span class="pill muted">${Y[o.eq]}</span></div>
      </div>
      ${o.how?.length>0&&i`<${D} header="How to do it"><ol class="fx-how">${o.how.map((a,c)=>i`<li key=${c}>${a}</li>`)}</ol><//>`}
      <${D} header="Your record" footer=${n.length?"":"Log this exercise in a workout and your bests show up here."}>
        <div class="row"><span class="row-main"><span class="row-title">Best set</span></span><span class="row-detail">${r?N(r.set,o.t):"–"}</span></div>
        <div class="row"><span class="row-main"><span class="row-title">Times done</span></span><span class="row-detail">${n.length}</span></div>
      <//>
      ${n.length>0&&i`<${D} header="History">
        ${n.slice(0,12).map(a=>i`<div class="row" key=${a.at}><span class="row-main"><span class="row-title">${N(a.top,o.t)}${a.pb?i`<span class="pb-tag">Best</span>`:""}</span>
          <span class="row-sub">${V(new Date(a.at))} · ${a.sets} set${a.sets===1?"":"s"}</span></span></div>`)}
      <//>`}
      ${d&&i`<button class="btn btn-plain danger block" onClick=${u}>Delete This Exercise</button>`}
    </div>`}function lt(t,{title:e="Add exercises",single:s=!1}={}){R(o=>i`<${It} title=${e} single=${s} close=${o} onPick=${t} />`,{tall:!0})}function Ot(t,e=6){let s=[],o=n=>{!s.includes(n)&&s.length<e&&s.push(n)};return[...t.fitness?.workouts||[]].sort((n,r)=>r.start-n.start).forEach(n=>n.ex.forEach(r=>o(r.x))),s.length||(t.fitness?.routines||[]).forEach(n=>n.ex.forEach(r=>o(r.x))),s}function It({title:t,single:e,close:s,onPick:o}){let n=S(),{list:r,bar:d,plain:u}=wt(n),[a,c]=T([]),l=m=>{if(b(),e){s(),o([m]);return}c(a.includes(m)?a.filter($=>$!==m):[...a,m])},f=()=>{b(12),s(),o(a)},k=m=>i`<button class="row tap ${a.includes(m.id)?"fx-sel":""}" key=${m.id} onClick=${()=>l(m.id)}>
    <${J} e=${m} /><span class="row-main"><span class="row-title">${m.n}</span><span class="row-sub">${St(m)}</span></span>
    ${!e&&i`<span class="fx-check ${a.includes(m.id)?"on":""}">${a.includes(m.id)?a.indexOf(m.id)+1:""}</span>`}
  </button>`,v;if(!r.length)v=i`<div class="card list mt8"><div class="row"><span class="row-main"><span class="row-sub">Nothing matches. You can make your own exercise below.</span></span></div></div>`;else if(u){let m=Ot(n).map(p=>r.find(h=>h.id===p)).filter(Boolean),$=[...O.map(p=>({...p,ex:r.filter(h=>p.m.includes(h.m))})),{id:"other",label:"Other",ex:r.filter(p=>!O.some(h=>h.m.includes(p.m)))}].filter(p=>p.ex.length);v=i`
      ${m.length>0&&i`<${D} header="Recent">${m.map(k)}<//>`}
      ${$.map(p=>i`<${D} key=${p.id} header=${p.label}>${p.ex.map(k)}<//>`)}`}else v=i`<div class="card list mt8">${r.map(k)}</div>`;return i`
    <${M} title=${t} left=${i`<button class="link" onClick=${s}>Cancel</button>`} />
    <div class="sheet-body ${a.length?"fx-pick-room":""}">
      ${d}
      ${v}
      <button class="btn btn-plain block" onClick=${()=>yt(m=>e?(s(),o([m])):c([...a,m]))}>${g.plus()} Make Your Own Exercise</button>
    </div>
    ${!e&&a.length>0&&i`<div class="fx-pick-bar"><button class="btn btn-primary block big" onClick=${f}>${g.plus()} Add ${a.length} ${a.length===1?"exercise":"exercises"}</button></div>`}`}function yt(t){R(e=>i`<${Wt} close=${e} onSaved=${t} />`,{tall:!0})}function Wt({close:t,onSaved:e}){let[s,o]=T({n:"",m:"chest",eq:"machine",t:"w"}),n=u=>a=>o({...s,[u]:a.target.value}),r=s.n.trim().length>=2,d=()=>{if(!r)return;let u=`c_${I()}`;y(a=>{a.fitness.custom=[...a.fitness.custom,{id:u,n:s.n.trim().slice(0,40),m:s.m,s:[],eq:s.eq,t:s.t,how:[]}]}),b(15),E("Exercise added"),t(),e?.(u)};return i`
    <${M} title="New exercise" left=${i`<button class="link" onClick=${t}>Cancel</button>`} right=${i`<button class="link b" disabled=${!r} onClick=${d}>Save</button>`} />
    <div class="sheet-body">
      <${D}>
        <${Q} label="Name"><input placeholder="e.g. Cable Y-raise" maxlength="40" value=${s.n} onInput=${n("n")} /><//>
        <${Q} label="Muscle"><select value=${s.m} onChange=${n("m")}>${Object.entries(L).map(([u,a])=>i`<option value=${u}>${a}</option>`)}</select><//>
        <${Q} label="Equipment"><select value=${s.eq} onChange=${n("eq")}>${Object.entries(Y).map(([u,a])=>i`<option value=${u}>${a}</option>`)}</select><//>
      <//>
      <${D} header="How you log it">
        <div class="pad"><${ft} options=${Object.entries(it).map(([u,a])=>({value:u,label:a.split(" ")[0]}))} value=${s.t} onChange=${u=>o({...s,t:u})} /></div>
        <p class="group-f">${it[s.t]}${s.t==="b"?", with extra weight if you add some":s.t==="t"?", with weight if you hold some":""}.</p>
      <//>
    </div>`}var ut=t=>`${rt(t)} kilos`,qt=(t,e)=>e==="t"?`${t.s||0} seconds${t.kg?` with ${ut(t.kg)}`:""}`:e==="b"?`${t.r||0} reps${t.kg?` with ${ut(t.kg)} extra`:""}`:`${ut(t.kg||0)} for ${t.r||0}`;function G(t){for(let e=0;e<t.ex.length;e++){let s=t.ex[e].sets.findIndex(o=>!o.d);if(s>=0)return{i:e,j:s}}return null}function Et(t,e,s,o){let n=e.ex[s],r=A(n.x,t),d=n.sets.filter(a=>!a.d).length,u=_(t,n.x)[0];return`${o?"Up now":"Next up"}: ${r.n}. ${d} ${d===1?"set":"sets"}${n.reps?` of ${n.reps.replace(/(\d)\s*-\s*(\d)/,"$1 to $2")}`:""}.${u?` Last time, ${qt(u,r.t)}.`:""}`}function Ht(t,e,s){let o=G(e),n=e.ex[s].sets.filter(d=>d.d).length,r=t.fitness.rest||90;return o?o.i===s?`Set ${n} done. Rest ${r<120?`${r} seconds`:`${r/60} minutes`}.`:`${A(e.ex[s].x,t).n} done. ${Et(t,e,o.i,!1)}`:"That’s every set. Great work. Tap Finish when you’re ready."}function At(t,e,s={}){let o=S(),n=o.fitness.active,r=n?.ex[t]?.sets[e];if(!r)return!1;let d=n.ex[t].x,u=A(d,o).t,a=u==="t"?"s":"r",c=_(o,d),l=c[e]||c[c.length-1],f=s.kg??r.kg??l?.kg??(u==="w"?void 0:0),k=s[a]??r[a]??(l?l[a]:void 0);if(u==="w"&&!(f>=0&&f!==void 0)||!k)return E(u==="t"?"Add the time first":u==="w"?"Add the weight and reps first":"Add the reps first"),!1;let v=K(o,d,n.start),m={kg:f,[a]:k},$=ct(m,u),p=Math.max(0,...n.ex.flatMap(C=>C.x===d?C.sets.filter(F=>F.d&&!F.w&&F!==r).map(F=>ct(F,u)):[])),h=!r.w&&v&&$>v.score&&$>p;b(h?[20,40,30]:18),x(C=>{let F=C.ex[t].sets[e];Object.assign(F,m,{d:!0}),h&&(C.ex.forEach(z=>z.x===d&&z.sets.forEach(P=>delete P.pb)),F.pb=!0),C.restEnd=U()+(S().fitness.rest||90)*1e3}),h&&E(`New best on ${A(d,o).n}: ${N(m,u)}`);let w=S();return w.fitness.coachAudio&&q()&&H(`${h?"New personal best! ":""}${Ht(w,w.fitness.active,t)}`,{interrupt:!0}),!0}var U=()=>Date.now();function Mt(){let[t,e]=T(S());return B(()=>$t(e),[]),t}var x=t=>y(e=>{e.fitness.active&&t(e.fitness.active,e)});function ie(t=null){let e=S();if(e.fitness.active){W({title:"Workout in progress",text:`You’ve already got “${e.fitness.active.name}” going. Finish or discard it first.`,confirm:"Open It",danger:!1,onConfirm:()=>setTimeout(Ct,350)});return}b(15);let s=(t?.ex||[]).map(r=>({x:r.x,reps:r.reps||"",sets:Array.from({length:Math.max(1,r.sets||3)},()=>({}))})),o=new Date().getHours(),n=t?.name||(o<11?"Morning workout":o<17?"Afternoon workout":"Evening workout");y(r=>{r.fitness.active={id:I(),start:U(),name:n,rid:t?.id||null,note:"",ex:s}}),Ct()}function Ct(){R(t=>i`<${Ut} close=${t} />`,{tall:!0})}var Ft=t=>{let e=Math.max(0,Math.floor(t/1e3)),s=Math.floor(e/3600),o=Math.floor(e%3600/60),n=String(e%60).padStart(2,"0");return s?`${s}:${String(o).padStart(2,"0")}:${n}`:`${o}:${n}`};function Yt({start:t}){let e=j(1e3);return Ft(e-t)}function Gt({restEnd:t,rest:e,coach:s,nextLine:o}){let n=j(250),r=t?t-n:0,d=Z(0);B(()=>{t&&r<=0&&d.current!==t&&(d.current=t,b(300),x(l=>{delete l.restEnd}),s&&H(`Rest over. ${o||"Go."}`,{interrupt:!0}))},[r<=0,t]);let u=Math.ceil(r/1e3);if(B(()=>{!s||!t||(u===30&&e>=60||u===10)&&H(`${u} seconds`,{interrupt:!0})},[u===30,u===10]),!t||r<=0)return null;let a=Math.max(0,Math.min(1,r/(e*1e3))),c=l=>{b(),x(f=>{f.restEnd=Math.max(U()+1e3,(f.restEnd||U())+l*1e3)})};return i`<div class="fx-rest" role="timer" aria-live="off">
    <i style=${`width:${a*100}%`}></i>
    <button class="fx-rest-b" onClick=${()=>c(-15)}>−15</button>
    <span class="fx-rest-t"><small>Rest</small>${Ft(r+999)}</span>
    <button class="fx-rest-b" onClick=${()=>c(15)}>+15</button>
    <button class="fx-rest-b skip" onClick=${()=>{b(),x(l=>{delete l.restEnd})}}>Skip</button>
  </div>`}function Ut({close:t}){let e=Mt(),s=e.fitness.active;if(!s)return i`<${M} title="Workout" right=${i`<button class="link b" onClick=${t}>Done</button>`} /><div class="sheet-body"><p class="muted center pad">No workout in progress.</p></div>`;let o=s.ex.reduce(($,p)=>$+p.sets.filter(h=>h.d).length,0),n=!!e.fitness.coachAudio&&q(),[r,d]=T(!1),u=Z(null);B(()=>{if(n)return nt(!0),()=>nt(!1)},[n]),B(()=>()=>{u.current?.()},[]);let a=()=>{b(8);let $=!e.fitness.coachAudio;if(y(p=>{p.fitness.coachAudio=$}),$){st();let p=G(s);H(p?Et(e,s,p.i,!0):"Coach audio on.",{interrupt:!0})}else ot()},c=()=>{if(r){u.current?.();return}if(!G(s)){E("Every set is ticked");return}b(10),st(),ot(),at("listen"),d(!0),u.current=mt({onEnd:p=>{if(u.current=null,d(!1),!p)return;let h=ht(p);if(!h){E(`Didn’t catch a set in “${p}”. Try “done, 10 reps at 40 kilos”`);return}let w=G(S().fitness.active);w&&(at("sent"),At(w.i,w.j,h))},onError:p=>{u.current=null,d(!1),E(p==="not-allowed"||p==="service-not-allowed"?"Allow the microphone for Renuvia in Settings to log by voice":"Couldn’t hear that. Try again")}})},l=G(s),f=l?`Set ${s.ex[l.i].sets.filter($=>$.d).length+1} of ${A(s.ex[l.i].x,e).n}.`:"",k=()=>lt($=>{x(p=>{$.forEach(h=>p.ex.push({x:h,sets:[{},{},{}]}))})}),v=()=>W({title:"Discard workout",text:"Throw this workout away? Nothing from it will be saved.",confirm:"Discard Workout",onConfirm:()=>{tt(),y($=>{$.fitness.active=null}),E("Workout discarded")}}),m=()=>{let $=s.ex.reduce((h,w)=>h+w.sets.filter(C=>!C.d).length,0);if(!o){W({title:"Nothing ticked yet",text:"Tick off at least one set to save this workout, or discard it.",confirm:"Discard Workout",onConfirm:()=>{tt(),y(h=>{h.fitness.active=null})}});return}let p=()=>{let h=s.id;y(w=>{let C=w.fitness.active,{restEnd:F,...z}=C;w.fitness.workouts.push({...z,end:U(),ex:C.ex.map(({reps:P,...dt})=>({...dt,sets:dt.sets.filter(Rt=>Rt.d)})).filter(P=>P.sets.length)}),w.fitness.active=null}),b(30),t(),setTimeout(()=>Vt(h),380)};$?W({title:"Finish workout?",text:`${$} set${$===1?" isn’t":"s aren’t"} ticked. Unticked sets won’t be saved.`,confirm:"Finish",danger:!1,onConfirm:p}):p()};return i`
    <${M} title=${i`<span class="fx-clock"><${Yt} start=${s.start} /></span>`}
      left=${i`<button class="link" aria-label="Minimise" onClick=${t}>Hide</button>`}
      right=${i`<button class="btn btn-primary sm fx-finish" onClick=${m}>Finish</button>`} />
    <div class="sheet-body fx-logger">
      <input class="fx-name" value=${s.name} maxlength="40" aria-label="Workout name" onChange=${$=>x(p=>{p.name=$.target.value.trim().slice(0,40)||p.name})} />
      <div class="fx-meta"><span>${V(new Date(s.start),{weekday:"long",day:"numeric",month:"long"})} · ${o} set${o===1?"":"s"} done</span>
        <button class="chip fx-rest-chip" aria-label="Rest time between sets, tap to change" onClick=${()=>{b();let $=[60,90,120,180],p=e.fitness.rest||90;y(h=>{h.fitness.rest=$[($.indexOf(p)+1)%$.length]})}}>${g.clock()} Rest ${(e.fitness.rest||90)<120?`${e.fitness.rest||90} s`:`${(e.fitness.rest||90)/60} min`}</button></div>
      ${(q()||et())&&i`<div class="fx-voice">
        ${q()&&i`<button class=${`chip fx-voice-b ${n?"on":""}`} aria-pressed=${n} onClick=${a}>${g.headphones()} ${n?"Coach Audio On":"Coach Audio"}</button>`}
        ${et()&&s.ex.length>0&&i`<button class=${`chip fx-voice-b ${r?"on listening":""}`} onClick=${c}>${g.mic()} ${r?"Listening…":"Log by Voice"}</button>`}
      </div>`}
      ${s.ex.map(($,p)=>i`<${zt} key=${`${$.x}-${p}`} e=${$} i=${p} s=${e} count=${s.ex.length} />`)}
      ${!s.ex.length&&i`<p class="muted center pad">Add your first exercise to get going.</p>`}
      <button class="btn btn-tinted block" onClick=${k}>${g.plus()} Add Exercises</button>
      <button class="btn btn-plain danger block" onClick=${v}>Discard Workout</button>
      <div class="fx-rest-space"></div>
    </div>
    <${Gt} restEnd=${s.restEnd} rest=${e.fitness.rest||90} coach=${n} nextLine=${f} />`}function zt({e:t,i:e,s,count:o}){let n=A(t.x,s),r=_(s,t.x),d=n.t,u=()=>R(c=>i`
    <${M} title=${n.n} right=${i`<button class="link b" onClick=${c}>Close</button>`} />
    <div class="sheet-body"><div class="card list">
      <button class="row tap" onClick=${()=>{c(),setTimeout(()=>X(t.x),350)}}><span class="row-main"><span class="row-title">How to do it and history</span></span><span class="row-chev">${g.chevron()}</span></button>
      ${e>0&&i`<button class="row tap" onClick=${()=>{c(),x(l=>{let[f]=l.ex.splice(e,1);l.ex.splice(e-1,0,f)})}}><span class="row-main"><span class="row-title">Move up</span></span></button>`}
      ${e<o-1&&i`<button class="row tap" onClick=${()=>{c(),x(l=>{let[f]=l.ex.splice(e,1);l.ex.splice(e+1,0,f)})}}><span class="row-main"><span class="row-title">Move down</span></span></button>`}
      <button class="row tap" onClick=${()=>{c(),setTimeout(()=>lt(l=>l[0]&&x(f=>{f.ex[e]={x:l[0],sets:f.ex[e].sets.map(()=>({}))}}),{title:"Swap for",single:!0}),350)}}><span class="row-main"><span class="row-title">Swap exercise</span></span></button>
      <button class="row tap danger" onClick=${()=>{c(),x(l=>{l.ex.splice(e,1)})}}><span class="row-main"><span class="row-title">Remove from workout</span></span></button>
    </div></div>`),a=d==="t"?["kg","Secs"]:d==="b"?["+kg","Reps"]:["kg","Reps"];return i`<div class="card fx-ex">
    <div class="fx-ex-h">
      <button class="fx-ex-name" onClick=${()=>X(t.x)}><${J} e=${n} /><span><b>${n.n}</b>${t.reps&&i`<small>Target ${t.reps}${/\d$/.test(t.reps)&&d!=="t"?" reps":""}</small>`}</span></button>
      <button class="icon-btn muted" aria-label="More" onClick=${u}>•••</button>
    </div>
    <div class="fx-grid fx-grid-h"><span>Set</span><span>Previous</span><span>${a[0]}</span><span>${a[1]}</span><span></span></div>
    ${t.sets.map((c,l)=>i`<${Pt} key=${l} x=${c} j=${l} i=${e} t=${d} prev=${r[l]||r[r.length-1]} />`)}
    <div class="fx-ex-f">
      <button class="link sm" onClick=${()=>{b(),x(c=>{let l=c.ex[e].sets,f=l[l.length-1]||{};l.push({kg:f.kg,r:void 0,s:void 0})})}}>${g.plus()} Add set</button>
      ${t.sets.length>1&&i`<button class="link sm muted" onClick=${()=>x(c=>{c.ex[e].sets.pop()})}>Remove set</button>`}
    </div>
  </div>`}var pt=t=>{let e=parseFloat(String(t).replace(",","."));return Number.isFinite(e)&&e>=0?Math.min(e,9999):void 0};function Pt({x:t,j:e,i:s,t:o,prev:n}){let r=o==="t"?"s":"r",d=n?.kg!=null?rt(n.kg):o==="w"?"0":"–",u=n?String(o==="t"?n.s||"":n.r||""):"",a=(l,f)=>x(k=>{let v=k.ex[s]?.sets[e];v&&(f===void 0?delete v[l]:v[l]=f)}),c=()=>{let l=S().fitness.active?.ex[s]?.sets[e];if(l){if(l.d){b(),x(f=>{let k=f.ex[s].sets[e];k.d=!1,delete k.pb});return}At(s,e)}};return i`<div class="fx-grid fx-set ${t.d?"done":""} ${t.pb?"pb":""}">
    <span class="fx-setno" aria-label=${`Set ${e+1}`}>${e+1}</span>
    <span class="fx-prev">${n?N(n,o):"–"}</span>
    <input type="number" inputmode="decimal" step="any" enterkeyhint="next" placeholder=${d} value=${t.kg??""} aria-label=${o==="b"?"Extra weight in kg":"Weight in kg"}
      onChange=${l=>a("kg",pt(l.target.value))} />
    <input type="number" inputmode=${"numeric"} step="1" enterkeyhint="done" placeholder=${u} value=${t[r]??""} aria-label=${o==="t"?"Seconds":"Reps"}
      onChange=${l=>a(r,pt(l.target.value)!==void 0?Math.round(pt(l.target.value)):void 0)} />
    <button class="fx-tick ${t.d?"on":""}" aria-pressed=${!!t.d} aria-label="Set done" onClick=${c}>${g.check()}</button>
  </div>`}function Vt(t){R(e=>i`<${Qt} id=${t} close=${e} />`,{tall:!0})}function Qt({id:t,close:e}){let s=Mt(),o=s.fitness.workouts.find(a=>a.id===t);if(!o)return null;let n=gt(o,s),r=o.ex.flatMap(a=>a.sets.filter(c=>c.pb).map(c=>({n:A(a.x,s).n,text:N(c,A(a.x,s).t)}))),d=s.fitness.workouts.length,u=()=>{y(a=>{a.fitness.routines.push({id:I(),name:o.name,ex:o.ex.map(c=>({x:c.x,sets:c.sets.filter(l=>!l.w).length||1,reps:""}))})}),E("Saved as a routine"),b(15)};return i`
    <${M} title="Workout done" right=${i`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body">
      <div class="fx-done"><div class="ready-ring fx-ring"><span>✓</span></div>
        <h2>${o.name}</h2><p class="muted">Workout number ${d}. Nice work.</p></div>
      <div class="tiles fx-tiles">
        <div class="tile"><span class="tile-k">Time</span><b>${n.mins}</b><span class="tile-u">minute${n.mins===1?"":"s"}</span></div>
        <div class="tile"><span class="tile-k">Sets</span><b>${n.sets}</b><span class="tile-u">done</span></div>
        <div class="tile"><span class="tile-k">Volume</span><b>${n.volume>=1e3?`${(n.volume/1e3).toFixed(1)}t`:Math.round(n.volume)}</b><span class="tile-u">${n.volume>=1e3?"tonnes lifted":"kg lifted"}</span></div>
      </div>
      ${r.length>0&&i`<div class="card list mt12">${r.map((a,c)=>i`<div class="row" key=${c}><span class="row-ic tinted" style="--c:#AEB6C6">${g.star()}</span>
        <span class="row-main"><span class="row-title">New best: ${a.n}</span><span class="row-sub">${a.text}</span></span></div>`)}</div>`}
      ${!o.rid&&i`<button class="btn btn-tinted block" onClick=${u}>Save as a Routine</button>`}
    </div>`}export{J as a,Zt as b,X as c,lt as d,G as e,ie as f,Ct as g,Yt as h,Vt as i};
