import{a as T,b as Z,c as C,d as R,p as _}from"./c-IFLWDZMJ.js";import{a as X}from"./c-YKTUOORS.js";import{b as E,c as Y}from"./c-HQSULG56.js";import{b as V,f as Q,l as U}from"./c-TEI7SCNU.js";import"./c-BT3WJYJV.js";import"./c-RF73FBG5.js";import{Ba as F,Ha as H,Ka as I,Ma as j,O,S as z,T as G,b as y,c as N,e as W,f as $}from"./c-6F62DJ77.js";var x=864e5,st=[{value:"1m",label:"1M"},{value:"3m",label:"3M"},{value:"1y",label:"1Y"},{value:"all",label:"All"}],q=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],B=e=>{let s=new Date(e);return s.setHours(0,0,0,0),s.setDate(s.getDate()-(s.getDay()+6)%7),s.getTime()},tt=e=>{let s=new Date(e);return new Date(s.getFullYear(),s.getMonth(),1).getTime()},et=e=>{let s=new Date(e);return new Date(s.getFullYear(),s.getMonth()+1,1).getTime()},K=e=>(e.fitness?.workouts||[]).filter(s=>s.end),P=e=>e.fitness?.cardio||[];function dt(e,s,n=Date.now()){let i=Math.min(n,...K(e).map(t=>t.start),...P(e).map(t=>t.start)),m,l;s==="1m"?(m=B(n-27*x),l="week"):s==="3m"?(m=B(n-12*7*x),l="week"):s==="1y"?(m=tt(new Date(new Date(n).getFullYear(),new Date(n).getMonth()-11,1).getTime()),l="month"):(l=n-i>120*x?"month":"week",m=l==="month"?tt(i):B(Math.min(i,n-27*x)));let a=[];for(let t=m;t<=n;t=l==="week"?t+7*x:et(t)){let o=l==="week"?t+7*x:et(t),d=new Date(t);a.push({start:t,end:o,label:l==="week"?`${d.getDate()} ${q[d.getMonth()]}`:q[d.getMonth()],sessions:0,workouts:0,cardio:0,sets:0,volume:0,m:0,mins:0})}return{from:m,unit:l,list:a}}function nt(e,s,n=Date.now()){let i=dt(e,s,n),m=a=>i.list.find(t=>a>=t.start&&a<t.end);for(let a of K(e)){let t=m(a.start);if(!t)continue;let o=U(a,e);t.sessions++,t.workouts++,t.sets+=o.sets,t.volume+=o.volume,t.mins+=o.mins}for(let a of P(e)){let t=m(a.start);t&&(t.sessions++,t.cardio++,t.m+=a.m||0,t.mins+=Math.round((a.secs||0)/60))}let l=i.list.reduce((a,t)=>({sessions:a.sessions+t.sessions,workouts:a.workouts+t.workouts,cardio:a.cardio+t.cardio,sets:a.sets+t.sets,volume:a.volume+t.volume,m:a.m+t.m,mins:a.mins+t.mins}),{sessions:0,workouts:0,cardio:0,sets:0,volume:0,m:0,mins:0});return{...i,total:l}}function ot(e,s,n=Date.now()){let i={};for(let m of K(e))if(!(m.start<s||m.start>n))for(let l of m.ex){let a=Q(l.x,e),t=l.sets.filter(o=>o.d&&!o.w).length;if(!(!t||!a?.m)){i[a.m]=(i[a.m]||0)+t;for(let o of a.s||[])i[o]=(i[o]||0)+t/2}}return i}function at(e,s){let n=s.map(t=>({id:t.id,label:t.label,sets:Math.round(t.m.reduce((o,d)=>o+(e[d]||0),0))})).sort((t,o)=>o.sets-t.sets),i=Math.max(1,...Object.values(e)),m=Object.fromEntries(Object.entries(e).map(([t,o])=>[t,Math.min(1,o/i)])),l=Math.max(0,...n.map(t=>t.sets)),a=l?n.filter(t=>t.sets<l*.25).map(t=>t.label):[];return{groups:n,heat:m,low:a}}function lt(e,s,n,i,m=Date.now()){let l=P(e).filter(o=>o.kind===s&&o.start>=n&&o.start<=m&&o.m>=400&&o.secs>0).sort((o,d)=>o.start-d.start).map(o=>({id:o.id,at:o.start,m:o.m,secs:o.secs,pace:o.secs/(o.m/i)}));if(!l.length)return{list:l,best:null,change:null};let a=l.reduce((o,d)=>d.pace<o.pace?d:o),t=null;if(l.length>=4){let o=Math.max(1,Math.floor(l.length/3)),d=r=>r.reduce((f,h)=>f+h.pace,0)/r.length;t={from:d(l.slice(0,o)),to:d(l.slice(-o))}}return{list:l,best:a,change:t}}var it=e=>["run","walk","ride"].filter(s=>P(e).some(n=>n.kind===s&&n.m>=400)).map(s=>({k:s,...T(s)}));function pt(){let[e,s]=y(z());return N(()=>G(s),[]),e}function ut(e=320){let s=W(),[n,i]=y(e);return N(()=>{let m=s.current;if(!m)return;let l=()=>i(Math.round(m.clientWidth)||e);if(l(),!window.ResizeObserver)return;let a=new ResizeObserver(l);return a.observe(m),()=>a.disconnect()},[]),[s,n]}function $t({items:e,fmt:s,color:n,empty:i}){let[m,l]=y(null),a=Math.max(0,...e.map(d=>d.v)),t=Math.max(1,Math.ceil(e.length/6)),o=m??e.length-1;return a?$`<div class="pg-bars-wrap">
    <div class="pg-tip"><b>${s(e[o].v)}</b><span>${e[o].label}${m==null?" (latest)":""}</span></div>
    <div class="pg-bars" style=${`--c:${n}`}>
      ${e.map((d,r)=>$`<button key=${d.label+r} class="pg-bar ${r===o?"on":""}" aria-label=${`${d.label}: ${s(d.v)}`}
        onClick=${()=>{F(4),l(r===m?null:r)}}>
        <i style=${`height:${d.v?Math.max(4,d.v/a*100):0}%`}></i>
        <small>${r%t===(e.length-1)%t?d.label:""}</small>
      </button>`)}
    </div>
  </div>`:$`<div class="pg-empty">${i}</div>`}function ht({list:e,color:s,pace:n,U:i,onOpen:m}){let[l,a]=ut(),[t,o]=y(null),d=170,r={l:44,r:12,t:14,b:22},f=e.map(p=>n?p.pace:3600/p.pace),h=Math.min(...f),g=Math.max(...f);if(g-h<(n?20:1)){let p=(g+h)/2;h=p-(n?10:.5),g=p+(n?10:.5)}let k=(g-h)*.12;h-=k,g+=k;let v=Math.max(10,a-r.l-r.r),b=d-r.t-r.b,u=e[0].at,M=e[e.length-1].at,D=p=>r.l+(M===u?v/2:(p-u)/(M-u)*v),c=p=>r.t+(n?(p-h)/(g-h):(g-p)/(g-h))*b,J=p=>n?C(p):p.toFixed(1),L=e.map((p,w)=>[D(p.at),c(f[w])]),ct=L.map((p,w)=>`${w?"L":"M"}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(""),mt=[n?h+(g-h)*.1:g-(g-h)*.1,(h+g)/2,n?g-(g-h)*.1:h+(g-h)*.1],S=t??e.length-1,A=e[S];return $`<div class="pg-pace" ref=${l}>
    <button class="pg-tip link-tip" onClick=${()=>m(A.id)}>
      <b>${J(f[S])}<small> ${n?`/${i.l}`:i.speed}</small></b>
      <span>${O(new Date(A.at),{day:"numeric",month:"short"})} · ${R(A.m,i)} ${i.l} · open ›</span>
    </button>
    <svg width=${a} height=${d} role="img" aria-label="Pace over time">
      ${mt.map(p=>$`<g><line x1=${r.l} x2=${r.l+v} y1=${c(p)} y2=${c(p)} class="grid" /><text x=${r.l-8} y=${c(p)+4} class="axis" text-anchor="end">${J(p)}</text></g>`)}
      <text x=${r.l} y=${d-4} class="axis">${O(new Date(u),{day:"numeric",month:"short"})}</text>
      ${M!==u&&$`<text x=${r.l+v} y=${d-4} class="axis" text-anchor="end">${O(new Date(M),{day:"numeric",month:"short"})}</text>`}
      <text x=${r.l+v} y=${r.t-2} class="axis pg-faster" text-anchor="end">faster ↑</text>
      ${e.length>1&&$`<path d=${ct} fill="none" stroke=${s} stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round" opacity=".75" />`}
      ${L.map((p,w)=>$`<circle key=${e[w].id} cx=${p[0]} cy=${p[1]} r=${w===S?7:4.5} fill=${w===S?s:"var(--card)"} stroke=${s} stroke-width="2.5"
        class="pg-dot" onClick=${()=>{F(4),o(w)}} />`)}
    </svg>
  </div>`}var rt=[{value:"sessions",label:"Sessions",fmt:e=>Y(e,"session"),empty:"No workouts or cardio in this range yet."},{value:"sets",label:"Sets",fmt:e=>Y(e,"set"),empty:"No sets logged in this range yet."},{value:"volume",label:"Volume",fmt:e=>E(e),empty:"Log weighted sets to see the weight you’ve moved."},{value:"m",label:"Distance",fmt:null,empty:"Record a run, walk or ride to see your distance."}];function Tt(){H(e=>$`<${gt} close=${e} />`,{tall:!0})}function gt({close:e}){let s=pt(),n=Z(s),[i,m]=y("3m"),[l,a]=y("sessions"),t=it(s),[o,d]=y(t[0]?.k||"run"),r=nt(s,i),f=rt.find(c=>c.value===l),h=f.value==="m"?c=>`${R(c,n)} ${n.l}`:f.fmt,g=ot(s,r.from),k=at(g,V),v=t.some(c=>c.k===o)?o:t[0]?.k||"run",b=T(v),u=lt(s,v,r.from,n.m),M=Math.max(1,...k.groups.map(c=>c.sets)),D={"1m":"the last month","3m":"the last 3 months","1y":"the last year",all:"all time"}[i];return $`
    <${I} title="Progress" right=${$`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body pg">
      <div class="pad-b"><${j} options=${st} value=${i} onChange=${m} /></div>

      <div class="card pg-card">
        <div class="ci-h"><span>Training</span><small>${D}</small></div>
        <div class="fx-wstats" style="--n:4">
          <div><b>${r.total.sessions}</b><span>${r.total.sessions===1?"session":"sessions"}</span></div>
          <div><b>${r.total.sets}</b><span>sets</span></div>
          <div><b>${E(r.total.volume)}</b><span>lifted</span></div>
          <div><b>${R(r.total.m,n)}</b><span>${n.l}</span></div>
        </div>
        <div class="pg-chips">${rt.map(c=>$`<button key=${c.value} class="chip sm ${l===c.value?"on":""}" style="--c:#30D158" onClick=${()=>{F(),a(c.value)}}>${c.label}</button>`)}</div>
        <${$t} key=${i+l} items=${r.list.map(c=>({label:c.label,v:c[l]}))} fmt=${h} color="#30D158" empty=${f.empty} />
        <p class="pg-foot">Per ${r.unit}. Tap a bar for its number.</p>
      </div>

      <div class="card pg-card">
        <div class="ci-h"><span>Muscle balance</span><small>sets, ${D}</small></div>
        ${k.groups.some(c=>c.sets)?$`
          <div class="pg-map"><${X} heat=${k.heat} height=${190} /></div>
          <div class="pg-groups">${k.groups.map(c=>$`<div class="pg-g" key=${c.id}>
            <span>${c.label}</span><span class="pg-g-bar"><i style=${`width:${c.sets/M*100}%`}></i></span><b>${c.sets}</b></div>`)}</div>
          ${k.low.length>0&&$`<p class="pg-note">Could use more: <b>${k.low.join(", ")}</b>. Main muscle counts a full set, helpers half.</p>`}`:$`<div class="pg-empty">Log a workout to see which muscles you’re training.</div>`}
      </div>

      <div class="card pg-card">
        <div class="ci-h"><span>${b.pace?"Pace":"Speed"}</span><small>${D}</small></div>
        ${t.length>1&&$`<div class="pad-b"><${j} small options=${t.map(c=>({value:c.k,label:`${c.e} ${c.l}`}))} value=${v} onChange=${d} /></div>`}
        ${u.list.length?$`
          <${ht} key=${i+v+n.l} list=${u.list} color=${b.c} pace=${b.pace} U=${n} onOpen=${_} />
          <div class="pg-pace-sum">
            <div><span>Best</span><b>${b.pace?C(u.best.pace):(3600/u.best.pace).toFixed(1)}<small> ${b.pace?`/${n.l}`:n.speed}</small></b></div>
            ${u.change&&$`<div><span>${u.change.to<u.change.from?"Faster by":"Slower by"}</span>
              <b class=${u.change.to<u.change.from?"up":"down"}>${b.pace?C(Math.abs(u.change.from-u.change.to)):Math.abs(3600/u.change.to-3600/u.change.from).toFixed(1)}<small> ${b.pace?`/${n.l}`:n.speed}</small></b></div>`}
            <div><span>${b.l}s</span><b>${u.list.length}</b></div>
          </div>
          ${u.change&&$`<p class="pg-foot">“${u.change.to<u.change.from?"Faster":"Slower"} by” compares your latest third of sessions with your first third.</p>`}`:$`<div class="pg-empty">${t.length?"No sessions of 400 m or more in this range.":"Record a run, walk or ride to see your pace over time."}</div>`}
      </div>
    </div>`}export{Tt as openFitnessProgress};
