/*r1*/
import{c as At}from"./c-YEVNYILG.js";import"./c-IKO5ZXHC.js";import"./c-QLROWST6.js";import"./c-4YYR7Q7X.js";import{h as zt}from"./c-DFK4MEQ7.js";import"./c-7Q5NSYQI.js";import{b as Pe,c as gt,i as wt,m as Me,o as De,p as vt,q as yt,s as Te,u as kt}from"./c-IZPW7LVZ.js";import{a as Fe,b as Tt,c as fe,d as re,e as le,f as ge,g as we}from"./c-AB2BU65F.js";import"./c-YN36QTMK.js";import"./c-2QLDTSGM.js";import"./c-ZE2HL2EW.js";import{c as Oe,m as Ct,n as We}from"./c-UBOLS4GH.js";import{a as je,d as St,e as Le}from"./c-FV74RV37.js";import"./c-SDZ4RVGP.js";import{r as Ee,t as ft}from"./c-SL36EOFN.js";import"./c-EEVTOINR.js";import{R as ut,h as tt,i as nt,j as at,k as st,l as ot,m as it,n as xe,p as rt,q as lt,t as ct}from"./c-T3QVEWKF.js";import"./c-JRTPDJQR.js";import{b as bt,d as Ne,e as ht}from"./c-NHFSODCF.js";import{Ba as Ie,Ca as y,Da as dt,Ea as _,G as He,I as Ye,J as Ge,Na as he,O as Ke,Oa as pt,P as _e,R as Re,V as Ze,Va as ee,Xa as mt,Ya as $t,b as o,c as ie,ca as Ve,da as Qe,e as $e,f as t,g as ze,j as qe,k as Ae,na as Je,oa as be,pa as Xe,qa as et,u as Ue}from"./c-ZR2N34PP.js";import"./c-SANQD2RH.js";var Nt=$t(()=>import("./c-6GATP7KU.js"),"openPrivacy"),Q=16,Rt=/^[a-zA-Z0-9_.]{3,20}$/,Et=/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;function Be({step:i,total:a,dir:s,onBack:d,badge:c,children:k}){return t`<div class="wiz">
    <div class="wiz-top">
      ${d?t`<button class="icon-btn" type="button" onClick=${d} aria-label="Back">${_.left()}</button>`:t`<span class="wiz-spacer"></span>`}
      <div class="wiz-bar" role="progressbar" aria-valuemin="0" aria-valuemax=${a} aria-valuenow=${i+1}><i style="width:${(i+1)/a*100}%"></i></div>
      <span class="wiz-badge">${c||`${i+1}/${a}`}</span>
    </div>
    <div class="wiz-body ${s}" key=${i}>${k}</div>
  </div>`}function R({emoji:i,title:a,sub:s}){return t`${i&&t`<div class="wiz-emoji">${ht(i)}</div>`}<h1 class="wiz-q">${a}</h1>${s&&t`<p class="wiz-sub">${s}</p>`}`}function ue(i){let a=$e();return ie(()=>{let s=setTimeout(()=>a.current?.focus({preventScroll:!0}),380);return()=>clearTimeout(s)},[i]),a}function E({inputRef:i,...a}){return t`<input class="wiz-in" ref=${i} ...${a} />`}function de({children:i}){return i?t`<p class="wiz-err" role="alert">${i}</p>`:null}var ve=null;function jt(){return window.turnstile?Promise.resolve(window.turnstile):(ve||(ve=new Promise((i,a)=>{let s=document.createElement("script");s.src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit",s.async=!0,s.onload=()=>i(window.turnstile),s.onerror=()=>{ve=null,a(new Error("turnstile"))},document.head.appendChild(s)})),ve)}function Pt(i){let a=$e(),s=$e({key:"",id:null,token:"",waiters:[]});return ie(()=>{let n=!1;return ut().then(async b=>{if(n||!b.turnstileSiteKey)return;s.current.key=b.turnstileSiteKey;let u=await jt();n||!a.current||(s.current.id=u.render(a.current,{sitekey:b.turnstileSiteKey,action:i,appearance:"interaction-only",theme:"dark",callback:C=>{s.current.token=C,s.current.waiters.splice(0).forEach(w=>w(C))},"expired-callback":()=>{s.current.token=""},"error-callback":()=>{s.current.token=""}}))}).catch(()=>{}),()=>{n=!0;try{s.current.id!=null&&window.turnstile?.remove(s.current.id)}catch{}}},[]),{box:a,getToken:()=>{let n=s.current;return n.key?n.token?Promise.resolve(n.token):new Promise(b=>{n.waiters.push(b),setTimeout(()=>b(""),15e3)}):Promise.resolve("")},reset:()=>{let n=s.current;n.token="";try{n.id!=null&&window.turnstile.reset(n.id)}catch{}},peek:()=>s.current.token}}var Lt=mt(()=>import("./c-A6T53UDG.js"),"Landing",()=>t`<div class="boot">RENUVIA</div>`);function Ot(i){ie(()=>{if(!i)return;let a=document.querySelector("meta[name=viewport]"),s=a?.getAttribute("content");return a?.setAttribute("content","width=device-width, initial-scale=1, viewport-fit=cover"),()=>{s&&a.setAttribute("content",s)}},[i])}function rn({site:i=null}={}){let a=Me().kind!=="installed",s=a?"landing":"welcome",[d,c]=o(location.hash==="#reset"?"reset":i?"login":a?"landing":De()?"install":"welcome"),[k,n]=o("welcome");Ot(d==="landing"),ie(()=>{window.scrollTo(0,0)},[d]);let b=()=>{y(),De()?(n("signup"),c("install")):c("signup")};return d==="landing"?t`<${Lt} onStart=${b} onSignIn=${()=>{y(),c("login")}} />`:d==="reset"?t`<${xt} startReset back=${()=>{history.replaceState(null,"",location.pathname),c(s)}} toSignup=${()=>c("signup")} />`:d==="install"?t`<div class="auth ig-screen"><${yt} skipLabel=${Me().kind==="inapp"?"Continue here anyway":"Continue in the browser"} onSkip=${()=>{vt(),c(k)}} /></div>`:d==="signup"?t`<${qt} back=${()=>c(s)} toLogin=${()=>c("login")} />`:d==="login"?t`<${xt} back=${()=>i?location.href="/":c(s)} toSignup=${()=>c("signup")} />`:t`<div class="auth welcome">
    <div class="wl-sky" aria-hidden="true"><i class="o1"></i><i class="o2"></i><i class="o3"></i></div>
    <div class="wl-hero">
      <div class="wl-mark">
        <svg class="wl-ring" viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="54" /><circle class="fg" cx="60" cy="60" r="54" /></svg>
        <img src="icons/icon-192-v5.png" alt="" width="84" height="84" class="wl-logo" />
      </div>
      <h1 class="wl-name">RENUVIA</h1>
      <p class="wl-tag">${ze.map((u,C)=>t`<span>${C===ze.length-1?t`<b>${u}</b>`:u}</span>`)}</p>
    </div>
    <${Bt} />
    <div class="wl-actions">
      ${Oe()&&t`<p class="add-hint">Sign up or log in and you can add <b>@${Oe()}</b> as your buddy straight away.</p>`}
      <button class="btn btn-primary block big glow" onClick=${()=>{y(),c("signup")}}>Get Started. It’s Free</button>
      <button class="btn btn-plain block big" onClick=${()=>{y(),c("login")}}>I Already Have an Account</button>
      <p class="wl-fine">Private by default · Encrypted · <button type="button" class="link inline" onClick=${Nt}>Privacy</button></p>
      <${Te} />
    </div>
  </div>`}var Wt=Date.now()-(16*864e5+4*36e5+22*6e4);function Bt(){let a=dt(1e3)-Wt,s=Math.floor(a/864e5),d=Math.floor(a%864e5/36e5),c=Math.floor(a%36e5/6e4),k=Math.floor(a%6e4/1e3),n=u=>String(u).padStart(2,"0"),b=45*a/864e5/30.4375;return t`<div class="wl-demo" aria-hidden="true">
    <div class="wd-card wd-streak">
      <div class="wd-k">Vaping free</div>
      <div class="wd-time"><b>${s}</b><small>d</small> <b>${n(d)}</b><small>h</small> <b>${n(c)}</b><small>m</small> <b class="dim">${n(k)}</b><small>s</small></div>
    </div>
    <div class="wd-row">
      <div class="wd-card wd-money"><div class="wd-k">Saved</div><b>£${b.toFixed(2)}</b></div>
      <div class="wd-card wd-badge"><span>${Ne("ui:medal")}</span><div><b>2 weeks</b><small>unlocked</small></div></div>
    </div>
    <div class="wd-card wd-cheer"><span class="wd-av">J</span><span><b>Jamie</b> sent you <small>keep going</small></span></div>
  </div>`}var ce=["name","dob","username","email","code","password"];function qt({back:i,toLogin:a}){let[s,d]=o(0),[c,k]=o("fwd"),[n,b]=o({firstName:"",lastName:"",username:"",email:"",password:"",dob:""}),[u,C]=o(!1),[w,m]=o(""),[I,x]=o(!1),[S,H]=o(!1),[h,P]=o(""),[v,M]=o(0),[f,B]=o(""),[L,z]=o(""),[j,Z]=o(!1),l=ce[s],A=ue(s),O=r=>$=>{m(""),b({...n,[r]:$.target.value})},N=r=>ce.indexOf(r),q=r=>{y(),m(""),k(r>s?"fwd":"back"),d(r)},te=()=>s===0?i():q(l==="password"?N("email"):s-1),D=n.username.trim().replace(/^@/,""),W=n.email.trim().toLowerCase(),ne={name:n.firstName.trim()&&n.lastName.trim(),dob:/^\d{4}-\d{2}-\d{2}$/.test(n.dob)&&be({dob:n.dob})>=Q,username:Rt.test(D),email:Et.test(W),code:h.length===6,password:n.password.length>=8&&u}[l],T=/^\d{4}-\d{2}-\d{2}$/.test(n.dob)?be({dob:n.dob}):null,K=Pt("signup"),Y=async()=>{let r=await K.getToken(),$;try{$=await at(W,n.firstName.trim(),r)}finally{K.reset()}return $.skipped?(Z(!0),!1):(M(Date.now()),P(""),!0)},V=async(r=h)=>{if(!(I||r.length!==6)){x(!0),m("");try{let $=await st(W,r);B($.emailToken),z(W),x(!1),y(20),q(N("password"))}catch($){x(!1),m($.message),P("")}}},U=(()=>{let r=n.password,$=0;return r.length>=8&&$++,r.length>=12&&$++,/[A-Z]/.test(r)&&/[a-z]/.test(r)&&$++,(/\d/.test(r)||/[^\w]/.test(r))&&$++,[null,{l:"Weak",c:"#FF453A",w:25},{l:"Okay",c:"#FF9F0A",w:50},{l:"Good",c:"#30D158",w:75},{l:"Strong",c:"#30D158",w:100}][$]})(),ae=async()=>{x(!0),m("");try{Fe(!0),await tt({firstName:n.firstName.trim(),lastName:n.lastName.trim(),username:D,email:W,password:n.password,emailToken:f,dob:n.dob,consent:u}),y(20)}catch(r){Fe(!1),x(!1);let $=r.message.toLowerCase(),pe=r.data?.needsEmailCode?N("email"):r.data?.tooYoung?N("dob"):$.includes("username")?N("username"):$.includes("email")?N("email"):-1;r.data?.needsEmailCode&&(z(""),B("")),pe>=0&&(k("back"),d(pe)),m(r.message)}},J=async r=>{if(r?.preventDefault(),!(!ne||I)){if(l==="code")return V();if(l==="username"){x(!0);try{if((await nt({username:D})).username===!1){x(!1),m(`@${D} is taken. Try another.`);return}}catch($){if(!$.offline){x(!1),m($.message);return}}x(!1)}if(l==="email"){if(L===W||j){q(N("password"));return}x(!0);try{let $=await Y();x(!1),q(N($?"code":"password"))}catch($){x(!1),m($.message)}return}if(s===ce.length-1)return ae();q(s+1)}},se=j?ce.length-1:ce.length,X=j&&s>N("code")?s-1:s;return t`<form class="auth" onSubmit=${J} novalidate>
    <${Be} step=${X} total=${se} dir=${c} onBack=${te}>
      ${l==="name"&&t`
        <${R} emoji="👋" title="First, what’s your name?" sub="This is how Renuvia will greet you." />
        <div class="wiz-pair">
          <${E} inputRef=${A} placeholder="First name" autocomplete="given-name" autocapitalize="words" enterkeyhint="next" maxlength="50" value=${n.firstName} onInput=${r=>{m(""),b({...n,firstName:Ie(r.target.value)})}} />
          <${E} placeholder="Last name" autocomplete="family-name" autocapitalize="words" enterkeyhint="next" maxlength="50" value=${n.lastName} onInput=${r=>{m(""),b({...n,lastName:Ie(r.target.value)})}} />
        </div>`}

      ${l==="dob"&&t`
        <${R} emoji="🎂" title="When’s your birthday?" sub=${`Renuvia is for people aged ${Q} and over. Under 18? Your profile stays private and only buddies can see it.`} />
        <${Ee} value=${n.dob} onChange=${r=>{m(""),b({...n,dob:r})}} />
        ${T!=null&&T<Q&&t`<p class="wiz-err">Sorry, Renuvia is for people aged ${Q} and over. If you want help quitting, talk to a parent, your GP or visit talktofrank.com.</p>`}`}

      ${l==="username"&&t`
        <${R} emoji="✨" title=${`Nice to meet you, ${n.firstName.trim()}. Pick a username.`} sub="You can log in with it. Letters, numbers, dots and underscores." />
        <div class="wiz-at"><span>@</span><${E} inputRef=${A} placeholder="yourname" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" enterkeyhint="next" maxlength="20" value=${n.username} onInput=${O("username")} /></div>
        ${D&&!Rt.test(D)&&t`<p class="wiz-hint">3–20 characters, no spaces.</p>`}`}

      ${l==="email"&&t`
        <${R} emoji="✉️" title="What’s your email?" sub="Used to log in. Renuvia won’t send you marketing." />
        <${E} inputRef=${A} type="email" inputmode="email" placeholder="you@example.com" autocomplete="email" autocapitalize="none" autocorrect="off" spellcheck="false" enterkeyhint="next" value=${n.email} onInput=${O("email")} />
        ${we(n.email)&&t`<button type="button" class="email-fix" onClick=${()=>{y(10),m(""),b({...n,email:we(n.email)})}}>
          Did you mean <b>${we(n.email)}</b>? <span>Use it</span></button>`}
        ${!j&&L!==W&&t`<p class="wiz-hint">We’ll email you a 6-digit code to confirm it’s you.</p>`}`}

      ${l==="code"&&t`
        <${R} emoji="📬" title="Check your email." sub=${t`We sent a 6-digit code to <b class="wiz-em">${W}</b>. It can take a minute, so check spam too.`} />
        <${ge} email=${W} />
        <${re} inputRef=${A} value=${h} onChange=${r=>{m(""),P(r)}} onComplete=${V} />
        <${le} sentAt=${v} onResend=${async()=>{m("");try{await Y(),ee("New code sent")}catch(r){m(r.message)}}} />
        <p class="wiz-hint center">Already have a Renuvia account with this email? We’ll have emailed you to log in instead.</p>
        <button type="button" class="link center-link" onClick=${()=>q(N("email"))}>Wrong email? Change it</button>`}

      ${l==="password"&&t`
        <${R} emoji="🔒" title="Finally, create a password." sub="At least 8 characters. A short phrase is easy to remember and hard to guess." />
        <div class="wiz-pw">
          <${E} inputRef=${A} type=${S?"text":"password"} placeholder="Password" autocomplete="new-password" enterkeyhint="done" value=${n.password} onInput=${O("password")} />
          <${fe} on=${S} set=${H} />
        </div>
        ${n.password&&t`<div class="pw-meter"><i style="width:${U?U.w:10}%;background:${U?U.c:"#FF453A"}"></i></div>
          <p class="wiz-hint">${n.password.length<8?`${8-n.password.length} more character${8-n.password.length===1?"":"s"}`:U?.l}</p>`}
        <label class="consent">
          <input type="checkbox" checked=${u} onChange=${r=>{y(6),C(r.target.checked)}} />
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
        ${l==="name"&&t`<button type="button" class="link center-link" onClick=${a}>Already have an account? Log in</button>`}
      </div>
    <//>
  </form>`}function xt({back:i,toSignup:a,startReset:s=!1}){let[d,c]=o(s);return d?t`<${Ut} back=${()=>c(!1)} />`:t`<${Ht} back=${i} toSignup=${a} forgot=${()=>c(!0)} />`}function Ut({back:i}){let[a,s]=o(0),[d,c]=o("fwd"),[k,n]=o(""),[b,u]=o(""),[C,w]=o(""),[m,I]=o(0),[x,S]=o(""),[H,h]=o(!1),P=ue(a),v=k.trim().toLowerCase(),M=z=>{y(),S(""),c(z>a?"fwd":"back"),s(z)},f=async()=>{await ot(v),I(Date.now()),u("")},B=async z=>{if(z?.preventDefault(),!H){h(!0),S("");try{if(a===0){await f(),h(!1),M(1);return}if(a===1){h(!1),M(2);return}await it(v,b,C),y(20),ee("Password changed. You’re logged in.")}catch(j){h(!1),S(j.message),a===2&&/code/i.test(j.message)&&(c("back"),s(1),u(""))}}},L=[Et.test(v),b.length===6,C.length>=8][a];return t`<form class="auth" onSubmit=${B} novalidate>
    <${Be} step=${a} total=${3} dir=${d} onBack=${a===0?i:()=>M(a-1)} badge="Reset">
      ${a===0&&t`<${R} emoji="🔐" title="Forgot your password?" sub="Enter your account’s email and we’ll send you a code to set a new one." />
        <${E} inputRef=${P} type="email" inputmode="email" placeholder="you@example.com" autocomplete="email" autocapitalize="none" autocorrect="off" spellcheck="false" value=${k} onInput=${z=>{S(""),n(z.target.value)}} />`}
      ${a===1&&t`<${R} emoji="📬" title="Check your email." sub=${t`If there’s an account for <b class="wiz-em">${v}</b>, a 6-digit code is on its way. Check spam too.`} />
        <${ge} email=${v} />
        <${re} inputRef=${P} value=${b} onChange=${z=>{S(""),u(z)}} onComplete=${()=>M(2)} />
        <${le} sentAt=${m} onResend=${async()=>{try{await f(),ee("New code sent")}catch(z){S(z.message)}}} />`}
      ${a===2&&t`<${R} emoji="🔒" title="Choose a new password." sub="At least 8 characters. You’ll be logged out on other devices." />
        <${E} inputRef=${P} type="password" placeholder="New password" autocomplete="new-password" value=${C} onInput=${z=>{S(""),w(z.target.value)}} />`}
      <${de}>${x}<//>
      <div class="wiz-actions">
        <button class="btn btn-primary block big" type="submit" disabled=${!L||H}>${H?"One Moment…":["Send Code","Continue","Set Password and Log In"][a]}</button>
      </div>
    <//>
  </form>`}function Ht({back:i,toSignup:a,forgot:s}){let[d,c]=o(""),[k,n]=o(""),[b,u]=o(!1),[C,w]=o(""),[m,I]=o(!1),x=ue(0),S=Pt("login"),H=async l=>{if(l.preventDefault(),!(!d.trim()||!k||m)){w(""),I(!0);try{let A;try{A=await xe(d.trim(),k,S.peek())}catch(O){if(!O.data?.turnstile)throw O;S.reset();let N=await S.getToken();if(!N)throw new Error("Couldn’t confirm you’re a person. Wait a moment and try again.");A=await xe(d.trim(),k,N)}finally{S.reset()}if(A.codeRequired){P({ticket:A.ticket,emailHint:A.emailHint}),B(Date.now()),M(""),I(!1),y(10);return}y(20)}catch(A){w(A.message),I(!1)}}},[h,P]=o(null),[v,M]=o(""),[f,B]=o(0),[L,z]=o(!0),j=ue(h?.ticket),Z=async(l=v)=>{if(!(m||l.length!==6)){w(""),I(!0);try{await rt(h.ticket,l,L),y(20)}catch(A){I(!1),M(""),w(A.message),A.status===401&&(P(null),n(""))}}};return h?t`<form class="auth" onSubmit=${l=>{l.preventDefault(),Z()}} novalidate>
    <div class="wiz">
      <div class="wiz-top"><button class="icon-btn" type="button" onClick=${()=>{P(null),w(""),I(!1)}} aria-label="Back">${_.left()}</button></div>
      <div class="wiz-body fwd" key="code">
        <${R} emoji="📬" title="Check your email." sub=${t`To keep your account safe, we sent a 6-digit code to <b class="wiz-em">${h.emailHint}</b>. Check spam too.`} />
        <${ge} email=${h.emailHint} />
        <${re} inputRef=${j} value=${v} onChange=${l=>{w(""),M(l)}} onComplete=${Z} />
        <div class="card list remember"><div class="row">
          <span class="row-main"><span class="row-title">Remember this device</span><span class="row-sub">Skip the code here for 30 days. Your password is still needed.</span></span>
          <${pt} on=${L} label="Remember this device" onChange=${z} />
        </div></div>
        <${le} sentAt=${f} onResend=${async()=>{try{await lt(h.ticket),B(Date.now()),M(""),ee("New code sent")}catch(l){w(l.message),l.status===401&&P(null)}}} />
        <${de}>${C}<//>
        <div class="wiz-actions">
          <button class="btn btn-primary block big" type="submit" disabled=${v.length!==6||m}>${m?"Checking…":"Log in"}</button>
        </div>
      </div>
    </div>
  </form>`:t`<form class="auth" onSubmit=${H} novalidate>
    <div class="wiz">
      <div class="wiz-top"><button class="icon-btn" type="button" onClick=${i} aria-label="Back">${_.left()}</button></div>
      <div class="wiz-body fwd">
        <${R} emoji="🔑" title="Welcome back." sub="Log in with your username or email." />
        <${E} inputRef=${x} placeholder="Username or email" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" enterkeyhint="next" value=${d} onInput=${l=>{w(""),c(l.target.value)}} />
        <div class="wiz-pw mt12">
          <${E} type=${b?"text":"password"} placeholder="Password" autocomplete="current-password" enterkeyhint="go" value=${k} onInput=${l=>{w(""),n(l.target.value)}} />
          <${fe} on=${b} set=${u} />
        </div>
        <div class="ts-box" ref=${S.box}></div>
        <${de}>${C}<//>
        <div class="wiz-actions">
          <button class="btn btn-primary block big" type="submit" disabled=${!d.trim()||!k||m}>${m?"Logging in…":"Log in"}</button>
          <button type="button" class="link center-link" onClick=${s}>Forgot your password?</button>
          <button type="button" class="link center-link" onClick=${a}>New here? Create an account</button>
        </div>
      </div>
    </div>
  </form>`}var ye=["dob","habits","details","ready"],It=()=>Ge(new Date);function ln({user:i}){let a=Re(),s=Je(a.profile),d=!!i.dob,[c,k]=o(d?1:0),[n,b]=o("fwd"),u=ye[c],C=ue(c),[w,m]=o(a.profile.dob||i.dob||""),[I,x]=o("cm"),[S,H]=o("kg"),[h,P]=o(()=>{let e=a.profile.heightCm,g=e?e/2.54:0;return{cm:e?String(e):"",ft:e?String(Math.floor(g/12)):"",inch:e?String(Math.round(g%12)):""}}),[v,M]=o(()=>{let e=s?+s.toFixed(1):0,g=e*2.20462;return{kg:e?String(e):"",st:e?String(Math.floor(g/14)):"",lb:e?String(Math.round(g%14)):""}}),[f,B]=o(()=>a.quits.map(e=>e.kind)),[L,z]=o(()=>a.quits.find(e=>e.kind==="other")?.label||""),[j,Z]=o(()=>Object.fromEntries(a.quits.map(e=>[e.kind,{start:e.start,monthly:Qe(e),per:e.costPer||"month"}]))),[l,A]=o(()=>a.reasons.map(e=>e.text)),[O,N]=o(""),[q,te]=o(""),[D,W]=o(""),ne=()=>Math.random().toString(36).slice(2,8),[T,K]=o(()=>({avatar:a.social?.avatar||{style:["adventurer","big-smile","lorelei","notionists"][Math.floor(Math.random()*4)],seed:ne(),bg:["b6e3f4","c0aede","ffdfbf","c1f4c5"][Math.floor(Math.random()*4)]},banner:a.social?.banner||{style:["mesh","aurora"][Math.floor(Math.random()*2)],palette:Object.keys(je)[Math.floor(Math.random()*Object.keys(je).length)],seed:ne()}})),Y=I==="cm"?parseFloat(h.cm):(parseFloat(h.ft)||0)*30.48+(parseFloat(h.inch)||0)*2.54,V=S==="kg"?parseFloat(v.kg):((parseFloat(v.st)||0)*14+(parseFloat(v.lb)||0))/2.20462,U=/^\d{4}-\d{2}-\d{2}$/.test(w),ae=U?be({dob:w}):null,J=e=>j[e]||{start:It(),monthly:"",per:"month"},se={dob:U&&ae>=Q,height:Y>=100&&Y<=250,weight:V>=30&&V<=300,habits:!f.includes("other")||L.trim(),details:f.every(e=>{let g=J(e);return g.start&&!Number.isNaN(Ye(g.start).getTime())}),why:!0,train:!0,look:!0,ready:!0}[u],X=e=>{y(),b(e>c?"fwd":"back"),k(e),window.scrollTo(0,0)},r=e=>{if(e?.preventDefault(),!!se){if(u==="habits"&&f.length===0){X(ye.indexOf("ready"));return}X(c+1)}},$=()=>{if(u==="ready"&&f.length===0){X(ye.indexOf("habits"));return}X(c-1)},pe=e=>{if(y(),f.includes(e)){B(f.filter(g=>g!==e));return}B([...f,e]),j[e]||Z({...j,[e]:{start:It(),monthly:"",per:"month"}})},ke=(e,g)=>Z({...j,[e]:{...J(e),...g}}),Se=e=>{e=e.trim(),!(!e||l.includes(e))&&(y(10),A([...l,e]),N(""))},Ft=()=>{y(25),Ze(e=>{e.profile.dob=w,Y>=100&&Y<=250&&(e.profile.heightCm=Math.round(Y));let g=+V.toFixed(1);if(g>=30&&g<=300&&(!s||Math.abs(s-g)>=.05)){let p=He();e.profile.weights=(e.profile.weights||[]).filter(oe=>oe.date!==p),e.profile.weights.push({date:p,kg:g})}let F=Object.fromEntries(e.quits.map(p=>[p.kind,p]));e.quits=f.map(p=>{let oe=Ae(p),me=J(p);return{best:0,resets:[],...F[p]||{},id:F[p]?.id||p,kind:p,label:p==="other"?L.trim():F[p]?.label||oe.label,emoji:F[p]?.emoji||oe.emoji,color:F[p]?.color||oe.color,start:me.start,monthly:Ve(parseFloat(me.monthly)||0,me.per||"month"),costPer:me.per||"month"}});let G=new Set(e.reasons.map(p=>p.text));l.filter(p=>!G.has(p)).forEach(p=>e.reasons.push({id:_e(),text:p})),e.reasons=e.reasons.filter(p=>l.includes(p.text)),e.social={...e.social,avatar:T.avatar,banner:T.banner},e.setupDone=!0,e.setupShort=!0}),D&&!Re().fitness.routines.some(e=>e.prog===D)&&At(D,{quiet:!0}),gt()&&kt(),!i.dob&&w&&ct({dob:w}).catch(()=>{}),ee(`Welcome to Renuvia, ${i.firstName}`)},Mt=async()=>{te("");try{await wt(),te("on"),y(15)}catch(e){te(e.message)}},Ce=se&&u==="weight"?Xe(V,Y):null,Dt=u==="why"&&l.length===0?"Skip for now":u==="habits"&&f.length===0?"Nothing, I’m here for fitness":u==="train"&&!D?"Not now":"Continue";return t`<form class="auth" onSubmit=${r} novalidate>
    <${Be} step=${c} total=${ye.length} dir=${n} onBack=${c>(d?1:0)?$:null} badge="Day Zero">
      ${u==="dob"&&t`
        <${R} emoji="🎂" title=${`Hi ${i.firstName}. When’s your birthday?`} sub="Day Zero sets your baseline. Only you can see this." />
        <${Ee} value=${w} onChange=${m} />
        ${U&&t`<p class="wiz-big-note">${ae} years old</p>`}
        ${U&&ae<Q&&t`<${de}>Renuvia is for ages ${Q} and up.<//>`}`}

      ${u==="height"&&t`
        <${R} emoji="📏" title="How tall are you?" />
        <div class="wiz-unit"><${he} options=${[{value:"cm",label:"cm"},{value:"ft",label:"ft & in"}]} value=${I} onChange=${x} /></div>
        ${I==="cm"?t`<div class="wiz-num"><${E} inputRef=${C} type="number" inputmode="decimal" placeholder="181" value=${h.cm} onInput=${e=>P({...h,cm:e.target.value})} /><span>cm</span></div>`:t`<div class="wiz-pair">
              <div class="wiz-num"><${E} inputRef=${C} type="number" inputmode="numeric" placeholder="5" value=${h.ft} onInput=${e=>P({...h,ft:e.target.value})} /><span>ft</span></div>
              <div class="wiz-num"><${E} type="number" inputmode="numeric" placeholder="11" value=${h.inch} onInput=${e=>P({...h,inch:e.target.value})} /><span>in</span></div></div>`}`}

      ${u==="weight"&&t`
        <${R} emoji="⚖️" title="And your weight?" sub="Used for BMI and to track changes over time." />
        <div class="wiz-unit"><${he} options=${[{value:"kg",label:"kg"},{value:"st",label:"st & lb"}]} value=${S} onChange=${H} /></div>
        ${S==="kg"?t`<div class="wiz-num"><${E} inputRef=${C} type="number" inputmode="decimal" step="0.1" placeholder="70.2" value=${v.kg} onInput=${e=>M({...v,kg:e.target.value})} /><span>kg</span></div>`:t`<div class="wiz-pair">
              <div class="wiz-num"><${E} inputRef=${C} type="number" inputmode="numeric" placeholder="11" value=${v.st} onInput=${e=>M({...v,st:e.target.value})} /><span>st</span></div>
              <div class="wiz-num"><${E} type="number" inputmode="decimal" placeholder="1" value=${v.lb} onInput=${e=>M({...v,lb:e.target.value})} /><span>lb</span></div></div>`}
        ${Ce&&t`<p class="wiz-big-note">BMI ${Ce.toFixed(1)} · ${et(Ce).label}</p>`}`}

      ${u==="habits"&&t`
        <${R} emoji="🚪" title="What are you leaving behind?" sub="Pick everything you’re quitting. Each gets its own counter, milestones and money tracker." />
        <div class="pick-grid">
          ${qe.map(e=>t`<button type="button" class="pick ${f.includes(e.kind)?"on":""}" style="--c:${e.color}" onClick=${()=>pe(e.kind)} aria-pressed=${f.includes(e.kind)}>
            <span class="pick-e" aria-hidden="true">${e.emoji}</span><span class="pick-l">${e.label}</span><span class="pick-tick">${_.check()}</span>
          </button>`)}
        </div>
        ${f.includes("other")&&t`<${E} class="wiz-in mt12" placeholder="What is it? e.g. Social media" maxlength="24" value=${L} onInput=${e=>z(e.target.value)} />`}`}

      ${u==="details"&&t`
        <${R} emoji="🗓️" title="When did you stop?" sub="The last time you used it. Quitting soon? Pick the date and Renuvia counts down to it." />
        ${f.map(e=>{let g=Ae(e),F=J(e);return t`<div class="card dz-q" key=${e}>
            <div class="dz-q-h"><span class="row-ic" style="background:${g.color}"><${ft} q=${g} /></span><b>${e==="other"?L:g.label}</b></div>
            <label class="dz-f"><span>Quit</span><input type="datetime-local" value=${F.start} onInput=${G=>ke(e,{start:G.target.value})} /></label>
            <div class="dz-per"><${he} small options=${[{value:"week",label:"Per week"},{value:"month",label:"Per month"}]} value=${F.per||"month"}
              onChange=${G=>{let p=parseFloat(F.monthly)||0;ke(e,{per:G,monthly:p&&G!==(F.per||"month")?String(Math.round((G==="week"?p/(52/12):p*(52/12))*100)/100):F.monthly})}} /></div>
            <label class="dz-f"><span>Cost per ${F.per==="week"?"week":"month"}</span><span class="dz-money">£<input type="number" inputmode="decimal" placeholder="0" value=${F.monthly} onInput=${G=>ke(e,{monthly:G.target.value})} /></span></label>
            ${parseFloat(F.monthly)>0&&t`<p class="dz-save">${Ke(parseFloat(F.monthly)*(F.per==="week"?52:12),0)} a year back in your pocket</p>`}
          </div>`})}`}

      ${u==="why"&&t`
        <${R} emoji="💙" title="Why are you doing this?" sub="In your own words. Renuvia shows these when cravings hit." />
        <div class="wiz-add">
          <${E} inputRef=${C} placeholder="I’m doing this because…" maxlength="140" enterkeyhint="done" value=${O} onInput=${e=>N(e.target.value)}
            onKeyDown=${e=>{e.key==="Enter"&&(e.preventDefault(),Se(O))}} />
          <button type="button" class="btn btn-primary sm" disabled=${!O.trim()} onClick=${()=>Se(O)}>Add</button>
        </div>
        ${l.length>0&&t`<div class="card list mt12">${l.map(e=>t`<div class="row pop" key=${e}>
          <span class="row-main"><span class="row-title">${e}</span></span>
          <button type="button" class="icon-btn muted" aria-label="Remove" onClick=${()=>A(l.filter(g=>g!==e))}>${_.trash()}</button></div>`)}</div>`}
        <div class="chip-row dz-ideas">${Ue.filter(e=>!l.includes(e)).slice(0,5).map(e=>t`<button type="button" class="chip big" onClick=${()=>Se(e)}>+ ${e}</button>`)}</div>`}

      ${u==="train"&&t`
        <${R} emoji="🏋️" title=${f.length?"Want to train too?":"Let’s get you training."} sub="Pick a starter plan and it’ll be waiting in Fitness. You can change it, or build your own, any time." />
        <div class="dz-plans">
          ${zt.map(e=>t`<button type="button" key=${e.id} class="card dz-plan ${D===e.id?"on":""}" aria-pressed=${D===e.id} onClick=${()=>{y(),W(D===e.id?"":e.id)}}>
            <span class="row-ic tinted dz-plan-ic" style=${`--c:${e.color}`}>${bt({icon:e.icon})?.s()}</span><span class="row-main"><b>${e.name}</b><small>${e.level} · ${e.days} · ${e.eq}</small></span><span class="pick-tick">${_.check()}</span>
          </button>`)}
        </div>`}

      ${u==="look"&&t`
        <${R} emoji="🎨" title="Make it yours." sub="Pick a cartoon avatar and a banner. Only your buddies see your profile unless you make it public later." />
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
