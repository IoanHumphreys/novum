import{f as v,l as y,m as h,q as w}from"./c-TEI7SCNU.js";import{Da as d,H as m,M as f,N as b,O as k,f as l}from"./c-6F62DJ77.js";var u=864e5,D=(t,s=Date.now())=>{let n=f(new Date(t),new Date(s));return n===0?"Today":n===1?"Yesterday":n<7?`${n} days ago`:k(new Date(t),{day:"numeric",month:"short"})},C=t=>t>=1e3?`${(t/1e3).toFixed(1)} t`:`${Math.round(t)} kg`,T=(t,s)=>`${t} ${s}${t===1?"":"s"}`;function M({icon:t,color:s,title:n,value:o,sub:a,onClick:c,wide:r}){return l`<button class="card fx-tile tap ${r?"wide":""}" onClick=${c}>
    <span class="fx-tile-top"><span class="row-ic tinted" style=${`--c:${s}`}>${t}</span><span class="row-chev">${d.chevron()}</span></span>
    <span class="fx-tile-t">${n}</span>
    <b class="fx-tile-v">${o}</b>
    <span class="fx-tile-s">${a}</span>
  </button>`}var S=(t,s)=>(t.fitness?.cardio||[]).filter(n=>n.start>=s&&n.start<s+7*u);function R(t,s=Date.now()){let n=b(new Date(s)).getTime(),o=w(t,n),a=S(t,n),c=o.reduce((e,$)=>{let i=y($,t);return{sets:e.sets+i.sets,mins:e.mins+i.mins,volume:e.volume+i.volume}},{sets:0,mins:0,volume:0});c.mins+=a.reduce((e,$)=>e+Math.round($.secs/60),0);let r=[...o,...a].map(e=>m(new Date(e.start))),p=Array.from({length:7},(e,$)=>{let i=m(new Date(n+$*u));return{k:i,on:r.includes(i),today:i===m(new Date(s))}}),g=e=>w(t,e).length+S(t,e).length,x=0;for(let e=r.length?n:n-7*u;g(e);e-=7*u)x++;return{list:o,cardio:a,days:p,streak:x,...c}}var A=({days:t})=>l`<div class="fx-days">${t.map((s,n)=>l`<span key=${s.k} class="${s.on?"on":""} ${s.today?"today":""}"><i>${s.on?d.check():""}</i><small>${"MTWTFSS"[n]}</small></span>`)}</div>`,B=({items:t})=>l`<div class="fx-wstats" style=${`--n:${t.length}`}>${t.map(s=>l`<div key=${s.l}><b>${s.n}</b><span>${s.l}</span></div>`)}</div>`;function F({r:t,s,now:n,onOpen:o,onStart:a,busy:c}){let r=h(s).find(p=>p.rid===t.id);return l`<div class="card fx-routine">
    <button class="fx-routine-main" onClick=${o}>
      <b>${t.name}</b>
      <span>${t.ex.map(p=>v(p.x,s).n).join(" · ")}</span>
      <small>${r?`Last done ${D(r.start,n).toLowerCase()}`:"Not done yet"}</small>
    </button>
    <button class="btn btn-tinted sm" disabled=${c} onClick=${a}>Start</button>
  </div>`}function L({w:t,s,now:n,onClick:o}){let a=y(t,s);return l`<button class="row tap" onClick=${o}>
    <span class="row-ic tinted" style="--c:#30D158">${d.check()}</span>
    <span class="row-main"><span class="row-title">${t.name}${t.ex.some(c=>c.sets.some(r=>r.pb))?" 🏆":""}</span>
      <span class="row-sub">${D(t.start,n)} · ${a.mins} min · ${T(a.sets,"set")}${a.volume?` · ${C(a.volume)}`:""}</span></span>
    <span class="row-chev">${d.chevron()}</span>
  </button>`}export{D as a,C as b,T as c,M as d,R as e,A as f,B as g,F as h,L as i};
