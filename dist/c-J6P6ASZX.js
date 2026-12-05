/*r1*/
import{f,o as u,p as b,t as d}from"./c-DFK4MEQ7.js";import{Ea as p,G as $,L as y,M as x,N as k,f as c}from"./c-VZTQZ4NN.js";var w=864e5,v=(t,s=Date.now())=>{let e=y(new Date(t),new Date(s));return e===0?"Today":e===1?"Yesterday":e<7?`${e} days ago`:k(new Date(t),{day:"numeric",month:"short"})},S=t=>t>=1e3?`${(t/1e3).toFixed(1)} t`:`${Math.round(t)} kg`,D=(t,s)=>`${t} ${s}${t===1?"":"s"}`;function B({icon:t,color:s,title:e,value:n,sub:a,onClick:l,wide:o}){return c`<button class="card fx-tile tap ${o?"wide":""}" onClick=${l}>
    <span class="fx-tile-top"><span class="row-ic tinted" style=${`--c:${s}`}>${t}</span><span class="row-chev">${p.chevron()}</span></span>
    <span class="fx-tile-t">${e}</span>
    <b class="fx-tile-v">${n}</b>
    <span class="fx-tile-s">${a}</span>
  </button>`}function K(t,s=Date.now()){let e=x(new Date(s)).getTime(),n=d(t,e),a=n.reduce((r,m)=>{let i=u(m,t);return{sets:r.sets+i.sets,mins:r.mins+i.mins,volume:r.volume+i.volume}},{sets:0,mins:0,volume:0}),l=Array.from({length:7},(r,m)=>{let i=$(new Date(e+m*w));return{k:i,on:n.some(h=>$(new Date(h.start))===i),today:i===$(new Date(s))}}),o=0;for(let r=n.length?e:e-7*w;d(t,r).length;r-=7*w)o++;return{list:n,days:l,streak:o,...a}}var R=({days:t,plan:s=[],missed:e=[]})=>c`<div class="fx-days">${t.map((n,a)=>{let l=n.on?"on":s.some(o=>o.k===n.k)?"plan":e.some(o=>o.k===n.k)?"missed":"";return c`<span key=${n.k} class="${l} ${n.today?"today":""}"><i>${n.on?p.check():""}</i><small>${"MTWTFSS"[a]}</small></span>`})}</div>`,A=({items:t})=>c`<div class="fx-wstats" style=${`--n:${t.length}`}>${t.map(s=>c`<div key=${s.l}><b>${s.n}</b><span>${s.l}</span></div>`)}</div>`;function F({r:t,s,now:e,onOpen:n,onStart:a,busy:l}){let o=b(s).find(r=>r.rid===t.id);return c`<div class="card fx-routine">
    <button class="fx-routine-main" onClick=${n}>
      <b>${t.name}</b>
      <span>${t.ex.map(r=>f(r.x,s).n).join(" · ")}</span>
      <small>${o?`Last done ${v(o.start,e).toLowerCase()}`:"Not done yet"}</small>
    </button>
    <button class="btn btn-tinted sm" disabled=${l} onClick=${a}>Start</button>
  </div>`}function I({w:t,s,now:e,onClick:n}){let a=u(t,s);return c`<button class="row tap" onClick=${n}>
    <span class="row-ic tinted" style="--c:#30D158">${p.check()}</span>
    <span class="row-main"><span class="row-title">${t.name}${t.ex.some(l=>l.sets.some(o=>o.pb))?c`<span class="pb-tag">Best</span>`:""}</span>
      <span class="row-sub">${v(t.start,e)} · ${a.mins} min · ${D(a.sets,"set")}${a.volume?` · ${S(a.volume)}`:""}</span></span>
    <span class="row-chev">${p.chevron()}</span>
  </button>`}export{v as a,S as b,D as c,B as d,K as e,R as f,A as g,F as h,I as i};
