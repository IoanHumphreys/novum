/*r1*/
import{Ba as p,Wa as v,b as u,c as f,f as l}from"./c-SD3PW4FJ.js";var m=v(()=>import("./c-3HF2BQMO.js"),"Wrapped",()=>l`<div class="wr"><div class="wr-load">✨</div></div>`);function w(t=new Date){return t.getMonth()===11?{year:t.getFullYear(),season:!0}:t.getMonth()===0?{year:t.getFullYear()-1,season:!0}:{year:t.getFullYear(),season:!1}}var c=null,d=new Set;function h(){c={at:Date.now()},d.forEach(t=>t(c))}var $=()=>{c=null,d.forEach(t=>t(c))};function W(){let[t,a]=u(c);return f(()=>(d.add(a),()=>d.delete(a)),[]),t?l`<${m} key=${t.at} />`:null}function g(t,a,r=Date.now()){let i=new Date(a,0,1).getTime(),o=e=>e>=i&&e<=r,s=t?.quits||[],n=s.length?Math.max(0,...s.map(e=>Math.floor((r-Math.max(i,b(e.start)))/864e5))):null;return[n!=null?{n,l:n===1?"day free":"days free"}:{n:Object.keys(t?.checkins||{}).filter(e=>e.startsWith(String(a))).length,l:"check-ins"},{n:(t?.cravings||[]).filter(e=>e.beaten&&o(e.t)).length,l:"cravings beaten"},{n:(t?.fitness?.workouts||[]).filter(e=>o(e.start)).length,l:"workouts"}]}var b=t=>{let[a,r="00:00"]=String(t||"").split("T"),[i,o,s]=a.split("-").map(Number),[n,e]=r.split(":").map(Number);return new Date(i,(o||1)-1,s||1,n||0,e||0).getTime()};function D({s:t}){let{year:a,season:r}=w();if(!r){let i=g(t,a),o=new Date(a,11,1),s=Math.max(0,Math.ceil((o-Date.now())/864e5));return l`<button class="card wr-tease tap" onClick=${()=>{p(),h()}}>
      <span class="wr-tease-glow" aria-hidden="true"></span>
      <div class="wr-tease-k">Renuvia Rewind · building</div>
      <div class="wr-tease-t">Your ${a} so far</div>
      <div class="wr-tease-n">${i.map(n=>l`<div key=${n.l}><b>${n.n.toLocaleString("en-GB")}</b><span>${n.l}</span></div>`)}</div>
      <div class="wr-tease-f"><span>${s>0?`Opens in ${s} day${s===1?"":"s"}`:"Opens soon"}</span><span class="wr-tease-btn">Peek ›</span></div>
    </button>`}return l`<button class="card wr-card tap" onClick=${()=>{p(),h()}}>
    <div class="wr-card-k">Renuvia Rewind</div><div class="wr-card-y">${a}</div>
    <div class="wr-card-s">Your year in quitting, cravings beaten, money saved and the people who had your back.</div>
    <span class="btn btn-primary sm">Watch It</span>
  </button>`}export{w as a,$ as b,W as c,D as d};
