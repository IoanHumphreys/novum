/* novum-v100 */
import{n as _}from"./c-ZOWE5YQR.js";import{Ba as h,Da as G,H as I,Ha as R,I as E,Ka as S,L as W,Ma as P,Oa as k,Pa as X,Q as K,S as g,T as N,Ua as w,W as T,aa as L,b as $,ba as O,c as q,e as Y,f as n,i as A}from"./c-EVZ4OUSL.js";var U=864e5,B=40,F=2,M=t=>new Date(t).toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"});function j(t,o=g()){if(t.unlock?.type==="date")return E(t.unlock.date).getTime()+9*36e5;if(t.unlock?.type==="days"){let r=o.quits.find(e=>e.id===t.unlock.quitId)||o.quits[0];return r?L(r).getTime()+t.unlock.days*U:null}return null}var H=(t,o,r=Date.now())=>t.unlock?.type==="sos"||j(t,o)!=null&&r>=j(t,o);function z(t,o){if(t.unlock?.type==="sos")return"Opens from Craving SOS";if(t.unlock?.type==="date")return`Opens ${M(E(t.unlock.date))}`;let r=o.quits.find(l=>l.id===t.unlock?.quitId)||o.quits[0],e=A.find(l=>l.days===t.unlock?.days);return`Opens at ${e?e.label:`${t.unlock?.days} days`}${r?` ${r.label} free`:""}`}function lt({s:t}){let o=Date.now(),r=t.letters.filter(l=>!l.openedAt&&l.unlock?.type!=="sos"&&H(l,t,o));if(!r.length)return null;let e=r[0];return n`<section class="group">
    <button class="card letter-card tap" onClick=${()=>J(e.id)}>
      <span class="lc-env" aria-hidden="true">💌</span>
      <span class="row-main"><b>A letter from past you</b><span>Written ${M(e.at)}. It just unlocked.${r.length>1?` (${r.length} waiting)`:""}</span></span>
      <span class="btn btn-primary sm">Open</span>
    </button>
  </section>`}function ct(t){let o=t.letters.filter(r=>r.unlock?.type==="sos");return o.length?o.find(r=>!r.openedAt)||o[Math.floor(Date.now()/6e4)%o.length]:null}function dt(){h(),R(t=>n`<${Z} close=${t} />`,{tall:!0})}function Z({close:t}){let[o,r]=$(g());q(()=>N(s=>r(s)),[]);let e=Date.now(),l=[...o.letters].sort((s,a)=>a.at-s.at);return n`
    <${S} title="Letters to future you" right=${n`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body">
      <p class="muted center sheet-intro">Write to yourself on a good day. Future you will open it at a milestone, on a date, or in the middle of a craving.</p>
      <button class="btn btn-primary block" onClick=${()=>V()}>✍️ Write a letter</button>
      ${l.length>0&&n`<${k} header="Your letters">
        ${l.map(s=>{let a=H(s,o,e);return n`<${X} key=${s.id} icon=${a?s.openedAt?"📖":"💌":"🔒"} iconBg=${a?"#FF375F":"#8E8E93"}
            title=${`Written ${M(s.at)}${s.audio?" · 🎙️":""}`} sub=${a&&s.unlock?.type!=="sos"?s.openedAt?"Opened":"Ready to open":z(s,o)}
            chevron=${a} onClick=${a?()=>J(s.id):()=>w(`${z(s,o)}. No peeking 😉`)} />`})}
      <//>`}
    </div>`}function V(){R(t=>n`<${tt} close=${t} />`,{tall:!0})}function tt({close:t}){let o=g(),e=o.quits.filter(i=>L(i).getTime()<=Date.now()).sort((i,x)=>O(x)-O(i))[0]||o.quits[0],l=e?O(e)/U:0,s=A.filter(i=>i.days>l&&i.days>=7),[a,f]=$(e&&s.length?"days":"sos"),[d,y]=$(s[0]?.days||30),[c,v]=$(I(W(new Date,30))),[u,D]=$(""),[b,p]=$(null),m=o.letters.filter(i=>i.audio).length,C=(u.trim()||b)&&(a!=="date"||c>I()),Q=()=>{if(!C)return;h(20);let i=a==="days"?{type:a,days:d,quitId:e?.id}:a==="date"?{type:a,date:c}:{type:"sos"};T(x=>{x.letters=[...x.letters,{id:K(),at:Date.now(),text:u.trim().slice(0,2e3),audio:b||null,unlock:i,openedAt:null}]}),w("Sealed 💌 Future you will thank you"),t()};return n`
    <${S} title="Write to future you" left=${n`<button class="link" onClick=${t}>Cancel</button>`} right=${n`<button class="link b" disabled=${!C} onClick=${Q}>Seal</button>`} />
    <div class="sheet-body">
      <${k} header="Dear future me…" footer="Why you started, how today feels, what you want to remember when it gets hard.">
        <textarea class="note letter-text" rows="7" maxlength="2000" placeholder="If you’re reading this, you made it this far. Remember why you started…" value=${u} onInput=${i=>D(i.target.value)}></textarea>
      <//>
      <${k} header="Or record your voice" footer=${m>=F&&!b?`You’ve kept ${F} voice letters already. Delete one to record another.`:`Up to ${B} seconds. Hearing your own voice hits differently.`}>
        <${et} value=${b} onChange=${p} disabled=${m>=F&&!b} />
      <//>
      <${k} header="When should it open?">
        <div class="pad"><${P} options=${[...e&&s.length?[{value:"days",label:"Milestone"}]:[],{value:"date",label:"Date"},{value:"sos",label:"In SOS"}]} value=${a} onChange=${f} /></div>
        ${a==="days"&&n`<div class="chip-row pad-chips">${s.map(i=>n`<button key=${i.days} class="chip ${d===i.days?"on":""}" style="--c:#FF375F" onClick=${()=>{h(),y(i.days)}}>${i.label}</button>`)}</div>
          <p class="group-f in">Opens when you reach ${A.find(i=>i.days===d)?.label} ${e.label} free. A slip moves it later, never sooner.</p>`}
        ${a==="date"&&n`<label class="field"><span class="field-l">Open on</span><span class="field-c"><input type="date" min=${I(W(new Date,1))} value=${c} onInput=${i=>v(i.target.value)} /></span></label>`}
        ${a==="sos"&&n`<p class="group-f in">Shows up in Craving SOS as “Open a letter from past you”. You can open it as often as you need.</p>`}
      <//>
    </div>`}function et({value:t,onChange:o,disabled:r}){let[e,l]=$(null),[s,a]=$(0),f=Y();q(()=>()=>{clearInterval(f.current),e?.stream.getTracks().forEach(c=>c.stop())},[e]);let d=async()=>{if(!navigator.mediaDevices?.getUserMedia||typeof MediaRecorder>"u"){w("Recording isn’t supported on this phone. Write it instead.");return}try{let c=await navigator.mediaDevices.getUserMedia({audio:!0}),v=["audio/webm;codecs=opus","audio/mp4","audio/webm"].find(p=>MediaRecorder.isTypeSupported?.(p))||"",u=new MediaRecorder(c,{...v?{mimeType:v}:{},audioBitsPerSecond:24e3}),D=[];u.ondataavailable=p=>p.data.size&&D.push(p.data),u.onstop=()=>{c.getTracks().forEach(C=>C.stop());let p=new Blob(D,{type:u.mimeType||v||"audio/webm"}),m=new FileReader;m.onload=()=>{o(m.result),l(null)},m.readAsDataURL(p)},u.start(),h(15),a(0),l({mr:u,stream:c});let b=Date.now();f.current=setInterval(()=>{let p=Math.floor((Date.now()-b)/1e3);a(p),p>=B&&(clearInterval(f.current),u.state==="recording"&&u.stop())},250)}catch{w("Allow the microphone for Novum to record a voice letter.")}},y=()=>{h(10),clearInterval(f.current),e?.mr.state==="recording"&&e.mr.stop()};return t?n`<div class="rec-row"><audio controls src=${t} preload="metadata"></audio>
    <button class="icon-btn muted" aria-label="Delete recording" onClick=${()=>o(null)}>${G.trash()}</button></div>`:n`<div class="rec-row">
    <button class="rec-btn ${e?"on":""}" disabled=${r} onClick=${e?y:d} aria-label=${e?"Stop recording":"Record"}><i></i></button>
    <span class="rec-l">${e?n`Recording… <b>0:${String(s).padStart(2,"0")}</b> / 0:${B}`:"Tap to record"}</span>
  </div>`}function J(t){R(o=>n`<${ot} id=${t} close=${o} />`,{tall:!0})}function ot({id:t,close:o}){let e=g().letters.find(d=>d.id===t),[l,s]=$(!1);if(q(()=>{if(!e)return;let d=setTimeout(()=>{s(!0),h(20)},650);return e.openedAt||T(y=>{y.letters=y.letters.map(c=>c.id===t?{...c,openedAt:Date.now()}:c)}),()=>clearTimeout(d)},[]),!e)return n`<${S} title="Letter" right=${n`<button class="link b" onClick=${o}>Done</button>`} />`;let a=Math.floor((Date.now()-e.at)/U);return n`
    <${S} title="From past you" left=${n`<button class="link danger" onClick=${()=>_({title:"Delete this letter?",text:"Past you wrote this for you. It can’t be brought back.",confirm:"Delete",onConfirm:()=>{T(d=>{d.letters=d.letters.filter(y=>y.id!==t)}),o()}})}>Delete</button>`} right=${n`<button class="link b" onClick=${o}>Done</button>`} />
    <div class="sheet-body">
      <div class="letter ${l?"open":""}">
        <div class="letter-env" aria-hidden="true">💌</div>
        <div class="letter-paper">
          <div class="lp-k">Written ${M(e.at)}${a>0?` · ${a} day${a===1?"":"s"} ago`:""}</div>
          ${e.audio&&n`<audio controls autoplay src=${e.audio} preload="auto"></audio>`}
          ${e.text&&n`<p class="lp-text">${e.text}</p>`}
          <div class="lp-sign">— You</div>
        </div>
      </div>
      <button class="btn btn-tinted block mt12" onClick=${()=>{o(),setTimeout(V,350)}}>Write the next one</button>
    </div>`}export{j as a,lt as b,ct as c,dt as d,J as e};
