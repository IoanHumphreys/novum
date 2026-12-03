/*r1*/
import{f as T,o as x,p as b,t as $}from"./c-DFK4MEQ7.js";import{Ca as y,G as u,K as D,L as v,M as k,N as M,f as d}from"./c-JFW7XU6C.js";var f=864e5,C=(t,n=Date.now())=>{let e=v(new Date(t),new Date(n));return e===0?"Today":e===1?"Yesterday":e<7?`${e} days ago`:M(new Date(t),{day:"numeric",month:"short"})},W=t=>t>=1e3?`${(t/1e3).toFixed(1)} t`:`${Math.round(t)} kg`,A=(t,n)=>`${t} ${n}${t===1?"":"s"}`;function L({icon:t,color:n,title:e,value:o,sub:a,onClick:p,wide:c}){return d`<button class="card fx-tile tap ${c?"wide":""}" onClick=${p}>
    <span class="fx-tile-top"><span class="row-ic tinted" style=${`--c:${n}`}>${t}</span><span class="row-chev">${y.chevron()}</span></span>
    <span class="fx-tile-t">${e}</span>
    <b class="fx-tile-v">${o}</b>
    <span class="fx-tile-s">${a}</span>
  </button>`}function Y(t,n=Date.now()){let e=k(new Date(n)).getTime(),o=$(t,e),a=o.reduce((r,m)=>{let i=x(m,t);return{sets:r.sets+i.sets,mins:r.mins+i.mins,volume:r.volume+i.volume}},{sets:0,mins:0,volume:0}),p=Array.from({length:7},(r,m)=>{let i=u(new Date(e+m*f));return{k:i,on:o.some(w=>u(new Date(w.start))===i),today:i===u(new Date(n))}}),c=0;for(let r=o.length?e:e-7*f;$(t,r).length;r-=7*f)c++;return{list:o,days:p,streak:c,...a}}var _=({days:t,plan:n=[]})=>d`<div class="fx-days">${t.map((e,o)=>d`<span key=${e.k} class="${e.on?"on":""} ${e.today?"today":""} ${!e.on&&n.some(a=>a.k===e.k)?"plan":""}"><i>${e.on?y.check():""}</i><small>${"MTWTFSS"[o]}</small></span>`)}</div>`;function j(t,n=Date.now()){let e=t.fitness?.routines||[];if(!e.length)return[];let o=k(new Date(n)),a=o.getTime(),p=(new Date(n).getDay()+6)%7,c=new Set($(t,a).map(s=>u(new Date(s.start)))),r=s=>u(D(o,s)),m=[];for(let s=p;s<7;s++)c.has(r(s))||m.push(s);if(e.some(s=>s.days?.length))return m.flatMap(s=>e.filter(l=>l.days?.includes(s)).map(l=>({k:r(s),i:s,r:l,planned:!0})));let i=[1,2,3,4].map(s=>$(t,a-s*7*f).length),w=i.some(Boolean)?Math.max(1,Math.min(6,Math.round(i.reduce((s,l)=>s+l,0)/4))):3,h=Math.min(m.length,w-$(t,a).length);if(h<=0)return[];let K=m.length/h,B=Array.from({length:h},(s,l)=>m[Math.floor(l*K)]),g=s=>Math.max(0,...b(t).filter(l=>l.rid===s.id).map(l=>l.start)),S=[...e].sort((s,l)=>g(s)-g(l));return B.map((s,l)=>({k:r(s),i:s,r:S[l%S.length],planned:!1}))}var N=({items:t})=>d`<div class="fx-wstats" style=${`--n:${t.length}`}>${t.map(n=>d`<div key=${n.l}><b>${n.n}</b><span>${n.l}</span></div>`)}</div>`;function O({r:t,s:n,now:e,onOpen:o,onStart:a,busy:p}){let c=b(n).find(r=>r.rid===t.id);return d`<div class="card fx-routine">
    <button class="fx-routine-main" onClick=${o}>
      <b>${t.name}</b>
      <span>${t.ex.map(r=>T(r.x,n).n).join(" · ")}</span>
      <small>${c?`Last done ${C(c.start,e).toLowerCase()}`:"Not done yet"}</small>
    </button>
    <button class="btn btn-tinted sm" disabled=${p} onClick=${a}>Start</button>
  </div>`}function q({w:t,s:n,now:e,onClick:o}){let a=x(t,n);return d`<button class="row tap" onClick=${o}>
    <span class="row-ic tinted" style="--c:#30D158">${y.check()}</span>
    <span class="row-main"><span class="row-title">${t.name}${t.ex.some(p=>p.sets.some(c=>c.pb))?d`<span class="pb-tag">Best</span>`:""}</span>
      <span class="row-sub">${C(t.start,e)} · ${a.mins} min · ${A(a.sets,"set")}${a.volume?` · ${W(a.volume)}`:""}</span></span>
    <span class="row-chev">${y.chevron()}</span>
  </button>`}export{C as a,W as b,A as c,L as d,Y as e,_ as f,j as g,N as h,O as i,q as j};
