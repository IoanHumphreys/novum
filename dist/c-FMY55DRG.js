/*r1*/
import{a as W,b as G,c as H,d as I,e as K}from"./c-EOD4BOAI.js";import{d as x}from"./c-HUXIUMHP.js";import{Aa as y,Ja as L,R as M,Ta as N,V as B,b as l,c as R,e as A,f as a}from"./c-FJ3BFPOT.js";import"./c-SANQD2RH.js";function rt({close:C}){let[c,r]=l("intro"),[U,w]=l(""),[X,Y]=l(3),[j,J]=l(0),[g,T]=l(0),[o,F]=l(null),b=A(null),$=A(0),S=()=>{cancelAnimationFrame($.current);let s=b.current;if(s)try{s.stream.getTracks().forEach(d=>d.stop()),s.ctx.close()}catch{}b.current=null};R(()=>S,[]);let q=()=>{let s=b.current;s.an.getFloatTimeDomainData(s.buf);let d=0;for(let h=0;h<s.buf.length;h++)d+=s.buf[h]*s.buf[h];return 20*Math.log10(Math.sqrt(d/s.buf.length)+1e-8)},D=async()=>{w("");try{let t=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!1,noiseSuppression:!1,autoGainControl:!1}}),e=new(window.AudioContext||window.webkitAudioContext);await e.resume();let n=e.createAnalyser();n.fftSize=2048,e.createMediaStreamSource(t).connect(n),b.current={stream:t,ctx:e,an:n,buf:new Float32Array(n.fftSize)}}catch(t){w(t?.name==="NotAllowedError"?"Renuvia needs the microphone for this. Allow it in Settings → Renuvia (or your browser’s site settings), then try again.":"Couldn’t start the microphone on this device."),r("error");return}r("calib");let s=[],d=performance.now();await new Promise(t=>{let e=()=>{s.push(q()),performance.now()-d<1500?$.current=requestAnimationFrame(e):t()};e()});let h=s.sort((t,e)=>t-e)[Math.floor(s.length*.6)]??-60;r("count");for(let t=3;t>0;t--)Y(t),y(8),await new Promise(e=>setTimeout(e,800));r("blow"),y(20);let Q=12,V=8,i=0,v=0,m=[],Z=performance.now();if(await new Promise(t=>{let e=()=>{let n=performance.now(),f=q()-h;if(J(Math.max(0,Math.min(1,f/35))),!i&&f>Q&&(i=n,v=n),i){if(f>V&&(v=n,m.push(f)),T((n-i)/1e3),n-v>450||n-i>G*1e3)return t()}else if(n-Z>6e3)return t();$.current=requestAnimationFrame(e)};e()}),S(),!i||m.length<10){w("Didn’t hear a breath. Hold the phone about a hand’s width from your mouth and blow steadily, like steaming up a window."),r("error");return}let z=(v-i)/1e3,k=m.reduce((t,e)=>t+e,0)/m.length,_=Math.sqrt(m.reduce((t,e)=>t+(e-k)**2,0)/m.length),E=Math.min(1,k/30),P=Math.max(0,1-_/Math.max(1,k)),tt=K(z,E,P);y([20,50,20]),F({t:Date.now(),score:tt,dur:+z.toFixed(2),strength:+E.toFixed(3),steady:+P.toFixed(3)}),r("result")},O=()=>{B(s=>{s.lungTests=[...s.lungTests||[],o].slice(-200)}),N("Saved to Progress"),C()},u=(M().lungTests||[]).slice(-1)[0],p=(M().lungTests||[])[0];return a`
    <${L} title="Lung test" left=${a`<button class="link" onClick=${()=>{S(),C()}}>Close</button>`} />
    <div class="sheet-body lung-test">
      ${c==="intro"&&a`
        <div class="lung-hero">${x("wind")}</div>
        <h2 class="auth-title center">Blow as long as you can</h2>
        <ol class="lung-steps">
          <li>Sit up straight somewhere quiet.</li>
          <li>Hold your phone about a hand’s width from your mouth, microphone towards you.</li>
          <li>Take a deep breath. When it says <b>Blow</b>, breathe out steadily (“hoooo”, like steaming a window) for as long as you comfortably can.</li>
        </ol>
        <p class="tiny muted center">Uses the microphone on your phone only. Nothing is recorded or sent anywhere. Not a medical test: if you feel dizzy, stop.</p>
        <button class="btn btn-primary block big" onClick=${D}>Start</button>`}
      ${c==="calib"&&a`<div class="lung-stage"><div class="lung-orb quiet"></div><p class="lung-say">Shh… listening to the room</p></div>`}
      ${c==="count"&&a`<div class="lung-stage"><div class="lung-orb"><b>${X}</b></div><p class="lung-say">Deep breath in…</p></div>`}
      ${c==="blow"&&a`<div class="lung-stage">
        <div class="lung-orb live" style=${`--lv:${j}`}><b>${g.toFixed(1)}</b><small>seconds</small></div>
        <div class="lung-bar"><i style=${`width:${Math.min(100,g/W*100)}%`}></i></div>
        <p class="lung-say">${g===0?"Blow!":g<8?"Keep going…":g<15?"Strong! Keep it steady":"Amazing, nearly there"}</p></div>`}
      ${c==="error"&&a`<div class="lung-stage"><div class="lung-hero">${x("ui:mic")}</div><p class="auth-err center">${U}</p>
        <button class="btn btn-primary block" onClick=${D}>Try Again</button></div>`}
      ${c==="result"&&o&&a`
        <div class="lung-result">
          <div class="lung-score big">${o.score}<small>/100</small></div>
          <div class="lung-word">${H(o.score)}</div>
          <div class="stats3">
            <div><b>${o.dur.toFixed(1)}s</b><span>long</span></div>
            <div><b>${I(o.strength)}</b><span>strength</span></div>
            <div><b>${Math.round(o.steady*100)}%</b><span>steady</span></div>
          </div>
          ${u&&a`<p class="center">${o.score>u.score?`▲ ${o.score-u.score} on last time. Your lungs are thanking you.`:o.score===u.score?"Same as last time. Consistency counts.":`${u.score-o.score} below last time. Normal day to day; the trend is what matters.`}</p>`}
          ${p&&p!==u&&o.score>p.score&&a`<p class="center muted">${o.score-p.score} points up since your first test.</p>`}
          <button class="btn btn-primary block big" onClick=${O}>Save</button>
          <button class="btn btn-plain block" onClick=${()=>{F(null),T(0),r("intro")}}>Try Again Instead</button>
        </div>`}
    </div>`}export{rt as LungTest};
