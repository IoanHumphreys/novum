import{b as kt}from"./c-RKWEJCQI.js";import"./c-MGHEUJM3.js";import"./c-ER3E7KIT.js";import"./c-XG55MZZ3.js";import{h as yt}from"./c-M6N4V5QE.js";import{b as Pe,c as pt,i as mt,m as $t,o as bt,p as ht,q as ft,s as Fe,u as wt}from"./c-I4BQ5F2M.js";import"./c-RWSITPUQ.js";import"./c-G3RPJA6C.js";import{c as Te,i as vt,j as je}from"./c-SIV2EWS6.js";import{a as Me,d as gt,e as De}from"./c-ETAHCEYS.js";import{a as Ee,b as Et,c as he,d as ie,e as re,f as fe,g as we}from"./c-2D3BTUQB.js";import{r as Ne}from"./c-5SFIYHNO.js";import{Q as rt,h as Ve,i as Xe,j as et,k as tt,l as nt,m as at,n as xe,o as st,p as ot,s as it}from"./c-HMICKZE2.js";import{b as dt}from"./c-FZ7FCHZU.js";import{Aa as Ie,Ba as S,Ca as lt,Da as K,H as Be,J as He,K as Ue,Ma as be,Na as ct,P as qe,Q as Ye,S as Ae,Ua as ee,W as Ge,Xa as ut,b as s,c as Se,da as Ke,e as me,ea as _e,f as n,g as ze,j as Le,k as Re,oa as Ze,pa as $e,qa as Je,ra as Qe,u as We}from"./c-ODXY7OLM.js";var Rt=ut(()=>import("./c-O3VQ3JLI.js"),"openPrivacy"),Q=16,Ct=/^[a-zA-Z0-9_.]{3,20}$/,At=/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;function Oe({step:o,total:t,dir:r,onBack:h,badge:f,children:u}){return n`<div class="wiz">
    <div class="wiz-top">
      ${h?n`<button class="icon-btn" type="button" onClick=${h} aria-label="Back">${K.left()}</button>`:n`<span class="wiz-spacer"></span>`}
      <div class="wiz-bar" role="progressbar" aria-valuemin="0" aria-valuemax=${t} aria-valuenow=${o+1}><i style="width:${(o+1)/t*100}%"></i></div>
      <span class="wiz-badge">${f||`${o+1}/${t}`}</span>
    </div>
    <div class="wiz-body ${r}" key=${o}>${u}</div>
  </div>`}function z({emoji:o,title:t,sub:r}){return n`${o&&n`<div class="wiz-emoji">${o}</div>`}<h1 class="wiz-q">${t}</h1>${r&&n`<p class="wiz-sub">${r}</p>`}`}function ce(o){let t=me();return Se(()=>{let r=setTimeout(()=>t.current?.focus({preventScroll:!0}),380);return()=>clearTimeout(r)},[o]),t}function N({inputRef:o,...t}){return n`<input class="wiz-in" ref=${o} ...${t} />`}function ue({children:o}){return o?n`<p class="wiz-err" role="alert">${o}</p>`:null}var ge=null;function Ft(){return window.turnstile?Promise.resolve(window.turnstile):(ge||(ge=new Promise((o,t)=>{let r=document.createElement("script");r.src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit",r.async=!0,r.onload=()=>o(window.turnstile),r.onerror=()=>{ge=null,t(new Error("turnstile"))},document.head.appendChild(r)})),ge)}function xt(){let o=me(),t=me({key:"",id:null,token:"",waiters:[]});return Se(()=>{let u=!1;return rt().then(async a=>{if(u||!a.turnstileSiteKey)return;t.current.key=a.turnstileSiteKey;let R=await Ft();u||!o.current||(t.current.id=R.render(o.current,{sitekey:a.turnstileSiteKey,appearance:"interaction-only",theme:"dark",callback:c=>{t.current.token=c,t.current.waiters.splice(0).forEach(P=>P(c))},"expired-callback":()=>{t.current.token=""},"error-callback":()=>{t.current.token=""}}))}).catch(()=>{}),()=>{u=!0;try{t.current.id!=null&&window.turnstile?.remove(t.current.id)}catch{}}},[]),{box:o,getToken:()=>{let u=t.current;return u.key?u.token?Promise.resolve(u.token):new Promise(a=>{u.waiters.push(a),setTimeout(()=>a(""),15e3)}):Promise.resolve("")},reset:()=>{let u=t.current;u.token="";try{u.id!=null&&window.turnstile.reset(u.id)}catch{}},peek:()=>t.current.token}}function en(){let[o,t]=s(location.hash==="#reset"?"reset":bt()?"install":"welcome");return o==="reset"?n`<${St} startReset back=${()=>{history.replaceState(null,"",location.pathname),t("welcome")}} toSignup=${()=>t("signup")} />`:o==="install"?n`<div class="auth ig-screen"><${ft} skipLabel=${$t().kind==="inapp"?"Continue here anyway":"Continue in the browser"} onSkip=${()=>{ht(),t("welcome")}} /></div>`:o==="signup"?n`<${Tt} back=${()=>t("welcome")} toLogin=${()=>t("login")} />`:o==="login"?n`<${St} back=${()=>t("welcome")} toSignup=${()=>t("signup")} />`:n`<div class="auth welcome">
    <div class="wl-sky" aria-hidden="true"><i class="o1"></i><i class="o2"></i><i class="o3"></i></div>
    <div class="wl-hero">
      <div class="wl-mark">
        <svg class="wl-ring" viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="54" /><circle class="fg" cx="60" cy="60" r="54" /></svg>
        <img src="icons/icon-192-v5.png" alt="" width="84" height="84" class="wl-logo" />
      </div>
      <h1 class="wl-name">RENUVIA</h1>
      <p class="wl-tag">${ze.map((r,h)=>n`<span>${h===ze.length-1?n`<b>${r}</b>`:r}</span>`)}</p>
    </div>
    <${Dt} />
    <div class="wl-actions">
      ${Te()&&n`<p class="add-hint">🤝 Sign up or log in and you can add <b>@${Te()}</b> as your buddy straight away.</p>`}
      <button class="btn btn-primary block big glow" onClick=${()=>{S(),t("signup")}}>Get Started. It’s Free</button>
      <button class="btn btn-plain block big" onClick=${()=>{S(),t("login")}}>I Already Have an Account</button>
      <p class="wl-fine">🔒 Private by default · Encrypted · <button type="button" class="link inline" onClick=${Rt}>Privacy</button></p>
      <${Fe} />
    </div>
  </div>`}var Mt=Date.now()-(16*864e5+4*36e5+22*6e4);function Dt(){let t=lt(1e3)-Mt,r=Math.floor(t/864e5),h=Math.floor(t%864e5/36e5),f=Math.floor(t%36e5/6e4),u=Math.floor(t%6e4/1e3),a=c=>String(c).padStart(2,"0"),R=45*t/864e5/30.4375;return n`<div class="wl-demo" aria-hidden="true">
    <div class="wd-card wd-streak">
      <div class="wd-k">💨 Vaping free</div>
      <div class="wd-time"><b>${r}</b><small>d</small> <b>${a(h)}</b><small>h</small> <b>${a(f)}</b><small>m</small> <b class="dim">${a(u)}</b><small>s</small></div>
    </div>
    <div class="wd-row">
      <div class="wd-card wd-money"><div class="wd-k">💷 Saved</div><b>£${R.toFixed(2)}</b></div>
      <div class="wd-card wd-badge"><span>🏅</span><div><b>2 weeks</b><small>unlocked</small></div></div>
    </div>
    <div class="wd-card wd-cheer"><span class="wd-av">J</span><span><b>Jamie</b> sent you 💪 <small>keep going</small></span></div>
  </div>`}var le=["name","dob","username","email","code","password"];function Tt({back:o,toLogin:t}){let[r,h]=s(0),[f,u]=s("fwd"),[a,R]=s({firstName:"",lastName:"",username:"",email:"",password:"",dob:""}),[c,P]=s(!1),[v,p]=s(""),[x,A]=s(!1),[y,q]=s(!1),[$,E]=s(""),[w,M]=s(0),[b,B]=s(""),[O,k]=s(""),[j,_]=s(!1),l=le[r],C=ce(r),L=i=>m=>{p(""),R({...a,[i]:m.target.value})},I=i=>le.indexOf(i),H=i=>{S(),p(""),u(i>r?"fwd":"back"),h(i)},te=()=>r===0?o():H(l==="password"?I("email"):r-1),D=a.username.trim().replace(/^@/,""),W=a.email.trim().toLowerCase(),ne={name:a.firstName.trim()&&a.lastName.trim(),dob:/^\d{4}-\d{2}-\d{2}$/.test(a.dob)&&$e({dob:a.dob})>=Q,username:Ct.test(D),email:At.test(W),code:$.length===6,password:a.password.length>=8&&c}[l],T=/^\d{4}-\d{2}-\d{2}$/.test(a.dob)?$e({dob:a.dob}):null,G=xt(),Z=async()=>{let i=await G.getToken(),m;try{m=await et(W,a.firstName.trim(),i)}finally{G.reset()}return m.skipped?(_(!0),!1):(M(Date.now()),E(""),!0)},J=async(i=$)=>{if(!(x||i.length!==6)){A(!0),p("");try{let m=await tt(W,i);B(m.emailToken),k(W),A(!1),S(20),H(I("password"))}catch(m){A(!1),p(m.message),E("")}}},U=(()=>{let i=a.password,m=0;return i.length>=8&&m++,i.length>=12&&m++,/[A-Z]/.test(i)&&/[a-z]/.test(i)&&m++,(/\d/.test(i)||/[^\w]/.test(i))&&m++,[null,{l:"Weak",c:"#FF453A",w:25},{l:"Okay",c:"#FF9F0A",w:50},{l:"Good",c:"#30D158",w:75},{l:"Strong",c:"#30D158",w:100}][m]})(),ae=async()=>{A(!0),p("");try{Ee(!0),await Ve({firstName:a.firstName.trim(),lastName:a.lastName.trim(),username:D,email:W,password:a.password,emailToken:b,dob:a.dob,consent:c}),S(20)}catch(i){Ee(!1),A(!1);let m=i.message.toLowerCase(),de=i.data?.needsEmailCode?I("email"):i.data?.tooYoung?I("dob"):m.includes("username")?I("username"):m.includes("email")?I("email"):-1;i.data?.needsEmailCode&&(k(""),B("")),de>=0&&(u("back"),h(de)),p(i.message)}},V=async i=>{if(i?.preventDefault(),!(!ne||x)){if(l==="code")return J();if(l==="username"){A(!0);try{if((await Xe({username:D})).username===!1){A(!1),p(`@${D} is taken. Try another.`);return}}catch(m){if(!m.offline){A(!1),p(m.message);return}}A(!1)}if(l==="email"){if(O===W||j){H(I("password"));return}A(!0);try{let m=await Z();A(!1),H(I(m?"code":"password"))}catch(m){A(!1),p(m.message)}return}if(r===le.length-1)return ae();H(r+1)}},se=j?le.length-1:le.length,X=j&&r>I("code")?r-1:r;return n`<form class="auth" onSubmit=${V} novalidate>
    <${Oe} step=${X} total=${se} dir=${f} onBack=${te}>
      ${l==="name"&&n`
        <${z} emoji="👋" title="First, what’s your name?" sub="This is how Renuvia will greet you." />
        <div class="wiz-pair">
          <${N} inputRef=${C} placeholder="First name" autocomplete="given-name" autocapitalize="words" enterkeyhint="next" maxlength="50" value=${a.firstName} onInput=${i=>{p(""),R({...a,firstName:Ie(i.target.value)})}} />
          <${N} placeholder="Last name" autocomplete="family-name" autocapitalize="words" enterkeyhint="next" maxlength="50" value=${a.lastName} onInput=${i=>{p(""),R({...a,lastName:Ie(i.target.value)})}} />
        </div>`}

      ${l==="dob"&&n`
        <${z} emoji="🎂" title="When’s your birthday?" sub=${`Renuvia is for people aged ${Q} and over. Under 18? Your profile stays private and only buddies can see it.`} />
        <${Ne} value=${a.dob} onChange=${i=>{p(""),R({...a,dob:i})}} />
        ${T!=null&&T<Q&&n`<p class="wiz-err">Sorry, Renuvia is for people aged ${Q} and over. If you want help quitting, talk to a parent, your GP or visit talktofrank.com.</p>`}`}

      ${l==="username"&&n`
        <${z} emoji="✨" title=${`Nice to meet you, ${a.firstName.trim()}. Pick a username.`} sub="You can log in with it. Letters, numbers, dots and underscores." />
        <div class="wiz-at"><span>@</span><${N} inputRef=${C} placeholder="yourname" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" enterkeyhint="next" maxlength="20" value=${a.username} onInput=${L("username")} /></div>
        ${D&&!Ct.test(D)&&n`<p class="wiz-hint">3–20 characters, no spaces.</p>`}`}

      ${l==="email"&&n`
        <${z} emoji="✉️" title="What’s your email?" sub="Used to log in. Renuvia won’t send you marketing." />
        <${N} inputRef=${C} type="email" inputmode="email" placeholder="you@example.com" autocomplete="email" autocapitalize="none" autocorrect="off" spellcheck="false" enterkeyhint="next" value=${a.email} onInput=${L("email")} />
        ${we(a.email)&&n`<button type="button" class="email-fix" onClick=${()=>{S(10),p(""),R({...a,email:we(a.email)})}}>
          Did you mean <b>${we(a.email)}</b>? <span>Use it</span></button>`}
        ${!j&&O!==W&&n`<p class="wiz-hint">We’ll email you a 6-digit code to confirm it’s you.</p>`}`}

      ${l==="code"&&n`
        <${z} emoji="📬" title="Check your email." sub=${n`We sent a 6-digit code to <b class="wiz-em">${W}</b>. It can take a minute, so check spam too.`} />
        <${fe} email=${W} />
        <${ie} inputRef=${C} value=${$} onChange=${i=>{p(""),E(i)}} onComplete=${J} />
        <${re} sentAt=${w} onResend=${async()=>{p("");try{await Z(),ee("New code sent")}catch(i){p(i.message)}}} />
        <p class="wiz-hint center">Already have a Renuvia account with this email? We’ll have emailed you to log in instead.</p>
        <button type="button" class="link center-link" onClick=${()=>H(I("email"))}>Wrong email? Change it</button>`}

      ${l==="password"&&n`
        <${z} emoji="🔒" title="Finally, create a password." sub="At least 8 characters. A short phrase is easy to remember and hard to guess." />
        <div class="wiz-pw">
          <${N} inputRef=${C} type=${y?"text":"password"} placeholder="Password" autocomplete="new-password" enterkeyhint="done" value=${a.password} onInput=${L("password")} />
          <${he} on=${y} set=${q} />
        </div>
        ${a.password&&n`<div class="pw-meter"><i style="width:${U?U.w:10}%;background:${U?U.c:"#FF453A"}"></i></div>
          <p class="wiz-hint">${a.password.length<8?`${8-a.password.length} more character${8-a.password.length===1?"":"s"}`:U?.l}</p>`}
        <label class="consent">
          <input type="checkbox" checked=${c} onChange=${i=>{S(6),P(i.target.checked)}} />
          <span class="consent-box">${K.check()}</span>
          <span>I’ve read the <button type="button" class="link inline" onClick=${i=>{i.preventDefault(),Rt()}}>privacy notice</button> and agree to Renuvia storing what I’m quitting, my check-ins and health details to run the app.</span>
        </label>
        <p class="wiz-fine">Your data is encrypted on Renuvia’s server. Export or delete everything any time in Profile.</p>`}

      <${ue}>${v}<//>
      <div class="ts-box" ref=${G.box}></div>
      <div class="wiz-actions">
        <button class="btn btn-primary block big" type="submit" disabled=${!ne||x}>
          ${x?{password:"Creating Your Account…",email:"Sending Code…",code:"Confirming…"}[l]||"Checking…":l==="password"?"Create Account":l==="code"?"Confirm":"Continue"}
        </button>
        ${l==="name"&&n`<button type="button" class="link center-link" onClick=${t}>Already have an account? Log in</button>`}
      </div>
    <//>
  </form>`}function St({back:o,toSignup:t,startReset:r=!1}){let[h,f]=s(r);return h?n`<${jt} back=${()=>f(!1)} />`:n`<${Ot} back=${o} toSignup=${t} forgot=${()=>f(!0)} />`}function jt({back:o}){let[t,r]=s(0),[h,f]=s("fwd"),[u,a]=s(""),[R,c]=s(""),[P,v]=s(""),[p,x]=s(0),[A,y]=s(""),[q,$]=s(!1),E=ce(t),w=u.trim().toLowerCase(),M=k=>{S(),y(""),f(k>t?"fwd":"back"),r(k)},b=async()=>{await nt(w),x(Date.now()),c("")},B=async k=>{if(k?.preventDefault(),!q){$(!0),y("");try{if(t===0){await b(),$(!1),M(1);return}if(t===1){$(!1),M(2);return}await at(w,R,P),S(20),ee("Password changed. You’re logged in.")}catch(j){$(!1),y(j.message),t===2&&/code/i.test(j.message)&&(f("back"),r(1),c(""))}}},O=[At.test(w),R.length===6,P.length>=8][t];return n`<form class="auth" onSubmit=${B} novalidate>
    <${Oe} step=${t} total=${3} dir=${h} onBack=${t===0?o:()=>M(t-1)} badge="Reset">
      ${t===0&&n`<${z} emoji="🔐" title="Forgot your password?" sub="Enter your account’s email and we’ll send you a code to set a new one." />
        <${N} inputRef=${E} type="email" inputmode="email" placeholder="you@example.com" autocomplete="email" autocapitalize="none" autocorrect="off" spellcheck="false" value=${u} onInput=${k=>{y(""),a(k.target.value)}} />`}
      ${t===1&&n`<${z} emoji="📬" title="Check your email." sub=${n`If there’s an account for <b class="wiz-em">${w}</b>, a 6-digit code is on its way. Check spam too.`} />
        <${fe} email=${w} />
        <${ie} inputRef=${E} value=${R} onChange=${k=>{y(""),c(k)}} onComplete=${()=>M(2)} />
        <${re} sentAt=${p} onResend=${async()=>{try{await b(),ee("New code sent")}catch(k){y(k.message)}}} />`}
      ${t===2&&n`<${z} emoji="🔒" title="Choose a new password." sub="At least 8 characters. You’ll be logged out on other devices." />
        <${N} inputRef=${E} type="password" placeholder="New password" autocomplete="new-password" value=${P} onInput=${k=>{y(""),v(k.target.value)}} />`}
      <${ue}>${A}<//>
      <div class="wiz-actions">
        <button class="btn btn-primary block big" type="submit" disabled=${!O||q}>${q?"One Moment…":["Send Code","Continue","Set Password and Log In"][t]}</button>
      </div>
    <//>
  </form>`}function Ot({back:o,toSignup:t,forgot:r}){let[h,f]=s(""),[u,a]=s(""),[R,c]=s(!1),[P,v]=s(""),[p,x]=s(!1),A=ce(0),y=xt(),q=async l=>{if(l.preventDefault(),!(!h.trim()||!u||p)){v(""),x(!0);try{let C;try{C=await xe(h.trim(),u,y.peek())}catch(L){if(!L.data?.turnstile)throw L;y.reset();let I=await y.getToken();if(!I)throw new Error("Couldn’t confirm you’re a person. Wait a moment and try again.");C=await xe(h.trim(),u,I)}finally{y.reset()}if(C.codeRequired){E({ticket:C.ticket,emailHint:C.emailHint}),B(Date.now()),M(""),x(!1),S(10);return}S(20)}catch(C){v(C.message),x(!1)}}},[$,E]=s(null),[w,M]=s(""),[b,B]=s(0),[O,k]=s(!0),j=ce($?.ticket),_=async(l=w)=>{if(!(p||l.length!==6)){v(""),x(!0);try{await st($.ticket,l,O),S(20)}catch(C){x(!1),M(""),v(C.message),C.status===401&&(E(null),a(""))}}};return $?n`<form class="auth" onSubmit=${l=>{l.preventDefault(),_()}} novalidate>
    <div class="wiz">
      <div class="wiz-top"><button class="icon-btn" type="button" onClick=${()=>{E(null),v(""),x(!1)}} aria-label="Back">${K.left()}</button></div>
      <div class="wiz-body fwd" key="code">
        <${z} emoji="📬" title="Check your email." sub=${n`To keep your account safe, we sent a 6-digit code to <b class="wiz-em">${$.emailHint}</b>. Check spam too.`} />
        <${fe} email=${$.emailHint} />
        <${ie} inputRef=${j} value=${w} onChange=${l=>{v(""),M(l)}} onComplete=${_} />
        <div class="card list remember"><div class="row">
          <span class="row-main"><span class="row-title">Remember this device</span><span class="row-sub">Skip the code here for 30 days. Your password is still needed.</span></span>
          <${ct} on=${O} label="Remember this device" onChange=${k} />
        </div></div>
        <${re} sentAt=${b} onResend=${async()=>{try{await ot($.ticket),B(Date.now()),M(""),ee("New code sent")}catch(l){v(l.message),l.status===401&&E(null)}}} />
        <${ue}>${P}<//>
        <div class="wiz-actions">
          <button class="btn btn-primary block big" type="submit" disabled=${w.length!==6||p}>${p?"Checking…":"Log in"}</button>
        </div>
      </div>
    </div>
  </form>`:n`<form class="auth" onSubmit=${q} novalidate>
    <div class="wiz">
      <div class="wiz-top"><button class="icon-btn" type="button" onClick=${o} aria-label="Back">${K.left()}</button></div>
      <div class="wiz-body fwd">
        <${z} emoji="🔑" title="Welcome back." sub="Log in with your username or email." />
        <${N} inputRef=${A} placeholder="Username or email" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" enterkeyhint="next" value=${h} onInput=${l=>{v(""),f(l.target.value)}} />
        <div class="wiz-pw mt12">
          <${N} type=${R?"text":"password"} placeholder="Password" autocomplete="current-password" enterkeyhint="go" value=${u} onInput=${l=>{v(""),a(l.target.value)}} />
          <${he} on=${R} set=${c} />
        </div>
        <div class="ts-box" ref=${y.box}></div>
        <${ue}>${P}<//>
        <div class="wiz-actions">
          <button class="btn btn-primary block big" type="submit" disabled=${!h.trim()||!u||p}>${p?"Logging in…":"Log in"}</button>
          <button type="button" class="link center-link" onClick=${r}>Forgot your password?</button>
          <button type="button" class="link center-link" onClick=${t}>New here? Create an account</button>
        </div>
      </div>
    </div>
  </form>`}var ve=["dob","height","weight","habits","details","why","train","look","ready"],zt=()=>Ue(new Date);function tn({user:o}){let t=Ae(),r=Ze(t.profile),h=!!o.dob,[f,u]=s(h?1:0),[a,R]=s("fwd"),c=ve[f],P=ce(f),[v,p]=s(t.profile.dob||o.dob||""),[x,A]=s("cm"),[y,q]=s("kg"),[$,E]=s(()=>{let e=t.profile.heightCm,g=e?e/2.54:0;return{cm:e?String(e):"",ft:e?String(Math.floor(g/12)):"",inch:e?String(Math.round(g%12)):""}}),[w,M]=s(()=>{let e=r?+r.toFixed(1):0,g=e*2.20462;return{kg:e?String(e):"",st:e?String(Math.floor(g/14)):"",lb:e?String(Math.round(g%14)):""}}),[b,B]=s(()=>t.quits.map(e=>e.kind)),[O,k]=s(()=>t.quits.find(e=>e.kind==="other")?.label||""),[j,_]=s(()=>Object.fromEntries(t.quits.map(e=>[e.kind,{start:e.start,monthly:_e(e),per:e.costPer||"month"}]))),[l,C]=s(()=>t.reasons.map(e=>e.text)),[L,I]=s(""),[H,te]=s(""),[D,W]=s(""),ne=()=>Math.random().toString(36).slice(2,8),[T,G]=s(()=>({avatar:t.social?.avatar||{style:["adventurer","big-smile","lorelei","notionists"][Math.floor(Math.random()*4)],seed:ne(),bg:["b6e3f4","c0aede","ffdfbf","c1f4c5"][Math.floor(Math.random()*4)]},banner:t.social?.banner||{style:["mesh","aurora"][Math.floor(Math.random()*2)],palette:Object.keys(Me)[Math.floor(Math.random()*Object.keys(Me).length)],seed:ne()}})),Z=x==="cm"?parseFloat($.cm):(parseFloat($.ft)||0)*30.48+(parseFloat($.inch)||0)*2.54,J=y==="kg"?parseFloat(w.kg):((parseFloat(w.st)||0)*14+(parseFloat(w.lb)||0))/2.20462,U=/^\d{4}-\d{2}-\d{2}$/.test(v),ae=U?$e({dob:v}):null,V=e=>j[e]||{start:zt(),monthly:"",per:"month"},se={dob:U&&ae>=Q,height:Z>=100&&Z<=250,weight:J>=30&&J<=300,habits:!b.includes("other")||O.trim(),details:b.every(e=>{let g=V(e);return g.start&&!Number.isNaN(He(g.start).getTime())}),why:!0,train:!0,look:!0,ready:!0}[c],X=e=>{S(),R(e>f?"fwd":"back"),u(e),window.scrollTo(0,0)},i=e=>{if(e?.preventDefault(),!!se){if(c==="habits"&&b.length===0){X(ve.indexOf("train"));return}X(f+1)}},m=()=>{if(c==="train"&&b.length===0){X(ve.indexOf("habits"));return}X(f-1)},de=e=>{if(S(),b.includes(e)){B(b.filter(g=>g!==e));return}B([...b,e]),j[e]||_({...j,[e]:{start:zt(),monthly:"",per:"month"}})},ye=(e,g)=>_({...j,[e]:{...V(e),...g}}),ke=e=>{e=e.trim(),!(!e||l.includes(e))&&(S(10),C([...l,e]),I(""))},It=()=>{S(25),Ge(e=>{e.profile.dob=v,e.profile.heightCm=Math.round(Z);let g=+J.toFixed(1);if(!r||Math.abs(r-g)>=.05){let d=Be();e.profile.weights=(e.profile.weights||[]).filter(oe=>oe.date!==d),e.profile.weights.push({date:d,kg:g})}let F=Object.fromEntries(e.quits.map(d=>[d.kind,d]));e.quits=b.map(d=>{let oe=Re(d),pe=V(d);return{best:0,resets:[],...F[d]||{},id:F[d]?.id||d,kind:d,label:d==="other"?O.trim():F[d]?.label||oe.label,emoji:F[d]?.emoji||oe.emoji,color:F[d]?.color||oe.color,start:pe.start,monthly:Ke(parseFloat(pe.monthly)||0,pe.per||"month"),costPer:pe.per||"month"}});let Y=new Set(e.reasons.map(d=>d.text));l.filter(d=>!Y.has(d)).forEach(d=>e.reasons.push({id:Ye(),text:d})),e.reasons=e.reasons.filter(d=>l.includes(d.text)),e.social={...e.social,avatar:T.avatar,banner:T.banner},e.setupDone=!0}),D&&!Ae().fitness.routines.some(e=>e.prog===D)&&kt(D,{quiet:!0}),pt()&&wt(),!o.dob&&v&&it({dob:v}).catch(()=>{}),ee(`Welcome to Renuvia, ${o.firstName} 💙`)},Nt=async()=>{te("");try{await mt(),te("on"),S(15)}catch(e){te(e.message)}},Ce=se&&c==="weight"?Je(J,Z):null,Pt=c==="why"&&l.length===0?"Skip for now":c==="habits"&&b.length===0?"Nothing, I’m here for fitness":c==="train"&&!D?"Not now":"Continue";return n`<form class="auth" onSubmit=${i} novalidate>
    <${Oe} step=${f} total=${ve.length} dir=${a} onBack=${f>(h?1:0)?m:null} badge="Day Zero">
      ${c==="dob"&&n`
        <${z} emoji="🎂" title=${`Hi ${o.firstName}. When’s your birthday?`} sub="Day Zero sets your baseline. Only you can see this." />
        <${Ne} value=${v} onChange=${p} />
        ${U&&n`<p class="wiz-big-note">${ae} years old</p>`}
        ${U&&ae<Q&&n`<${ue}>Renuvia is for ages ${Q} and up.<//>`}`}

      ${c==="height"&&n`
        <${z} emoji="📏" title="How tall are you?" />
        <div class="wiz-unit"><${be} options=${[{value:"cm",label:"cm"},{value:"ft",label:"ft & in"}]} value=${x} onChange=${A} /></div>
        ${x==="cm"?n`<div class="wiz-num"><${N} inputRef=${P} type="number" inputmode="decimal" placeholder="181" value=${$.cm} onInput=${e=>E({...$,cm:e.target.value})} /><span>cm</span></div>`:n`<div class="wiz-pair">
              <div class="wiz-num"><${N} inputRef=${P} type="number" inputmode="numeric" placeholder="5" value=${$.ft} onInput=${e=>E({...$,ft:e.target.value})} /><span>ft</span></div>
              <div class="wiz-num"><${N} type="number" inputmode="numeric" placeholder="11" value=${$.inch} onInput=${e=>E({...$,inch:e.target.value})} /><span>in</span></div></div>`}`}

      ${c==="weight"&&n`
        <${z} emoji="⚖️" title="And your weight?" sub="Used for BMI and to track changes over time." />
        <div class="wiz-unit"><${be} options=${[{value:"kg",label:"kg"},{value:"st",label:"st & lb"}]} value=${y} onChange=${q} /></div>
        ${y==="kg"?n`<div class="wiz-num"><${N} inputRef=${P} type="number" inputmode="decimal" step="0.1" placeholder="70.2" value=${w.kg} onInput=${e=>M({...w,kg:e.target.value})} /><span>kg</span></div>`:n`<div class="wiz-pair">
              <div class="wiz-num"><${N} inputRef=${P} type="number" inputmode="numeric" placeholder="11" value=${w.st} onInput=${e=>M({...w,st:e.target.value})} /><span>st</span></div>
              <div class="wiz-num"><${N} type="number" inputmode="decimal" placeholder="1" value=${w.lb} onInput=${e=>M({...w,lb:e.target.value})} /><span>lb</span></div></div>`}
        ${Ce&&n`<p class="wiz-big-note">BMI ${Ce.toFixed(1)} · ${Qe(Ce).label}</p>`}`}

      ${c==="habits"&&n`
        <${z} emoji="🚪" title="What are you leaving behind?" sub="Pick everything you’re quitting. Each gets its own counter, milestones and money tracker." />
        <div class="pick-grid">
          ${Le.map(e=>n`<button type="button" class="pick ${b.includes(e.kind)?"on":""}" style="--c:${e.color}" onClick=${()=>de(e.kind)} aria-pressed=${b.includes(e.kind)}>
            <span class="pick-e">${e.emoji}</span><span class="pick-l">${e.label}</span><span class="pick-tick">${K.check()}</span>
          </button>`)}
        </div>
        ${b.includes("other")&&n`<${N} class="wiz-in mt12" placeholder="What is it? e.g. Social media" maxlength="24" value=${O} onInput=${e=>k(e.target.value)} />`}`}

      ${c==="details"&&n`
        <${z} emoji="🗓️" title="When did you stop?" sub="The last time you used it. Quitting soon? Pick the date and Renuvia counts down to it." />
        ${b.map(e=>{let g=Re(e),F=V(e);return n`<div class="card dz-q" key=${e}>
            <div class="dz-q-h"><span class="row-ic" style="background:${g.color}">${g.emoji}</span><b>${e==="other"?O:g.label}</b></div>
            <label class="dz-f"><span>Quit</span><input type="datetime-local" value=${F.start} onInput=${Y=>ye(e,{start:Y.target.value})} /></label>
            <div class="dz-per"><${be} small options=${[{value:"week",label:"Per week"},{value:"month",label:"Per month"}]} value=${F.per||"month"}
              onChange=${Y=>{let d=parseFloat(F.monthly)||0;ye(e,{per:Y,monthly:d&&Y!==(F.per||"month")?String(Math.round((Y==="week"?d/(52/12):d*(52/12))*100)/100):F.monthly})}} /></div>
            <label class="dz-f"><span>Cost per ${F.per==="week"?"week":"month"}</span><span class="dz-money">£<input type="number" inputmode="decimal" placeholder="0" value=${F.monthly} onInput=${Y=>ye(e,{monthly:Y.target.value})} /></span></label>
            ${parseFloat(F.monthly)>0&&n`<p class="dz-save">${qe(parseFloat(F.monthly)*(F.per==="week"?52:12),0)} a year back in your pocket</p>`}
          </div>`})}`}

      ${c==="why"&&n`
        <${z} emoji="💙" title="Why are you doing this?" sub="In your own words. Renuvia shows these when cravings hit." />
        <div class="wiz-add">
          <${N} inputRef=${P} placeholder="I’m doing this because…" maxlength="140" enterkeyhint="done" value=${L} onInput=${e=>I(e.target.value)}
            onKeyDown=${e=>{e.key==="Enter"&&(e.preventDefault(),ke(L))}} />
          <button type="button" class="btn btn-primary sm" disabled=${!L.trim()} onClick=${()=>ke(L)}>Add</button>
        </div>
        ${l.length>0&&n`<div class="card list mt12">${l.map(e=>n`<div class="row pop" key=${e}>
          <span class="row-main"><span class="row-title">${e}</span></span>
          <button type="button" class="icon-btn muted" aria-label="Remove" onClick=${()=>C(l.filter(g=>g!==e))}>${K.trash()}</button></div>`)}</div>`}
        <div class="chip-row dz-ideas">${We.filter(e=>!l.includes(e)).slice(0,5).map(e=>n`<button type="button" class="chip big" onClick=${()=>ke(e)}>+ ${e}</button>`)}</div>`}

      ${c==="train"&&n`
        <${z} emoji="🏋️" title=${b.length?"Want to train too?":"Let’s get you training."} sub="Pick a starter plan and it’ll be waiting in Fitness. You can change it, or build your own, any time." />
        <div class="dz-plans">
          ${yt.map(e=>n`<button type="button" key=${e.id} class="card dz-plan ${D===e.id?"on":""}" aria-pressed=${D===e.id} onClick=${()=>{S(),W(D===e.id?"":e.id)}}>
            <span class="row-ic tinted dz-plan-ic" style=${`--c:${e.color}`}>${dt({icon:e.icon})?.s()}</span><span class="row-main"><b>${e.name}</b><small>${e.level} · ${e.days} · ${e.eq}</small></span><span class="pick-tick">${K.check()}</span>
          </button>`)}
        </div>`}

      ${c==="look"&&n`
        <${z} emoji="🎨" title="Make it yours." sub="Pick a cartoon avatar and a banner. Only your buddies see your profile unless you make it public later." />
        <div class="ep-top dz-look">
          <button type="button" class="ep-banner" aria-label="Change banner" onClick=${()=>De(T.banner,e=>G({...T,banner:e}))}><${gt} b=${T.banner} /><span class="ph-banner-edit">🎨</span></button>
          <button type="button" class="ep-av" aria-label="Change avatar" onClick=${()=>je(T.avatar,e=>G({...T,avatar:e}))}><${vt} a=${T.avatar} name=${o.firstName} size=${104} /></button>
          <div class="dz-look-name">${o.firstName} ${o.lastName}<span>@${o.username}</span></div>
        </div>
        <div class="dz-look-btns">
          <button type="button" class="btn btn-tinted" onClick=${()=>je(T.avatar,e=>G({...T,avatar:e}))}>Change Avatar</button>
          <button type="button" class="btn btn-tinted" onClick=${()=>De(T.banner,e=>G({...T,banner:e}))}>Change Banner</button>
        </div>`}

      ${c==="ready"&&n`
        <div class="dz-ready">
          <div class="ready-ring"><span>✓</span></div>
          <h1 class="wiz-q center">You’re set, ${o.firstName}.</h1>
          <p class="wiz-sub center">${b.length?`Tracking ${b.length} ${b.length===1?"thing":"things"}. Every hour from here counts.`:`${D?"Your training plan is waiting in Fitness.":"Head to Fitness to start your first workout."}`}</p>
        </div>
        <div class="card list">
          <div class="row"><span class="row-ic" style="background:#FF453A">🔔</span>
            <span class="row-main"><span class="row-title">Reminders and milestones</span>
              <span class="row-sub">${H==="on"?"On. You’re all set.":H||(Pe()?"A nudge when you hit milestones and at check-in time.":"Add Renuvia to your Home Screen first, then turn these on in Profile.")}</span></span>
            ${Pe()&&H!=="on"&&n`<button type="button" class="btn btn-tinted sm" onClick=${Nt}>Turn on</button>`}
          </div>
        </div>
        <${Fe} />`}

      <div class="wiz-actions">
        ${c==="ready"?n`<button type="button" class="btn btn-primary block big glow" onClick=${It}>Start My New Standard</button>`:n`<button type="submit" class="btn btn-primary block big" disabled=${!se}>${Pt}</button>`}
      </div>
    <//>
  </form>`}export{en as AuthScreen,ie as CodeInput,tn as DayZero,he as EyeButton,Q as MIN_AGE,re as Resend,Et as consumeNewSignup};
