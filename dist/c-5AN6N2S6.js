import{m as z}from"./c-7AKS6A2W.js";import{Ba as h,Da as R,H as I,Ha as F,I as E,Ka as S,L as M,Ma as X,Oa as k,Pa as _,Q as G,S as v,T as P,Ta as j,Ua as w,W as T,aa as L,b as $,ba as O,c as q,e as N,f as n,i as A}from"./c-OUIL5P4I.js";var K=864e5,U=40,B=2,W=t=>new Date(t).toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"});function H(t,o=v()){if(t.unlock?.type==="date")return E(t.unlock.date).getTime()+9*36e5;if(t.unlock?.type==="days"){let r=o.quits.find(e=>e.id===t.unlock.quitId)||o.quits[0];return r?L(r).getTime()+t.unlock.days*K:null}return null}var J=(t,o,r=Date.now())=>t.unlock?.type==="sos"||H(t,o)!=null&&r>=H(t,o);function V(t,o){if(t.unlock?.type==="sos")return"Opens from Craving SOS";if(t.unlock?.type==="date")return`Opens ${W(E(t.unlock.date))}`;let r=o.quits.find(l=>l.id===t.unlock?.quitId)||o.quits[0],e=A.find(l=>l.days===t.unlock?.days);return`Opens at ${e?e.label:`${t.unlock?.days} days`}${r?` ${r.label} free`:""}`}function ct({s:t}){let o=Date.now(),r=t.letters.filter(l=>!l.openedAt&&l.unlock?.type!=="sos"&&J(l,t,o));if(!r.length)return null;let e=r[0];return n`<section class="group">
    <button class="card letter-card tap" onClick=${()=>Q(e.id)}>
      <span class="lc-env" aria-hidden="true">💌</span>
      <span class="row-main"><b>A letter from past you</b><span>Written ${W(e.at)}. It just unlocked.${r.length>1?` (${r.length} waiting)`:""}</span></span>
      <span class="btn btn-primary sm">Open</span>
    </button>
  </section>`}function dt(t){let o=t.letters.filter(r=>r.unlock?.type==="sos");return o.length?o.find(r=>!r.openedAt)||o[Math.floor(Date.now()/6e4)%o.length]:null}function ut(){h(),F(t=>n`<${tt} close=${t} />`,{tall:!0})}function tt({close:t}){let[o,r]=$(v());q(()=>P(s=>r(s)),[]);let e=Date.now(),l=[...o.letters].sort((s,a)=>a.at-s.at);return n`
    <${S} title="Letters to future you" right=${n`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body">
      ${l.length===0?n`<${j} icon=${R.mail()} color="#FF375F" title="No letters yet" text="Write to yourself on a good day. Future you opens it at a milestone, on a date, or in the middle of a craving." actionLabel="Write your first letter" onAction=${()=>Y()} />`:n`<p class="muted center sheet-intro">Write to yourself on a good day. Future you will open it at a milestone, on a date, or in the middle of a craving.</p>
      <button class="btn btn-primary block" onClick=${()=>Y()}>${R.pencil()} Write a letter</button>`}
      ${l.length>0&&n`<${k} header="Your letters">
        ${l.map(s=>{let a=J(s,o,e);return n`<${_} key=${s.id} icon=${a?s.openedAt?"📖":"💌":"🔒"} iconBg=${a?"#FF375F":"#8E8E93"}
            title=${`Written ${W(s.at)}${s.audio?" · 🎙️":""}`} sub=${a&&s.unlock?.type!=="sos"?s.openedAt?"Opened":"Ready to open":V(s,o)}
            chevron=${a} onClick=${a?()=>Q(s.id):()=>w(`${V(s,o)}. No peeking 😉`)} />`})}
      <//>`}
    </div>`}function Y(){F(t=>n`<${et} close=${t} />`,{tall:!0})}function et({close:t}){let o=v(),e=o.quits.filter(i=>L(i).getTime()<=Date.now()).sort((i,x)=>O(x)-O(i))[0]||o.quits[0],l=e?O(e)/K:0,s=A.filter(i=>i.days>l&&i.days>=7),[a,f]=$(e&&s.length?"days":"sos"),[d,y]=$(s[0]?.days||30),[c,g]=$(I(M(new Date,30))),[u,D]=$(""),[b,p]=$(null),m=o.letters.filter(i=>i.audio).length,C=(u.trim()||b)&&(a!=="date"||c>I()),Z=()=>{if(!C)return;h(20);let i=a==="days"?{type:a,days:d,quitId:e?.id}:a==="date"?{type:a,date:c}:{type:"sos"};T(x=>{x.letters=[...x.letters,{id:G(),at:Date.now(),text:u.trim().slice(0,2e3),audio:b||null,unlock:i,openedAt:null}]}),w("Sealed 💌 Future you will thank you"),t()};return n`
    <${S} title="Write to future you" left=${n`<button class="link" onClick=${t}>Cancel</button>`} right=${n`<button class="link b" disabled=${!C} onClick=${Z}>Seal</button>`} />
    <div class="sheet-body">
      <${k} header="Dear future me…" footer="Why you started, how today feels, what you want to remember when it gets hard.">
        <textarea class="note letter-text" rows="7" maxlength="2000" placeholder="If you’re reading this, you made it this far. Remember why you started…" value=${u} onInput=${i=>D(i.target.value)}></textarea>
      <//>
      <${k} header="Or record your voice" footer=${m>=B&&!b?`You’ve kept ${B} voice letters already. Delete one to record another.`:`Up to ${U} seconds. Hearing your own voice hits differently.`}>
        <${ot} value=${b} onChange=${p} disabled=${m>=B&&!b} />
      <//>
      <${k} header="When should it open?">
        <div class="pad"><${X} options=${[...e&&s.length?[{value:"days",label:"Milestone"}]:[],{value:"date",label:"Date"},{value:"sos",label:"In SOS"}]} value=${a} onChange=${f} /></div>
        ${a==="days"&&n`<div class="chip-row pad-chips">${s.map(i=>n`<button key=${i.days} class="chip ${d===i.days?"on":""}" style="--c:#FF375F" onClick=${()=>{h(),y(i.days)}}>${i.label}</button>`)}</div>
          <p class="group-f in">Opens when you reach ${A.find(i=>i.days===d)?.label} ${e.label} free. A slip moves it later, never sooner.</p>`}
        ${a==="date"&&n`<label class="field"><span class="field-l">Open on</span><span class="field-c"><input type="date" min=${I(M(new Date,1))} value=${c} onInput=${i=>g(i.target.value)} /></span></label>`}
        ${a==="sos"&&n`<p class="group-f in">Shows up in Craving SOS as “Open a letter from past you”. You can open it as often as you need.</p>`}
      <//>
    </div>`}function ot({value:t,onChange:o,disabled:r}){let[e,l]=$(null),[s,a]=$(0),f=N();q(()=>()=>{clearInterval(f.current),e?.stream.getTracks().forEach(c=>c.stop())},[e]);let d=async()=>{if(!navigator.mediaDevices?.getUserMedia||typeof MediaRecorder>"u"){w("Recording isn’t supported on this phone. Write it instead.");return}try{let c=await navigator.mediaDevices.getUserMedia({audio:!0}),g=["audio/webm;codecs=opus","audio/mp4","audio/webm"].find(p=>MediaRecorder.isTypeSupported?.(p))||"",u=new MediaRecorder(c,{...g?{mimeType:g}:{},audioBitsPerSecond:24e3}),D=[];u.ondataavailable=p=>p.data.size&&D.push(p.data),u.onstop=()=>{c.getTracks().forEach(C=>C.stop());let p=new Blob(D,{type:u.mimeType||g||"audio/webm"}),m=new FileReader;m.onload=()=>{o(m.result),l(null)},m.readAsDataURL(p)},u.start(),h(15),a(0),l({mr:u,stream:c});let b=Date.now();f.current=setInterval(()=>{let p=Math.floor((Date.now()-b)/1e3);a(p),p>=U&&(clearInterval(f.current),u.state==="recording"&&u.stop())},250)}catch{w("Allow the microphone for Renuvia to record a voice letter.")}},y=()=>{h(10),clearInterval(f.current),e?.mr.state==="recording"&&e.mr.stop()};return t?n`<div class="rec-row"><audio controls src=${t} preload="metadata"></audio>
    <button class="icon-btn muted" aria-label="Delete recording" onClick=${()=>o(null)}>${R.trash()}</button></div>`:n`<div class="rec-row">
    <button class="rec-btn ${e?"on":""}" disabled=${r} onClick=${e?y:d} aria-label=${e?"Stop recording":"Record"}><i></i></button>
    <span class="rec-l">${e?n`Recording… <b>0:${String(s).padStart(2,"0")}</b> / 0:${U}`:"Tap to record"}</span>
  </div>`}function Q(t){F(o=>n`<${nt} id=${t} close=${o} />`,{tall:!0})}function nt({id:t,close:o}){let e=v().letters.find(d=>d.id===t),[l,s]=$(!1);if(q(()=>{if(!e)return;let d=setTimeout(()=>{s(!0),h(20)},650);return e.openedAt||T(y=>{y.letters=y.letters.map(c=>c.id===t?{...c,openedAt:Date.now()}:c)}),()=>clearTimeout(d)},[]),!e)return n`<${S} title="Letter" right=${n`<button class="link b" onClick=${o}>Done</button>`} />`;let a=Math.floor((Date.now()-e.at)/K);return n`
    <${S} title="From past you" left=${n`<button class="link danger" onClick=${()=>z({title:"Delete this letter?",text:"Past you wrote this for you. It can’t be brought back.",confirm:"Delete",onConfirm:()=>{T(d=>{d.letters=d.letters.filter(y=>y.id!==t)}),o()}})}>Delete</button>`} right=${n`<button class="link b" onClick=${o}>Done</button>`} />
    <div class="sheet-body">
      <div class="letter ${l?"open":""}">
        <div class="letter-env" aria-hidden="true">💌</div>
        <div class="letter-paper">
          <div class="lp-k">Written ${W(e.at)}${a>0?` · ${a} day${a===1?"":"s"} ago`:""}</div>
          ${e.audio&&n`<audio controls autoplay src=${e.audio} preload="auto"></audio>`}
          ${e.text&&n`<p class="lp-text">${e.text}</p>`}
          <div class="lp-sign">— You</div>
        </div>
      </div>
      <button class="btn btn-tinted block mt12" onClick=${()=>{o(),setTimeout(Y,350)}}>Write the next one</button>
    </div>`}export{H as a,ct as b,dt as c,ut as d,Q as e};
