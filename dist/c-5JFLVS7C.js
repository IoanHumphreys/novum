/*r1*/
import{b as zt}from"./c-QJXT27AJ.js";import"./c-Z37PEN33.js";import"./c-LWPL4XVR.js";import"./c-XIHWAPU3.js";import{h as St}from"./c-DFK4MEQ7.js";import"./c-VYPGBX7N.js";import{b as Ee,c as bt,i as ht,m as ft,o as wt,p as gt,q as vt,s as Me,u as yt}from"./c-ZDOEM7PA.js";import"./c-7J7BTAUH.js";import{a as Fe,b as Dt,c as he,d as ie,e as re,f as fe,g as we}from"./c-SGCQ3UHU.js";import"./c-7KDIITRN.js";import"./c-7MCG2OFW.js";import{c as je,m as Ct,n as Oe}from"./c-IBBONJV4.js";import{a as De,d as kt,e as Te}from"./c-427CF2XU.js";import"./c-IUZDRVQ7.js";import{r as Pe,t as $t}from"./c-65DLM475.js";import"./c-XMI7YKR4.js";import{R as lt,h as Xe,i as et,j as tt,k as nt,l as at,m as st,n as xe,p as ot,q as it,t as rt}from"./c-T3QVEWKF.js";import"./c-AKEHWRIX.js";import{b as pt,d as Ne,e as mt}from"./c-HUXIUMHP.js";import{Aa as S,Ba as ct,Ca as _,G as qe,I as He,J as Ue,La as be,Ma as ut,O as Ye,P as Ge,R as Ae,Ta as ee,V as Ke,Wa as dt,b as o,c as Se,ca as _e,da as Ze,e as me,f as t,g as ze,j as We,k as Re,na as Qe,oa as $e,pa as Je,qa as Ve,u as Be,za as Ie}from"./c-FJ3BFPOT.js";import"./c-SANQD2RH.js";var It=dt(()=>import("./c-2CU2522G.js"),"openPrivacy"),J=16,Rt=/^[a-zA-Z0-9_.]{3,20}$/,Nt=/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;function Le({step:i,total:n,dir:s,onBack:b,badge:w,children:R}){return t`<div class="wiz">
    <div class="wiz-top">
      ${b?t`<button class="icon-btn" type="button" onClick=${b} aria-label="Back">${_.left()}</button>`:t`<span class="wiz-spacer"></span>`}
      <div class="wiz-bar" role="progressbar" aria-valuemin="0" aria-valuemax=${n} aria-valuenow=${i+1}><i style="width:${(i+1)/n*100}%"></i></div>
      <span class="wiz-badge">${w||`${i+1}/${n}`}</span>
    </div>
    <div class="wiz-body ${s}" key=${i}>${R}</div>
  </div>`}function z({emoji:i,title:n,sub:s}){return t`${i&&t`<div class="wiz-emoji">${mt(i)}</div>`}<h1 class="wiz-q">${n}</h1>${s&&t`<p class="wiz-sub">${s}</p>`}`}function ce(i){let n=me();return Se(()=>{let s=setTimeout(()=>n.current?.focus({preventScroll:!0}),380);return()=>clearTimeout(s)},[i]),n}function P({inputRef:i,...n}){return t`<input class="wiz-in" ref=${i} ...${n} />`}function ue({children:i}){return i?t`<p class="wiz-err" role="alert">${i}</p>`:null}var ge=null;function Tt(){return window.turnstile?Promise.resolve(window.turnstile):(ge||(ge=new Promise((i,n)=>{let s=document.createElement("script");s.src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit",s.async=!0,s.onload=()=>i(window.turnstile),s.onerror=()=>{ge=null,n(new Error("turnstile"))},document.head.appendChild(s)})),ge)}function Pt(i){let n=me(),s=me({key:"",id:null,token:"",waiters:[]});return Se(()=>{let a=!1;return lt().then(async h=>{if(a||!h.turnstileSiteKey)return;s.current.key=h.turnstileSiteKey;let c=await Tt();a||!n.current||(s.current.id=c.render(n.current,{sitekey:h.turnstileSiteKey,action:i,appearance:"interaction-only",theme:"dark",callback:x=>{s.current.token=x,s.current.waiters.splice(0).forEach(g=>g(x))},"expired-callback":()=>{s.current.token=""},"error-callback":()=>{s.current.token=""}}))}).catch(()=>{}),()=>{a=!0;try{s.current.id!=null&&window.turnstile?.remove(s.current.id)}catch{}}},[]),{box:n,getToken:()=>{let a=s.current;return a.key?a.token?Promise.resolve(a.token):new Promise(h=>{a.waiters.push(h),setTimeout(()=>h(""),15e3)}):Promise.resolve("")},reset:()=>{let a=s.current;a.token="";try{a.id!=null&&window.turnstile.reset(a.id)}catch{}},peek:()=>s.current.token}}function an(){let[i,n]=o(location.hash==="#reset"?"reset":wt()?"install":"welcome");return i==="reset"?t`<${At} startReset back=${()=>{history.replaceState(null,"",location.pathname),n("welcome")}} toSignup=${()=>n("signup")} />`:i==="install"?t`<div class="auth ig-screen"><${vt} skipLabel=${ft().kind==="inapp"?"Continue here anyway":"Continue in the browser"} onSkip=${()=>{gt(),n("welcome")}} /></div>`:i==="signup"?t`<${Lt} back=${()=>n("welcome")} toLogin=${()=>n("login")} />`:i==="login"?t`<${At} back=${()=>n("welcome")} toSignup=${()=>n("signup")} />`:t`<div class="auth welcome">
    <div class="wl-sky" aria-hidden="true"><i class="o1"></i><i class="o2"></i><i class="o3"></i></div>
    <div class="wl-hero">
      <div class="wl-mark">
        <svg class="wl-ring" viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="54" /><circle class="fg" cx="60" cy="60" r="54" /></svg>
        <img src="icons/icon-192-v5.png" alt="" width="84" height="84" class="wl-logo" />
      </div>
      <h1 class="wl-name">RENUVIA</h1>
      <p class="wl-tag">${ze.map((s,b)=>t`<span>${b===ze.length-1?t`<b>${s}</b>`:s}</span>`)}</p>
    </div>
    <${Ot} />
    <div class="wl-actions">
      ${je()&&t`<p class="add-hint">Sign up or log in and you can add <b>@${je()}</b> as your buddy straight away.</p>`}
      <button class="btn btn-primary block big glow" onClick=${()=>{S(),n("signup")}}>Get Started. It’s Free</button>
      <button class="btn btn-plain block big" onClick=${()=>{S(),n("login")}}>I Already Have an Account</button>
      <p class="wl-fine">Private by default · Encrypted · <button type="button" class="link inline" onClick=${It}>Privacy</button></p>
      <${Me} />
    </div>
  </div>`}var jt=Date.now()-(16*864e5+4*36e5+22*6e4);function Ot(){let n=ct(1e3)-jt,s=Math.floor(n/864e5),b=Math.floor(n%864e5/36e5),w=Math.floor(n%36e5/6e4),R=Math.floor(n%6e4/1e3),a=c=>String(c).padStart(2,"0"),h=45*n/864e5/30.4375;return t`<div class="wl-demo" aria-hidden="true">
    <div class="wd-card wd-streak">
      <div class="wd-k">Vaping free</div>
      <div class="wd-time"><b>${s}</b><small>d</small> <b>${a(b)}</b><small>h</small> <b>${a(w)}</b><small>m</small> <b class="dim">${a(R)}</b><small>s</small></div>
    </div>
    <div class="wd-row">
      <div class="wd-card wd-money"><div class="wd-k">Saved</div><b>£${h.toFixed(2)}</b></div>
      <div class="wd-card wd-badge"><span>${Ne("ui:medal")}</span><div><b>2 weeks</b><small>unlocked</small></div></div>
    </div>
    <div class="wd-card wd-cheer"><span class="wd-av">J</span><span><b>Jamie</b> sent you <small>keep going</small></span></div>
  </div>`}var le=["name","dob","username","email","code","password"];function Lt({back:i,toLogin:n}){let[s,b]=o(0),[w,R]=o("fwd"),[a,h]=o({firstName:"",lastName:"",username:"",email:"",password:"",dob:""}),[c,x]=o(!1),[g,d]=o(""),[I,A]=o(!1),[y,U]=o(!1),[m,E]=o(""),[v,M]=o(0),[$,B]=o(""),[O,k]=o(""),[j,Z]=o(!1),l=le[s],C=ce(s),L=r=>p=>{d(""),h({...a,[r]:p.target.value})},N=r=>le.indexOf(r),q=r=>{S(),d(""),R(r>s?"fwd":"back"),b(r)},te=()=>s===0?i():q(l==="password"?N("email"):s-1),D=a.username.trim().replace(/^@/,""),W=a.email.trim().toLowerCase(),ne={name:a.firstName.trim()&&a.lastName.trim(),dob:/^\d{4}-\d{2}-\d{2}$/.test(a.dob)&&$e({dob:a.dob})>=J,username:Rt.test(D),email:Nt.test(W),code:m.length===6,password:a.password.length>=8&&c}[l],T=/^\d{4}-\d{2}-\d{2}$/.test(a.dob)?$e({dob:a.dob}):null,K=Pt("signup"),Y=async()=>{let r=await K.getToken(),p;try{p=await tt(W,a.firstName.trim(),r)}finally{K.reset()}return p.skipped?(Z(!0),!1):(M(Date.now()),E(""),!0)},Q=async(r=m)=>{if(!(I||r.length!==6)){A(!0),d("");try{let p=await nt(W,r);B(p.emailToken),k(W),A(!1),S(20),q(N("password"))}catch(p){A(!1),d(p.message),E("")}}},H=(()=>{let r=a.password,p=0;return r.length>=8&&p++,r.length>=12&&p++,/[A-Z]/.test(r)&&/[a-z]/.test(r)&&p++,(/\d/.test(r)||/[^\w]/.test(r))&&p++,[null,{l:"Weak",c:"#FF453A",w:25},{l:"Okay",c:"#FF9F0A",w:50},{l:"Good",c:"#30D158",w:75},{l:"Strong",c:"#30D158",w:100}][p]})(),ae=async()=>{A(!0),d("");try{Fe(!0),await Xe({firstName:a.firstName.trim(),lastName:a.lastName.trim(),username:D,email:W,password:a.password,emailToken:$,dob:a.dob,consent:c}),S(20)}catch(r){Fe(!1),A(!1);let p=r.message.toLowerCase(),de=r.data?.needsEmailCode?N("email"):r.data?.tooYoung?N("dob"):p.includes("username")?N("username"):p.includes("email")?N("email"):-1;r.data?.needsEmailCode&&(k(""),B("")),de>=0&&(R("back"),b(de)),d(r.message)}},V=async r=>{if(r?.preventDefault(),!(!ne||I)){if(l==="code")return Q();if(l==="username"){A(!0);try{if((await et({username:D})).username===!1){A(!1),d(`@${D} is taken. Try another.`);return}}catch(p){if(!p.offline){A(!1),d(p.message);return}}A(!1)}if(l==="email"){if(O===W||j){q(N("password"));return}A(!0);try{let p=await Y();A(!1),q(N(p?"code":"password"))}catch(p){A(!1),d(p.message)}return}if(s===le.length-1)return ae();q(s+1)}},se=j?le.length-1:le.length,X=j&&s>N("code")?s-1:s;return t`<form class="auth" onSubmit=${V} novalidate>
    <${Le} step=${X} total=${se} dir=${w} onBack=${te}>
      ${l==="name"&&t`
        <${z} emoji="👋" title="First, what’s your name?" sub="This is how Renuvia will greet you." />
        <div class="wiz-pair">
          <${P} inputRef=${C} placeholder="First name" autocomplete="given-name" autocapitalize="words" enterkeyhint="next" maxlength="50" value=${a.firstName} onInput=${r=>{d(""),h({...a,firstName:Ie(r.target.value)})}} />
          <${P} placeholder="Last name" autocomplete="family-name" autocapitalize="words" enterkeyhint="next" maxlength="50" value=${a.lastName} onInput=${r=>{d(""),h({...a,lastName:Ie(r.target.value)})}} />
        </div>`}

      ${l==="dob"&&t`
        <${z} emoji="🎂" title="When’s your birthday?" sub=${`Renuvia is for people aged ${J} and over. Under 18? Your profile stays private and only buddies can see it.`} />
        <${Pe} value=${a.dob} onChange=${r=>{d(""),h({...a,dob:r})}} />
        ${T!=null&&T<J&&t`<p class="wiz-err">Sorry, Renuvia is for people aged ${J} and over. If you want help quitting, talk to a parent, your GP or visit talktofrank.com.</p>`}`}

      ${l==="username"&&t`
        <${z} emoji="✨" title=${`Nice to meet you, ${a.firstName.trim()}. Pick a username.`} sub="You can log in with it. Letters, numbers, dots and underscores." />
        <div class="wiz-at"><span>@</span><${P} inputRef=${C} placeholder="yourname" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" enterkeyhint="next" maxlength="20" value=${a.username} onInput=${L("username")} /></div>
        ${D&&!Rt.test(D)&&t`<p class="wiz-hint">3–20 characters, no spaces.</p>`}`}

      ${l==="email"&&t`
        <${z} emoji="✉️" title="What’s your email?" sub="Used to log in. Renuvia won’t send you marketing." />
        <${P} inputRef=${C} type="email" inputmode="email" placeholder="you@example.com" autocomplete="email" autocapitalize="none" autocorrect="off" spellcheck="false" enterkeyhint="next" value=${a.email} onInput=${L("email")} />
        ${we(a.email)&&t`<button type="button" class="email-fix" onClick=${()=>{S(10),d(""),h({...a,email:we(a.email)})}}>
          Did you mean <b>${we(a.email)}</b>? <span>Use it</span></button>`}
        ${!j&&O!==W&&t`<p class="wiz-hint">We’ll email you a 6-digit code to confirm it’s you.</p>`}`}

      ${l==="code"&&t`
        <${z} emoji="📬" title="Check your email." sub=${t`We sent a 6-digit code to <b class="wiz-em">${W}</b>. It can take a minute, so check spam too.`} />
        <${fe} email=${W} />
        <${ie} inputRef=${C} value=${m} onChange=${r=>{d(""),E(r)}} onComplete=${Q} />
        <${re} sentAt=${v} onResend=${async()=>{d("");try{await Y(),ee("New code sent")}catch(r){d(r.message)}}} />
        <p class="wiz-hint center">Already have a Renuvia account with this email? We’ll have emailed you to log in instead.</p>
        <button type="button" class="link center-link" onClick=${()=>q(N("email"))}>Wrong email? Change it</button>`}

      ${l==="password"&&t`
        <${z} emoji="🔒" title="Finally, create a password." sub="At least 8 characters. A short phrase is easy to remember and hard to guess." />
        <div class="wiz-pw">
          <${P} inputRef=${C} type=${y?"text":"password"} placeholder="Password" autocomplete="new-password" enterkeyhint="done" value=${a.password} onInput=${L("password")} />
          <${he} on=${y} set=${U} />
        </div>
        ${a.password&&t`<div class="pw-meter"><i style="width:${H?H.w:10}%;background:${H?H.c:"#FF453A"}"></i></div>
          <p class="wiz-hint">${a.password.length<8?`${8-a.password.length} more character${8-a.password.length===1?"":"s"}`:H?.l}</p>`}
        <label class="consent">
          <input type="checkbox" checked=${c} onChange=${r=>{S(6),x(r.target.checked)}} />
          <span class="consent-box">${_.check()}</span>
          <span>I’ve read the <button type="button" class="link inline" onClick=${r=>{r.preventDefault(),It()}}>privacy notice</button> and agree to Renuvia storing what I’m quitting, my check-ins and health details to run the app.</span>
        </label>
        <p class="wiz-fine">Your data is encrypted on Renuvia’s server. Export or delete everything any time in Profile.</p>`}

      <${ue}>${g}<//>
      <div class="ts-box" ref=${K.box}></div>
      <div class="wiz-actions">
        <button class="btn btn-primary block big" type="submit" disabled=${!ne||I}>
          ${I?{password:"Creating Your Account…",email:"Sending Code…",code:"Confirming…"}[l]||"Checking…":l==="password"?"Create Account":l==="code"?"Confirm":"Continue"}
        </button>
        ${l==="name"&&t`<button type="button" class="link center-link" onClick=${n}>Already have an account? Log in</button>`}
      </div>
    <//>
  </form>`}function At({back:i,toSignup:n,startReset:s=!1}){let[b,w]=o(s);return b?t`<${Wt} back=${()=>w(!1)} />`:t`<${Bt} back=${i} toSignup=${n} forgot=${()=>w(!0)} />`}function Wt({back:i}){let[n,s]=o(0),[b,w]=o("fwd"),[R,a]=o(""),[h,c]=o(""),[x,g]=o(""),[d,I]=o(0),[A,y]=o(""),[U,m]=o(!1),E=ce(n),v=R.trim().toLowerCase(),M=k=>{S(),y(""),w(k>n?"fwd":"back"),s(k)},$=async()=>{await at(v),I(Date.now()),c("")},B=async k=>{if(k?.preventDefault(),!U){m(!0),y("");try{if(n===0){await $(),m(!1),M(1);return}if(n===1){m(!1),M(2);return}await st(v,h,x),S(20),ee("Password changed. You’re logged in.")}catch(j){m(!1),y(j.message),n===2&&/code/i.test(j.message)&&(w("back"),s(1),c(""))}}},O=[Nt.test(v),h.length===6,x.length>=8][n];return t`<form class="auth" onSubmit=${B} novalidate>
    <${Le} step=${n} total=${3} dir=${b} onBack=${n===0?i:()=>M(n-1)} badge="Reset">
      ${n===0&&t`<${z} emoji="🔐" title="Forgot your password?" sub="Enter your account’s email and we’ll send you a code to set a new one." />
        <${P} inputRef=${E} type="email" inputmode="email" placeholder="you@example.com" autocomplete="email" autocapitalize="none" autocorrect="off" spellcheck="false" value=${R} onInput=${k=>{y(""),a(k.target.value)}} />`}
      ${n===1&&t`<${z} emoji="📬" title="Check your email." sub=${t`If there’s an account for <b class="wiz-em">${v}</b>, a 6-digit code is on its way. Check spam too.`} />
        <${fe} email=${v} />
        <${ie} inputRef=${E} value=${h} onChange=${k=>{y(""),c(k)}} onComplete=${()=>M(2)} />
        <${re} sentAt=${d} onResend=${async()=>{try{await $(),ee("New code sent")}catch(k){y(k.message)}}} />`}
      ${n===2&&t`<${z} emoji="🔒" title="Choose a new password." sub="At least 8 characters. You’ll be logged out on other devices." />
        <${P} inputRef=${E} type="password" placeholder="New password" autocomplete="new-password" value=${x} onInput=${k=>{y(""),g(k.target.value)}} />`}
      <${ue}>${A}<//>
      <div class="wiz-actions">
        <button class="btn btn-primary block big" type="submit" disabled=${!O||U}>${U?"One Moment…":["Send Code","Continue","Set Password and Log In"][n]}</button>
      </div>
    <//>
  </form>`}function Bt({back:i,toSignup:n,forgot:s}){let[b,w]=o(""),[R,a]=o(""),[h,c]=o(!1),[x,g]=o(""),[d,I]=o(!1),A=ce(0),y=Pt("login"),U=async l=>{if(l.preventDefault(),!(!b.trim()||!R||d)){g(""),I(!0);try{let C;try{C=await xe(b.trim(),R,y.peek())}catch(L){if(!L.data?.turnstile)throw L;y.reset();let N=await y.getToken();if(!N)throw new Error("Couldn’t confirm you’re a person. Wait a moment and try again.");C=await xe(b.trim(),R,N)}finally{y.reset()}if(C.codeRequired){E({ticket:C.ticket,emailHint:C.emailHint}),B(Date.now()),M(""),I(!1),S(10);return}S(20)}catch(C){g(C.message),I(!1)}}},[m,E]=o(null),[v,M]=o(""),[$,B]=o(0),[O,k]=o(!0),j=ce(m?.ticket),Z=async(l=v)=>{if(!(d||l.length!==6)){g(""),I(!0);try{await ot(m.ticket,l,O),S(20)}catch(C){I(!1),M(""),g(C.message),C.status===401&&(E(null),a(""))}}};return m?t`<form class="auth" onSubmit=${l=>{l.preventDefault(),Z()}} novalidate>
    <div class="wiz">
      <div class="wiz-top"><button class="icon-btn" type="button" onClick=${()=>{E(null),g(""),I(!1)}} aria-label="Back">${_.left()}</button></div>
      <div class="wiz-body fwd" key="code">
        <${z} emoji="📬" title="Check your email." sub=${t`To keep your account safe, we sent a 6-digit code to <b class="wiz-em">${m.emailHint}</b>. Check spam too.`} />
        <${fe} email=${m.emailHint} />
        <${ie} inputRef=${j} value=${v} onChange=${l=>{g(""),M(l)}} onComplete=${Z} />
        <div class="card list remember"><div class="row">
          <span class="row-main"><span class="row-title">Remember this device</span><span class="row-sub">Skip the code here for 30 days. Your password is still needed.</span></span>
          <${ut} on=${O} label="Remember this device" onChange=${k} />
        </div></div>
        <${re} sentAt=${$} onResend=${async()=>{try{await it(m.ticket),B(Date.now()),M(""),ee("New code sent")}catch(l){g(l.message),l.status===401&&E(null)}}} />
        <${ue}>${x}<//>
        <div class="wiz-actions">
          <button class="btn btn-primary block big" type="submit" disabled=${v.length!==6||d}>${d?"Checking…":"Log in"}</button>
        </div>
      </div>
    </div>
  </form>`:t`<form class="auth" onSubmit=${U} novalidate>
    <div class="wiz">
      <div class="wiz-top"><button class="icon-btn" type="button" onClick=${i} aria-label="Back">${_.left()}</button></div>
      <div class="wiz-body fwd">
        <${z} emoji="🔑" title="Welcome back." sub="Log in with your username or email." />
        <${P} inputRef=${A} placeholder="Username or email" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" enterkeyhint="next" value=${b} onInput=${l=>{g(""),w(l.target.value)}} />
        <div class="wiz-pw mt12">
          <${P} type=${h?"text":"password"} placeholder="Password" autocomplete="current-password" enterkeyhint="go" value=${R} onInput=${l=>{g(""),a(l.target.value)}} />
          <${he} on=${h} set=${c} />
        </div>
        <div class="ts-box" ref=${y.box}></div>
        <${ue}>${x}<//>
        <div class="wiz-actions">
          <button class="btn btn-primary block big" type="submit" disabled=${!b.trim()||!R||d}>${d?"Logging in…":"Log in"}</button>
          <button type="button" class="link center-link" onClick=${s}>Forgot your password?</button>
          <button type="button" class="link center-link" onClick=${n}>New here? Create an account</button>
        </div>
      </div>
    </div>
  </form>`}var ve=["dob","habits","details","ready"],xt=()=>Ue(new Date);function sn({user:i}){let n=Ae(),s=Qe(n.profile),b=!!i.dob,[w,R]=o(b?1:0),[a,h]=o("fwd"),c=ve[w],x=ce(w),[g,d]=o(n.profile.dob||i.dob||""),[I,A]=o("cm"),[y,U]=o("kg"),[m,E]=o(()=>{let e=n.profile.heightCm,f=e?e/2.54:0;return{cm:e?String(e):"",ft:e?String(Math.floor(f/12)):"",inch:e?String(Math.round(f%12)):""}}),[v,M]=o(()=>{let e=s?+s.toFixed(1):0,f=e*2.20462;return{kg:e?String(e):"",st:e?String(Math.floor(f/14)):"",lb:e?String(Math.round(f%14)):""}}),[$,B]=o(()=>n.quits.map(e=>e.kind)),[O,k]=o(()=>n.quits.find(e=>e.kind==="other")?.label||""),[j,Z]=o(()=>Object.fromEntries(n.quits.map(e=>[e.kind,{start:e.start,monthly:Ze(e),per:e.costPer||"month"}]))),[l,C]=o(()=>n.reasons.map(e=>e.text)),[L,N]=o(""),[q,te]=o(""),[D,W]=o(""),ne=()=>Math.random().toString(36).slice(2,8),[T,K]=o(()=>({avatar:n.social?.avatar||{style:["adventurer","big-smile","lorelei","notionists"][Math.floor(Math.random()*4)],seed:ne(),bg:["b6e3f4","c0aede","ffdfbf","c1f4c5"][Math.floor(Math.random()*4)]},banner:n.social?.banner||{style:["mesh","aurora"][Math.floor(Math.random()*2)],palette:Object.keys(De)[Math.floor(Math.random()*Object.keys(De).length)],seed:ne()}})),Y=I==="cm"?parseFloat(m.cm):(parseFloat(m.ft)||0)*30.48+(parseFloat(m.inch)||0)*2.54,Q=y==="kg"?parseFloat(v.kg):((parseFloat(v.st)||0)*14+(parseFloat(v.lb)||0))/2.20462,H=/^\d{4}-\d{2}-\d{2}$/.test(g),ae=H?$e({dob:g}):null,V=e=>j[e]||{start:xt(),monthly:"",per:"month"},se={dob:H&&ae>=J,height:Y>=100&&Y<=250,weight:Q>=30&&Q<=300,habits:!$.includes("other")||O.trim(),details:$.every(e=>{let f=V(e);return f.start&&!Number.isNaN(He(f.start).getTime())}),why:!0,train:!0,look:!0,ready:!0}[c],X=e=>{S(),h(e>w?"fwd":"back"),R(e),window.scrollTo(0,0)},r=e=>{if(e?.preventDefault(),!!se){if(c==="habits"&&$.length===0){X(ve.indexOf("ready"));return}X(w+1)}},p=()=>{if(c==="ready"&&$.length===0){X(ve.indexOf("habits"));return}X(w-1)},de=e=>{if(S(),$.includes(e)){B($.filter(f=>f!==e));return}B([...$,e]),j[e]||Z({...j,[e]:{start:xt(),monthly:"",per:"month"}})},ye=(e,f)=>Z({...j,[e]:{...V(e),...f}}),ke=e=>{e=e.trim(),!(!e||l.includes(e))&&(S(10),C([...l,e]),N(""))},Et=()=>{S(25),Ke(e=>{e.profile.dob=g,Y>=100&&Y<=250&&(e.profile.heightCm=Math.round(Y));let f=+Q.toFixed(1);if(f>=30&&f<=300&&(!s||Math.abs(s-f)>=.05)){let u=qe();e.profile.weights=(e.profile.weights||[]).filter(oe=>oe.date!==u),e.profile.weights.push({date:u,kg:f})}let F=Object.fromEntries(e.quits.map(u=>[u.kind,u]));e.quits=$.map(u=>{let oe=Re(u),pe=V(u);return{best:0,resets:[],...F[u]||{},id:F[u]?.id||u,kind:u,label:u==="other"?O.trim():F[u]?.label||oe.label,emoji:F[u]?.emoji||oe.emoji,color:F[u]?.color||oe.color,start:pe.start,monthly:_e(parseFloat(pe.monthly)||0,pe.per||"month"),costPer:pe.per||"month"}});let G=new Set(e.reasons.map(u=>u.text));l.filter(u=>!G.has(u)).forEach(u=>e.reasons.push({id:Ge(),text:u})),e.reasons=e.reasons.filter(u=>l.includes(u.text)),e.social={...e.social,avatar:T.avatar,banner:T.banner},e.setupDone=!0,e.setupShort=!0}),D&&!Ae().fitness.routines.some(e=>e.prog===D)&&zt(D,{quiet:!0}),bt()&&yt(),!i.dob&&g&&rt({dob:g}).catch(()=>{}),ee(`Welcome to Renuvia, ${i.firstName}`)},Ft=async()=>{te("");try{await ht(),te("on"),S(15)}catch(e){te(e.message)}},Ce=se&&c==="weight"?Je(Q,Y):null,Mt=c==="why"&&l.length===0?"Skip for now":c==="habits"&&$.length===0?"Nothing, I’m here for fitness":c==="train"&&!D?"Not now":"Continue";return t`<form class="auth" onSubmit=${r} novalidate>
    <${Le} step=${w} total=${ve.length} dir=${a} onBack=${w>(b?1:0)?p:null} badge="Day Zero">
      ${c==="dob"&&t`
        <${z} emoji="🎂" title=${`Hi ${i.firstName}. When’s your birthday?`} sub="Day Zero sets your baseline. Only you can see this." />
        <${Pe} value=${g} onChange=${d} />
        ${H&&t`<p class="wiz-big-note">${ae} years old</p>`}
        ${H&&ae<J&&t`<${ue}>Renuvia is for ages ${J} and up.<//>`}`}

      ${c==="height"&&t`
        <${z} emoji="📏" title="How tall are you?" />
        <div class="wiz-unit"><${be} options=${[{value:"cm",label:"cm"},{value:"ft",label:"ft & in"}]} value=${I} onChange=${A} /></div>
        ${I==="cm"?t`<div class="wiz-num"><${P} inputRef=${x} type="number" inputmode="decimal" placeholder="181" value=${m.cm} onInput=${e=>E({...m,cm:e.target.value})} /><span>cm</span></div>`:t`<div class="wiz-pair">
              <div class="wiz-num"><${P} inputRef=${x} type="number" inputmode="numeric" placeholder="5" value=${m.ft} onInput=${e=>E({...m,ft:e.target.value})} /><span>ft</span></div>
              <div class="wiz-num"><${P} type="number" inputmode="numeric" placeholder="11" value=${m.inch} onInput=${e=>E({...m,inch:e.target.value})} /><span>in</span></div></div>`}`}

      ${c==="weight"&&t`
        <${z} emoji="⚖️" title="And your weight?" sub="Used for BMI and to track changes over time." />
        <div class="wiz-unit"><${be} options=${[{value:"kg",label:"kg"},{value:"st",label:"st & lb"}]} value=${y} onChange=${U} /></div>
        ${y==="kg"?t`<div class="wiz-num"><${P} inputRef=${x} type="number" inputmode="decimal" step="0.1" placeholder="70.2" value=${v.kg} onInput=${e=>M({...v,kg:e.target.value})} /><span>kg</span></div>`:t`<div class="wiz-pair">
              <div class="wiz-num"><${P} inputRef=${x} type="number" inputmode="numeric" placeholder="11" value=${v.st} onInput=${e=>M({...v,st:e.target.value})} /><span>st</span></div>
              <div class="wiz-num"><${P} type="number" inputmode="decimal" placeholder="1" value=${v.lb} onInput=${e=>M({...v,lb:e.target.value})} /><span>lb</span></div></div>`}
        ${Ce&&t`<p class="wiz-big-note">BMI ${Ce.toFixed(1)} · ${Ve(Ce).label}</p>`}`}

      ${c==="habits"&&t`
        <${z} emoji="🚪" title="What are you leaving behind?" sub="Pick everything you’re quitting. Each gets its own counter, milestones and money tracker." />
        <div class="pick-grid">
          ${We.map(e=>t`<button type="button" class="pick ${$.includes(e.kind)?"on":""}" style="--c:${e.color}" onClick=${()=>de(e.kind)} aria-pressed=${$.includes(e.kind)}>
            <span class="pick-e" aria-hidden="true">${e.emoji}</span><span class="pick-l">${e.label}</span><span class="pick-tick">${_.check()}</span>
          </button>`)}
        </div>
        ${$.includes("other")&&t`<${P} class="wiz-in mt12" placeholder="What is it? e.g. Social media" maxlength="24" value=${O} onInput=${e=>k(e.target.value)} />`}`}

      ${c==="details"&&t`
        <${z} emoji="🗓️" title="When did you stop?" sub="The last time you used it. Quitting soon? Pick the date and Renuvia counts down to it." />
        ${$.map(e=>{let f=Re(e),F=V(e);return t`<div class="card dz-q" key=${e}>
            <div class="dz-q-h"><span class="row-ic" style="background:${f.color}"><${$t} q=${f} /></span><b>${e==="other"?O:f.label}</b></div>
            <label class="dz-f"><span>Quit</span><input type="datetime-local" value=${F.start} onInput=${G=>ye(e,{start:G.target.value})} /></label>
            <div class="dz-per"><${be} small options=${[{value:"week",label:"Per week"},{value:"month",label:"Per month"}]} value=${F.per||"month"}
              onChange=${G=>{let u=parseFloat(F.monthly)||0;ye(e,{per:G,monthly:u&&G!==(F.per||"month")?String(Math.round((G==="week"?u/(52/12):u*(52/12))*100)/100):F.monthly})}} /></div>
            <label class="dz-f"><span>Cost per ${F.per==="week"?"week":"month"}</span><span class="dz-money">£<input type="number" inputmode="decimal" placeholder="0" value=${F.monthly} onInput=${G=>ye(e,{monthly:G.target.value})} /></span></label>
            ${parseFloat(F.monthly)>0&&t`<p class="dz-save">${Ye(parseFloat(F.monthly)*(F.per==="week"?52:12),0)} a year back in your pocket</p>`}
          </div>`})}`}

      ${c==="why"&&t`
        <${z} emoji="💙" title="Why are you doing this?" sub="In your own words. Renuvia shows these when cravings hit." />
        <div class="wiz-add">
          <${P} inputRef=${x} placeholder="I’m doing this because…" maxlength="140" enterkeyhint="done" value=${L} onInput=${e=>N(e.target.value)}
            onKeyDown=${e=>{e.key==="Enter"&&(e.preventDefault(),ke(L))}} />
          <button type="button" class="btn btn-primary sm" disabled=${!L.trim()} onClick=${()=>ke(L)}>Add</button>
        </div>
        ${l.length>0&&t`<div class="card list mt12">${l.map(e=>t`<div class="row pop" key=${e}>
          <span class="row-main"><span class="row-title">${e}</span></span>
          <button type="button" class="icon-btn muted" aria-label="Remove" onClick=${()=>C(l.filter(f=>f!==e))}>${_.trash()}</button></div>`)}</div>`}
        <div class="chip-row dz-ideas">${Be.filter(e=>!l.includes(e)).slice(0,5).map(e=>t`<button type="button" class="chip big" onClick=${()=>ke(e)}>+ ${e}</button>`)}</div>`}

      ${c==="train"&&t`
        <${z} emoji="🏋️" title=${$.length?"Want to train too?":"Let’s get you training."} sub="Pick a starter plan and it’ll be waiting in Fitness. You can change it, or build your own, any time." />
        <div class="dz-plans">
          ${St.map(e=>t`<button type="button" key=${e.id} class="card dz-plan ${D===e.id?"on":""}" aria-pressed=${D===e.id} onClick=${()=>{S(),W(D===e.id?"":e.id)}}>
            <span class="row-ic tinted dz-plan-ic" style=${`--c:${e.color}`}>${pt({icon:e.icon})?.s()}</span><span class="row-main"><b>${e.name}</b><small>${e.level} · ${e.days} · ${e.eq}</small></span><span class="pick-tick">${_.check()}</span>
          </button>`)}
        </div>`}

      ${c==="look"&&t`
        <${z} emoji="🎨" title="Make it yours." sub="Pick a cartoon avatar and a banner. Only your buddies see your profile unless you make it public later." />
        <div class="ep-top dz-look">
          <button type="button" class="ep-banner" aria-label="Change banner" onClick=${()=>Te(T.banner,e=>K({...T,banner:e}))}><${kt} b=${T.banner} /><span class="ph-banner-edit">🎨</span></button>
          <button type="button" class="ep-av" aria-label="Change avatar" onClick=${()=>Oe(T.avatar,e=>K({...T,avatar:e}))}><${Ct} a=${T.avatar} name=${i.firstName} size=${104} /></button>
          <div class="dz-look-name">${i.firstName} ${i.lastName}<span>@${i.username}</span></div>
        </div>
        <div class="dz-look-btns">
          <button type="button" class="btn btn-tinted" onClick=${()=>Oe(T.avatar,e=>K({...T,avatar:e}))}>Change Avatar</button>
          <button type="button" class="btn btn-tinted" onClick=${()=>Te(T.banner,e=>K({...T,banner:e}))}>Change Banner</button>
        </div>`}

      ${c==="ready"&&t`
        <div class="dz-ready">
          <div class="ready-ring"><span>✓</span></div>
          <h1 class="wiz-q center">You’re set, ${i.firstName}.</h1>
          <p class="wiz-sub center">${$.length?`Tracking ${$.length} ${$.length===1?"thing":"things"}. Every hour from here counts.`:`${D?"Your training plan is waiting in Fitness.":"Head to Fitness to start your first workout."}`}</p>
        </div>
        <div class="card list">
          <div class="row"><span class="row-ic" style="background:#FF453A">${Ne("ui:bell")}</span>
            <span class="row-main"><span class="row-title">Reminders and milestones</span>
              <span class="row-sub">${q==="on"?"On. You’re all set.":q||(Ee()?"A nudge when you hit milestones and at check-in time.":"Add Renuvia to your Home Screen first, then turn these on in Profile.")}</span></span>
            ${Ee()&&q!=="on"&&t`<button type="button" class="btn btn-tinted sm" onClick=${Ft}>Turn on</button>`}
          </div>
        </div>
        <${Me} />`}

      <div class="wiz-actions">
        ${c==="ready"?t`<button type="button" class="btn btn-primary block big glow" onClick=${Et}>Start My New Standard</button>`:t`<button type="submit" class="btn btn-primary block big" disabled=${!se}>${Mt}</button>`}
      </div>
    <//>
  </form>`}export{an as AuthScreen,ie as CodeInput,sn as DayZero,he as EyeButton,J as MIN_AGE,re as Resend,Dt as consumeNewSignup};
