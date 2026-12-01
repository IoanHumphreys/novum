import{b as h,c as b}from"./c-KHHOTMAV.js";import{a as C}from"./c-VEQYRHAM.js";import{b as T,f as O,o as A}from"./c-2RLH57TW.js";import{Ba as g,Ha as D,Ka as S,Ma as x,S as y,T as M,b as v,c as k,f as m}from"./c-P3O3F2EQ.js";import"./c-VHNSBD2M.js";var d=864e5,P=[{value:"1m",label:"1M"},{value:"3m",label:"3M"},{value:"1y",label:"1Y"},{value:"all",label:"All"}],F=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],f=e=>{let s=new Date(e);return s.setHours(0,0,0,0),s.setDate(s.getDate()-(s.getDay()+6)%7),s.getTime()},N=e=>{let s=new Date(e);return new Date(s.getFullYear(),s.getMonth(),1).getTime()},E=e=>{let s=new Date(e);return new Date(s.getFullYear(),s.getMonth()+1,1).getTime()},$=e=>(e.fitness?.workouts||[]).filter(s=>s.end);function J(e,s,a=Date.now()){let c=Math.min(a,...$(e).map(t=>t.start)),n,r;s==="1m"?(n=f(a-27*d),r="week"):s==="3m"?(n=f(a-12*7*d),r="week"):s==="1y"?(n=N(new Date(new Date(a).getFullYear(),new Date(a).getMonth()-11,1).getTime()),r="month"):(r=a-c>120*d?"month":"week",n=r==="month"?N(c):f(Math.min(c,a-27*d)));let o=[];for(let t=n;t<=a;t=r==="week"?t+7*d:E(t)){let l=r==="week"?t+7*d:E(t),i=new Date(t);o.push({start:t,end:l,label:r==="week"?`${i.getDate()} ${F[i.getMonth()]}`:F[i.getMonth()],workouts:0,sets:0,volume:0,mins:0})}return{from:n,unit:r,list:o}}function R(e,s,a=Date.now()){let c=J(e,s,a),n=o=>c.list.find(t=>o>=t.start&&o<t.end);for(let o of $(e)){let t=n(o.start);if(!t)continue;let l=A(o,e);t.workouts++,t.sets+=l.sets,t.volume+=l.volume,t.mins+=l.mins}let r=c.list.reduce((o,t)=>({workouts:o.workouts+t.workouts,sets:o.sets+t.sets,volume:o.volume+t.volume,mins:o.mins+t.mins}),{workouts:0,sets:0,volume:0,mins:0});return{...c,total:r}}function Y(e,s,a=Date.now()){let c={};for(let n of $(e))if(!(n.start<s||n.start>a))for(let r of n.ex){let o=O(r.x,e),t=r.sets.filter(l=>l.d&&!l.w).length;if(!(!t||!o?.m)){c[o.m]=(c[o.m]||0)+t;for(let l of o.s||[])c[l]=(c[l]||0)+t/2}}return c}function j(e,s){let a=s.map(t=>({id:t.id,label:t.label,sets:Math.round(t.m.reduce((l,i)=>l+(e[i]||0),0))})).sort((t,l)=>l.sets-t.sets),c=Math.max(1,...Object.values(e)),n=Object.fromEntries(Object.entries(e).map(([t,l])=>[t,Math.min(1,l/c)])),r=Math.max(0,...a.map(t=>t.sets)),o=r?a.filter(t=>t.sets<r*.25).map(t=>t.label):[];return{groups:a,heat:n,low:o}}function G(){let[e,s]=v(y());return k(()=>M(s),[]),e}function H({items:e,fmt:s,color:a,empty:c}){let[n,r]=v(null),o=Math.max(0,...e.map(i=>i.v)),t=Math.max(1,Math.ceil(e.length/6)),l=n??e.length-1;return o?m`<div class="pg-bars-wrap">
    <div class="pg-tip"><b>${s(e[l].v)}</b><span>${e[l].label}${n==null?" (latest)":""}</span></div>
    <div class="pg-bars" style=${`--c:${a}`}>
      ${e.map((i,p)=>m`<button key=${i.label+p} class="pg-bar ${p===l?"on":""}" aria-label=${`${i.label}: ${s(i.v)}`}
        onClick=${()=>{g(4),r(p===n?null:p)}}>
        <i style=${`height:${i.v?Math.max(4,i.v/o*100):0}%`}></i>
        <small>${p%t===(e.length-1)%t?i.label:""}</small>
      </button>`)}
    </div>
  </div>`:m`<div class="pg-empty">${c}</div>`}var B=[{value:"workouts",label:"Workouts",fmt:e=>b(e,"workout"),empty:"No workouts in this range yet."},{value:"sets",label:"Sets",fmt:e=>b(e,"set"),empty:"No sets logged in this range yet."},{value:"volume",label:"Volume",fmt:e=>h(e),empty:"Log weighted sets to see the weight you’ve moved."}];function Z(){D(e=>m`<${I} close=${e} />`,{tall:!0})}function I({close:e}){let s=G(),[a,c]=v("3m"),[n,r]=v("workouts"),o=R(s,a),t=B.find(u=>u.value===n),l=Y(s,o.from),i=j(l,T),p=Math.max(1,...i.groups.map(u=>u.sets)),w={"1m":"the last month","3m":"the last 3 months","1y":"the last year",all:"all time"}[a];return m`
    <${S} title="Progress" right=${m`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body pg">
      <div class="pad-b"><${x} options=${P} value=${a} onChange=${c} /></div>

      <div class="card pg-card">
        <div class="ci-h"><span>Training</span><small>${w}</small></div>
        <div class="fx-wstats" style="--n:3">
          <div><b>${o.total.workouts}</b><span>${o.total.workouts===1?"workout":"workouts"}</span></div>
          <div><b>${o.total.sets}</b><span>sets</span></div>
          <div><b>${h(o.total.volume)}</b><span>lifted</span></div>
        </div>
        <div class="pg-chips">${B.map(u=>m`<button key=${u.value} class="chip sm ${n===u.value?"on":""}" style="--c:#30D158" onClick=${()=>{g(),r(u.value)}}>${u.label}</button>`)}</div>
        <${H} key=${a+n} items=${o.list.map(u=>({label:u.label,v:u[n]}))} fmt=${t.fmt} color="#30D158" empty=${t.empty} />
        <p class="pg-foot">Per ${o.unit}. Tap a bar for its number.</p>
      </div>

      <div class="card pg-card">
        <div class="ci-h"><span>Muscle balance</span><small>sets, ${w}</small></div>
        ${i.groups.some(u=>u.sets)?m`
          <div class="pg-map"><${C} heat=${i.heat} height=${190} /></div>
          <div class="pg-groups">${i.groups.map(u=>m`<div class="pg-g" key=${u.id}>
            <span>${u.label}</span><span class="pg-g-bar"><i style=${`width:${u.sets/p*100}%`}></i></span><b>${u.sets}</b></div>`)}</div>
          ${i.low.length>0&&m`<p class="pg-note">Could use more: <b>${i.low.join(", ")}</b>. Main muscle counts a full set, helpers half.</p>`}`:m`<div class="pg-empty">Log a workout to see which muscles you’re training.</div>`}
      </div>

    </div>`}export{Z as openFitnessProgress};
