/*r1*/
import{b as At}from"./c-E3MJYCXR.js";import"./c-Z37PEN33.js";import"./c-LWPL4XVR.js";import"./c-XIHWAPU3.js";import{h as zt}from"./c-DFK4MEQ7.js";import"./c-V4AGP7TB.js";import{b as Pe,c as gt,i as wt,m as Me,o as De,p as vt,q as yt,s as Te,u as kt}from"./c-ZDOEM7PA.js";import"./c-7J7BTAUH.js";import{a as Fe,b as Tt,c as fe,d as re,e as le,f as ge,g as we}from"./c-SGCQ3UHU.js";import"./c-YMRKX7ZS.js";import"./c-DDDKF6DS.js";import{c as Oe,m as Ct,n as We}from"./c-BMNA7ATQ.js";import{a as je,d as St,e as Le}from"./c-427CF2XU.js";import"./c-IUZDRVQ7.js";import{r as Ee,t as ft}from"./c-65DLM475.js";import"./c-XMI7YKR4.js";import{R as ut,h as tt,i as nt,j as at,k as st,l as ot,m as it,n as xe,p as rt,q as lt,t as ct}from"./c-T3QVEWKF.js";import"./c-AKEHWRIX.js";import{b as bt,d as Ne,e as ht}from"./c-HUXIUMHP.js";import{Aa as y,Ba as dt,Ca as _,G as He,I as Ye,J as Ge,La as he,Ma as pt,O as Ke,P as _e,R as Re,Ta as ee,V as Ze,Va as mt,Wa as $t,b as o,c as ie,ca as Ve,da as Qe,e as $e,f as t,g as ze,j as qe,k as Ae,na as Je,oa as be,pa as Xe,qa as et,u as Ue,za as Ie}from"./c-FJ3BFPOT.js";import"./c-SANQD2RH.js";var Nt=$t(()=>import("./c-2CU2522G.js"),"openPrivacy"),Q=16,Rt=/^[a-zA-Z0-9_.]{3,20}$/,Et=/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;function Be({step:i,total:n,dir:a,onBack:c,badge:h,children:k}){return t`<div class="wiz">
    <div class="wiz-top">
      ${c?t`<button class="icon-btn" type="button" onClick=${c} aria-label="Back">${_.left()}</button>`:t`<span class="wiz-spacer"></span>`}
      <div class="wiz-bar" role="progressbar" aria-valuemin="0" aria-valuemax=${n} aria-valuenow=${i+1}><i style="width:${(i+1)/n*100}%"></i></div>
      <span class="wiz-badge">${h||`${i+1}/${n}`}</span>
    </div>
    <div class="wiz-body ${a}" key=${i}>${k}</div>
  </div>`}function A({emoji:i,title:n,sub:a}){return t`${i&&t`<div class="wiz-emoji">${ht(i)}</div>`}<h1 class="wiz-q">${n}</h1>${a&&t`<p class="wiz-sub">${a}</p>`}`}function ue(i){let n=$e();return ie(()=>{let a=setTimeout(()=>n.current?.focus({preventScroll:!0}),380);return()=>clearTimeout(a)},[i]),n}function E({inputRef:i,...n}){return t`<input class="wiz-in" ref=${i} ...${n} />`}function de({children:i}){return i?t`<p class="wiz-err" role="alert">${i}</p>`:null}var ve=null;function jt(){return window.turnstile?Promise.resolve(window.turnstile):(ve||(ve=new Promise((i,n)=>{let a=document.createElement("script");a.src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit",a.async=!0,a.onload=()=>i(window.turnstile),a.onerror=()=>{ve=null,n(new Error("turnstile"))},document.head.appendChild(a)})),ve)}function Pt(i){let n=$e(),a=$e({key:"",id:null,token:"",waiters:[]});return ie(()=>{let s=!1;return ut().then(async $=>{if(s||!$.turnstileSiteKey)return;a.current.key=$.turnstileSiteKey;let u=await jt();s||!n.current||(a.current.id=u.render(n.current,{sitekey:$.turnstileSiteKey,action:i,appearance:"interaction-only",theme:"dark",callback:x=>{a.current.token=x,a.current.waiters.splice(0).forEach(w=>w(x))},"expired-callback":()=>{a.current.token=""},"error-callback":()=>{a.current.token=""}}))}).catch(()=>{}),()=>{s=!0;try{a.current.id!=null&&window.turnstile?.remove(a.current.id)}catch{}}},[]),{box:n,getToken:()=>{let s=a.current;return s.key?s.token?Promise.resolve(s.token):new Promise($=>{s.waiters.push($),setTimeout(()=>$(""),15e3)}):Promise.resolve("")},reset:()=>{let s=a.current;s.token="";try{s.id!=null&&window.turnstile.reset(s.id)}catch{}},peek:()=>a.current.token}}var Lt=mt(()=>import("./c-J6Z4ZKX7.js"),"Landing",()=>t`<div class="boot">RENUVIA</div>`);function Ot(i){ie(()=>{if(!i)return;let n=document.querySelector("meta[name=viewport]"),a=n?.getAttribute("content");return n?.setAttribute("content","width=device-width, initial-scale=1, viewport-fit=cover"),()=>{a&&n.setAttribute("content",a)}},[i])}function rn(){let i=Me().kind!=="installed",n=i?"landing":"welcome",[a,c]=o(location.hash==="#reset"?"reset":i?"landing":De()?"install":"welcome"),[h,k]=o("welcome");Ot(a==="landing"),ie(()=>{window.scrollTo(0,0)},[a]);let s=()=>{y(),De()?(k("signup"),c("install")):c("signup")};return a==="landing"?t`<${Lt} onStart=${s} onSignIn=${()=>{y(),c("login")}} />`:a==="reset"?t`<${xt} startReset back=${()=>{history.replaceState(null,"",location.pathname),c(n)}} toSignup=${()=>c("signup")} />`:a==="install"?t`<div class="auth ig-screen"><${yt} skipLabel=${Me().kind==="inapp"?"Continue here anyway":"Continue in the browser"} onSkip=${()=>{vt(),c(h)}} /></div>`:a==="signup"?t`<${qt} back=${()=>c(n)} toLogin=${()=>c("login")} />`:a==="login"?t`<${xt} back=${()=>c(n)} toSignup=${()=>c("signup")} />`:t`<div class="auth welcome">
    <div class="wl-sky" aria-hidden="true"><i class="o1"></i><i class="o2"></i><i class="o3"></i></div>
    <div class="wl-hero">
      <div class="wl-mark">
        <svg class="wl-ring" viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="54" /><circle class="fg" cx="60" cy="60" r="54" /></svg>
        <img src="icons/icon-192-v5.png" alt="" width="84" height="84" class="wl-logo" />
      </div>
      <h1 class="wl-name">RENUVIA</h1>
      <p class="wl-tag">${ze.map(($,u)=>t`<span>${u===ze.length-1?t`<b>${$}</b>`:$}</span>`)}</p>
    </div>
    <${Bt} />
    <div class="wl-actions">
      ${Oe()&&t`<p class="add-hint">Sign up or log in and you can add <b>@${Oe()}</b> as your buddy straight away.</p>`}
      <button class="btn btn-primary block big glow" onClick=${()=>{y(),c("signup")}}>Get Started. It’s Free</button>
      <button class="btn btn-plain block big" onClick=${()=>{y(),c("login")}}>I Already Have an Account</button>
      <p class="wl-fine">Private by default · Encrypted · <button type="button" class="link inline" onClick=${Nt}>Privacy</button></p>
      <${Te} />
    </div>
  </div>`}var Wt=Date.now()-(16*864e5+4*36e5+22*6e4);function Bt(){let n=dt(1e3)-Wt,a=Math.floor(n/864e5),c=Math.floor(n%864e5/36e5),h=Math.floor(n%36e5/6e4),k=Math.floor(n%6e4/1e3),s=u=>String(u).padStart(2,"0"),$=45*n/864e5/30.4375;return t`<div class="wl-demo" aria-hidden="true">
    <div class="wd-card wd-streak">
      <div class="wd-k">Vaping free</div>
      <div class="wd-time"><b>${a}</b><small>d</small> <b>${s(c)}</b><small>h</small> <b>${s(h)}</b><small>m</small> <b class="dim">${s(k)}</b><small>s</small></div>
    </div>
    <div class="wd-row">
      <div class="wd-card wd-money"><div class="wd-k">Saved</div><b>£${$.toFixed(2)}</b></div>
      <div class="wd-card wd-badge"><span>${Ne("ui:medal")}</span><div><b>2 weeks</b><small>unlocked</small></div></div>
    </div>
    <div class="wd-card wd-cheer"><span class="wd-av">J</span><span><b>Jamie</b> sent you <small>keep going</small></span></div>
  </div>`}var ce=["name","dob","username","email","code","password"];function qt({back:i,toLogin:n}){let[a,c]=o(0),[h,k]=o("fwd"),[s,$]=o({firstName:"",lastName:"",username:"",email:"",password:"",dob:""}),[u,x]=o(!1),[w,p]=o(""),[I,R]=o(!1),[S,H]=o(!1),[b,P]=o(""),[v,M]=o(0),[f,B]=o(""),[L,C]=o(""),[j,Z]=o(!1),l=ce[a],z=ue(a),O=r=>m=>{p(""),$({...s,[r]:m.target.value})},N=r=>ce.indexOf(r),q=r=>{y(),p(""),k(r>a?"fwd":"back"),c(r)},te=()=>a===0?i():q(l==="password"?N("email"):a-1),D=s.username.trim().replace(/^@/,""),W=s.email.trim().toLowerCase(),ne={name:s.firstName.trim()&&s.lastName.trim(),dob:/^\d{4}-\d{2}-\d{2}$/.test(s.dob)&&be({dob:s.dob})>=Q,username:Rt.test(D),email:Et.test(W),code:b.length===6,password:s.password.length>=8&&u}[l],T=/^\d{4}-\d{2}-\d{2}$/.test(s.dob)?be({dob:s.dob}):null,K=Pt("signup"),Y=async()=>{let r=await K.getToken(),m;try{m=await at(W,s.firstName.trim(),r)}finally{K.reset()}return m.skipped?(Z(!0),!1):(M(Date.now()),P(""),!0)},V=async(r=b)=>{if(!(I||r.length!==6)){R(!0),p("");try{let m=await st(W,r);B(m.emailToken),C(W),R(!1),y(20),q(N("password"))}catch(m){R(!1),p(m.message),P("")}}},U=(()=>{let r=s.password,m=0;return r.length>=8&&m++,r.length>=12&&m++,/[A-Z]/.test(r)&&/[a-z]/.test(r)&&m++,(/\d/.test(r)||/[^\w]/.test(r))&&m++,[null,{l:"Weak",c:"#FF453A",w:25},{l:"Okay",c:"#FF9F0A",w:50},{l:"Good",c:"#30D158",w:75},{l:"Strong",c:"#30D158",w:100}][m]})(),ae=async()=>{R(!0),p("");try{Fe(!0),await tt({firstName:s.firstName.trim(),lastName:s.lastName.trim(),username:D,email:W,password:s.password,emailToken:f,dob:s.dob,consent:u}),y(20)}catch(r){Fe(!1),R(!1);let m=r.message.toLowerCase(),pe=r.data?.needsEmailCode?N("email"):r.data?.tooYoung?N("dob"):m.includes("username")?N("username"):m.includes("email")?N("email"):-1;r.data?.needsEmailCode&&(C(""),B("")),pe>=0&&(k("back"),c(pe)),p(r.message)}},J=async r=>{if(r?.preventDefault(),!(!ne||I)){if(l==="code")return V();if(l==="username"){R(!0);try{if((await nt({username:D})).username===!1){R(!1),p(`@${D} is taken. Try another.`);return}}catch(m){if(!m.offline){R(!1),p(m.message);return}}R(!1)}if(l==="email"){if(L===W||j){q(N("password"));return}R(!0);try{let m=await Y();R(!1),q(N(m?"code":"password"))}catch(m){R(!1),p(m.message)}return}if(a===ce.length-1)return ae();q(a+1)}},se=j?ce.length-1:ce.length,X=j&&a>N("code")?a-1:a;return t`<form class="auth" onSubmit=${J} novalidate>
    <${Be} step=${X} total=${se} dir=${h} onBack=${te}>
      ${l==="name"&&t`
        <${A} emoji="👋" title="First, what’s your name?" sub="This is how Renuvia will greet you." />
        <div class="wiz-pair">
          <${E} inputRef=${z} placeholder="First name" autocomplete="given-name" autocapitalize="words" enterkeyhint="next" maxlength="50" value=${s.firstName} onInput=${r=>{p(""),$({...s,firstName:Ie(r.target.value)})}} />
          <${E} placeholder="Last name" autocomplete="family-name" autocapitalize="words" enterkeyhint="next" maxlength="50" value=${s.lastName} onInput=${r=>{p(""),$({...s,lastName:Ie(r.target.value)})}} />
        </div>`}

      ${l==="dob"&&t`
        <${A} emoji="🎂" title="When’s your birthday?" sub=${`Renuvia is for people aged ${Q} and over. Under 18? Your profile stays private and only buddies can see it.`} />
        <${Ee} value=${s.dob} onChange=${r=>{p(""),$({...s,dob:r})}} />
        ${T!=null&&T<Q&&t`<p class="wiz-err">Sorry, Renuvia is for people aged ${Q} and over. If you want help quitting, talk to a parent, your GP or visit talktofrank.com.</p>`}`}

      ${l==="username"&&t`
        <${A} emoji="✨" title=${`Nice to meet you, ${s.firstName.trim()}. Pick a username.`} sub="You can log in with it. Letters, numbers, dots and underscores." />
        <div class="wiz-at"><span>@</span><${E} inputRef=${z} placeholder="yourname" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" enterkeyhint="next" maxlength="20" value=${s.username} onInput=${O("username")} /></div>
        ${D&&!Rt.test(D)&&t`<p class="wiz-hint">3–20 characters, no spaces.</p>`}`}

      ${l==="email"&&t`
        <${A} emoji="✉️" title="What’s your email?" sub="Used to log in. Renuvia won’t send you marketing." />
        <${E} inputRef=${z} type="email" inputmode="email" placeholder="you@example.com" autocomplete="email" autocapitalize="none" autocorrect="off" spellcheck="false" enterkeyhint="next" value=${s.email} onInput=${O("email")} />
        ${we(s.email)&&t`<button type="button" class="email-fix" onClick=${()=>{y(10),p(""),$({...s,email:we(s.email)})}}>
          Did you mean <b>${we(s.email)}</b>? <span>Use it</span></button>`}
        ${!j&&L!==W&&t`<p class="wiz-hint">We’ll email you a 6-digit code to confirm it’s you.</p>`}`}

      ${l==="code"&&t`
        <${A} emoji="📬" title="Check your email." sub=${t`We sent a 6-digit code to <b class="wiz-em">${W}</b>. It can take a minute, so check spam too.`} />
        <${ge} email=${W} />
        <${re} inputRef=${z} value=${b} onChange=${r=>{p(""),P(r)}} onComplete=${V} />
        <${le} sentAt=${v} onResend=${async()=>{p("");try{await Y(),ee("New code sent")}catch(r){p(r.message)}}} />
        <p class="wiz-hint center">Already have a Renuvia account with this email? We’ll have emailed you to log in instead.</p>
        <button type="button" class="link center-link" onClick=${()=>q(N("email"))}>Wrong email? Change it</button>`}

      ${l==="password"&&t`
        <${A} emoji="🔒" title="Finally, create a password." sub="At least 8 characters. A short phrase is easy to remember and hard to guess." />
        <div class="wiz-pw">
          <${E} inputRef=${z} type=${S?"text":"password"} placeholder="Password" autocomplete="new-password" enterkeyhint="done" value=${s.password} onInput=${O("password")} />
          <${fe} on=${S} set=${H} />
        </div>
        ${s.password&&t`<div class="pw-meter"><i style="width:${U?U.w:10}%;background:${U?U.c:"#FF453A"}"></i></div>
          <p class="wiz-hint">${s.password.length<8?`${8-s.password.length} more character${8-s.password.length===1?"":"s"}`:U?.l}</p>`}
        <label class="consent">
          <input type="checkbox" checked=${u} onChange=${r=>{y(6),x(r.target.checked)}} />
          <span class="consent-box">${_.check()}</span>
          <span>I’ve read the <button type="button" class="link inline" onClick=${r=>{r.preventDefault(),Nt()}}>privacy notice</button> and agree to Renuvia storing what I’m quitting, my check-ins and health details to run the app.</span>
        </label>
        <p class="wiz-fine">Your data is encrypted on Renuvia’s server. Export or delete everything any time in Profile.</p>`}

      <${de}>${w}<//>
      <div class="ts-box" ref=${K.box}></div>
      <div class="wiz-actions">
        <button class="btn btn-primary block big" type="submit" disabled=${!ne||I}>
          ${I?{password:"Creating Your Account…",email:"Sending Code…",code:"Confirming…"}[l]||"Checking…":l==="password"?"Create Account":l==="code"?"Confirm":"Continue"}
        </button>
        ${l==="name"&&t`<button type="button" class="link center-link" onClick=${n}>Already have an account? Log in</button>`}
      </div>
    <//>
  </form>`}function xt({back:i,toSignup:n,startReset:a=!1}){let[c,h]=o(a);return c?t`<${Ut} back=${()=>h(!1)} />`:t`<${Ht} back=${i} toSignup=${n} forgot=${()=>h(!0)} />`}function Ut({back:i}){let[n,a]=o(0),[c,h]=o("fwd"),[k,s]=o(""),[$,u]=o(""),[x,w]=o(""),[p,I]=o(0),[R,S]=o(""),[H,b]=o(!1),P=ue(n),v=k.trim().toLowerCase(),M=C=>{y(),S(""),h(C>n?"fwd":"back"),a(C)},f=async()=>{await ot(v),I(Date.now()),u("")},B=async C=>{if(C?.preventDefault(),!H){b(!0),S("");try{if(n===0){await f(),b(!1),M(1);return}if(n===1){b(!1),M(2);return}await it(v,$,x),y(20),ee("Password changed. You’re logged in.")}catch(j){b(!1),S(j.message),n===2&&/code/i.test(j.message)&&(h("back"),a(1),u(""))}}},L=[Et.test(v),$.length===6,x.length>=8][n];return t`<form class="auth" onSubmit=${B} novalidate>
    <${Be} step=${n} total=${3} dir=${c} onBack=${n===0?i:()=>M(n-1)} badge="Reset">
      ${n===0&&t`<${A} emoji="🔐" title="Forgot your password?" sub="Enter your account’s email and we’ll send you a code to set a new one." />
        <${E} inputRef=${P} type="email" inputmode="email" placeholder="you@example.com" autocomplete="email" autocapitalize="none" autocorrect="off" spellcheck="false" value=${k} onInput=${C=>{S(""),s(C.target.value)}} />`}
      ${n===1&&t`<${A} emoji="📬" title="Check your email." sub=${t`If there’s an account for <b class="wiz-em">${v}</b>, a 6-digit code is on its way. Check spam too.`} />
        <${ge} email=${v} />
        <${re} inputRef=${P} value=${$} onChange=${C=>{S(""),u(C)}} onComplete=${()=>M(2)} />
        <${le} sentAt=${p} onResend=${async()=>{try{await f(),ee("New code sent")}catch(C){S(C.message)}}} />`}
      ${n===2&&t`<${A} emoji="🔒" title="Choose a new password." sub="At least 8 characters. You’ll be logged out on other devices." />
        <${E} inputRef=${P} type="password" placeholder="New password" autocomplete="new-password" value=${x} onInput=${C=>{S(""),w(C.target.value)}} />`}
      <${de}>${R}<//>
      <div class="wiz-actions">
        <button class="btn btn-primary block big" type="submit" disabled=${!L||H}>${H?"One Moment…":["Send Code","Continue","Set Password and Log In"][n]}</button>
      </div>
    <//>
  </form>`}function Ht({back:i,toSignup:n,forgot:a}){let[c,h]=o(""),[k,s]=o(""),[$,u]=o(!1),[x,w]=o(""),[p,I]=o(!1),R=ue(0),S=Pt("login"),H=async l=>{if(l.preventDefault(),!(!c.trim()||!k||p)){w(""),I(!0);try{let z;try{z=await xe(c.trim(),k,S.peek())}catch(O){if(!O.data?.turnstile)throw O;S.reset();let N=await S.getToken();if(!N)throw new Error("Couldn’t confirm you’re a person. Wait a moment and try again.");z=await xe(c.trim(),k,N)}finally{S.reset()}if(z.codeRequired){P({ticket:z.ticket,emailHint:z.emailHint}),B(Date.now()),M(""),I(!1),y(10);return}y(20)}catch(z){w(z.message),I(!1)}}},[b,P]=o(null),[v,M]=o(""),[f,B]=o(0),[L,C]=o(!0),j=ue(b?.ticket),Z=async(l=v)=>{if(!(p||l.length!==6)){w(""),I(!0);try{await rt(b.ticket,l,L),y(20)}catch(z){I(!1),M(""),w(z.message),z.status===401&&(P(null),s(""))}}};return b?t`<form class="auth" onSubmit=${l=>{l.preventDefault(),Z()}} novalidate>
    <div class="wiz">
      <div class="wiz-top"><button class="icon-btn" type="button" onClick=${()=>{P(null),w(""),I(!1)}} aria-label="Back">${_.left()}</button></div>
      <div class="wiz-body fwd" key="code">
        <${A} emoji="📬" title="Check your email." sub=${t`To keep your account safe, we sent a 6-digit code to <b class="wiz-em">${b.emailHint}</b>. Check spam too.`} />
        <${ge} email=${b.emailHint} />
        <${re} inputRef=${j} value=${v} onChange=${l=>{w(""),M(l)}} onComplete=${Z} />
        <div class="card list remember"><div class="row">
          <span class="row-main"><span class="row-title">Remember this device</span><span class="row-sub">Skip the code here for 30 days. Your password is still needed.</span></span>
          <${pt} on=${L} label="Remember this device" onChange=${C} />
        </div></div>
        <${le} sentAt=${f} onResend=${async()=>{try{await lt(b.ticket),B(Date.now()),M(""),ee("New code sent")}catch(l){w(l.message),l.status===401&&P(null)}}} />
        <${de}>${x}<//>
        <div class="wiz-actions">
          <button class="btn btn-primary block big" type="submit" disabled=${v.length!==6||p}>${p?"Checking…":"Log in"}</button>
        </div>
      </div>
    </div>
  </form>`:t`<form class="auth" onSubmit=${H} novalidate>
    <div class="wiz">
      <div class="wiz-top"><button class="icon-btn" type="button" onClick=${i} aria-label="Back">${_.left()}</button></div>
      <div class="wiz-body fwd">
        <${A} emoji="🔑" title="Welcome back." sub="Log in with your username or email." />
        <${E} inputRef=${R} placeholder="Username or email" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" enterkeyhint="next" value=${c} onInput=${l=>{w(""),h(l.target.value)}} />
        <div class="wiz-pw mt12">
          <${E} type=${$?"text":"password"} placeholder="Password" autocomplete="current-password" enterkeyhint="go" value=${k} onInput=${l=>{w(""),s(l.target.value)}} />
          <${fe} on=${$} set=${u} />
        </div>
        <div class="ts-box" ref=${S.box}></div>
        <${de}>${x}<//>
        <div class="wiz-actions">
          <button class="btn btn-primary block big" type="submit" disabled=${!c.trim()||!k||p}>${p?"Logging in…":"Log in"}</button>
          <button type="button" class="link center-link" onClick=${a}>Forgot your password?</button>
          <button type="button" class="link center-link" onClick=${n}>New here? Create an account</button>
        </div>
      </div>
    </div>
  </form>`}var ye=["dob","habits","details","ready"],It=()=>Ge(new Date);function ln({user:i}){let n=Re(),a=Je(n.profile),c=!!i.dob,[h,k]=o(c?1:0),[s,$]=o("fwd"),u=ye[h],x=ue(h),[w,p]=o(n.profile.dob||i.dob||""),[I,R]=o("cm"),[S,H]=o("kg"),[b,P]=o(()=>{let e=n.profile.heightCm,g=e?e/2.54:0;return{cm:e?String(e):"",ft:e?String(Math.floor(g/12)):"",inch:e?String(Math.round(g%12)):""}}),[v,M]=o(()=>{let e=a?+a.toFixed(1):0,g=e*2.20462;return{kg:e?String(e):"",st:e?String(Math.floor(g/14)):"",lb:e?String(Math.round(g%14)):""}}),[f,B]=o(()=>n.quits.map(e=>e.kind)),[L,C]=o(()=>n.quits.find(e=>e.kind==="other")?.label||""),[j,Z]=o(()=>Object.fromEntries(n.quits.map(e=>[e.kind,{start:e.start,monthly:Qe(e),per:e.costPer||"month"}]))),[l,z]=o(()=>n.reasons.map(e=>e.text)),[O,N]=o(""),[q,te]=o(""),[D,W]=o(""),ne=()=>Math.random().toString(36).slice(2,8),[T,K]=o(()=>({avatar:n.social?.avatar||{style:["adventurer","big-smile","lorelei","notionists"][Math.floor(Math.random()*4)],seed:ne(),bg:["b6e3f4","c0aede","ffdfbf","c1f4c5"][Math.floor(Math.random()*4)]},banner:n.social?.banner||{style:["mesh","aurora"][Math.floor(Math.random()*2)],palette:Object.keys(je)[Math.floor(Math.random()*Object.keys(je).length)],seed:ne()}})),Y=I==="cm"?parseFloat(b.cm):(parseFloat(b.ft)||0)*30.48+(parseFloat(b.inch)||0)*2.54,V=S==="kg"?parseFloat(v.kg):((parseFloat(v.st)||0)*14+(parseFloat(v.lb)||0))/2.20462,U=/^\d{4}-\d{2}-\d{2}$/.test(w),ae=U?be({dob:w}):null,J=e=>j[e]||{start:It(),monthly:"",per:"month"},se={dob:U&&ae>=Q,height:Y>=100&&Y<=250,weight:V>=30&&V<=300,habits:!f.includes("other")||L.trim(),details:f.every(e=>{let g=J(e);return g.start&&!Number.isNaN(Ye(g.start).getTime())}),why:!0,train:!0,look:!0,ready:!0}[u],X=e=>{y(),$(e>h?"fwd":"back"),k(e),window.scrollTo(0,0)},r=e=>{if(e?.preventDefault(),!!se){if(u==="habits"&&f.length===0){X(ye.indexOf("ready"));return}X(h+1)}},m=()=>{if(u==="ready"&&f.length===0){X(ye.indexOf("habits"));return}X(h-1)},pe=e=>{if(y(),f.includes(e)){B(f.filter(g=>g!==e));return}B([...f,e]),j[e]||Z({...j,[e]:{start:It(),monthly:"",per:"month"}})},ke=(e,g)=>Z({...j,[e]:{...J(e),...g}}),Se=e=>{e=e.trim(),!(!e||l.includes(e))&&(y(10),z([...l,e]),N(""))},Ft=()=>{y(25),Ze(e=>{e.profile.dob=w,Y>=100&&Y<=250&&(e.profile.heightCm=Math.round(Y));let g=+V.toFixed(1);if(g>=30&&g<=300&&(!a||Math.abs(a-g)>=.05)){let d=He();e.profile.weights=(e.profile.weights||[]).filter(oe=>oe.date!==d),e.profile.weights.push({date:d,kg:g})}let F=Object.fromEntries(e.quits.map(d=>[d.kind,d]));e.quits=f.map(d=>{let oe=Ae(d),me=J(d);return{best:0,resets:[],...F[d]||{},id:F[d]?.id||d,kind:d,label:d==="other"?L.trim():F[d]?.label||oe.label,emoji:F[d]?.emoji||oe.emoji,color:F[d]?.color||oe.color,start:me.start,monthly:Ve(parseFloat(me.monthly)||0,me.per||"month"),costPer:me.per||"month"}});let G=new Set(e.reasons.map(d=>d.text));l.filter(d=>!G.has(d)).forEach(d=>e.reasons.push({id:_e(),text:d})),e.reasons=e.reasons.filter(d=>l.includes(d.text)),e.social={...e.social,avatar:T.avatar,banner:T.banner},e.setupDone=!0,e.setupShort=!0}),D&&!Re().fitness.routines.some(e=>e.prog===D)&&At(D,{quiet:!0}),gt()&&kt(),!i.dob&&w&&ct({dob:w}).catch(()=>{}),ee(`Welcome to Renuvia, ${i.firstName}`)},Mt=async()=>{te("");try{await wt(),te("on"),y(15)}catch(e){te(e.message)}},Ce=se&&u==="weight"?Xe(V,Y):null,Dt=u==="why"&&l.length===0?"Skip for now":u==="habits"&&f.length===0?"Nothing, I’m here for fitness":u==="train"&&!D?"Not now":"Continue";return t`<form class="auth" onSubmit=${r} novalidate>
    <${Be} step=${h} total=${ye.length} dir=${s} onBack=${h>(c?1:0)?m:null} badge="Day Zero">
      ${u==="dob"&&t`
        <${A} emoji="🎂" title=${`Hi ${i.firstName}. When’s your birthday?`} sub="Day Zero sets your baseline. Only you can see this." />
        <${Ee} value=${w} onChange=${p} />
        ${U&&t`<p class="wiz-big-note">${ae} years old</p>`}
        ${U&&ae<Q&&t`<${de}>Renuvia is for ages ${Q} and up.<//>`}`}

      ${u==="height"&&t`
        <${A} emoji="📏" title="How tall are you?" />
        <div class="wiz-unit"><${he} options=${[{value:"cm",label:"cm"},{value:"ft",label:"ft & in"}]} value=${I} onChange=${R} /></div>
        ${I==="cm"?t`<div class="wiz-num"><${E} inputRef=${x} type="number" inputmode="decimal" placeholder="181" value=${b.cm} onInput=${e=>P({...b,cm:e.target.value})} /><span>cm</span></div>`:t`<div class="wiz-pair">
              <div class="wiz-num"><${E} inputRef=${x} type="number" inputmode="numeric" placeholder="5" value=${b.ft} onInput=${e=>P({...b,ft:e.target.value})} /><span>ft</span></div>
              <div class="wiz-num"><${E} type="number" inputmode="numeric" placeholder="11" value=${b.inch} onInput=${e=>P({...b,inch:e.target.value})} /><span>in</span></div></div>`}`}

      ${u==="weight"&&t`
        <${A} emoji="⚖️" title="And your weight?" sub="Used for BMI and to track changes over time." />
        <div class="wiz-unit"><${he} options=${[{value:"kg",label:"kg"},{value:"st",label:"st & lb"}]} value=${S} onChange=${H} /></div>
        ${S==="kg"?t`<div class="wiz-num"><${E} inputRef=${x} type="number" inputmode="decimal" step="0.1" placeholder="70.2" value=${v.kg} onInput=${e=>M({...v,kg:e.target.value})} /><span>kg</span></div>`:t`<div class="wiz-pair">
              <div class="wiz-num"><${E} inputRef=${x} type="number" inputmode="numeric" placeholder="11" value=${v.st} onInput=${e=>M({...v,st:e.target.value})} /><span>st</span></div>
              <div class="wiz-num"><${E} type="number" inputmode="decimal" placeholder="1" value=${v.lb} onInput=${e=>M({...v,lb:e.target.value})} /><span>lb</span></div></div>`}
        ${Ce&&t`<p class="wiz-big-note">BMI ${Ce.toFixed(1)} · ${et(Ce).label}</p>`}`}

      ${u==="habits"&&t`
        <${A} emoji="🚪" title="What are you leaving behind?" sub="Pick everything you’re quitting. Each gets its own counter, milestones and money tracker." />
        <div class="pick-grid">
          ${qe.map(e=>t`<button type="button" class="pick ${f.includes(e.kind)?"on":""}" style="--c:${e.color}" onClick=${()=>pe(e.kind)} aria-pressed=${f.includes(e.kind)}>
            <span class="pick-e" aria-hidden="true">${e.emoji}</span><span class="pick-l">${e.label}</span><span class="pick-tick">${_.check()}</span>
          </button>`)}
        </div>
        ${f.includes("other")&&t`<${E} class="wiz-in mt12" placeholder="What is it? e.g. Social media" maxlength="24" value=${L} onInput=${e=>C(e.target.value)} />`}`}

      ${u==="details"&&t`
        <${A} emoji="🗓️" title="When did you stop?" sub="The last time you used it. Quitting soon? Pick the date and Renuvia counts down to it." />
        ${f.map(e=>{let g=Ae(e),F=J(e);return t`<div class="card dz-q" key=${e}>
            <div class="dz-q-h"><span class="row-ic" style="background:${g.color}"><${ft} q=${g} /></span><b>${e==="other"?L:g.label}</b></div>
            <label class="dz-f"><span>Quit</span><input type="datetime-local" value=${F.start} onInput=${G=>ke(e,{start:G.target.value})} /></label>
            <div class="dz-per"><${he} small options=${[{value:"week",label:"Per week"},{value:"month",label:"Per month"}]} value=${F.per||"month"}
              onChange=${G=>{let d=parseFloat(F.monthly)||0;ke(e,{per:G,monthly:d&&G!==(F.per||"month")?String(Math.round((G==="week"?d/(52/12):d*(52/12))*100)/100):F.monthly})}} /></div>
            <label class="dz-f"><span>Cost per ${F.per==="week"?"week":"month"}</span><span class="dz-money">£<input type="number" inputmode="decimal" placeholder="0" value=${F.monthly} onInput=${G=>ke(e,{monthly:G.target.value})} /></span></label>
            ${parseFloat(F.monthly)>0&&t`<p class="dz-save">${Ke(parseFloat(F.monthly)*(F.per==="week"?52:12),0)} a year back in your pocket</p>`}
          </div>`})}`}

      ${u==="why"&&t`
        <${A} emoji="💙" title="Why are you doing this?" sub="In your own words. Renuvia shows these when cravings hit." />
        <div class="wiz-add">
          <${E} inputRef=${x} placeholder="I’m doing this because…" maxlength="140" enterkeyhint="done" value=${O} onInput=${e=>N(e.target.value)}
            onKeyDown=${e=>{e.key==="Enter"&&(e.preventDefault(),Se(O))}} />
          <button type="button" class="btn btn-primary sm" disabled=${!O.trim()} onClick=${()=>Se(O)}>Add</button>
        </div>
        ${l.length>0&&t`<div class="card list mt12">${l.map(e=>t`<div class="row pop" key=${e}>
          <span class="row-main"><span class="row-title">${e}</span></span>
          <button type="button" class="icon-btn muted" aria-label="Remove" onClick=${()=>z(l.filter(g=>g!==e))}>${_.trash()}</button></div>`)}</div>`}
        <div class="chip-row dz-ideas">${Ue.filter(e=>!l.includes(e)).slice(0,5).map(e=>t`<button type="button" class="chip big" onClick=${()=>Se(e)}>+ ${e}</button>`)}</div>`}

      ${u==="train"&&t`
        <${A} emoji="🏋️" title=${f.length?"Want to train too?":"Let’s get you training."} sub="Pick a starter plan and it’ll be waiting in Fitness. You can change it, or build your own, any time." />
        <div class="dz-plans">
          ${zt.map(e=>t`<button type="button" key=${e.id} class="card dz-plan ${D===e.id?"on":""}" aria-pressed=${D===e.id} onClick=${()=>{y(),W(D===e.id?"":e.id)}}>
            <span class="row-ic tinted dz-plan-ic" style=${`--c:${e.color}`}>${bt({icon:e.icon})?.s()}</span><span class="row-main"><b>${e.name}</b><small>${e.level} · ${e.days} · ${e.eq}</small></span><span class="pick-tick">${_.check()}</span>
          </button>`)}
        </div>`}

      ${u==="look"&&t`
        <${A} emoji="🎨" title="Make it yours." sub="Pick a cartoon avatar and a banner. Only your buddies see your profile unless you make it public later." />
        <div class="ep-top dz-look">
          <button type="button" class="ep-banner" aria-label="Change banner" onClick=${()=>Le(T.banner,e=>K({...T,banner:e}))}><${St} b=${T.banner} /><span class="ph-banner-edit">🎨</span></button>
          <button type="button" class="ep-av" aria-label="Change avatar" onClick=${()=>We(T.avatar,e=>K({...T,avatar:e}))}><${Ct} a=${T.avatar} name=${i.firstName} size=${104} /></button>
          <div class="dz-look-name">${i.firstName} ${i.lastName}<span>@${i.username}</span></div>
        </div>
        <div class="dz-look-btns">
          <button type="button" class="btn btn-tinted" onClick=${()=>We(T.avatar,e=>K({...T,avatar:e}))}>Change Avatar</button>
          <button type="button" class="btn btn-tinted" onClick=${()=>Le(T.banner,e=>K({...T,banner:e}))}>Change Banner</button>
        </div>`}

      ${u==="ready"&&t`
        <div class="dz-ready">
          <div class="ready-ring"><span>✓</span></div>
          <h1 class="wiz-q center">You’re set, ${i.firstName}.</h1>
          <p class="wiz-sub center">${f.length?`Tracking ${f.length} ${f.length===1?"thing":"things"}. Every hour from here counts.`:`${D?"Your training plan is waiting in Fitness.":"Head to Fitness to start your first workout."}`}</p>
        </div>
        <div class="card list">
          <div class="row"><span class="row-ic" style="background:#FF453A">${Ne("ui:bell")}</span>
            <span class="row-main"><span class="row-title">Reminders and milestones</span>
              <span class="row-sub">${q==="on"?"On. You’re all set.":q||(Pe()?"A nudge when you hit milestones and at check-in time.":"Add Renuvia to your Home Screen first, then turn these on in Profile.")}</span></span>
            ${Pe()&&q!=="on"&&t`<button type="button" class="btn btn-tinted sm" onClick=${Mt}>Turn on</button>`}
          </div>
        </div>
        <${Te} />`}

      <div class="wiz-actions">
        ${u==="ready"?t`<button type="button" class="btn btn-primary block big glow" onClick=${Ft}>Start My New Standard</button>`:t`<button type="submit" class="btn btn-primary block big" disabled=${!se}>${Dt}</button>`}
      </div>
    <//>
  </form>`}export{rn as AuthScreen,re as CodeInput,ln as DayZero,fe as EyeButton,Q as MIN_AGE,le as Resend,Tt as consumeNewSignup};
