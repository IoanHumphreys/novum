/*r1*/
import{m as H}from"./c-G7TYAF55.js";import{c as Y,f as K}from"./c-IJ7JMKLI.js";import{d as A}from"./c-J4PUPDJO.js";import{$ as x,Aa as b,Ca as g,G as D,Ga as q,H as L,Ja as w,K as T,La as P,Na as O,Oa as j,P as B,R as k,S as N,Sa as G,Ta as S,V as C,aa as W,b as $,c as I,f as n,i as m,oa as E}from"./c-JOKUTVVZ.js";var M=864e5,F=t=>new Date(t).toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"});function Q(t,e=k()){if(t.unlock?.type==="date")return L(t.unlock.date).getTime()+9*36e5;if(t.unlock?.type==="days"){let r=e.quits.find(s=>s.id===t.unlock.quitId)||e.quits[0];return r?x(r).getTime()+t.unlock.days*M:null}return null}var J=(t,e,r=Date.now())=>t.unlock?.type==="sos"||Q(t,e)!=null&&r>=Q(t,e);function z(t,e){if(t.unlock?.type==="sos")return"Opens from Craving SOS";if(t.unlock?.type==="date")return`Opens ${F(L(t.unlock.date))}`;let r=e.quits.find(u=>u.id===t.unlock?.quitId)||e.quits[0],s=m.find(u=>u.days===t.unlock?.days);return`Opens at ${s?s.label:`${t.unlock?.days} days`}${r?` ${r.label} free`:""}`}function $t({s:t}){let e=Date.now(),r=t.letters.filter(u=>!u.openedAt&&u.unlock?.type!=="sos"&&J(u,t,e));if(!r.length)return null;let s=r[0];return n`<section class="group">
    <button class="card letter-card tap" onClick=${()=>V(s.id)}>
      <span class="lc-env" aria-hidden="true">${A("ui:mail")}</span>
      <span class="row-main"><b>A letter from past you</b><span>Written ${F(s.at)}. It just unlocked.${r.length>1?` (${r.length} waiting)`:""}</span></span>
      <span class="btn btn-primary sm">Open</span>
    </button>
  </section>`}function yt(t){let e=t.letters.filter(r=>r.unlock?.type==="sos");return e.length?e.find(r=>!r.openedAt)||e[Math.floor(Date.now()/6e4)%e.length]:null}function bt(){b(),q(t=>n`<${Z} close=${t} />`,{tall:!0})}function Z({close:t}){let[e,r]=$(k());I(()=>N(o=>r(o)),[]);let s=Date.now(),u=[...e.letters].sort((o,a)=>a.at-o.at);return n`
    <${w} title="Letters to future you" right=${n`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body">
      ${u.length===0?n`<${G} icon=${g.mail()} color="#FF375F" title="No letters yet" text="Write to yourself on a good day. Future you opens it at a milestone, on a date, or in the middle of a craving." actionLabel="Write your first letter" onAction=${()=>R()} />`:n`<p class="muted center sheet-intro">Write to yourself on a good day. Future you will open it at a milestone, on a date, or in the middle of a craving.</p>
      <button class="btn btn-primary block" onClick=${()=>R()}>${g.pencil()} Write a Letter</button>`}
      ${u.length>0&&n`<${O} header="Your letters">
        ${u.map(o=>{let a=J(o,e,s);return n`<${j} key=${o.id} icon=${A(a?o.openedAt?"book-open":"ui:mail":"ui:lock")} iconBg=${a?"#FF375F":"#8E8E93"}
            title=${`Written ${F(o.at)}${o.audio?" · voice":""}`} sub=${a&&o.unlock?.type!=="sos"?o.openedAt?"Opened":"Ready to open":z(o,e)}
            chevron=${a} onClick=${a?()=>V(o.id):()=>S(`${z(o,e)}. No peeking.`)} />`})}
      <//>`}
    </div>`}var _=t=>!!Y()?.user?.isAdmin&&!t.bot?.blocked&&!(E(t.profile)!=null&&E(t.profile)<18)&&!!t.bot?.agreedAt,tt=[{k:"why",q:"Why did you start?",ideas:["My health","My family","The money","To feel in control"]},{k:"hard",q:"What’s been hardest?",ideas:["Evenings","Stress at work","Friends who still use","Boredom"]},{k:"remember",q:"What should future you remember?",ideas:["You can do hard things","Cravings pass","Why you started","How far you’ve come"]}],et=[{mode:"warmer",l:"Warmer"},{mode:"shorter",l:"Shorter"},{mode:"spelling",l:"Fix Spelling"}];function nt({text:t,setText:e,when:r}){let[s,u]=$({why:"",hard:"",remember:""}),[o,a]=$(""),[h,d]=$(null),y=async i=>{if(!o){b(10),a(i);try{let c=await K("POST","/bot/letter",i==="write"?{mode:i,answers:s,when:r}:{mode:i,text:t,when:r});d(t),e(c.text),b([15,30,15]),S(i==="write"?"Renu wrote a draft. Make it yours":"Done. Undo if you liked it before")}catch(c){S(c.message||"Renu couldn’t help with that. Try again")}finally{a("")}}},p=Object.values(s).some(i=>i.trim());return n`<div class=${`card ai-card lw ${o?"busy":""}`}>
    <div class="rb-k">${g.sparkle()} Write with Renu</div>
    ${t.trim()?n`<p class="lw-sub">Want Renu to touch it up?</p>
      <div class="lw-polish">${et.map(i=>n`<button key=${i.mode} class="btn sm lw-p" disabled=${!!o} onClick=${()=>y(i.mode)}>${o===i.mode?"…":i.l}</button>`)}
        ${h!=null&&n`<button class="btn sm lw-p undo" disabled=${!!o} onClick=${()=>{b(),e(h),d(null)}}>${g.undo()} Undo</button>`}</div>`:n`
      ${tt.map(i=>n`<div class="lw-q" key=${i.k}>
        <label class="lw-l" for=${`lw-${i.k}`}>${i.q}</label>
        <input id=${`lw-${i.k}`} class="rb-in" maxlength="300" placeholder="A few words is enough" value=${s[i.k]} disabled=${!!o}
          onInput=${c=>u(f=>({...f,[i.k]:c.target.value}))} />
        <div class="rb-ideas">${i.ideas.map(c=>n`<button key=${c} type="button" disabled=${!!o} onClick=${()=>{b(4),u(f=>({...f,[i.k]:f[i.k].trim()?`${f[i.k].trim()}, ${c.toLowerCase()}`:c}))}}>${c}</button>`)}</div>
      </div>`)}
      <button class="btn block rb-go lw-go" disabled=${!p||!!o} onClick=${()=>y("write")}>${o==="write"?"Writing…":"Write My Letter"}</button>`}
  </div>`}function R(){q(t=>n`<${ot} close=${t} />`,{tall:!0})}function ot({close:t}){let e=k(),s=e.quits.filter(l=>x(l).getTime()<=Date.now()).sort((l,v)=>W(v)-W(l))[0]||e.quits[0],u=s?W(s)/M:0,o=m.filter(l=>l.days>u&&l.days>=7),[a,h]=$(s&&o.length?"days":"sos"),[d,y]=$(o[0]?.days||30),[p,i]=$(D(T(new Date,30))),[c,f]=$(""),U=c.trim()&&(a!=="date"||p>D()),X=()=>{if(!U)return;b(20);let l=a==="days"?{type:a,days:d,quitId:s?.id}:a==="date"?{type:a,date:p}:{type:"sos"};C(v=>{v.letters=[...v.letters,{id:B(),at:Date.now(),text:c.trim().slice(0,2e3),audio:null,unlock:l,openedAt:null}]}),S("Sealed. Future you will thank you"),t()};return n`
    <${w} title="Write to future you" left=${n`<button class="link" onClick=${t}>Cancel</button>`} right=${n`<button class="link b" disabled=${!U} onClick=${X}>Seal</button>`} />
    <div class="sheet-body">
      ${_(e)&&n`<${nt} text=${c} setText=${f}
        when=${a==="days"?`when they reach ${m.find(l=>l.days===d)?.label||`${d} days`} free`:a==="date"?`on ${p}`:"in the middle of a craving, from Craving SOS"} />`}
      <${O} header="Dear future me…" footer="Why you started, how today feels, what you want to remember when it gets hard.">
        <textarea class="note letter-text" rows="7" maxlength="2000" placeholder="If you’re reading this, you made it this far. Remember why you started…" value=${c} onInput=${l=>f(l.target.value)}></textarea>
      <//>
      <${O} header="When should it open?">
        <div class="pad"><${P} options=${[...s&&o.length?[{value:"days",label:"Milestone"}]:[],{value:"date",label:"Date"},{value:"sos",label:"In SOS"}]} value=${a} onChange=${h} /></div>
        ${a==="days"&&n`<div class="chip-row pad-chips">${o.map(l=>n`<button key=${l.days} class="chip ${d===l.days?"on":""}" style="--c:#FF375F" onClick=${()=>{b(),y(l.days)}}>${l.label}</button>`)}</div>
          <p class="group-f in">Opens when you reach ${m.find(l=>l.days===d)?.label} ${s.label} free. A slip moves it later, never sooner.</p>`}
        ${a==="date"&&n`<label class="field"><span class="field-l">Open on</span><span class="field-c"><input type="date" min=${D(T(new Date,1))} value=${p} onInput=${l=>i(l.target.value)} /></span></label>`}
        ${a==="sos"&&n`<p class="group-f in">Shows up in Craving SOS as “Open a letter from past you”. You can open it as often as you need.</p>`}
      <//>
    </div>`}function V(t){q(e=>n`<${st} id=${t} close=${e} />`,{tall:!0})}function st({id:t,close:e}){let s=k().letters.find(d=>d.id===t),[u,o]=$(!1);if(I(()=>{if(!s)return;let d=setTimeout(()=>{o(!0),b(20)},650);return s.openedAt||C(y=>{y.letters=y.letters.map(p=>p.id===t?{...p,openedAt:Date.now()}:p)}),()=>clearTimeout(d)},[]),!s)return n`<${w} title="Letter" right=${n`<button class="link b" onClick=${e}>Done</button>`} />`;let a=Math.floor((Date.now()-s.at)/M);return n`
    <${w} title="From past you" left=${n`<button class="link danger" onClick=${()=>H({title:"Delete this letter?",text:"Past you wrote this for you. It can’t be brought back.",confirm:"Delete",onConfirm:()=>{C(d=>{d.letters=d.letters.filter(y=>y.id!==t)}),e()}})}>Delete</button>`} right=${n`<button class="link b" onClick=${e}>Done</button>`} />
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
    </div>`}export{Q as a,J as b,$t as c,yt as d,bt as e,R as f,V as g};
