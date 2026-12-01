/* novum-v103 */
import{c as S}from"./c-UVROAWS6.js";import{c as D}from"./c-2W4QR3YS.js";import{Ba as f,H as k,Ha as B,Ka as E,Ma as L,O as M,P as w,W as A,b as x,c as y,e as g,f as l,i as b,m as v,sa as C}from"./c-4BVFBXAY.js";var W=864e5,J=e=>String(e).padStart(2,"0"),I=new Date(2027,0,1);function U(e){if(e<1){let n=Math.max(1,Math.ceil(e*24));return`${n} hr${n===1?"":"s"}`}let o=Math.ceil(e);return`${o} day${o===1?"":"s"}`}var z={1:"1 day",3:"3 days",7:"1 wk",14:"2 wks",30:"1 mo",90:"3 mo",100:"100 d",182:"6 mo",365:"1 yr"},K=e=>e<1?`${Math.max(1,Math.ceil(e*24))}h`:`${Math.ceil(e)}d`;function Q(e){let o=b.find(t=>t.days>e),n=[...b].reverse().find(t=>t.days<=e),r=n?n.days:0;return{next:o,prev:n,pct:o?(e-r)/(o.days-r):1}}var j=()=>D()?.user?.firstName||"";function X(e,o){let n=v(e)||[],r=n.filter(t=>t.h<=o);return{current:r[r.length-1],next:n.find(t=>t.h>o)}}var Z=e=>e.period==="2027"?C(e).start<I?"Until end of 2027":"All of 2027":`By ${M(e.end)}`,V=e=>({habit:e.perWeek>=7?"Daily habit":`${e.perWeek}× a week`,numeric:"Target",milestone:"Milestone",quit:"Stay quit"})[e.type];function ee(e,o=k()){f(12),A(n=>{let r=n.goals.find(s=>s.id===e);if(!r)return;let t=new Set(r.ticks||[]);t.has(o)?t.delete(o):t.add(o),r.ticks=[...t].sort()})}function te({title:e,text:o,confirm:n,danger:r=!0,onConfirm:t}){B(s=>l`
    <${E} title=${e} right=${l`<button class="link" onClick=${s}>Cancel</button>`} />
    <div class="sheet-body">
      <p class="confirm-text">${o}</p>
      <button class="btn ${r?"btn-danger":"btn-primary"} block" onClick=${()=>{f(15),t(),s()}}>${n}</button>
      <button class="btn btn-plain block" onClick=${s}>Cancel</button>
    </div>`)}function oe({value:e,per:o="month",onValue:n,onPer:r,label:t="Cost"}){let s=parseFloat(e)||0,p=o==="week"?s*52:s*12;return l`<div class="cost-field">
    <label class="field"><span class="field-l">${t}</span><span class="field-c"><span class="cost-pound">£</span><input type="number" inputmode="decimal" step="any" placeholder="0" value=${e} onInput=${i=>n(i.target.value)} /></span></label>
    <div class="cost-per"><${L} small options=${[{value:"week",label:"Per week"},{value:"month",label:"Per month"}]} value=${o} onChange=${i=>{i!==o&&s&&n(String(Math.round((i==="week"?s/(52/12):s*(52/12))*100)/100)),r(i)}} /></div>
    ${s>0&&l`<p class="cost-year">${w(p,0)} a year back in your pocket</p>`}
  </div>`}function ne({value:e,onSave:o}){let[n,r]=x(e),t=g(),s=g(e),p=i=>{clearTimeout(t.current),i!==s.current&&(s.current=i,o(i))};return y(()=>()=>clearTimeout(t.current),[]),l`<textarea class="note" rows="3" placeholder="Triggers, wins, how the day went…" value=${n}
    onInput=${i=>{let d=i.target.value;r(d),clearTimeout(t.current),t.current=setTimeout(()=>p(d),500)}}
    onBlur=${i=>p(i.target.value)}></textarea>`}var re=["Bad","Poor","OK","Good","Great"],ae=["#FF453A","#FF9F0A","#C9A85C","#30D158","#5AC8FA"],T=["January","February","March","April","May","June","July","August","September","October","November","December"];function se({value:e,onChange:o}){let[n,r,t]=e?e.split("-"):["","",""],s=new Date().getFullYear(),p=Array.from({length:90},(a,c)=>s-10-c),i=n&&r?new Date(+n,+r,0).getDate():31,d=(a,c,u)=>{if(a&&c&&u){let $=new Date(+a,+c,0).getDate();o(`${a}-${c}-${String(Math.min(+u,$)).padStart(2,"0")}`)}else o(`${a||""}-${c||""}-${u||""}`)},h=(a,c,u,$,F)=>l`<label class="dob-f ${F} ${c?"set":""}">
    <span class="dob-l">${a}</span>
    <select value=${c} onChange=${m=>{f(4),$(m.target.value)}}>
      <option value="" disabled selected=${!c}>${a}</option>
      ${u.map(m=>l`<option value=${m.v}>${m.t}</option>`)}
    </select>
    <span class="dob-v">${c?u.find(m=>m.v===c)?.t:"–"}</span>
  </label>`;return l`<div class="dob">
    ${h("Day",t,Array.from({length:i},(a,c)=>({v:String(c+1).padStart(2,"0"),t:String(c+1)})),a=>d(n,r,a),"dob-d")}
    ${h("Month",r,T.map((a,c)=>({v:String(c+1).padStart(2,"0"),t:a})),a=>d(n,a,t),"dob-m")}
    ${h("Year",n,p.map(a=>({v:String(a),t:String(a)})),a=>d(a,r,t),"dob-y")}
  </div>`}var N=["M8 16.6q4-3.6 8 0","M8.6 16q3.4-1.8 6.8 0","M8.6 15.4h6.8","M8.6 14.4q3.4 2.6 6.8 0","M8 13.8q4 4.6 8 0"];function ce({level:e}){return l`<svg class="ci-face" viewBox="0 0 24 24" aria-hidden="true">
    <circle class="cf-head" cx="12" cy="12" r="9" />
    <circle class="cf-eye" cx="9" cy="10" r="1.2" /><circle class="cf-eye" cx="15" cy="10" r="1.2" />
    <path class="cf-mouth" d=${N[e-1]} />
  </svg>`}var O={vape:"wind",weed:"leaf",cigarettes:"cigarette-off",alcohol:"wine-off",gambling:"shield-check",snus:"shield-check",energy:"zap",other:"sparkles"},ie=({q:e})=>l`<${S} g=${{icon:O[e?.kind]||"sparkles"}} />`,_={Appetite:"utensils",Blood:"heart-pulse",Body:"dumbbell",Brain:"brain",Breathing:"wind",Circulation:"heart-pulse",Dreams:"moon",Energy:"zap",Fitness:"footprints",Head:"brain",Heart:"heart",Liver:"shield-check","Long term":"sprout",Lungs:"wind",Mind:"brain",Mood:"smile",Safety:"shield-check",Senses:"sparkles","Sleep & mood":"bed",Sleep:"bed",Stomach:"utensils"},le=({area:e})=>l`<${S} g=${{icon:_[e]||"sprout"}} />`;export{W as a,J as b,I as c,U as d,z as e,K as f,Q as g,j as h,X as i,Z as j,V as k,ee as l,te as m,oe as n,ne as o,re as p,ae as q,se as r,ce as s,ie as t,le as u};
