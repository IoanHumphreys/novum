/*r1*/
import{b as g,c as C,m as D,n as L,o as N}from"./c-IKO5ZXHC.js";import{a as T}from"./c-4YYR7Q7X.js";import{b as F}from"./c-DFK4MEQ7.js";import"./c-IC4QME32.js";import{G as y,Ia as k,La as S,Na as d,R as w,S as M,Sa as A,b as $,c as f,f as r}from"./c-ZR2N34PP.js";import"./c-SANQD2RH.js";function J(){let[e,o]=$(w());return f(()=>M(o),[]),e}var O=[{value:"1m",label:"1 month"},{value:"3m",label:"3 months"},{value:"1y",label:"1 year"},{value:"all",label:"All"}],v=[{value:"workouts",label:"Workouts",fmt:e=>String(Math.round(e)),one:"workout",empty:"No workouts in this range yet."},{value:"sets",label:"Sets",fmt:e=>String(Math.round(e)),one:"set",empty:"No sets logged in this range yet."},{value:"volume",label:"Volume",fmt:e=>g(e),one:null,empty:"Log weighted sets to see the weight you’ve moved."}],B=["January","February","March","April","May","June","July","August","September","October","November","December"];function U(e,o){if(e<=0)return o==="volume"?1e3:4;let n=10**Math.floor(Math.log10(e));for(let u of[1,2,4,5,6,8,10]){let a=u*n;if(a>=e&&(o==="volume"||a/2===Math.round(a/2)))return a}return 10*n}function W(e,o,n){let u=v.find(l=>l.value===o),a=e.reduce((l,c)=>l+c[o],0);if(!a)return"";let i=a/e.length,s=e.reduce((l,c)=>c[o]>l[o]?c:l,e[0]),h=o==="volume"?g(i):`${i<10?i.toFixed(1).replace(/\.0$/,""):Math.round(i)} ${u.one}${i===1?"":"s"}`,p=o==="volume"?g(s[o]):C(s[o],u.one);return`About ${h} a ${n} on average. Best: ${n==="week"?`the week of ${s.label}`:s.label}, with ${p}.`}function z(){k(e=>r`<${j} close=${e} />`,{tall:!0})}function j({close:e}){let o=J(),[n,u]=$("3m"),[a,i]=$("workouts"),s=D(o,n),h=v.find(t=>t.value===a),p=s.list.map(t=>t[a]),l=U(Math.max(0,...p),a),c=p.some(t=>t>0),x=s.list.map(t=>s.unit==="week"?`Week of ${t.label}`:`${B[new Date(t.start).getMonth()]} ${new Date(t.start).getFullYear()}`),b=W(s.list,a,s.unit),P=L(o,s.from),m=N(P,F),R=Math.max(1,...m.groups.map(t=>t.sets)),E={"1m":"the last month","3m":"the last 3 months","1y":"the last year",all:"all time"}[n];return r`
    <${S} title="Progress" right=${r`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body prog-sheet fpg">
      <div class="pad-b"><${d} options=${O} value=${n} onChange=${u} /></div>

      <section class="group">
        <h2 class="group-h">Training</h2>
        <div class="card chart-card fpg-card">
          <div class="fpg-stats">
            <div><b>${s.total.workouts}</b><span>${s.total.workouts===1?"workout":"workouts"}</span></div>
            <div><b>${s.total.sets}</b><span>sets</span></div>
            <div><b>${g(s.total.volume)}</b><span>lifted</span></div>
          </div>
          <div class="fpg-seg"><${d} options=${v.map(({value:t,label:G})=>({value:t,label:G}))} value=${a} onChange=${i} /></div>
          <${A} key=${n+a} keys=${s.list.map(t=>y(new Date(t.start)))} labels=${s.list.map(t=>t.label)} tips=${x}
            series=${[{name:h.label,color:"ai",values:c?p:p.map(()=>null)}]}
            yMin=${0} yMax=${l} yTicks=${[0,l/2,l]} yFmt=${h.fmt} height=${180} empty=${h.empty} />
          ${b&&r`<p class="insight">${b}</p>`}
        </div>
      </section>

      <section class="group">
        <h2 class="group-h">Muscle balance</h2>
        <div class="card fpg-card fpg-bal">
          ${m.groups.some(t=>t.sets)?r`
            <div class="pg-map"><${T} heat=${m.heat} height=${190} /></div>
            <div class="pg-groups">${m.groups.map(t=>r`<div class="pg-g" key=${t.id}>
              <span>${t.label}</span><span class="pg-g-bar"><i style=${`width:${t.sets/R*100}%`}></i></span><b>${Math.round(t.sets)}</b></div>`)}</div>
            <p class="insight">${m.low.length>0?`Could use more: ${m.low.join(", ")}. `:""}Sets in ${E}: the main muscle counts a full set, helpers half.</p>`:r`<div class="pg-empty">Log a workout to see which muscles you’re training.</div>`}
        </div>
      </section>
    </div>`}export{z as openFitnessProgress};
