import{c as D}from"./c-YJQ2UKYE.js";import{Ba as $,H as v,Ha as C,Ka as E,Ma as F,O as k,P as A,W as w,b as g,c as x,e as S,f as l,i as b,m as y,sa as M}from"./c-ZWYCWOD3.js";var Y=864e5,W=t=>String(t).padStart(2,"0"),L=new Date(2027,0,1);function G(t){if(t<1){let n=Math.max(1,Math.ceil(t*24));return`${n} hr${n===1?"":"s"}`}let o=Math.ceil(t);return`${o} day${o===1?"":"s"}`}var H={1:"1 day",3:"3 days",7:"1 wk",14:"2 wks",30:"1 mo",90:"3 mo",100:"100 d",182:"6 mo",365:"1 yr"},J=t=>t<1?`${Math.max(1,Math.ceil(t*24))}h`:`${Math.ceil(t)}d`;function q(t){let o=b.find(e=>e.days>t),n=[...b].reverse().find(e=>e.days<=t),r=n?n.days:0;return{next:o,prev:n,pct:o?(t-r)/(o.days-r):1}}var K=()=>D()?.user?.firstName||"",B={Appetite:"🍽️",Blood:"🩸",Body:"💪",Brain:"🧠",Breathing:"🌬️",Circulation:"🩸",Dreams:"💭",Energy:"⚡",Fitness:"🏃",Head:"🧠",Heart:"❤️",Liver:"🩺","Long term":"🌱",Lungs:"🫁",Mind:"🧘",Mood:"😊",Safety:"🛡️",Senses:"👃","Sleep & mood":"😴",Sleep:"😴",Stomach:"🍽️"},U=t=>B[t]||"✨";function j(t,o){let n=y(t)||[],r=n.filter(e=>e.h<=o);return{current:r[r.length-1],next:n.find(e=>e.h>o)}}var z=t=>t.period==="2027"?M(t).start<L?"Until end of 2027":"All of 2027":`By ${k(t.end)}`,Q=t=>({habit:t.perWeek>=7?"Daily habit":`${t.perWeek}× a week`,numeric:"Target",milestone:"Milestone",quit:"Stay quit"})[t.type];function X(t,o=v()){$(12),w(n=>{let r=n.goals.find(s=>s.id===t);if(!r)return;let e=new Set(r.ticks||[]);e.has(o)?e.delete(o):e.add(o),r.ticks=[...e].sort()})}function Z({title:t,text:o,confirm:n,danger:r=!0,onConfirm:e}){C(s=>l`
    <${E} title=${t} right=${l`<button class="link" onClick=${s}>Cancel</button>`} />
    <div class="sheet-body">
      <p class="confirm-text">${o}</p>
      <button class="btn ${r?"btn-danger":"btn-primary"} block" onClick=${()=>{$(15),e(),s()}}>${n}</button>
      <button class="btn btn-plain block" onClick=${s}>Cancel</button>
    </div>`)}function V({value:t,per:o="month",onValue:n,onPer:r,label:e="Cost"}){let s=parseFloat(t)||0,p=o==="week"?s*52:s*12;return l`<div class="cost-field">
    <label class="field"><span class="field-l">${e}</span><span class="field-c"><span class="cost-pound">£</span><input type="number" inputmode="decimal" step="any" placeholder="0" value=${t} onInput=${c=>n(c.target.value)} /></span></label>
    <div class="cost-per"><${F} small options=${[{value:"week",label:"Per week"},{value:"month",label:"Per month"}]} value=${o} onChange=${c=>{c!==o&&s&&n(String(Math.round((c==="week"?s/(52/12):s*(52/12))*100)/100)),r(c)}} /></div>
    ${s>0&&l`<p class="cost-year">${A(p,0)} a year back in your pocket</p>`}
  </div>`}function tt({value:t,onSave:o}){let[n,r]=g(t),e=S(),s=S(t),p=c=>{clearTimeout(e.current),c!==s.current&&(s.current=c,o(c))};return x(()=>()=>clearTimeout(e.current),[]),l`<textarea class="note" rows="3" placeholder="Triggers, wins, how the day went…" value=${n}
    onInput=${c=>{let d=c.target.value;r(d),clearTimeout(e.current),e.current=setTimeout(()=>p(d),500)}}
    onBlur=${c=>p(c.target.value)}></textarea>`}var et=["Bad","Poor","OK","Good","Great"],ot=["#FF453A","#FF9F0A","#C9A85C","#30D158","#5AC8FA"],N=["January","February","March","April","May","June","July","August","September","October","November","December"];function nt({value:t,onChange:o}){let[n,r,e]=t?t.split("-"):["","",""],s=new Date().getFullYear(),p=Array.from({length:90},(a,i)=>s-10-i),c=n&&r?new Date(+n,+r,0).getDate():31,d=(a,i,u)=>{if(a&&i&&u){let h=new Date(+a,+i,0).getDate();o(`${a}-${i}-${String(Math.min(+u,h)).padStart(2,"0")}`)}else o(`${a||""}-${i||""}-${u||""}`)},f=(a,i,u,h,T)=>l`<label class="dob-f ${T} ${i?"set":""}">
    <span class="dob-l">${a}</span>
    <select value=${i} onChange=${m=>{$(4),h(m.target.value)}}>
      <option value="" disabled selected=${!i}>${a}</option>
      ${u.map(m=>l`<option value=${m.v}>${m.t}</option>`)}
    </select>
    <span class="dob-v">${i?u.find(m=>m.v===i)?.t:"–"}</span>
  </label>`;return l`<div class="dob">
    ${f("Day",e,Array.from({length:c},(a,i)=>({v:String(i+1).padStart(2,"0"),t:String(i+1)})),a=>d(n,r,a),"dob-d")}
    ${f("Month",r,N.map((a,i)=>({v:String(i+1).padStart(2,"0"),t:a})),a=>d(n,a,e),"dob-m")}
    ${f("Year",n,p.map(a=>({v:String(a),t:String(a)})),a=>d(a,r,e),"dob-y")}
  </div>`}export{Y as a,W as b,L as c,G as d,H as e,J as f,q as g,K as h,U as i,j,z as k,Q as l,X as m,Z as n,V as o,tt as p,et as q,ot as r,nt as s};
