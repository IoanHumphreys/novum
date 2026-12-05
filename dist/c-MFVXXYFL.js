/*r1*/
import{r}from"./c-T3QVEWKF.js";import{Ca as c,c as s,f as a}from"./c-ZR2N34PP.js";function f(){let e=navigator.userAgent;return/iPhone|iPad|iPod|Android|Mobile|Silk|Kindle|PlayBook|BlackBerry/i.test(e)||/Macintosh/.test(e)&&navigator.maxTouchPoints>1?!1:Math.max(screen.width,screen.height)>=1e3}function h(e){s(()=>{let n=document.querySelector("meta[name=viewport]"),i=n?.getAttribute("content");n?.setAttribute("content","width=device-width, initial-scale=1, viewport-fit=cover");let o=document.title;return document.title=e,()=>{i&&n.setAttribute("content",i),document.title=o}},[])}function p({brand:e,items:n,current:i,pick:o,links:l=[],children:u}){return a`<div class="web">
    <div class="web-in">
      <nav class="web-nav" aria-label=${e}>
        <a class="web-brand" href="/"><img src="icons/icon-192-v5.png" alt="" width="34" height="34" />${e}</a>
        <div class="web-menu">
          ${n.map(t=>a`<button key=${t.id} type="button" class=${`web-item ${i===t.id?"on":""}`} aria-current=${i===t.id?"page":void 0}
            onClick=${()=>{c(),o(t.id)}}>${t.icon}<span>${t.label}</span></button>`)}
        </div>
        <div class="web-links">
          ${l.map(t=>t.href?a`<a key=${t.label} class="web-link" href=${t.href}>${t.label}</a>`:a`<button key=${t.label} type="button" class="web-link" onClick=${t.onClick}>${t.label}</button>`)}
        </div>
      </nav>
      <main class="web-main">${u}</main>
    </div>
  </div>`}async function w(){c();try{await r()}catch{}location.href="/"}export{f as a,h as b,p as c,w as d};
