/*r1*/
import"./c-WZREESYF.js";import"./c-YHWO256Y.js";import"./c-BYH3ZVTN.js";import"./c-7X5U3L5F.js";import"./c-G54A5S4X.js";import"./c-IECVPX5X.js";import{a as K}from"./c-KWZD4ONF.js";import{c as U,d as V,e as Q}from"./c-FANAICLH.js";import{ia as M}from"./c-EIEP73QQ.js";import"./c-K5UP67BU.js";import{d as J}from"./c-KDZGUY6L.js";import{Aa as u,Ba as O,Ca as T,Ga as j,Ja as _,Na as z,O as H,P as w,R as G,V as N,aa as v,b as r,c as k,e as R,f as a,fa as L,s as W}from"./c-JFW7XU6C.js";import"./c-SANQD2RH.js";var st=600,nt=30;function vt(){u(12),j(o=>a`<${lt} close=${o} />`,{tall:!0})}function at(o){let s=[...o.quits].sort((t,l)=>v(l)-v(t))[0],d=s?Math.floor(v(s)/K):0,$=o.quits.reduce((t,l)=>t+L(l,v(l)),0),b=o.cravings.filter(t=>t.beaten).length,c=(o.reasons||[]).map(t=>typeof t=="string"?t:t.text).filter(Boolean),f=[s&&d>0&&`${d} ${d===1?"day":"days"} ${s.label} free. This craving doesn’t get to decide what happens next.`,c[0]&&`You told me why you’re doing this: “${c[0]}”`,$>=1&&`You’ve saved ${H($,0)} so far. That’s yours to keep.`,b>0&&`You’ve beaten ${b} ${b===1?"craving":"cravings"} before. This is one more.`,c[1]&&`Remember: “${c[1]}”`].filter(Boolean),p=["Try a glass of cold water, slowly.","Notice where you feel it in your body. Just notice it, without acting on it.","Cravings come in waves. You don’t have to fight it, just let it pass by.","If you can, stand up and move: a walk to the window, a stretch, anything.","Text someone. You don’t have to mention the craving.","It’s already weaker than when you started. Keep going.","Unclench your jaw. Drop your shoulders. Breathe out slowly."].sort(()=>Math.random()-.5),n=["I’m here. Cravings peak and pass, usually within a few minutes. Let’s breathe through this one together.","Follow me: breathe in as I grow, hold, then breathe out slowly as I shrink."];for(let t=0;t<Math.max(f.length,p.length);t++)f[t]&&n.push(f[t]),p[t]&&n.push(p[t]);return n}var it=["Breathe in","Hold","Breathe out"];function rt(o){let s=o%14;return s<4?{phase:0,scale:.8+.2*(s/4)}:s<8?{phase:1,scale:1}:{phase:2,scale:1-.2*((s-8)/6)}}var ct=o=>`${Math.floor(o/60)}:${String(o%60).padStart(2,"0")}`;function lt({close:o}){let[s]=r(G()),d=s.bot,[$,b]=r(Date.now()),[c,f]=r(st),[p]=r(Date.now()),[n,t]=r("ride"),[l,X]=r([]),[x]=r(()=>at(s)),D=O(200),q=(D-$)/1e3,g=Math.max(0,Math.ceil(c-q)),{phase:m,scale:Z}=rt((D-p)/1e3),E=g<=60&&n==="ride"?"Last minute. You’ve done the hard part.":x[Math.floor(q/nt)%x.length],B=R(m);k(()=>{n==="ride"&&B.current!==m&&(B.current=m,u(m===0?12:6))},[m]),k(()=>{M("open").catch(()=>{})},[]),k(()=>{n==="ride"&&g===0&&(u(20),t("ask"))},[g===0]);let Y=()=>Math.round((Date.now()-p)/1e3),y=e=>{u(15),e&&M("beaten").catch(()=>{}),t(e?"won":"slip")},tt=()=>{u(10),b(Date.now()),f(300),t("ride")},P=(e,i)=>{let I=s.cravings.filter(h=>h.beaten).length+(e?1:0),F=Math.max(1,Math.round(Y()/60));N(h=>{h.cravings.push({id:w(),t:Date.now(),quitIds:h.quits.map(ot=>ot.id),triggers:l,beaten:e,secs:Y()}),h.bot.chat.push(e?{id:w(),role:"bot",text:`You rode out a craving in ${F} ${F===1?"minute":"minutes"}. That’s **${I}** beaten.`,t:Date.now(),sug:["What else helps with cravings?","Why do cravings pass?"]}:{id:w(),role:"bot",text:"Thanks for being honest with me. One slip doesn’t undo the work you’ve put in. Want to talk about what happened, or plan for next time?",t:Date.now(),sug:["Help me plan for next time","What set it off?"]}),h.bot.chat=h.bot.chat.slice(-80)}),o(),i&&(location.hash="#bot")},et=e=>{u(),X(i=>i.includes(e)?i.filter(I=>I!==e):[...i,e])},S=118,A=2*Math.PI*S,C;if(n==="ride"||n==="ask")C=a`<div class="cm-ride">
      <div class="cm-orb" aria-hidden="true">
        <svg class="cm-ring" viewBox="0 0 260 260"><circle cx="130" cy="130" r=${S} class="cm-track" />
          <circle cx="130" cy="130" r=${S} class="cm-prog" stroke-dasharray=${A} stroke-dashoffset=${A*(1-g/c)} /></svg>
        <span class="cm-av" style=${`transform:scale(${n==="ask"?1:Z})`}><${U} look=${d.look} size=${150} alive /></span>
      </div>
      ${n==="ride"?a`
        <div class="cm-phase" role="status">${it[m]}</div>
        <div class="cm-left">${ct(g)} left</div>
        <p class="cm-line" key=${E}>${E}</p>
        <div class="cm-btns">
          <button class="btn btn-primary block big" onClick=${()=>y(!0)}>${T.check()} It’s Passed</button>
          <button class="btn btn-plain block" onClick=${()=>y(!1)}>I Didn’t Make It</button>
        </div>`:a`
        <h2 class="cm-q">Ten minutes done. How’s the craving?</h2>
        <div class="cm-btns">
          <button class="btn btn-primary block big" onClick=${()=>y(!0)}>${T.check()} It’s Passed</button>
          <button class="btn btn-tinted block" onClick=${tt}>Still There: Five More Minutes</button>
          <button class="btn btn-plain block" onClick=${()=>y(!1)}>I Didn’t Make It</button>
        </div>`}
    </div>`;else{let e=n==="won";C=a`<div class="cm-done">
      <div class="cm-done-e">${J(e?"ui:shield":"users")}</div>
      <h2>${e?"You rode it out.":"That’s okay."}</h2>
      <p>${e?"Every craving you beat makes the next one a little weaker.":"Most people who quit for good slipped along the way. What matters is the next choice."}</p>
      ${s.quits.length>0&&!e&&a`<p class="cm-small">To restart a counter, open that quit from Home.</p>`}
      <${z} header="What set it off?" footer="Optional. Progress shows your most common triggers.">
        <div class="chip-row">${W.map(i=>a`<button key=${i} class="chip ${l.includes(i)?"on":""}" style="--c:#3B9BFF" onClick=${()=>et(i)}>${i}</button>`)}</div>
      <//>
      <div class="cm-btns">
        <button class="btn btn-primary block big" onClick=${()=>P(e,!1)}>Done</button>
        ${V()&&a`<button class="btn btn-plain block" onClick=${()=>P(e,!0)}>Talk It Through with ${d.name}</button>`}
      </div>
    </div>`}return a`<div class="cm" style=${Q("night")}>
    <${_} title=${"Craving mode"} left=${a`<button class="link" onClick=${o}>Close</button>`} />
    <div class="sheet-body cm-body">${C}</div>
  </div>`}export{st as CRAVING_SECS,vt as openCravingMode};
