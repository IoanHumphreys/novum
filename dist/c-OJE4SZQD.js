/*r1*/
import{b as d,c as J}from"./c-2QBCT6FO.js";import{a as C}from"./c-WBDHL7RU.js";import{b as T,f as O,o as N}from"./c-DFK4MEQ7.js";import"./c-YII7KIHD.js";import{G as y,Ga as x,Ja as A,La as v,Qa as F,R as S,S as D,b as f,c as k,f as m}from"./c-JFW7XU6C.js";import"./c-SANQD2RH.js";var g=864e5;var Y=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],$=e=>{let s=new Date(e);return s.setHours(0,0,0,0),s.setDate(s.getDate()-(s.getDay()+6)%7),s.getTime()},E=e=>{let s=new Date(e);return new Date(s.getFullYear(),s.getMonth(),1).getTime()},L=e=>{let s=new Date(e);return new Date(s.getFullYear(),s.getMonth()+1,1).getTime()},b=e=>(e.fitness?.workouts||[]).filter(s=>s.end);function W(e,s,a=Date.now()){let u=Math.min(a,...b(e).map(t=>t.start)),n,l;s==="1m"?(n=$(a-27*g),l="week"):s==="3m"?(n=$(a-12*7*g),l="week"):s==="1y"?(n=E(new Date(new Date(a).getFullYear(),new Date(a).getMonth()-11,1).getTime()),l="month"):(l=a-u>120*g?"month":"week",n=l==="month"?E(u):$(Math.min(u,a-27*g)));let o=[];for(let t=n;t<=a;t=l==="week"?t+7*g:L(t)){let r=l==="week"?t+7*g:L(t),c=new Date(t);o.push({start:t,end:r,label:l==="week"?`${c.getDate()} ${Y[c.getMonth()]}`:Y[c.getMonth()],workouts:0,sets:0,volume:0,mins:0})}return{from:n,unit:l,list:o}}function R(e,s,a=Date.now()){let u=W(e,s,a),n=o=>u.list.find(t=>o>=t.start&&o<t.end);for(let o of b(e)){let t=n(o.start);if(!t)continue;let r=N(o,e);t.workouts++,t.sets+=r.sets,t.volume+=r.volume,t.mins+=r.mins}let l=u.list.reduce((o,t)=>({workouts:o.workouts+t.workouts,sets:o.sets+t.sets,volume:o.volume+t.volume,mins:o.mins+t.mins}),{workouts:0,sets:0,volume:0,mins:0});return{...u,total:l}}function j(e,s,a=Date.now()){let u={};for(let n of b(e))if(!(n.start<s||n.start>a))for(let l of n.ex){let o=O(l.x,e),t=l.sets.filter(r=>r.d&&!r.w).length;if(!(!t||!o?.m)){u[o.m]=(u[o.m]||0)+t;for(let r of o.s||[])u[r]=(u[r]||0)+t/2}}return u}function P(e,s){let a=s.map(t=>({id:t.id,label:t.label,sets:Math.round(t.m.reduce((r,c)=>r+(e[c]||0),0))})).sort((t,r)=>r.sets-t.sets),u=Math.max(1,...Object.values(e)),n=Object.fromEntries(Object.entries(e).map(([t,r])=>[t,Math.min(1,r/u)])),l=Math.max(0,...a.map(t=>t.sets)),o=l?a.filter(t=>t.sets<l*.25).map(t=>t.label):[];return{groups:a,heat:n,low:o}}function K(){let[e,s]=f(S());return k(()=>D(s),[]),e}var V=[{value:"1m",label:"1 month"},{value:"3m",label:"3 months"},{value:"1y",label:"1 year"},{value:"all",label:"All"}],w=[{value:"workouts",label:"Workouts",fmt:e=>String(Math.round(e)),one:"workout",empty:"No workouts in this range yet."},{value:"sets",label:"Sets",fmt:e=>String(Math.round(e)),one:"set",empty:"No sets logged in this range yet."},{value:"volume",label:"Volume",fmt:e=>d(e),one:null,empty:"Log weighted sets to see the weight you’ve moved."}],_=["January","February","March","April","May","June","July","August","September","October","November","December"];function q(e,s){if(e<=0)return s==="volume"?1e3:4;let a=10**Math.floor(Math.log10(e));for(let u of[1,2,4,5,6,8,10]){let n=u*a;if(n>=e&&(s==="volume"||n/2===Math.round(n/2)))return n}return 10*a}function z(e,s,a){let u=w.find(c=>c.value===s),n=e.reduce((c,p)=>c+p[s],0);if(!n)return"";let l=n/e.length,o=e.reduce((c,p)=>p[s]>c[s]?p:c,e[0]),t=s==="volume"?d(l):`${l<10?l.toFixed(1).replace(/\.0$/,""):Math.round(l)} ${u.one}${l===1?"":"s"}`,r=s==="volume"?d(o[s]):J(o[s],u.one);return`About ${t} a ${a} on average. Best: ${a==="week"?`the week of ${o.label}`:o.label}, with ${r}.`}function rt(){x(e=>m`<${Q} close=${e} />`,{tall:!0})}function Q({close:e}){let s=K(),[a,u]=f("3m"),[n,l]=f("workouts"),o=R(s,a),t=w.find(i=>i.value===n),r=o.list.map(i=>i[n]),c=q(Math.max(0,...r),n),p=r.some(i=>i>0),B=o.list.map(i=>o.unit==="week"?`Week of ${i.label}`:`${_[new Date(i.start).getMonth()]} ${new Date(i.start).getFullYear()}`),M=z(o.list,n,o.unit),H=j(s,o.from),h=P(H,T),G=Math.max(1,...h.groups.map(i=>i.sets)),I={"1m":"the last month","3m":"the last 3 months","1y":"the last year",all:"all time"}[a];return m`
    <${A} title="Progress" right=${m`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body prog-sheet fpg">
      <div class="pad-b"><${v} options=${V} value=${a} onChange=${u} /></div>

      <section class="group">
        <h2 class="group-h">Training</h2>
        <div class="card chart-card fpg-card">
          <div class="fpg-stats">
            <div><b>${o.total.workouts}</b><span>${o.total.workouts===1?"workout":"workouts"}</span></div>
            <div><b>${o.total.sets}</b><span>sets</span></div>
            <div><b>${d(o.total.volume)}</b><span>lifted</span></div>
          </div>
          <div class="fpg-seg"><${v} options=${w.map(({value:i,label:U})=>({value:i,label:U}))} value=${n} onChange=${l} /></div>
          <${F} key=${a+n} keys=${o.list.map(i=>y(new Date(i.start)))} labels=${o.list.map(i=>i.label)} tips=${B}
            series=${[{name:t.label,color:"ai",values:p?r:r.map(()=>null)}]}
            yMin=${0} yMax=${c} yTicks=${[0,c/2,c]} yFmt=${t.fmt} height=${180} empty=${t.empty} />
          ${M&&m`<p class="insight">${M}</p>`}
        </div>
      </section>

      <section class="group">
        <h2 class="group-h">Muscle balance</h2>
        <div class="card fpg-card fpg-bal">
          ${h.groups.some(i=>i.sets)?m`
            <div class="pg-map"><${C} heat=${h.heat} height=${190} /></div>
            <div class="pg-groups">${h.groups.map(i=>m`<div class="pg-g" key=${i.id}>
              <span>${i.label}</span><span class="pg-g-bar"><i style=${`width:${i.sets/G*100}%`}></i></span><b>${Math.round(i.sets)}</b></div>`)}</div>
            <p class="insight">${h.low.length>0?`Could use more: ${h.low.join(", ")}. `:""}Sets in ${I}: the main muscle counts a full set, helpers half.</p>`:m`<div class="pg-empty">Log a workout to see which muscles you’re training.</div>`}
        </div>
      </section>
    </div>`}export{rt as openFitnessProgress};
