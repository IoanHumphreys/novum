/* novum-v100 */
import{c as D}from"./c-7WVGBOCX.js";import{Ba as f,H as v,Ha as C,Ka as F,Ma as T,O as M,P as k,W as w,b,c as g,e as S,f as l,i as x,m as y,sa as A}from"./c-EVZ4OUSL.js";var Y=864e5,H=t=>String(t).padStart(2,"0"),B=new Date(2027,0,1);function W(t){if(t<1){let n=Math.max(1,Math.ceil(t*24));return`${n} hr${n===1?"":"s"}`}let o=Math.ceil(t);return`${o} day${o===1?"":"s"}`}var G={1:"1 day",3:"3 days",7:"1 wk",14:"2 wks",30:"1 mo",90:"3 mo",100:"100 d",182:"6 mo",365:"1 yr"},J=t=>t<1?`${Math.max(1,Math.ceil(t*24))}h`:`${Math.ceil(t)}d`;function K(t){let o=x.find(e=>e.days>t),n=[...x].reverse().find(e=>e.days<=t),r=n?n.days:0;return{next:o,prev:n,pct:o?(t-r)/(o.days-r):1}}var U=()=>D()?.user?.firstName||"",L={Appetite:"🍽️",Blood:"🩸",Body:"💪",Brain:"🧠",Breathing:"🌬️",Circulation:"🩸",Dreams:"💭",Energy:"⚡",Fitness:"🏃",Head:"🧠",Heart:"❤️",Liver:"🩺","Long term":"🌱",Lungs:"🫁",Mind:"🧘",Mood:"😊",Safety:"🛡️",Senses:"👃","Sleep & mood":"😴",Sleep:"😴",Stomach:"🍽️"},j=t=>L[t]||"✨";function z(t,o){let n=y(t)||[],r=n.filter(e=>e.h<=o);return{current:r[r.length-1],next:n.find(e=>e.h>o)}}var Q=t=>t.period==="2027"?A(t).start<B?"Until end of 2027":"All of 2027":`By ${M(t.end)}`,X=t=>({habit:t.perWeek>=7?"Daily habit":`${t.perWeek}× a week`,numeric:"Target",milestone:"Milestone",quit:"Stay quit"})[t.type];function Z(t,o=v()){f(12),w(n=>{let r=n.goals.find(s=>s.id===t);if(!r)return;let e=new Set(r.ticks||[]);e.has(o)?e.delete(o):e.add(o),r.ticks=[...e].sort()})}function V({title:t,text:o,confirm:n,danger:r=!0,onConfirm:e}){C(s=>l`
    <${F} title=${t} right=${l`<button class="link" onClick=${s}>Cancel</button>`} />
    <div class="sheet-body">
      <p class="confirm-text">${o}</p>
      <button class="btn ${r?"btn-danger":"btn-primary"} block" onClick=${()=>{f(15),e(),s()}}>${n}</button>
      <button class="btn btn-plain block" onClick=${s}>Cancel</button>
    </div>`)}function tt({value:t,per:o="month",onValue:n,onPer:r,label:e="Cost"}){let s=parseFloat(t)||0,p=o==="week"?s*52:s*12;return l`<div class="cost-field">
    <label class="field"><span class="field-l">${e}</span><span class="field-c"><span class="cost-pound">£</span><input type="number" inputmode="decimal" step="any" placeholder="0" value=${t} onInput=${i=>n(i.target.value)} /></span></label>
    <div class="cost-per"><${T} small options=${[{value:"week",label:"Per week"},{value:"month",label:"Per month"}]} value=${o} onChange=${i=>{i!==o&&s&&n(String(Math.round((i==="week"?s/(52/12):s*(52/12))*100)/100)),r(i)}} /></div>
    ${s>0&&l`<p class="cost-year">${k(p,0)} a year back in your pocket</p>`}
  </div>`}function et({value:t,onSave:o}){let[n,r]=b(t),e=S(),s=S(t),p=i=>{clearTimeout(e.current),i!==s.current&&(s.current=i,o(i))};return g(()=>()=>clearTimeout(e.current),[]),l`<textarea class="note" rows="3" placeholder="Triggers, wins, how the day went…" value=${n}
    onInput=${i=>{let d=i.target.value;r(d),clearTimeout(e.current),e.current=setTimeout(()=>p(d),500)}}
    onBlur=${i=>p(i.target.value)}></textarea>`}var ot=["Bad","Poor","OK","Good","Great"],nt=["#FF453A","#FF9F0A","#C9A85C","#30D158","#5AC8FA"],N=["January","February","March","April","May","June","July","August","September","October","November","December"];function rt({value:t,onChange:o}){let[n,r,e]=t?t.split("-"):["","",""],s=new Date().getFullYear(),p=Array.from({length:90},(a,c)=>s-10-c),i=n&&r?new Date(+n,+r,0).getDate():31,d=(a,c,u)=>{if(a&&c&&u){let h=new Date(+a,+c,0).getDate();o(`${a}-${c}-${String(Math.min(+u,h)).padStart(2,"0")}`)}else o(`${a||""}-${c||""}-${u||""}`)},$=(a,c,u,h,E)=>l`<label class="dob-f ${E} ${c?"set":""}">
    <span class="dob-l">${a}</span>
    <select value=${c} onChange=${m=>{f(4),h(m.target.value)}}>
      <option value="" disabled selected=${!c}>${a}</option>
      ${u.map(m=>l`<option value=${m.v}>${m.t}</option>`)}
    </select>
    <span class="dob-v">${c?u.find(m=>m.v===c)?.t:"–"}</span>
  </label>`;return l`<div class="dob">
    ${$("Day",e,Array.from({length:i},(a,c)=>({v:String(c+1).padStart(2,"0"),t:String(c+1)})),a=>d(n,r,a),"dob-d")}
    ${$("Month",r,N.map((a,c)=>({v:String(c+1).padStart(2,"0"),t:a})),a=>d(n,a,e),"dob-m")}
    ${$("Year",n,p.map(a=>({v:String(a),t:String(a)})),a=>d(a,r,e),"dob-y")}
  </div>`}var I=["M8 16.6q4-3.6 8 0","M8.6 16q3.4-1.8 6.8 0","M8.6 15.4h6.8","M8.6 14.4q3.4 2.6 6.8 0","M8 13.8q4 4.6 8 0"];function at({level:t}){return l`<svg class="ci-face" viewBox="0 0 24 24" aria-hidden="true">
    <circle class="cf-head" cx="12" cy="12" r="9" />
    <circle class="cf-eye" cx="9" cy="10" r="1.2" /><circle class="cf-eye" cx="15" cy="10" r="1.2" />
    <path class="cf-mouth" d=${I[t-1]} />
  </svg>`}export{Y as a,H as b,B as c,W as d,G as e,J as f,K as g,U as h,j as i,z as j,Q as k,X as l,Z as m,V as n,tt as o,et as p,ot as q,nt as r,rt as s,at as t};
