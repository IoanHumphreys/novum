/* novum-v100 */
import{Ba as p,Wa as v,b as u,c as f,f as l}from"./c-EVZ4OUSL.js";var h=v(()=>import("./c-2PHVN5XU.js"),"Wrapped",()=>l`<div class="wr"><div class="wr-load">✨</div></div>`);function w(t=new Date){return t.getMonth()===11?{year:t.getFullYear(),season:!0}:t.getMonth()===0?{year:t.getFullYear()-1,season:!0}:{year:t.getFullYear(),season:!1}}var c=null,d=new Set;function m(){c={at:Date.now()},d.forEach(t=>t(c))}var $=()=>{c=null,d.forEach(t=>t(c))};function W(){let[t,a]=u(c);return f(()=>(d.add(a),()=>d.delete(a)),[]),t?l`<${h} key=${t.at} />`:null}function g(t,a,r=Date.now()){let o=new Date(a,0,1).getTime(),i=e=>e>=o&&e<=r,n=t?.quits||[],s=n.length?Math.max(0,...n.map(e=>Math.floor((r-Math.max(o,b(e.start)))/864e5))):null;return[s!=null?{n:s,l:s===1?"day free":"days free"}:{n:Object.keys(t?.checkins||{}).filter(e=>e.startsWith(String(a))).length,l:"check-ins"},{n:(t?.cravings||[]).filter(e=>e.beaten&&i(e.t)).length,l:"cravings beaten"},{n:(t?.fitness?.workouts||[]).filter(e=>i(e.start)).length,l:"workouts"}]}var b=t=>{let[a,r="00:00"]=String(t||"").split("T"),[o,i,n]=a.split("-").map(Number),[s,e]=r.split(":").map(Number);return new Date(o,(i||1)-1,n||1,s||0,e||0).getTime()};function D({s:t}){let{year:a,season:r}=w();if(!r){let o=g(t,a),i=new Date(a,11,1),n=Math.max(0,Math.ceil((i-Date.now())/864e5));return l`<button class="card wr-tease tap" onClick=${()=>{p(),m()}}>
      <span class="wr-tease-glow" aria-hidden="true"></span>
      <div class="wr-tease-k">Novum Rewind · building</div>
      <div class="wr-tease-t">Your ${a} so far</div>
      <div class="wr-tease-n">${o.map(s=>l`<div key=${s.l}><b>${s.n.toLocaleString("en-GB")}</b><span>${s.l}</span></div>`)}</div>
      <div class="wr-tease-f"><span>${n>0?`Opens in ${n} day${n===1?"":"s"}`:"Opens soon"}</span><span class="wr-tease-btn">Peek ›</span></div>
    </button>`}return l`<button class="card wr-card tap" onClick=${()=>{p(),m()}}>
    <div class="wr-card-k">Novum Rewind</div><div class="wr-card-y">${a}</div>
    <div class="wr-card-s">Your year in quitting, cravings beaten, money saved and the people who had your back.</div>
    <span class="btn btn-primary sm">Watch it</span>
  </button>`}export{w as a,$ as b,W as c,D as d};
