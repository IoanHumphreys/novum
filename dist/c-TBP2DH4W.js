/* novum-v101 */
import{f as b,o as d,p as k,t as u}from"./c-XP7YTKGN.js";import{Da as p,H as $,M as y,N as x,O as f,f as l}from"./c-BIGI42YY.js";var w=864e5,v=(t,s=Date.now())=>{let e=y(new Date(t),new Date(s));return e===0?"Today":e===1?"Yesterday":e<7?`${e} days ago`:f(new Date(t),{day:"numeric",month:"short"})},S=t=>t>=1e3?`${(t/1e3).toFixed(1)} t`:`${Math.round(t)} kg`,D=(t,s)=>`${t} ${s}${t===1?"":"s"}`;function W({icon:t,color:s,title:e,value:a,sub:o,onClick:c,wide:r}){return l`<button class="card fx-tile tap ${r?"wide":""}" onClick=${c}>
    <span class="fx-tile-top"><span class="row-ic tinted" style=${`--c:${s}`}>${t}</span><span class="row-chev">${p.chevron()}</span></span>
    <span class="fx-tile-t">${e}</span>
    <b class="fx-tile-v">${a}</b>
    <span class="fx-tile-s">${o}</span>
  </button>`}function K(t,s=Date.now()){let e=x(new Date(s)).getTime(),a=u(t,e),o=a.reduce((n,m)=>{let i=d(m,t);return{sets:n.sets+i.sets,mins:n.mins+i.mins,volume:n.volume+i.volume}},{sets:0,mins:0,volume:0}),c=Array.from({length:7},(n,m)=>{let i=$(new Date(e+m*w));return{k:i,on:a.some(h=>$(new Date(h.start))===i),today:i===$(new Date(s))}}),r=0;for(let n=a.length?e:e-7*w;u(t,n).length;n-=7*w)r++;return{list:a,days:c,streak:r,...o}}var R=({days:t})=>l`<div class="fx-days">${t.map((s,e)=>l`<span key=${s.k} class="${s.on?"on":""} ${s.today?"today":""}"><i>${s.on?p.check():""}</i><small>${"MTWTFSS"[e]}</small></span>`)}</div>`,A=({items:t})=>l`<div class="fx-wstats" style=${`--n:${t.length}`}>${t.map(s=>l`<div key=${s.l}><b>${s.n}</b><span>${s.l}</span></div>`)}</div>`;function B({r:t,s,now:e,onOpen:a,onStart:o,busy:c}){let r=k(s).find(n=>n.rid===t.id);return l`<div class="card fx-routine">
    <button class="fx-routine-main" onClick=${a}>
      <b>${t.name}</b>
      <span>${t.ex.map(n=>b(n.x,s).n).join(" · ")}</span>
      <small>${r?`Last done ${v(r.start,e).toLowerCase()}`:"Not done yet"}</small>
    </button>
    <button class="btn btn-tinted sm" disabled=${c} onClick=${o}>Start</button>
  </div>`}function F({w:t,s,now:e,onClick:a}){let o=d(t,s);return l`<button class="row tap" onClick=${a}>
    <span class="row-ic tinted" style="--c:#30D158">${p.check()}</span>
    <span class="row-main"><span class="row-title">${t.name}${t.ex.some(c=>c.sets.some(r=>r.pb))?" 🏆":""}</span>
      <span class="row-sub">${v(t.start,e)} · ${o.mins} min · ${D(o.sets,"set")}${o.volume?` · ${S(o.volume)}`:""}</span></span>
    <span class="row-chev">${p.chevron()}</span>
  </button>`}export{v as a,S as b,D as c,W as d,K as e,R as f,A as g,B as h,F as i};
