/*r1*/
import{m as G}from"./c-SL36EOFN.js";import{d as H}from"./c-EEVTOINR.js";import{f as Y}from"./c-T3QVEWKF.js";import{d as A}from"./c-NHFSODCF.js";import{$ as x,Ca as b,Ea as g,G as D,H as L,Ia as q,K as T,La as w,Na as K,P as B,Pa as O,Qa as P,R as k,S as N,Ua as j,V as C,Va as v,aa as W,b as $,c as I,f as n,i as m,oa as E}from"./c-ZR2N34PP.js";var M=864e5,F=t=>new Date(t).toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"});function Q(t,e=k()){if(t.unlock?.type==="date")return L(t.unlock.date).getTime()+9*36e5;if(t.unlock?.type==="days"){let i=e.quits.find(s=>s.id===t.unlock.quitId)||e.quits[0];return i?x(i).getTime()+t.unlock.days*M:null}return null}var J=(t,e,i=Date.now())=>t.unlock?.type==="sos"||Q(t,e)!=null&&i>=Q(t,e);function z(t,e){if(t.unlock?.type==="sos")return"Opens from Craving SOS";if(t.unlock?.type==="date")return`Opens ${F(L(t.unlock.date))}`;let i=e.quits.find(u=>u.id===t.unlock?.quitId)||e.quits[0],s=m.find(u=>u.days===t.unlock?.days);return`Opens at ${s?s.label:`${t.unlock?.days} days`}${i?` ${i.label} free`:""}`}function yt({s:t}){let e=Date.now(),i=t.letters.filter(u=>!u.openedAt&&u.unlock?.type!=="sos"&&J(u,t,e));if(!i.length)return null;let s=i[0];return n`<section class="group">
    <button class="card letter-card tap" onClick=${()=>V(s.id)}>
      <span class="lc-env" aria-hidden="true">${A("ui:mail")}</span>
      <span class="row-main"><b>A letter from past you</b><span>Written ${F(s.at)}. It just unlocked.${i.length>1?` (${i.length} waiting)`:""}</span></span>
      <span class="btn btn-primary sm">Open</span>
    </button>
  </section>`}function bt(t){let e=t.letters.filter(i=>i.unlock?.type==="sos");return e.length?e.find(i=>!i.openedAt)||e[Math.floor(Date.now()/6e4)%e.length]:null}function ft(){b(),q(t=>n`<${Z} close=${t} />`,{tall:!0})}function Z({close:t}){let[e,i]=$(k());I(()=>N(o=>i(o)),[]);let s=Date.now(),u=[...e.letters].sort((o,a)=>a.at-o.at);return n`
    <${w} title="Letters to future you" right=${n`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body">
      ${u.length===0?n`<${j} icon=${g.mail()} color="#FF375F" title="No letters yet" text="Write to yourself on a good day. Future you opens it at a milestone, on a date, or in the middle of a craving." actionLabel="Write your first letter" onAction=${()=>R()} />`:n`<p class="muted center sheet-intro">Write to yourself on a good day. Future you will open it at a milestone, on a date, or in the middle of a craving.</p>
      <button class="btn btn-primary block" onClick=${()=>R()}>${g.pencil()} Write a Letter</button>`}
      ${u.length>0&&n`<${O} header="Your letters">
        ${u.map(o=>{let a=J(o,e,s);return n`<${P} key=${o.id} icon=${A(a?o.openedAt?"book-open":"ui:mail":"ui:lock")} iconBg=${a?"#FF375F":"#8E8E93"}
            title=${`Written ${F(o.at)}${o.audio?" · voice":""}`} sub=${a&&o.unlock?.type!=="sos"?o.openedAt?"Opened":"Ready to open":z(o,e)}
            chevron=${a} onClick=${a?()=>V(o.id):()=>v(`${z(o,e)}. No peeking.`)} />`})}
      <//>`}
    </div>`}var _=t=>H()&&!t.bot?.blocked&&!(E(t.profile)!=null&&E(t.profile)<18)&&!!t.bot?.agreedAt,tt=[{k:"why",q:"Why did you start?",ideas:["My health","My family","The money","To feel in control"]},{k:"hard",q:"What’s been hardest?",ideas:["Evenings","Stress at work","Friends who still use","Boredom"]},{k:"remember",q:"What should future you remember?",ideas:["You can do hard things","Cravings pass","Why you started","How far you’ve come"]}],et=[{mode:"warmer",l:"Warmer"},{mode:"shorter",l:"Shorter"},{mode:"spelling",l:"Fix Spelling"}];function nt({text:t,setText:e,when:i}){let[s,u]=$({why:"",hard:"",remember:""}),[o,a]=$(""),[h,d]=$(null),y=async r=>{if(!o){b(10),a(r);try{let c=await Y("POST","/bot/letter",r==="write"?{mode:r,answers:s,when:i}:{mode:r,text:t,when:i});d(t),e(c.text),b([15,30,15]),v(r==="write"?"Renu wrote a draft. Make it yours":"Done. Undo if you liked it before")}catch(c){v(c.message||"Renu couldn’t help with that. Try again")}finally{a("")}}},p=Object.values(s).some(r=>r.trim());return n`<div class=${`card ai-card lw ${o?"busy":""}`}>
    <div class="rb-k">${g.sparkle()} Write with Renu</div>
    ${t.trim()?n`<p class="lw-sub">Want Renu to touch it up?</p>
      <div class="lw-polish">${et.map(r=>n`<button key=${r.mode} class="btn sm lw-p" disabled=${!!o} onClick=${()=>y(r.mode)}>${o===r.mode?"…":r.l}</button>`)}
        ${h!=null&&n`<button class="btn sm lw-p undo" disabled=${!!o} onClick=${()=>{b(),e(h),d(null)}}>${g.undo()} Undo</button>`}</div>`:n`
      ${tt.map(r=>n`<div class="lw-q" key=${r.k}>
        <label class="lw-l" for=${`lw-${r.k}`}>${r.q}</label>
        <input id=${`lw-${r.k}`} class="rb-in" maxlength="300" placeholder="A few words is enough" value=${s[r.k]} disabled=${!!o}
          onInput=${c=>u(f=>({...f,[r.k]:c.target.value}))} />
        <div class="rb-ideas">${r.ideas.map(c=>n`<button key=${c} type="button" disabled=${!!o} onClick=${()=>{b(4),u(f=>({...f,[r.k]:f[r.k].trim()?`${f[r.k].trim()}, ${c.toLowerCase()}`:c}))}}>${c}</button>`)}</div>
      </div>`)}
      <button class="btn block rb-go lw-go" disabled=${!p||!!o} onClick=${()=>y("write")}>${o==="write"?"Writing…":"Write My Letter"}</button>`}
  </div>`}function R(){q(t=>n`<${ot} close=${t} />`,{tall:!0})}function ot({close:t}){let e=k(),s=e.quits.filter(l=>x(l).getTime()<=Date.now()).sort((l,S)=>W(S)-W(l))[0]||e.quits[0],u=s?W(s)/M:0,o=m.filter(l=>l.days>u&&l.days>=7),[a,h]=$(s&&o.length?"days":"sos"),[d,y]=$(o[0]?.days||30),[p,r]=$(D(T(new Date,30))),[c,f]=$(""),U=c.trim()&&(a!=="date"||p>D()),X=()=>{if(!U)return;b(20);let l=a==="days"?{type:a,days:d,quitId:s?.id}:a==="date"?{type:a,date:p}:{type:"sos"};C(S=>{S.letters=[...S.letters,{id:B(),at:Date.now(),text:c.trim().slice(0,2e3),audio:null,unlock:l,openedAt:null}]}),v("Sealed. Future you will thank you"),t()};return n`
    <${w} title="Write to future you" left=${n`<button class="link" onClick=${t}>Cancel</button>`} right=${n`<button class="link b" disabled=${!U} onClick=${X}>Seal</button>`} />
    <div class="sheet-body">
      ${_(e)&&n`<${nt} text=${c} setText=${f}
        when=${a==="days"?`when they reach ${m.find(l=>l.days===d)?.label||`${d} days`} free`:a==="date"?`on ${p}`:"in the middle of a craving, from Craving SOS"} />`}
      <${O} header="Dear future me…" footer="Why you started, how today feels, what you want to remember when it gets hard.">
        <textarea class="note letter-text" rows="7" maxlength="2000" placeholder="If you’re reading this, you made it this far. Remember why you started…" value=${c} onInput=${l=>f(l.target.value)}></textarea>
      <//>
      <${O} header="When should it open?">
        <div class="pad"><${K} options=${[...s&&o.length?[{value:"days",label:"Milestone"}]:[],{value:"date",label:"Date"},{value:"sos",label:"In SOS"}]} value=${a} onChange=${h} /></div>
        ${a==="days"&&n`<div class="chip-row pad-chips">${o.map(l=>n`<button key=${l.days} class="chip ${d===l.days?"on":""}" style="--c:#FF375F" onClick=${()=>{b(),y(l.days)}}>${l.label}</button>`)}</div>
          <p class="group-f in">Opens when you reach ${m.find(l=>l.days===d)?.label} ${s.label} free. A slip moves it later, never sooner.</p>`}
        ${a==="date"&&n`<label class="field"><span class="field-l">Open on</span><span class="field-c"><input type="date" min=${D(T(new Date,1))} value=${p} onInput=${l=>r(l.target.value)} /></span></label>`}
        ${a==="sos"&&n`<p class="group-f in">Shows up in Craving SOS as “Open a letter from past you”. You can open it as often as you need.</p>`}
      <//>
    </div>`}function V(t){q(e=>n`<${st} id=${t} close=${e} />`,{tall:!0})}function st({id:t,close:e}){let s=k().letters.find(d=>d.id===t),[u,o]=$(!1);if(I(()=>{if(!s)return;let d=setTimeout(()=>{o(!0),b(20)},650);return s.openedAt||C(y=>{y.letters=y.letters.map(p=>p.id===t?{...p,openedAt:Date.now()}:p)}),()=>clearTimeout(d)},[]),!s)return n`<${w} title="Letter" right=${n`<button class="link b" onClick=${e}>Done</button>`} />`;let a=Math.floor((Date.now()-s.at)/M);return n`
    <${w} title="From past you" left=${n`<button class="link danger" onClick=${()=>G({title:"Delete this letter?",text:"Past you wrote this for you. It can’t be brought back.",confirm:"Delete",onConfirm:()=>{C(d=>{d.letters=d.letters.filter(y=>y.id!==t)}),e()}})}>Delete</button>`} right=${n`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body">
      <div class="letter ${u?"open":""}">
        <div class="letter-env" aria-hidden="true">${A("ui:mail")}</div>
        <div class="letter-paper">
          <div class="lp-k">Written ${F(s.at)}${a>0?` · ${a} day${a===1?"":"s"} ago`:""}</div>
          ${s.audio&&n`<audio controls autoplay src=${s.audio} preload="auto"></audio>`}
          ${s.text&&n`<p class="lp-text">${s.text}</p>`}
          <div class="lp-sign">— You</div>
        </div>
      </div>
      <button class="btn btn-tinted block mt12" onClick=${()=>{e(),setTimeout(R,350)}}>Write the Next One</button>
    </div>`}export{Q as a,J as b,yt as c,bt as d,ft as e,R as f,V as g};
