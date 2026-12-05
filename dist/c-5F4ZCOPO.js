/*r1*/
import{b as i}from"./c-UCHYTFER.js";import{G as c,Ia as l,Sa as d,Xa as u,f as e}from"./c-VZTQZ4NN.js";var p=864e5,m=20,w=30,h=t=>t>=85?"Excellent":t>=70?"Strong":t>=50?"Good":t>=30?"Building up":"Getting started",$=t=>t>=.8?"Powerful":t>=.55?"Strong":t>=.3?"Steady":"Gentle";function T(t,o,s){return Math.round(Math.min(1,t/m)*60+Math.min(1,o)*25+Math.min(1,Math.max(0,s))*15)}function x({s:t}){let o=t.lungTests||[],s=o[o.length-1],r=o[0],n=s?Math.floor((Date.now()-s.t)/p):null;return e`<section class="group">
    <h2 class="group-h">Lung test</h2>
    <div class="card lung-card">
      ${s?e`
        <div class="lung-top">
          <div><div class="lung-score">${s.score}<small>/100</small></div><div class="lung-word">${h(s.score)}</div></div>
          ${o.length>1&&e`<div class="lung-delta ${s.score>=r.score?"up":"down"}">${s.score>=r.score?"▲":"▼"} ${Math.abs(s.score-r.score)}<small>since your first test</small></div>`}
        </div>
        ${o.length>1&&e`<${d} keys=${o.map(a=>c(new Date(a.t)))} series=${[{name:"Lung score",color:"#5AC8FA",values:o.map(a=>a.score)}]}
          yMin=${0} yMax=${100} yTicks=${[0,50,100]} height=${130} />`}
        <div class="lung-meta">${s.dur.toFixed(1)}s · ${$(s.strength).toLowerCase()} breath · ${n===0?"today":`${n} day${n===1?"":"s"} ago`}</div>
        <button class="btn ${n>=7?"btn-primary":"btn-tinted"} block" onClick=${g}>${n>=7?"Time for This Week’s Test":"Test Again"}</button>`:e`
        <div class="lung-intro"><span class="row-ic tinted lung-ic" style="--c:#AEB6C6">${i({icon:"wind"})?.s()}</span><div><b>How are your lungs doing?</b>
          <p class="muted">Blow into your phone for up to 30 seconds. Do it weekly and watch your score climb as your lungs recover.</p></div></div>
        <button class="btn btn-primary block" onClick=${g}>${i({icon:"wind"})?.s()} Take the Test</button>`}
      <p class="tiny muted">For motivation, not a medical test. Use the same spot and distance each time for a fair comparison.</p>
    </div>
  </section>`}var v=u(()=>import("./c-BC7LZQJK.js"),"LungTest",()=>e`<div class="lazy-wait" role="status">Getting the test ready…</div>`);function g(){l(t=>e`<${v} close=${t} />`,{tall:!0})}export{m as a,w as b,h as c,$ as d,T as e,x as f};
