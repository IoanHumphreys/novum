/*r1*/
import{d as S}from"./c-HD6RGJRL.js";import{D as E,G as g,H as P,Ha as v,Ja as Y,K as T,L as B,M as L,Na as F,P as O,Qa as I,R as y,Ua as m,V as f,Va as C,_a as k,b as D,f as o,s as b}from"./c-3EOO2NLC.js";var K=864e5,N=s=>P(s).toLocaleDateString("en-GB",{weekday:"short",day:"numeric",month:"short"});function R(){v(),F(s=>o`<${G} close=${s} />`,{tall:!0})}function G({close:s}){let[t,i]=D(y()),a=()=>i(y()),c=g(),n=t.events.filter(l=>l.date>=c&&!l.outcome).sort((l,e)=>l.date.localeCompare(e.date)),u=b.filter(l=>t.plans[l]);return o`
    <${I} title="Plan ahead" right=${o`<button class="link b" onClick=${s}>Done</button>`} />
    <div class="sheet-body">
      <p class="muted center sheet-intro">Deciding what you’ll do <i>before</i> a craving hits makes you far more likely to stick to it.</p>
      <${m} header="Tough days coming up" footer="Renuvia reminds you the evening before and on the morning, then asks how it went.">
        ${n.map(l=>o`<${C} key=${l.id} icon=${S("ui:calendar")} iconBg="#FF9F0A" title=${l.title} detail=${l.date===c?"Today":N(l.date)} chevron
          onClick=${()=>A(l,a)} />`)}
        <${C} icon=${Y.plus()} iconBg="#FF9F0A" title="Add a tough day" chevron onClick=${()=>A(null,a)} />
      <//>
      <${m} header="If-then plans" footer="When you use Craving SOS and say what set it off, your plan shows straight away.">
        ${u.map(l=>o`<${C} key=${l} icon=${S("ui:compass")} iconBg="#5E5CE6" title=${`If: ${l.toLowerCase()}`} sub=${`Then: ${t.plans[l]}`} chevron onClick=${()=>M(l,a)} />`)}
        ${b.filter(l=>!t.plans[l]).length>0&&o`<div class="plan-add">
          <span class="plan-add-k">Add a plan for…</span>
          <div class="chip-row">${b.filter(l=>!t.plans[l]).map(l=>o`<button key=${l} class="chip" style="--c:#5E5CE6" onClick=${()=>M(l,a)}>${l}</button>`)}</div>
        </div>`}
      <//>
    </div>`}function M(s,t){F(i=>o`<${W} trigger=${s} close=${()=>{i(),t?.()}} />`)}function W({trigger:s,close:t}){let[i,a]=D(y().plans[s]||""),c=()=>{v(12),f(n=>{n.plans={...n.plans},i.trim()?n.plans[s]=i.trim().slice(0,120):delete n.plans[s]}),k(i.trim()?"Plan saved":"Plan removed"),t()};return o`
    <${I} title=${`If: ${s.toLowerCase()}`} left=${o`<button class="link" onClick=${t}>Cancel</button>`} right=${o`<button class="link b" onClick=${c}>Save</button>`} />
    <div class="sheet-body">
      <${m} header="Then I’ll…">
        <textarea class="note" rows="2" maxlength="120" placeholder="e.g. go for a 10-minute walk" value=${i} onInput=${n=>a(n.target.value)}></textarea>
      <//>
      <${m} header="Ideas">
        <div class="chip-row">${(E[s]||E.Other).map(n=>o`<button key=${n} class="chip ${i===n?"on":""}" style="--c:#5E5CE6" onClick=${()=>{v(),a(n)}}>${n}</button>`)}</div>
      <//>
      ${y().plans[s]&&o`<button class="btn btn-plain danger block" onClick=${()=>{a(""),f(n=>{n.plans={...n.plans},delete n.plans[s]}),k("Plan removed"),t()}}>Remove This Plan</button>`}
    </div>`}function A(s,t){F(i=>o`<${q} ev=${s} close=${()=>{i(),t?.()}} />`,{tall:!0})}function q({ev:s,close:t}){let i=!!s?.id,[a,c]=D(s||{title:"",emoji:"🎉",date:g(T(new Date,1)),trigger:"",plan:""}),n=r=>p=>c({...a,[r]:p.target.value}),u=a.title.trim()&&a.date,l=()=>{if(!u)return;v(12);let r={...a,title:a.title.trim().slice(0,40),plan:(a.plan||"").trim().slice(0,160)};f(p=>{i?p.events=p.events.map($=>$.id===s.id?{...$,...r}:$):p.events=[...p.events,{...r,id:O(),outcome:null}]}),k(i?"Saved":"Added. You’ll get a reminder the evening before"),t()},e=a.trigger?E[a.trigger]||[]:[],d=a.trigger&&y().plans[a.trigger];return o`
    <${I} title=${i?"Tough day":"Add a tough day"} left=${o`<button class="link" onClick=${t}>Cancel</button>`} right=${o`<button class="link b" disabled=${!u} onClick=${l}>Save</button>`} />
    <div class="sheet-body">
      <${m} header="What’s happening?">
        <div class="ev-title">
          <input placeholder="e.g. Jake’s party" maxlength="40" value=${a.title} onInput=${n("title")} /></div>
      <//>
      <${m} header="When?">
        <label class="field"><span class="field-l">Date</span><span class="field-c"><input type="date" min=${g()} value=${a.date} onInput=${n("date")} /></span></label>
      <//>
      <${m} header="What might set you off?">
        <div class="chip-row">${b.map(r=>o`<button key=${r} class="chip ${a.trigger===r?"on":""}" style="--c:#FF9F0A" onClick=${()=>{v(),c({...a,trigger:a.trigger===r?"":r})}}>${r}</button>`)}</div>
      <//>
      <${m} header="My plan" footer=${d&&!a.plan?o`Your if-then plan for ${a.trigger.toLowerCase()}: <b>${d}</b>. <button class="link sm" onClick=${()=>c({...a,plan:d})}>Use it</button>`:"Shown on the day and in your reminder."}>
        <textarea class="note" rows="3" maxlength="160" placeholder="e.g. Leave by 11, stick to soft drinks, text Amy if it gets hard" value=${a.plan} onInput=${n("plan")}></textarea>
        ${e.length>0&&o`<div class="chip-row pad-chips">${e.map(r=>o`<button key=${r} class="chip" style="--c:#FF9F0A" onClick=${()=>{v(),c({...a,plan:a.plan?`${a.plan.replace(/[.\s]*$/,"")}. ${r}`:r})}}>＋ ${r}</button>`)}</div>`}
      <//>
      ${i&&o`<button class="btn btn-plain danger block" onClick=${()=>{f(r=>{r.events=r.events.filter(p=>p.id!==s.id)}),k("Removed"),t()}}>Delete</button>`}
    </div>`}function z({s}){let t=g(),i=g(T(new Date,-3)),a=g(T(new Date,14)),c=s.events.filter(e=>!e.outcome&&e.date<t&&e.date>=i),n=s.events.filter(e=>!e.outcome&&e.date===t),u=s.events.filter(e=>!e.outcome&&e.date>t&&e.date<=a).sort((e,d)=>e.date.localeCompare(d.date));if(!c.length&&!n.length&&!u.length)return null;let l=(e,d)=>{v(d==="quit"?20:10),f(r=>{r.events=r.events.map(p=>p.id===e.id?{...p,outcome:d}:p)}),k(d==="quit"?`You got through ${e.title}. That’s huge.`:"Thanks for being honest. Next time, adjust the plan.")};return o`<section class="group">
    <div class="group-h-row"><h2 class="group-h">Plan ahead</h2><button class="link sm" onClick=${R}>See all</button></div>
    <div class="stack">
      ${c.map(e=>o`<div class="card ev-card ask" key=${e.id}>
        <div class="ev-top"><span class="ev-e">${S("ui:calendar")}</span><span class="row-main"><b>How did ${e.title} go?</b><small>${N(e.date)}</small></span></div>
        <div class="act-btns"><button class="btn btn-primary sm" onClick=${()=>l(e,"quit")}>Stayed Quit</button><button class="btn btn-plain sm" onClick=${()=>l(e,"slip")}>I Slipped</button></div>
      </div>`)}
      ${n.map(e=>o`<button class="card ev-card today tap" key=${e.id} onClick=${()=>A(e)}>
        <div class="ev-top"><span class="ev-e">${S("ui:calendar")}</span><span class="row-main"><span class="ev-k">Today</span><b>${e.title}</b></span></div>
        ${e.plan?o`<p class="ev-plan"><span>Your plan</span>${e.plan}</p>`:o`<p class="ev-plan empty">No plan yet. Tap to add one.</p>`}
      </button>`)}
      ${u.length>0&&o`<div class="card list">${u.map(e=>{let d=B(new Date,P(e.date));return o`<${C} key=${e.id} icon=${S("ui:calendar")} iconBg="#FF9F0A" title=${e.title} detail=${d===1?"Tomorrow":`in ${d} days`} chevron onClick=${()=>A(e)} />`})}</div>`}
    </div>
  </section>`}function X({s,picked:t,onPick:i}){let a=t.map(n=>s.plans[n]&&{t:n,p:s.plans[n]}).filter(Boolean)[0],c=[...b].sort((n,u)=>(s.plans[u]?1:0)-(s.plans[n]?1:0));return o`<div class="sos-plan">
    <div class="sos-plan-k">What set it off?</div>
    <div class="sos-plan-chips">${c.map(n=>o`<button key=${n} class="chip sm ${t.includes(n)?"on":""} ${s.plans[n]?"has":""}" style="--c:#5E5CE6" onClick=${()=>{v(),i(n)}}>${n}</button>`)}</div>
    ${a?o`<div class="card sos-plan-card" key=${a.t}><span class="spc-k">Your plan for ${a.t.toLowerCase()}</span><b>${a.p}</b></div>`:t.length>0?o`<button class="link sm sos-plan-add" onClick=${()=>M(t[0])}>No plan for ${t[0].toLowerCase()} yet. Make one for next time</button>`:null}
  </div>`}var x=s=>{let t=[...s].sort((a,c)=>a-c),i=t.length;return i?i%2?t[(i-1)/2]:(t[i/2-1]+t[i/2])/2:null},w=s=>s<60?`${Math.max(1,Math.round(s))} sec`:`${Math.round(s/60)} min`;function _(s,t=Date.now()){let i=s.cravings.filter(e=>e.t<=t),a=i.filter(e=>e.beaten),c=a.filter(e=>e.secs>5),n=L(new Date(t)).getTime(),u=Array.from({length:8},(e,d)=>{let r=n-(7-d)*7*K,p=r+7*K,$=i.filter(h=>h.t>=r&&h.t<p);return{from:r,n:$.length,secs:x($.filter(h=>h.beaten&&h.secs>5).map(h=>h.secs))}}),l=null;if(c.length>=6){let e=Math.floor(c.length/3),d=[...c].sort(($,h)=>$.t-h.t),r=x(d.slice(0,e).map($=>$.secs)),p=x(d.slice(-e).map($=>$.secs));l={from:r,to:p}}return{total:i.length,beaten:a.length,typical:x(c.map(e=>e.secs)),weeks:u,trend:l}}function Z({s}){let t=_(s);if(!t.total)return null;let i=Math.max(1,...t.weeks.map(n=>n.n)),a=Math.round(t.beaten/t.total*100),c=t.trend&&t.trend.to<t.trend.from*.85?`Your cravings are getting shorter: from about ${w(t.trend.from)} to ${w(t.trend.to)}.`:t.trend&&t.trend.to>t.trend.from*1.15?`Cravings have been lasting a bit longer lately (${w(t.trend.to)}). Tough patches pass. Keep using SOS.`:t.typical?`Most of your cravings pass in about ${w(t.typical)}. You only ever have to outlast this one.`:"Use Craving SOS when one hits to see how long they last.";return o`<section class="group">
    <h2 class="group-h">Craving SOS</h2>
    <div class="card pad cstats">
      <div class="cs-tiles">
        <div><b>${t.typical?w(t.typical):"–"}</b><span>typical craving</span></div>
        <div><b>${t.beaten}<small>/${t.total}</small></b><span>beaten (${a}%)</span></div>
      </div>
      <div class="cs-chart" aria-label="Cravings per week, last 8 weeks">
        ${t.weeks.map((n,u)=>o`<div class="cs-col" key=${u}>
          <span class="cs-n">${n.n||""}</span>
          <span class="cs-bar" style=${`height:${n.n/i*100}%`}></span>
          <span class="cs-d">${u===7?"Now":new Date(n.from).toLocaleDateString("en-GB",{day:"numeric",month:"short"}).replace(" "," ")}</span>
        </div>`)}
      </div>
      <p class="insight">${c}</p>
      <p class="tiny muted">Cravings per week from Craving SOS. Typical time is from opening SOS to tapping “I beat it”.</p>
    </div>
  </section>`}export{R as a,M as b,A as c,z as d,X as e,_ as f,Z as g};
