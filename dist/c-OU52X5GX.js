/*r1*/
import{m as Ss,u as Cs}from"./c-NICWTPVS.js";import{d as ys,g as ws}from"./c-E5RGEMTZ.js";import{a as ms,b as vs,d as gs,g as fs,t as ks}from"./c-YONXVR6D.js";import{ba as ds,ha as us,ia as J}from"./c-T3QVEWKF.js";import{e as Is}from"./c-EVRY2JGA.js";import{d as v,e as bs}from"./c-HD6RGJRL.js";import{Ha as m,Ia as ps,Ja as C,Na as V,O as rs,P as j,Qa as N,R as U,Ta as hs,Ua as I,V as L,_a as X,aa as q,ab as $s,b as a,c as P,e as Q,f as s,fa as ls,ha as cs,s as os,t as as,u as is,y as _}from"./c-3EOO2NLC.js";var Ms=$s(()=>import("./c-TYWBYBXV.js"),"FlowGame",()=>s`<div class="lazy-wait" role="status">Loading the puzzle…</div>`),Rs=300,Ds=["Breathe in","Hold","Breathe out"];function Xs({compact:o}){return s`<button class="sos tap ${o?"compact":""}" onClick=${Fs}>
    <span class="sos-ic">${v("wind")}</span>
    <span class="row-main"><span class="sos-t">Craving? Tap here</span>
      ${!o&&s`<span class="sos-s">Breathe through it for 5 minutes. It will pass.</span>`}</span>
    <span class="row-chev">${C.chevron()}</span>
  </button>`}function Fs(){V(o=>s`<${Ps} close=${o} />`,{tall:!0})}function Ps({close:o}){let t=U(),[i]=a(Date.now()),l=ps(250),[c,h]=a("ride"),[n,p]=a("breathe"),[d,T]=a(!0),[y,$]=a(t.quits.map(e=>e.id)),[b,G]=a([]),[g,B]=a([]),[M,xs]=a(0),R=(l-i)/1e3,D=Math.max(0,Rs-Math.floor(R)),Z=R%14,w=Z<4?0:Z<8?1:2,ss=Q(w);P(()=>{c==="ride"&&ss.current!==w&&(ss.current=w,m(w===0?12:6))},[w]);let[es]=a(()=>{let e=t.quits,u=e.reduce((r,S)=>r+ls(S,q(S)),0),x=[...as].sort(()=>Math.random()-.5).slice(0,4),E=t.reasons.map(r=>({k:"Your reason",e:"💙",t:r.text})),A=[{k:"Money saved",e:"💷",t:`${rs(u)} so far. This craving wants to take that back.`}];e.forEach(r=>{let S=q(r)/ms,K=fs(S);A.push({k:`${r.label} free`,e:r.emoji,t:`${Math.floor(S)} days in.${K.next?` ${K.next.label} in ${gs(K.next.days-S)}. Don’t reset the clock for five minutes of nothing.`:""}`})}),x.forEach(r=>A.push({k:"Try this now",e:r.e,t:r.t}));let W=[];for(let r=0;r<Math.max(E.length,A.length);r++)E[r]&&W.push(E[r]),A[r]&&W.push(A[r]);return W}),F=es[Math.floor(R/9)%es.length],[f,Es]=a(null);P(()=>{J("open").then(Es).catch(()=>{})},[]);let[O,As]=a(""),[Y]=a(()=>ys(t)),k=zs(),ts=e=>{m(15),T(e),xs(Math.round(R)),h("log"),e&&J("beaten").catch(()=>{})},H=(e,u,x)=>{m(),u(e.includes(x)?e.filter(E=>E!==x):[...e,x])},ns=()=>{let e=t.cravings.filter(u=>u.beaten).length+(d?1:0);L(u=>u.cravings.push({id:j(),t:Date.now(),quitIds:y,triggers:b,beaten:d,secs:M})),g.forEach(u=>cs(u)),o(),X(d?`Craving beaten. That’s ${e}.`:g.length?"Counter restarted. Go again.":"Logged. Keep going.")};if(c==="log")return s`
      <${N} title=${d?"Craving beaten":"That’s okay"} right=${s`<button class="link b" onClick=${ns}>Save</button>`} />
      <div class="sheet-body">
        <div class="sos-done">
          <div class="sos-done-e">${v(d?"ui:shield":"users")}</div>
          <h2>${d?"You rode it out.":"One slip doesn’t undo the work."}</h2>
          <p class="muted">${d?`${M<60?"Under a minute":`${Math.round(M/60)} minute${Math.round(M/60)===1?"":"s"}`} and it passed. Every craving you beat makes the next one weaker.`:"Most people who quit for good slipped along the way. What matters is the next choice. Logging it honestly helps you spot the pattern."}</p>
        </div>
        <${I} header="Which craving?">
          <div class="chip-row">${t.quits.map(e=>s`<button class="chip big ${y.includes(e.id)?"on":""}" style="--c:${e.color}" onClick=${()=>H(y,$,e.id)}>${e.label}</button>`)}</div>
        <//>
        <${I} header="What set it off?" footer="Pick any that fit. Progress shows your most common triggers.">
          <div class="chip-row">${os.map(e=>s`<button class="chip big ${b.includes(e)?"on":""}" style="--c:#3B9BFF" onClick=${()=>H(b,G,e)}>${e}</button>`)}</div>
        <//>
        ${!d&&s`<${I} header="Counter" footer="Only restart if you actually used. Thinking about it, or a close call, doesn’t count.">
          ${t.quits.filter(e=>y.includes(e.id)).map(e=>s`<div class="row" key=${e.id}>
            <span class="row-ic tint-ic" style="--c:${e.color}"><${ks} q=${e} /></span>
            <span class="row-main"><span class="row-title">Restart ${e.label.toLowerCase()} counter</span><span class="row-sub">Best run is kept on record</span></span>
            <${hs} on=${g.includes(e.id)} label=${`Restart ${e.label}`} onChange=${()=>H(g,B,e.id)} />
          </div>`)}
        <//>`}
        <button class="btn btn-primary block big" onClick=${ns}>Save</button>
      </div>`;let Ts=Math.floor(D/60),Bs=vs(D%60);return s`
    <${N} title="Craving SOS" left=${s`<button class="link" onClick=${o}>Close</button>`} />
    <div class="sheet-body sos-body">
      ${n==="game"?s`<${Ms} onExit=${()=>{m(),p("breathe")}} />`:s`
      <div class="breath-stage">
        <div class="breath-ring"></div>
        <div class="breath"></div>
        <div class="breath-label">${Ds[w]}</div>
      </div>
      <div class="sos-timer">${D>0?s`<b>${Ts}:${Bs}</b><span>Cravings peak and fade within 5–10 minutes. Ride the wave.</span>`:s`<b>Done</b><span>Five minutes. How’s the craving now?</span>`}</div>
      <div class="card sos-card" key=${F.t}>
        <span class="sos-card-e">${bs(F.e)}</span>
        <div><div class="sos-card-k">${F.k}</div><div class="sos-card-t">${F.t}</div></div>
      </div>
      <div class="sos-tools">
        <${z} ic=${v("gamepad-2")} c="#845EF7" label="Puzzle" onClick=${()=>p("game")} />
        ${Y&&s`<${z} ic=${v("ui:mail")} c="#FF375F" label="Letter" dot=${!Y.openedAt} onClick=${()=>ws(Y.id)} />`}
        <${z} ic=${v("ui:compass")} c="#5E5CE6" label="My plan" on=${O==="plan"} onClick=${()=>As(O==="plan"?"":"plan")} />
        ${k.can&&s`<${z} ic=${v("users")} c="#30D158" label=${k.asked?"Asked":k.busy?"Asking…":"Buddies"} on=${!!k.asked} onClick=${k.go} />`}
      </div>
      ${O==="plan"&&s`<${Is} s=${t} picked=${b} onPick=${e=>G(b.includes(e)?b.filter(u=>u!==e):[...b,e])} />`}
      ${!!k.asked&&s`<${Gs} ask=${k} />`}
      <details class="sos-more">
        <summary>Need more help?${C.chevron()}</summary>
        <div class="sos-more-b">
          ${f&&s`<p class="sos-pulse">${f.now>0?s`<b>${f.now===1?"Someone else is":`${f.now} others are`}</b> riding one out right now. `:""}${f.beaten>0?s`<b>${f.beaten}</b> craving${f.beaten===1?"":"s"} beaten on Renuvia in the last day. You’re next.`:"You’re not alone in this. Every craving passes."}</p>`}
          ${t.reasons.length===0&&s`<button class="link sm center-link" onClick=${Ls}>Add your reasons for quitting, so they show up here</button>`}
          <a class="sos-line" href="tel:03001236600"><b>FRANK</b><span>Drugs advice, 24/7 · 0300 123 6600</span></a>
          <a class="sos-line" href="tel:116123"><b>Samaritans</b><span>If you’re struggling, any time · 116 123</span></a>
        </div>
      </details>`}
      <div class="sos-actions">
        <button class="btn btn-primary block big ${D===0?"glow":""}" onClick=${()=>ts(!0)}>I Beat It</button>
        <button class="btn btn-plain block" onClick=${()=>ts(!1)}>I Gave In</button>
      </div>
    </div>`}function Ls(){V(o=>s`<${Ns} close=${o} />`,{tall:!0})}function Ns({close:o}){let t=U(),[i,l]=a(""),c=n=>{n=n.trim(),n&&(m(10),L(p=>p.reasons.push({id:j(),text:n})),l(""))},h=new Set(t.reasons.map(n=>n.text));return s`
    <${N} title="My reasons" right=${s`<button class="link b" onClick=${o}>Done</button>`} />
    <div class="sheet-body">
      <p class="muted center sheet-intro">Why did you quit? Write it in your own words. These show up in Craving SOS and on Home, when you need them most.</p>
      <div class="card entry-add">
        <input placeholder="I quit because…" value=${i} maxlength="140" onInput=${n=>l(n.target.value)} onKeyDown=${n=>n.key==="Enter"&&c(i)} />
        <button class="btn btn-primary sm" disabled=${!i.trim()} onClick=${()=>c(i)}>Add</button>
      </div>
      ${t.reasons.length>0&&s`<${I} header="Your reasons">
        ${t.reasons.map(n=>s`<div class="row" key=${n.id}>
          <span class="row-ic" style="background:#3B9BFF">${v("heart")}</span>
          <span class="row-main"><span class="row-title">${n.text}</span></span>
          <button class="icon-btn muted" aria-label="Delete reason" onClick=${()=>L(p=>{p.reasons=p.reasons.filter(d=>d.id!==n.id)})}>${C.trash()}</button>
        </div>`)}
      <//>`}
      <${I} header="Ideas" footer="Tap to add. Edit later by deleting and rewriting in your own words.">
        ${is.filter(n=>!h.has(n)).map(n=>s`<button class="row tap" key=${n} onClick=${()=>c(n)}>
          <span class="row-main"><span class="row-title">${n}</span></span>
          <span class="add-pill">${C.plus()}</span>
        </button>`)}
      <//>
    </div>`}function z({ic:o,c:t,label:i,on:l,dot:c,onClick:h}){return s`<button class="sos-tool ${l?"on":""}" style=${`--c:${t}`} aria-pressed=${l?"true":void 0} onClick=${()=>{m(),h()}}>
    <span class="sos-tool-ic" aria-hidden="true">${o}${c&&s`<i></i>`}</span><span class="sos-tool-l">${i}</span>
  </button>`}function zs(){let o=Cs(),[t,i]=a(0),[l,c]=a(0),[h,n]=a([]),[p,d]=a(!1),T=Q(0);P(()=>{if(!t)return;let $=async()=>{try{let g=(await ds()).items.filter(B=>B.kind==="cheer"&&B.at>=t-2e3).reverse();g.length>T.current&&m([12,40,12]),T.current=g.length,n(g)}catch{}};$();let b=setInterval($,6e3);return()=>clearInterval(b)},[t]);let y=async()=>{if(!(p||t)){d(!0),m(12);try{let $=await us();c($.sent),i($.at||Date.now())}catch($){X($.message)}d(!1)}};return{can:o.loaded&&o.buddies.length>0,asked:t,sent:l,cheers:h,busy:p,go:y}}function Gs({ask:o}){let{sent:t,cheers:i}=o;return s`<div class="card sos-cheers">
    <div class="sos-cheers-h">
      <span class="sos-cheers-ic" aria-hidden="true">${C.check()}</span>
      <span class="sos-cheers-t"><b>Sent to ${t} bud${t===1?"dy":"dies"}</b>
        <small>${i.length?`${i.length} ${i.length===1?"is":"are"} with you right now`:"Their cheers will pop up here"}</small></span>
      ${!i.length&&s`<span class="sos-wait" aria-hidden="true"><i></i><i></i><i></i></span>`}
    </div>
    ${i.length>0&&s`<div class="sos-cheer-list">${[...i].reverse().map(l=>{let c=_.find(h=>h.kind===l.data?.kind)||_[0];return s`<div class="sos-cheer" key=${l.id}>
        <${Ss} a=${l.who.avatar} name=${l.who.firstName} size=${32} />
        <span class="sos-cheer-t"><b>${l.who.firstName}</b><small>${c.l}</small></span>
        <span class="sos-cheer-e" style=${`color:${c.c}`} aria-hidden="true">${v(c.ic)}</span>
      </div>`})}</div>`}
  </div>`}export{Rs as a,Ds as b,Xs as c,Fs as d,Ps as e,Ls as f,Ns as g};
