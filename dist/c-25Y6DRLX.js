import{j as yt}from"./c-JQ277CUP.js";import{c as vt}from"./c-M4WQJ3OH.js";import{e as Re,f as ut,l as dt,p as mt,r as pt,s as $t,t as bt,v as De,x as ht}from"./c-LDFEZV4L.js";import{b as wt}from"./c-5DOQB62R.js";import{c as Fe,i as gt,j as Te}from"./c-2JRJQ2QX.js";import"./c-2CY75PLI.js";import{a as Ee,d as ft,e as Me}from"./c-D2VP3267.js";import{a as Pe,b as Dt,c as he,d as ie,e as re,f as fe,g as ge}from"./c-FW25ICKF.js";import{P as it,g as Qe,h as Ve,i as Xe,j as et,k as tt,l as nt,m as Ae,n as at,o as st,r as ot}from"./c-YJQ2UKYE.js";import{Aa as Ie,Ba as x,Ca as rt,Da as G,H as Le,J as Be,K as Ye,Ma as be,Na as lt,P as He,Q as Ue,S as Ne,Ua as ee,W as qe,Xa as ct,b as i,c as Ce,da as _e,e as pe,ea as Ge,f as n,g as ze,j as Oe,k as xe,oa as Ke,pa as $e,qa as Je,ra as Ze,u as We}from"./c-T7RHULPQ.js";var zt=ct(()=>import("./c-BSYLXMZ7.js"),"openPrivacy"),Q=16,kt=/^[a-zA-Z0-9_.]{3,20}$/,xt=/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;function je({step:s,total:t,dir:o,onBack:p,badge:h,children:m}){return n`<div class="wiz">
    <div class="wiz-top">
      ${p?n`<button class="icon-btn" type="button" onClick=${p} aria-label="Back">${G.left()}</button>`:n`<span class="wiz-spacer"></span>`}
      <div class="wiz-bar" role="progressbar" aria-valuemin="0" aria-valuemax=${t} aria-valuenow=${s+1}><i style="width:${(s+1)/t*100}%"></i></div>
      <span class="wiz-badge">${h||`${s+1}/${t}`}</span>
    </div>
    <div class="wiz-body ${o}" key=${s}>${m}</div>
  </div>`}function I({emoji:s,title:t,sub:o}){return n`${s&&n`<div class="wiz-emoji">${s}</div>`}<h1 class="wiz-q">${t}</h1>${o&&n`<p class="wiz-sub">${o}</p>`}`}function ce(s){let t=pe();return Ce(()=>{let o=setTimeout(()=>t.current?.focus({preventScroll:!0}),380);return()=>clearTimeout(o)},[s]),t}function P({inputRef:s,...t}){return n`<input class="wiz-in" ref=${s} ...${t} />`}function ue({children:s}){return s?n`<p class="wiz-err" role="alert">${s}</p>`:null}var we=null;function Et(){return window.turnstile?Promise.resolve(window.turnstile):(we||(we=new Promise((s,t)=>{let o=document.createElement("script");o.src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit",o.async=!0,o.onload=()=>s(window.turnstile),o.onerror=()=>{we=null,t(new Error("turnstile"))},document.head.appendChild(o)})),we)}function Nt(){let s=pe(),t=pe({key:"",id:null,token:"",waiters:[]});return Ce(()=>{let m=!1;return it().then(async a=>{if(m||!a.turnstileSiteKey)return;t.current.key=a.turnstileSiteKey;let C=await Et();m||!s.current||(t.current.id=C.render(s.current,{sitekey:a.turnstileSiteKey,appearance:"interaction-only",theme:"dark",callback:d=>{t.current.token=d,t.current.waiters.splice(0).forEach(z=>z(d))},"expired-callback":()=>{t.current.token=""},"error-callback":()=>{t.current.token=""}}))}).catch(()=>{}),()=>{m=!0;try{t.current.id!=null&&window.turnstile?.remove(t.current.id)}catch{}}},[]),{box:s,getToken:()=>{let m=t.current;return m.key?m.token?Promise.resolve(m.token):new Promise(a=>{m.waiters.push(a),setTimeout(()=>a(""),15e3)}):Promise.resolve("")},reset:()=>{let m=t.current;m.token="";try{m.id!=null&&window.turnstile.reset(m.id)}catch{}},peek:()=>t.current.token}}function en(){let[s,t]=i(location.hash==="#reset"?"reset":pt()?"install":"welcome");return s==="reset"?n`<${St} startReset back=${()=>{history.replaceState(null,"",location.pathname),t("welcome")}} toSignup=${()=>t("signup")} />`:s==="install"?n`<div class="auth ig-screen"><${bt} skipLabel=${mt().kind==="inapp"?"Continue here anyway":"Continue in the browser"} onSkip=${()=>{$t(),t("welcome")}} /></div>`:s==="signup"?n`<${Tt} back=${()=>t("welcome")} toLogin=${()=>t("login")} />`:s==="login"?n`<${St} back=${()=>t("welcome")} toSignup=${()=>t("signup")} />`:n`<div class="auth welcome">
    <div class="wl-sky" aria-hidden="true"><i class="o1"></i><i class="o2"></i><i class="o3"></i></div>
    <div class="wl-hero">
      <div class="wl-mark">
        <svg class="wl-ring" viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="54" /><circle class="fg" cx="60" cy="60" r="54" /></svg>
        <img src="icons/icon-192-v3.png" alt="" width="84" height="84" class="wl-logo" />
      </div>
      <h1 class="wl-name">NOVUM</h1>
      <p class="wl-tag">${ze.map((o,p)=>n`<span>${p===ze.length-1?n`<b>${o}</b>`:o}</span>`)}</p>
    </div>
    <${Ft} />
    <div class="wl-actions">
      ${Fe()&&n`<p class="add-hint">🤝 Sign up or log in and you can add <b>@${Fe()}</b> as your buddy straight away.</p>`}
      <button class="btn btn-primary block big glow" onClick=${()=>{x(),t("signup")}}>Get started. It’s free</button>
      <button class="btn btn-plain block big" onClick=${()=>{x(),t("login")}}>I already have an account</button>
      <p class="wl-fine">🔒 Private by default · Encrypted · <button type="button" class="link inline" onClick=${zt}>Privacy</button></p>
      <${De} />
    </div>
  </div>`}var Mt=Date.now()-(16*864e5+4*36e5+22*6e4);function Ft(){let t=rt(1e3)-Mt,o=Math.floor(t/864e5),p=Math.floor(t%864e5/36e5),h=Math.floor(t%36e5/6e4),m=Math.floor(t%6e4/1e3),a=d=>String(d).padStart(2,"0"),C=45*t/864e5/30.4375;return n`<div class="wl-demo" aria-hidden="true">
    <div class="wd-card wd-streak">
      <div class="wd-k">💨 Vaping free</div>
      <div class="wd-time"><b>${o}</b><small>d</small> <b>${a(p)}</b><small>h</small> <b>${a(h)}</b><small>m</small> <b class="dim">${a(m)}</b><small>s</small></div>
    </div>
    <div class="wd-row">
      <div class="wd-card wd-money"><div class="wd-k">💷 Saved</div><b>£${C.toFixed(2)}</b></div>
      <div class="wd-card wd-badge"><span>🏅</span><div><b>2 weeks</b><small>unlocked</small></div></div>
    </div>
    <div class="wd-card wd-cheer"><span class="wd-av">J</span><span><b>Jamie</b> sent you 💪 <small>keep going</small></span></div>
  </div>`}var le=["name","dob","username","email","code","password"];function Tt({back:s,toLogin:t}){let[o,p]=i(0),[h,m]=i("fwd"),[a,C]=i({firstName:"",lastName:"",username:"",email:"",password:"",dob:""}),[d,z]=i(!1),[c,r]=i(""),[g,v]=i(!1),[y,D]=i(!1),[f,E]=i(""),[k,F]=i(0),[w,Y]=i(""),[W,N]=i(""),[O,K]=i(!1),u=le[o],A=ce(o),L=l=>b=>{r(""),C({...a,[l]:b.target.value})},R=l=>le.indexOf(l),H=l=>{x(),r(""),m(l>o?"fwd":"back"),p(l)},te=()=>o===0?s():H(u==="password"?R("email"):o-1),T=a.username.trim().replace(/^@/,""),B=a.email.trim().toLowerCase(),ne={name:a.firstName.trim()&&a.lastName.trim(),dob:/^\d{4}-\d{2}-\d{2}$/.test(a.dob)&&$e({dob:a.dob})>=Q,username:kt.test(T),email:xt.test(B),code:f.length===6,password:a.password.length>=8&&d}[u],j=/^\d{4}-\d{2}-\d{2}$/.test(a.dob)?$e({dob:a.dob}):null,_=Nt(),J=async()=>{let l=await _.getToken(),b;try{b=await Xe(B,a.firstName.trim(),l)}finally{_.reset()}return b.skipped?(K(!0),!1):(F(Date.now()),E(""),!0)},Z=async(l=f)=>{if(!(g||l.length!==6)){v(!0),r("");try{let b=await et(B,l);Y(b.emailToken),N(B),v(!1),x(20),H(R("password"))}catch(b){v(!1),r(b.message),E("")}}},U=(()=>{let l=a.password,b=0;return l.length>=8&&b++,l.length>=12&&b++,/[A-Z]/.test(l)&&/[a-z]/.test(l)&&b++,(/\d/.test(l)||/[^\w]/.test(l))&&b++,[null,{l:"Weak",c:"#FF453A",w:25},{l:"Okay",c:"#FF9F0A",w:50},{l:"Good",c:"#30D158",w:75},{l:"Strong",c:"#30D158",w:100}][b]})(),ae=async()=>{v(!0),r("");try{Pe(!0),await Qe({firstName:a.firstName.trim(),lastName:a.lastName.trim(),username:T,email:B,password:a.password,emailToken:w,dob:a.dob,consent:d}),x(20)}catch(l){Pe(!1),v(!1);let b=l.message.toLowerCase(),de=l.data?.needsEmailCode?R("email"):l.data?.tooYoung?R("dob"):b.includes("username")?R("username"):b.includes("email")?R("email"):-1;l.data?.needsEmailCode&&(N(""),Y("")),de>=0&&(m("back"),p(de)),r(l.message)}},V=async l=>{if(l?.preventDefault(),!(!ne||g)){if(u==="code")return Z();if(u==="username"){v(!0);try{if((await Ve({username:T})).username===!1){v(!1),r(`@${T} is taken. Try another.`);return}}catch(b){if(!b.offline){v(!1),r(b.message);return}}v(!1)}if(u==="email"){if(W===B||O){H(R("password"));return}v(!0);try{let b=await J();v(!1),H(R(b?"code":"password"))}catch(b){v(!1),r(b.message)}return}if(o===le.length-1)return ae();H(o+1)}},se=O?le.length-1:le.length,X=O&&o>R("code")?o-1:o;return n`<form class="auth" onSubmit=${V} novalidate>
    <${je} step=${X} total=${se} dir=${h} onBack=${te}>
      ${u==="name"&&n`
        <${I} emoji="👋" title="First, what’s your name?" sub="This is how Novum will greet you." />
        <div class="wiz-pair">
          <${P} inputRef=${A} placeholder="First name" autocomplete="given-name" autocapitalize="words" enterkeyhint="next" maxlength="50" value=${a.firstName} onInput=${l=>{r(""),C({...a,firstName:Ie(l.target.value)})}} />
          <${P} placeholder="Last name" autocomplete="family-name" autocapitalize="words" enterkeyhint="next" maxlength="50" value=${a.lastName} onInput=${l=>{r(""),C({...a,lastName:Ie(l.target.value)})}} />
        </div>`}

      ${u==="dob"&&n`
        <${I} emoji="🎂" title="When’s your birthday?" sub=${`Novum is for people aged ${Q} and over. Under 18? Your profile stays private and only buddies can see it.`} />
        <${At} value=${a.dob} onChange=${l=>{r(""),C({...a,dob:l})}} />
        ${j!=null&&j<Q&&n`<p class="wiz-err">Sorry, Novum is for people aged ${Q} and over. If you want help quitting, talk to a parent, your GP or visit talktofrank.com.</p>`}`}

      ${u==="username"&&n`
        <${I} emoji="✨" title=${`Nice to meet you, ${a.firstName.trim()}. Pick a username.`} sub="You can log in with it. Letters, numbers, dots and underscores." />
        <div class="wiz-at"><span>@</span><${P} inputRef=${A} placeholder="yourname" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" enterkeyhint="next" maxlength="20" value=${a.username} onInput=${L("username")} /></div>
        ${T&&!kt.test(T)&&n`<p class="wiz-hint">3–20 characters, no spaces.</p>`}`}

      ${u==="email"&&n`
        <${I} emoji="✉️" title="What’s your email?" sub="Used to log in. Novum won’t send you marketing." />
        <${P} inputRef=${A} type="email" inputmode="email" placeholder="you@example.com" autocomplete="email" autocapitalize="none" autocorrect="off" spellcheck="false" enterkeyhint="next" value=${a.email} onInput=${L("email")} />
        ${ge(a.email)&&n`<button type="button" class="email-fix" onClick=${()=>{x(10),r(""),C({...a,email:ge(a.email)})}}>
          Did you mean <b>${ge(a.email)}</b>? <span>Use it</span></button>`}
        ${!O&&W!==B&&n`<p class="wiz-hint">We’ll email you a 6-digit code to confirm it’s you.</p>`}`}

      ${u==="code"&&n`
        <${I} emoji="📬" title="Check your email." sub=${n`We sent a 6-digit code to <b class="wiz-em">${B}</b>. It can take a minute, so check spam too.`} />
        <${fe} email=${B} />
        <${ie} inputRef=${A} value=${f} onChange=${l=>{r(""),E(l)}} onComplete=${Z} />
        <${re} sentAt=${k} onResend=${async()=>{r("");try{await J(),ee("New code sent")}catch(l){r(l.message)}}} />
        <p class="wiz-hint center">Already have a Novum account with this email? We’ll have emailed you to log in instead.</p>
        <button type="button" class="link center-link" onClick=${()=>H(R("email"))}>Wrong email? Change it</button>`}

      ${u==="password"&&n`
        <${I} emoji="🔒" title="Finally, create a password." sub="At least 8 characters. A short phrase is easy to remember and hard to guess." />
        <div class="wiz-pw">
          <${P} inputRef=${A} type=${y?"text":"password"} placeholder="Password" autocomplete="new-password" enterkeyhint="done" value=${a.password} onInput=${L("password")} />
          <${he} on=${y} set=${D} />
        </div>
        ${a.password&&n`<div class="pw-meter"><i style="width:${U?U.w:10}%;background:${U?U.c:"#FF453A"}"></i></div>
          <p class="wiz-hint">${a.password.length<8?`${8-a.password.length} more character${8-a.password.length===1?"":"s"}`:U?.l}</p>`}
        <label class="consent">
          <input type="checkbox" checked=${d} onChange=${l=>{x(6),z(l.target.checked)}} />
          <span class="consent-box">${G.check()}</span>
          <span>I’ve read the <button type="button" class="link inline" onClick=${l=>{l.preventDefault(),zt()}}>privacy notice</button> and agree to Novum storing what I’m quitting, my check-ins and health details to run the app.</span>
        </label>
        <p class="wiz-fine">Your data is encrypted on Novum’s server. Export or delete everything any time in Profile.</p>`}

      <${ue}>${c}<//>
      <div class="ts-box" ref=${_.box}></div>
      <div class="wiz-actions">
        <button class="btn btn-primary block big" type="submit" disabled=${!ne||g}>
          ${g?{password:"Creating your account…",email:"Sending code…",code:"Confirming…"}[u]||"Checking…":u==="password"?"Create account":u==="code"?"Confirm":"Continue"}
        </button>
        ${u==="name"&&n`<button type="button" class="link center-link" onClick=${t}>Already have an account? Log in</button>`}
      </div>
    <//>
  </form>`}function St({back:s,toSignup:t,startReset:o=!1}){let[p,h]=i(o);return p?n`<${jt} back=${()=>h(!1)} />`:n`<${Ot} back=${s} toSignup=${t} forgot=${()=>h(!0)} />`}function jt({back:s}){let[t,o]=i(0),[p,h]=i("fwd"),[m,a]=i(""),[C,d]=i(""),[z,c]=i(""),[r,g]=i(0),[v,y]=i(""),[D,f]=i(!1),E=ce(t),k=m.trim().toLowerCase(),F=N=>{x(),y(""),h(N>t?"fwd":"back"),o(N)},w=async()=>{await tt(k),g(Date.now()),d("")},Y=async N=>{if(N?.preventDefault(),!D){f(!0),y("");try{if(t===0){await w(),f(!1),F(1);return}if(t===1){f(!1),F(2);return}await nt(k,C,z),x(20),ee("Password changed. You’re logged in.")}catch(O){f(!1),y(O.message),t===2&&/code/i.test(O.message)&&(h("back"),o(1),d(""))}}},W=[xt.test(k),C.length===6,z.length>=8][t];return n`<form class="auth" onSubmit=${Y} novalidate>
    <${je} step=${t} total=${3} dir=${p} onBack=${t===0?s:()=>F(t-1)} badge="Reset">
      ${t===0&&n`<${I} emoji="🔐" title="Forgot your password?" sub="Enter your account’s email and we’ll send you a code to set a new one." />
        <${P} inputRef=${E} type="email" inputmode="email" placeholder="you@example.com" autocomplete="email" autocapitalize="none" autocorrect="off" spellcheck="false" value=${m} onInput=${N=>{y(""),a(N.target.value)}} />`}
      ${t===1&&n`<${I} emoji="📬" title="Check your email." sub=${n`If there’s an account for <b class="wiz-em">${k}</b>, a 6-digit code is on its way. Check spam too.`} />
        <${fe} email=${k} />
        <${ie} inputRef=${E} value=${C} onChange=${N=>{y(""),d(N)}} onComplete=${()=>F(2)} />
        <${re} sentAt=${r} onResend=${async()=>{try{await w(),ee("New code sent")}catch(N){y(N.message)}}} />`}
      ${t===2&&n`<${I} emoji="🔒" title="Choose a new password." sub="At least 8 characters. You’ll be logged out on other devices." />
        <${P} inputRef=${E} type="password" placeholder="New password" autocomplete="new-password" value=${z} onInput=${N=>{y(""),c(N.target.value)}} />`}
      <${ue}>${v}<//>
      <div class="wiz-actions">
        <button class="btn btn-primary block big" type="submit" disabled=${!W||D}>${D?"One moment…":["Send code","Continue","Set password and log in"][t]}</button>
      </div>
    <//>
  </form>`}function Ot({back:s,toSignup:t,forgot:o}){let[p,h]=i(""),[m,a]=i(""),[C,d]=i(!1),[z,c]=i(""),[r,g]=i(!1),v=ce(0),y=Nt(),D=async u=>{if(u.preventDefault(),!(!p.trim()||!m||r)){c(""),g(!0);try{let A;try{A=await Ae(p.trim(),m,y.peek())}catch(L){if(!L.data?.turnstile)throw L;y.reset();let R=await y.getToken();if(!R)throw new Error("Couldn’t confirm you’re a person. Wait a moment and try again.");A=await Ae(p.trim(),m,R)}finally{y.reset()}if(A.codeRequired){E({ticket:A.ticket,emailHint:A.emailHint}),Y(Date.now()),F(""),g(!1),x(10);return}x(20)}catch(A){c(A.message),g(!1)}}},[f,E]=i(null),[k,F]=i(""),[w,Y]=i(0),[W,N]=i(!0),O=ce(f?.ticket),K=async(u=k)=>{if(!(r||u.length!==6)){c(""),g(!0);try{await at(f.ticket,u,W),x(20)}catch(A){g(!1),F(""),c(A.message),A.status===401&&(E(null),a(""))}}};return f?n`<form class="auth" onSubmit=${u=>{u.preventDefault(),K()}} novalidate>
    <div class="wiz">
      <div class="wiz-top"><button class="icon-btn" type="button" onClick=${()=>{E(null),c(""),g(!1)}} aria-label="Back">${G.left()}</button></div>
      <div class="wiz-body fwd" key="code">
        <${I} emoji="📬" title="Check your email." sub=${n`To keep your account safe, we sent a 6-digit code to <b class="wiz-em">${f.emailHint}</b>. Check spam too.`} />
        <${fe} email=${f.emailHint} />
        <${ie} inputRef=${O} value=${k} onChange=${u=>{c(""),F(u)}} onComplete=${K} />
        <div class="card list remember"><div class="row">
          <span class="row-main"><span class="row-title">Remember this device</span><span class="row-sub">Skip the code here for 30 days. Your password is still needed.</span></span>
          <${lt} on=${W} label="Remember this device" onChange=${N} />
        </div></div>
        <${re} sentAt=${w} onResend=${async()=>{try{await st(f.ticket),Y(Date.now()),F(""),ee("New code sent")}catch(u){c(u.message),u.status===401&&E(null)}}} />
        <${ue}>${z}<//>
        <div class="wiz-actions">
          <button class="btn btn-primary block big" type="submit" disabled=${k.length!==6||r}>${r?"Checking…":"Log in"}</button>
        </div>
      </div>
    </div>
  </form>`:n`<form class="auth" onSubmit=${D} novalidate>
    <div class="wiz">
      <div class="wiz-top"><button class="icon-btn" type="button" onClick=${s} aria-label="Back">${G.left()}</button></div>
      <div class="wiz-body fwd">
        <${I} emoji="🔑" title="Welcome back." sub="Log in with your username or email." />
        <${P} inputRef=${v} placeholder="Username or email" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" enterkeyhint="next" value=${p} onInput=${u=>{c(""),h(u.target.value)}} />
        <div class="wiz-pw mt12">
          <${P} type=${C?"text":"password"} placeholder="Password" autocomplete="current-password" enterkeyhint="go" value=${m} onInput=${u=>{c(""),a(u.target.value)}} />
          <${he} on=${C} set=${d} />
        </div>
        <div class="ts-box" ref=${y.box}></div>
        <${ue}>${z}<//>
        <div class="wiz-actions">
          <button class="btn btn-primary block big" type="submit" disabled=${!p.trim()||!m||r}>${r?"Logging in…":"Log in"}</button>
          <button type="button" class="link center-link" onClick=${o}>Forgot your password?</button>
          <button type="button" class="link center-link" onClick=${t}>New here? Create an account</button>
        </div>
      </div>
    </div>
  </form>`}var Wt=["January","February","March","April","May","June","July","August","September","October","November","December"];function At({value:s,onChange:t}){let[o,p,h]=s?s.split("-"):["","",""],m=new Date().getFullYear(),a=Array.from({length:90},(c,r)=>m-10-r),C=o&&p?new Date(+o,+p,0).getDate():31,d=(c,r,g)=>{if(c&&r&&g){let v=new Date(+c,+r,0).getDate();t(`${c}-${r}-${String(Math.min(+g,v)).padStart(2,"0")}`)}else t(`${c||""}-${r||""}-${g||""}`)},z=(c,r,g,v,y)=>n`<label class="dob-f ${y} ${r?"set":""}">
    <span class="dob-l">${c}</span>
    <select value=${r} onChange=${D=>{x(4),v(D.target.value)}}>
      <option value="" disabled selected=${!r}>${c}</option>
      ${g.map(D=>n`<option value=${D.v}>${D.t}</option>`)}
    </select>
    <span class="dob-v">${r?g.find(D=>D.v===r)?.t:"–"}</span>
  </label>`;return n`<div class="dob">
    ${z("Day",h,Array.from({length:C},(c,r)=>({v:String(r+1).padStart(2,"0"),t:String(r+1)})),c=>d(o,p,c),"dob-d")}
    ${z("Month",p,Wt.map((c,r)=>({v:String(r+1).padStart(2,"0"),t:c})),c=>d(o,c,h),"dob-m")}
    ${z("Year",o,a.map(c=>({v:String(c),t:String(c)})),c=>d(c,p,h),"dob-y")}
  </div>`}var ve=["dob","height","weight","habits","details","why","train","look","ready"],Ct=()=>Ye(new Date);function tn({user:s}){let t=Ne(),o=Ke(t.profile),p=!!s.dob,[h,m]=i(p?1:0),[a,C]=i("fwd"),d=ve[h],z=ce(h),[c,r]=i(t.profile.dob||s.dob||""),[g,v]=i("cm"),[y,D]=i("kg"),[f,E]=i(()=>{let e=t.profile.heightCm,S=e?e/2.54:0;return{cm:e?String(e):"",ft:e?String(Math.floor(S/12)):"",inch:e?String(Math.round(S%12)):""}}),[k,F]=i(()=>{let e=o?+o.toFixed(1):0,S=e*2.20462;return{kg:e?String(e):"",st:e?String(Math.floor(S/14)):"",lb:e?String(Math.round(S%14)):""}}),[w,Y]=i(()=>t.quits.map(e=>e.kind)),[W,N]=i(()=>t.quits.find(e=>e.kind==="other")?.label||""),[O,K]=i(()=>Object.fromEntries(t.quits.map(e=>[e.kind,{start:e.start,monthly:Ge(e),per:e.costPer||"month"}]))),[u,A]=i(()=>t.reasons.map(e=>e.text)),[L,R]=i(""),[H,te]=i(""),[T,B]=i(""),ne=()=>Math.random().toString(36).slice(2,8),[j,_]=i(()=>({avatar:t.social?.avatar||{style:["adventurer","big-smile","lorelei","notionists"][Math.floor(Math.random()*4)],seed:ne(),bg:["b6e3f4","c0aede","ffdfbf","c1f4c5"][Math.floor(Math.random()*4)]},banner:t.social?.banner||{style:["mesh","aurora"][Math.floor(Math.random()*2)],palette:Object.keys(Ee)[Math.floor(Math.random()*Object.keys(Ee).length)],seed:ne()}})),J=g==="cm"?parseFloat(f.cm):(parseFloat(f.ft)||0)*30.48+(parseFloat(f.inch)||0)*2.54,Z=y==="kg"?parseFloat(k.kg):((parseFloat(k.st)||0)*14+(parseFloat(k.lb)||0))/2.20462,U=/^\d{4}-\d{2}-\d{2}$/.test(c),ae=U?$e({dob:c}):null,V=e=>O[e]||{start:Ct(),monthly:"",per:"month"},se={dob:U&&ae>=Q,height:J>=100&&J<=250,weight:Z>=30&&Z<=300,habits:!w.includes("other")||W.trim(),details:w.every(e=>{let S=V(e);return S.start&&!Number.isNaN(Be(S.start).getTime())}),why:!0,train:!0,look:!0,ready:!0}[d],X=e=>{x(),C(e>h?"fwd":"back"),m(e),window.scrollTo(0,0)},l=e=>{if(e?.preventDefault(),!!se){if(d==="habits"&&w.length===0){X(ve.indexOf("train"));return}X(h+1)}},b=()=>{if(d==="train"&&w.length===0){X(ve.indexOf("habits"));return}X(h-1)},de=e=>{if(x(),w.includes(e)){Y(w.filter(S=>S!==e));return}Y([...w,e]),O[e]||K({...O,[e]:{start:Ct(),monthly:"",per:"month"}})},ye=(e,S)=>K({...O,[e]:{...V(e),...S}}),ke=e=>{e=e.trim(),!(!e||u.includes(e))&&(x(10),A([...u,e]),R(""))},It=()=>{x(25),qe(e=>{e.profile.dob=c,e.profile.heightCm=Math.round(J);let S=+Z.toFixed(1);if(!o||Math.abs(o-S)>=.05){let $=Le();e.profile.weights=(e.profile.weights||[]).filter(oe=>oe.date!==$),e.profile.weights.push({date:$,kg:S})}let M=Object.fromEntries(e.quits.map($=>[$.kind,$]));e.quits=w.map($=>{let oe=xe($),me=V($);return{best:0,resets:[],...M[$]||{},id:M[$]?.id||$,kind:$,label:$==="other"?W.trim():M[$]?.label||oe.label,emoji:M[$]?.emoji||oe.emoji,color:M[$]?.color||oe.color,start:me.start,monthly:_e(parseFloat(me.monthly)||0,me.per||"month"),costPer:me.per||"month"}});let q=new Set(e.reasons.map($=>$.text));u.filter($=>!q.has($)).forEach($=>e.reasons.push({id:Ue(),text:$})),e.reasons=e.reasons.filter($=>u.includes($.text)),e.social={...e.social,avatar:j.avatar,banner:j.banner},e.setupDone=!0}),T&&!Ne().fitness.routines.some(e=>e.prog===T)&&yt(T,{quiet:!0}),ut()&&ht(),!s.dob&&c&&ot({dob:c}).catch(()=>{}),ee(`Welcome to Novum, ${s.firstName} 💙`)},Rt=async()=>{te("");try{await dt(),te("on"),x(15)}catch(e){te(e.message)}},Se=se&&d==="weight"?Je(Z,J):null,Pt=d==="why"&&u.length===0?"Skip for now":d==="habits"&&w.length===0?"Nothing, I’m here for fitness":d==="train"&&!T?"Not now":"Continue";return n`<form class="auth" onSubmit=${l} novalidate>
    <${je} step=${h} total=${ve.length} dir=${a} onBack=${h>(p?1:0)?b:null} badge="Day Zero">
      ${d==="dob"&&n`
        <${I} emoji="🎂" title=${`Hi ${s.firstName}. When’s your birthday?`} sub="Day Zero sets your baseline. Only you can see this." />
        <${At} value=${c} onChange=${r} />
        ${U&&n`<p class="wiz-big-note">${ae} years old</p>`}
        ${U&&ae<Q&&n`<${ue}>Novum is for ages ${Q} and up.<//>`}`}

      ${d==="height"&&n`
        <${I} emoji="📏" title="How tall are you?" />
        <div class="wiz-unit"><${be} options=${[{value:"cm",label:"cm"},{value:"ft",label:"ft & in"}]} value=${g} onChange=${v} /></div>
        ${g==="cm"?n`<div class="wiz-num"><${P} inputRef=${z} type="number" inputmode="decimal" placeholder="181" value=${f.cm} onInput=${e=>E({...f,cm:e.target.value})} /><span>cm</span></div>`:n`<div class="wiz-pair">
              <div class="wiz-num"><${P} inputRef=${z} type="number" inputmode="numeric" placeholder="5" value=${f.ft} onInput=${e=>E({...f,ft:e.target.value})} /><span>ft</span></div>
              <div class="wiz-num"><${P} type="number" inputmode="numeric" placeholder="11" value=${f.inch} onInput=${e=>E({...f,inch:e.target.value})} /><span>in</span></div></div>`}`}

      ${d==="weight"&&n`
        <${I} emoji="⚖️" title="And your weight?" sub="Used for BMI and to track changes over time." />
        <div class="wiz-unit"><${be} options=${[{value:"kg",label:"kg"},{value:"st",label:"st & lb"}]} value=${y} onChange=${D} /></div>
        ${y==="kg"?n`<div class="wiz-num"><${P} inputRef=${z} type="number" inputmode="decimal" step="0.1" placeholder="70.2" value=${k.kg} onInput=${e=>F({...k,kg:e.target.value})} /><span>kg</span></div>`:n`<div class="wiz-pair">
              <div class="wiz-num"><${P} inputRef=${z} type="number" inputmode="numeric" placeholder="11" value=${k.st} onInput=${e=>F({...k,st:e.target.value})} /><span>st</span></div>
              <div class="wiz-num"><${P} type="number" inputmode="decimal" placeholder="1" value=${k.lb} onInput=${e=>F({...k,lb:e.target.value})} /><span>lb</span></div></div>`}
        ${Se&&n`<p class="wiz-big-note">BMI ${Se.toFixed(1)} · ${Ze(Se).label}</p>`}`}

      ${d==="habits"&&n`
        <${I} emoji="🚪" title="What are you leaving behind?" sub="Pick everything you’re quitting. Each gets its own counter, milestones and money tracker." />
        <div class="pick-grid">
          ${Oe.map(e=>n`<button type="button" class="pick ${w.includes(e.kind)?"on":""}" style="--c:${e.color}" onClick=${()=>de(e.kind)} aria-pressed=${w.includes(e.kind)}>
            <span class="pick-e">${e.emoji}</span><span class="pick-l">${e.label}</span><span class="pick-tick">${G.check()}</span>
          </button>`)}
        </div>
        ${w.includes("other")&&n`<${P} class="wiz-in mt12" placeholder="What is it? e.g. Social media" maxlength="24" value=${W} onInput=${e=>N(e.target.value)} />`}`}

      ${d==="details"&&n`
        <${I} emoji="🗓️" title="When did you stop?" sub="The last time you used it. Quitting soon? Pick the date and Novum counts down to it." />
        ${w.map(e=>{let S=xe(e),M=V(e);return n`<div class="card dz-q" key=${e}>
            <div class="dz-q-h"><span class="row-ic" style="background:${S.color}">${S.emoji}</span><b>${e==="other"?W:S.label}</b></div>
            <label class="dz-f"><span>Quit</span><input type="datetime-local" value=${M.start} onInput=${q=>ye(e,{start:q.target.value})} /></label>
            <div class="dz-per"><${be} small options=${[{value:"week",label:"Per week"},{value:"month",label:"Per month"}]} value=${M.per||"month"}
              onChange=${q=>{let $=parseFloat(M.monthly)||0;ye(e,{per:q,monthly:$&&q!==(M.per||"month")?String(Math.round((q==="week"?$/(52/12):$*(52/12))*100)/100):M.monthly})}} /></div>
            <label class="dz-f"><span>Cost per ${M.per==="week"?"week":"month"}</span><span class="dz-money">£<input type="number" inputmode="decimal" placeholder="0" value=${M.monthly} onInput=${q=>ye(e,{monthly:q.target.value})} /></span></label>
            ${parseFloat(M.monthly)>0&&n`<p class="dz-save">${He(parseFloat(M.monthly)*(M.per==="week"?52:12),0)} a year back in your pocket</p>`}
          </div>`})}`}

      ${d==="why"&&n`
        <${I} emoji="💙" title="Why are you doing this?" sub="In your own words. Novum shows these when cravings hit." />
        <div class="wiz-add">
          <${P} inputRef=${z} placeholder="I’m doing this because…" maxlength="140" enterkeyhint="done" value=${L} onInput=${e=>R(e.target.value)}
            onKeyDown=${e=>{e.key==="Enter"&&(e.preventDefault(),ke(L))}} />
          <button type="button" class="btn btn-primary sm" disabled=${!L.trim()} onClick=${()=>ke(L)}>Add</button>
        </div>
        ${u.length>0&&n`<div class="card list mt12">${u.map(e=>n`<div class="row pop" key=${e}>
          <span class="row-main"><span class="row-title">${e}</span></span>
          <button type="button" class="icon-btn muted" aria-label="Remove" onClick=${()=>A(u.filter(S=>S!==e))}>${G.trash()}</button></div>`)}</div>`}
        <div class="chip-row dz-ideas">${We.filter(e=>!u.includes(e)).slice(0,5).map(e=>n`<button type="button" class="chip big" onClick=${()=>ke(e)}>+ ${e}</button>`)}</div>`}

      ${d==="train"&&n`
        <${I} emoji="🏋️" title=${w.length?"Want to train too?":"Let’s get you training."} sub="Pick a starter plan and it’ll be waiting in Fitness. You can change it, or build your own, any time." />
        <div class="dz-plans">
          ${vt.map(e=>n`<button type="button" key=${e.id} class="card dz-plan ${T===e.id?"on":""}" aria-pressed=${T===e.id} onClick=${()=>{x(),B(T===e.id?"":e.id)}}>
            <span class="row-ic tinted dz-plan-ic" style=${`--c:${e.color}`}>${wt({icon:e.icon})?.s()}</span><span class="row-main"><b>${e.name}</b><small>${e.level} · ${e.days} · ${e.eq}</small></span><span class="pick-tick">${G.check()}</span>
          </button>`)}
        </div>`}

      ${d==="look"&&n`
        <${I} emoji="🎨" title="Make it yours." sub="Pick a cartoon avatar and a banner. Only your buddies see your profile unless you make it public later." />
        <div class="ep-top dz-look">
          <button type="button" class="ep-banner" aria-label="Change banner" onClick=${()=>Me(j.banner,e=>_({...j,banner:e}))}><${ft} b=${j.banner} /><span class="ph-banner-edit">🎨</span></button>
          <button type="button" class="ep-av" aria-label="Change avatar" onClick=${()=>Te(j.avatar,e=>_({...j,avatar:e}))}><${gt} a=${j.avatar} name=${s.firstName} size=${104} /></button>
          <div class="dz-look-name">${s.firstName} ${s.lastName}<span>@${s.username}</span></div>
        </div>
        <div class="dz-look-btns">
          <button type="button" class="btn btn-tinted" onClick=${()=>Te(j.avatar,e=>_({...j,avatar:e}))}>Change avatar</button>
          <button type="button" class="btn btn-tinted" onClick=${()=>Me(j.banner,e=>_({...j,banner:e}))}>Change banner</button>
        </div>`}

      ${d==="ready"&&n`
        <div class="dz-ready">
          <div class="ready-ring"><span>✓</span></div>
          <h1 class="wiz-q center">You’re set, ${s.firstName}.</h1>
          <p class="wiz-sub center">${w.length?`Tracking ${w.length} ${w.length===1?"thing":"things"}. Every hour from here counts.`:`${T?"Your training plan is waiting in Fitness.":"Head to Fitness to start your first workout."}`}</p>
        </div>
        <div class="card list">
          <div class="row"><span class="row-ic" style="background:#FF453A">🔔</span>
            <span class="row-main"><span class="row-title">Reminders and milestones</span>
              <span class="row-sub">${H==="on"?"On. You’re all set.":H||(Re()?"A nudge when you hit milestones and at check-in time.":"Add Novum to your Home Screen first, then turn these on in Profile.")}</span></span>
            ${Re()&&H!=="on"&&n`<button type="button" class="btn btn-tinted sm" onClick=${Rt}>Turn on</button>`}
          </div>
        </div>
        <${De} />`}

      <div class="wiz-actions">
        ${d==="ready"?n`<button type="button" class="btn btn-primary block big glow" onClick=${It}>Start my new standard</button>`:n`<button type="submit" class="btn btn-primary block big" disabled=${!se}>${Pt}</button>`}
      </div>
    <//>
  </form>`}export{en as AuthScreen,ie as CodeInput,tn as DayZero,he as EyeButton,Q as MIN_AGE,re as Resend,Dt as consumeNewSignup};
