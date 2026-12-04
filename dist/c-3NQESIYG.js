/*r1*/
import{r as l}from"./c-T3QVEWKF.js";import{Aa as c,c as s,f as i}from"./c-FJ3BFPOT.js";function w(a){s(()=>{let e=document.querySelector("meta[name=viewport]"),n=e?.getAttribute("content");e?.setAttribute("content","width=device-width, initial-scale=1, viewport-fit=cover");let o=document.title;return document.title=a,()=>{n&&e.setAttribute("content",n),document.title=o}},[])}function $({brand:a,items:e,current:n,pick:o,links:r=[],children:b}){return i`<div class="web">
    <div class="web-in">
      <nav class="web-nav" aria-label=${a}>
        <a class="web-brand" href="/"><img src="icons/icon-192-v5.png" alt="" width="34" height="34" />${a}</a>
        <div class="web-menu">
          ${e.map(t=>i`<button key=${t.id} type="button" class=${`web-item ${n===t.id?"on":""}`} aria-current=${n===t.id?"page":void 0}
            onClick=${()=>{c(),o(t.id)}}>${t.icon}<span>${t.label}</span></button>`)}
        </div>
        <div class="web-links">
          ${r.map(t=>t.href?i`<a key=${t.label} class="web-link" href=${t.href}>${t.label}</a>`:i`<button key=${t.label} type="button" class="web-link" onClick=${t.onClick}>${t.label}</button>`)}
        </div>
      </nav>
      <main class="web-main">${b}</main>
    </div>
  </div>`}async function p(){c();try{await l()}catch{}location.href="/"}export{w as a,$ as b,p as c};
