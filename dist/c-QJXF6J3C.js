/*r1*/
import{Ca as p,G as $,L as y,M as x,N as b,f as l}from"./c-JOKUTVVZ.js";import{f,o as d,p as k,t as u}from"./c-DFK4MEQ7.js";var w=864e5,v=(t,s=Date.now())=>{let n=y(new Date(t),new Date(s));return n===0?"Today":n===1?"Yesterday":n<7?`${n} days ago`:b(new Date(t),{day:"numeric",month:"short"})},S=t=>t>=1e3?`${(t/1e3).toFixed(1)} t`:`${Math.round(t)} kg`,D=(t,s)=>`${t} ${s}${t===1?"":"s"}`;function W({icon:t,color:s,title:n,value:a,sub:o,onClick:c,wide:r}){return l`<button class="card fx-tile tap ${r?"wide":""}" onClick=${c}>
    <span class="fx-tile-top"><span class="row-ic tinted" style=${`--c:${s}`}>${t}</span><span class="row-chev">${p.chevron()}</span></span>
    <span class="fx-tile-t">${n}</span>
    <b class="fx-tile-v">${a}</b>
    <span class="fx-tile-s">${o}</span>
  </button>`}function B(t,s=Date.now()){let n=x(new Date(s)).getTime(),a=u(t,n),o=a.reduce((e,m)=>{let i=d(m,t);return{sets:e.sets+i.sets,mins:e.mins+i.mins,volume:e.volume+i.volume}},{sets:0,mins:0,volume:0}),c=Array.from({length:7},(e,m)=>{let i=$(new Date(n+m*w));return{k:i,on:a.some(h=>$(new Date(h.start))===i),today:i===$(new Date(s))}}),r=0;for(let e=a.length?n:n-7*w;u(t,e).length;e-=7*w)r++;return{list:a,days:c,streak:r,...o}}var K=({days:t})=>l`<div class="fx-days">${t.map((s,n)=>l`<span key=${s.k} class="${s.on?"on":""} ${s.today?"today":""}"><i>${s.on?p.check():""}</i><small>${"MTWTFSS"[n]}</small></span>`)}</div>`,R=({items:t})=>l`<div class="fx-wstats" style=${`--n:${t.length}`}>${t.map(s=>l`<div key=${s.l}><b>${s.n}</b><span>${s.l}</span></div>`)}</div>`;function A({r:t,s,now:n,onOpen:a,onStart:o,busy:c}){let r=k(s).find(e=>e.rid===t.id);return l`<div class="card fx-routine">
    <button class="fx-routine-main" onClick=${a}>
      <b>${t.name}</b>
      <span>${t.ex.map(e=>f(e.x,s).n).join(" · ")}</span>
      <small>${r?`Last done ${v(r.start,n).toLowerCase()}`:"Not done yet"}</small>
    </button>
    <button class="btn btn-tinted sm" disabled=${c} onClick=${o}>Start</button>
  </div>`}function F({w:t,s,now:n,onClick:a}){let o=d(t,s);return l`<button class="row tap" onClick=${a}>
    <span class="row-ic tinted" style="--c:#30D158">${p.check()}</span>
    <span class="row-main"><span class="row-title">${t.name}${t.ex.some(c=>c.sets.some(r=>r.pb))?l`<span class="pb-tag">Best</span>`:""}</span>
      <span class="row-sub">${v(t.start,n)} · ${o.mins} min · ${D(o.sets,"set")}${o.volume?` · ${S(o.volume)}`:""}</span></span>
    <span class="row-chev">${p.chevron()}</span>
  </button>`}export{v as a,S as b,D as c,W as d,B as e,K as f,R as g,A as h,F as i};
