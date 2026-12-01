/* novum-v103 */
import{a as K,b as U}from"./c-BBCUPOBR.js";import"./c-PVE5VIXY.js";import"./c-B3KGIIPY.js";import"./c-YDH3VYNO.js";import"./c-OVBYD7IR.js";import{a as J}from"./c-DVYATTLG.js";import"./c-UVROAWS6.js";import{ha as I}from"./c-2W4QR3YS.js";import{Ba as d,Ca as j,Da as T,Ha as O,Ka as _,Oa as z,P as H,Q as w,S as G,W as N,b as r,ba as v,c as k,e as W,f as i,ga as L,s as F}from"./c-4BVFBXAY.js";var et=600,ot=30;function bt(){d(12),O(o=>i`<${rt} close=${o} />`,{tall:!0})}function st(o){let s=[...o.quits].sort((t,h)=>v(h)-v(t))[0],c=s?Math.floor(v(s)/J):0,$=o.quits.reduce((t,h)=>t+L(h,v(h)),0),b=o.cravings.filter(t=>t.beaten).length,l=(o.reasons||[]).map(t=>typeof t=="string"?t:t.text).filter(Boolean),f=[s&&c>0&&`${c} ${c===1?"day":"days"} ${s.label} free. This craving doesn’t get to decide what happens next.`,l[0]&&`You told me why you’re doing this: “${l[0]}”`,$>=1&&`You’ve saved ${H($,0)} so far. That’s yours to keep.`,b>0&&`You’ve beaten ${b} ${b===1?"craving":"cravings"} before. This is one more.`,l[1]&&`Remember: “${l[1]}”`].filter(Boolean),p=["Try a glass of cold water, slowly.","Notice where you feel it in your body. Just notice it, without acting on it.","Cravings come in waves. You don’t have to fight it, just let it pass by.","If you can, stand up and move: a walk to the window, a stretch, anything.","Text someone. You don’t have to mention the craving.","It’s already weaker than when you started. Keep going.","Unclench your jaw. Drop your shoulders. Breathe out slowly."].sort(()=>Math.random()-.5),n=["I’m here. Cravings peak and pass, usually within a few minutes. Let’s breathe through this one together.","Follow me: breathe in as I grow, hold, then breathe out slowly as I shrink."];for(let t=0;t<Math.max(f.length,p.length);t++)f[t]&&n.push(f[t]),p[t]&&n.push(p[t]);return n}var nt=["Breathe in","Hold","Breathe out"];function at(o){let s=o%14;return s<4?{phase:0,scale:.8+.2*(s/4)}:s<8?{phase:1,scale:1}:{phase:2,scale:1-.2*((s-8)/6)}}var it=o=>`${Math.floor(o/60)}:${String(o%60).padStart(2,"0")}`;function rt({close:o}){let[s]=r(G()),c=s.bot,[$,b]=r(Date.now()),[l,f]=r(et),[p]=r(Date.now()),[n,t]=r("ride"),[h,V]=r([]),[M]=r(()=>st(s)),q=j(200),E=(q-$)/1e3,g=Math.max(0,Math.ceil(l-E)),{phase:m,scale:Q}=at((q-p)/1e3),B=g<=60&&n==="ride"?"Last minute. You’ve done the hard part.":M[Math.floor(E/ot)%M.length],D=W(m);k(()=>{n==="ride"&&D.current!==m&&(D.current=m,d(m===0?12:6))},[m]),k(()=>{I("open").catch(()=>{})},[]),k(()=>{n==="ride"&&g===0&&(d(20),t("ask"))},[g===0]);let Y=()=>Math.round((Date.now()-p)/1e3),y=e=>{d(15),e&&I("beaten").catch(()=>{}),t(e?"won":"slip")},X=()=>{d(10),b(Date.now()),f(300),t("ride")},A=(e,a)=>{let x=s.cravings.filter(u=>u.beaten).length+(e?1:0),R=Math.max(1,Math.round(Y()/60));N(u=>{u.cravings.push({id:w(),t:Date.now(),quitIds:u.quits.map(tt=>tt.id),triggers:h,beaten:e,secs:Y()}),u.bot.chat.push(e?{id:w(),role:"bot",text:`You rode out a craving in ${R} ${R===1?"minute":"minutes"}. That’s **${x}** beaten 🛡️`,t:Date.now(),sug:["What else helps with cravings?","Why do cravings pass?"]}:{id:w(),role:"bot",text:"Thanks for being honest with me. One slip doesn’t undo the work you’ve put in. Want to talk about what happened, or plan for next time?",t:Date.now(),sug:["Help me plan for next time","What set it off?"]}),u.bot.chat=u.bot.chat.slice(-80)}),o(),a&&(location.hash="#bot")},Z=e=>{d(),V(a=>a.includes(e)?a.filter(x=>x!==e):[...a,e])},S=118,P=2*Math.PI*S,C;if(n==="ride"||n==="ask")C=i`<div class="cm-ride">
      <div class="cm-orb" aria-hidden="true">
        <svg class="cm-ring" viewBox="0 0 260 260"><circle cx="130" cy="130" r=${S} class="cm-track" />
          <circle cx="130" cy="130" r=${S} class="cm-prog" stroke-dasharray=${P} stroke-dashoffset=${P*(1-g/l)} /></svg>
        <span class="cm-av" style=${`transform:scale(${n==="ask"?1:Q})`}><${K} look=${c.look} size=${150} alive /></span>
      </div>
      ${n==="ride"?i`
        <div class="cm-phase" role="status">${nt[m]}</div>
        <div class="cm-left">${it(g)} left</div>
        <p class="cm-line" key=${B}>${B}</p>
        <div class="cm-btns">
          <button class="btn btn-primary block big" onClick=${()=>y(!0)}>${T.check()} It’s passed</button>
          <button class="btn btn-plain block" onClick=${()=>y(!1)}>I didn’t make it</button>
        </div>`:i`
        <h2 class="cm-q">Ten minutes done. How’s the craving?</h2>
        <div class="cm-btns">
          <button class="btn btn-primary block big" onClick=${()=>y(!0)}>${T.check()} It’s passed</button>
          <button class="btn btn-tinted block" onClick=${X}>Still there: five more minutes</button>
          <button class="btn btn-plain block" onClick=${()=>y(!1)}>I didn’t make it</button>
        </div>`}
    </div>`;else{let e=n==="won";C=i`<div class="cm-done">
      <div class="cm-done-e">${e?"🛡️":"🤝"}</div>
      <h2>${e?"You rode it out.":"That’s okay."}</h2>
      <p>${e?"Every craving you beat makes the next one a little weaker.":"Most people who quit for good slipped along the way. What matters is the next choice."}</p>
      ${s.quits.length>0&&!e&&i`<p class="cm-small">To restart a counter, open that quit from Home.</p>`}
      <${z} header="What set it off?" footer="Optional. Progress shows your most common triggers.">
        <div class="chip-row">${F.map(a=>i`<button key=${a} class="chip ${h.includes(a)?"on":""}" style="--c:#3B9BFF" onClick=${()=>Z(a)}>${a}</button>`)}</div>
      <//>
      <div class="cm-btns">
        <button class="btn btn-primary block big" onClick=${()=>A(e,!1)}>Done</button>
        <button class="btn btn-plain block" onClick=${()=>A(e,!0)}>Talk it through with ${c.name}</button>
      </div>
    </div>`}return i`<div class="cm" style=${U(c.bg)}>
    <${_} title=${"Craving mode"} left=${i`<button class="link" onClick=${o}>Close</button>`} />
    <div class="sheet-body cm-body">${C}</div>
  </div>`}export{et as CRAVING_SECS,bt as openCravingMode};
