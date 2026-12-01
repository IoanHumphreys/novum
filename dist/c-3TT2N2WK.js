import{a as tt,b as et}from"./c-DGRX53BA.js";import{d as X,f as Z}from"./c-KU6P3FJ2.js";import"./c-RWSITPUQ.js";import{b as q,d as U,h as Q}from"./c-G3RPJA6C.js";import"./c-SIV2EWS6.js";import"./c-ETAHCEYS.js";import{a as K}from"./c-5SFIYHNO.js";import{ha as D}from"./c-HMICKZE2.js";import"./c-FZ7FCHZU.js";import{Ba as r,Ca as j,Da as T,Ha as _,Ka as z,Oa as J,P as G,Q as S,S as N,W as O,b as c,ba as $,c as w,e as H,f as a,ga as L,s as V}from"./c-ODXY7OLM.js";var lt=600,ht=30;function Ct(){r(12),_(o=>a`<${bt} close=${o} />`,{tall:!0})}function ut(o){let s=[...o.quits].sort((e,d)=>$(d)-$(e))[0],l=s?Math.floor($(s)/K):0,k=o.quits.reduce((e,d)=>e+L(d,$(d)),0),b=o.cravings.filter(e=>e.beaten).length,h=(o.reasons||[]).map(e=>typeof e=="string"?e:e.text).filter(Boolean),g=[s&&l>0&&`${l} ${l===1?"day":"days"} ${s.label} free. This craving doesn’t get to decide what happens next.`,h[0]&&`You told me why you’re doing this: “${h[0]}”`,k>=1&&`You’ve saved ${G(k,0)} so far. That’s yours to keep.`,b>0&&`You’ve beaten ${b} ${b===1?"craving":"cravings"} before. This is one more.`,h[1]&&`Remember: “${h[1]}”`].filter(Boolean),u=["Try a glass of cold water, slowly.","Notice where you feel it in your body. Just notice it, without acting on it.","Cravings come in waves. You don’t have to fight it, just let it pass by.","If you can, stand up and move: a walk to the window, a stretch, anything.","Text someone. You don’t have to mention the craving.","It’s already weaker than when you started. Keep going.","Unclench your jaw. Drop your shoulders. Breathe out slowly."].sort(()=>Math.random()-.5),n=["I’m here. Cravings peak and pass, usually within a few minutes. Let’s breathe through this one together.","Follow me: breathe in as I grow, hold, then breathe out slowly as I shrink."];for(let e=0;e<Math.max(g.length,u.length);e++)g[e]&&n.push(g[e]),u[e]&&n.push(u[e]);return n}var dt=["Breathe in","Hold","Breathe out"];function pt(o){let s=o%14;return s<4?{phase:0,scale:.8+.2*(s/4)}:s<8?{phase:1,scale:1}:{phase:2,scale:1-.2*((s-8)/6)}}var mt=o=>`${Math.floor(o/60)}:${String(o%60).padStart(2,"0")}`;function bt({close:o}){let[s]=c(N()),l=s.bot,[k,b]=c(Date.now()),[h,g]=c(lt),[u]=c(Date.now()),[n,e]=c("ride"),[d,ot]=c([]),[B]=c(()=>ut(s)),C=j(200),E=(C-k)/1e3,f=Math.max(0,Math.ceil(h-E)),{phase:m,scale:st}=pt((C-u)/1e3),Y=f<=60&&n==="ride"?"Last minute. You’ve done the hard part.":B[Math.floor(E/ht)%B.length],[v,nt]=c(()=>q()&&X());Z(v&&n==="ride",(C-u)/1e3);let at=()=>{r(8);let t=!v;t?U():Q();try{localStorage.setItem("renuvia.breathVoice",t?"1":"0")}catch{}nt(t)},P=H(m);w(()=>{n==="ride"&&P.current!==m&&(P.current=m,r(m===0?12:6))},[m]),w(()=>{D("open").catch(()=>{})},[]),w(()=>{n==="ride"&&f===0&&(r(20),e("ask"))},[f===0]);let A=()=>Math.round((Date.now()-u)/1e3),y=t=>{r(15),t&&D("beaten").catch(()=>{}),e(t?"won":"slip")},it=()=>{r(10),b(Date.now()),g(300),e("ride")},F=(t,i)=>{let x=s.cravings.filter(p=>p.beaten).length+(t?1:0),W=Math.max(1,Math.round(A()/60));O(p=>{p.cravings.push({id:S(),t:Date.now(),quitIds:p.quits.map(rt=>rt.id),triggers:d,beaten:t,secs:A()}),p.bot.chat.push(t?{id:S(),role:"bot",text:`You rode out a craving in ${W} ${W===1?"minute":"minutes"}. That’s **${x}** beaten 🛡️`,t:Date.now(),sug:["What else helps with cravings?","Why do cravings pass?"]}:{id:S(),role:"bot",text:"Thanks for being honest with me. One slip doesn’t undo the work you’ve put in. Want to talk about what happened, or plan for next time?",t:Date.now(),sug:["Help me plan for next time","What set it off?"]}),p.bot.chat=p.bot.chat.slice(-80)}),o(),i&&(location.hash="#bot")},ct=t=>{r(),ot(i=>i.includes(t)?i.filter(x=>x!==t):[...i,t])},I=118,R=2*Math.PI*I,M;if(n==="ride"||n==="ask")M=a`<div class="cm-ride">
      <div class="cm-orb" aria-hidden="true">
        <svg class="cm-ring" viewBox="0 0 260 260"><circle cx="130" cy="130" r=${I} class="cm-track" />
          <circle cx="130" cy="130" r=${I} class="cm-prog" stroke-dasharray=${R} stroke-dashoffset=${R*(1-f/h)} /></svg>
        <span class="cm-av" style=${`transform:scale(${n==="ask"?1:st})`}><${tt} look=${l.look} size=${150} alive /></span>
      </div>
      ${n==="ride"?a`
        <div class="cm-phase" role="status">${dt[m]}</div>
        <div class="cm-left">${mt(f)} left</div>
        <p class="cm-line" key=${Y}>${Y}</p>
        ${q()&&a`<button class=${`cm-voice ${v?"on":""}`} aria-pressed=${v} onClick=${at}>${T.headphones()} ${v?"Voice On":"Talk Me Through It"}</button>`}
        <div class="cm-btns">
          <button class="btn btn-primary block big" onClick=${()=>y(!0)}>${T.check()} It’s Passed</button>
          <button class="btn btn-plain block" onClick=${()=>y(!1)}>I Didn’t Make It</button>
        </div>`:a`
        <h2 class="cm-q">Ten minutes done. How’s the craving?</h2>
        <div class="cm-btns">
          <button class="btn btn-primary block big" onClick=${()=>y(!0)}>${T.check()} It’s Passed</button>
          <button class="btn btn-tinted block" onClick=${it}>Still There: Five More Minutes</button>
          <button class="btn btn-plain block" onClick=${()=>y(!1)}>I Didn’t Make It</button>
        </div>`}
    </div>`;else{let t=n==="won";M=a`<div class="cm-done">
      <div class="cm-done-e">${t?"🛡️":"🤝"}</div>
      <h2>${t?"You rode it out.":"That’s okay."}</h2>
      <p>${t?"Every craving you beat makes the next one a little weaker.":"Most people who quit for good slipped along the way. What matters is the next choice."}</p>
      ${s.quits.length>0&&!t&&a`<p class="cm-small">To restart a counter, open that quit from Home.</p>`}
      <${J} header="What set it off?" footer="Optional. Progress shows your most common triggers.">
        <div class="chip-row">${V.map(i=>a`<button key=${i} class="chip ${d.includes(i)?"on":""}" style="--c:#3B9BFF" onClick=${()=>ct(i)}>${i}</button>`)}</div>
      <//>
      <div class="cm-btns">
        <button class="btn btn-primary block big" onClick=${()=>F(t,!1)}>Done</button>
        <button class="btn btn-plain block" onClick=${()=>F(t,!0)}>Talk It Through with ${l.name}</button>
      </div>
    </div>`}return a`<div class="cm" style=${et(l.bg)}>
    <${z} title=${"Craving mode"} left=${a`<button class="link" onClick=${o}>Close</button>`} />
    <div class="sheet-body cm-body">${M}</div>
  </div>`}export{lt as CRAVING_SECS,Ct as openCravingMode};
