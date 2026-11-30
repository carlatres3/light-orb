import{b as Bi,c as Ni,e as to,f as Hi,g as _i}from"./chunk-MZYWDJFA.js";import{a as un,b as gn,c as Vo,d as hn,e as mn,f as fn,g as Wt,h as dr,i as cr}from"./chunk-Q7DRAJMZ.js";import"./chunk-63YMMEBD.js";import{$ as cn,A as Aa,B as Or,C as Ji,D as Qi,E as Ir,F as lo,G as Zi,H as en,P as tn,Q as an,S as rn,W as on,X as nn,Y as sn,Z as ln,_ as dn,a as Ua,aa as pn,b as Ui,ba as Da,c as Vi,d as Ma,e as Gi,f as ro,g as _o,h as fa,i as ba,j as na,k as oo,l as io,m as St,n as no,o as Ra,p as Wo,q as Cr,r as Yo,s as Xi,t as qa,u as so,v as Uo,w as zr,x as jr,y as Ki,z as aa}from"./chunk-2TLKXYGN.js";import{a as ao,b as No,d as Ya,e as Wi,f as Ho,g as lr,l as Kt,m as Xe,n as Yi}from"./chunk-CCI7BGPP.js";var bn=(e,a=0,r=1)=>Math.min(r,Math.max(a,e)),Tt={peak:.0045,curve:1.8,floor:.12,cutoff:320,cutoffSpan:120,highpass:70,q:.5,attack:.12,release:.07,sweep:.35,still:.09,seconds:7},xn={quiet:{peak:Tt.peak,curve:Tt.curve},A:{peak:.0135,curve:1.4},B:{peak:.024,curve:1.4}},vn="B";function hd(e,{talking:a=!1,loudness:r=xn[vn]}={}){if(a)return 0;let t=bn(e);return t<=Tt.floor?0:r.peak*Math.pow((t-Tt.floor)/(1-Tt.floor),r.curve)}function md(e,a){let r=Math.round(e.sampleRate*a),t=e.createBuffer(1,r,e.sampleRate),l=t.getChannelData(0),p=0,i=0;for(let c=0;c<r;c++)p=.995*p+.02*(Math.random()*2-1),l[c]=p,i=Math.max(i,Math.abs(p));let d=Math.round(e.sampleRate*.2);for(let c=0;c<d;c++){let f=c/d;l[c]=l[c]*f+l[r-d+c]*(1-f)}for(let c=0;c<r;c++)l[c]/=i||1;return t}function yn(e,a,{talking:r=()=>!1,loudness:t=xn[vn]}={}){let l=e.createBufferSource();l.buffer=md(e,Tt.seconds),l.loop=!0;let p=e.createBiquadFilter(),i=e.createBiquadFilter(),d=e.createBiquadFilter(),c=e.createGain();p.type="highpass",p.frequency.value=Tt.highpass,p.Q.value=Tt.q;for(let b of[i,d])b.type="lowpass",b.frequency.value=Tt.cutoff,b.Q.value=Tt.q;c.gain.value=0,l.connect(p).connect(i).connect(d).connect(c).connect(a),l.start();let f=0,g=-1;return{get level(){return f},update(b,E=e.currentTime){let Y=hd(b,{talking:r(),loudness:t});if(c.gain.setTargetAtTime(Y,E,Y>f?Tt.attack:Tt.release),f=Y,E-g>.1){g=E;let s=Tt.cutoff+Tt.cutoffSpan*bn(b);i.frequency.setTargetAtTime(s,E,Tt.sweep),d.frequency.setTargetAtTime(s,E,Tt.sweep)}},still(b=e.currentTime){f=0,c.gain.setTargetAtTime(0,b,Tt.release)}}}var wn=e=>Math.max(0,Math.min(1,Number.isFinite(e)?e:0));function co(e,a=.008,r=.16){let t=0;for(let l of e)t+=l*l;return wn((Math.sqrt(t/Math.max(1,e.length))-a)/r)}function po(e,a,r,t=.05,l=.18){let p=e+(a-e)*(1-Math.exp(-Math.max(0,r)/(a>e?t:l)));return p<.001?0:wn(p)}function kn({getContext:e,onState:a=()=>{},onLevel:r=()=>{},mediaDevices:t=globalThis.navigator?.mediaDevices,lifecycle:l=globalThis.document,page:p=globalThis.window,now:i=()=>performance.now()}={}){let d={status:"off",error:"",level:0},c=0,f=null,g=null,b=null,E=null,Y=null,s=i(),$=0,v=!1,z=()=>a({...d});function N(){for(let M of f?.getTracks()??[])M.onended=null,M.stop();f=null,g?.disconnect(),b?.disconnect(),E?.disconnect(),g=b=E=Y=null,d.level=0,r(0)}function j(){c++,N(),d.status="off",d.error="",z()}async function F(){if(v)return!1;if(d.status==="listening")return!0;if(d.status==="requesting")return!1;let M=++c;d.status="requesting",d.error="",z();let L=null;try{if(!t?.getUserMedia)throw Object.assign(new Error,{name:"UnsupportedError"});let A=e();if(!A)throw Object.assign(new Error,{name:"UnsupportedError"});let W=Promise.resolve(A.resume()).then(()=>null,q=>q);if(L=await t.getUserMedia({audio:{echoCancellation:!0,noiseSuppression:!0,autoGainControl:!1},video:!1}),v||M!==c)return L.getTracks().forEach(q=>q.stop()),!1;f=L;let k=await W;if(v||M!==c)return!1;if(k)throw k;return g=A.createMediaStreamSource(f),b=A.createBiquadFilter(),b.type="highpass",b.frequency.value=90,E=A.createAnalyser(),E.fftSize=1024,E.smoothingTimeConstant=0,g.connect(b),b.connect(E),Y=new Float32Array(E.fftSize),s=i(),f.getTracks().forEach(q=>{q.onended=j}),d.status="listening",z(),!0}catch(A){return M!==c||v||(N(),d.status="error",d.error=A.name==="NotAllowedError"||A.name==="SecurityError"?"Allow microphone access in your browser, then try again.":A.name==="NotFoundError"?"No microphone found. Connect one and try again.":A.name==="UnsupportedError"?"Microphone input needs a supported browser on HTTPS or localhost.":"The microphone is unavailable. Close other microphone apps and try again.",z()),!1}}function _(){if(!E||d.status!=="listening")return 0;let M=i(),L=Math.min(.1,Math.max(0,(M-s)/1e3));s=M,E.getFloatTimeDomainData(Y);let A=co(Y,.006,.1);return d.level=po(d.level,A,L,.045,.28),M-$>80&&($=M,r(d.level)),d.level}let X=()=>{l.hidden&&j()};return l?.addEventListener("visibilitychange",X),p?.addEventListener("pagehide",j),{state:d,start:F,stop:j,sample:_,toggle(){return d.status==="requesting"||d.status==="listening"?j():F()},dispose(){v=!0,j(),l?.removeEventListener("visibilitychange",X),p?.removeEventListener("pagehide",j)}}}var Pr=(e,a=0,r=1)=>Math.min(r,Math.max(a,e)),Go={voice:"samantha"};function Sn({heart:e=a=>import("./chunk-J7RGNAQ6.js").then(r=>r.heart(a.text,a.lang,{signal:a.signal}))}={}){let a=to(Go),r=a.prefs;r.voice!==Go.voice&&a.set({voice:Go.voice});let t=new Set,l=null,p=null,i=null,d=null,c=null,f=null,g=new Audio;g.preload="auto",g.crossOrigin="anonymous",g.setAttribute("playsinline","");let b=null,E={clip:null,voice:null,status:"idle",error:null,energy:0,journey:new Set},Y=new Map,s=new Map,$=V=>{if(!s.has(V)){let ae=fetch(V).then(pe=>{if(!pe.ok)throw new Error(pe.status);return pe.blob()}).then(pe=>URL.createObjectURL(pe));s.set(V,ae),ae.catch(()=>s.delete(V))}return s.get(V)},v={},z=()=>t.forEach(V=>V(Ct));function N(){if(l)return l;let V=window.AudioContext||window.webkitAudioContext;if(!V)return null;l=new V,p=l.createGain(),p.connect(l.destination),i=l.createGain();let ae=l.createDynamicsCompressor();ae.threshold.value=-30,ae.knee.value=10,ae.ratio.value=4,ae.attack.value=.003,ae.release.value=.25,i.connect(ae).connect(p),d=l.createGain(),d.connect(p),c=l.createAnalyser(),c.fftSize=1024,c.smoothingTimeConstant=0,c.connect(i),f=new Float32Array(c.fftSize);try{b=l.createMediaElementSource(g),b.connect(c)}catch{b=null}return j(),l}function j(){if(!l)return;let V=l.currentTime;p.gain.setTargetAtTime(r.master||E.kind==="audition"?r.volume??.8:0,V,.02),i.gain.setTargetAtTime(r.gain,V,.02),d.gain.setTargetAtTime(r.sfx?r.sfxGain:0,V,.02)}let F=()=>{let V=N();V&&V.state!=="running"&&V.state!=="closed"&&V.resume().catch(()=>{}),Rt(),a.voice&&!H&&C()};for(let V of["pointerdown","keydown","touchend"])addEventListener(V,F,{capture:!0,passive:!0});document.addEventListener("visibilitychange",()=>{document.hidden&&(ve.on||!g.paused||E.status==="loading")?(J(),E.hiddenPause=!0):E.hiddenPause&&(E.hiddenPause=!1)}),g.addEventListener("ended",()=>{E.status="ended",z()}),g.addEventListener("pause",()=>{E.status==="playing"&&(E.status="paused",z())}),g.addEventListener("playing",()=>{E.status="playing",E.error=null,z()}),g.addEventListener("error",()=>{E.clip&&(E.status="error",E.error="The recording could not be loaded.",z())}),g.addEventListener("loadedmetadata",z);let _=null,X=null,M=null,L=null;function A(){I.cancel(),M?.abort(),M=null,L?.(!1),L=null,_?.(),X&&(g.removeEventListener("ended",X),X=null)}function W(){return A(),I.begin()}let k=V=>V==="audition"||a.voice,q=(V,{voice:ae=r.voice,from:pe=0,kind:Ee="guide"}={})=>oe(`${V}.${ae}`,Uo(V,ae),{from:pe,kind:Ee,voice:ae}),U=(V,ae,{from:pe=0}={})=>oe(V,ae,{from:pe,kind:"audition"}),ee=0;async function oe(V,ae,{from:pe=0,kind:Ee="guide",voice:Ae=null,token:ie=W(),onend:le}={}){let Se=ee;if(!I.live(ie)||!k(Ee))return!1;be(),g.pause(),E.clip=V,E.voice=Ae,E.kind=Ee,E.url=ae,E.loaded=!1,E.status="loading",E.error=null,E.env=null,F(),j(),z();let de;try{de=await $(ae)}catch{de=ae}if(!I.live(ie)||Se!==ee||!k(Ee)||(g.src!==de&&(g.src=de),E.loaded=!0,Oe(ae,200).then(Be=>{I.live(ie)&&(E.env=Be)}).catch(()=>{}),pe&&g.readyState<1&&(!await new Promise(ot=>{let tt=Qt=>{g.removeEventListener("loadedmetadata",De),g.removeEventListener("error",at),_=null,ot(Qt)},De=()=>tt(!0),at=()=>tt(!1);_=()=>tt(!1),g.addEventListener("loadedmetadata",De),g.addEventListener("error",at)})||!I.live(ie)))||!I.live(ie)||!k(Ee)||(g.currentTime=pe||0,le&&(X=()=>{X=null,I.live(ie)&&le()},g.addEventListener("ended",X,{once:!0})),z(),!I.live(ie)||Se!==ee||!k(Ee)))return!1;try{return await g.play(),I.live(ie)&&k(Ee)}catch{return I.live(ie)&&(E.status="blocked",E.error="Playback was blocked. Press play to start it.",z()),!1}}function J(){A(),be(),g.pause(),E.status="paused",z()}async function se(){return!E.url||E.clip==="speech"||!k(E.kind)?!1:oe(E.clip,E.url,{from:E.loaded?g.currentTime:0,kind:E.kind,voice:E.voice})}let ve={on:!1};function be(){ve.u=null,ve.on=!1}let H=null,u="./media/voice/lines/",C=()=>H??=fetch(`${u}manifest.json`).then(V=>V.ok?V.json():null,()=>(H=null,null)).catch(()=>null),I=Hi();function B(V,{id:ae,onend:pe,lang:Ee}={}){if(!V||!r.master||!r.guide)return pe?.(),!1;let Ae=W();if(ae){let ie=qa(r.voice).lines??r.voice;return be(),g.pause(),E.kind="guide",E.url=null,E.clip=`line:${ae}`,E.status="loading",z(),C().then(async le=>{let Se=le?.lines?.[ae]?.text===V?le.lines[ae].files?.[ie]:null;if(!I.live(Ae))return;if(!Se){R(V,{onend:pe,lang:Ee,token:Ae});return}let de=u+Se;try{await $(de)}catch{I.live(Ae)&&R(V,{onend:pe,lang:Ee,token:Ae});return}I.live(Ae)&&oe(`line:${ae}.${ie}`,de,{kind:"guide",voice:ie,token:Ae,onend:pe})}),!0}return R(V,{onend:pe,lang:Ee,token:Ae})}function R(V,{onend:ae,lang:pe,token:Ee}={}){if(!I.live(Ee)||!V||!r.master||!r.guide)return ae?.(),!1;be(),F(),g.pause(),E.kind="guide",E.url=null,E.clip="line:live",E.voice="samantha",E.status="loading",E.error=null,z();let Ae=new AbortController;return M=Ae,(async()=>{let ie=0;try{for await(let le of await e({text:V,lang:pe,signal:Ae.signal})){if(!I.live(Ee)){URL.revokeObjectURL(le);return}let de=await new Promise(Be=>{let ot=tt=>{L===ot&&(L=null),Be(tt)};L=ot,ie++,oe(`line:live.${ie}`,le,{kind:"guide",voice:"samantha",token:Ee,onend:()=>ot(!0)}).then(tt=>{tt||ot(!1)})});if(URL.revokeObjectURL(le),s.get(le)?.then(Be=>{g.src!==Be&&URL.revokeObjectURL(Be)},()=>{}),s.delete(le),!de||!I.live(Ee))return}}catch{if(!I.live(Ee))return;E.status="stopped",z()}I.live(Ee)&&(ie||(E.status="stopped",z()),ae?.())})(),!0}let ce=()=>qa("samantha").name;function ze(){ee++,A(),be(),g.pause(),E.status=E.clip?"stopped":"idle",z()}function Me(V){g.duration&&(g.currentTime=Pr(V)*g.duration,z())}let xe=performance.now();function me(){let V=performance.now(),ae=Math.min(.1,(V-xe)/1e3);xe=V;let pe=0;return!b&&E.env&&!g.paused&&(r.master||E.kind==="audition")&&g.duration?pe=Pr(E.env.bins[Math.min(E.env.bins.length-1,Math.floor(g.currentTime/g.duration*E.env.bins.length))]*1.1):c&&!g.paused&&(r.master||E.kind==="audition")&&(c.getFloatTimeDomainData(f),pe=co(f)),E.energy=po(E.energy,pe,ae),E.energy}let qe=(V,ae=r.voice,pe=72)=>Oe(Uo(V,ae),pe);async function Oe(V,ae=72){let pe=`${V}|${ae}`;if(Y.has(pe))return Y.get(pe);let Ee=(async()=>{let Ae;try{Ae=await $(V)}catch{Ae=V}let ie=await(await fetch(Ae)).arrayBuffer(),le=window.OfflineAudioContext||window.webkitOfflineAudioContext,Se=await new le(1,44100,44100).decodeAudioData(ie),de=Se.getChannelData(0),Be=Math.max(1,Math.floor(de.length/ae)),ot=[],tt=0;for(let De=0;De<ae;De++){let at=0;for(let Dt=De*Be;Dt<(De+1)*Be;Dt++)at+=de[Dt]*de[Dt];let Qt=Math.sqrt(at/Be);ot.push(Qt),tt=Math.max(tt,Qt)}return{bins:ot.map(De=>De/(tt||1)),duration:Se.duration}})();return Y.set(pe,Ee),Ee.catch(()=>Y.delete(pe)),Ee}let Ve={press:"select",release:"select",volume:"level",case:"open"},bt={select:90,type:70,detent:50,level:110,open:220,close:220,confirm:400},rt={select:.3,type:.2,detent:.28,level:.22,open:.28,close:.26,confirm:.32},Je={},Ge=0;function ke(V){Je[V]||!l||(Je[V]=fetch(`./media/sfx/${V}.wav`).then(ae=>ae.arrayBuffer()).then(ae=>l.decodeAudioData(ae)).then(ae=>Je[V]=ae).catch(()=>Je[V]=null))}function we(V,ae=.5){if(V=Ve[V]||V,!r.master||!r.sfx)return;let pe=N();if(!pe||pe.state!=="running")return;let Ee=performance.now();if(Ee-(v[V]??0)<(bt[V]??80)||Ge>3)return;v[V]=Ee;let Ae=Je[V];if(!Ae||Ae instanceof Promise){ke(V);return}let ie=pe.createBufferSource(),le=pe.createGain();ie.buffer=Ae,le.gain.value=(rt[V]??.6)*(V==="level"?.6+.4*Pr(ae):1),V==="level"&&(ie.playbackRate.value=.85+.3*Pr(ae)),ie.connect(le),le.connect(d),Ge++,ie.onended=()=>{Ge--,le.disconnect()},ie.start()}let fe=null;function Re(V=0){if(!r.master||!r.sfx)return;let ae=N();if(!ae||ae.state!=="running")return;if(!fe){let Ae=ae.createBufferSource(),ie=ae.sampleRate*2,le=ae.createBuffer(1,ie,ae.sampleRate),Se=le.getChannelData(0);for(let ot=0;ot<ie;ot++)Se[ot]=Math.random()*2-1;Ae.buffer=le,Ae.loop=!0;let de=ae.createBiquadFilter(),Be=ae.createGain();de.type="lowpass",de.Q.value=.4,de.frequency.value=900,Be.gain.value=0,Ae.connect(de).connect(Be).connect(d),Ae.start(),fe={f:de,g:Be,stop:0}}let pe=Pr(V),Ee=ae.currentTime;fe.g.gain.setTargetAtTime(pe*.035,Ee,.03),fe.f.frequency.setTargetAtTime(700+600*pe,Ee,.06),clearTimeout(fe.stop),fe.stop=setTimeout(()=>fe.g.gain.setTargetAtTime(0,ae.currentTime,.04),70)}let We=null,Ie=0;function Qe(V=0,ae="air"){if(!r.master||!r.sfx||!l||l.state!=="running"){We&&We.still();return}We??=yn(l,d,{talking:()=>!g.paused||ve.on}),We.update(V),clearTimeout(Ie),Ie=setTimeout(()=>We?.still(),Tt.still*1e3)}let Rt=()=>{if(l)for(let V of Object.keys(bt))ke(V)};a.on(()=>{(!r.master||!r.sfx)&&(clearTimeout(Ie),We?.still()),!a.voice&&E.kind==="guide"&&(A(),be(),g.pause(),E.clip&&(E.status="stopped")),j(),z()});let Ct={prefs:r,state:E,el:g,get ready(){return!!l},get position(){return g.duration?g.currentTime/g.duration:0},get time(){return g.currentTime||0},get duration(){return g.duration||0},get playing(){return ve.on||!g.paused&&!g.ended},store:a,get voiceOn(){return a.voice},get soundsOn(){return a.sounds},set(V){let{voice:ae,...pe}=V??{};a.set(pe),F()},toggle(V,ae){a.toggle(V,ae),F()},play:q,playUrl:U,say:B,voiceName:ce,pause:J,resume:se,stop:ze,seek:Me,energy:me,peaks:qe,peaksUrl:Oe,sfx:we,friction:Re,motion:Qe,unlock:F,get live(){return!!l&&l.state==="running"},microphone(V){return kn({...V,getContext:N})},once(V){return E.journey.has(V)||!r.master||!r.guide?Promise.resolve(!1):(E.journey.add(V),q(V).then(ae=>(ae||E.journey.delete(V),ae)))},on(V){return t.add(V),()=>t.delete(V)}};return Ct}var Xo=ba.filter(e=>e.published!==!1),Ln=e=>e.id==="orb"||e.code==="kit",fd=" Everything is free during early access, and Studio is open to try.",bd={"reply.missed":"I didn\u2019t catch that. Tap me and try again, or type.","reply.intro":`Hello, I\u2019m the Light Orb, your guide here. Tap me and speak, or type: ask me for recommendations, materials and textures, or say Products, Templates, Studio or Sound and I\u2019ll take you there.${fd}`,"reply.greet":"Hi, I\u2019m the Light Orb. Tap me whenever you want to talk.","reply.help":"Ask me which Orb suits your project, about its materials and textures, or how to get the free code. Or say Products, Templates, Studio or Sound and I\u2019ll take you there.","reply.thanks":"With pleasure. I\u2019m right here when you need me.","reply.who":"I\u2019m the Light Orb, the guide of this place. I can recommend a piece or a texture, answer your questions, and take you anywhere on the site.","reply.back":"Going back.","reply.unknown":"I\u2019m still learning words. Ask me for a recommendation, or say Products, Templates, Studio or Sound.","reply.mic":"The microphone is off. You can type to me instead."},xd=" Todo es gratis durante el acceso anticipado, y Studio est\xE1 abierto para probarlo.",vd={"reply.missed":"No te he entendido. T\xF3came e int\xE9ntalo otra vez, o escr\xEDbeme.","reply.intro":`Hola, soy la Light Orb, tu gu\xEDa aqu\xED. T\xF3came y habla, o escr\xEDbeme: p\xEDdeme recomendaciones, materiales y texturas, o di Productos, Plantillas, Studio o Sonido y te llevo.${xd}`,"reply.greet":"Hola, soy la Light Orb. T\xF3came cuando quieras hablar.","reply.help":"Preg\xFAntame qu\xE9 Orb encaja con tu proyecto, por sus materiales y texturas, o c\xF3mo conseguir el c\xF3digo gratis. O di Productos, Plantillas, Studio o Sonido y te llevo.","reply.thanks":"Con gusto. Aqu\xED estoy cuando me necesites.","reply.who":"Soy la Light Orb, la gu\xEDa de este lugar. Te recomiendo piezas y texturas, respondo tus preguntas y te llevo a cualquier parte de la web.","reply.back":"Volvemos.","reply.unknown":"A\xFAn estoy aprendiendo palabras. P\xEDdeme una recomendaci\xF3n, o di Productos, Plantillas, Studio o Sonido.","reply.mic":"El micr\xF3fono est\xE1 desactivado. Puedes escribirme."},pr=(e,a="en")=>a==="es"?{id:null,text:vd[e],lang:"es"}:{id:e,text:bd[e],lang:"en"},$n={profile:"your profile",downloads:"your downloads",saved:"what you have saved",designs:"the designs you made in Studio"};function yd(e,a){if(e==="products"&&a){let r=Xo.find(t=>t.id===a);if(r)return{id:`present.product.${r.id}`,text:`This is ${r.name}. ${Ln(r)?"Try its versions; each one is free, with its code.":"Try its versions."}`}}if(e==="templates"&&a){let r=St.find(t=>t.id===a);if(r)return{id:`present.template.${r.id}`,text:`You are looking at the template ${r.name}. ${r.line}`}}return e==="products"?{id:"present.products",text:`Products: ${Xo.length} pieces, ready to use. Choose one to see it alive.`}:e==="templates"?{id:"present.templates",text:St.length===1?"Templates: a complete composition of light and glass to start from. Open it to see it move.":`Templates: ${St.length} complete compositions of light and glass to start from. Open one to see it move.`}:e==="soon"||e==="studio"&&!lr?{id:"present.studio.soon",text:"Studio is coming soon. Leave your email and we will let you know when it opens."}:e==="studio"?{id:"present.studio",text:`This is Studio${", free while we build it"}. Drag me to turn me, move my light with the light tool, and shape my glass with the controls. Save your design when it feels right.`}:e==="sound"?{id:"present.sound",text:"This is Sound: choose the voice I speak with, and listen to the small sounds of the glass."}:e==="membership"?{id:"present.membership",text:Kt?"This is Membership. Create a free account, or choose a plan.":"This is Membership. Everything is free for now; leave your email to hear first when plans open."}:e==="account"?a&&$n[a]?{id:`present.account.${a}`,text:`This is your account, showing ${$n[a]}.`}:{id:"present.account",text:"This is your account."}:e==="privacy"?{id:"present.privacy",text:"This is the privacy page: what the site keeps, and what you can ask for."}:e==="terms"?{id:"present.terms",text:"These are the terms of use of the site."}:e==="licence"?{id:"present.licence",text:"This is the licence: what you can do with the free pieces, and with the paid pieces and templates."}:e==="signin"?{id:"present.signin",text:Kt?"Sign in with your email and password.":"Use the email you joined with to link this device to your early access."}:e==="signup"?{id:"present.signup",text:Kt?"Create your free account with your email and a password. We send one email to confirm it.":"Join early access with your email. Everything is free while we build it, and you will hear first when new pieces open."}:{id:"present.home",text:"This is The Light Orb: digital pieces, website templates and custom web design. Below, choose where to begin: Products, Templates, Studio or Sound. Tap me again to stop, or ask me anything."}}var En={products:"Productos: piezas interactivas para tu web. Elige una para verla viva.",templates:"Plantillas: composiciones completas para empezar.",studio:"Esto es Studio, gratis mientras lo construimos. Da forma a la luz y guarda tu dise\xF1o.",sound:"Esto es Sonido: las voces y los sonidos del vidrio.",membership:Kt?"Esto es Membres\xEDa. Crea una cuenta gratis o elige un plan.":"Esto es Membres\xEDa. Ahora todo es gratis; deja tu email y sabr\xE1s primero cu\xE1ndo abren los planes.",home:"Bienvenida a The Light Orb. Soy tu gu\xEDa: t\xF3came para hablar."};function Tn(e,a,r){let t=yd(a,r);if(e!=="es")return{...t,lang:"en"};if(a==="products"&&r){let l=Xo.find(p=>p.id===r);if(l)return{id:null,lang:"es",text:`Esto es ${l.name}. Prueba sus versiones${Ln(l)?"; cada una es gratis, con su c\xF3digo":", o dale forma en Studio"}.`}}return En[a]&&!r?{id:null,lang:"es",text:En[a]}:{...t,lang:"en"}}var Mn=e=>({id:`already.${e.id}`,text:`We are already here. ${e.text}`}),qn=e=>({id:`piece.${e.id}`,text:`Here is ${e.name}. ${e.line}`}),An=e=>({id:`open.${e.id}`,text:`Opening ${e.name}.`}),Cn=()=>({id:"piece.orb",text:`Here is the Orb. ${ba[0].line}`});var zn="lightorb:theme",Ko={light:{pearl:[243,243,241],top:[250,251,251],low:[214,217,220],sky:"255,255,255",skyA:.62,mass:"196,201,206",massA:.35,glow:"255,255,255",glowA:.7,shadow:"70,72,78",orbBackground:"#f3f3f1",orb:{dark:!1,world:"gallery",envBoost:1},cases:{bg:["#f3f3f1","#f1f1ef","#e9eae8"],room:"#6c6f6c",floor:"#eeefed",hemi:["#ffffff","#dcdedc",.6],env:1.35}},dark:{pearl:[7,7,8],top:[11,11,12],low:[2,2,3],sky:"232,226,212",skyA:.03,mass:"0,0,0",massA:.6,glow:"236,230,216",glowA:.07,shadow:"0,0,0",orbBackground:"#070708",orb:{dark:!0,world:"smoke",envBoost:1.15},cases:{bg:["#0e0e0f","#09090a","#040405"],room:"#141415",floor:"#2a2b2b",hemi:["#ffffff","#202222",.35],env:1.7}}},jn=()=>{try{return localStorage.getItem(zn)}catch{return null}},ur=e=>e==="light"||e==="dark",On="(prefers-color-scheme: dark)",In=()=>{try{return typeof matchMedia=="function"&&matchMedia(On).matches?"dark":"light"}catch{return"light"}};function wd(){let e=new URLSearchParams(location.search).get("theme");if(ur(e))return e;let a=jn();return ur(a)?a:In()}var Va=()=>document.documentElement.dataset.theme==="dark"?"dark":"light",xa=()=>Ko[Va()];function Pn(e){document.documentElement.dataset.theme=e,document.querySelector('meta[name="theme-color"]')?.setAttribute("content",e==="dark"?"#141515":"#F3F3F1")}function Jo(e,{remember:a=!0}={}){if(ur(e)){if(Pn(e),a)try{localStorage.setItem(zn,e)}catch{}document.dispatchEvent(new CustomEvent("lightorb:theme",{detail:{theme:e}}))}}typeof document<"u"&&Pn(ur(document.documentElement.dataset.theme)?Va():wd());try{(typeof matchMedia=="function"?matchMedia(On):null)?.addEventListener?.("change",()=>{if(ur(jn())||ur(new URLSearchParams(location.search).get("theme")))return;let a=In();a!==Va()&&Jo(a,{remember:!1})})}catch{}var gr=(e,a,r)=>e+(a-e)*r,hr=e=>{let a=parseInt(String(e).replace("#",""),16);return[(a>>16&255)/255,(a>>8&255)/255,(a&255)/255]},Tp=hr("#f3d8c5"),kd={fill:.08,lobe:.2,wall:.55,core:.034},Yt=e=>structuredClone(e??Gi);function uo(e,a,r={}){let t=(r.lightStage?Ko.light:xa()).orb,l=r.dark===!0,{envBoost:p=l?1:t.envBoost,exposure:i=0,left:d=.65,right:c=.55}=r,f=l||t.dark,g=a.shell,b=a.light,E=a.interior;e.setOptics({...kd,lobe:gr(.1,.3,b.spread),core:gr(.026,.044,b.spread)}),e.setInterior({kind:E.kind,amount:E.amount,size:E.size,motion:E.motion,fill:E.fill,colour:E.colour}),e.setElastic(g.elastic??0);let Y=hr(g.tint);e.setMaterial({roughness:g.roughness,thickness:gr(.3,1.4,g.thickness),ior:g.ior,envMapIntensity:(f?1.9:2.1)*p*2**(i*.5),tint:Y,tintDistance:g.tintAmount>.001?gr(8,.4,g.tintAmount):0}),e.setNeutral?.(!0);let s=hr(b.colour),$=Math.max(...s);e.setLight({tint:s.map(z=>z/Math.max(.05,$)*1.05),spread:gr(.7,1.6,b.spread)}),e.setBloom(gr(.004,.08,b.glow)),e.setFocus({x:b.x,y:b.y,z:b.z}),e.setTone(f?"dark":"light"),e.setVolumeWorld(0),e.lockFeather([.5,.515]);let v=z=>(Math.round(z*10)/10).toFixed(1);return e.setWorld(l?`chamber:${v(d)}:${v(c)}`:t.world),e.setEnvironmentLevel?.(r.envLevel??1),{emission:b.strength/.72*2**(i*.35)*(r.keyLevel??1),voice:a.voice}}var Mt=(e,a)=>a.split(".").reduce((r,t)=>r?.[t],e),Rr=e=>Math.min(1,Math.max(0,e));function go(e={}){let a=e.material??{},r=e.interior??{},t=e.light??{},l=Yt(fa("original").config);if(a.tint){l.shell.tint=a.tint;let[p,i,d]=hr(a.tint),c=Math.max(p,i,d)-Math.min(p,i,d);c>.04&&(l.shell.tintAmount=Math.min(.97,.8+c*.2))}if(l.shell.ior=Math.min(2,Math.max(1,1+.58*(a.refraction??1))),l.shell.roughness=Math.min(.5,Math.max(0,.01+(a.frost??0)*.45)),l.interior.amount=Rr(l.interior.amount*(1+(r.amount??0))),l.interior.size=Rr(l.interior.size*(r.size??1)),l.interior.motion=Rr(l.interior.motion*(r.speed??1)),l.light.strength=Rr(l.light.strength*(r.glow??1)),l.light.glow=Rr(l.light.glow*(t.key??1)),t.colour&&(l.light.colour=t.colour),a.tint){let p=hr(a.tint),i=hr(l.light.colour);Math.max(...p)-Math.min(...p)>.04&&(l.light.colour="#"+i.map((c,f)=>Math.round((c*.4+p[f]*.6)*255).toString(16).padStart(2,"0")).join(""))}return l}var Rn=`
:root{
  --bg:#F3F3F1; --surface:#E8E9E7; --surface-2:#D7DAD8; --ink:#262827; --muted:#616562; --faint:#8D918E; --line:rgba(38,40,39,.1);
  --greige:#CFC8BD;
  --dark:#171A19; --dark-panel:#222624; --dark-ink:#ECEEEB; --dark-muted:#9DA29F; --dark-line:rgba(236,238,235,.09);
  --font:"Helvetica Neue","Inter",ui-sans-serif,system-ui,-apple-system,Arial,sans-serif;
  --mono:ui-monospace,"SF Mono",Menlo,monospace;
  --ease:cubic-bezier(.22,.7,.12,1); --t-fast:.16s; --t-med:.38s; --t-slow:.7s;
}
/* \u2500\u2500 Light capsule (R11) \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.gb{position:relative;display:inline-flex;align-items:center;justify-content:center;gap:9px;height:44px;padding:0 22px;border-radius:999px;
  font:500 14px/1 var(--font);letter-spacing:0;color:var(--ink);text-decoration:none;cursor:pointer;-webkit-tap-highlight-color:transparent;white-space:nowrap;
  border:0;background:linear-gradient(180deg,#ffffff 0%,#f6f7f6 55%,#eceeec 100%);
  box-shadow:inset 0 0 0 1px rgba(255,255,255,.9),inset 0 -3px 4px -2px rgba(150,156,152,.35),inset 0 2px 1px rgba(255,255,255,1),
    0 0 0 1px rgba(38,40,39,.06),0 1px 1px rgba(38,40,39,.08),0 8px 18px -10px rgba(38,40,39,.32);
  transition:transform var(--t-fast) var(--ease),box-shadow var(--t-fast) var(--ease),background var(--t-fast) ease,color var(--t-fast) ease,opacity var(--t-fast) ease}
.gb svg{width:16px;height:16px;stroke:currentColor;fill:none;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round;flex:none}
.gb:hover{box-shadow:inset 0 0 0 1px rgba(255,255,255,.9),inset 0 -3px 4px -2px rgba(150,156,152,.35),inset 0 2px 1px #fff,0 0 0 1px rgba(38,40,39,.08),0 1px 1px rgba(38,40,39,.08),0 12px 24px -12px rgba(38,40,39,.38)}
.gb:active,.gb.pressed{transform:translateY(1px);box-shadow:inset 0 0 0 1px rgba(255,255,255,.8),inset 0 2px 4px rgba(150,156,152,.3),0 0 0 1px rgba(38,40,39,.08),0 2px 5px -3px rgba(38,40,39,.3)}
.gb:focus-visible,.gi:focus-visible,.gsel:focus-visible,.gsw:focus-visible,.pill:focus-visible,.tl:focus-visible{outline:2px solid #262827;outline-offset:3px}
.gb[disabled],.gb[aria-disabled=true]{opacity:.45;cursor:not-allowed;transform:none;box-shadow:inset 0 0 0 1px rgba(255,255,255,.9),0 0 0 1px rgba(38,40,39,.08)}
.gb[aria-busy=true]{color:transparent}
.gb[aria-busy=true]::after{content:"";position:absolute;width:14px;height:14px;border-radius:50%;border:1.5px solid rgba(38,40,39,.25);border-top-color:#262827;animation:spin .8s linear infinite}
@keyframes spin{to{transform:rotate(1turn)}}
/* primary: near-black glass with a light rim (R05 tone on light pages) */
.gb.primary{color:#F3F3F1;background:linear-gradient(180deg,#3a3d3c 0%,#262827 60%,#1e2120 100%);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.18),inset 0 -2px 3px -1px rgba(255,255,255,.12),inset 0 0 0 1px rgba(255,255,255,.06),0 1px 1px rgba(0,0,0,.2),0 10px 20px -10px rgba(23,26,25,.55)}
.gb.primary:hover{background:linear-gradient(180deg,#444746 0%,#2c2e2d 60%,#222524 100%)}
.gb.primary:active{box-shadow:inset 0 2px 4px rgba(0,0,0,.4),0 2px 5px -3px rgba(0,0,0,.5)}
.gb.small{height:36px;padding:0 16px;font-size:13px}
.gb[aria-pressed=true],.gb.selected{box-shadow:inset 0 0 0 1.5px #262827,inset 0 2px 1px #fff,0 6px 14px -10px rgba(38,40,39,.4)}
/* round icon button */
.gc{width:44px;height:44px;padding:0;border-radius:50%;flex:none}
.gc.small{width:36px;height:36px;padding:0}
/* quiet text pill: segmented choices, chips */
.pill{display:inline-flex;align-items:center;gap:6px;height:34px;padding:0 14px;border-radius:999px;border:0;background:none;cursor:pointer;
  font:500 13px/1 var(--font);color:var(--muted);transition:color var(--t-fast),background var(--t-fast),box-shadow var(--t-fast)}
.pill:hover{color:var(--ink);background:rgba(38,40,39,.04)}
.pill[aria-checked=true],.pill[aria-pressed=true],.pill.on{color:var(--ink);background:linear-gradient(180deg,#fff,#f1f2f0);box-shadow:inset 0 0 0 1px rgba(255,255,255,.9),0 0 0 1px rgba(38,40,39,.08),0 4px 10px -7px rgba(38,40,39,.4)}
.pill small{font-size:11px;color:var(--faint)}
.segbar{display:inline-flex;gap:2px;padding:3px;border-radius:999px;background:rgba(38,40,39,.05);box-shadow:inset 0 1px 2px rgba(38,40,39,.08)}
/* fields */
.gi,.gsel{height:44px;border-radius:12px;padding:0 14px;font:400 14px/1 var(--font);color:var(--ink);border:0;background:#fff;
  box-shadow:inset 0 0 0 1px rgba(38,40,39,.12),inset 0 1px 2px rgba(38,40,39,.06);transition:box-shadow var(--t-fast)}
.gi:hover,.gsel:hover{box-shadow:inset 0 0 0 1px rgba(38,40,39,.22)}
.gi::placeholder{color:#9a9e9b}
.gsel{appearance:none;-webkit-appearance:none;padding-right:34px;cursor:pointer;
  background:#fff url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='11' height='7' fill='none' stroke='%23262827' stroke-width='1.4' stroke-linecap='round'%3E%3Cpath d='M1 1l4.5 4.5L10 1'/%3E%3C/svg%3E") no-repeat right 13px center}
/* switch: a glass bead in a clear track */
.gsw{position:relative;width:50px;height:30px;border-radius:999px;border:0;cursor:pointer;padding:0;flex:none;background:#dcdfdd;box-shadow:inset 0 1px 3px rgba(38,40,39,.18);transition:background var(--t-med) var(--ease)}
.gsw::after{content:"";position:absolute;top:3px;left:3px;width:24px;height:24px;border-radius:50%;background:linear-gradient(180deg,#fff,#eef0ee);
  box-shadow:inset 0 0 0 1px rgba(255,255,255,.9),0 2px 5px -1px rgba(38,40,39,.35);transition:transform var(--t-med) var(--ease)}
.gsw[aria-checked=true]{background:#262827}
.gsw[aria-checked=true]::after{transform:translateX(20px)}
.gsw[disabled]{opacity:.45;cursor:not-allowed}
/* range (volume, R13 form in neutrals) */
.grange{-webkit-appearance:none;appearance:none;width:100%;height:22px;background:none;cursor:pointer;--p:50%}
.grange::-webkit-slider-runnable-track{height:4px;border-radius:4px;background:linear-gradient(90deg,#262827 var(--p),rgba(38,40,39,.14) var(--p))}
.grange::-moz-range-track{height:4px;border-radius:4px;background:rgba(38,40,39,.14)}
.grange::-moz-range-progress{height:4px;border-radius:4px;background:#262827}
.grange::-webkit-slider-thumb{-webkit-appearance:none;width:18px;height:18px;margin-top:-7px;border-radius:50%;background:linear-gradient(180deg,#fff,#eceeec);box-shadow:0 0 0 1px rgba(38,40,39,.14),0 2px 5px -1px rgba(38,40,39,.4)}
.grange::-moz-range-thumb{width:18px;height:18px;border:0;border-radius:50%;background:#fff;box-shadow:0 0 0 1px rgba(38,40,39,.14),0 2px 5px -1px rgba(38,40,39,.4)}
.grange:focus-visible{outline:2px solid #262827;outline-offset:2px;border-radius:6px}
/* \u2500\u2500 Dark glass (Studio, R05/R10) \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.dark .gb{color:var(--dark-ink);background:linear-gradient(180deg,rgba(255,255,255,.1),rgba(255,255,255,.03) 60%,rgba(255,255,255,.06));
  box-shadow:inset 0 1px 0 rgba(255,255,255,.14),inset 0 -1.5px 0 rgba(255,255,255,.1),inset 0 0 0 1px rgba(255,255,255,.07),0 6px 14px -10px rgba(0,0,0,.7)}
.dark .gb:hover{background:linear-gradient(180deg,rgba(255,255,255,.15),rgba(255,255,255,.05) 60%,rgba(255,255,255,.09))}
.dark .gb.primary{color:#171A19;background:linear-gradient(180deg,#f6f7f5,#dfe2df)}
.dark .gb:focus-visible,.dark .pill:focus-visible,.dark .gi:focus-visible,.dark .gsel:focus-visible{outline-color:#ECEEEB}
.dark .pill{color:var(--dark-muted)}
.dark .pill:hover{color:var(--dark-ink);background:rgba(255,255,255,.05)}
.dark .pill[aria-checked=true],.dark .pill.on{color:var(--dark-ink);background:rgba(255,255,255,.11);box-shadow:inset 0 1px 0 rgba(255,255,255,.1)}
.dark .segbar{background:rgba(0,0,0,.25);box-shadow:inset 0 1px 2px rgba(0,0,0,.35)}
.dark .gi,.dark .gsel{color:var(--dark-ink);background-color:rgba(0,0,0,.28);box-shadow:inset 0 0 0 1px rgba(255,255,255,.08)}
.dark .gsel{background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='11' height='7' fill='none' stroke='%23ECEEEB' stroke-width='1.4' stroke-linecap='round'%3E%3Cpath d='M1 1l4.5 4.5L10 1'/%3E%3C/svg%3E")}
.dark .gsw{background:rgba(255,255,255,.12)}
.dark .gsw[aria-checked=true]{background:#ECEEEB}
.dark .gsw[aria-checked=true]::after{background:#262827}
.dark .grange::-webkit-slider-runnable-track{background:linear-gradient(90deg,#ECEEEB var(--p),rgba(255,255,255,.14) var(--p))}
/* translucent interface glass (R21): readable, quiet edge, no white bevel */
.pane{background:rgba(255,255,255,.62);-webkit-backdrop-filter:blur(18px) saturate(1.1);backdrop-filter:blur(18px) saturate(1.1);border-radius:20px;box-shadow:0 0 0 1px rgba(38,40,39,.07),0 24px 50px -30px rgba(38,40,39,.35)}
.pane-dark{background:rgba(30,34,32,.72);-webkit-backdrop-filter:blur(20px) saturate(1.1);backdrop-filter:blur(20px) saturate(1.1);border-radius:16px;color:var(--dark-ink);box-shadow:inset 0 1px 0 rgba(255,255,255,.07),0 0 0 1px rgba(255,255,255,.06),0 30px 60px -30px rgba(0,0,0,.8)}
@media (prefers-reduced-motion:reduce){.gb,.gsw::after,.gsw{transition:none}}

/* \u2500\u2500 Clear glass, like the Orb's shell (2026-10-12): every light control \u2500\u2500 */
.gb,.pill[aria-checked=true],.pill[aria-pressed=true],.pill[aria-selected=true],.pill.on,.gdd-b,.segbar{
  background:linear-gradient(180deg,rgba(255,255,255,.62) 0%,rgba(255,255,255,.14) 52%,rgba(255,255,255,.42) 100%);
  -webkit-backdrop-filter:blur(7px) saturate(1.5) brightness(1.03);backdrop-filter:blur(7px) saturate(1.5) brightness(1.03);
  box-shadow:inset 0 1.5px 1px rgba(255,255,255,.98),inset 0 -2px 2px rgba(255,255,255,.85),inset 0 0 0 1px rgba(255,255,255,.6),
    inset 1.5px 0 1.5px rgba(255,255,255,.7),inset -1.5px 0 1.5px rgba(255,255,255,.7),inset 0 -4px 3px -2px rgba(96,104,100,.32),
    inset 0 -10px 14px -10px rgba(96,104,100,.4),inset 0 10px 14px -12px rgba(255,255,255,.9),
    0 0 0 1px rgba(38,40,39,.09),0 1px 1px rgba(38,40,39,.16),0 3px 5px -2px rgba(38,40,39,.16),0 14px 24px -14px rgba(38,40,39,.45)}   /* 2026-10-21: thickness \u2014 curved sides, refraction band, contact */
.gb{position:relative;overflow:hidden}
.gb::before{content:"";position:absolute;left:10%;top:2px;width:42%;height:46%;border-radius:999px;pointer-events:none;
  background:radial-gradient(70% 90% at 40% 25%,rgba(255,255,255,.95),rgba(255,255,255,0) 72%)}
.gb::after{content:"";position:absolute;left:24%;right:24%;bottom:1px;height:34%;border-radius:999px;pointer-events:none;
  background:radial-gradient(60% 80% at 50% 100%,rgba(255,255,255,.95),rgba(255,255,255,0) 75%)}
.gb>*{position:relative;z-index:1}
.gb:hover{box-shadow:inset 0 1.5px 1px #fff,inset 0 -2px 2px rgba(255,255,255,.9),inset 0 0 0 1px rgba(255,255,255,.7),inset 1.5px 0 1.5px rgba(255,255,255,.8),inset -1.5px 0 1.5px rgba(255,255,255,.8),inset 0 -4px 3px -2px rgba(96,104,100,.34),inset 0 -10px 14px -10px rgba(96,104,100,.42),inset 0 10px 14px -12px #fff,0 0 0 1px rgba(38,40,39,.11),0 1px 1px rgba(38,40,39,.16),0 3px 4px -1px rgba(38,40,39,.16),0 18px 28px -14px rgba(38,40,39,.5)}
.gb:active{transform:translateY(1px) scale(.985);box-shadow:inset 0 2px 5px rgba(96,104,100,.35),inset 0 0 0 1px rgba(255,255,255,.6),0 0 0 1px rgba(38,40,39,.1),0 4px 8px -6px rgba(38,40,39,.4)}
/* Primary (owner 2026-10-14): one solid piece \u2014 no lit bottom rim, no lower glow, no
   darker ledge; depth is a soft shadow all round. Shared by every .gb.primary. */
.gb.primary{background:linear-gradient(180deg,rgba(62,66,64,.95) 0%,rgba(36,39,38,.96) 100%);
  box-shadow:inset 0 1px 1px rgba(255,255,255,.22),inset 1px 0 1px rgba(255,255,255,.07),inset -1px 0 1px rgba(255,255,255,.07),inset 0 -8px 10px -8px rgba(0,0,0,.35),
    0 0 0 1px rgba(0,0,0,.14),0 1px 1px rgba(0,0,0,.22),0 8px 22px -8px rgba(23,26,25,.42)}   /* one solid piece, with an edge and a contact */
.gb.primary:hover{background:linear-gradient(180deg,rgba(72,76,74,.95) 0%,rgba(42,45,44,.96) 100%);
  box-shadow:inset 0 1px 1px rgba(255,255,255,.26),0 0 0 1px rgba(0,0,0,.14),0 10px 26px -8px rgba(23,26,25,.48)}
.gb.primary:active{box-shadow:inset 0 1px 3px rgba(0,0,0,.3),0 0 0 1px rgba(0,0,0,.14),0 4px 12px -6px rgba(23,26,25,.4)}
.gb.primary::before,.gb.primary::after{display:none}   /* on dark glass the highlight read as a grey smudge at the top left */
.segbar{padding:4px;gap:2px}
.segbar .pill:not([aria-checked=true]):not([aria-selected=true]):not([aria-pressed=true]){background:none;box-shadow:none;-webkit-backdrop-filter:none;backdrop-filter:none}
.pill[aria-checked=true],.pill[aria-selected=true],.pill[aria-pressed=true],.pill.on{color:var(--ink)}
.dark .gb,.dark .gdd-b{background:linear-gradient(180deg,rgba(255,255,255,.16),rgba(255,255,255,.04) 52%,rgba(255,255,255,.1));
  box-shadow:inset 0 1px 1px rgba(255,255,255,.35),inset 0 -1.5px 1.5px rgba(255,255,255,.16),inset 0 0 0 1px rgba(255,255,255,.1),0 10px 18px -10px rgba(0,0,0,.8)}
.dark .gb::before{opacity:.3}.dark .gb::after{opacity:.2}
.dark .gb.primary{color:#171a19;background:linear-gradient(180deg,#fafaf8,#e6e8e5);box-shadow:inset 0 1px 1px #fff,0 8px 22px -8px rgba(0,0,0,.6)}
.dark .gb.primary::after{display:none}
/* \u2500\u2500 Glass dropdown (replaces the browser's native menu) \u2500\u2500 */
.gdd{position:relative;display:inline-block}
.gdd-b{display:inline-flex;align-items:center;justify-content:space-between;gap:10px;height:36px;min-width:120px;padding:0 12px 0 14px;border:0;border-radius:12px;cursor:pointer;font:500 13px/1 var(--font);color:var(--ink)}
.gdd-b svg{width:11px;height:8px;fill:none;stroke:currentColor;stroke-width:1.5;stroke-linecap:round;transition:transform .25s var(--ease)}
.gdd.open .gdd-b svg{transform:rotate(180deg)}
.gdd-b:focus-visible{outline:2px solid currentColor;outline-offset:2px}
.gdd-l{position:absolute;left:0;top:calc(100% + 6px);z-index:60;min-width:100%;max-height:260px;overflow:auto;padding:6px;border-radius:14px;display:grid;gap:2px;
  background:rgba(255,255,255,.72);-webkit-backdrop-filter:blur(22px) saturate(1.4);backdrop-filter:blur(22px) saturate(1.4);
  box-shadow:inset 0 1px 0 #fff,inset 0 0 0 1px rgba(255,255,255,.6),0 0 0 1px rgba(38,40,39,.08),0 24px 44px -20px rgba(38,40,39,.45);
  transform-origin:20px 0;animation:ddopen .28s var(--ease)}
.gdd-l.up{top:auto;bottom:calc(100% + 6px);transform-origin:20px 100%}
@keyframes ddopen{from{opacity:0;transform:translateY(-4px) scale(.97)}to{opacity:1;transform:none}}
.gdd-o{all:unset;box-sizing:border-box;display:block;padding:9px 12px;border-radius:9px;font:400 13.5px/1.2 var(--font);color:var(--ink);cursor:pointer;white-space:nowrap}
.gdd-o:hover,.gdd-o:focus-visible{background:rgba(38,40,39,.06)}
.gdd-o[aria-selected=true]{font-weight:500;background:rgba(255,255,255,.8);box-shadow:inset 0 0 0 1px rgba(255,255,255,.9),0 2px 6px -4px rgba(38,40,39,.35)}
.dark .gdd-b{color:var(--dark-ink)}
.dark .gdd-l{background:rgba(32,36,34,.82);box-shadow:inset 0 1px 0 rgba(255,255,255,.1),0 0 0 1px rgba(255,255,255,.08),0 24px 44px -20px rgba(0,0,0,.8)}
.dark .gdd-o{color:var(--dark-ink)}.dark .gdd-o:hover,.dark .gdd-o:focus-visible{background:rgba(255,255,255,.07)}
.dark .gdd-o[aria-selected=true]{background:rgba(255,255,255,.12);box-shadow:none}
`;var Dn=`
html.lo-on,html.lo-on body{overflow:hidden;background:var(--bg)}
.lo [hidden],.lo-top [hidden]{display:none!important}
.lo{position:fixed;inset:0;z-index:20;overflow-y:auto;overflow-x:hidden;color:var(--ink);font:400 16px/1.55 var(--font);-webkit-font-smoothing:antialiased;outline:none;scrollbar-width:thin;overscroll-behavior:contain}
.lo-top{position:fixed;inset:0;z-index:40;pointer-events:none;font:400 15px/1.45 var(--font);color:var(--ink)}
.lo-top>*{pointer-events:auto}
.lo a{color:inherit}
.vh{position:absolute!important;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
.kicker{margin:0 0 10px;font:500 12px/1 var(--font);letter-spacing:.06em;color:var(--muted)}
.note{font-size:13px;line-height:1.5;color:var(--muted);margin:10px 0 0}
.tl{display:inline-flex;align-items:center;gap:6px;font:500 13.5px/1 var(--font);color:var(--muted);text-decoration:none;padding:8px 2px;background:none;border:0;cursor:pointer}
.tl:hover{color:var(--ink)}
.tl svg{width:15px;height:15px;stroke:currentColor;fill:none;stroke-width:1.6}
/* \u2500\u2500 Header \u2500\u2500 */
.hd{position:fixed;left:0;right:0;top:0;height:72px;display:flex;align-items:center;gap:28px;padding:0 clamp(16px,3.2vw,44px)}
/* The header's surface (tint, blur, fade) is its own layer behind the contents, so the menus that drop from it are never clipped or un-blurred by it. */
.hd::before{content:"";position:absolute;inset:0;z-index:-1;pointer-events:none;background:linear-gradient(180deg,rgba(243,243,241,.94),rgba(243,243,241,.78) 62%,rgba(243,243,241,0))}
.wm{display:inline-flex;align-items:center;gap:.06em;color:var(--ink);text-decoration:none;font:300 19px/1 var(--font);letter-spacing:.01em;white-space:nowrap}
.wm-t{display:inline-block}
.wm-o{width:.74em;height:.74em;margin:0 .02em 0 .32em;transform:translateY(.01em)}
.wm-rb{margin-left:.02em}
.wm.small{font-size:16px}
.nav{display:flex;gap:2px}
.nav a{position:relative;font:400 14px/1 var(--font);text-decoration:none;padding:10px 12px;color:var(--muted);transition:color .2s}
.nav a:hover{color:var(--ink)}
.nav a[aria-current]{color:var(--ink)}
.nav a[aria-current]::after{content:"";position:absolute;left:12px;right:12px;bottom:3px;height:1px;background:currentColor}
.hd-r{margin-left:auto;display:flex;align-items:center;gap:10px}
.nav-m{font:400 14px/1 var(--font);text-decoration:none;color:var(--muted);padding:10px 8px}
.nav-m:hover,.nav-m[aria-current]{color:var(--ink)}
.snd{position:relative}
.menu{position:absolute;right:0;top:48px;width:min(244px,calc(100vw - 24px));box-sizing:border-box;padding:12px 14px;display:grid;gap:10px;transform-origin:calc(100% - 18px) 0;animation:drop .34s var(--ease)}
@keyframes drop{from{opacity:0;transform:translateY(-6px) scale(.96)}to{opacity:1;transform:none}}
/* Words that speak: a hairline appears under them on hover/focus, and stays while they are spoken */
.lo :is(h1,h2,h3,h4,p,blockquote,figcaption,li,dt,dd,[data-speak]){text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:.16em;text-decoration-color:transparent;transition:text-decoration-color .45s var(--ease)}
.lo .rd{cursor:pointer;text-decoration-color:rgba(38,40,39,.22)}
.lo [tabindex]:is(h1,h2,h3,p,[data-speak]):focus-visible{text-decoration-color:rgba(38,40,39,.22)}
.lo [data-speaking]{text-decoration-color:rgba(38,40,39,.5)}
body[data-route=studio] .lo .rd{text-decoration-color:rgba(236,238,235,.3)}body[data-route=studio] .lo [data-speaking]{text-decoration-color:rgba(236,238,235,.55)}
.lo [tabindex]:is(h1,h2,h3,p,[data-speak]):focus-visible{outline:2px solid currentColor;outline-offset:6px;border-radius:4px}
/* The speaker: a small breath of light when it is switched */
.snd .gb.pulse{animation:sndpulse .5s var(--ease)}@keyframes sndpulse{40%{transform:scale(.92)}100%{transform:none}}
.mrow{display:flex;align-items:center;justify-content:space-between;gap:12px;font-size:13px;letter-spacing:-.005em;color:var(--ink)}
/* Small controls in the sound menu: the site's switch, at menu scale */
.menu .gsw{width:34px;height:20px}.menu .gsw::after{top:2px;left:2px;width:16px;height:16px}.menu .gsw[aria-checked=true]::after{transform:translateX(14px)}
.menu .grange{height:18px}
body[data-route=studio] .menu{background:rgba(30,34,32,.84);box-shadow:0 0 0 1px rgba(255,255,255,.08),0 24px 50px -24px rgba(0,0,0,.8)}
body[data-route=studio] .menu .mrow{color:var(--dark-ink)}body[data-route=studio] .menu .mrow output{color:var(--dark-muted)}
body[data-route=studio] .menu .gsw{background:rgba(255,255,255,.14);box-shadow:inset 0 1px 2px rgba(0,0,0,.4)}body[data-route=studio] .menu .gsw[aria-checked=true]{background:rgba(255,255,255,.5)}
body[data-route=studio] .menu .grange::-webkit-slider-runnable-track{background:linear-gradient(90deg,var(--dark-ink) var(--p),rgba(255,255,255,.14) var(--p))}
.mrow.col{flex-direction:column;align-items:stretch;gap:8px}
.mrow.col span{display:flex;justify-content:space-between}
.mrow output{color:var(--muted);font-variant-numeric:tabular-nums}
.guide-hit{position:fixed;border-radius:50%;border:0;background:transparent;cursor:pointer;padding:0}
.guide-hit:focus-visible{outline:2px solid var(--ink);outline-offset:4px}
.guide-hit.passive{pointer-events:none}
.caption{position:fixed;left:50%;bottom:22px;transform:translate(-50%,8px);max-width:min(560px,84vw);padding:9px 16px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;border-radius:12px;font-size:14px;text-align:center;
  background:rgba(255,255,255,.72);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);box-shadow:0 0 0 1px rgba(38,40,39,.06);opacity:0;transition:opacity .3s,transform .4s var(--ease);pointer-events:none}
.caption.on{opacity:1;transform:translate(-50%,0)}
body[data-route=studio] .hd{color:var(--dark-ink)}body[data-route=studio] .hd::before{background:linear-gradient(180deg,rgba(23,26,25,.96),rgba(23,26,25,.7) 70%,rgba(23,26,25,0))}
body[data-route=studio] .wm,body[data-route=studio] .nav a[aria-current],body[data-route=studio] .nav a:hover{color:var(--dark-ink)}
body[data-route=studio] .nav a,body[data-route=studio] .nav-m{color:var(--dark-muted)}
body[data-route=studio] .hd-r .gb{color:var(--dark-ink);background:rgba(255,255,255,.08);box-shadow:inset 0 1px 0 rgba(255,255,255,.12),0 0 0 1px rgba(255,255,255,.06)}
body[data-route=studio] .caption{background:rgba(30,34,32,.82);color:var(--dark-ink)}
/* \u2500\u2500 Welcome: centred, quiet; Hello is revealed once, then still \u2500\u2500 */
@keyframes write{to{clip-path:inset(0 -2% 0 0)}}
@keyframes fadeup{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
.wel-ctl{position:absolute;left:clamp(16px,3.2vw,44px);bottom:24px;display:flex;gap:16px;align-items:center;white-space:nowrap}
/* \u2500\u2500 Quotation: typography and space only \u2500\u2500 */
.qt blockquote{margin:0}
.qt blockquote p{margin:0;font:200 clamp(28px,3.6vw,52px)/1.2 var(--font);letter-spacing:-.018em;text-wrap:balance}
.qt figcaption{margin-top:26px;font-size:14px;color:var(--muted)}
.qt figcaption a{color:var(--muted);text-decoration-color:rgba(38,40,39,.25)}
/* \u2500\u2500 Selector (R02): an arc of upright panels \u2500\u2500 */
.sel-t{margin:0 0 4vh;font:300 clamp(24px,2.4vw,34px)/1.2 var(--font);letter-spacing:-.01em}
.arc{position:relative;width:100%;height:min(470px,56vh);perspective:1400px;touch-action:pan-y;user-select:none;-webkit-user-select:none}
.arc-c{position:absolute;left:50%;top:0;width:min(300px,62vw);margin-left:calc(min(300px,62vw) / -2);text-decoration:none;color:var(--ink);text-align:center;
  transition:transform .7s var(--ease),opacity .4s;transform-style:preserve-3d;outline:none}
.arc-img{display:block;aspect-ratio:3/4;border-radius:18px;overflow:hidden;background:var(--surface);box-shadow:0 0 0 1px rgba(38,40,39,.06),0 30px 50px -34px rgba(38,40,39,.55);transition:box-shadow .4s}
.arc-c.on .arc-img{box-shadow:0 0 0 1px rgba(38,40,39,.08),0 40px 60px -34px rgba(38,40,39,.6)}
.arc-c:focus-visible .arc-img{outline:2px solid var(--ink);outline-offset:4px}
.arc-s{display:block;margin-top:4px;font-size:13.5px;color:var(--muted);opacity:0;transition:opacity .4s;text-wrap:balance}
.arc-c.on .arc-s{opacity:1}
.count{font-size:13px;color:var(--muted);font-variant-numeric:tabular-nums;min-width:44px;text-align:center}
/* \u2500\u2500 Footer \u2500\u2500 */
.ft{display:flex;align-items:center;gap:24px;flex-wrap:wrap;padding:30px clamp(16px,3.2vw,44px) 90px;border-top:1px solid var(--line);font-size:13.5px;color:var(--muted)}
.ft nav{display:flex;flex-wrap:wrap;gap:10px 18px;min-width:0}.ft nav a{text-decoration:none}.ft nav a:hover{color:var(--ink)}
.ft-n{margin-left:auto}
/* \u2500\u2500 Destinations \u2500\u2500 */
.dest{padding:110px clamp(16px,4vw,56px) 70px;max-width:1360px;margin:0 auto}
.dh{margin-bottom:30px}
.dh h1{margin:0;font:200 clamp(36px,4vw,56px)/1.05 var(--font);letter-spacing:-.025em}
.dh-l{margin:10px 0 0;color:var(--muted);max-width:60ch}
/* Products: a focus strip (R22/R08) */
.prods{text-align:center}
.prods .dh{text-align:left}
.strip{position:relative;height:min(560px,62vh);touch-action:pan-y;user-select:none;-webkit-user-select:none}
.pc{position:absolute;left:50%;top:0;width:min(440px,70vw);margin-left:calc(min(440px,70vw) / -2);text-decoration:none;color:var(--ink);transition:transform .65s var(--ease),opacity .4s;outline:none}
.pc-v{display:block;aspect-ratio:1;border-radius:24px;overflow:hidden;background:radial-gradient(80% 70% at 50% 40%,#fbfbfa,#e9eae8);position:relative}
.pc-v img{display:block;width:100%;height:100%;object-fit:cover;pointer-events:none}
.pc:focus-visible .pc-v{outline:2px solid var(--ink);outline-offset:4px}
.pc-n{display:block;margin-top:16px;font:400 19px/1.2 var(--font)}
.pc-k{display:block;font-size:13.5px;color:var(--muted)}
.pc:not(.on) .pc-n,.pc:not(.on) .pc-k{opacity:.55}
.prods .arc-ctl{margin-top:26px;justify-content:center}
.pc-act{margin-top:18px}
/* Detail (R16) */
.pd{padding:96px clamp(16px,4vw,56px) 70px;max-width:1360px;margin:0 auto}
.back{margin-bottom:14px}
.pd-grid{display:grid;grid-template-columns:minmax(0,1.25fr) minmax(300px,.85fr);gap:clamp(24px,5vw,72px);align-items:start}
.pd-stage{position:relative;aspect-ratio:1;max-height:76vh;width:100%;border-radius:24px;overflow:hidden;background:radial-gradient(80% 70% at 50% 42%,#fbfbfa,#e6e7e5);margin:0}
.pd-stage.cover-big{aspect-ratio:16/10;background:var(--surface)}
.pd-stage.cover-big img{display:block;width:100%;height:100%;object-fit:cover}
.pd-hint{position:absolute;left:0;right:0;bottom:18px;text-align:center;font-size:13px;color:var(--muted);z-index:2;pointer-events:none}
.bloom-mic.gb{position:absolute;right:18px;top:18px;width:44px;height:44px;z-index:3;padding:0}
.bloom-mic[hidden]{display:none}
.bloom-mic[aria-pressed=true]{color:#a64d6c;box-shadow:inset 0 0 0 1px rgba(180,92,120,.5),inset 0 2px 1px rgba(255,255,255,.8),0 6px 18px -10px rgba(151,67,96,.4)}
.bloom-mic[aria-pressed=true]::after{content:"";position:absolute;right:3px;top:3px;width:6px;height:6px;border-radius:50%;background:#ba6684;opacity:calc(.5 + var(--input-level,0) * .5)}
.bloom-mic[data-state=requesting]{opacity:.6}
.bloom-mic-status{position:absolute;right:72px;top:33px;max-width:min(65%,280px);z-index:3;font-size:12px;color:var(--muted);pointer-events:none}
.bloom-mic-status.is-error{top:70px;right:18px;padding:9px 12px;border-radius:12px;background:var(--bg)}
.pd-btn{position:absolute;left:50%;top:22px;transform:translateX(-50%);z-index:2}
.pd-seg{position:absolute;left:50%;top:22px;transform:translateX(-50%);z-index:2}
.pd-info{padding-top:8px}
.pd-info h1{margin:0 0 14px;font:200 clamp(36px,3.6vw,54px)/1.05 var(--font);letter-spacing:-.025em}
.lede{font:300 18px/1.5 var(--font);color:#3f4241;margin:0 0 24px;max-width:42ch}
.vars{margin:0 0 24px}
.lbl{font-size:12.5px;color:var(--muted);margin:0 0 8px}
.var-line{font-size:14px;color:var(--muted);margin:10px 0 0;min-height:1.4em}
.acts{display:flex;gap:10px;flex-wrap:wrap;align-items:center}
.facts{margin:30px 0 0;display:grid;grid-template-columns:110px 1fr;gap:12px 18px;font-size:14.5px;border-top:1px solid var(--line);padding-top:20px}
.facts dt{color:var(--muted)}.facts dd{margin:0}
.acc{margin-top:18px;border-top:1px solid var(--line);padding-top:14px;font-size:14.5px}
.acc summary{cursor:pointer;color:var(--ink);list-style:none;display:flex;justify-content:space-between}
.acc summary::after{content:"+";color:var(--muted)}.acc[open] summary::after{content:"\u2013"}
.acc p{color:var(--muted);margin:10px 0 0}
.cap{position:absolute;left:50%;top:50%;width:min(420px,74%);height:92px;transform:translate(-50%,-50%);border-radius:999px;cursor:grab;touch-action:none;
  background:linear-gradient(180deg,rgba(255,255,255,.55),rgba(255,255,255,.2));box-shadow:inset 0 0 0 1px rgba(255,255,255,.9),inset 0 -6px 10px -6px rgba(150,156,152,.4),inset 0 2px 2px #fff,0 0 0 1px rgba(38,40,39,.06),0 24px 40px -26px rgba(38,40,39,.5);-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px)}
.cap-l{position:absolute;right:34px;top:50%;transform:translateY(-50%);font:300 15px/1 var(--font);color:var(--muted)}
.cap:focus-visible{outline:2px solid var(--ink);outline-offset:4px}
.kit{position:absolute;inset:0;display:flex;flex-wrap:wrap;gap:16px;align-content:center;justify-content:center;padding:36px}
.kit .gi{width:200px}.kit .grange{width:200px}
/* Templates */
.tpl-grid{display:grid;grid-template-columns:minmax(0,1.5fr) minmax(280px,.8fr);gap:clamp(24px,4vw,56px);align-items:start}
.tpl-cover{margin:0;border-radius:18px;overflow:hidden;box-shadow:0 0 0 1px rgba(38,40,39,.06),0 40px 70px -44px rgba(38,40,39,.6)}
.tpl-cover img{display:block;width:100%;height:auto}
.tpl-side{display:flex;flex-direction:column;gap:18px}
.cas-stage{position:relative;aspect-ratio:1.05;width:100%}
.cas-canvas{position:absolute;inset:0;width:100%;height:100%;display:block}
.tpl-info h2{margin:0 0 6px;font:300 26px/1.15 var(--font)}
.tpl-info p{margin:0 0 16px;color:var(--muted)}
.org-row{margin-top:30px;display:flex;align-items:center;gap:18px;flex-wrap:wrap}
.org{display:flex;gap:4px;padding:3px;border-radius:999px;background:rgba(38,40,39,.05)}
.org .pill[aria-selected=true]{color:var(--ink);background:#fff;box-shadow:0 0 0 1px rgba(38,40,39,.08),0 4px 10px -7px rgba(38,40,39,.4)}
/* Sound (R17) */
.sg{margin:0 0 46px}
.sg header{display:flex;align-items:baseline;gap:16px;border-bottom:1px solid var(--line);padding-bottom:12px;margin-bottom:6px;flex-wrap:wrap}
.sg h2{margin:0;font:400 19px/1.2 var(--font)}
.sg header p{margin:0;color:var(--muted);font-size:14px}
.sgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:0 34px}
.si{display:grid;grid-template-columns:36px 1fr;grid-template-rows:auto auto auto;gap:6px 14px;padding:18px 0;border-bottom:1px solid var(--line)}
.si-play{grid-row:1/3}
.si-t h3{margin:0;font:400 15.5px/1.3 var(--font)}
.si-t p{margin:2px 0 0;font-size:13px;color:var(--muted);line-height:1.4}
.si-w{grid-column:2;height:44px;cursor:pointer;touch-action:none;border-radius:6px}
.si-w canvas{width:100%;height:100%;display:block}
.si-w:focus-visible{outline:2px solid var(--ink);outline-offset:3px}
.si-m{grid-column:2;display:flex;align-items:center;gap:8px}
.si-d{font-size:12.5px;color:var(--muted);font-variant-numeric:tabular-nums;margin-right:auto}
.si-h svg{width:15px;height:15px;stroke:currentColor;fill:none;stroke-width:1.6}
.si-h[aria-pressed=true] svg{fill:currentColor}
/* Account & membership */
.acct-tabs{margin-bottom:30px}
.acct-tabs .pill{text-decoration:none}
.form{display:grid;gap:16px;max-width:460px}
.fl{display:grid;gap:6px;font-size:13.5px;color:var(--muted)}
.kv{margin-top:34px;display:grid;grid-template-columns:140px 1fr;gap:10px 18px;font-size:14.5px;max-width:460px;border-top:1px solid var(--line);padding-top:20px}
.kv span{color:var(--muted)}.kv b{font-weight:400}
.dgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:26px}
.dc{display:grid;gap:8px}
.dc-img{display:block;aspect-ratio:4/3;border-radius:14px;overflow:hidden;background:var(--dark)}
.dc-img img{display:block;width:100%;height:100%;object-fit:cover}
.dc-n{height:38px}
.empty{padding:40px 0;max-width:48ch}.empty h2{font:300 26px/1.2 var(--font);margin:0 0 8px}.empty p{color:var(--muted);margin:0 0 18px}
.slist{list-style:none;padding:0;margin:0;max-width:640px}
.slist li{display:flex;align-items:center;gap:14px;padding:14px 0;border-bottom:1px solid var(--line)}
.slist li .kicker{margin:0;width:70px}.slist li a{text-decoration:none;flex:1}
.plans{display:grid;grid-template-columns:repeat(3,1fr);gap:24px;margin:10px 0 50px}
.plan{padding:26px 24px;border-radius:20px;background:rgba(255,255,255,.5);box-shadow:0 0 0 1px rgba(38,40,39,.07);display:flex;flex-direction:column;gap:10px}
.plan.em{background:#fff;box-shadow:0 0 0 1px rgba(38,40,39,.1),0 30px 50px -36px rgba(38,40,39,.5)}
.plan h2{margin:0;font:300 26px/1.2 var(--font)}.plan p{margin:0;color:var(--muted)}
.plan ul{margin:6px 0 12px;padding-left:18px;font-size:14.5px;line-height:1.7;flex:1}
.plan .gb{align-self:flex-start}
.interest h2{margin:0;font:300 24px/1.2 var(--font)}
/* \u2500\u2500 Waitlist (Membership + footer), free Orb code, legal pages \u2500\u2500 */
.wl-row{display:flex;gap:10px}.wl-row .gi{flex:1;min-width:0}
.wl .note a,.free .note a,.legal-b a{color:var(--ink)}
.ft .wl-c{flex-basis:100%;max-width:520px;gap:8px}.ft .wl-c .gi{height:38px}.ft .wl-c .note{margin:0}
.free{margin-top:14px}
.free-p{margin-top:6px}
.free-c{margin:10px 0 12px;padding:14px 16px;border-radius:14px;overflow-x:auto;font:400 12.5px/1.6 ui-monospace,SFMono-Regular,Menlo,monospace;color:var(--ink);white-space:pre}
.free-c code{font:inherit}
.legal-b{max-width:68ch}
.legal-b h2{margin:30px 0 8px;font:300 22px/1.25 var(--font)}
.legal-b p{margin:0 0 10px;color:#3f4241}
/* \u2500\u2500 Studio: one dark workspace (R09/R10) \u2500\u2500 */
body.dark-ui{background:#171A19}
.r-studio{overflow:hidden}
.st{position:fixed;inset:0}
.st-view{position:absolute;cursor:grab;touch-action:none;outline:none}
.st-view.grab{cursor:grabbing}
.st-view:focus-visible{box-shadow:inset 0 0 0 2px rgba(236,238,235,.5)}
.st-screen{position:absolute;border-radius:16px;overflow:hidden;box-shadow:0 0 0 1px rgba(255,255,255,.07),0 40px 80px -30px rgba(0,0,0,.8)}
.st-cap{position:absolute;border-radius:999px;cursor:grab;touch-action:none;background:linear-gradient(180deg,rgba(255,255,255,.1),rgba(255,255,255,.03));box-shadow:inset 0 1px 0 rgba(255,255,255,.18),inset 0 -2px 0 rgba(255,255,255,.08),0 0 0 1px rgba(255,255,255,.08),0 30px 40px -24px rgba(0,0,0,.8)}
.st-cap .cap-label{position:absolute;right:30px;top:50%;transform:translateY(-50%);font:300 15px/1 var(--font);color:var(--dark-muted)}
.st-kit{position:absolute;display:grid;place-items:center}
.kit-swatch{display:flex;flex-wrap:wrap;gap:16px;justify-content:center;align-items:center;max-width:620px;padding:40px;border-radius:24px;background:#F3F3F1;box-shadow:0 40px 80px -30px rgba(0,0,0,.8)}
.kit-swatch .gi,.kit-swatch .gsel{width:190px}
.st-bar{position:fixed;left:16px;top:80px;display:flex;flex-wrap:nowrap;gap:6px;align-items:center;padding:6px;border-radius:14px;background:rgba(30,34,32,.72);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);box-shadow:inset 0 1px 0 rgba(255,255,255,.07),0 0 0 1px rgba(255,255,255,.05);max-width:calc(100vw - 380px)}
.st-bar .gb{height:32px;padding:0 12px;font-size:12.5px}
.st-bar .gc{width:32px;padding:0}
.st-bar .gb svg{width:15px;height:15px;stroke:currentColor;fill:none;stroke-width:1.6}
.st-bar .gsel{height:32px;font-size:12.5px;border-radius:9px;padding-left:10px}
.st-bar .modes{display:flex;gap:2px;padding:2px;border-radius:10px;background:rgba(0,0,0,.25)}
.st-bar .modes .pill{height:28px;font-size:12px;border-radius:8px}
.st-bar .sp{flex:0 0 6px}
.ins{color:var(--dark-ink);position:fixed;right:14px;top:80px;bottom:14px;width:330px;display:flex;flex-direction:column;font:400 12px/1.35 var(--font);animation:slidein .5s var(--ease)}
@keyframes slidein{from{opacity:0;transform:translateX(24px)}to{opacity:1;transform:none}}
.ins-head{padding:16px 16px 12px;border-bottom:1px solid var(--dark-line)}
.ins-head .kicker{color:var(--dark-muted)}
.ins-head h2{margin:0;font:400 15px/1.2 var(--font)}
.ins-ea{padding:12px 16px 4px}.ins-ea .fl span,.ins-ea .note{color:var(--dark-muted)}.ins-ea .note a{color:var(--dark-ink)}.ins-ea .tl{color:var(--dark-ink)}.ins-ea .wl{margin-top:10px}.ins-ea textarea{width:100%;box-sizing:border-box;resize:vertical;min-height:64px}
.fb-p{margin-top:6px}.ea-wait{margin-top:14px}
.access{margin:6px 0 0;font-size:11.5px;line-height:1.4;color:var(--dark-muted)}
.ins-body{overflow-y:auto;padding:4px 0 16px;scrollbar-width:thin;scrollbar-color:rgba(255,255,255,.15) transparent}
.igrp{border-bottom:1px solid var(--dark-line)}
.igrp h3{margin:0}
.igrp h3 button{all:unset;box-sizing:border-box;display:flex;justify-content:space-between;width:100%;padding:11px 16px;cursor:pointer;font:500 12px/1 var(--font);color:var(--dark-ink)}
.igrp h3 button span{color:var(--dark-muted)}
.igrp h3 button:focus-visible{outline:2px solid var(--dark-ink);outline-offset:-2px}
.irows{padding:0 16px 12px;display:grid;gap:4px}
.irow{display:grid;grid-template-columns:88px 1fr 66px;gap:8px;align-items:center;min-height:30px}
.irow.wide{grid-template-columns:1fr}
.irow label{color:#c6cac7;font-size:12px}
.irow input[type=range]{width:100%;height:18px;accent-color:#ECEEEB}
.inum-w{position:relative;display:flex;align-items:center}
.inum{width:100%;height:26px;box-sizing:border-box;border-radius:7px;border:0;background:rgba(0,0,0,.3);color:var(--dark-ink);font:500 12px/1 var(--font);font-variant-numeric:tabular-nums;text-align:right;padding:0 22px 0 6px;box-shadow:inset 0 0 0 1px rgba(255,255,255,.07);-moz-appearance:textfield}
.inum::-webkit-inner-spin-button,.inum::-webkit-outer-spin-button{-webkit-appearance:none;margin:0}
.inum:focus{outline:1px solid rgba(236,238,235,.6)}
.unit{position:absolute;right:6px;font-size:10.5px;color:var(--dark-muted);pointer-events:none}
.icol{grid-column:2/4;display:flex;gap:8px;align-items:center}
.icol input[type=color]{width:32px;height:26px;padding:0;border:0;border-radius:7px;background:none;cursor:pointer}
.icol .hex{padding:0 6px;text-align:left;font-family:var(--mono)}
.isel{grid-column:2/4;height:28px!important;font-size:12.5px!important;border-radius:8px!important}
/* \u2500\u2500 Responsive \u2500\u2500 */
@media (max-width:900px){
  .pd-grid,.tpl-grid{grid-template-columns:1fr}
  .plans{grid-template-columns:1fr}
  .nav-m{display:none}
}
@media (max-width:820px){
  .st-bar{top:auto!important;bottom:calc(46vh + 8px);left:8px;right:8px;max-width:none;flex-wrap:wrap;justify-content:center;padding:4px;gap:4px}
  .st-bar .modes{order:9;flex-basis:100%;justify-content:center}
  .st-bar [data-resetpre]{display:none}
  .st-bar>*{flex:none}
  .ins{left:0;right:0;bottom:0;top:auto!important;width:auto;height:46vh;border-radius:18px 18px 0 0;animation:sheet .5s var(--ease)}
  @keyframes sheet{from{transform:translateY(30px);opacity:0}to{transform:none;opacity:1}}
}
@media (max-width:640px){
  .hd{height:auto;flex-wrap:wrap;gap:4px 10px;padding:10px 14px 6px}
  .nav{order:3;width:100%;justify-content:space-between}
  .nav a{padding:8px 6px;font-size:13.5px}
  .dest,.pd{padding-top:118px}
  .wel{padding-bottom:110px}
  .wel-ctl{left:50%;transform:translateX(-50%);bottom:20px}
  .ft{padding-bottom:100px}.ft-n{margin-left:0}
  .arc{height:min(440px,60vh)}
  .sel .segbar{display:none}
  .arc-ctl{margin-top:96px}
}
@media (prefers-reduced-motion:reduce){.arc-c,.pc,.menu,.ins{transition:none!important;animation:none!important}}

/* \u2500\u2500 Welcome: Hello, line and action arrive together, under the Orb \u2500\u2500 */
.wel{box-sizing:border-box;height:100vh;height:100svh;position:relative;display:flex;align-items:flex-start;justify-content:center;text-align:center;padding-top:calc(46vh + 10px)}
.wel-copy{display:flex;flex-direction:column;align-items:center}
.wel-h{margin:0;font:200 clamp(56px,7vw,112px)/1 var(--font);letter-spacing:-.035em;color:var(--ink)}
.wel-h span{display:inline-block;padding:0 .04em}
.wel-line{margin:14px 0 0;font:300 clamp(17px,1.5vw,21px)/1.4 var(--font);color:var(--muted)}
.wel-go{margin-top:26px}
.wel-copy.reveal>*{opacity:0;transform:translateY(10px);filter:blur(6px);animation:arrive .9s var(--ease) .35s forwards}
/* One after another: Hello, then the line, then Let's go \u2014 and all three stay */
.wel-copy.reveal>:nth-child(2){animation-delay:.7s}.wel-copy.reveal>:nth-child(3){animation-delay:1.05s}
@keyframes arrive{to{opacity:1;transform:none;filter:none}}
@media (prefers-reduced-motion:reduce){.wel-copy.reveal>*{animation:none;opacity:1;transform:none;filter:none}}
@media (max-width:640px){.wel{padding-top:calc(44vh + 6px)}}
/* \u2500\u2500 Quotation: close behind the welcome; no empty screen \u2500\u2500 */
.qt{height:110vh;position:relative}
.qt-fig{position:sticky;top:max(26vh,110px);margin:0 auto;max-width:min(860px,86vw);text-align:center}
/* \u2500\u2500 Selector \u2500\u2500 */
.sel{padding:10vh 0 40px;display:flex;flex-direction:column;align-items:center}
.arc-ctl{display:flex;align-items:center;gap:14px;margin-top:112px}
/* Covers: a title and one whole object */
.cv{position:relative;display:flex!important;flex-direction:column;align-items:center;justify-content:flex-end;padding-bottom:12%}
.cv-t{position:absolute;left:22px;top:20px;font:300 26px/1 var(--font);letter-spacing:-.01em;color:var(--ink)}
.cv-obj{display:block;width:82%;height:auto;object-fit:contain;pointer-events:none;mix-blend-mode:multiply;-webkit-mask:radial-gradient(closest-side,#000 82%,transparent);mask:radial-gradient(closest-side,#000 82%,transparent)}
.cv-studio .cv-obj{mix-blend-mode:screen}
.cv-products{background:radial-gradient(80% 60% at 50% 60%,#ffffff,#ecedeb)}
.cv-templates{background:radial-gradient(80% 60% at 50% 60%,#fbfbfa,#e6e7e5)}
.cv-studio{background:radial-gradient(70% 55% at 50% 62%,#262a28,#0f1110)}.cv-studio .cv-t{color:var(--dark-ink)}
.cv-sound{background:radial-gradient(80% 60% at 50% 60%,#ffffff,#e9eae8);justify-content:center;padding:0}
.cv-case{width:74%;aspect-ratio:1.42;border-radius:10px;position:relative;margin-bottom:6%;
  background:linear-gradient(135deg,rgba(255,255,255,.7),rgba(255,255,255,.15) 45%,rgba(255,255,255,.45));
  box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.95),inset 3px 3px 0 rgba(255,255,255,.6),inset -3px -3px 6px rgba(140,146,142,.25),0 0 0 1px rgba(38,40,39,.08),0 26px 36px -22px rgba(38,40,39,.45);transform:perspective(500px) rotateY(-14deg) rotateX(6deg)}
.cv-case-in{position:absolute;inset:9%;border-radius:6px;background:linear-gradient(160deg,rgba(255,255,255,.5),rgba(230,232,230,.25));box-shadow:inset 0 0 0 1px rgba(255,255,255,.8)}
.cv-wave{display:flex;align-items:center;gap:5px;height:40%;width:74%;margin-top:18%}
.cv-wave i{flex:1;height:calc(var(--h)*100%);border-radius:6px;background:linear-gradient(90deg,rgba(255,255,255,.95),rgba(214,218,216,.7));box-shadow:inset 0 0 0 1px rgba(255,255,255,.9),0 6px 10px -6px rgba(38,40,39,.4)}
.cv-wave i:nth-child(-n+9){background:linear-gradient(90deg,#3a3d3c,#262827)}
.ft{padding-bottom:40px}

/* Templates (2026-10-12): organizer first; the cover appears when a case is lifted */
.tpl-stage{position:relative;height:min(560px,62vh)}
.tpl-stage .cas-stage{position:absolute;inset:0;aspect-ratio:auto;width:auto}
.tpl-cover{display:none;position:absolute;right:0;top:6%;width:min(58%,700px);margin:0;border-radius:16px;overflow:hidden;pointer-events:none;
  box-shadow:0 0 0 1px rgba(255,255,255,.9),0 40px 70px -40px rgba(38,40,39,.6);opacity:0;transform:translateY(24px) scale(.96);transition:opacity .5s var(--ease),transform .7s var(--ease)}
.tpl-cover.on{opacity:1;transform:none}
.tpl-cover img{display:block;width:100%;height:auto}
.tpl-row{display:flex;gap:30px;align-items:flex-start;flex-wrap:wrap;margin-top:10px}
.tpl-info{flex:1;min-width:280px}
.tpl-info h2{margin:0 0 6px;font:300 26px/1.15 var(--font)}
.tpl-info p{margin:0 0 10px;color:var(--muted)}
.price{font:400 15px/1 var(--font);color:var(--ink);margin:6px 0 16px}
@media (max-width:900px){.tpl-cover{left:0;right:0;width:auto;top:auto;bottom:0}}
/* Shop */
.shop-g{margin:34px 0 14px;font:300 26px/1.1 var(--font);display:flex;gap:12px;align-items:baseline}.shop-g small{font-size:14px;color:var(--muted)}
.shop-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:22px}
.shop-c{display:flex;flex-direction:column;gap:10px;text-decoration:none;color:var(--ink)}
.shop-v{display:block;aspect-ratio:1;border-radius:18px;overflow:hidden;background:radial-gradient(80% 70% at 50% 42%,#fbfbfa,#e8e9e7);transition:transform .4s var(--ease),box-shadow .4s}
.shop-v img{display:block;width:100%;height:100%;object-fit:cover}
.shop-c:hover .shop-v{transform:translateY(-3px);box-shadow:0 26px 40px -30px rgba(38,40,39,.55)}
.shop-c:focus-visible .shop-v{outline:2px solid var(--ink);outline-offset:3px}
.shop-m{display:grid;gap:2px}.shop-n{font:400 16px/1.3 var(--font)}.shop-k{font-size:13px;color:var(--muted)}.shop-p{font-size:13.5px;margin-top:4px}
.shop-a{display:flex;gap:8px;align-items:center}
.studio-lock{display:flex;gap:12px;align-items:center;margin-top:18px;padding:12px 14px;border-radius:14px;text-decoration:none;color:var(--ink);background:rgba(255,255,255,.5);box-shadow:inset 0 0 0 1px rgba(255,255,255,.9),0 0 0 1px rgba(38,40,39,.07)}
.studio-lock svg{width:18px;height:18px;stroke:currentColor;fill:none;stroke-width:1.6}
.studio-lock span{display:grid}.studio-lock small{font-size:12.5px;color:var(--muted)}
/* Cart */
.cartw{position:relative}
.cart-n{position:absolute;right:-2px;top:-2px;min-width:16px;height:16px;border-radius:8px;background:#262827;color:#fff;font:600 10px/16px var(--font);text-align:center;padding:0 4px;z-index:2}
.cart-p{width:300px}
.cart-l{list-style:none;margin:0;padding:0;display:grid;gap:6px}.cart-l li{display:flex;justify-content:space-between;align-items:center;gap:8px;font-size:14px}.cart-l a{text-decoration:none}
.cart-p .gb{width:100%;margin-top:6px}
/* Sound */
.snd-head{display:grid;grid-template-columns:1fr minmax(220px,300px);gap:30px;align-items:center}
.snd-stage{aspect-ratio:1;width:100%}
.si-x{grid-column:2;display:flex;gap:8px;align-items:center;flex-wrap:wrap}
.si-x .tl{font-size:12.5px}
@media (max-width:700px){.snd-head{grid-template-columns:1fr}.snd-stage{width:60%;margin:0 auto}}
/* Studio */
.access{display:flex;gap:6px;align-items:flex-start;flex-wrap:wrap}.access svg{width:13px;height:13px;stroke:currentColor;fill:none;stroke-width:1.6;margin-top:1px}.access a{color:var(--dark-ink)}
.ins-snd{display:flex;gap:8px;margin-top:12px;align-items:center}.ins-snd .gdd{flex:1}.ins-snd .gdd-b{width:100%}
.ins-acts{display:flex;gap:6px;margin-top:12px;align-items:center}.ins-acts .sp{flex:1}
.st-bar .gdd-b{height:32px;min-width:110px}
.isel+.gdd-b,.irow .gdd{grid-column:2/4}.irow .gdd-b{width:100%;height:28px}

body[data-route=studio] .hd .gb{color:var(--dark-ink);background:linear-gradient(180deg,rgba(255,255,255,.14),rgba(255,255,255,.03) 55%,rgba(255,255,255,.08));box-shadow:inset 0 1px 1px rgba(255,255,255,.28),inset 0 -1px 1px rgba(255,255,255,.12),inset 0 0 0 1px rgba(255,255,255,.09),0 8px 16px -10px rgba(0,0,0,.8)}
body[data-route=studio] .hd .gb::before{opacity:.25}body[data-route=studio] .hd .gb::after{opacity:.15}
.gdd-b span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.ins-snd .gdd-b{height:32px}
/* \u2550\u2550 Owner round 2026-10-12 \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550 */
/* The guide: no ring around it when clicked */
.guide-hit,.guide-hit:focus,.guide-hit:focus-visible{outline:none!important;box-shadow:none}
.keyboard .guide-hit:focus-visible{box-shadow:0 0 0 1px rgba(255,255,255,.7),0 0 24px rgba(255,255,255,.6)}
/* Welcome \xB7 quotation \xB7 selector never share one view */
.qt{height:125vh}
.sel{padding-top:12vh}
/* Glass with volume (ref N3): a clear body, a bright rim, a darker lower wall, one soft shadow */
.glass{position:relative;border-radius:24px;
  background:linear-gradient(150deg,rgba(255,255,255,.62) 0%,rgba(255,255,255,.22) 42%,rgba(255,255,255,.34) 100%);
  -webkit-backdrop-filter:blur(22px) saturate(1.3);backdrop-filter:blur(22px) saturate(1.3);
  box-shadow:inset 0 1.5px 0 rgba(255,255,255,.95),inset 0 0 0 1px rgba(255,255,255,.55),inset 1.5px 0 0 rgba(255,255,255,.5),
    inset 0 -14px 28px -18px rgba(120,126,122,.28),inset 0 -1px 0 rgba(255,255,255,.7),
    0 1px 1px rgba(38,40,39,.04),0 30px 60px -34px rgba(38,40,39,.38)}
.glass.dark{color:var(--dark-ink);background:linear-gradient(150deg,rgba(60,64,62,.55),rgba(20,22,21,.45) 50%,rgba(40,44,42,.5));
  box-shadow:inset 0 1px 0 rgba(255,255,255,.22),inset 0 0 0 1px rgba(255,255,255,.08),inset 0 -14px 28px -18px rgba(0,0,0,.5),0 40px 80px -30px rgba(0,0,0,.7)}
/* Something soft behind the glass so it reads as glass */
.lo.r-products::before,.lo.r-templates::before,.lo.r-sound::before{content:"";position:fixed;inset:0;z-index:-1;pointer-events:none;
  background:radial-gradient(38% 34% at 18% 30%,rgba(200,204,202,.55),transparent 70%),radial-gradient(34% 30% at 82% 68%,rgba(186,190,188,.5),transparent 70%),radial-gradient(30% 26% at 62% 18%,rgba(255,255,255,.9),transparent 70%)}
/* Equal buttons wherever actions sit together */
.eq{display:grid!important;grid-auto-flow:column;grid-auto-columns:minmax(0,1fr);gap:8px;align-items:stretch}
.eq>.gb,.file-a .gb{box-sizing:border-box;width:100%;min-width:0;padding:0 10px}
.eq>.gb span{overflow:hidden;text-overflow:ellipsis}.eq>.gb svg{display:none}
/* \u2500\u2500 Selector covers: number, name, gradient, texture (no spoiler) \u2500\u2500 */
.cv{display:block!important;padding:0!important}
.cv-grain{position:absolute;inset:0;opacity:.32;mix-blend-mode:overlay;pointer-events:none;
  background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 .5 0 0 0 0 .5 0 0 0 0 .5 0 0 0 1.2 0'/%3E%3C/filter%3E%3Crect width='180' height='180' filter='url(%23n)'/%3E%3C/svg%3E")}
.cv-n{position:absolute;left:22px;top:20px;font:300 14px/1 var(--font);letter-spacing:.04em;opacity:.7}
.cv-t{left:22px!important;top:auto!important;bottom:22px;font:200 34px/1 var(--font)!important;letter-spacing:-.02em}
.cv-products{background:radial-gradient(90% 70% at 30% 20%,#ffffff 0%,#e9eaea 40%,#b9bdbb 100%)!important}
.cv-templates{background:linear-gradient(160deg,#f6f5f2 0%,#d9d6d0 55%,#a9a6a0 100%)!important}
.cv-studio{background:radial-gradient(80% 60% at 70% 30%,#4a4e4c 0%,#1d201f 55%,#070808 100%)!important}
.cv-studio .cv-n,.cv-studio .cv-t{color:#ECEEEB}
.cv-sound{background:conic-gradient(from 210deg at 60% 70%,#dfe1e0,#ffffff,#c4c8c6,#eef0ef,#dfe1e0)!important}
.cv-templates .cv-grain{opacity:.42}.cv-studio .cv-grain{opacity:.5;mix-blend-mode:soft-light}
.cv::after{content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;box-shadow:inset 0 1px 0 rgba(255,255,255,.7),inset 0 0 0 1px rgba(255,255,255,.25)}
/* \u2500\u2500 Products: one shop of files \u2500\u2500 */
.file-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:26px}
.file{display:flex;flex-direction:column;padding:12px 12px 16px;border-radius:26px}
.file-v{position:relative;aspect-ratio:1;border-radius:18px;overflow:hidden;background:radial-gradient(80% 70% at 50% 40%,rgba(255,255,255,.85),rgba(226,228,227,.6))}
.file-v img{display:block;width:100%;height:100%;object-fit:cover;filter:grayscale(1) contrast(1.04)}
.file-ext,.file-v .file-ext{position:absolute;left:12px;top:10px;font:500 11px/1 var(--mono);color:var(--muted);letter-spacing:.02em;padding:5px 7px;border-radius:7px;background:rgba(255,255,255,.6)}
.si-t .file-ext{position:static;margin-left:8px;vertical-align:2px}
.file-m{padding:14px 6px 12px;flex:1}
.file-m h3{margin:0;font:400 17px/1.25 var(--font)}
.file-m p{margin:3px 0 0;font-size:13.5px;color:var(--muted);line-height:1.4}
.file-m .file-p{color:var(--ink);margin-top:8px}
.file-a{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
.file-a .gb{width:100%;min-width:0;padding:0 6px;font-size:12.5px}.file-a .gb svg{display:none}
.sph-c{position:absolute;inset:0;width:100%;height:100%;display:block}
.file-v[data-sphere]::after{content:"";position:absolute;left:22%;right:22%;bottom:7%;height:6%;border-radius:50%;background:radial-gradient(closest-side,rgba(38,40,39,.28),transparent);pointer-events:none;z-index:-0}
.pd-stage.glass{background:radial-gradient(80% 70% at 50% 42%,rgba(255,255,255,.7),rgba(226,228,227,.45))}
.pd-sph{position:absolute;inset:8% 10% 12%}
.acts.eq{max-width:420px}
/* \u2500\u2500 Templates: a clear glass folder (ref N1) \u2500\u2500 */
.folder{position:relative;max-width:1080px;margin:40px auto 0}
.folder-tab{display:inline-flex;gap:12px;align-items:baseline;padding:14px 26px 22px;margin-bottom:-14px;border-radius:20px 20px 0 0;font:400 16px/1 var(--font)}
.folder-tab small{color:var(--muted);font-size:13px}
.folder-body{border-radius:0 28px 28px 28px;padding:40px 24px 26px;min-height:560px;overflow:hidden}
.folder-track{position:relative;height:440px;perspective:1400px;touch-action:pan-y;user-select:none;-webkit-user-select:none;outline:none}
.tcard{border:0;margin:0;font:inherit;text-align:left;box-sizing:border-box;position:absolute;left:50%;top:0;width:min(430px,72%);padding:16px 16px 20px;border-radius:22px;cursor:pointer;display:flex;flex-direction:column;gap:6px;
  transition:transform .65s var(--ease),opacity .4s;color:var(--ink)}
.tcard.glass{position:absolute}
.tcard:focus-visible{outline:2px solid var(--ink);outline-offset:4px}
.tcard-n{font:300 13px/1 var(--font);color:var(--muted);letter-spacing:.04em}
.tcard-cv{display:block;aspect-ratio:16/10;border-radius:14px;overflow:hidden;margin:6px 0 10px;background:linear-gradient(160deg,rgba(255,255,255,.6),rgba(220,222,221,.4));box-shadow:inset 0 0 0 1px rgba(255,255,255,.8)}
.tcard-cv img{display:block;width:100%;height:100%;object-fit:cover;pointer-events:none}
.tcard-t{font:300 24px/1.1 var(--font);letter-spacing:-.01em}
.tcard-l{font-size:13.5px;color:var(--muted);line-height:1.4}
.tcard.soon{cursor:default;opacity:.6}.tcard.soon .tcard-cv{background:repeating-linear-gradient(135deg,rgba(255,255,255,.5) 0 10px,rgba(230,232,231,.4) 10px 20px)}
.folder-ctl{display:flex;justify-content:center;align-items:center;gap:16px;margin-top:14px}
.folder-open{animation:none}
.folder-open.in{animation:unfold .6s var(--ease)}
@keyframes unfold{from{opacity:0;transform:translateY(16px) scale(.97)}to{opacity:1;transform:none}}
.folder-back{margin:-14px 0 14px}
.fo-grid{display:grid;grid-template-columns:minmax(0,1.4fr) minmax(260px,.9fr);gap:34px;align-items:start}
.fo-cv{margin:0;padding:10px;border-radius:20px}.fo-cv img{display:block;width:100%;height:auto;border-radius:12px}
.fo-info h2{margin:0 0 8px;font:200 38px/1.05 var(--font);letter-spacing:-.02em}
.fo-info p{margin:0 0 12px;color:var(--muted)}
.fo-inc{margin:0 0 14px;padding-left:18px;font-size:14px;line-height:1.7}
.tcard-tag{display:block;margin:2px 0 4px;font:500 10.5px/1.3 var(--font);letter-spacing:.14em;text-transform:uppercase;color:var(--muted)}
.fo-label{margin:-2px 0 12px;font:500 11.5px/1.4 var(--font);letter-spacing:.12em;text-transform:uppercase;color:var(--muted)}
@media (max-width:820px){.fo-grid{grid-template-columns:1fr}.folder-body{padding:30px 12px 20px}.folder-track{height:400px}.tcard{width:84%}}
/* \u2500\u2500 Sound: files only \u2500\u2500 */
.sgrid{gap:18px!important;grid-template-columns:repeat(auto-fill,minmax(min(100%,380px),1fr))!important}
.si.glass{border-bottom:0;padding:18px 18px 16px;border-radius:22px;grid-template-rows:auto auto auto auto}
.si-x.eq{grid-column:1/-1;margin-top:6px}
/* \u2500\u2500 Studio: for members, the inside stays hidden \u2500\u2500 */
.lo.r-studio{background:#0b0c0c}
.st-lock{position:relative;min-height:100vh;min-height:100svh;display:grid;place-items:center;overflow:hidden}
.lock-blur{position:absolute;inset:-40px;filter:blur(38px) saturate(.6);opacity:.85;pointer-events:none}
.lock-blur i{position:absolute;display:block}
.lb-bar{left:6%;top:16%;width:42%;height:7%;border-radius:20px;background:#2a2e2c}
.lb-sph{left:28%;top:28%;width:34vmin;height:34vmin;border-radius:50%;background:radial-gradient(circle at 40% 35%,#d9dcda,#5d6260 55%,#141615)}
.lb-ins{right:5%;top:14%;width:24%;height:72%;border-radius:22px;background:#202422}
.lock-card{position:relative;z-index:2;max-width:440px;margin:0 20px;padding:34px 32px 30px;border-radius:28px;text-align:left}
.lock-card .kicker{color:var(--dark-muted)}
.lock-card h1{margin:0 0 12px;font:200 44px/1.05 var(--font);letter-spacing:-.02em}
.lock-card p{margin:0 0 22px;color:#c4c8c6}
.lock-i{display:inline-grid;place-items:center;width:44px;height:44px;border-radius:50%;margin-bottom:16px;background:rgba(255,255,255,.08);box-shadow:inset 0 1px 0 rgba(255,255,255,.2)}
.lock-i svg{width:20px;height:20px;stroke:#ECEEEB;fill:none;stroke-width:1.6}
.studio-lock{margin-top:14px}

/* Reading (owner 2026-10-12): one clear order on every page \u2014 small label,
   large title, one lede of 45\u201370 characters per line, then the content.
   Body copy never under 14px; long text left-aligned; only short display
   lines are centred. */
.dh{max-width:760px}
.dh h1{margin-top:2px}
.dh-l{font:300 clamp(17px,1.35vw,19px)/1.55 var(--font);color:#4c504e;max-width:56ch}
.file-m p,.si-t p,.tcard-l{font-size:14px;line-height:1.5}
.arc-s{font-size:15px!important;margin-top:14px!important}
.sel-t{font-size:clamp(28px,3vw,42px)!important;font-weight:200!important;letter-spacing:-.02em!important;text-align:center;max-width:none;margin-left:auto;margin-right:auto;text-wrap:balance}
.wel-line{max-width:min(44em,100%);margin-left:auto;margin-right:auto;padding:0 clamp(16px,4vw,40px);box-sizing:border-box;text-wrap:balance}
.lede{max-width:46ch}
.fo-info p,.lock-card p{max-width:46ch;line-height:1.55}

/* \u2500\u2500 Header stays legible over scrolled titles \u2500\u2500 */
.hd{height:84px}
.hd::before{-webkit-backdrop-filter:blur(14px) saturate(1.2);backdrop-filter:blur(14px) saturate(1.2);
  -webkit-mask:linear-gradient(#000 78%,transparent);mask:linear-gradient(#000 78%,transparent)}
/* \u2500\u2500 Templates folder: depth, a big number, cards that fade at the edges \u2500\u2500 */
.folder-body{position:relative;min-height:0;padding-bottom:34px}
.folder-glow{position:absolute;left:50%;top:44%;width:620px;height:420px;margin:-210px 0 0 -310px;border-radius:50%;pointer-events:none;
  background:radial-gradient(closest-side,rgba(255,255,255,.95),rgba(226,236,255,.35) 55%,transparent);filter:blur(10px);animation:fglow 8s ease-in-out infinite}
@keyframes fglow{0%,100%{transform:scale(1);opacity:.9}50%{transform:scale(1.08);opacity:1}}
.folder-num{position:absolute;right:34px;top:6px;font:100 clamp(120px,14vw,200px)/1 var(--font);letter-spacing:-.04em;color:rgba(38,40,39,.05);pointer-events:none;transition:opacity .4s}
.folder-track{-webkit-mask:linear-gradient(90deg,transparent,#000 14%,#000 86%,transparent);mask:linear-gradient(90deg,transparent,#000 14%,#000 86%,transparent)}
.tcard{transition:transform .7s var(--ease),opacity .5s,box-shadow .4s}
.tcard.on{box-shadow:inset 0 1px 0 rgba(255,255,255,.9),0 40px 60px -36px rgba(38,40,39,.55)}
.tcard.on .tcard-cv img{animation:kb 14s ease-in-out infinite alternate}
@keyframes kb{from{transform:scale(1)}to{transform:scale(1.06) translateY(-1.5%)}}
/* Places for compositions to come: a forming orb instead of stripes */
.tcard.soon{opacity:1}
.tcard.soon .tcard-cv{position:relative;display:grid;place-items:center;background:radial-gradient(70% 80% at 50% 40%,#ffffff,#eceeed 60%,#dfe2e1)!important}
.soon-orb{width:26%;aspect-ratio:1;border-radius:50%;background:radial-gradient(circle at 36% 30%,#fff,rgba(255,255,255,.3) 40%,rgba(200,208,214,.35) 75%,rgba(255,255,255,.8));
  box-shadow:inset 0 0 0 1px rgba(255,255,255,.9),0 20px 24px -18px rgba(38,40,39,.4);animation:sorb 4.5s ease-in-out infinite}
@keyframes sorb{0%,100%{transform:translateY(0) scale(.96);opacity:.7}50%{transform:translateY(-6%) scale(1);opacity:1}}
.tcard.soon .tcard-cv::after{content:"";position:absolute;inset:0;background:linear-gradient(105deg,transparent 35%,rgba(255,255,255,.75) 50%,transparent 65%);background-size:250% 100%;animation:shim 3.2s linear infinite}
@keyframes shim{from{background-position:120% 0}to{background-position:-120% 0}}
.soon-lbl{position:absolute;bottom:12px;font-size:11.5px;letter-spacing:.14em;text-transform:uppercase;color:var(--muted)}
.tcard.soon .tcard-t,.tcard.soon .tcard-l{color:var(--muted)}
@media (prefers-reduced-motion:reduce){.folder-glow,.soon-orb,.tcard.soon .tcard-cv::after,.tcard.on .tcard-cv img{animation:none!important}}

/* \u2500\u2500 Text never fades to grey: it stays ink and is wiped in/out by a soft mask \u2500\u2500 */
[data-welcopy],.wel-ctl,[data-qt]{opacity:1!important;
  -webkit-mask:linear-gradient(0deg,#000 calc(var(--wipe,1) * 130% - 30%),transparent calc(var(--wipe,1) * 130%));
  mask:linear-gradient(0deg,#000 calc(var(--wipe,1) * 130% - 30%),transparent calc(var(--wipe,1) * 130%))}
/* The mask only paints inside the box: give it room below so the Let's go button's shadow is not cut flat (owner 2026-11-11) */
[data-welcopy]{padding-bottom:36px;margin-bottom:-36px}
.qt blockquote p,.wel-h{color:#111312}
/* \u2500\u2500 More light, transparency and volume in the glass \u2500\u2500 */
.glass{background:linear-gradient(155deg,rgba(255,255,255,.78) 0%,rgba(255,255,255,.16) 38%,rgba(255,255,255,.08) 62%,rgba(255,255,255,.42) 100%);
  -webkit-backdrop-filter:blur(26px) saturate(1.6) brightness(1.06);backdrop-filter:blur(26px) saturate(1.6) brightness(1.06);
  box-shadow:inset 0 2px 0 #fff,inset 0 0 0 1px rgba(255,255,255,.7),inset 2px 0 0 rgba(255,255,255,.6),
    inset 0 18px 30px -20px rgba(255,255,255,.95),inset 0 -22px 34px -20px rgba(110,118,114,.38),inset -10px 0 24px -18px rgba(110,118,114,.22),
    inset 0 -1.5px 0 rgba(255,255,255,.9),0 2px 3px rgba(38,40,39,.06),0 18px 28px -18px rgba(38,40,39,.28),0 50px 90px -40px rgba(38,40,39,.45)}
.glass:not(.dark)::after{content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;
  background:radial-gradient(120% 60% at 20% -10%,rgba(255,255,255,.7),transparent 55%),linear-gradient(115deg,transparent 40%,rgba(255,255,255,.26) 48%,transparent 56%)}
.lo.r-products::before,.lo.r-templates::before,.lo.r-sound::before{
  background:radial-gradient(40% 36% at 16% 28%,rgba(190,198,210,.7),transparent 70%),radial-gradient(36% 32% at 84% 70%,rgba(200,190,205,.55),transparent 70%),
    radial-gradient(34% 30% at 60% 16%,#fff,transparent 70%),radial-gradient(30% 28% at 40% 86%,rgba(205,215,212,.6),transparent 70%)}
/* Products, Templates, Sound (owner 2026-10-22): bright and clean \u2014 none of the tinted masses above, only the white light */
.lo.r-products::before,.lo.r-templates::before,.lo.r-sound::before{background:radial-gradient(34% 30% at 60% 16%,#fff,transparent 70%)}
:not(.dark)>.gb:not(.primary),.glass:not(.dark) .gb:not(.primary){background:linear-gradient(180deg,rgba(255,255,255,.95),rgba(255,255,255,.35) 55%,rgba(235,238,236,.6));
  box-shadow:inset 0 1.5px 0 #fff,inset 0 -8px 12px -8px rgba(110,118,114,.45),0 0 0 1px rgba(38,40,39,.07),0 10px 18px -10px rgba(38,40,39,.35)}


/* The selector is one whole screen: title, cards, Orb and controls fit together.
   The quotation hands over to it directly, with no blank screen between. */
.qt{height:100vh!important;height:100svh!important}
.sel{--cw:clamp(170px,calc((100svh - 440px) * .75),290px);box-sizing:border-box;min-height:100svh;padding:96px 0 22px!important;justify-content:center}
.sel .sel-t{margin-bottom:18px!important}
.sel .arc{height:calc(var(--cw) * 4.1 / 3 + 48px)!important}
.sel .arc-c{width:var(--cw)!important;margin-left:calc(var(--cw) / -2)!important}
.sel .arc-ctl{margin-top:84px!important}
/* Home scrolls freely and gradually (owner 2026-10-14): no snap, no automatic page turn. */
@media (prefers-reduced-motion:reduce){.lo.r-home{scroll-behavior:auto}}

/* Product cards open on a click anywhere; the title link carries the name for keyboards */
.file[data-href]{cursor:pointer;transition:transform .35s var(--ease),box-shadow .35s}
.file[data-href]:hover{transform:translateY(-3px)}
.file-link{color:inherit;text-decoration:none}.file-link:focus-visible{outline:2px solid var(--ink);outline-offset:3px;border-radius:4px}
.vars .segbar{flex-wrap:wrap;border-radius:22px;max-width:100%;row-gap:4px}.vars .pill{white-space:nowrap}
/* \u2500\u2500 Versions of the HTML products (stage and shop previews share them) \u2500\u2500 */
.v-dark{background:radial-gradient(80% 70% at 50% 40%,#2a2e2c,#111312)!important;color:var(--dark-ink)}
.v-dark .pd-hint,.v-dark .cap-l{color:var(--dark-muted)}
.v-dark .cap,.v-dark .mini-cap{background:linear-gradient(180deg,rgba(255,255,255,.12),rgba(255,255,255,.03))!important;box-shadow:inset 0 0 0 1px rgba(255,255,255,.14),inset 0 1px 1px rgba(255,255,255,.25),0 24px 40px -26px rgba(0,0,0,.8)!important}
.v-frost .cap,.v-frost .mini-cap{background:linear-gradient(180deg,rgba(255,255,255,.92),rgba(246,247,246,.75))!important;-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px)}
.v-frost .gb:not(.primary){background:linear-gradient(180deg,#fff,rgba(246,247,246,.9))!important;border-radius:14px}
.v-compact .cap{height:64px!important;width:min(320px,64%)!important}
.v-compact .kit{gap:10px;transform:scale(.82)}
.v-dark .gb:not(.primary){color:var(--dark-ink)!important;background:linear-gradient(180deg,rgba(255,255,255,.14),rgba(255,255,255,.04))!important;box-shadow:inset 0 0 0 1px rgba(255,255,255,.12),inset 0 1px 1px rgba(255,255,255,.2)!important}
.v-dark .gb.primary{color:#171A19!important;background:linear-gradient(180deg,#f6f7f5,#dfe2df)!important}
.v-dark .gi{color:var(--dark-ink);background:rgba(0,0,0,.28)!important;box-shadow:inset 0 0 0 1px rgba(255,255,255,.08)!important}
.mini-cap{position:absolute;left:50%;top:50%;width:76%;height:30%;transform:translate(-50%,-50%);border-radius:999px;
  background:linear-gradient(180deg,rgba(255,255,255,.6),rgba(255,255,255,.2));box-shadow:inset 0 0 0 1px rgba(255,255,255,.9),inset 0 2px 2px #fff,0 0 0 1px rgba(38,40,39,.06),0 18px 30px -20px rgba(38,40,39,.5)}
.v-compact .mini-cap{height:21%;width:64%}
.mini-cap .cap-l{right:18px;font-size:12px}
.mini-orb{position:absolute;left:5%;top:10%;height:80%;aspect-ratio:1;border-radius:50%;background:radial-gradient(circle at 36% 30%,#fff,rgba(255,255,255,.35) 40%,rgba(200,208,214,.4) 75%,rgba(255,255,255,.85));box-shadow:inset 0 0 0 1px rgba(255,255,255,.9),0 8px 14px -8px rgba(38,40,39,.45)}
.mini-kit{position:absolute;inset:0;display:flex;flex-wrap:wrap;gap:10px;align-content:center;justify-content:center;padding:20px;pointer-events:none}
.mini-kit .gb{pointer-events:none}.mini-kit .gi{display:flex;align-items:center;width:70%;height:34px;padding:0 12px;font-size:13px;color:var(--muted);box-sizing:border-box}
.v-compact .mini-kit{transform:scale(.8)}

/* \u2500\u2500 Selector variant (?sel=grid): four destinations side by side, each showing what is inside \u2500\u2500 */
.sel-grid{--cw:auto}
.dg{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:clamp(14px,1.6vw,24px);width:min(1080px,calc(100% - 64px));margin-bottom:96px}
.dg-c{display:flex;flex-direction:column;text-decoration:none;color:var(--ink);transition:transform .45s var(--ease)}
.dg-img{position:relative;display:flex;align-items:center;justify-content:center;aspect-ratio:3/4;max-height:calc(100svh - 400px);border-radius:18px;overflow:hidden;background:radial-gradient(80% 60% at 50% 55%,#fff,#e9eae8);
  box-shadow:0 0 0 1px rgba(38,40,39,.06),0 24px 40px -30px rgba(38,40,39,.5);transition:box-shadow .45s}
.dg-img>img{width:100%;height:100%;object-fit:cover}
.dg-products>img{mix-blend-mode:multiply}
.dg-studio{background:radial-gradient(70% 50% at 50% 50%,#121413,#000 70%)}
.dg-studio>img{width:82%;height:auto;aspect-ratio:1;object-fit:contain;filter:contrast(1.18) brightness(1.06);-webkit-mask:radial-gradient(closest-side,#000 88%,transparent);mask:radial-gradient(closest-side,#000 88%,transparent)}
.dg-studio::after{content:"";position:absolute;inset:0;pointer-events:none;background:radial-gradient(60% 45% at 50% 50%,transparent 55%,rgba(0,0,0,.55))}
.dg-win{width:84%;border-radius:8px;overflow:hidden;background:#fff;box-shadow:0 0 0 1px rgba(38,40,39,.08),0 18px 28px -18px rgba(38,40,39,.5)}
.dg-win i{display:block;height:12px;background:linear-gradient(90deg,#d8dad8 0 6px,transparent 6px 10px,#d8dad8 10px 16px,transparent 16px 20px,#d8dad8 20px 26px,transparent 26px) 8px 50%/40px 6px no-repeat,#f2f3f2}
.dg-win img{display:block;width:100%}
.dg-sound .cv-wave{margin:0;height:16%;width:52%;gap:3px}.dg-sound .cv-wave i{border-radius:3px}
.dg-t{margin-top:16px;font:300 22px/1.1 var(--font);letter-spacing:-.01em}
.dg-s{margin-top:6px;font-size:14px;line-height:1.4;color:var(--muted)}
.dg-c.on{transform:translateY(-6px)}
.dg-c.on .dg-img{box-shadow:0 0 0 1px rgba(38,40,39,.1),0 36px 54px -30px rgba(38,40,39,.6)}
.dg-c:focus-visible{outline:none}.dg-c:focus-visible .dg-img{outline:2px solid var(--ink);outline-offset:4px}
@media (max-width:760px){
  .dg{grid-template-columns:repeat(2,minmax(0,1fr));width:calc(100% - 32px);gap:14px 12px;margin-bottom:80px}
  .dg-img{max-height:none;aspect-ratio:4/5}.dg-t{font-size:18px;margin-top:10px}.dg-s{font-size:13px}
}
@media (prefers-reduced-motion:reduce){.dg-c{transition:none}}

/* \u2500\u2500 Arc selector with glimpse covers: same places and motion, new insides \u2500\u2500 */
.arc .dg-img{max-height:none;width:100%}
.arc-l{display:block;margin-top:14px;font:300 22px/1.1 var(--font);letter-spacing:-.01em}
.arc-l+.arc-s{margin-top:6px!important}
/* Templates glimpse: the page alone, a floating sheet of glass on a soft light */
.dg-templates{background:radial-gradient(70% 55% at 50% 42%,#ffffff 0%,#eef0ee 55%,#dcdfdd 100%)}
.dg-templates::after{content:"";position:absolute;left:18%;right:18%;bottom:20%;height:10%;border-radius:50%;background:radial-gradient(closest-side,rgba(38,40,39,.22),transparent);filter:blur(6px);z-index:0}
.dg-win{position:relative;z-index:1;width:80%;border-radius:12px;overflow:hidden;background:#fff;transform:perspective(900px) rotateX(8deg) translateY(-4%);
  box-shadow:0 0 0 1px rgba(255,255,255,.9),0 0 0 2px rgba(38,40,39,.05),0 30px 40px -24px rgba(38,40,39,.45),0 8px 14px -10px rgba(38,40,39,.25);transition:transform .6s var(--ease)}
.dg-win::after{content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;background:linear-gradient(155deg,rgba(255,255,255,.55) 0%,rgba(255,255,255,0) 38%);mix-blend-mode:screen}
.dg-win i{display:none}
.on .dg-win,.dg-c:hover .dg-win{transform:perspective(900px) rotateX(3deg) translateY(-6%)}
@media (prefers-reduced-motion:reduce){.dg-win{transition:none}}

/* \u2500\u2500 Every device \u2500\u2500 */
.sel{overflow-x:clip}                                   /* the arc's side panels never widen the page */
.caption{width:max-content;max-width:min(560px,calc(100vw - 48px));box-sizing:border-box}
@media (max-width:640px){
  .caption{bottom:calc(env(safe-area-inset-bottom) + 86px);font-size:13px;line-height:1.4;padding:9px 14px}
  .sel{--cw:clamp(170px,58vw,250px)}
  .arc-l{font-size:19px;margin-top:10px}
}
@media (max-height:560px) and (orientation:landscape){
  .sel{--cw:clamp(130px,calc((100svh - 230px) * .75),220px);padding-top:72px!important}
  .sel .arc-ctl{margin-top:56px!important}
}
/* \u2500\u2500 Products team 2026-10-14: glass kits (live iframe of the copyable file) \u2500\u2500 */
.kit-frame{display:block;width:100%;height:100%;border:0;background:transparent;color-scheme:normal}
.file-v.has-kit{background:none}
.file-v.has-kit .kit-frame{position:absolute;inset:0;pointer-events:none}
.file-v.is-dark .file-ext{background:rgba(255,255,255,.12);color:#cfd3d0}
.pd-stage.has-kit{padding:0;background:none}
.kit-code{max-height:320px;overflow:auto;font-size:11.5px}
.pd-grid>*{min-width:0}
.pd-stage.has-kit{aspect-ratio:auto;height:clamp(460px,64vh,620px)}
@media (max-width:600px){.pd-stage.has-kit{height:540px}}
.pd-stage.has-kit:has([data-kit^="orb-slider"]){height:clamp(320px,44vh,440px)}
/* \u2500\u2500 Template presentation: a floating glass display with a moving glare \u2500\u2500 */
.dev{position:relative;display:block;width:100%;height:100%;perspective:1100px;--rx:4deg;--ry:-6deg}
.dev-body{position:absolute;inset:9% 8% 15%;border-radius:16px;padding:7px;transform-style:preserve-3d;
  background:linear-gradient(160deg,rgba(255,255,255,.95),rgba(232,234,233,.7) 45%,rgba(206,210,208,.85));
  box-shadow:inset 0 1px 0 #fff,inset 0 -2px 4px rgba(120,126,123,.35),0 0 0 1px rgba(38,40,39,.08),0 30px 50px -26px rgba(38,40,39,.55),0 8px 16px -10px rgba(38,40,39,.3);
  transform:rotateX(var(--rx)) rotateY(var(--ry));transition:transform .9s cubic-bezier(.22,1.2,.36,1);animation:dev-float 7s ease-in-out infinite alternate}
.dev-screen{position:relative;display:block;width:100%;height:100%;border-radius:10px;overflow:hidden;background:#e9eae8;box-shadow:inset 0 0 0 1px rgba(38,40,39,.12)}
.dev-screen img{display:block;width:100%;height:100%;object-fit:cover;pointer-events:none;animation:kb 16s ease-in-out infinite alternate}
.dev-glare{position:absolute;inset:7px;border-radius:10px;pointer-events:none;mix-blend-mode:screen;
  background:linear-gradient(115deg,transparent 30%,rgba(255,255,255,.55) 44%,rgba(255,255,255,.12) 50%,transparent 62%);background-size:300% 100%;animation:dev-glare 6.5s ease-in-out infinite}
.dev-floor{position:absolute;left:16%;right:16%;bottom:6%;height:7%;border-radius:50%;background:radial-gradient(closest-side,rgba(38,40,39,.3),transparent);filter:blur(2px);animation:dev-shadow 7s ease-in-out infinite alternate}
@keyframes dev-float{from{translate:0 0}to{translate:0 -6px}}
@keyframes dev-shadow{from{transform:scaleX(1);opacity:1}to{transform:scaleX(.9);opacity:.7}}
@keyframes dev-glare{0%{background-position:120% 0}55%,100%{background-position:-60% 0}}
.tcard-cv:has(.dev){background:radial-gradient(80% 70% at 50% 40%,#ffffff,#eceeed 70%,#e1e4e3);box-shadow:inset 0 0 0 1px rgba(255,255,255,.8)}
.tcard.on .tcard-cv img{animation:kb 16s ease-in-out infinite alternate}
.fo-cv{aspect-ratio:16/11;padding:0;border-radius:20px;background:radial-gradient(80% 70% at 50% 40%,#ffffff,#eceeed 70%,#dfe2e1)}
.fo-cv .dev-body{inset:4% 4% 9%}
/* gallery cards (owner 2026-10-28): the preview fills its frame; same 16:10 screen, less empty margin */
.tcard-cv .dev-body{inset:3.5% 3.5% 8%;padding:5px;border-radius:12px}.tcard-cv .dev-screen{border-radius:8px}.tcard-cv .dev-floor{bottom:1.5%;height:5%}
.pd-stage.cover-big{background:radial-gradient(80% 70% at 50% 38%,#ffffff,#eceeed 65%,#dcdfde)}
.pd-stage.cover-big .dev-screen img{height:100%}
@media (prefers-reduced-motion:reduce){.dev-body,.dev-glare,.dev-floor,.dev-screen img{animation:none!important}}
/* Early access: join success, account CTA, membership (account.js, waitlist.js) */
.joined,.joincta{padding:24px;border-radius:20px;max-width:560px;margin:10px 0 24px;display:flex;flex-direction:column;gap:8px}
.joined h2,.joincta h2{margin:0;font:300 24px/1.2 var(--font)}.joined p,.joincta p{margin:0;color:var(--muted)}.joined .kicker{color:var(--ink)}
.joined .acts,.joincta .acts{margin-top:8px}.joined:focus{outline:none}
.ft .joined{flex-basis:100%}
.plan.now{max-width:620px;margin:10px 0 44px}.plan.now .acts{align-items:center}
.plan.soon{opacity:.86}.plans-h{font:300 26px/1.2 var(--font);margin:0}.plans-n{margin:6px 0 20px}
/* Membership with real accounts (account-live.js, Accounts v2.2): the price line, the plan actions, the account forms */
.plan .plan-price{color:var(--ink);font:300 20px/1.3 var(--font)}
.plan-badge{margin:0!important;align-self:flex-start;font:500 10.5px/1 var(--font);letter-spacing:.14em;text-transform:uppercase;padding:6px 10px;border-radius:999px;background:var(--ink);color:var(--bg)!important}
.memb-foot{margin-top:6px}.memb-foot a,.acct-who a{color:var(--ink)}
/* Owner 2026-11-11: no dark focus box while typing, no autofill tint (account forms and the Studio list) */
.sign .gi:focus-visible,.acct .gi:focus-visible,.sl .gi:focus-visible{outline:none;box-shadow:inset 0 0 0 1px rgba(38,40,39,.3)}
html[data-theme=dark] .sign .gi:focus-visible,html[data-theme=dark] .acct .gi:focus-visible,html[data-theme=dark] .sl .gi:focus-visible,.sl-dark .gi:focus-visible{outline:none;box-shadow:inset 0 0 0 1px rgba(255,255,255,.3)}
.gi:-webkit-autofill,.gi:-webkit-autofill:hover,.gi:-webkit-autofill:focus{-webkit-text-fill-color:var(--ink);caret-color:var(--ink);-webkit-box-shadow:0 0 0 1000px #fff inset;transition:background-color 600000s 0s}
html[data-theme=dark] .gi:-webkit-autofill,html[data-theme=dark] .gi:-webkit-autofill:hover,html[data-theme=dark] .gi:-webkit-autofill:focus{-webkit-box-shadow:0 0 0 1000px #151617 inset}
.sl-dark .gi:-webkit-autofill,.sl-dark .gi:-webkit-autofill:hover,.sl-dark .gi:-webkit-autofill:focus{-webkit-text-fill-color:#eceeeb;-webkit-box-shadow:0 0 0 1000px #2a2d2b inset}
/* Password with Show / Hide */
.pw{position:relative;display:block}.pw .gi{width:100%;padding-right:66px;box-sizing:border-box}
.pw-t{position:absolute;right:8px;top:50%;transform:translateY(-50%);border:0;background:none;font:500 12.5px/1 var(--font);color:var(--muted);cursor:pointer;padding:8px;border-radius:8px}.pw-t:hover{color:var(--ink)}
.pw-t:focus-visible{outline:1.5px solid var(--ink);outline-offset:0}
/* The person icon's menu (account-menu.js) */
.acctw{position:relative}.acct-p{width:260px}
.am-t{margin:0;font:500 10.5px/1 var(--font);letter-spacing:.16em;text-transform:uppercase;color:var(--faint)}
.acct-p .gb{width:100%;justify-content:center;text-decoration:none}
.am-who{display:grid;gap:3px;padding-bottom:12px;border-bottom:1px solid var(--line)}.am-who b{font-weight:500;font-size:14.5px;overflow-wrap:anywhere}.am-who small{color:var(--muted);font-size:12.5px;overflow-wrap:anywhere}
.am-plan{display:inline-block;justify-self:start;margin-top:6px;font-size:11.5px;line-height:1;padding:5px 9px;border-radius:999px;box-shadow:inset 0 0 0 1px var(--line);color:var(--ink)}
.am-l{display:block;width:100%;text-align:left;background:none;border:0;padding:8px 8px;margin:0 -8px;font:400 14px/1.2 var(--font);color:var(--ink);text-decoration:none;cursor:pointer;border-radius:10px;box-sizing:content-box}
.am-l:hover,.am-l:focus-visible{background:rgba(38,40,39,.06);outline:none}html[data-theme=dark] .am-l:hover,html[data-theme=dark] .am-l:focus-visible{background:rgba(255,255,255,.07)}
/* Account: folding sections (account-live.js) */
.acct-who{margin:8px 0 0;color:var(--muted);display:flex;gap:10px;align-items:center;flex-wrap:wrap;font-size:14.5px}
.acxs{display:grid;gap:12px;max-width:640px}
.acx{border-radius:18px;background:rgba(255,255,255,.6);box-shadow:0 0 0 1px rgba(38,40,39,.07),0 18px 36px -30px rgba(38,40,39,.35)}
html[data-theme=dark] .acx{background:rgba(255,255,255,.04);box-shadow:0 0 0 1px var(--line)}
.acx summary{list-style:none;cursor:pointer;display:grid;grid-template-columns:1fr auto auto;align-items:center;gap:14px;padding:18px 22px;border-radius:18px}
.acx summary::-webkit-details-marker{display:none}.acx summary:focus-visible{outline:2px solid var(--ink);outline-offset:2px}
.acx-t{font:400 17px/1.2 var(--font);color:var(--ink)}.acx-s{color:var(--muted);font-size:13.5px;text-align:right;overflow-wrap:anywhere}
.acx-i{width:8px;height:8px;border-right:1.5px solid var(--muted);border-bottom:1.5px solid var(--muted);transform:translateY(-3px) rotate(45deg);transition:transform .3s var(--ease)}
.acx[open] .acx-i{transform:translateY(2px) rotate(225deg)}
.acx-b{padding:2px 22px 22px;display:grid;gap:12px}.acx-b p{margin:0}.acx-b>p:not(.note){color:var(--muted)}
.acx-b ul{margin:0;padding-left:18px;line-height:1.7;font-size:14.5px}.acx-b .form{max-width:420px}
.acx-big{font:300 24px/1.2 var(--font);color:var(--ink)!important}.acx-h{font-weight:500;font-size:13.5px;color:var(--ink);margin:10px 0 0!important}
.acx-kv{margin:0;padding-top:0;border-top:0}
/* Waiting ("thinking", owner 2026-11-11): the words shimmer softly, three dots breathe in turn */
.think{display:inline-flex;align-items:baseline;background:linear-gradient(100deg,var(--ink) 0%,var(--ink) 38%,var(--faint) 50%,var(--ink) 62%,var(--ink) 100%);background-size:260% 100%;-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;animation:think-sh 2.6s linear infinite}
.think-d{display:inline-flex;gap:.14em;margin-left:.12em;-webkit-text-fill-color:initial}
.think-d i{display:block;width:.13em;height:.13em;border-radius:50%;background:var(--ink);opacity:.2;animation:think-b 1.3s ease-in-out infinite}
.think-d i:nth-child(2){animation-delay:.18s}.think-d i:nth-child(3){animation-delay:.36s}
@keyframes think-sh{from{background-position:100% 0}to{background-position:-160% 0}}
@keyframes think-b{0%,80%,100%{opacity:.2;transform:translateY(0)}40%{opacity:1;transform:translateY(-.18em)}}
@media (prefers-reduced-motion:reduce){.think{animation:none;-webkit-text-fill-color:currentColor}.think-d i{animation:none;opacity:.6}}
@media (max-width:560px){.acx summary{grid-template-columns:1fr auto;padding:16px 18px}.acx-s{display:none}.acx-b{padding:2px 18px 18px}}
@media (prefers-reduced-motion:reduce){.acx-i{transition:none}}
.acct-more{margin-top:34px}
.note.contact{margin-top:28px}.note.contact a{color:var(--ink)}
.fl .opt{font-style:normal;color:var(--muted)}
.si-t .note{margin:4px 0 0;font-size:12px}
/* Templates open fast on phones (owner 2026-10-14): the cards sit inside the folder's
   glass, so they need no blur of their own (nested 26px backdrop blurs are what made the
   page slow to appear on iPhone); only the card in front animates. */
.folder-track .tcard.glass{-webkit-backdrop-filter:none;backdrop-filter:none;background:linear-gradient(155deg,rgba(255,255,255,.86),rgba(255,255,255,.5) 45%,rgba(255,255,255,.62))}
.tcard:not(.on) *,.tcard:not(.on)::after,.tcard:not(.on) *::after{animation:none!important}
.arc-c:not(.on) .dg-img *{animation-play-state:paused}
/* Sound, compact (owner 2026-10-14): collapsible groups of dense rows */
.snd-dest .dh{margin-bottom:18px}
.sg{margin:0 0 12px;border-radius:20px}
.sg>summary{list-style:none;display:flex;align-items:baseline;gap:10px;flex-wrap:wrap;cursor:pointer;padding:12px 4px 10px;border-bottom:1px solid var(--line)}
.sg>summary::-webkit-details-marker{display:none}
.sg>summary::before{content:"";align-self:center;width:7px;height:7px;border-right:1.5px solid currentColor;border-bottom:1.5px solid currentColor;transform:rotate(-45deg);transition:transform .2s;margin:0 4px 0 2px;opacity:.6}
.sg[open]>summary::before{transform:rotate(45deg)}
.sg>summary h2{margin:0;font:400 18px/1.2 var(--font)}
.sg-n{font:500 11px/1 var(--mono);color:var(--muted);padding:4px 7px;border-radius:7px;background:rgba(38,40,39,.06)}
.sg>summary p{margin:0;color:var(--muted);font-size:13px;flex-basis:100%;padding-left:17px}
.sgrid{display:grid!important;grid-template-columns:1fr!important;gap:0!important}
.sgrid .si.si-row{display:grid;grid-template-columns:36px minmax(0,1fr) minmax(90px,180px) 44px auto;grid-template-rows:auto;grid-template-areas:'p t w d x';align-items:center;gap:0 14px;padding:8px 4px;border-bottom:1px solid var(--line);border-radius:0}
.si-row .si-play{grid-area:p}.si-row .si-t{grid-area:t;min-width:0}.sgrid .si-row .si-w{grid-area:w}.sgrid .si-row .si-m{grid-area:d}.sgrid .si-row .si-x{grid-area:x}
.si-row .si-t h3{font-size:14.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.si-row .si-t p{font-size:12.5px;line-height:1.35;margin:1px 0 0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.si-row .si-t .note{display:none}
.si-row .si-w{grid-column:auto;height:26px}
.si-row .si-m{grid-column:auto}
.si-row .si-x,.si-row .si-x.eq{grid-column:auto;margin:0;flex-wrap:nowrap;display:flex;gap:6px;justify-content:flex-end}
.si-row .si-x .gb{width:auto}
.si-row:hover{background:rgba(255,255,255,.35)}
@media (max-width:700px){
  .sgrid .si.si-row{grid-template-columns:34px minmax(0,1fr) auto;grid-template-areas:'p t x' 'p w d';gap:4px 10px;padding:8px 0}
  .si-row .si-t p{display:none}
  .sgrid .si-row .si-w{height:20px}
  .sgrid .si-row .si-m{justify-content:flex-end}
  .si-row .si-x [data-save],.si-row .si-x .gb:not([data-use]){display:none}
  .si-row .si-t .file-ext{margin-left:6px;font-size:10px}
}
/* Products view toggle: Large cards or a compact grid */
.dh.dh-row{display:flex;align-items:center;justify-content:space-between;gap:16px;max-width:none;flex-wrap:wrap}
.view-tg .pill{height:32px;padding:0 14px;font-size:13px}
.file-grid.is-compact{grid-template-columns:repeat(auto-fill,minmax(170px,1fr));gap:14px}
.file-grid.is-compact .file{padding:8px 8px 10px;border-radius:20px;cursor:pointer}
.file-grid.is-compact .file-v{border-radius:14px}
.file-grid.is-compact .file-ext{display:none}
.file-grid.is-compact .file-m{padding:8px 4px 0}
.file-grid.is-compact .file-m h3{font-size:14.5px;text-wrap:balance;overflow-wrap:anywhere}
.file-grid.is-compact .file-m p,.file-grid.is-compact .file-a{display:none}
@media (max-width:700px){.file-grid.is-compact{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}}
/* Proposal 2026-10-23: category filter, category line, Objects cards */
.shop-cats{margin:-4px 0 22px}
.shop-cats .segbar{max-width:100%;overflow-x:auto;scrollbar-width:none;flex-wrap:nowrap}
.shop-cats .segbar::-webkit-scrollbar{display:none}
.shop-cats .pill{white-space:nowrap;height:32px;padding:0 14px;font-size:13px}
.shop-cats .pill .n{margin-left:6px;font-size:11px;color:var(--muted)}
.file-grid .file[hidden]{display:none}
.file-m .file-c{margin:2px 0 0;font-size:12px;color:var(--muted)}
button.file-link{font:inherit;color:inherit;background:none;border:0;padding:0;cursor:pointer;text-align:left}
.file-a.obj-a{grid-template-columns:repeat(2,minmax(0,1fr))}
.file-grid.is-compact .file-m .file-c{display:block;margin-top:1px;font-size:11.5px}
.file-grid.is-compact .file-tag{display:none}
@media (max-width:700px){.shop-cats{margin:0 -16px 16px;padding:0 16px}.shop-cats .segbar{display:flex}.shop-cats .pill{height:36px}}
/* Gallery cards: the frosted look is baked in instead of blurring the animated surface behind 36 cards
   every frame (measured: 11 \u2192 27 fps on desktop). Same glass gradient over a pre-frosted base. */
.file-grid .file.glass{-webkit-backdrop-filter:none;backdrop-filter:none;background:linear-gradient(155deg,rgba(255,255,255,.78) 0%,rgba(255,255,255,.16) 38%,rgba(255,255,255,.08) 62%,rgba(255,255,255,.42) 100%),rgba(246,246,245,.74)}
@media (max-width:359px){.file-grid.is-compact{grid-template-columns:1fr;gap:8px}.file-grid.is-compact .file{flex-direction:row;align-items:center;gap:12px;padding:8px}.file-grid.is-compact .file-v{width:112px;flex:none;aspect-ratio:1}.file-grid.is-compact .file-m{padding:0;min-width:0}.file-grid.is-compact .file{min-width:0;max-width:100%}}
/* Review fixes 2026-10-19: templates show only the front card's words (side cards
   peeked out as cut fragments); phones keep the welcome controls on one line, the tabs
   off the edge, and footer links big enough to tap. */
.tcard .tcard-t,.tcard .tcard-l,.tcard .tcard-n{transition:opacity .4s}
.tcard:not(.on) .tcard-t,.tcard:not(.on) .tcard-l,.tcard:not(.on) .tcard-n{opacity:0}
@media (max-width:640px){
  .wel-ctl{width:max-content}
  .nav{padding:0 2px}
  .ft nav a{display:inline-block;padding:10px 2px}
}

/* Sector collections (2026-11-09): the Products grid for complete websites, titled in relief. */
.sector-h{align-items:flex-end;margin-bottom:34px}
.sector-h .kicker{margin:0 0 6px}.sector-line{margin:0;max-width:30em;color:var(--muted)}
.dh h1.relief{text-decoration:none;margin:0 -.04em 0 auto;font:200 clamp(52px,8vw,128px)/.86 var(--font);letter-spacing:.16em;user-select:none;
  color:color-mix(in srgb,var(--bg) 95%,#000);
  text-shadow:-1px -1px 0 rgba(255,255,255,.9),1px 1px 0 rgba(40,42,41,.1),0 12px 28px rgba(40,42,41,.05)}
html[data-theme=dark] .dh h1.relief{color:color-mix(in srgb,var(--bg) 90%,#fff);text-shadow:-1px -1px 0 rgba(255,255,255,.08),1px 1px 0 rgba(0,0,0,.75),0 12px 28px rgba(0,0,0,.4)}
.sector-grid{grid-template-columns:repeat(auto-fill,minmax(min(100%,340px),1fr))}
.sector-grid .file-v{aspect-ratio:16/10}.site-v img{width:100%;height:100%;object-fit:cover;object-position:50% 40%;display:block;filter:none;transition:transform .8s cubic-bezier(.2,.7,.2,1)}
.sector-grid .file:hover .site-v img{transform:scale(1.03)}
.sector-more{margin-top:28px}
@media (max-width:700px){.sector-h{flex-direction:column-reverse;align-items:stretch}.dh h1.relief{font-size:clamp(56px,20vw,96px);text-align:right;margin-left:0}}
@media (prefers-reduced-motion:reduce){.site-v img{transition:none}}
/* Text fields (owner 2026-11-10): on focus no square outline \u2014 the capsule's own thin border turns dark. */
.gi:focus,.gi:focus-visible{outline:none!important;box-shadow:inset 0 0 0 1.5px var(--ink)!important}
html[data-theme=dark] .gi:focus,html[data-theme=dark] .gi:focus-visible,.dark .gi:focus,.dark .gi:focus-visible,.v-dark .gi:focus{box-shadow:inset 0 0 0 1.5px #ecebe8!important}
.gi[aria-invalid]:focus,.gi[aria-invalid]:focus-visible{box-shadow:inset 0 0 0 1.5px #9b4a3f!important}
/* Touch screens wider than phones (tablets, phones in landscape): comfortable targets for the wordmark and back links. */
@media (pointer:coarse){.hd .wm{min-height:44px}.tl,.back.tl{min-height:44px;display:inline-flex;align-items:center}.wel-offer a{min-height:44px;display:inline-flex;align-items:center}}
/* Very narrow phones (folded screens, 280 px): footer form, facts and account tabs stay inside the screen. */
@media (max-width:320px){.ft .wl-c,.ft .wl-c .fl,.ft .wl-c .wl-row,.ft .wl-c .gi{min-width:0;max-width:100%;box-sizing:border-box}
  .facts,.facts.ds-facts{grid-template-columns:minmax(0,1fr)!important}.facts dd{margin:0 0 6px;min-width:0;overflow-wrap:anywhere}
  .acct-tabs{flex-wrap:wrap;row-gap:6px}}
/* Product page (owner 2026-11-10): on wide screens the viewer stays in view beside the details while they are read. */
@media (min-width:901px){.pd-grid>.pd-stage{position:sticky;top:104px;max-height:calc(100vh - 128px)}.pd-grid>.tpd-stage{position:sticky;top:104px}}
.tcard .tcard-tag-under{margin:6px 0 2px}
/* No zoom on touch screens (owner 2026-11-10): fields at 16 px so Safari never zooms in on focus; no double-tap zoom. */
html{touch-action:manipulation;-webkit-text-size-adjust:100%;text-size-adjust:100%}
@media (pointer:coarse){input,select,textarea,.gi{font-size:16px!important}}
/* While a cover is still arriving: a soft moving sheen instead of a flat grey box (the image paints over it). */
.dev-screen,.site-v{background:linear-gradient(110deg,#e6e7e5 30%,#f3f4f2 50%,#e6e7e5 70%) 0 0/250% 100%}
@media (prefers-reduced-motion:no-preference){.dev-screen,.site-v{animation:lo-sheen 1.6s linear 6}@keyframes lo-sheen{to{background-position:-150% 0}}}
html[data-theme=dark] .dev-screen,html[data-theme=dark] .site-v{background-image:linear-gradient(110deg,#1b1c1b 30%,#262726 50%,#1b1c1b 70%)}
[data-tcover].is-loading{position:relative}
[data-tcover].is-loading::after{content:"Loading live preview\u2026";position:absolute;left:50%;bottom:18px;transform:translateX(-50%);z-index:5;padding:9px 16px;border-radius:999px;font:400 13px/1 var(--font);color:var(--ink);white-space:nowrap;
  background:color-mix(in srgb,var(--bg,#f3f3f1) 82%,transparent);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);box-shadow:0 0 0 1px var(--line),0 10px 24px -14px rgba(0,0,0,.4)}
@media (prefers-reduced-motion:no-preference){[data-tcover].is-loading::after{animation:lo-pulse 1.4s ease-in-out infinite}@keyframes lo-pulse{50%{opacity:.55}}}
/* Solid fixed header everywhere (owner 2026-11-10): the whole bar \u2014 wordmark, controls and menu row \u2014 has one
   background in each theme, so the page never shows through or overlaps it while scrolling. */
.hd::before{background:rgba(243,243,241,.98)!important;-webkit-mask:none!important;mask:none!important;box-shadow:0 1px 0 rgba(38,40,39,.08)}
html[data-theme=dark] .hd::before{background:rgba(7,7,8,.98)!important;box-shadow:0 1px 0 rgba(255,255,255,.07)}
body[data-route=studio] .hd::before{background:rgba(23,26,25,.98)!important}
@media (max-width:900px){.hd{height:auto!important}}
.dest,.pd{padding-top:calc(var(--hd-h,84px) + clamp(36px,4vw,48px))!important}
/* Template details: a compact return link beneath the measured mobile header. */
@media (max-width:900px){.pd.tpd{padding-top:calc(var(--hd-h,84px) + 12px)!important}.tpd>.back{margin-bottom:12px;min-height:44px;box-sizing:border-box}}
/* Template titles and category labels follow the lowercase house style. */
.tpl .tcard-tag,.tpl .tcard-t,.tpd .pd-info h1{text-transform:lowercase}
.tpd .fo-label{text-transform:none;letter-spacing:.04em}
@media (max-width:900px){.ab.nt,.ss{padding-top:calc(var(--hd-h,84px) + 36px)!important}}
/* "Soon" (owner 2026-11-10): just the word, no capsule; it drops in from above, rests, and leaves downward, on a loop. */
.hd .nav .nav-soon{position:relative;display:inline-block;overflow:hidden;vertical-align:4px;margin-left:6px;padding:0;height:1.25em;border-radius:0;box-shadow:none!important;background:none!important;opacity:1!important;
  font:600 9px/1.25 var(--font);letter-spacing:.14em;text-transform:uppercase;color:currentColor}
.hd .nav .nav-soon i{display:block;font-style:normal;opacity:.85}
@media (prefers-reduced-motion:no-preference){.hd .nav .nav-soon i{animation:soon-drop 3.6s cubic-bezier(.65,0,.35,1) infinite}
  @keyframes soon-drop{0%{transform:translateY(-110%);opacity:0}14%,70%{transform:none;opacity:.85}86%,100%{transform:translateY(110%);opacity:0}}}
@media (max-width:520px){.hd .nav a[data-nav=studio]{position:relative}
  .hd .nav a[data-nav=studio] .nav-soon{position:absolute;top:0;left:50%;right:auto;margin:0;padding:0;transform:translateX(-50%);font-size:8px}}
/* Header on every width (2026-11-10): menu labels never break inside; from 641 to 900 px the menu takes its own
   row under the wordmark and controls, as it already does on phones. */
.nav a{white-space:nowrap}
/* Very narrow windows (side panes, small phones): smaller controls, the menu scrolls sideways instead of overflowing. */
@media (max-width:360px){
  .hd .wm{font-size:17px}
  .hd-r{gap:6px}.hd-r .gb{width:38px;height:38px;min-width:38px;min-height:38px}
  .hd .nav{overflow-x:auto;scrollbar-width:none;justify-content:flex-start;-webkit-mask:linear-gradient(90deg,#000 88%,transparent);mask:linear-gradient(90deg,#000 88%,transparent)}
  .hd .nav::-webkit-scrollbar{display:none}
}
@media (max-width:420px){.tcard-t{font-size:20px;overflow-wrap:anywhere}}
@media (max-width:300px){.hd{gap:4px 8px}.hd .wm{font-size:15px}.hd-r{gap:4px}.hd-r .gb{width:32px;height:32px;min-width:32px;min-height:32px}}
@media (min-width:641px) and (max-width:900px){
  .hd{height:auto;flex-wrap:wrap;gap:2px 16px;padding:12px clamp(16px,3.2vw,44px) 6px}
  .nav{order:3;width:100%;justify-content:space-between;margin:0 -12px}
  .dest,.pd{padding-top:132px}
}

/* 2026-11-12 owner: template stage in our glass frame (not a white slab); play to scroll the real site in place */
.tpd-glass{padding:clamp(12px,1.6vw,22px);border-radius:30px}
.tpd-glass .pd-stage.cover-big,html[data-theme=dark] .tpd-glass .pd-stage.cover-big{background:#fff!important;box-shadow:none!important;border-radius:18px}
.tpd-glass .tpd-live{position:relative;z-index:1}
.tpd-glass .tpd-frame{border-radius:18px}
.tpd-play{position:absolute;left:50%;bottom:clamp(14px,4%,28px);transform:translateX(-50%);z-index:3;display:inline-flex;align-items:center;gap:8px}
.tpd-play svg{width:14px;height:14px}
.pd-stage.is-loading .tpd-play{opacity:.5;pointer-events:none}
/* Price: large and next to the actions \u2014 figure on one side, buttons on the other */
.buy{display:flex;align-items:center;justify-content:space-between;gap:14px 20px;flex-wrap:wrap;margin:22px 0 6px;padding:16px 0;border-top:1px solid var(--line);border-bottom:1px solid var(--line)}
.buy .acts{margin:0}
.price-big{margin:0;display:flex;align-items:baseline;flex-wrap:wrap;gap:4px 12px;color:var(--ink)}
.price-big b{font:300 clamp(34px,3.2vw,46px)/1 var(--font);letter-spacing:-.02em}
.price-big s{font:400 17px/1 var(--font);color:var(--muted)}
.price-tag{font:500 11px/1 var(--font);letter-spacing:.14em;text-transform:uppercase;color:#a50d2f}
html[data-theme=dark] .price-tag{color:#a50d2f}
.buy-note{margin:4px 0 0}
@media (max-width:520px){.buy{flex-direction:column;align-items:stretch}.buy .acts{width:100%}}

/* 2026-11-12 owner: every product is an individual piece, so every product tile shares one background, in light and dark */
:root{--prod-bg:radial-gradient(80% 70% at 50% 40%,#fbfbfa,#e3e5e4 70%,#d6d8d7)}
.file-v,.file-v.has-obj,.file-v.has-kit,html[data-theme=dark] .file-v,:root[data-theme=dark] .file-v.has-obj,html[data-theme=dark] .file-v.has-kit{background:var(--prod-bg)!important}
/* 2026-11-12 owner: product stages on the same light background as the tiles, for contrast with the glass (trial) */
html[data-theme=dark] .pd-stage:not(.cover-big):not(.has-kit),html[data-theme=dark] .pd-stage.glass:not(.cover-big):not(.has-kit){background:var(--prod-bg)!important}

/* 2026-11-12 owner: the microphone on product stages in the house red */
html .gb.gc.bloom-mic,html[data-theme] .gb.gc.bloom-mic,html .gb.lv-mic-b,html[data-theme] .gb.lv-mic-b{background-image:none!important;background-color:#a50d2f!important;color:#fff!important;box-shadow:0 8px 20px -10px rgba(165,13,47,.7),inset 0 1px 0 rgba(255,255,255,.25)!important}
.gb.bloom-mic::before,.gb.bloom-mic::after,.gb.lv-mic-b::before,.gb.lv-mic-b::after{opacity:.25}
.gb.bloom-mic svg,.gb.lv-mic-b svg{stroke:#fff;color:#fff}
.gb.bloom-mic[aria-pressed=true],.gb.lv-mic-b[aria-pressed=true]{background:#7d0a23!important}
/* Fine sliders for product controls (owner 2026-11-12): a hairline that fills in Studio granate up to a thin tick */
.obj-ctl input[type=range]{-webkit-appearance:none;appearance:none;height:20px;background:transparent;--p:50%}
.obj-ctl input[type=range]::-webkit-slider-runnable-track{height:2px;border-radius:2px;background:linear-gradient(90deg,#a50d2f var(--p),color-mix(in srgb,currentColor 24%,transparent) var(--p))}
.obj-ctl input[type=range]::-moz-range-track{height:2px;border-radius:2px;background:color-mix(in srgb,currentColor 24%,transparent)}
.obj-ctl input[type=range]::-moz-range-progress{height:2px;border-radius:2px;background:#a50d2f}
.obj-ctl input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:3px;height:14px;margin-top:-6px;border-radius:2px;border:0;background:#a50d2f;box-shadow:none}
.obj-ctl input[type=range]::-moz-range-thumb{width:3px;height:14px;border-radius:2px;border:0;background:#a50d2f;box-shadow:none}
.obj-ctl output{color:#a50d2f!important;font-size:12px}
.pd-info [data-export]{margin-top:28px}
.obj-pstage{aspect-ratio:1}.obj-pstage .obj-hint{position:absolute;left:0;right:0;bottom:16px;z-index:2;text-align:center;font-size:12px;color:#7a7c7b;pointer-events:none}
.pd-info .obj-custom{margin:22px 0 0;display:grid;gap:6px}.pd-info .obj-custom .lbl{margin:0 0 4px}
/* 2026-11-12 owner: at the top of a page the header is part of the page (no surface, no hairline); both appear once it scrolls. */
.lo-top:not(.is-scrolled) .hd::before{background:transparent!important;box-shadow:none!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important}
.hd::before{transition:background-color .3s,box-shadow .3s}
/* Phones: the greeting starts under the Orb, which sits a quarter of the way down the space under the header (site.js host pose). */
@media (max-width:699px){.wel{padding-top:calc(var(--hd-h,180px) + (100svh - var(--hd-h,180px)) * .25 + min(21vw,(100svh - var(--hd-h,180px)) * .15) + 30px)!important;padding-bottom:84px}}
.wel-copy.leaving .wel-offer a{animation:none!important;opacity:0!important;visibility:hidden!important}
/* Phones (owner 2026-11-12): only the card in front carries its name; the neighbours peek as pictures. */
@media (max-width:699px){.arc-c:not(.on) .arc-l,.arc-c:not(.on) .arc-s{opacity:0!important;visibility:hidden}}
/* Owner 2026-11-12 design pass: a shop, not a file list \u2014 no file extensions on cards; small text one step larger and lighter. */
.file-ext,.file-v .file-ext{display:none!important}
.file-m p{font-size:15px!important;line-height:1.5}
.file-m .file-c{font-size:12.5px!important;letter-spacing:.02em}
.shop-cats .pill{font-size:14px!important;height:36px!important}
.shop-cats .pill .n{font-size:12px!important}
html[data-theme=dark] .file-m p,html[data-theme=dark] .file-m .file-c,html[data-theme=dark] .shop-cats .pill .n{color:#B4B8B5}
.hd .nav a{font-size:14px}
@media (min-width:1100px){.sel{--cw:clamp(200px,calc((100svh - 400px) * .78),340px)}}
/* 2026-11-12 owner: no small label above a page title \u2014 the title stands alone. */
.kicker:has(+ h1){display:none}
/* 2026-11-12 owner: a compact phone footer \u2014 wordmark, every link in one wrapping line (legal included), then the form. */
@media (max-width:640px){
  .ft{display:flex;flex-wrap:wrap;gap:10px 16px;padding:22px 16px 88px!important;align-items:center}
  .ft>.wm{flex-basis:100%}
  .ft nav,.ft nav[aria-label=Footer],.ft nav[aria-label=Legal]{display:contents}
  .ft nav a,.ft nav[aria-label=Footer] a,.ft nav[aria-label=Legal] a{display:inline-flex;align-items:center;min-height:32px;padding:0!important;font-size:13.5px}
  .ft nav[aria-label=Legal] a{opacity:.75}
  .ft .wl-c{max-width:none;flex-basis:100%;margin-top:6px}
}
/* 2026-11-12 owner: the account menu's buttons stay inside the panel on every width. */
.acct-p{overflow:hidden}
.acct-p>.gb{display:flex;justify-content:center;width:100%;min-width:0;max-width:100%;box-sizing:border-box;margin:0}
.acct-p .am-l{width:calc(100% + 16px);box-sizing:border-box;max-width:none}
/* The free download: room between its sentence and its button. */
.pd-zip{margin-top:6px}.pd-zip .acts{margin:18px 0 12px}
`;var Fn=`
:root{
  --ix-ack:90ms; --ix-settle:240ms; --ix-slide:280ms; --ix-press:120ms; --ix-relax:340ms;
  --ix-out:cubic-bezier(.2,.8,.2,1); --ix-in-out:cubic-bezier(.45,0,.2,1);
}
/* \u2500\u2500 Sliding selection: ONE glass indicator. It rests under the committed option, travels to
   the option under the pointer or keyboard focus, and returns when the preview ends. The
   pills themselves never paint a body (the html[...] selector outranks the dark theme's
   !important pill glass, which otherwise left a second highlight under the old option). \u2500\u2500 */
.segbar.ix-seg{position:relative;isolation:isolate}
.segbar.ix-seg>.pill{position:relative;z-index:2}
html .segbar.ix-seg.ix-seg>.pill.pill{background:none!important;box-shadow:none!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important;
  transition:color var(--ix-ack) linear}
.ix-sel,.ix-hov{position:absolute;left:0;top:0;z-index:1;pointer-events:none;border-radius:999px;transform-origin:0 50%;will-change:transform,width}
/* committed: the clear capsule the old active pill used, so "applied" still reads at rest */
.ix-sel{background:linear-gradient(180deg,rgba(255,255,255,.78) 0%,rgba(255,255,255,.22) 52%,rgba(255,255,255,.52) 100%);
  box-shadow:inset 0 1px .5px rgba(255,255,255,1),inset 0 -1.5px 1.5px rgba(255,255,255,.8),inset 0 0 0 .5px rgba(255,255,255,.7),inset 0 -5px 6px -5px rgba(96,104,100,.35),
    0 0 0 .5px rgba(38,40,39,.12),0 1px 1px rgba(38,40,39,.1),0 6px 12px -8px rgba(38,40,39,.45)}
/* specular that sits where the pointer is on the committed glass */
.ix-sel::after{content:"";position:absolute;inset:0;border-radius:inherit;opacity:calc(.35 + var(--ix-on,0) * .65);
  background:radial-gradient(60% 120% at calc(var(--ix-sx,.4) * 100%) 0%,rgba(255,255,255,.95),rgba(255,255,255,0) 70%);transition:opacity var(--ix-settle) var(--ix-out)}
/* preview: a thinner film \u2014 rim only, almost no body \u2014 so it never reads as applied */
.ix-hov{opacity:0;background:linear-gradient(180deg,rgba(255,255,255,.34),rgba(255,255,255,.04) 60%,rgba(255,255,255,.16));
  box-shadow:inset 0 .5px 0 rgba(255,255,255,.95),inset 0 0 0 .5px rgba(255,255,255,.55),0 0 0 .5px rgba(38,40,39,.07);
  transition:opacity var(--ix-relax) var(--ix-out)}
.ix-hov.on{opacity:1;transition:opacity var(--ix-ack) linear}
.ix-hov::after{content:"";position:absolute;inset:0;border-radius:inherit;
  background:radial-gradient(40% 140% at calc(var(--ix-hx,.5) * 100%) 0%,rgba(255,255,255,.85),rgba(255,255,255,0) 72%)}
.segbar.ix-seg>.pill:hover,.segbar.ix-seg>.pill.ix-cand{color:var(--ink)}
.segbar.ix-seg>.pill[aria-checked=true],.segbar.ix-seg>.pill[aria-pressed=true],.segbar.ix-seg>.pill[aria-selected=true]{font-weight:500}
.segbar.ix-seg>.pill:active{transform:scale(.97);transition:transform var(--ix-press) var(--ix-out)}
.dark .ix-sel,html[data-theme=dark] .ix-sel{background:linear-gradient(180deg,rgba(255,255,255,.2),rgba(255,255,255,.06) 55%,rgba(255,255,255,.12));
  box-shadow:inset 0 1px .5px rgba(255,255,255,.35),inset 0 0 0 .5px rgba(255,255,255,.14),0 6px 14px -8px rgba(0,0,0,.8)}
.dark .ix-sel::after,html[data-theme=dark] .ix-sel::after{opacity:calc(.12 + var(--ix-on,0) * .3)}
.dark .ix-hov,html[data-theme=dark] .ix-hov{background:rgba(255,255,255,.05);box-shadow:inset 0 .5px 0 rgba(255,255,255,.3),inset 0 0 0 .5px rgba(255,255,255,.12)}
.dark .ix-hov::after,html[data-theme=dark] .ix-hov::after{opacity:.25}
.dark .segbar.ix-seg>.pill:hover,.dark .segbar.ix-seg>.pill.ix-cand,html[data-theme=dark] .segbar.ix-seg>.pill:hover{color:var(--dark-ink)}

/* Buttons (.gb): no layer here. Creative Experience V2 (glass-v2.css.js, bindGlass) owns the
   button material and its pointer-following specular; a second reflection would compete. */

/* \u2500\u2500 Product cards: a sheen and a lit edge that follow the pointer; the object stays the hero.
   Material profiles change only radius, softness and strength (one system, small accents). \u2500\u2500 */
.ix-sheen{position:absolute;inset:0;z-index:3;border-radius:inherit;pointer-events:none;opacity:var(--ix-on,0);
  --r:calc(var(--ix-r,46%) * (1 - var(--ix-p,0) * .3));--k:var(--ix-k,.55);
  /* a breath of light on the card body near the pointer, kept off the object (masked to the edges) */
  background:radial-gradient(calc(var(--r) + 30%) calc(var(--r) + 30%) at calc(var(--ix-x,.5) * 100%) calc(var(--ix-y,.4) * 100%),rgba(255,255,255,calc(var(--k) * .9)),rgba(255,255,255,0) 70%);
  -webkit-mask:radial-gradient(closest-side at 50% 34%,transparent 82%,#000 100%);mask:radial-gradient(closest-side at 50% 34%,transparent 82%,#000 100%)}
/* the edge: a thin rim lit near the pointer \u2014 bright face, a darker refracted line just inside, so it reads on a light page */
.ix-sheen::before{content:"";position:absolute;inset:0;border-radius:inherit;padding:1.5px;
  background:radial-gradient(calc(var(--r) + 70%) calc(var(--r) + 70%) at calc(var(--ix-x,.5) * 100%) calc(var(--ix-y,.4) * 100%),rgba(38,40,39,calc(.2 + var(--k) * .2 + var(--ix-p,0) * .12)) 25%,rgba(38,40,39,calc(.04 + var(--k) * .05)) 65%,rgba(38,40,39,0) 100%);
  -webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude}
/* the card's hover lift belongs to the gallery / system.css; V3 adds light only */
.file[data-ix-mat=gel] .ix-sheen{--ix-r:62%;--ix-k:.5}      /* soft, organic, wide */
.file[data-ix-mat=glass] .ix-sheen{--ix-r:32%;--ix-k:.75}   /* crisp, small, bright */
.file[data-ix-mat=chrome] .ix-sheen{--ix-r:26%;--ix-k:.85}  /* tight, directional */
.file[data-ix-mat=type] .ix-sheen{--ix-r:40%;--ix-k:.5}
.file[data-ix-mat=control] .ix-sheen{--ix-r:30%;--ix-k:.6}
.dark .ix-sheen,html[data-theme=dark] .ix-sheen{background:none}   /* on smoke a body glow reads as fog: rim only */
.dark .ix-sheen::before,html[data-theme=dark] .ix-sheen::before{background:radial-gradient(calc(var(--r) + 70%) calc(var(--r) + 70%) at calc(var(--ix-x,.5) * 100%) calc(var(--ix-y,.4) * 100%),rgba(255,255,255,.34) 25%,rgba(255,255,255,0) 100%)}

@media (hover:none){.ix-hov,.ix-sheen{display:none}}
/* touch: the pills stay visually compact, but each one answers to a taller finger target that
   reaches into the bar's own padding (36px pill + 4px + 4px = 44px), so nothing overlaps */
@media (pointer:coarse){.segbar.ix-seg>.pill::after{content:"";position:absolute;left:0;right:0;top:-4px;bottom:-4px}}
@media (prefers-reduced-motion:reduce){
  .ix-sel,.ix-hov,.ix-sheen{transition:none!important}
}
`;var Bn=matchMedia("(prefers-reduced-motion: reduce)"),Sd={gel:"gel",lens:"glass",type:"type",mag:"control"},$d={gel:7,glass:16,chrome:18,type:12,control:20,base:13},Ed=e=>Sd[e.dataset.objCard]??(e.querySelector(".has-kit")?"control":e.querySelector("[data-sphere]")?/chrome|liquid|mirror/i.test(e.querySelector("[data-sphere]").dataset.sphere)?"chrome":"glass":"base");function Nn(e=document){let a=document.createElement("style");a.dataset.ix="",a.textContent=Fn,document.head.append(a);let r=new Map,t=new Set,l=0,p=0,i=()=>{l||(p=performance.now(),l=requestAnimationFrame(M))},d=420,c=2*Math.sqrt(d),f=(u,C)=>{let I=d*(u.t-u.x)-c*u.v;return u.v+=I*C,u.x+=u.v*C,Math.abs(u.t-u.x)<.2&&Math.abs(u.v)<4&&(u.x=u.t,u.v=0),u.x!==u.t||u.v!==0},g=u=>({x:u,v:0,t:u}),b=u=>[...u.children].filter(C=>C.classList?.contains("pill")),E=u=>["aria-checked","aria-pressed","aria-selected"].some(C=>u.getAttribute(C)==="true")||u.classList.contains("on"),Y=u=>({x:u.offsetLeft,w:u.offsetWidth,y:u.offsetTop,h:u.offsetHeight});function s(u,C,I){let B=Math.min(.07,Math.abs(C.x.v)/9e3);u.style.transform=`translate3d(${C.x.x}px,${I.y}px,0) scaleY(${1-B})`,u.style.width=`${Math.max(8,C.w.x)}px`,u.style.height=`${I.h}px`}function $(u){if(r.has(u)||!b(u).length)return;let C=document.createElement("span");C.className="ix-sel",C.setAttribute("aria-hidden","true"),u.prepend(C),u.classList.add("ix-seg");let I={bar:u,sel:C,S:{x:g(0),w:g(0)},cand:null,act:null,box:{y:0,h:0},shown:!1};I.mo=new MutationObserver(()=>v(I,!0)),I.mo.observe(u,{attributes:!0,subtree:!0,attributeFilter:["aria-checked","aria-pressed","aria-selected"]}),I.ro=new ResizeObserver(()=>v(I,!1)),I.ro.observe(u),r.set(u,I),v(I,!1)}function v(u,C){u.act=b(u.bar).find(E)??null,z(u,u.cand??u.act,C)}function z(u,C,I){if(u.sel.style.opacity=C?"":"0",!C)return;let B=Y(C);u.box=B,u.S.x.t=B.x,u.S.w.t=B.w,!I||Bn.matches||!u.shown?(u.S.x.x=B.x,u.S.w.x=B.w,u.S.x.v=u.S.w.v=0,s(u.sel,u.S,B),u.shown=!0):(t.add(u),i())}function N(u,C){u&&(u.cand?.classList.remove("ix-cand"),u.cand=C,C?.classList.add("ix-cand"),z(u,C??u.act,!0))}let j=new Map;function F(u,C){let I=j.get(u);return I||(I={x:.5,y:.4,on:0,p:0,tx:.5,ty:.4,ton:0,tp:0,follow:C},j.set(u,I)),I.rect=u.getBoundingClientRect(),I}function _(u,C,I){u.rect||(u.rect=I.getBoundingClientRect()),u.still=!1,u.tx=Math.min(1,Math.max(0,(C.clientX-u.rect.left)/u.rect.width)),u.ty=Math.min(1,Math.max(0,(C.clientY-u.rect.top)/u.rect.height))}function X(u){if(u.querySelector(":scope>.ix-sheen"))return;let C=document.createElement("span");C.className="ix-sheen",C.setAttribute("aria-hidden","true"),u.append(C),u.classList.add("ix-card"),u.dataset.ixMat=Ed(u)}function M(u){let C=Math.min(.05,(u-p)/1e3);p=u;for(let B of t){let R=f(B.S.x,C)|f(B.S.w,C);s(B.sel,B.S,B.box),R||t.delete(B)}let I=!1;for(let[B,R]of j){if(R.still)continue;let ce=Bn.matches?1:1-Math.exp(-R.follow*C),ze=1-Math.exp(-(R.ton>R.on?14:7)*C);R.x+=(R.tx-R.x)*ce,R.y+=(R.ty-R.y)*ce,R.on+=(R.ton-R.on)*ze,R.p+=(R.tp-R.p)*(1-Math.exp(-(R.tp>R.p?18:5)*C));let Me=Math.abs(R.tx-R.x)<.002&&Math.abs(R.ty-R.y)<.002&&Math.abs(R.ton-R.on)<.01&&Math.abs(R.tp-R.p)<.01;Me&&(R.x=R.tx,R.y=R.ty,R.on=R.ton,R.p=R.tp),B.style.setProperty("--ix-x",R.x.toFixed(4)),B.style.setProperty("--ix-y",R.y.toFixed(4)),B.style.setProperty("--ix-on",R.on.toFixed(3)),B.style.setProperty("--ix-p",R.p.toFixed(3)),Me&&R.ton===0&&R.tp===0?(B.style.removeProperty("--ix-on"),B.style.removeProperty("--ix-p"),j.delete(B)):Me&&!B.isConnected?j.delete(B):Me?R.still=!0:I=!0}l=t.size||I?requestAnimationFrame(M):0}let L=u=>{let C=u.target.closest?.(".ix-seg>.pill");return C?[r.get(C.parentElement),C]:[null,null]},A=u=>{if(u.pointerType!=="mouse"&&u.pointerType!=="pen")return;let C=u.target.closest?.(".segbar");C&&!r.has(C)&&$(C);let[I,B]=L(u);I&&B!==I.cand&&N(I,B);let R=u.target.closest?.(".file");if(R){X(R);let ce=F(R,$d[R.dataset.ixMat]??13);ce.ton=1,_(ce,u,R),i()}},W=u=>{let C=u.relatedTarget,I=u.target.closest?.(".ix-seg");if(I&&!I.contains(C)){let R=r.get(I);N(R,null)}let B=u.target.closest?.(".file");if(B&&!B.contains(C)){let R=j.get(B);R&&(R.ton=0,R.tp=0,R.still=!1,i())}},k=u=>{if(u.pointerType!=="mouse"&&u.pointerType!=="pen")return;let C=u.target.closest?.(".file");if(C){let B=j.get(C);B&&(_(B,u,C),i())}let I=u.target.closest?.(".ix-seg");if(I){let B=r.get(I);B.left||(B.left=I.getBoundingClientRect().left-I.scrollLeft);let R=u.clientX-B.left;B.sel.style.setProperty("--ix-sx",((R-B.S.x.x)/Math.max(1,B.S.w.x)).toFixed(3)),B.sel.style.setProperty("--ix-on","1")}},q=u=>{let C=u.target.closest?.(".file");if(C&&u.target.closest(".file-v")){let I=j.get(C)??F(C,13);I.tp=1,u.pointerType==="mouse"&&(I.ton=1),_(I,u,C),i()}},U=()=>{for(let u of j.values())u.tp&&(u.tp=0,u.still=!1);j.size&&i()},ee=u=>{let C=u.target.closest?.(".ix-seg");if(C&&!C.contains(u.relatedTarget)){let I=r.get(C);I&&(I.left=0,I.sel.style.removeProperty("--ix-on"))}},oe=u=>{let C=u.target.closest?.(".segbar");if(!C)return;$(C);let I=r.get(C);u.target.matches(":focus-visible")&&u.target.classList.contains("pill")&&N(I,u.target)},J=u=>{let C=u.target.closest?.(".ix-seg");C&&!C.contains(u.relatedTarget)&&N(r.get(C),null)};e.addEventListener("pointerover",A,{passive:!0}),e.addEventListener("pointerout",W,{passive:!0}),e.addEventListener("pointerout",ee,{passive:!0}),e.addEventListener("pointermove",k,{passive:!0}),e.addEventListener("pointerdown",q,{passive:!0}),addEventListener("pointerup",U,{passive:!0}),addEventListener("pointercancel",U,{passive:!0}),e.addEventListener("focusin",oe),e.addEventListener("focusout",J);let se=()=>{for(let u of j.values())u.rect=null;for(let u of r.values())u.left=0};addEventListener("scroll",se,{passive:!0,capture:!0});let ve=0,be=()=>{ve=0;for(let[u,C]of r)u.isConnected||(C.mo.disconnect(),C.ro.disconnect(),C.cand=null,t.delete(C),r.delete(u));document.querySelectorAll(".segbar:not(.ix-seg)").forEach($),document.querySelectorAll(".file:not(.ix-card)").forEach(X)},H=new MutationObserver(()=>{ve||(ve=requestAnimationFrame(be))});return H.observe(document.body,{childList:!0,subtree:!0}),be(),{dispose(){H.disconnect(),cancelAnimationFrame(l);for(let u of r.values())u.mo.disconnect(),u.ro.disconnect();r.clear(),j.clear(),t.clear(),a.remove(),e.removeEventListener("pointerover",A),e.removeEventListener("pointerout",W),e.removeEventListener("pointerout",ee),e.removeEventListener("pointermove",k),e.removeEventListener("pointerdown",q),removeEventListener("pointerup",U),removeEventListener("pointercancel",U),e.removeEventListener("focusin",oe),e.removeEventListener("focusout",J),removeEventListener("scroll",se,!0)}}}var G="html[data-theme=dark]",Hn=`
${G}{
  --bg:#070708; --surface:#101112; --surface-2:#18191A; --ink:#ECEDEA; --muted:#9A9E9B; --faint:#929693; --line:rgba(236,237,234,.1);
  --greige:#5A5752; --champagne:#E6DCC8;
  --glass-hi:rgba(255,255,255,.16); --glass-rim:rgba(255,255,255,.1); --glass-body:rgba(255,255,255,.05);
  color-scheme:dark;
}
${G} body{background:var(--bg)}
/* header surface */
${G} .hd::before{background:linear-gradient(180deg,rgba(7,7,8,.94),rgba(7,7,8,.74) 62%,rgba(7,7,8,0))}
/* light capsule \u2192 clear glass on smoke: transparent body, bright top rim, champagne lower edge */
${G} .gb{color:var(--ink);background:linear-gradient(180deg,rgba(255,255,255,.1) 0%,rgba(255,255,255,.045) 55%,rgba(255,255,255,.07) 100%);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.22),inset 0 -2px 3px -1px rgba(200,202,201,.18),inset 0 0 0 1px rgba(255,255,255,.08),0 1px 1px rgba(0,0,0,.3),0 10px 22px -12px rgba(0,0,0,.7)}
${G} .gb:hover{box-shadow:inset 0 1px 0 rgba(255,255,255,.3),inset 0 -2px 3px -1px rgba(200,202,201,.24),inset 0 0 0 1px rgba(255,255,255,.12),0 1px 1px rgba(0,0,0,.3),0 14px 26px -12px rgba(0,0,0,.75)}
${G} .gb:active,${G} .gb.pressed{box-shadow:inset 0 2px 4px rgba(0,0,0,.5),inset 0 0 0 1px rgba(255,255,255,.08)}
${G} .gb.primary{color:#0b0b0c;background:linear-gradient(180deg,#f4f4f2 0%,#e3e4e1 60%,#d6d8d5 100%);
  box-shadow:inset 0 1px 0 #fff,inset 1px 0 1px rgba(255,255,255,.8),inset -1px 0 1px rgba(255,255,255,.8),inset 0 -1px 0 rgba(255,255,255,.7),inset 0 -6px 8px -5px rgba(120,112,98,.38),
    0 1px 0 rgba(0,0,0,.8),0 2px 4px -1px rgba(0,0,0,.6),0 12px 24px -10px rgba(0,0,0,.85)}
${G} .gb.primary:hover{background:linear-gradient(180deg,#fff 0%,#eceeeb 60%,#dfe1de 100%)}
${G} .gb[aria-pressed=true],${G} .gb.selected{box-shadow:inset 0 0 0 1.5px var(--ink),inset 0 1px 0 rgba(255,255,255,.2),0 6px 14px -10px rgba(0,0,0,.6)}
${G} .gb[disabled],${G} .gb[aria-disabled=true]{box-shadow:inset 0 0 0 1px rgba(255,255,255,.08)}
${G} .gb[aria-busy=true]::after{border-color:rgba(236,237,234,.25);border-top-color:var(--ink)}
${G} .gb:focus-visible,${G} .gi:focus-visible,${G} .gsel:focus-visible,${G} .gsw:focus-visible,${G} .grange:focus-visible,${G} .pill:focus-visible,${G} .tl:focus-visible{outline-color:var(--ink)}
/* captions, menus, words that speak */
${G} .caption{background:rgba(14,14,15,.84);color:var(--ink);box-shadow:0 0 0 1px rgba(255,255,255,.07)}
${G} .orb-ask{background:rgba(30,32,32,.9);box-shadow:inset 0 1px 0 rgba(255,255,255,.18),0 0 0 1px rgba(255,255,255,.1),0 8px 30px rgba(0,0,0,.3)}
${G} .orb-ask button{background:rgba(255,255,255,.08)}
${G} .orb-ask button[aria-pressed=true]{color:#141515}
${G} .orb-ask button:focus-visible{outline:2px solid var(--ink);outline-offset:3px}
/* Track B's independently mounted popover declares local light defaults. Keep
   this selector more specific; its stylesheet may be injected after ours. */
${G} .sndc-site,${G} .complete .sndc-intro{
  --snd-ink:#ECEDEA;--snd-muted:#9A9E9B;--snd-glass-top:rgba(255,255,255,.14);--snd-glass-bot:rgba(255,255,255,.04);
  --snd-edge:rgba(255,255,255,.12);--snd-hi:rgba(255,255,255,.3);--snd-shadow:rgba(0,0,0,.75);--snd-pane:rgba(30,32,32,.96);
  --snd-track:rgba(255,255,255,.14);--snd-on:#ECEDEA;--snd-knob:#141515;--snd-focus:#ECEDEA;
}
${G} .sndc-site .sndc-t[aria-pressed=false] .sndc-sw::after,${G} .complete .sndc-intro .sndc-t[aria-pressed=false] .sndc-sw::after{background:var(--snd-ink)}
${G} .menu{background:rgba(14,14,15,.9);box-shadow:0 0 0 1px rgba(255,255,255,.08),0 24px 50px -24px rgba(0,0,0,.8)}
${G} [data-speak]:hover,${G} [data-speak]:focus-visible{text-decoration-color:rgba(236,237,234,.3)}
${G} [data-speak][data-speaking]{text-decoration-color:rgba(236,237,234,.6)}
${G} .qt figcaption a{text-decoration-color:rgba(236,237,234,.3)}
/* cards and panels: smoke, hairline rims instead of soft shadows */
${G} .arc-img{box-shadow:0 0 0 1px rgba(255,255,255,.08),0 30px 50px -34px rgba(0,0,0,.9)}
${G} .arc-c.on .arc-img{box-shadow:0 0 0 1px rgba(255,255,255,.14),0 40px 60px -34px rgba(0,0,0,.95)}
/* The glass layer (glass.css.js "clear glass" pass) on smoke: same clear body, rims
   lit from above, a faint champagne lower edge. !important only to beat that pass's
   high-specificity :not(.dark) selectors without touching them. */
${G} .gb:not(.primary),${G} .pill[aria-checked=true],${G} .pill[aria-pressed=true],${G} .pill[aria-selected=true],${G} .pill.on,${G} .gdd-b,${G} .segbar{
  color:var(--ink);background:linear-gradient(180deg,rgba(255,255,255,.14) 0%,rgba(255,255,255,.035) 44%,rgba(0,0,0,.22) 56%,rgba(255,255,255,.07) 100%)!important;
  box-shadow:inset 0 1px 0 rgba(255,255,255,.5),inset 0 0 0 1px rgba(255,255,255,.1),inset 1px 0 1px rgba(255,255,255,.1),inset -1px 0 1px rgba(255,255,255,.1),
    inset 0 -1px 0 rgba(200,202,201,.32),inset 0 -6px 8px -6px rgba(200,202,201,.14),inset 0 -10px 12px -10px rgba(0,0,0,.7),
    0 1px 0 rgba(0,0,0,.7),0 2px 4px -1px rgba(0,0,0,.65),0 14px 26px -12px rgba(0,0,0,.9)!important}
${G} .gb:not(.primary):hover{box-shadow:inset 0 1px 0 rgba(255,255,255,.62),inset 0 0 0 1px rgba(255,255,255,.14),inset 1px 0 1px rgba(255,255,255,.14),inset -1px 0 1px rgba(255,255,255,.14),
    inset 0 -1px 0 rgba(200,202,201,.4),inset 0 -6px 8px -6px rgba(200,202,201,.18),inset 0 -10px 12px -10px rgba(0,0,0,.7),
    0 1px 0 rgba(0,0,0,.7),0 3px 6px -1px rgba(0,0,0,.65),0 18px 30px -12px rgba(0,0,0,.9)!important}
${G} .gb:not(.primary):active{box-shadow:inset 0 2px 5px rgba(0,0,0,.7),inset 0 0 0 1px rgba(255,255,255,.1),inset 0 -1px 0 rgba(200,202,201,.2),0 1px 1px rgba(0,0,0,.7)!important}
${G} .gb:not(.primary)::before{left:14%;top:2px;width:38%;height:38%;background:radial-gradient(70% 80% at 45% 20%,rgba(255,255,255,.42),rgba(255,255,255,0) 70%)}
${G} .gb:not(.primary)::after{background:radial-gradient(60% 80% at 50% 100%,rgba(200,202,201,.26),rgba(200,202,201,0) 75%)}
${G} .gb.primary::before,${G} .gb.primary::after{opacity:.5}
${G} .glass,${G} .folder-track .tcard.glass{
  background:linear-gradient(180deg,rgba(255,255,255,.06) 0%,rgba(255,255,255,.02) 34%,rgba(255,255,255,.008) 70%,rgba(255,255,255,.025) 100%)!important;
  box-shadow:inset 0 1px 0 rgba(255,255,255,.3),inset 0 0 0 1px rgba(255,255,255,.09),inset 1px 0 0 rgba(255,255,255,.12),inset 0 -1px 0 rgba(200,202,201,.14),0 30px 60px -36px rgba(0,0,0,.9)!important}
/* The light folder glow used .95 white behind transparent cards, washing out
   the dark description. Keep its depth, with text above the decorative glare. */
${G} .folder-glow{background:radial-gradient(closest-side,rgba(255,255,255,.1),rgba(236,237,234,.035) 55%,transparent)}
/* Shared glass sheen on smoke (post-launch 2026-10-27): the light pass's .glass::after (a .7 white
   glare + a .26 white 115deg band) was never overridden here, so every dark card, the inquiry panel and
   the showcase carried a broad white stripe. On smoke the material reads from the rim (box-shadow above)
   and a faint fall-off from the top edge; no band, nothing animated. */
${G} .glass::after{background:radial-gradient(130% 55% at 50% -12%,rgba(255,255,255,.055),rgba(255,255,255,0) 62%)!important}
${G} .folder .glass::after{z-index:0;background:radial-gradient(120% 60% at 20% -10%,rgba(255,255,255,.1),transparent 55%),linear-gradient(115deg,transparent 40%,rgba(255,255,255,.04) 48%,transparent 56%)}
${G} .folder-track{z-index:1}
${G} .tcard.on .tcard-n,${G} .tcard.on .tcard-t,${G} .tcard.on .tcard-l{position:relative;z-index:1}
${G} .tcard.on .tcard-n,${G} .tcard.on .tcard-l{color:#B4B8B5}
${G} .pane,${G} .gdd-l{background:rgba(14,14,15,.8);box-shadow:inset 0 1px 0 rgba(255,255,255,.1),0 0 0 1px rgba(255,255,255,.07),0 24px 50px -24px rgba(0,0,0,.85)}
${G} .gdd-o[aria-selected=true]{background:rgba(255,255,255,.1);box-shadow:inset 0 0 0 1px rgba(255,255,255,.12)}
${G} .gi,${G} .gsel{background-color:rgba(255,255,255,.05);color:var(--ink);box-shadow:inset 0 0 0 1px rgba(255,255,255,.14)}
${G} .gsel{background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='11' height='7' fill='none' stroke='%23ECEDEA' stroke-width='1.4' stroke-linecap='round'%3E%3Cpath d='M1 1l4.5 4.5L10 1'/%3E%3C/svg%3E")}
${G} .gsw{background:rgba(255,255,255,.14);box-shadow:inset 0 1px 2px rgba(0,0,0,.5)}${G} .gsw[aria-checked=true]{background:rgba(255,255,255,.5)}
${G} .gsw[aria-checked=true]::after{background:#141515;box-shadow:inset 0 0 0 1px rgba(255,255,255,.15)}
${G} .grange::-webkit-slider-runnable-track{background:linear-gradient(90deg,var(--ink) var(--p),rgba(255,255,255,.2) var(--p))}
${G} .grange::-moz-range-track{background:rgba(255,255,255,.2)}${G} .grange::-moz-range-progress{background:var(--ink)}
${G} .org .pill[aria-selected=true]{background:rgba(255,255,255,.12)}
${G} .plan{background:rgba(255,255,255,.04);box-shadow:0 0 0 1px rgba(255,255,255,.08)}
${G} .plan.em{background:rgba(255,255,255,.08);box-shadow:0 0 0 1px rgba(255,255,255,.16),0 30px 50px -36px rgba(0,0,0,.9)}
${G} .si-row:hover{background:rgba(255,255,255,.05)}
/* stages and thumbnails: smoke behind the objects (product photos themselves are unchanged) */
${G} .pc-v,${G} .shop-v,${G} .pd-stage,${G} .pd-stage.glass,${G} .tcard-cv{background:radial-gradient(80% 70% at 50% 42%,#2a2c2c,#141515)}
${G} .cv-products,${G} .cv-sound{background:radial-gradient(90% 70% at 30% 20%,#3a3c3c 0%,#1e2020 45%,#0f1010 100%)!important}
${G} .cv-templates{background:linear-gradient(160deg,#2c2d2d 0%,#1a1b1b 55%,#0e0f0f 100%)!important}
/* the welcome and quotation type (site.css.js sets a fixed near-black) */
${G} .qt blockquote p,${G} .wel-h{color:var(--ink)}
/* ambient light behind products / templates / sound: charcoal smoke, no colour */
${G} .lo.r-products::before,${G} .lo.r-templates::before,${G} .lo.r-sound::before{
  background:radial-gradient(34% 30% at 60% 16%,rgba(200,202,201,.022),transparent 70%)}   /* owner 2026-10-21: no broad grey glow */
/* fixed text greys and small chips in site.css.js */
${G} .lede,${G} .legal-b p,${G} .dh-l{color:#B4B8B5}
${G} .file-ext,${G} .file-v .file-ext{background:rgba(255,255,255,.1);color:var(--muted)}
${G} .studio-lock{background:rgba(255,255,255,.05);box-shadow:inset 0 1px 0 rgba(255,255,255,.14),0 0 0 1px rgba(255,255,255,.08)}
${G} .cart-n{background:var(--ink);color:#141515}
/* \u2500\u2500 Home selector cards in dark (owner 2026-10-21): black translucent glass, not milky slabs \u2500\u2500 */
/* !important: card rules such as .dg-win img{display:block} must not show the twin */
.lo-dark-only{display:none!important}${G} .lo-dark-only{display:block!important}${G} .lo-light-only{display:none!important}
${G} .dg-img,${G} .dg-templates{background:radial-gradient(80% 60% at 50% 38%,rgba(255,255,255,.045),rgba(255,255,255,0) 62%),linear-gradient(180deg,#0f0f11 0%,#08080a 60%,#050506 100%);
  box-shadow:0 1px 0 rgba(0,0,0,.85),0 2px 6px -2px rgba(0,0,0,.8),0 30px 50px -30px rgba(0,0,0,.95)}
/* the glass itself, above the picture: lit top edge, curved sides, a faint champagne lower lip, one restrained sheen */
${G} .dg-img::before{content:"";position:absolute;inset:0;z-index:3;border-radius:inherit;pointer-events:none;
  background:linear-gradient(155deg,rgba(255,255,255,.075) 0%,rgba(255,255,255,0) 30%,rgba(255,255,255,0) 78%,rgba(255,255,255,.025) 100%);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.3),inset 1px 0 1px rgba(255,255,255,.09),inset -1px 0 1px rgba(255,255,255,.09),inset 0 -1px 0 rgba(200,202,201,.18),
    inset 0 0 0 1px rgba(255,255,255,.07),inset 0 22px 34px -28px rgba(255,255,255,.16),inset 0 -26px 34px -28px rgba(0,0,0,.8)}
${G} .dg-c.on .dg-img{box-shadow:0 1px 0 rgba(0,0,0,.85),0 3px 8px -2px rgba(0,0,0,.85),0 36px 56px -30px rgba(0,0,0,1)}
${G} .dg-c.on .dg-img::before{box-shadow:inset 0 1px 0 rgba(255,255,255,.4),inset 1px 0 1px rgba(255,255,255,.12),inset -1px 0 1px rgba(255,255,255,.12),inset 0 -1px 0 rgba(200,202,201,.24),
    inset 0 0 0 1px rgba(255,255,255,.1),inset 0 22px 34px -28px rgba(255,255,255,.2),inset 0 -26px 34px -28px rgba(0,0,0,.8)}
${G} .dg-products>img{mix-blend-mode:normal}
${G} .dg-win{background:#fff;box-shadow:0 0 0 1px rgba(255,255,255,.12),0 18px 30px -16px rgba(0,0,0,.95)}
/* owner 2026-11-10: in the dark theme only the card is dark \u2014 the template window inside stays white */
${G} .dg-templates .lo-light-only{display:block!important}${G} .dg-templates .lo-dark-only{display:none!important}
${G} .dg-win::after{background:linear-gradient(155deg,rgba(255,255,255,.14) 0%,rgba(255,255,255,0) 36%)}
${G} .dg-templates::after{background:radial-gradient(closest-side,rgba(0,0,0,.7),transparent)}
${G} .cv-wave i{background:linear-gradient(90deg,rgba(255,255,255,.14),rgba(255,255,255,.05));box-shadow:inset 0 0 0 1px rgba(255,255,255,.12),0 6px 10px -6px rgba(0,0,0,.8)}
${G} .cv-wave i:nth-child(-n+9){background:linear-gradient(90deg,#f1f1ee,#c9cbc8);box-shadow:inset 0 1px 0 #fff,0 6px 10px -6px rgba(0,0,0,.8)}
/* the theme switch sits beside the sound control (Track B owns .snd) */
.thm{position:relative}
/* Templates (owner 2026-10-28): graphite structure, light preview surfaces, so the work reads first. */
${G} .tcard-cv,${G} .fo-cv,${G} .pd-stage.cover-big{background:radial-gradient(85% 75% at 50% 38%,#f3f3f1,#d9dbd8 72%,#c9cbc8)!important;box-shadow:inset 0 0 0 1px rgba(255,255,255,.35),0 18px 34px -22px rgba(0,0,0,.9)!important}
${G} .tcard-cv .dev-floor,${G} .fo-cv .dev-floor{background:radial-gradient(closest-side,rgba(38,40,39,.35),transparent)}
${G} .folder-track .tcard.glass.on{box-shadow:inset 0 1px 0 rgba(255,255,255,.22),inset 0 0 0 1px rgba(255,255,255,.12),0 40px 70px -34px rgba(0,0,0,.95)!important}
${G} .tcard-tag{color:#a9aca9}
`;var va="html.ds2:not([data-theme=dark])",_n=`
:root{
  --lo-safe-bottom:env(safe-area-inset-bottom,0px);
  /* motion: one shared language (see DESIGN_SYSTEM.md) */
  --m-instant:120ms;--m-quick:200ms;--m-move:420ms;--m-scene:720ms;
  --e-out:cubic-bezier(.2,.7,.2,1);--e-inout:cubic-bezier(.65,0,.15,1);
  /* depth */
  --z-rest:0 1px 1px rgba(38,40,39,.05),0 10px 24px -18px rgba(38,40,39,.35);
  --z-lift:0 1px 1px rgba(38,40,39,.06),0 22px 40px -26px rgba(38,40,39,.45);
  --hair:rgba(38,40,39,.09);
  --dock:84px;   /* the docked Orb's footprint at the bottom-right corner */
}

/* \u2500\u2500 fixes (always on) \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
/* the docked Orb sits bottom-right; the footer's last line must never run under it */
.ft{padding-right:calc(clamp(16px,3.2vw,44px) + var(--dock))}
@media (max-width:700px){.ft{padding-right:clamp(16px,3.2vw,44px)}}
/* product card actions: two equal buttons, Studio as a quiet link beneath \u2014 no cramped third pill */
.file-a.ds-a{grid-template-columns:repeat(2,minmax(0,1fr));row-gap:4px}
.file-a.ds-a .file-studio{grid-column:1 / -1;justify-self:center;display:inline-flex;align-items:center;gap:6px;padding:8px 4px 2px;
  font:500 13px/1 var(--font);color:var(--muted);text-decoration:none;transition:color var(--m-quick) ease}
.file-a.ds-a .file-studio:hover{color:var(--ink)}
.file-a.ds-a .file-studio svg{width:14px;height:14px;stroke:currentColor;fill:none;stroke-width:1.6;transition:transform var(--m-quick) var(--e-out)}
.file-a.ds-a .file-studio:hover svg{transform:translateX(2px)}

/* \u2500\u2500 Home: say what the platform offers, quietly, under the greeting \u2500\u2500 */
.wel-offer{display:flex;flex-wrap:wrap;justify-content:center;gap:4px 0;margin:18px 0 0;font:400 14px/1.4 var(--font);color:var(--muted);pointer-events:auto}
.wel-offer a{color:inherit;text-decoration:none;padding:6px 10px;border-radius:999px;transition:color var(--m-quick) ease,background var(--m-quick) ease}
.wel-offer a:hover{color:var(--ink);background:rgba(38,40,39,.04)}
.wel-offer a:focus-visible{outline:2px solid var(--ink);outline-offset:2px}
.wel-offer span[aria-hidden]{padding:6px 0;opacity:.5}
@keyframes wel-turn{0%{opacity:0;visibility:visible;transform:translateY(4px)}7%,27%{opacity:1;visibility:visible;transform:none}33.3%{opacity:0;visibility:visible;transform:translateY(-4px)}33.4%,100%{opacity:0;visibility:hidden}}

/* \u2500\u2500 product facts: a calm two-column sheet \u2500\u2500 */
.facts.ds-facts{display:grid;grid-template-columns:minmax(110px,auto) 1fr;gap:10px 18px;margin:22px 0 0;padding:18px 0 0;border-top:1px solid var(--hair);font-size:14px}
.facts.ds-facts dt{color:var(--muted)}
.facts.ds-facts dd{margin:0;color:var(--ink)}
.facts.ds-facts dd a{color:inherit}

/* \u2500\u2500 buttons (design choice): optical glass, not gloss \u2500\u2500
   A clear body that lets the page through (backdrop blur + a touch of saturation),
   a bright specular rim on the top edge, a faint refracted edge at the bottom where
   the glass is thickest, and a contact shadow that stays close. No multi-stop gradients. */
${va} .gb{background:linear-gradient(180deg,rgba(255,255,255,.74) 0%,rgba(248,249,248,.4) 52%,rgba(255,255,255,.62) 100%);
  -webkit-backdrop-filter:blur(14px) saturate(1.4);backdrop-filter:blur(14px) saturate(1.4);
  /* top specular line \xB7 bright base caustic \xB7 hairline edge \xB7 refracted darkening inside the thick rim \xB7 close contact shadow */
  box-shadow:inset 0 1px 0 #fff,inset 0 -1.5px 0 rgba(255,255,255,.95),inset 0 0 0 1px rgba(38,40,39,.085),inset 0 0 9px rgba(38,40,39,.075),
    0 .5px 0 rgba(38,40,39,.1),0 6px 14px -9px rgba(38,40,39,.32)}
${va} .gb:hover{background:linear-gradient(180deg,rgba(255,255,255,.86) 0%,rgba(250,251,250,.5) 52%,rgba(255,255,255,.72) 100%);
  box-shadow:inset 0 1px 0 #fff,inset 0 -1.5px 0 #fff,inset 0 0 0 1px rgba(38,40,39,.11),inset 0 0 10px rgba(38,40,39,.085),
    0 .5px 0 rgba(38,40,39,.12),0 10px 20px -11px rgba(38,40,39,.38)}
${va} .gb:active,${va} .gb.pressed{background:linear-gradient(180deg,rgba(242,243,242,.7),rgba(252,252,252,.6));
  box-shadow:inset 0 1.5px 3px rgba(38,40,39,.16),inset 0 0 0 1px rgba(38,40,39,.1),inset 0 0 6px rgba(38,40,39,.06),0 .5px 0 rgba(255,255,255,.9)}
${va} .gb.primary{color:#f6f6f4;background:linear-gradient(180deg,rgba(44,47,46,.94),rgba(24,26,25,.96));
  box-shadow:inset 0 1px 0 rgba(255,255,255,.22),inset 0 0 0 1px rgba(255,255,255,.06),inset 0 -1px 0 rgba(0,0,0,.25),
    0 0 0 .5px rgba(0,0,0,.4),0 1px 2px rgba(0,0,0,.14),0 8px 18px -10px rgba(23,26,25,.55)}
${va} .gb.primary:hover{background:linear-gradient(180deg,rgba(54,57,56,.94),rgba(30,32,31,.96))}
${va} .gb.primary:active{background:#171918;box-shadow:inset 0 1px 3px rgba(0,0,0,.45),0 0 0 .5px rgba(0,0,0,.4)}
${va} .gb[disabled],${va} .gb[aria-disabled=true]{box-shadow:inset 0 1px 0 rgba(255,255,255,.9),0 0 0 .5px rgba(38,40,39,.1)}

/* \u2500\u2500 cards: the existing glass stays; only a measured lift on hover \u2500\u2500 */
@media (hover:hover){${va} .file.glass{transition:transform var(--m-move) var(--e-out)}${va} .file.glass:hover{transform:translateY(-2px)}}
@media (prefers-reduced-motion:reduce){.file.glass,.file-a.ds-a .file-studio svg{transition:none!important}.file.glass:hover{transform:none!important}}
/* \u2500\u2500 template detail \u2500\u2500 */
.tpd-stage{display:flex;flex-direction:column;gap:14px;min-width:0}
.tpd-live{width:100%;display:flex;justify-content:center}
.tpd-frame{position:relative;overflow:hidden;border-radius:18px;background:#fff;box-shadow:inset 0 0 0 1px var(--hair),var(--z-lift)}
.tpd-frame iframe{position:absolute;left:0;top:0;border:0;transform-origin:0 0;background:#fff}
.tpd-bar{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}
.tpd-bar .note{margin:0}
.tpd .studio-lock{margin-top:22px}
::view-transition-old(tpl-device),::view-transition-new(tpl-device){animation-duration:var(--m-scene);animation-timing-function:var(--e-inout)}
@media (max-width:700px){.tpd-bar{justify-content:center}}

/* \u2500\u2500 Web Design: proof and quote \u2500\u2500 */
.wd-proof{padding:clamp(56px,9vh,110px) clamp(16px,6vw,100px) 0;max-width:1240px;margin:0 auto}
.wd-proof h2,.wd-quote h2{margin:0;font:200 clamp(30px,3.4vw,48px)/1.08 var(--font);letter-spacing:-.02em}
.wd-proof-l{max-width:38em;color:var(--muted);margin:14px 0 30px}
.wd-proof-g{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px}
.wd-pc{display:flex;flex-direction:column;gap:8px;padding:24px 22px 20px;border-radius:22px;color:var(--ink);text-decoration:none;min-height:190px;transition:transform var(--m-move) var(--e-out)}
.wd-pc-k{font:500 11.5px/1 var(--font);letter-spacing:.08em;text-transform:uppercase;color:var(--muted)}
.wd-pc b{font:300 26px/1.1 var(--font);letter-spacing:-.01em;margin-top:6px}
.wd-pc span:not(.wd-pc-k){color:var(--muted);font-size:14.5px;line-height:1.5}
.wd-pc i{margin-top:auto;font-style:normal;font-size:13.5px;font-weight:500}
@media (hover:hover){.wd-pc:hover{transform:translateY(-3px)}}
.wd-pc:focus-visible{outline:2px solid var(--ink);outline-offset:4px}
.wd-quote{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.3fr);gap:24px 60px;align-items:start;max-width:1240px;margin:0 auto;padding:clamp(56px,9vh,110px) clamp(16px,6vw,100px) 0}
.wd-quote p{margin:0 0 12px;max-width:36em}
@media (max-width:820px){.wd-proof-g{grid-template-columns:1fr}.wd-pc{min-height:0}.wd-quote{grid-template-columns:1fr}}
@media (prefers-reduced-motion:reduce){.wd-pc{transition:none}.wd-pc:hover{transform:none}}

/* \u2500\u2500 phones: touch targets of at least 40px without changing how the bar reads \u2500\u2500 */
@media (max-width:700px){
  .nav a{padding-top:13px!important;padding-bottom:13px!important}
  .nv-x{min-width:40px;min-height:40px;display:inline-flex;align-items:center;justify-content:center}
  .ptabs a{display:inline-flex;align-items:center;min-height:40px}
  .wm{padding:11px 0}
  .wel-offer{flex-direction:column;align-items:center;gap:0;margin-top:14px}.wel-offer span[aria-hidden]{display:none}.wel-offer a{padding:7px 12px}
  /* the three offers share one line and take turns (owner 2026-10-27); a static list under reduced motion */
  @media (prefers-reduced-motion:no-preference){
    .wel-offer{display:grid;justify-items:center}
    .wel-offer a{grid-area:1/1;white-space:nowrap;opacity:0;visibility:hidden;animation:wel-turn 9s linear infinite}
    .wel-offer a:nth-of-type(2){animation-delay:3s}.wel-offer a:nth-of-type(3){animation-delay:6s}
    .wel-offer:is(:hover,:focus-within) a{animation-play-state:paused}
  }
  .tl{min-height:40px}
  .sx-ib{width:40px!important;height:40px!important}
  .sx-tb{min-height:36px}
  .sx-name{min-height:36px!important}
  .sx-grab{min-height:32px}
}

/* \u2500\u2500 template offer: what can be taken today vs what is still in the making \u2500\u2500 */
.tpd-offer{display:grid;gap:14px;margin:22px 0 0}
.tpd-o{padding:18px 20px;border-radius:18px;box-shadow:inset 0 0 0 1px var(--hair)}
.tpd-o.now{background:rgba(255,255,255,.7)}
.tpd-o.later{background:transparent;border:1px dashed rgba(38,40,39,.16);box-shadow:none}
.tpd-o h2{margin:4px 0 8px;font:300 22px/1.15 var(--font);letter-spacing:-.01em}
.tpd-o ul{margin:0 0 12px;padding-left:18px;color:var(--muted);font-size:14px;line-height:1.6}
.tpd-o.later h2,.tpd-o.later ul{color:var(--muted)}
.tpd-o .note{margin:8px 0 0}
html[data-theme=dark] .tpd-o.now{background:rgba(255,255,255,.04)}
html[data-theme=dark] .tpd-o.later{border-color:rgba(255,255,255,.14)}

/* \u2500\u2500 inquiry: delivery still being connected \u2500\u2500 */
.iq-pending{margin:14px 0 0;padding:12px 14px;border-radius:14px;font-size:13.5px;line-height:1.5;color:var(--muted);box-shadow:inset 0 0 0 1px var(--hair);background:rgba(255,255,255,.55)}
.iq-pending b{color:var(--ink);font-weight:500}
html[data-theme=dark] .iq-pending{background:rgba(255,255,255,.04)}

/* Confirmed mobile audit corrections, 23 Oct. Materials and desktop composition stay intact. */
.pd-sph{touch-action:none}
@media (max-width:820px) and (pointer:coarse){
  .iq .gi,.ft input{font-size:16px}
  .iq .ch span{min-height:44px;box-sizing:border-box;max-width:100%;padding-top:8px;padding-bottom:8px}
  .iq .ch{max-width:100%}.iq .ch span{white-space:normal}
  .hd-r .gb{min-width:40px;min-height:40px}
}
@media (max-width:360px){
  .nav{box-sizing:border-box;gap:0;padding:0}
  .nav a{font-size:13px;padding-left:4px;padding-right:4px;white-space:nowrap}
  .wd-stage{min-height:240px}
  .tpd-o .acts.eq{grid-auto-flow:row;grid-auto-columns:auto;grid-template-columns:minmax(0,1fr)}
  .tpd-o .acts .gb{width:100%;box-sizing:border-box}
}
@media (min-width:701px) and (max-width:820px) and (pointer:coarse){
  .nv-x{min-width:40px;min-height:40px}
  .nav > a,.nv-g > a{display:inline-flex;align-items:center;box-sizing:border-box;min-height:40px}
  .ft nav a{display:inline-flex;align-items:center;min-height:40px;padding:6px 2px}
}
@media (min-width:361px) and (max-width:430px){
  .tpd-o .acts.eq{grid-auto-columns:auto;grid-template-columns:minmax(188px,1.5fr) minmax(70px,1fr)}
}

/* Account tabs at the narrowest phones (\u2264360px): the four labels fit the screen without
   horizontal scrolling. Same labels, order, height (34px) and look; each label stays on one line. */
@media (max-width:360px){
  .acct-tabs{max-width:100%;box-sizing:border-box}
  .acct-tabs{gap:0}
  .acct-tabs .pill{padding:0 8px;font-size:13px;white-space:nowrap;flex:none}
}

/* Very short portrait phones (\u2264650px tall; from Codex 3472177, owner-approved scope): the Home
   primary action and the selector arrows stay on screen. Replay intro stays in the footer, sound in
   the header's speaker button, and Digital Pieces / Sound / Studio in the Products menu. */
@media (max-width:640px) and (max-height:650px){
  .wel-ctl,.sel-more{display:none}
  .sel{--cw:clamp(128px,calc((100svh - 330px) * .58),176px)}
  .sel .arc-ctl{margin-top:90px!important}
  .arc-ctl .gb{min-width:40px;min-height:40px}
}
`;var Ga="html.ds2:not([data-theme=dark]) body:not([data-route=studio])",Wn=`
/* \u2500\u2500 crystal controls (crystal.css.js) \u2500\u2500 */
.gb{transition:transform .55s cubic-bezier(.3,1.45,.5,1),box-shadow .3s ease,background .3s ease,color .2s}
.gb:active,.gb.pressed{transform:scale(.97,.94);transition-duration:.12s;transition-timing-function:cubic-bezier(.2,.7,.2,1)}
.gb::before{display:block!important;content:"";position:absolute;left:14%;right:14%;top:1px;height:1.5px;border-radius:999px;pointer-events:none;z-index:0;
  background:linear-gradient(90deg,rgba(255,255,255,0),rgba(255,255,255,.95) 30%,rgba(255,255,255,.7) 62%,rgba(255,255,255,0));opacity:.9;transition:transform .5s cubic-bezier(.3,1.45,.5,1),opacity .3s}
.gb::after{display:block!important;content:"";position:absolute;inset:0;left:auto;right:auto;bottom:auto;width:100%;height:100%;border-radius:inherit;pointer-events:none;z-index:0;
  background:linear-gradient(108deg,transparent 38%,rgba(255,255,255,.6) 47%,rgba(255,255,255,.12) 52%,transparent 60%);background-size:320% 100%;background-position:135% 0;opacity:0}
.gb:hover::after,.gb:focus-visible::after{animation:cx-glint 1.15s cubic-bezier(.45,0,.2,1) 1}
.gb:active::before,.gb.pressed::before{transform:translateY(1px) scaleX(.8);opacity:.55}
@keyframes cx-glint{0%{background-position:135% 0;opacity:0}18%{opacity:1}100%{background-position:-35% 0;opacity:0}}
.gb>*{position:relative;z-index:1}

${Ga} .gb:not(.dark *){color:var(--ink);
  background:linear-gradient(180deg,rgba(255,255,255,.42) 0%,rgba(255,255,255,.05) 48%,rgba(255,255,255,.02) 62%,rgba(255,255,255,.3) 100%);
  -webkit-backdrop-filter:blur(2px) saturate(1.6) brightness(1.04);backdrop-filter:blur(2px) saturate(1.6) brightness(1.04);
  /* specular top \xB7 bright base caustic \xB7 hairline edge (visibility on white) \xB7 refracted band at the thick base \xB7 inner top light \xB7 contact */
  box-shadow:inset 0 1px 0 rgba(255,255,255,.98),inset 0 -1px 0 rgba(255,255,255,.9),inset 0 0 0 .5px rgba(38,40,39,.2),
    inset 0 -7px 9px -7px rgba(70,76,73,.3),inset 0 8px 10px -9px rgba(255,255,255,.95),inset 1px 0 2px -1px rgba(255,255,255,.9),inset -1px 0 2px -1px rgba(255,255,255,.9),
    0 1px 1.5px rgba(38,40,39,.12),0 7px 14px -9px rgba(38,40,39,.32)}
${Ga} .gb:not(.dark *):hover{background:linear-gradient(180deg,rgba(255,255,255,.55) 0%,rgba(255,255,255,.1) 48%,rgba(255,255,255,.05) 62%,rgba(255,255,255,.4) 100%);
  box-shadow:inset 0 1px 0 #fff,inset 0 -1px 0 #fff,inset 0 0 0 .5px rgba(38,40,39,.26),
    inset 0 -8px 10px -7px rgba(70,76,73,.34),inset 0 8px 10px -9px #fff,inset 1px 0 2px -1px #fff,inset -1px 0 2px -1px #fff,
    0 1px 1.5px rgba(38,40,39,.14),0 10px 18px -10px rgba(38,40,39,.38)}
${Ga} .gb:not(.dark *):is(:active,.pressed){background:linear-gradient(180deg,rgba(240,241,240,.4),rgba(255,255,255,.2));
  box-shadow:inset 0 1.5px 3px rgba(38,40,39,.16),inset 0 0 0 .5px rgba(38,40,39,.24),inset 0 -1px 0 rgba(255,255,255,.9),0 .5px 1px rgba(38,40,39,.12)}

/* smoked glass: transparent charcoal with a barely visible luminous rim */
${Ga} .gb.primary:not(.dark *){color:#f7f7f5;
  background:radial-gradient(38% 70% at 74% 82%,rgba(255,255,255,.1),transparent 70%),linear-gradient(180deg,rgba(52,56,54,.74) 0%,rgba(28,31,30,.8) 50%,rgba(20,22,21,.9) 100%);
  -webkit-backdrop-filter:blur(2px) saturate(1.3);backdrop-filter:blur(2px) saturate(1.3);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.3),inset 0 0 0 .5px rgba(255,255,255,.16),inset 0 -1px 0 rgba(255,255,255,.08),
    inset 0 9px 12px -10px rgba(255,255,255,.2),inset 0 -9px 12px -8px rgba(0,0,0,.45),
    0 0 0 .5px rgba(0,0,0,.4),0 1px 2px rgba(0,0,0,.16),0 9px 18px -10px rgba(23,26,25,.55)}
${Ga} .gb.primary:not(.dark *):hover{background:radial-gradient(38% 70% at 70% 82%,rgba(255,255,255,.13),transparent 70%),linear-gradient(180deg,rgba(62,66,64,.76) 0%,rgba(32,35,34,.82) 50%,rgba(22,24,23,.92) 100%);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.36),inset 0 0 0 .5px rgba(255,255,255,.2),inset 0 -1px 0 rgba(255,255,255,.1),
    inset 0 9px 12px -10px rgba(255,255,255,.26),inset 0 -9px 12px -8px rgba(0,0,0,.45),
    0 0 0 .5px rgba(0,0,0,.4),0 1px 2px rgba(0,0,0,.18),0 12px 22px -11px rgba(23,26,25,.6)}
${Ga} .gb.primary:not(.dark *):active{background:linear-gradient(180deg,rgba(24,26,25,.88),rgba(30,33,32,.84));
  box-shadow:inset 0 1.5px 4px rgba(0,0,0,.5),inset 0 0 0 .5px rgba(255,255,255,.12),0 0 0 .5px rgba(0,0,0,.4),0 2px 5px -3px rgba(0,0,0,.4)}
.gb.primary:not(.dark *)::before{background:linear-gradient(90deg,rgba(255,255,255,0),rgba(255,255,255,.5) 28%,rgba(255,255,255,.22) 66%,rgba(255,255,255,0));opacity:1}
.gb.primary:not(.dark *)::after{background:linear-gradient(108deg,transparent 38%,rgba(255,255,255,.28) 47%,rgba(255,255,255,.06) 52%,transparent 60%);background-size:320% 100%}

/* clear crystal with more body, for primary actions on a dark canvas (Studio) */
.gb.crystal{color:#f4f5f3;background:linear-gradient(180deg,rgba(255,255,255,.2),rgba(255,255,255,.04) 50%,rgba(255,255,255,.12));
  box-shadow:inset 0 1px 0 rgba(255,255,255,.55),inset 0 0 0 .5px rgba(255,255,255,.28),inset 0 -8px 10px -8px rgba(255,255,255,.18),0 10px 20px -10px rgba(0,0,0,.7)}

/* icon controls and compact */
${Ga} .gb.gc:not(.dark *){box-shadow:inset 0 1px 0 rgba(255,255,255,.98),inset 0 0 0 .5px rgba(38,40,39,.18),inset 0 -6px 8px -6px rgba(70,76,73,.28),0 1px 1.5px rgba(38,40,39,.1),0 6px 12px -8px rgba(38,40,39,.3)}
.gb.gc::before{left:26%;right:26%}

/* dark theme (explicit choice only): the same pieces, lit from inside */
html[data-theme=dark] .gb:not(.primary){background:linear-gradient(180deg,rgba(255,255,255,.14),rgba(255,255,255,.025) 50%,rgba(255,255,255,.08));
  box-shadow:inset 0 1px 0 rgba(255,255,255,.3),inset 0 0 0 .5px rgba(255,255,255,.14),inset 0 -8px 10px -8px rgba(255,255,255,.12),0 10px 18px -10px rgba(0,0,0,.8)}
html[data-theme=dark] .gb::before{opacity:.28}
html[data-theme=dark] .gb.primary{color:#171a19;background:linear-gradient(180deg,rgba(250,250,248,.94),rgba(226,229,226,.88));
  box-shadow:inset 0 1px 0 #fff,inset 0 -6px 9px -6px rgba(90,96,93,.35),0 0 0 .5px rgba(255,255,255,.3),0 8px 22px -8px rgba(0,0,0,.6)}
html[data-theme=dark] .gb.primary:not(.dark *)::before{background:linear-gradient(90deg,rgba(255,255,255,0),#fff 40%,rgba(255,255,255,0));opacity:.9}

.gb[aria-busy=true]::after{inset:auto;left:calc(50% - 7px);top:calc(50% - 7px);width:14px;height:14px;background:none;opacity:1;animation:spin .8s linear infinite!important}
.gb[disabled]::after,.gb[aria-disabled=true]::after,.gb[disabled]:active,.gb[aria-disabled=true]:active{animation:none;transform:none}
@media (prefers-reduced-motion:reduce){.gb,.gb::before{transition:none}.gb:active,.gb.pressed{transform:none}.gb::after{animation:none!important}}
`;var Yn=Ya?Ya.replace(/\/inquiry$/,"/request-code"):"",ra=!0,Un={name:100,use:1500},ho=e=>String(e??"").replace(/[&<>"]/g,a=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[a]),Ld=()=>crypto.randomUUID?.()??`${Date.now().toString(36)}-${Math.random().toString(36).slice(2,12)}`,Xa=(e,a,{cls:r="gb small primary",label:t="Request code",mode:l="code"}={})=>`<button class="${r}" type="button" data-request-code="${ho(e)}|${ho(a)}"${l==="price"?' data-rc-mode="price"':""}><span>${t}</span></button>`,Td={kicker:"Ask for price",lede:"This piece is priced for each project. Tell me who you are and, if you like, where you would use it: I\u2019ll reply with a price.",send:"Ask for a price",done:"I\u2019ll reply with a price."};function Md(e,a="code"){let r=a==="price"?Td:null;return`<dialog class="rc glass" aria-labelledby="rc-h">
    <form class="rc-f" novalidate>
      <button class="rc-x gb gc small" type="button" data-rc-close aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7l10 10M17 7L7 17"/></svg></button>
      <p class="kicker">${r?r.kicker:"Request code"}</p>
      <h2 id="rc-h">${ho(e)}</h2>
      <p class="rc-l">${r?r.lede:"The interactive piece stays free to try on this site \u2014 nothing here is needed for that. This is only for its source code: tell me who you are and I\u2019ll be in touch about access."}</p>
      <label class="fl"><span>Name</span><input class="gi" name="name" autocomplete="name" maxlength="${Un.name}" required><em class="err" data-err="name"></em></label>
      <label class="fl"><span>Email</span><input class="gi" name="email" type="email" autocomplete="email" inputmode="email" maxlength="254" required><em class="err" data-err="email"></em></label>
      <label class="fl"><span>How you\u2019d like to use it <small>optional</small></span><textarea class="gi" name="use" rows="3" maxlength="${Un.use}"></textarea></label>
      <label class="rc-hp" aria-hidden="true">Website<input name="website" tabindex="-1" autocomplete="off"></label>
      <div class="rc-send"><button class="gb primary" type="submit"><span>${r?r.send:"Send request"}</span></button>
        <p class="rc-s" role="status" aria-live="polite"></p></div>
      <p class="note">Your name, email and note go to Carla Tres (The Light Orb) only to answer this request, and are kept as a record of it. Not added to any mailing list. Ask at hello@thelightorb.com to have them deleted. <a href="#/privacy">Privacy</a></p>
    </form>
    <div class="rc-done" hidden tabindex="-1"><p class="kicker">${ho(e)}</p><h2>Request received.</h2><p>${r?r.done:"I\u2019ll be in touch about access."}</p>
      <div class="acts"><button class="gb" type="button" data-rc-close><span>Close</span></button></div></div>
  </dialog>`}function Ka(e,{audio:a,variant:r=()=>"",autoOpen:t=!1}={}){let l=p=>{let[i,d]=p.dataset.requestCode.split("|"),c=p.dataset.rcMode==="price"?"price":"code",f=document.createElement("div");f.innerHTML=Md(d,c);let g=f.firstElementChild;document.body.append(g);let b=g.querySelector("form"),E=g.querySelector(".rc-s"),Y=b.querySelector("[type=submit]"),s=performance.now(),$=Ld(),v=!1,z=()=>g.close();g.addEventListener("close",()=>{g.remove(),p.focus({preventScroll:!0}),a?.sfx?.("close")}),g.addEventListener("click",j=>{j.target===g&&z()}),g.querySelectorAll("[data-rc-close]").forEach(j=>j.addEventListener("click",z));let N=(j,F)=>{let _=b.elements[j],X=b.querySelector(`[data-err=${j}]`);F?(_.setAttribute("aria-invalid","true"),X.textContent=F):(_.removeAttribute("aria-invalid"),X.textContent="")};b.addEventListener("submit",async j=>{if(j.preventDefault(),v)return;let F={name:b.elements.name.value.trim(),email:b.elements.email.value.trim(),use:b.elements.use.value.trim()};if(N("name",F.name?"":"Please add your name."),N("email",Aa(F.email)?"":"Please enter a valid email address."),!F.name){b.elements.name.focus();return}if(!Aa(F.email)){b.elements.email.focus();return}if(!Yn){E.textContent="Requests are not open yet. You can write to hello@thelightorb.com.";return}v=!0,Y.disabled=!0,Y.setAttribute("aria-busy","true"),E.removeAttribute("role"),E.textContent="Sending\u2026";let _=!1,X="";try{let M=await fetch(Yn,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({product:i,productName:c==="price"?`${d} \u2014 price request`:d,variant:c==="price"?"price-request":r()||"",...F,key:$,elapsed:Math.round(performance.now()-s),website:b.elements.website.value,lang:(navigator.language||"en").slice(0,5)})}),L=await M.json().catch(()=>null);_=M.ok&&L?.ok===!0,X=_?"":M.status===429?"Too many requests for now \u2014 please try again in a while.":"Your request was not sent. Please try again, or write to hello@thelightorb.com."}catch{X="Your request was not sent \u2014 the connection failed. Please try again, or write to hello@thelightorb.com."}if(v=!1,Y.disabled=!1,Y.removeAttribute("aria-busy"),_){Xe("code_request",{product:i}),a?.sfx?.("confirm"),b.hidden=!0;let M=g.querySelector(".rc-done");M.hidden=!1,M.focus();return}E.textContent=X,E.setAttribute("role","alert"),Xe("code_request_failed",{product:i})}),g.showModal(),a?.sfx?.("open"),Xe("code_request_open",{product:i}),requestAnimationFrame(()=>b.elements.name.focus())};if(e.querySelectorAll("[data-request-code]").forEach(p=>p.addEventListener("click",()=>l(p))),t){let p=e.querySelector("[data-request-code]");p&&setTimeout(()=>l(p),80)}}var Vn=`
/* \u2500\u2500 Request code (request-code.js) \u2500\u2500 */
.rc{width:min(440px,calc(100vw - 32px));max-height:calc(100svh - 32px);padding:0;border:0;border-radius:24px;color:var(--ink);overflow:auto;
  background:linear-gradient(180deg,rgba(255,255,255,.94),rgba(250,250,249,.9));box-shadow:inset 0 1px 0 #fff,inset 0 0 0 .5px rgba(38,40,39,.14),0 30px 60px -30px rgba(38,40,39,.5)}
.rc::backdrop{background:rgba(246,246,244,.62);-webkit-backdrop-filter:blur(3px);backdrop-filter:blur(3px)}
.rc[open]{animation:rc-in .5s cubic-bezier(.2,.75,.15,1)}
@keyframes rc-in{from{opacity:0;transform:translateY(10px) scale(.985)}}
.rc-f,.rc-done{display:grid;gap:14px;padding:clamp(22px,4vw,32px);position:relative;outline:none}
.rc [hidden]{display:none}
.rc{font-family:var(--font);-webkit-font-smoothing:antialiased}.rc a{color:var(--ink);text-underline-offset:3px}
.rc h2{margin:0;font:250 26px/1.15 var(--font);letter-spacing:-.015em}
.rc .kicker{margin:0}
.rc-l,.rc-done>p:not(.kicker){margin:0 0 4px;color:var(--muted);font-size:14.5px;line-height:1.55}
.rc .fl{display:grid;gap:6px}.rc .fl>span{font:500 13px/1.3 var(--font)}.rc .fl small{font-weight:400;color:var(--faint);margin-left:6px}
.rc .gi{width:100%;box-sizing:border-box;font-size:15px}.rc textarea.gi{height:auto;min-height:78px;padding:10px 12px;line-height:1.5;resize:vertical}
.rc .gi[aria-invalid]{box-shadow:inset 0 0 0 1.5px #9b4a3f}
.rc-x{position:absolute;top:14px;right:14px;width:36px;padding:0}
.rc-x svg{width:14px;height:14px;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round}
.rc-hp{position:absolute;left:-9999px;width:1px;height:1px;overflow:hidden}
.rc-send{display:flex;flex-wrap:wrap;align-items:center;gap:10px 16px;margin-top:4px}
.rc-s{margin:0;font-size:13px;color:var(--muted);flex:1;min-width:150px}.rc-s[role=alert]{color:#9b4a3f}
.rc .note{margin:0;font-size:12.5px;color:var(--faint)}
html[data-theme=dark] .rc{background:linear-gradient(180deg,rgba(28,30,29,.96),rgba(18,20,19,.95));box-shadow:inset 0 1px 0 rgba(255,255,255,.12),inset 0 0 0 .5px rgba(255,255,255,.1),0 30px 60px -30px #000}
html[data-theme=dark] .rc::backdrop{background:rgba(8,9,9,.6)}
@media (prefers-reduced-motion:reduce){.rc[open]{animation:none}}
`;var Gn=No?No.replace(/\/waitlist$/,"/studio-waitlist"):"",qd=!0,Dr=()=>qd||/[?&]list=1\b/.test(location.search),Ad=0,Cd=e=>String(e).replace(/[&<>"]/g,a=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[a]),Qo=e=>`<div class="sl-done" tabindex="-1" role="status"><p class="sl-h sl-h3">You\u2019re on the list.</p>
  <p class="sl-l">We\u2019ll email you${e?` at <b>${Cd(e)}</b>`:""} when Studio opens. That is the only email this list sends.</p>
  <p class="sl-out">Changed your mind? Every email from this list has a <b>Leave the list</b> link: one click and your address is removed.</p></div>`;function Fr({tone:e="light",heading:a=!0,soon:r=!1}={}){let t=`sl-${++Ad}`,l=dn();return l?`<section class="sl sl-${e}" aria-labelledby="${t}-h" data-studio-list>
    ${r?`<h2 class="sl-h sl-h3 sl-sr" id="${t}-h">Studio list</h2>`:a?`<p class="sl-k">Studio</p><h2 class="sl-h" id="${t}-h">Something new is taking shape.</h2>`:`<h3 class="sl-h sl-h3" id="${t}-h">Studio</h3>`}
    ${Qo(l.email)}
  </section>`:`<section class="sl sl-${e}" aria-labelledby="${t}-h" data-studio-list>
    ${r?`<h2 class="sl-h sl-h3" id="${t}-h">Be the first to know when Studio opens.</h2>`:a?`<p class="sl-k">Studio</p><h2 class="sl-h" id="${t}-h">Something new is taking shape.</h2>`:`<h3 class="sl-h sl-h3" id="${t}-h">Studio</h3>`}
    ${r?"":'<p class="sl-l">Be the first to know when Studio opens.</p>'}
    <form class="sl-f" novalidate>
      <label class="sl-fl" for="${t}-e"><span class="sl-sr">Email address</span></label>
      <div class="sl-row"><input class="gi"${Dr()?"":" disabled"} id="${t}-e" name="email" type="email" autocomplete="email" inputmode="email" maxlength="254" placeholder="you@example.com" required aria-describedby="${t}-c ${t}-m">
        <button class="gb${e==="dark"?" crystal":" primary"}" type="submit"${Dr()?"":" disabled"}><span>Notify me</span></button></div>
      <label class="sl-c" id="${t}-c"><input type="checkbox" name="consent" required${Dr()?"":" disabled"}> <span>Yes, email me when Studio opens. Sent by Carla Tres (The Light Orb); your address is used only for this, kept apart from every other list, and every email has a link to leave. <a href="#/privacy">Privacy</a></span></label>
      <label class="sl-hp" aria-hidden="true">Website<input name="website" tabindex="-1" autocomplete="off"></label>
      <p class="sl-m" id="${t}-m" role="status" aria-live="polite">${Dr()?"":"Sign-up opens soon \u2014 nothing typed here is sent yet."}</p>
    </form>
  </section>`}function mr(e,{sfx:a=()=>{}}={}){e.querySelector("[data-studio-list] form")&&pn().then(r=>{r&&e.querySelectorAll("[data-studio-list] form").forEach(t=>{t.closest("[data-studio-list]").querySelector(".sl-l")?.remove(),t.outerHTML=Qo(r.email)})}),e.querySelectorAll("[data-studio-list] form").forEach(r=>r.addEventListener("submit",async t=>{t.preventDefault();let l=r.elements.email,p=r.elements.consent,i=r.querySelector("[type=submit]"),d=r.querySelector(".sl-m"),c=l.value.trim();d.removeAttribute("data-err");let f=($,v)=>{d.textContent=$,d.dataset.err="",v?.focus(),v&&v.setAttribute("aria-invalid","true")};if(l.removeAttribute("aria-invalid"),p.removeAttribute("aria-invalid"),!Aa(c))return f("Please enter a valid email address.",l);if(!p.checked)return f("Please tick the box so I know you\u2019d like that one email.",p);if(!Gn||!Dr())return f("The list is not open yet. Nothing was sent.");i.disabled=!0,i.setAttribute("aria-busy","true"),d.textContent="";let g=!1,b=0;try{let $=await fetch(Gn,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({email:c,consent:!0,website:r.elements.website.value,lang:(navigator.language||"en").slice(0,5)})});b=$.status,g=$.ok&&(await $.json().catch(()=>null))?.ok===!0}catch{}if(i.disabled=!1,i.removeAttribute("aria-busy"),!g)return f(b===429?"Too many tries \u2014 please wait a little and try again.":"That did not go through, so you are not on the list yet. Please try again in a moment.");Xe("studio_list_join"),a("confirm"),cn(c);let E=r.closest("[data-studio-list]"),Y=document.createElement("div");Y.innerHTML=Qo(c);let s=Y.firstElementChild;E.querySelector(".sl-l")?.remove(),r.replaceWith(s),s.focus({preventScroll:!0})}))}var Xn=()=>`<section class="ss" aria-labelledby="ss-h">
  <div class="ss-in">
    <p class="ss-k">Studio</p>
    <h1 class="ss-h" id="ss-h">Coming soon.</h1>
    <p class="ss-l">A creative space to explore, experiment and bring digital ideas to life.</p>
    <p class="ss-n">Studio is not open yet. <a href="#/products">Browse the products</a> in the meantime.</p>
    <div class="ss-f glass">${Fr({soon:!0})}</div>
  </div>
</section>`,Kn=`
/* \u2500\u2500 Studio \xB7 Coming soon (studioSoonHTML) \u2500\u2500 */
.ss{min-height:calc(100svh - 120px);display:grid;place-items:center;padding:clamp(96px,14vh,150px) 16px 64px;box-sizing:border-box}
.ss-in{width:100%;max-width:560px;display:grid;gap:14px;text-align:left}
.ss-k{margin:0;font:500 11px/1 var(--font);letter-spacing:.18em;text-transform:uppercase;color:var(--faint)}
.ss-h{margin:0;font:250 clamp(40px,6vw,64px)/1.02 var(--font);letter-spacing:-.025em;color:var(--ink)}
.ss-l{margin:0;font-size:clamp(16px,1.6vw,18px);line-height:1.5;color:var(--muted);max-width:30em}
.ss-n{margin:0;font-size:13.5px;color:var(--faint)}.ss-n a{color:inherit}
.ss-f{margin-top:18px;padding:clamp(20px,3vw,28px);border-radius:22px}
.ss-f .sl{max-width:none}
/* \u2500\u2500 Studio Membership launch list (studio-list.js) \u2500\u2500 */
.sl{display:grid;gap:10px;max-width:520px}
.sl-k{margin:0;font:500 11px/1 var(--font);letter-spacing:.16em;text-transform:uppercase;color:var(--faint)}
.sl-h{margin:0;font:250 clamp(24px,2.6vw,34px)/1.15 var(--font);letter-spacing:-.015em}
.sl-h3{font:400 15px/1.3 var(--font);letter-spacing:0}
.sl-l{margin:0;color:var(--muted);font-size:14.5px;line-height:1.55}
.sl-f{display:grid;gap:10px;margin-top:6px}
.sl-sr,.sl-fl{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
.sl-row{display:flex;flex-wrap:wrap;gap:10px}.sl-row .gi{flex:1 1 200px;min-width:0;font-size:15px}
.sl-c{display:flex;gap:10px;align-items:flex-start;font-size:12.5px;line-height:1.5;color:var(--muted);cursor:pointer}
.sl-c input{margin:2px 0 0;width:16px;height:16px;flex:none;accent-color:#262827}
.sl-c input:focus-visible{outline:2px solid currentColor;outline-offset:2px}
.sl-c input[aria-invalid]{outline:1.5px solid #a50d2f;outline-offset:2px}
.sl-hp{position:absolute;left:-9999px;width:1px;height:1px;overflow:hidden}
.sl-m{margin:0;font-size:13px;color:var(--muted);min-height:1em}.sl-m[data-err]{color:#a50d2f}
.sl-out{margin:6px 0 0;font-size:12.5px;line-height:1.5;color:var(--faint)}.sl-dark .sl-out{color:var(--dark-muted,#a4a8a5)}
.sl-done{display:grid;gap:4px;outline:none;animation:sl-in .6s cubic-bezier(.2,.75,.15,1)}
@keyframes sl-in{from{opacity:0;transform:translateY(6px)}}
.memb-sl{padding:clamp(22px,4vw,36px);border-radius:24px;margin:0 0 36px;max-width:640px}
/* in Studio's dark canvas */
.sl-dark{color:var(--dark-ink,#eceeeb);gap:8px;padding:16px 0 4px;border-top:1px solid rgba(255,255,255,.08);margin-top:16px}
.sl-dark .sl-l,.sl-dark .sl-c{color:var(--dark-muted,#a4a8a5)}.sl-dark .sl-c a{color:inherit}
.sl-dark .sl-c input{accent-color:#eceeeb}
.sl-dark .sl-m{color:var(--dark-muted,#a4a8a5)}.sl-dark .sl-m[data-err]{color:#e0a397}
.sl-dark .sl-row .gb{height:40px;font-size:13px;flex:1 1 auto}
/* above the light layers (system.css), which otherwise reach into Studio's panel */
html body .sl.sl-dark .gb.crystal{color:#f4f5f3;background:linear-gradient(180deg,rgba(255,255,255,.2),rgba(255,255,255,.04) 50%,rgba(255,255,255,.12));-webkit-backdrop-filter:none;backdrop-filter:none;
  box-shadow:inset 0 1px 0 rgba(255,255,255,.5),inset 0 0 0 .5px rgba(255,255,255,.26),inset 0 -8px 10px -8px rgba(255,255,255,.16),0 10px 20px -10px rgba(0,0,0,.7)}
html body .sl.sl-dark .gb.crystal:hover{background:linear-gradient(180deg,rgba(255,255,255,.26),rgba(255,255,255,.06) 50%,rgba(255,255,255,.16))}
.sl-dark .gi{background:rgba(255,255,255,.05);color:var(--dark-ink,#eceeeb);box-shadow:inset 0 0 0 1px rgba(255,255,255,.14)}
.sl-dark .gi::placeholder{color:rgba(236,238,235,.4)}
html[data-theme=dark] .sl-m[data-err]{color:#e0a397}
@media (prefers-reduced-motion:reduce){.sl-done{animation:none}}
`;var Ft=null,sa=null,fr=null,Br=0,zd=performance.now()/1e3,qt={exposure:1,target:1,impacts:[null,null],next:0,strength:1,scale:90,horizon:.27,lamp:.9,orb:null};function mo(e){if(!sa){sa=document.createElement("canvas"),sa.className="world-preview",sa.setAttribute("aria-hidden","true"),sa.style.cssText="position:absolute;inset:0;width:100%;height:100%;display:block;border-radius:inherit";try{Ft=Ni(sa)}catch{Ft=null}}return Ft&&(fr=e,e.prepend(sa),Zo(),jd()),sa}function Nr(){cancelAnimationFrame(Br),Br=0,sa?.remove(),fr=null}function Zo(){if(!fr||!Ft)return;let e=fr.getBoundingClientRect();Ft.resize(Math.max(2,e.width),Math.max(2,e.height),Math.min(devicePixelRatio||1,1.5))}addEventListener("resize",Zo);var ft={state:qt,setExposure(e,a=!1){qt.target=e,a&&(qt.exposure=e)},impact(e,a,r=qt.strength){let t=qt.next++%2;qt.impacts[t]={x:e,y:a,at:performance.now()/1e3,strength:r}},set(e){Object.assign(qt,e)},setOrb(e){qt.orb=e},get canvas(){return sa}};function jd(){cancelAnimationFrame(Br);let e=()=>{if(!fr||!Ft)return;let a=performance.now()/1e3,r=fr.getBoundingClientRect();Math.abs(r.width-sa.width/Ft.ratio)>2&&Zo(),qt.exposure+=(qt.target-qt.exposure)*.05;let t=r.height,l=qt.orb;Ft.setHorizon(qt.horizon),Ft.setExposure(qt.exposure),Ft.setNightGain(1),l?(Ft.setOrb(l.x,l.y,l.d),Ft.setLamp(l.x,l.y,l.d*3,qt.lamp*(1-qt.exposure)),Ft.setReveal(l.x,l.y,Math.hypot(r.width,t),qt.exposure*60)):(Ft.setReveal(0,0,1,0),Ft.setLamp(0,0,1,0)),qt.impacts.forEach((p,i)=>Ft.setImpact(i,p?.x??0,p?.y??0,p?a-p.at:-1,p?.strength??0,qt.scale)),Ft.render(a-zd),Br=requestAnimationFrame(e)};Br=requestAnimationFrame(e)}var Jn=`
.sx,.sx-modal{--sx-bg:#0b0c0c;--sx-p:#111313;--sx-p2:#151717;--sx-f:#0d0e0e;--sx-l:rgba(255,255,255,.075);--sx-l2:rgba(255,255,255,.12);--sx-ink:#e8eae8;--sx-m:#8b918e;--sx-m2:#5f6563;--sx-hi:#f4f5f3}
.sx{position:fixed;left:0;right:0;bottom:0;top:var(--sx-top,72px);display:grid;grid-template-columns:48px minmax(0,1fr) 316px;grid-template-rows:44px minmax(0,1fr);
  background:var(--sx-bg);color:var(--sx-ink);font:400 12px/1.35 var(--font);-webkit-font-smoothing:antialiased;border-top:1px solid var(--sx-l)}
body.sx-on{background:#0b0c0c}
body.sx-on .lo{background:#0b0c0c}
.sx button{font:inherit}
.sx :focus-visible{outline:1.5px solid rgba(236,238,235,.75);outline-offset:-1.5px}
/* top bar */
.sx-top{grid-column:1/-1;display:flex;align-items:center;gap:6px;padding:0 8px 0 10px;border-bottom:1px solid var(--sx-l);background:linear-gradient(180deg,#141616,#101212);min-width:0}
.sx-doc{display:flex;align-items:center;gap:6px;min-width:0}
.sx-name{all:unset;box-sizing:border-box;width:190px;max-width:28vw;height:28px;padding:0 8px;border-radius:7px;font:500 13px/28px var(--font);color:var(--sx-ink);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.sx-name:hover{box-shadow:inset 0 0 0 1px var(--sx-l2)}.sx-name:focus{box-shadow:inset 0 0 0 1px rgba(236,238,235,.5);background:rgba(0,0,0,.3)}
.sx-dirty{width:6px;height:6px;border-radius:50%;background:var(--sx-m2);flex:none}.sx-dirty.on{background:#d9b26a}
.sx-sel{height:28px;max-width:170px;padding:0 24px 0 9px;border:0;border-radius:7px;font:400 12px var(--font);color:var(--sx-ink);background:rgba(255,255,255,.05) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='9' height='6' fill='none' stroke='%23aab0ad' stroke-width='1.3'%3E%3Cpath d='M1 1l3.5 3.5L8 1'/%3E%3C/svg%3E") no-repeat right 8px center;box-shadow:inset 0 0 0 1px var(--sx-l);-webkit-appearance:none;appearance:none;cursor:pointer}
.sx-sel:hover{background-color:rgba(255,255,255,.08)}
.sx-sel option{background:#151717;color:#e8eae8}
.sx-sep{width:1px;height:20px;background:var(--sx-l2);margin:0 4px;flex:none}
.sx-sp{flex:1}
.sx-ib{display:inline-grid;place-items:center;width:30px;height:30px;padding:0;border:0;border-radius:7px;background:none;color:#c9cdcb;cursor:pointer;position:relative;flex:none}
.sx-ib:hover{background:rgba(255,255,255,.07);color:var(--sx-hi)}
.sx-ib[disabled]{opacity:.32;cursor:default;background:none}
.sx-ib svg{width:16px;height:16px;stroke:currentColor;fill:none;stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round}
.sx-ib[aria-pressed=true]{background:rgba(255,255,255,.12);color:var(--sx-hi);box-shadow:inset 0 1px 0 rgba(255,255,255,.1),inset 0 0 0 1px rgba(255,255,255,.06)}
.sx-tb{height:28px;padding:0 11px;border:0;border-radius:7px;color:var(--sx-ink);cursor:pointer;white-space:nowrap;flex:none;
  background:linear-gradient(180deg,rgba(255,255,255,.1),rgba(255,255,255,.03) 60%,rgba(255,255,255,.06));box-shadow:inset 0 1px 0 rgba(255,255,255,.13),inset 0 0 0 1px rgba(255,255,255,.07)}
.sx-tb:hover{background:linear-gradient(180deg,rgba(255,255,255,.15),rgba(255,255,255,.05) 60%,rgba(255,255,255,.09))}
.sx-tb.pri{color:#121414;background:linear-gradient(180deg,#f7f8f6,#dadedb);box-shadow:inset 0 1px 0 #fff,0 0 0 1px rgba(0,0,0,.4)}
.sx-tb.pri:hover{background:linear-gradient(180deg,#fff,#e6e9e6)}
/* tooltips */
[data-tip]{position:relative}
[data-tip]:hover::after,[data-tip]:focus-visible::after{content:attr(data-tip);position:absolute;z-index:40;left:50%;top:calc(100% + 6px);transform:translateX(-50%);white-space:nowrap;padding:5px 8px;border-radius:6px;
  font:400 11px/1.2 var(--font);color:#e8eae8;background:#1c1f1e;box-shadow:0 0 0 1px rgba(255,255,255,.08),0 8px 18px -6px rgba(0,0,0,.8);pointer-events:none}
.sx-rail [data-tip]:hover::after,.sx-rail [data-tip]:focus-visible::after{left:calc(100% + 8px);top:50%;transform:translateY(-50%)}
/* rail */
.sx-rail{display:flex;flex-direction:column;align-items:center;gap:4px;padding:8px 0;border-right:1px solid var(--sx-l);background:var(--sx-p)}
.sx-rail hr{width:22px;border:0;border-top:1px solid var(--sx-l2);margin:4px 0}
/* canvas */
.sx-cv{position:relative;overflow:hidden;background:radial-gradient(70% 60% at 50% 46%,#131515,#0b0c0c 70%);touch-action:none;outline:none}
.sx-cv.t-orbit{cursor:grab}.sx-cv.t-light{cursor:crosshair}.sx-cv.t-zoom{cursor:zoom-in}.sx-cv.grab{cursor:grabbing}
.sx-cv.checker .sx-stage{background:repeating-conic-gradient(#161818 0 25%,#0f1111 0 50%) 0 0/16px 16px}
.sx-stage{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);border-radius:4px}
.sx-stage .sph-c{position:absolute;inset:0;width:100%;height:100%;display:block}
.sx-frame{position:absolute;inset:0;border-radius:4px;box-shadow:0 0 0 1px rgba(255,255,255,.06);pointer-events:none}
.sx-hud{position:absolute;left:10px;bottom:10px;display:flex;gap:6px;align-items:center;font:400 11px var(--mono);color:var(--sx-m);pointer-events:none}
.sx-hud b{font-weight:400;color:#c9cdcb;padding:3px 6px;border-radius:5px;background:rgba(0,0,0,.45);box-shadow:inset 0 0 0 1px var(--sx-l)}
.sx-zoom{position:absolute;right:10px;bottom:10px;display:flex;gap:2px;padding:2px;border-radius:8px;background:rgba(17,19,19,.85);box-shadow:inset 0 0 0 1px var(--sx-l)}
.sx-zoom .sx-ib{width:26px;height:26px}
.sx-cv .st-screen,.sx-cv .st-cap,.sx-cv .st-kit{position:fixed}
/* inspector */
.sx-ins{display:flex;flex-direction:column;min-height:0;border-left:1px solid var(--sx-l);background:var(--sx-p)}
.sx-tabs{display:flex;gap:2px;padding:6px 8px;border-bottom:1px solid var(--sx-l);flex:none;overflow-x:auto;scrollbar-width:none}
.sx-tab{height:26px;padding:0 10px;border:0;border-radius:6px;background:none;color:var(--sx-m);cursor:pointer;white-space:nowrap;font:500 11.5px var(--font)}
.sx-tab:hover{color:var(--sx-ink)}
.sx-tab[aria-selected=true]{color:var(--sx-hi);background:rgba(255,255,255,.08);box-shadow:inset 0 1px 0 rgba(255,255,255,.08)}
.sx-chips{display:none}
.sx-body{flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;scrollbar-width:thin;scrollbar-color:rgba(255,255,255,.14) transparent}
.sx-sec{border-bottom:1px solid var(--sx-l)}
.sx-sh{all:unset;box-sizing:border-box;display:flex;align-items:center;gap:8px;width:100%;height:32px;padding:0 12px;cursor:pointer;font:600 10px/1 var(--font);letter-spacing:.09em;text-transform:uppercase;color:#aeb4b1}
.sx-sh:hover{color:var(--sx-hi);background:rgba(255,255,255,.02)}
.sx-sh svg{width:9px;height:9px;stroke:currentColor;fill:none;stroke-width:1.6;transition:transform .16s}
.sx-sh[aria-expanded=false] svg{transform:rotate(-90deg)}
.sx-sh .n{margin-left:auto;font:400 10px var(--mono);letter-spacing:0;text-transform:none;color:var(--sx-m2)}
.sx-rows{padding:2px 12px 10px;display:grid;gap:2px}
.sx-row{display:grid;grid-template-columns:92px minmax(0,1fr) 58px;gap:8px;align-items:center;min-height:26px}
.sx-row.full{grid-template-columns:92px minmax(0,1fr)}
.sx-row.one{grid-template-columns:1fr}
.sx-lab{color:#b9bebb;font-size:11.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;user-select:none;-webkit-user-select:none}
.sx-lab[data-scrub]{cursor:ew-resize}
.sx-lab[data-scrub]:hover{color:var(--sx-hi)}
.sx-lab.mod{color:var(--sx-hi)}
.sx-lab.mod::before{content:"";display:inline-block;width:4px;height:4px;border-radius:50%;background:#d9b26a;margin:0 5px 1px 0;vertical-align:middle}
.sx-rng{-webkit-appearance:none;appearance:none;width:100%;height:18px;margin:0;background:none;cursor:pointer;--p:50%}
.sx-rng::-webkit-slider-runnable-track{height:2px;border-radius:2px;background:linear-gradient(90deg,#cfd3d0 var(--p),rgba(255,255,255,.12) var(--p))}
.sx-rng::-moz-range-track{height:2px;background:rgba(255,255,255,.12)}
.sx-rng::-moz-range-progress{height:2px;background:#cfd3d0}
.sx-rng::-webkit-slider-thumb{-webkit-appearance:none;width:11px;height:11px;margin-top:-4.5px;border-radius:50%;background:#f1f2f0;box-shadow:0 0 0 1px rgba(0,0,0,.6),0 1px 3px rgba(0,0,0,.6)}
.sx-rng::-moz-range-thumb{width:11px;height:11px;border:0;border-radius:50%;background:#f1f2f0}
.sx-num{box-sizing:border-box;width:100%;height:22px;padding:0 5px;border:0;border-radius:5px;background:var(--sx-f);color:var(--sx-ink);font:400 11px var(--mono);text-align:right;box-shadow:inset 0 0 0 1px var(--sx-l);-moz-appearance:textfield}
.sx-num::-webkit-inner-spin-button,.sx-num::-webkit-outer-spin-button{-webkit-appearance:none;margin:0}
.sx-num:focus{outline:0;box-shadow:inset 0 0 0 1px rgba(236,238,235,.55)}
.sx-nw{position:relative}.sx-nw i{position:absolute;left:5px;top:50%;transform:translateY(-50%);font:normal 9.5px var(--mono);color:var(--sx-m2);pointer-events:none}
.sx-col{display:flex;gap:6px;align-items:center}
.sx-col input[type=color]{flex:none;width:26px;height:22px;padding:0;border:0;border-radius:5px;background:none;cursor:pointer}
.sx-col input[type=color]::-webkit-color-swatch-wrapper{padding:0}.sx-col input[type=color]::-webkit-color-swatch{border:0;border-radius:5px;box-shadow:inset 0 0 0 1px rgba(255,255,255,.15)}
.sx-col .sx-num{text-align:left;width:84px}
.sx-row .sx-sel{width:100%;max-width:none;height:24px}
.sx-seg{display:flex;gap:2px;padding:2px;border-radius:7px;background:var(--sx-f);box-shadow:inset 0 0 0 1px var(--sx-l)}
.sx-seg button{flex:1;height:20px;border:0;border-radius:5px;background:none;color:var(--sx-m);cursor:pointer;font:500 11px var(--font)}
.sx-seg button[aria-pressed=true]{color:var(--sx-hi);background:rgba(255,255,255,.1)}
.sx-acts{display:flex;flex-wrap:wrap;gap:6px;padding:4px 0 2px}
.sx-hint{color:var(--sx-m);font-size:11px;margin:2px 0 6px}
.sx-kbd{font:400 10px var(--mono);color:var(--sx-m);padding:1px 4px;border-radius:4px;box-shadow:inset 0 0 0 1px var(--sx-l2)}
/* designs */
.sx-pad{padding:12px}
.sx-h{margin:0 0 8px;font:600 10px/1 var(--font);letter-spacing:.09em;text-transform:uppercase;color:#aeb4b1}
.sx-ds{display:grid;gap:6px;margin-bottom:16px}
.sx-d{display:grid;grid-template-columns:44px minmax(0,1fr) auto;gap:8px;align-items:center;padding:6px;border-radius:8px;background:var(--sx-p2);box-shadow:inset 0 0 0 1px var(--sx-l)}
.sx-d.cur{box-shadow:inset 0 0 0 1px rgba(236,238,235,.4)}
.sx-d img,.sx-d .ph{width:44px;height:44px;border-radius:6px;object-fit:cover;background:#0b0c0c}
.sx-d input{all:unset;box-sizing:border-box;width:100%;padding:3px 5px;border-radius:5px;font:500 12px var(--font);color:var(--sx-ink)}
.sx-d input:focus{background:var(--sx-f);box-shadow:inset 0 0 0 1px rgba(236,238,235,.4)}
.sx-d small{display:block;padding:0 5px;color:var(--sx-m);font-size:10.5px}
.sx-d .ab{display:flex;gap:0}
.sx-d .sx-ib{width:26px;height:26px}
.sx-empty{color:var(--sx-m);margin:0 0 14px}
.sx-vers{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:4px}
.sx-ver{height:26px;padding:0 4px;border:0;border-radius:6px;background:var(--sx-p2);color:#c9cdcb;cursor:pointer;font:400 11px var(--font);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;box-shadow:inset 0 0 0 1px var(--sx-l)}
.sx-ver:hover{color:var(--sx-hi);background:#1b1e1d}.sx-ver[aria-pressed=true]{color:var(--sx-hi);box-shadow:inset 0 0 0 1px rgba(236,238,235,.45)}
.sx-ea{padding:12px}.sx-ea .fl span,.sx-ea .note{color:var(--sx-m)}.sx-ea .note a{color:var(--sx-ink)}.sx-ea .tl{color:var(--sx-ink)}.sx-ea .wl{margin-top:12px}.sx-ea textarea{width:100%;box-sizing:border-box;resize:vertical;min-height:64px}
.sx-ea .access{color:var(--sx-m);margin:0 0 12px}
/* export dialog */
.sx-modal{position:fixed;inset:0;z-index:60;display:grid;place-items:center;padding:16px;background:rgba(0,0,0,.6);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px)}
.sx-dlg{box-sizing:border-box;width:min(680px,100%);max-height:calc(100vh - 32px);max-height:calc(100svh - 32px);display:flex;flex-direction:column;border-radius:14px;color:var(--sx-ink);
  background:linear-gradient(180deg,#171a19,#111313);box-shadow:inset 0 1px 0 rgba(255,255,255,.08),0 0 0 1px rgba(255,255,255,.08),0 40px 90px -30px #000;font:400 12.5px/1.45 var(--font)}
.sx-dh{display:flex;align-items:center;gap:8px;padding:12px 12px 0 16px}
.sx-dh h2{margin:0;font:500 14px var(--font);flex:1}
.sx-dlg .sx-tabs{border:0;padding:10px 12px 0}
.sx-db{padding:10px 16px 16px;overflow:auto;min-height:0}
.sx-db p{margin:0 0 10px;color:#aeb4b1}
.sx-code{box-sizing:border-box;width:100%;height:190px;padding:10px 12px;border:0;border-radius:8px;resize:vertical;background:#0a0b0b;color:#d6dad7;font:400 11.5px/1.5 var(--mono);box-shadow:inset 0 0 0 1px var(--sx-l);white-space:pre;overflow:auto}
.sx-db .sx-acts{margin-top:10px}
.sx-prev{display:block;width:120px;height:120px;border-radius:8px;margin:0 0 10px;background:#0b0c0c;box-shadow:inset 0 0 0 1px var(--sx-l)}
/* mobile: canvas on top, inspector as a bottom sheet with tabs */
@media (max-width:820px){
  .sx{grid-template-columns:minmax(0,1fr);grid-template-rows:auto minmax(0,1fr) auto 50%}
  .sx-top{grid-column:1;flex-wrap:wrap;row-gap:4px;padding:6px 8px;overflow:hidden}
  .sx-name{width:auto;flex:1;max-width:none;min-width:80px}
  .sx-doc{flex:1 1 100%}
  .sx-top .sx-sel{flex:1;min-width:0;max-width:none}
  .sx-top .sx-sp,.sx-top .hide-m{display:none}
  .sx-rail{grid-row:3;flex-direction:row;justify-content:center;border:0;border-top:1px solid var(--sx-l);padding:4px 8px;gap:2px;overflow-x:auto}
  .sx-rail hr{width:1px;height:18px;border:0;border-left:1px solid var(--sx-l2);margin:0 4px}
  .sx-rail [data-tip]:hover::after{display:none}
  .sx-cv{grid-row:2;grid-column:1}
  .sx-ins{grid-row:4;border:0;border-top:1px solid var(--sx-l2);border-radius:14px 14px 0 0;box-shadow:0 -18px 40px -20px #000}
  .sx-ins::before{content:"";display:block;width:36px;height:4px;border-radius:4px;background:rgba(255,255,255,.18);margin:6px auto 0}
  .sx-chips{display:flex;gap:4px;padding:6px 8px;overflow-x:auto;scrollbar-width:none;border-bottom:1px solid var(--sx-l)}
  .sx-chips button{flex:none;height:26px;padding:0 10px;border:0;border-radius:999px;background:var(--sx-p2);color:var(--sx-m);font:500 11.5px var(--font);box-shadow:inset 0 0 0 1px var(--sx-l)}
  .sx-chips button[aria-pressed=true]{color:#121414;background:#e8eae8}
  .sx-sec.m-off{display:none}
  .sx-sh{pointer-events:none}.sx-sh svg{display:none}
  .sx-rows[hidden]{display:grid!important}
  .sx-row{grid-template-columns:86px minmax(0,1fr) 56px;min-height:32px}
  .sx-rng{height:28px}
  .sx-hud{display:none}
  [data-tip]:hover::after{display:none}
}
/* depth pass (owner 2026-10-14): no box around the Orb; a deep studio space with a light pool, floor and vignette */
.sx-cv{background:radial-gradient(60% 55% at 50% 44%,#1a1d1c 0,#0e100f 55%,#060707 100%)}
.sx-frame{display:none}
.sx-cv.checker .sx-frame{display:block}
.sx-stage{border-radius:50%}
.sx-cv.checker .sx-stage{border-radius:4px}
.sx-pool,.sx-floor,.sx-vig{position:absolute;pointer-events:none}
.sx-pool{left:50%;top:46%;width:min(92%,92vh);aspect-ratio:1;transform:translate(-50%,-50%);border-radius:50%;background:radial-gradient(closest-side,rgba(226,232,229,.16),rgba(200,208,205,.06) 55%,transparent)}
.sx-floor{left:50%;top:calc(50% + min(26vh,24vw));width:min(62%,60vh);height:min(7%,7vh);transform:translate(-50%,-50%);border-radius:50%;background:radial-gradient(closest-side,rgba(0,0,0,.75),rgba(0,0,0,.3) 60%,transparent),radial-gradient(closest-side,rgba(235,240,238,.1),transparent);filter:blur(2px)}
.sx-floor::after{content:"";position:absolute;left:15%;right:15%;top:-30%;height:100%;border-radius:50%;background:radial-gradient(closest-side,rgba(240,244,242,.12),transparent)}
.sx-vig{inset:0;background:radial-gradient(120% 90% at 50% 45%,transparent 55%,rgba(0,0,0,.55))}
.sx-cv.checker .sx-pool,.sx-cv.checker .sx-floor,.sx-cv.checker .sx-vig{display:none}
.sx-hud,.sx-zoom{z-index:2}
.sx-zoom{background:none;box-shadow:none;opacity:.55;transition:opacity .2s}
.sx-zoom:hover,.sx-zoom:focus-within{opacity:1}
.sx-top{position:relative;z-index:3;box-shadow:0 10px 24px -14px #000}
.sx-rail{position:relative;z-index:2;box-shadow:8px 0 24px -16px #000}
.sx-ins{position:relative;z-index:2;background:linear-gradient(180deg,#141616,#101212);box-shadow:-14px 0 34px -18px #000,inset 1px 0 0 rgba(255,255,255,.03)}
.sx-sec{background:linear-gradient(180deg,rgba(255,255,255,.012),transparent)}
/* glass read on black: deeper core, brighter rim, a soft specular (viewport only; exports are untouched) */
.sx-cv:not(.checker) .sx-stage .sph-c{filter:contrast(1.32) brightness(.9)}
.sx-cv:not(.checker) .sx-stage::before,.sx-cv:not(.checker) .sx-stage::after{content:"";position:absolute;inset:11.5%;border-radius:50%;pointer-events:none;mix-blend-mode:screen}
.sx-cv:not(.checker) .sx-stage::before{background:radial-gradient(22% 15% at 34% 24%,rgba(255,255,255,.55),rgba(255,255,255,.12) 60%,transparent),radial-gradient(30% 10% at 58% 88%,rgba(236,242,240,.22),transparent)}
.sx-cv:not(.checker) .sx-stage::after{background:radial-gradient(circle,transparent 60%,rgba(230,238,236,.05) 66%,rgba(255,255,255,.28) 70.6%,transparent 71%)}
.sx-stage[hidden]{display:none}
.sx-more,.sx-grab{display:none}
@media (max-width:820px){
  .sx{grid-template-rows:auto minmax(0,1fr) auto auto}
  .sx-top{flex-wrap:nowrap;padding:5px 6px;gap:2px}
  .sx-doc{flex:1 1 auto;min-width:0}
  .sx-doc .sx-sel,.sx-top [data-resetall]{display:none}
  .sx-more{display:inline-grid}
  .sx.more-open .sx-top{flex-wrap:wrap}
  .sx.more-open .sx-doc{flex:1 1 100%;order:9;flex-wrap:wrap;padding-top:4px}
  .sx.more-open .sx-doc .sx-sel,.sx.more-open .sx-top [data-resetall]{display:inline-block}
  .sx.more-open .sx-top [data-resetall]{display:inline-grid}
  .sx-name{min-width:60px}
  .sx-tb{padding:0 9px}
  .sx-cv{grid-row:2;grid-column:1}
  .sx-rail{grid-row:2;grid-column:1;align-self:start;justify-self:start;flex-direction:column;margin:10px;padding:4px;border:0;border-radius:12px;gap:2px;overflow:visible;z-index:3;
    background:rgba(18,20,20,.62);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);box-shadow:inset 0 0 0 1px rgba(255,255,255,.07),0 10px 26px -12px #000}
  .sx-rail hr{width:18px;height:0;border:0;border-top:1px solid var(--sx-l2);margin:2px 0}
  .sx-rail .sx-ib{width:36px;height:36px}
  .sx-zoom{opacity:.7}.sx-zoom .sx-ib{width:36px;height:36px}
  .sx-pool{width:min(96%,70vh)}
  .sx-floor{top:calc(50% + min(22vh,34vw));width:70%}
  .sx-grab{display:grid;place-items:center;grid-row:3;grid-column:1;height:22px;border:0;padding:0;margin-top:-12px;border-radius:16px 16px 0 0;z-index:4;cursor:grab;touch-action:none;
    background:linear-gradient(180deg,#191c1b,#141616);box-shadow:inset 0 1px 0 rgba(255,255,255,.08),0 -16px 36px -14px #000}
  .sx-grab i{width:38px;height:4px;border-radius:4px;background:rgba(255,255,255,.28)}
  .sx-ins{grid-row:4;height:min(46vh,46svh);border-radius:0;border:0;box-shadow:none;background:#141616;transition:height .28s cubic-bezier(.2,.8,.2,1)}
  .sx-ins::before{display:none}
  .sx.peek .sx-ins{height:auto}
  .sx.peek .sx-body{display:none}
  .sx-tab{height:34px;padding:0 13px;font-size:12.5px}
  .sx-chips button{height:32px;padding:0 13px}
  .sx-num{height:28px}
  .sx-rng::-webkit-slider-thumb{width:20px;height:20px;margin-top:-9px}
}
/* Touch screens have no hover: the design name always shows it can be renamed. */
@media (hover:none){.sx-name{box-shadow:inset 0 0 0 1px var(--sx-l2)}}
/* Clear on the real Orb: controls it does not have yet stay visible, dimmed. */
.sx-row.sx-off{display:none}
.sx-offn{margin:6px 0 2px;font-size:12px;line-height:1.4;color:rgba(255,255,255,.42)}

/* Touch workspace: controls remain reachable above a phone's home indicator. */
@media (max-width:820px){
  .sx{bottom:env(safe-area-inset-bottom,0px)}
  .sx:not(.peek) .sx-rail{flex-direction:row;max-width:calc(100% - 20px);box-sizing:border-box;overflow-x:auto;overflow-y:hidden;align-self:start}
  .sx:not(.peek) .sx-rail hr{width:0;height:18px;border:0;border-left:1px solid var(--sx-l2);margin:0 2px;flex:none}
  .sx-chips{flex-wrap:wrap;overflow:visible}
  .sx-chips button{min-height:40px}
  .sx-tab{min-height:40px}
  .sx-rng{height:40px;touch-action:none}
  .sx-row{min-height:44px}
  .sx-num,.sx-row .sx-sel{min-height:36px;font-size:16px}
  .sx-grab{min-height:40px}
  .sx-ib{min-width:40px;min-height:40px}
  .sx-name,.sx-tb{min-height:36px}
}

/* Short touch screens (from Codex 3472177, owner-approved): the tool rail stays inside the canvas
   and scrolls, so it never runs into the inspector, its tabs or the sound control. */
@media (max-width:820px) and (max-height:700px){
  .sx-rail{max-height:calc(100% - 32px);overflow-y:auto;scrollbar-width:none}   /* clear of the sheet handle's touch area */
}
.sx-k{flex-wrap:wrap;row-gap:4px}.sx-k button{flex:1 0 auto}
.sx-adv{justify-content:space-between;padding-top:2px}.sx-adv .sx-tb{font-size:11.5px}
.sx-lab[for]{cursor:ew-resize}
`;var br=e=>String(e).replace(/[&<>"]/g,a=>`&#${a.charCodeAt(0)};`),bo={orb:{is:"A real-time 3D sphere you can place in your own page. It is drawn live in the browser, not a video or image, and it answers the visitor\u2019s hand.",qualities:["Twenty-six versions: clear glass, liquid metal, porcelain, bloom, six premium colours, and glass holding a light, points of light, glitter or beads","Turns when dragged and keeps a slow motion of its own","A tap stirs whatever is inside","Respects reduced-motion settings"],use:["A hero centrepiece for a studio, product or portfolio home page","A quiet, tactile signature beside a headline","A brand object on a launch or coming-soon page"],custom:["Choose the version: material and what it holds inside","Size and placement are set by the element you mount it in","More detailed shaping (light, material, movement) is planned for Studio, which is not open yet"],tech:["An ES module built on Three.js r186 (WebGL 2)","Current Chrome, Safari, Edge and Firefox","Integration notes explain how to place it and choose a version"],limits:["Needs WebGL 2; on devices without it, show a still image instead","A 3D scene costs more battery than a static image on phones: one per page is the intended use"]},"orb-slider":{is:"A slide-to-confirm control: a glass capsule whose thumb is a small orb with its own slow inner light.",qualities:["A spring carries the orb home when released, or to the end to confirm","Sends a confirm event your page can listen for","Arrow keys, Enter, Home and End work as well as touch and mouse","Six glass materials"],use:["An \u201Center\u201D gesture for an intro or a gated page","A deliberate confirmation: book, send, unlock","A memorable call to action on a landing page"],custom:["Six materials, each a set of CSS variables you can edit","The label text is plain HTML","Colours and size follow ordinary CSS"],tech:["One self-contained HTML file per material: HTML, CSS variables and a few lines of plain JavaScript","No framework, no WebGL","Current Chrome, Safari, Edge and Firefox"],limits:["A slide gesture is slower than a click: use it where the pause is the point, not for everyday buttons"]},"crystal-controls":{is:"An interface kit of buttons, switches, fields, sliders, tabs, a select and a checkbox in glass, with a highlight that follows the pointer and presses that give like glass on a spring.",qualities:["Every state: default, hover, focus, pressed, selected, disabled and loading","Six materials: Clear, Smoke, Chrome, Porcelain, Gel and Bloom","Visible keyboard focus on every control"],use:["The controls of a product or booking page with a premium, tactile feel","Forms and settings panels that match a glass or light visual identity","A consistent button set across a whole site"],custom:["Each material is a set of CSS variables: change colour, depth and highlight","Mix materials on one page","Labels and icons are ordinary HTML"],tech:["One self-contained HTML file per material: plain CSS and a little JavaScript for the pointer light and slider spring","No framework; drops into any site or framework","Current Chrome, Safari, Edge and Firefox"],limits:["On touch screens the light gathers where your finger presses instead of following a cursor"]},"light-orb":{is:"The Orb this website is built around: one real light inside thick glass, rendered live, with its light in the visitor\u2019s hands.",qualities:["Drag inside the glass to place the light","Intensity, size, glow, colour temperature and surface roughness change the real renderer","No pre-rendered frames"],use:["A signature hero for a studio or brand site","An interactive object on an about or launch page","A calm, living background element beside text"],custom:["Light position, intensity, size, glow, colour temperature and roughness, with the controls on this page","Reset returns the original look"],tech:["The Orb module (ES module, Three.js r186, WebGL 2) with setLight() and a data-light attribute","A page with the five light controls that writes the line to paste","Current Chrome, Safari, Edge and Firefox"],limits:["Needs WebGL 2","Heavier than a static image: one per page is the intended use"]},"voice-orb":{is:"An Orb that behaves like a voice assistant\u2019s light: it shows when it is listening, when it hears you, when it is thinking and when it answers.",qualities:["Six clear states: idle, listening, hearing you, thinking, answering and microphone blocked","Follows low, mid and high voice bands separately, smoothed so it moves like a voice, not a meter","A pause of about 1.4 seconds ends your turn by itself; Esc stops","Tap, hold to talk, or hold Space","Sound is analysed in this tab only: never played back, recorded or sent"],use:["The visible face of your own voice assistant or chatbot","A listening indicator for a voice interface","A voice or audio product\u2019s landing page"],custom:["Your assistant drives the states with setState() and moves the light with speak(level)","onstate tells your page every change; onturn tells you when the speaker has finished"],tech:["The Orb module with listen(), stopListening(), speak(level), setState(), onstate, onturn and bindButton()","Web Audio band analysis in the browser; WebGL rendering","Needs microphone permission and a secure (https) page; works on iPhone Safari"],limits:["It does not understand words or answer by itself: speech recognition and replies come from your own assistant","Without microphone permission it stays at rest and says so","Needs WebGL 2"]},lens:{is:"A disc of thick optical glass that bends the page beneath it: it enlarges the centre, folds the edge with a trace of colour and leaves a point of focused light in its shadow.",qualities:["Moves with the pointer or by dragging","Real-time refraction of the image or type beneath it","Keyboard, touch and reduced-motion support"],use:["A product-detail magnifier","An exploratory hero over an image or typography","A playful focus effect on a portfolio"],custom:["Size and optical settings with the controls in this panel","Export your settings as a file"],tech:["A Web Component, <light-orb-lens>, and a React module","An offline demo page","Reads the settings file you export here"],limits:["It bends a picture of the content (an image or its own typography), not live HTML text under it"]},type:{is:"Lettering whose glyphs themselves stretch: grab any part of a letter and pull, strokes thin and lengthen, then snap back past rest and settle.",qualities:["Physical, spring-based motion","Your own word, typed in the panel","Keyboard, touch and reduced-motion support"],use:["A headline people want to touch on a studio or campaign site","An interactive logo moment","A playful 404 or coming-soon page"],custom:["The word and the motion settings, with the controls in this panel","Export your settings as a file"],tech:["A Web Component, <light-orb-lettering>, and a React module","An offline demo page","Reads the settings file you export here"],limits:["Best with short words: up to 14 characters here; the component also takes up to three short lines"]}},fo={orb:`<div data-light-orb data-variant="clear" style="width:360px;height:360px">
  <img data-light-orb-fallback src="stills/clear.jpg" alt="">
</div>
<script type="module" src="/orb.js"><\/script>`,"orb-slider":`<!-- From orb-slider-clear.html: the --cc-* variables, the style, the .cc-slide markup and the script -->
<script>
  document.querySelector('.cc-slide').addEventListener('confirm', () => { /* enter, book, send\u2026 */ });
<\/script>`,"crystal-controls":`<!-- From crystal-controls-clear.html: the --cc-* variables and the style, then -->
<button class="cc-glass cc-btn" type="button">Continue</button>
<button class="cc-glass cc-btn" type="button" aria-busy="true">Loading</button>`,"light-orb":`<div data-light-orb data-light='{"strength":0.95,"glow":0.55,"kelvin":3600}'
     style="width:420px;height:420px"></div>
<script type="module" src="/orb.js"><\/script>`,"voice-orb":`<div id="orb" style="width:360px;height:360px"></div>
<button id="talk" type="button">Talk</button>
<script type="module">
  import { mountOrb } from '/orb.js';
  const orb = mountOrb(document.querySelector('#orb'));
  orb.bindButton(document.querySelector('#talk'));  // tap, hold, Space; Esc stops
  orb.onstate = state => console.log(state);   // idle, listening, hearing, thinking\u2026
  orb.onturn = async () => {                    // the speaker paused: your assistant
    orb.setState('speaking'); orb.speak(0.6);   // answers, moving the light
    setTimeout(() => orb.setState('idle'), 1500);
  };
<\/script>`,lens:`<light-orb-lens src="/images/label.jpg" size="220" power="0.9"
  style="display:block;height:480px"></light-orb-lens>
<script type="module" src="/lens.js"><\/script>`,type:`<light-orb-lettering word="Hello" settings="/type-settings.json"
  style="display:block;height:320px"></light-orb-lettering>
<script type="module" src="/lettering.js"><\/script>`},Hr=e=>fo[e]?`<dt>Use it</dt><dd><pre class="use-c"><code>${br(fo[e])}</code></pre><span class="use-n">It comes with a working example and a README with every setting.</span></dd>`:"",Od=(e,a)=>fo[e]?`<article class="pi-s pi-use"><p class="pi-n">${String(a).padStart(2,"0")}</p><h2>Use it in your page</h2><pre><code>${br(fo[e])}</code></pre><p>You receive this, a working example and a README with every setting.</p></article>`:"",Qn=[["is","What it is"],["qualities","Qualities and features"],["use","In a real website"],["custom","Customisation"],["tech","Integration and technical details"],["limits","Demo and limitations"]],Id=e=>Array.isArray(e)?`<ul>${e.map(a=>`<li>${br(a)}</li>`).join("")}</ul>`:`<p>${br(e)}</p>`;function Zn(e,a){let r=bo[e];return r?`<section class="pi" id="pd-more" aria-label="About ${br(a)}">
    ${Qn.map(([t,l],p)=>`<article class="pi-s"><p class="pi-n">${String(p+1).padStart(2,"0")}</p><h2>${l}</h2>${Id(r[t])}</article>`).join("")}
    ${Od(e,Qn.length+1)}
    <aside class="pi-cta"><p>Want ${br(a)} at the heart of a website made for you?</p><a class="gb small primary" href="#/design">Start a custom web design project</a></aside>
  </section>`:""}var es=`
/* \u2500\u2500 Extended product information (product-info.js) \u2500\u2500 */
.pd-scroll{margin:clamp(36px,5vw,64px) 0 0;text-align:center}
/* "The full story" (owner 2026-11-10): a capsule with a round arrow that nudges downward */
.pd-scroll a{display:inline-flex;align-items:center;gap:14px;min-height:48px;padding:6px 6px 6px 22px;box-sizing:border-box;border-radius:999px;font:400 15px/1 var(--font);letter-spacing:.005em;color:var(--ink);text-decoration:none;
  background:color-mix(in srgb,var(--ink) 4%,transparent);box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--ink) 14%,transparent),0 14px 30px -22px rgba(0,0,0,.45);transition:background .25s,box-shadow .25s,transform .25s}
.pd-scroll a:hover{background:color-mix(in srgb,var(--ink) 8%,transparent);transform:translateY(-1px)}
.pd-scroll a:focus-visible{outline:2px solid var(--ink);outline-offset:3px}
.pd-scroll svg{box-sizing:border-box;width:36px;height:36px;padding:10px;border-radius:50%;background:var(--ink);color:var(--bg,#f3f3f1);fill:none;stroke:currentColor;stroke-width:2}
@media (prefers-reduced-motion:no-preference){.pd-scroll svg{animation:pd-nudge 2.2s cubic-bezier(.45,0,.55,1) infinite}@keyframes pd-nudge{0%,60%,100%{transform:none}30%{transform:translateY(3px)}}}
.pi{max-width:1080px;margin:0 auto;padding:clamp(40px,7vw,88px) 16px clamp(48px,8vw,96px);display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));gap:clamp(28px,4vw,48px) clamp(24px,4vw,56px);scroll-margin-top:84px}
.pi-s{border-top:1px solid var(--line, rgba(0,0,0,.12));padding-top:18px}
.pi-n{margin:0 0 10px;font:500 11px/1 var(--font);letter-spacing:.16em;color:var(--faint)}
.pi-s h2{margin:0 0 10px;font:400 clamp(19px,1.8vw,22px)/1.25 var(--font);letter-spacing:-.01em;color:var(--ink)}
.pi-s p,.pi-s li{margin:0;color:var(--muted);font-size:15px;line-height:1.6}
.pi-s ul{margin:0;padding-left:1.1em;display:grid;gap:6px}
.pi-use{grid-column:1/-1}
.facts .use-c{contain:inline-size;width:100%;margin:0 0 6px;padding:12px 14px;border-radius:12px;overflow-x:auto;max-width:100%;box-sizing:border-box;background:color-mix(in srgb,currentColor 7%,transparent);box-shadow:inset 0 0 0 1px color-mix(in srgb,currentColor 12%,transparent)}
.facts .use-c code{font:11.5px/1.55 ui-monospace,SFMono-Regular,Menlo,monospace;white-space:pre}
.facts .use-n{font-size:12.5px;opacity:.7}
.facts dt:has(+dd>.use-c),.facts dd:has(>.use-c){grid-column:1/-1}
.facts dd:has(>.use-c){margin-top:-4px}
.pi-use pre,.pi-c pre{contain:inline-size;margin:0 0 12px;padding:16px 18px;border-radius:14px;overflow-x:auto;background:color-mix(in srgb,var(--ink) 5%,transparent);box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--ink) 10%,transparent)}
.pi-use code,.pi-c code{font:12.5px/1.6 ui-monospace,SFMono-Regular,Menlo,monospace;color:var(--ink);white-space:pre}
.pi-cta{grid-column:1/-1;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:14px;padding:22px 0 0;border-top:1px solid var(--line, rgba(0,0,0,.12))}
.pi-cta p{margin:0;color:var(--ink);font-size:16px}
.pi-c{display:grid;gap:2px;margin-top:4px}
.pi-c details{border-top:1px solid rgba(0,0,0,.1);padding:10px 0}
.pi-c summary{cursor:pointer;font-size:13.5px;font-weight:500;min-height:28px;display:flex;align-items:center}
.pi-c p,.pi-c li{font-size:13px;line-height:1.55;margin:6px 0 0;opacity:.82}
.pi-c ul{margin:0;padding-left:1.1em}
`;var Pd=["idle","requesting","listening","hearing","thinking","speaking","error"],xo={onsetMs:70,hangMs:320,silenceMs:1400,waitMs:8e3,holdMs:280,thinkMaxMs:15e3},Rd=[[90,300],[300,2e3],[2e3,6e3]],Dd=[[.045,.24],[.03,.17],[.018,.11]],xr=(e,a=0,r=1)=>Math.max(a,Math.min(r,Number.isFinite(e)?e:0)),vr=(e,a,r,t)=>e+(a-e)*(1-Math.exp(-Math.max(0,r)/Math.max(.001,t)));function Fd(e,a,r){let t=a/r;return Rd.map(([l,p])=>{let i=Math.max(1,Math.floor(l/t)),d=Math.min(e.length-1,Math.ceil(p/t)),c=0,f=0;for(let g=i;g<=d;g++){let b=e[g];Number.isFinite(b)&&(c+=10**(b/10),f++)}return f?10*Math.log10(c/f+1e-12):-120})}function Bd(){let e=[-75,-80,-85],a=[0,0,0];return{level:a,step(r,t){for(let l=0;l<3;l++){let p=r[l];e[l]=p<e[l]?vr(e[l],p,t,.25):vr(e[l],p,t,6);let i=xr((p-e[l]-8)/40);a[l]=vr(a[l],i,t,Dd[l][i>a[l]?0:1]),a[l]<.002&&(a[l]=0)}return a},get voice(){return xr(a[0]*.3+a[1]*.5+a[2]*.2)}}}function Nd(e=xo){let a=!1,r=0,t=0,l=!1,p=0;return{get heard(){return l},reset(){a=l=!1,r=t=p=0},step(i,d){return p+=d,i>.1?(r+=d,t=0):i<.06&&(t+=d,r=0),!a&&r>=e.onsetMs?(a=l=!0,"voice"):a&&t>=e.hangMs?(a=!1,"pause"):!a&&l&&t>=e.silenceMs?(l=!1,p=0,"end"):!l&&p>=e.waitMs?"timeout":null}}}function Hd(e,{t:a=0,voice:r=0,bands:t=[0,0,0],said:l=0,reduced:p=!1}={}){let i=(d,c)=>p?0:Math.sin(a*2*Math.PI/d)*c;switch(e){case"requesting":return{speech:0,glow:.18+i(1.6,.06)};case"listening":return{speech:.05+i(2.4,.03),glow:.38+i(2.4,.08)};case"hearing":return{speech:xr((t[0]*.35+t[1]*.8+t[2]*.45)*(p?.55:1.15)),glow:.4+.45*xr(r*1.4)};case"thinking":return{speech:.14+i(.9,.07),glow:.26+i(1.8,.12)};case"speaking":return{speech:xr(l*(p?.6:1)),glow:.3+.35*l};case"error":return{speech:0,glow:-.3};default:return{speech:0,glow:0}}}function ts({orb:e,onstate:a=()=>{},onturn:r=null,wantsTurn:t=()=>!!r,reduced:l=globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches??!1,mediaDevices:p=globalThis.navigator?.mediaDevices,timing:i=xo,haptics:d=!0,onlevel:c=null}={}){let f={...xo,...i},g="idle",b="",E=0,Y=null,s=null,$=null,v=null,z=0,N=0,j=0,F=0,_=0,X=0,M=0,L=null,A=!1,W=Bd(),k=Nd(f),q=()=>performance.now();function U(u,C=""){if(!(u===g&&C===b)){if(g=u,b=C,E=q(),d&&(u==="listening"||u==="hearing"&&!l)&&e?.nudge?.(u==="listening"?.35:.15),d&&u==="listening")try{globalThis.navigator?.vibrate?.(8)}catch{}try{a(u,C)}catch(I){console.error(I)}oe()}}function ee(){Y?.getTracks().forEach(u=>{u.onended=null,u.stop()}),Y=null,$?.disconnect(),$=null,v=null,s?.suspend?.().catch?.(()=>{}),k.reset()}function oe(){!z&&!A&&(N=q(),z=requestAnimationFrame(J))}function J(){z=0;let u=q(),C=Math.min(1e3,u-N),I=Math.min(.1,C/1e3);if(N=u,$&&(g==="listening"||g==="hearing")){$.getFloatFrequencyData(v),W.step(Fd(v,s.sampleRate,$.fftSize),I);let ce=k.step(W.voice,C);ce==="voice"?U("hearing"):ce==="pause"?U("listening"):ce==="end"?be():ce==="timeout"&&H(),c?.(W.voice)}g==="thinking"&&u-E>f.thinkMaxMs&&U("idle"),X=vr(X,M,I,M>X?.04:.16);let B=Hd(g==="error"&&u-E>500?"idle":g,{t:u/1e3,voice:W.voice,bands:W.level,said:X,reduced:l});if(F=vr(F,B.speech,I,B.speech>F?.05:.18),_=vr(_,B.glow,I,l?.35:.22),e?.setSpeech?.(F<.002?0:F),L!=null&&e?.setEmission?.(Math.max(0,Math.min(1.4,L*(1+.45*_)))),(g==="idle"||g==="error")&&F<.002&&Math.abs(_)<.004){e?.setSpeech?.(0),L!=null&&e?.setEmission?.(L),L=null;return}oe()}let se=()=>{L==null&&(L=e?.emission??null)};async function ve(){if(A||g==="requesting"||g==="listening"||g==="hearing")return;let u=++j;if(se(),!p?.getUserMedia){U("error","unsupported");return}try{s||=new(globalThis.AudioContext||globalThis.webkitAudioContext)}catch{U("error","unsupported");return}let C=Promise.resolve(s.resume?.()).catch(()=>null);U("requesting");try{let I=await p.getUserMedia({audio:{echoCancellation:!0,noiseSuppression:!0,autoGainControl:!0},video:!1});if(u!==j||A){I.getTracks().forEach(ce=>ce.stop());return}await C,Y=I;let B=s.createMediaStreamSource(I),R=s.createBiquadFilter();R.type="highpass",R.frequency.value=80,$=s.createAnalyser(),$.fftSize=1024,$.smoothingTimeConstant=.2,B.connect(R),R.connect($),v=new Float32Array($.frequencyBinCount),I.getTracks().forEach(ce=>{ce.onended=()=>H()}),k.reset(),U("listening")}catch(I){if(u!==j)return;ee(),U("error",I?.name==="NotAllowedError"||I?.name==="SecurityError"?"denied":I?.name==="NotFoundError"?"no-microphone":"unavailable")}}function be(){if(ee(),t()){U("thinking");try{r()}catch(u){console.error(u)}}else U("idle")}function H(){j++,ee(),M=0,U("idle")}return{get state(){return g},get detail(){return b},get listening(){return g==="listening"||g==="hearing"||g==="requesting"},listen:ve,stop:H,endTurn:be,toggle(){return this.listening?H():ve()},setState(u){if(!(!Pd.includes(u)||u==="requesting"||u==="hearing"||u==="error")){if(u==="listening")return ve();if(u==="idle")return H();this.listening&&(j++,ee()),se(),u!=="speaking"&&(M=0),U(u)}},speak(u){M=xr(+u),M>0&&g==="idle"&&(se(),U("speaking")),oe()},dispose(){A=!0,H(),cancelAnimationFrame(z),z=0,s?.close?.().catch?.(()=>{}),s=null}}}function as(e,a,{keys:r=!0,holdMs:t=xo.holdMs,doc:l=globalThis.document}={}){let p=0,i=!1,d=!1,c=v=>{v.button>0||(p=performance.now(),i=a.listening,i||a.listen())},f=()=>{if(!p)return;let v=performance.now()-p;p=0,i?a.stop():v>=t&&a.listening&&a.endTurn()},g=()=>{p=0},b=v=>v.preventDefault(),E=v=>{v.key==="Enter"&&(v.preventDefault(),a.toggle())};e.addEventListener("pointerdown",c),e.addEventListener("pointerup",f),e.addEventListener("pointercancel",g),e.addEventListener("click",b),e.addEventListener("keydown",E);let Y=v=>v&&(v.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(v.tagName)),s=v=>{if(v.key==="Escape"&&a.state!=="idle"){a.stop();return}v.code!=="Space"||v.repeat||Y(v.target)||v.target?.tagName==="A"||v.target?.tagName==="BUTTON"&&v.target!==e||(v.preventDefault(),d=!0,p=performance.now(),i=a.listening,i||a.listen())},$=v=>{v.code==="Space"&&d&&(v.preventDefault(),d=!1,f())};return r&&l&&(l.addEventListener("keydown",s),l.addEventListener("keyup",$)),()=>{e.removeEventListener("pointerdown",c),e.removeEventListener("pointerup",f),e.removeEventListener("pointercancel",g),e.removeEventListener("click",b),e.removeEventListener("keydown",E),r&&l&&(l.removeEventListener("keydown",s),l.removeEventListener("keyup",$))}}var rs=[["clear","Clear",null,0],["smoke","Smoke","#9a9ea6",0],["frost","Frost",null,.55],["amber","Amber","#ffcc85",0],["dawn","Dawn","#ffb873",0],["lilac","Lilac","#b48cff",0],["lagoon","Lagoon","#3aa0e6",0],["granate","Granate","#a50d2f",0],["sapphire","Sapphire","#3861f2",0],["emerald","Emerald","#29b87a",0],["champagne","Champagne","#ffe6ad",0]],Wr=[{id:"light-orb",name:"Light Orb",cat:"Orbs",sphere:"dawn",badge:"Live light",line:"The site\u2019s own light-in-glass Orb, with its light in your hands.",lede:"The Orb the site is built around: one real light inside thick glass. Move it, soften it, warm it, and watch the glass answer.",does:"Drag inside the glass to place the light. Intensity, size, glow, colour temperature and surface roughness change the same renderer the site uses \u2014 no pre-rendered frames.",hint:"Drag inside the glass to move the light."},{id:"voice-orb",name:"Talking Orb",cat:"Interaction",sphere:"core",badge:"Voice",line:"An Orb that listens like a voice assistant: it hears you, waits, and answers in light.",lede:"The guide Orb\u2019s voice, open to you. Talk to it: the light listens, follows your voice band by band, notices when you stop and answers in light.",does:"Choose one of eleven glass colours, from Clear to Granate. Tap the round button (or hold it, or hold Space) and speak. The Orb shows each moment: listening, hearing you, thinking, answering. A pause of about 1.4 seconds ends your turn; Esc stops at any time. In this demo the Orb answers by replaying the rhythm of your voice as light, with no sound. It does not understand words: connect your own assistant through setState() and speak().",hint:"Tap, hold or press Space, then speak."}],os=e=>Wr.find(a=>a.id===e);function yr(e){let a=e/100,r=i=>Math.max(0,Math.min(255,Math.round(i))),t=a<=66?255:329.698727446*(a-60)**-.1332047592,l=a<=66?99.4708025861*Math.log(a)-161.1195681661:288.1221695283*(a-60)**-.0755148492,p=a>=66?255:a<=19?0:138.5177312231*Math.log(a-10)-305.0447927307;return"#"+[t,l,p].map(i=>r(i).toString(16).padStart(2,"0")).join("")}var ei=[{k:"strength",l:"Intensity",min:0,max:1,step:.01,path:["light","strength"]},{k:"spread",l:"Size & softness",min:0,max:1,step:.01,path:["light","spread"]},{k:"glow",l:"Glow",min:0,max:1,step:.01,path:["light","glow"]},{k:"kelvin",l:"Temperature",min:2200,max:7500,step:50,unit:" K"},{k:"roughness",l:"Surface roughness",min:0,max:.5,step:.01,path:["shell","roughness"]}],_r={idle:["Tap to talk","Tap, hold, or press Space. Nothing is heard until you do."],requesting:["Asking for the microphone\u2026","Your browser is asking whether this page may use the microphone."],listening:["Listening\u2026","Speak. A pause ends your turn; Esc stops."],hearing:["Hearing you","The light follows your voice."],thinking:["Thinking\u2026","Your turn ended."],speaking:["Answering in light","The Orb replays the rhythm of your voice as light. No sound."],denied:["Microphone blocked","Allow microphone access for this site in your browser, then try again."],unavailable:["Unavailable","The microphone is unavailable. Close other microphone apps and try again."]},_d={"no-microphone":"No microphone found. Connect one and try again.",unsupported:"This browser does not offer microphone input here (it needs HTTPS or localhost and a supported browser)."};function is(e,a){let{page:r,product:t,audio:l,esc:p,ICON:i,footer:d,cleanup:c,track:f}=a,{deskHTML:g,bindDesk:b,storyOf:E}=a.desk,Y=e.id==="voice-orb",s=Yt(fa("original").config),$=Yt(s),v=3600;if(Y||(Object.assign($.light,{strength:.95,glow:.55,spread:.6}),$.light.colour=yr(v),Object.assign(s.light,$.light)),r.innerHTML=`
    <section class="pd lv">
      <a class="back tl" href="#/products">${i.back}<span>Products</span></a>
      <div class="pd-grid">
        <div class="pd-stage glass lv-stage" data-stage><div class="lv-host" data-live role="${Y?"img":"application"}" aria-label="${p(e.name)}: ${Y?"responds to your voice":"drag to move the light; arrow keys work too"}"${Y?"":' tabindex="0"'}></div>
          ${Y?"":`<span class="pd-hint">${p(e.hint)}</span>`}
          ${Y?`<div class="lv-mic" data-state="idle"><button class="gb gc lv-mic-b" type="button" data-mic aria-pressed="false" aria-describedby="lv-mic-d"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21"/></svg></button>
            <div class="lv-mic-t" aria-live="polite"><b data-mic-s>${_r.idle[0]}</b><small id="lv-mic-d" data-mic-d>${_r.idle[1]}</small></div><i class="lv-meter" aria-hidden="true"><i></i></i></div>`:""}
        </div>
        <div class="pd-info info-dark">
          <p class="kicker">${Y?"Voice \xB7 Interaction":"Light \xB7 Orbs"}</p><h1>${p(e.name)}</h1>
          <p class="lede">${p(e.lede)}</p>
          ${Y?`<div class="lv-fin" role="radiogroup" aria-label="Glass">${rs.map(([_,X,M],L)=>`<button type="button" role="radio" aria-checked="${L===0}" data-fin="${_}" title="${X}"><i style="background:${M?`radial-gradient(circle at 35% 30%,#fff,${M} 70%)`:"radial-gradient(circle at 35% 30%,#fff,#d9dcdf 70%)"}"></i><span>${X}</span></button>`).join("")}</div>`:""}
          ${Y?"":`<div class="lv-ctl" data-ctl>${ei.map(_=>{let X=_.k==="kelvin"?v:_.path.reduce((M,L)=>M[L],$);return`<label class="lv-row"><span>${_.l}</span><input type="range" min="${_.min}" max="${_.max}" step="${_.step}" value="${X}" data-k="${_.k}"><output>${ti(X,_)}</output></label>`}).join("")}<div class="lv-acts"><button class="gb small" type="button" data-reset>Reset</button></div></div>`}
          <p class="price">Price on request</p>
          <div class="acts eq">${Xa(e.id,e.name,{label:"Ask for price",mode:"price"})}</div>
          <dl class="facts ds-facts"><dt>What it does</dt><dd>${p(e.does)}</dd>
            <dt>Availability</dt><dd>Try it here, free, no sign-up. It is priced for each project: use Ask for price and I\u2019ll reply by email.</dd>
            ${Hr(e.id)}
            ${Y?"<dt>How it works</dt><dd>Idle \u2192 listening (a soft granate glow breathes) \u2192 hearing you (the light follows low, mid and high voice bands) \u2192 thinking \u2192 answering \u2192 idle. If microphone access is refused the button says so and the light stays at rest. With reduced motion the light keeps its states without breathing.</dd><dt>Privacy</dt><dd>The microphone starts only when you press the button and stops after a pause, with Esc, or when you leave the page. The sound is analysed in this tab only: never played back, recorded or sent, and no speech recognition runs.</dd>":""}
            <dt>Questions</dt><dd><a href="mailto:hello@thelightorb.com">hello@thelightorb.com</a></dd></dl>
        </div>
      </div>
    </section>${E(e.id,e.name)?g(E(e.id,e.name)):""}${d()}`,Ka(r,{audio:l}),E(e.id,e.name)){let _=b(r,{story:E(e.id,e.name),reduced:a.reduced,demos:{},act:{top:()=>r.querySelector(".pd")?.scrollIntoView({behavior:a.reduced?"auto":"smooth",block:"start"})}});c.push(()=>_.dispose())}let z=r.querySelector("[data-stage]"),N=r.querySelector("[data-live]"),j={};t.show($,j),f?.("product_open",{product:e.id});let F=()=>t.update($,j);if(Y){let _=z.querySelector(".lv-mic"),X=_.querySelector("[data-mic]"),M=_.querySelector("[data-mic-s]"),L=_.querySelector("[data-mic-d]"),A=[],W=0,k=0,q=()=>{clearTimeout(W),cancelAnimationFrame(k),W=k=0,A=[]},U=(J,se)=>{let ve=J==="error"?se==="denied"?"denied":"unavailable":J;_.dataset.state=ve,z.dataset.talk=J,M.textContent=_r[ve][0],L.textContent=J==="error"&&_d[se]||_r[ve][1];let be=J==="listening"||J==="hearing"||J==="requesting";X.setAttribute("aria-pressed",String(be)),X.setAttribute("aria-label",be?"Stop listening":J==="thinking"||J==="speaking"?"Stop":"Talk to the Orb")},ee=ts({orb:{setSpeech:J=>t.orb?.setSpeech(J),setEmission:J=>t.orb?.setEmission?.(J),nudge:J=>t.orb?.nudge?.(J),get emission(){return t.orb?.emission}},reduced:a.reduced,onlevel:J=>{z.style.setProperty("--lv",J.toFixed(3)),(ee.state==="hearing"||A.length)&&A.push(J),A.length>600&&A.shift()},onstate:(J,se)=>{(J==="idle"||J==="error")&&q(),J!=="hearing"&&J!=="listening"&&z.style.setProperty("--lv","0"),U(J,se)},onturn:()=>{let J=A.slice(-360);for(A=[];J.length&&J.at(-1)<.03;)J.pop();W=setTimeout(()=>{if(ee.state!=="thinking")return;ee.setState("speaking");let se=0,ve=()=>{if(ee.state==="speaking"){if(se>=J.length){ee.speak(0),ee.setState("idle");return}ee.speak(Math.min(1,J[se++]*1.3)),k=requestAnimationFrame(ve)}};ve()},a.reduced?500:900)}});U("idle"),globalThis.navigator?.mediaDevices?.getUserMedia||(U("error","unsupported"),X.disabled=!0);let oe=as(X,{get state(){return ee.state},get listening(){return ee.listening},listen:()=>(q(),ee.listen()),stop:()=>{q(),ee.stop()},endTurn:()=>ee.endTurn(),toggle(){return ee.listening||ee.state==="thinking"||ee.state==="speaking"?this.stop():this.listen()}});c.push(()=>{oe(),q(),ee.dispose(),t.orb?.setSpeech(0)}),r.querySelector(".lv-fin")?.addEventListener("click",J=>{let se=J.target.closest("[data-fin]");if(!se)return;let[,,ve,be]=rs.find(u=>u[0]===se.dataset.fin),H=go({material:{...ve?{tint:ve}:{},frost:be}});Object.assign($.shell,H.shell),$.light.colour=H.light.colour,F(),l.sfx("select"),r.querySelectorAll("[data-fin]").forEach(u=>u.setAttribute("aria-checked",String(u===se)))})}else{let _=(A,W)=>{let k=N.getBoundingClientRect(),q=Math.min(k.width,k.height)*.8,U=2/q;$.light.x=Math.max(-.62,Math.min(.62,(A-k.left-k.width/2)*U)),$.light.y=Math.max(-.62,Math.min(.62,-(W-k.top-k.height/2)*U)),F()},X=!1;N.addEventListener("pointerdown",A=>{X=!0,N.setPointerCapture(A.pointerId),_(A.clientX,A.clientY),l.sfx("select")}),N.addEventListener("pointermove",A=>{X&&_(A.clientX,A.clientY)});let M=()=>{X=!1};N.addEventListener("pointerup",M),N.addEventListener("pointercancel",M),N.addEventListener("keydown",A=>{let W={ArrowLeft:[-.05,0],ArrowRight:[.05,0],ArrowUp:[0,.05],ArrowDown:[0,-.05]}[A.key];W&&(A.preventDefault(),$.light.x=Math.max(-.62,Math.min(.62,$.light.x+W[0])),$.light.y=Math.max(-.62,Math.min(.62,$.light.y+W[1])),F())});let L=r.querySelector("[data-ctl]");L.addEventListener("input",A=>{let W=ei.find(q=>q.k===A.target.dataset.k);if(!W)return;let k=+A.target.value;if(W.k==="kelvin")v=k,$.light.colour=yr(k);else{let[q,U]=W.path;$[q][U]=k}A.target.nextElementSibling.textContent=ti(k,W),F()}),L.querySelector("[data-reset]").addEventListener("click",()=>{Object.assign($.light,structuredClone(s.light)),Object.assign($.shell,structuredClone(s.shell)),v=3600,$.light.colour=yr(v),L.querySelectorAll("input").forEach(A=>{let W=ei.find(q=>q.k===A.dataset.k),k=W.k==="kelvin"?v:W.path.reduce((q,U)=>q[U],$);A.value=k,A.nextElementSibling.textContent=ti(k,W)}),F(),l.sfx("select")})}return c.push(()=>t.hide()),{id:e.id,el:z,host:N}}var ti=(e,a)=>a.k==="kelvin"?`${e} K`:a.max<=1?e.toFixed(2):String(e),ns=`
.lv-stage{position:relative;display:grid;place-items:center;min-height:min(560px,70vh)}
.lv-host{position:absolute;inset:8% 8% 22%;border-radius:50%;cursor:crosshair;touch-action:none;outline:none}
.lv-host:focus-visible{box-shadow:0 0 0 2px var(--ink)}
.lv-ctl{display:flex;flex-direction:column;gap:10px;margin:18px 0 6px;padding:14px 0;border-top:1px solid var(--line,rgba(38,40,39,.1));border-bottom:1px solid var(--line,rgba(38,40,39,.1))}
.lv-row{display:grid;grid-template-columns:minmax(110px,1fr) 2fr 60px;align-items:center;gap:12px;font-size:13px;color:var(--muted)}
.lv-row input{width:100%;accent-color:var(--ink)}.lv-row output{text-align:right;font-variant-numeric:tabular-nums;color:var(--soft,var(--muted))}
.lv-acts{display:flex;gap:8px;flex-wrap:wrap;padding-top:4px}
.lv-mic{position:absolute;left:50%;bottom:18px;translate:-50% 0;display:flex;align-items:center;gap:12px;max-width:calc(100% - 32px);padding:8px 16px 8px 8px;border-radius:999px;background:rgba(255,255,255,.55);box-shadow:0 0 0 1px rgba(38,40,39,.08);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px)}
.lv-mic-t{display:flex;flex-direction:column;gap:2px;min-width:0}.lv-mic-t b{font:500 13px/1.2 var(--font)}.lv-mic-t small{font-size:11.5px;line-height:1.3;color:var(--muted)}
.lv-meter{position:absolute;left:24px;right:24px;bottom:4px;height:2px;border-radius:2px;overflow:hidden;opacity:0;transition:opacity .3s}.lv-meter>i{display:block;height:100%;background:var(--ink);transform-origin:0 50%;transform:scaleX(0)}
.lv-mic[data-state=listening] .lv-meter,.lv-mic[data-state=responding] .lv-meter{opacity:.6}
.lv-mic[data-state=listening] .lv-mic-b,.lv-mic[data-state=responding] .lv-mic-b{box-shadow:0 0 0 2px var(--ink)}
.lv-mic[data-state=denied] b,.lv-mic[data-state=unavailable] b{color:#9a3b2e}
html[data-theme=dark] .lv-mic{background:rgba(20,21,22,.6);box-shadow:0 0 0 1px rgba(255,255,255,.1)}
html[data-theme=dark] .lv-mic[data-state=denied] b,html[data-theme=dark] .lv-mic[data-state=unavailable] b{color:#e7a091}
/* Owner 2026-11-12: Talking Orb uses the round microphone the Orb page had \u2014 top right, quiet text only when it matters. */
.lv-mic{left:auto!important;right:18px;top:18px;bottom:auto!important;translate:none!important;flex-direction:row-reverse;gap:10px;padding:0!important;max-width:calc(100% - 36px);background:none!important;box-shadow:none!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important}
.lv-mic .lv-mic-b{width:44px;height:44px;padding:0;flex:none}
.lv-mic .lv-mic-t{text-align:right}
.lv-mic .lv-mic-t b{font:400 12px/1.3 var(--font);color:var(--muted)}
.lv-mic .lv-mic-t small,.lv-mic .lv-meter{display:none}
.lv-mic[data-state=idle] .lv-mic-t{display:none}
.lv-mic[data-state=denied] .lv-mic-t small,.lv-mic[data-state=unavailable] .lv-mic-t small{display:block;max-width:240px;padding:8px 10px;border-radius:10px;background:var(--bg,#f3f3f1)}
/* Talking Orb states (documentation/proposals/talking-orb-siri.md): granate #a50d2f only. */
.lv-mic .lv-mic-b{transition:box-shadow .25s ease,background-color .25s ease}
.lv-mic[data-state=requesting] .lv-mic-b{box-shadow:0 0 0 2px rgba(165,13,47,.35)}
.lv-mic[data-state=listening] .lv-mic-b{box-shadow:0 0 0 2px #a50d2f,0 0 18px 2px rgba(165,13,47,.28);animation:lv-breathe 2.4s ease-in-out infinite}
.lv-mic[data-state=hearing] .lv-mic-b{box-shadow:0 0 0 calc(2px + var(--lv,0) * 7px) rgba(165,13,47,.55),0 0 calc(14px + var(--lv,0) * 26px) 2px rgba(165,13,47,.32);transition:none}
.lv-mic[data-state=thinking] .lv-mic-b{box-shadow:0 0 0 2px rgba(165,13,47,.7);animation:lv-breathe .9s ease-in-out infinite}
.lv-mic[data-state=speaking] .lv-mic-b{box-shadow:0 0 0 2px #a50d2f,0 0 22px 4px rgba(165,13,47,.3)}
.lv-mic[data-state=listening] .lv-mic-b,.lv-mic[data-state=hearing] .lv-mic-b,.lv-mic[data-state=speaking] .lv-mic-b{color:#a50d2f}
.lv-mic[data-state=denied] b,.lv-mic[data-state=unavailable] b{color:#a50d2f!important}
@keyframes lv-breathe{50%{box-shadow:0 0 0 3px #a50d2f,0 0 26px 6px rgba(165,13,47,.2)}}
@media (prefers-reduced-motion:reduce){.lv-mic .lv-mic-b{animation:none!important;transition:none}}
.file-v .lv-badge{position:absolute;right:10px;top:10px;z-index:2;display:inline-flex;align-items:center;gap:6px;font:500 10px/1 var(--mono,ui-monospace,monospace);padding:5px 7px;border-radius:7px;background:rgba(255,255,255,.72);color:var(--ink);pointer-events:none}
html[data-theme=dark] .file-v .lv-badge{background:rgba(22,23,24,.62);color:#e9eae8}
.file-v .lv-badge svg{width:11px;height:11px}
/* Talking Orb glass finishes */
.lv-fin{display:flex;flex-wrap:wrap;gap:8px;margin:16px 0 20px}
.lv-fin button{display:inline-flex;align-items:center;gap:7px;padding:5px 11px 5px 5px;border-radius:999px;border:1px solid var(--line,rgba(38,40,39,.12));background:none;color:var(--muted);font:400 12.5px/1 var(--font);cursor:pointer}
.lv-fin i{width:20px;height:20px;border-radius:50%;box-shadow:inset 0 0 0 1px rgba(0,0,0,.12)}
.lv-fin [aria-checked=true]{color:var(--ink);border-color:currentColor}
.lv-fin button:focus-visible{outline:2px solid var(--ink);outline-offset:2px}
@media (max-width:700px){.lv-row{grid-template-columns:1fr 54px}.lv-row span{grid-column:1/-1}.lv-stage{min-height:420px}}
`;var ut=(e,a=0,r=1)=>Math.min(r,Math.max(a,e)),Wd=(e,a,r)=>e+(a-e)*r,si=.25,ps=3,Yd=40,Ud=e=>Math.max(1,.9*(Number.isFinite(e)?e:1)),Vd=(e,a,r)=>Math.hypot(Math.max(r.l-e,0,e-r.r),Math.max(r.t-a,0,a-r.b));function Gd(e,a,r,t){let l=(e.l+e.r)/2,p=(e.t+e.b)/2,i=Math.min(e.r-e.l,e.b-e.t)/2-r;for(let d of a)i=Math.min(i,Vd(l,p,d)-r);return Math.max(0,2*i/t)}function li(e,a,r){let t=Math.max(si,Math.min(ps,r/Math.max(1,e))),l=ut(Number.isFinite(a)?a:1,si,t);return{zoom:l,size:Math.max(Math.min(Yd,r),Math.min(e*l,r))}}function Xd(e,a,r,t){a!==e.shown&&(e.want=a);let l=li(r,e.want,t);return e.shown=l.zoom,l}var ss="lo:studio2",us=2,ls=Math.PI/180,Kd="https://thelightorb.com/embed/v1/orb.js",At=e=>String(e??"").replace(/[&<>"']/g,a=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[a]),gs=e=>Wt.find(a=>a.id===e)??Wt[0];function Ja(e="orb",a="clear"){let r=gs(a).id;return{v:us,version:1,family:na(e)?e:"orb",preset:r,sph:dr(r),zoom:1,orb:Yt(fa("original").config),scene:{exposure:0,left:.65,right:.55,env:.5},view:{yaw:0,pitch:0,zoom:1},rot:0,slider:{length:420,height:92,tint:"#ffffff",tintAmount:0,preset:"original"},wave:{strength:.9,scale:80,exposure:1},bg:{exposure:1,horizon:.27,lamp:.8},ctl:{tint:"#ffffff",tintAmount:.1,depth:5,radius:999,blur:8}}}function ai(e){let a=Ja(e?.family,e?.sph?.variant||(Wt.some(t=>t.id===e?.preset)?e.preset:"clear"));if(!e||typeof e!="object")return a;let r={...a};for(let t of["orb","scene","view","slider","wave","bg","ctl"])e[t]&&typeof e[t]=="object"&&(r[t]={...a[t],...structuredClone(e[t])});return e.orb?.light&&(r.orb=structuredClone(e.orb)),e.sph&&(r.sph=hn(dr(e.sph.variant||a.preset),e.sph)),typeof e.rot=="number"&&(r.rot=e.rot),typeof e.zoom=="number"&&(r.zoom=ut(Number.isFinite(e.zoom)?e.zoom:1,si,ps)),r.preset=r.sph.variant,r}var Jd=["bloom","core","points","glitter","beads","liquid"],Qd=[["material","Material",()=>[["sph.base","Material","select",un.map(([e,a])=>[e,a]),"What the sphere is made of"],["sph.material.tint","Tint","color","Main colour of the glass, metal or cloud"],["sph.material.accent","Accent","color","Second colour: porcelain edges, cloud highlights, bead sheen, liquid surface"],["sph.material.refraction","Refraction",0,2.5,.01,"\xD7","How strongly the glass bends the room (index of refraction)"],["sph.material.dispersion","Dispersion",0,1,.01,"%","Colour fringes: the rainbow split of light through glass"],["sph.material.frost","Frost",0,1,.01,"%","Roughness: from polished to frosted, diffuse reflections"],["sph.material.rim","Fresnel rim",0,3,.01,"\xD7","Brightness of reflections at the edge"],["sph.material.iridescence","Iridescence",0,1,.01,"%","Thin-film rainbow sheen at the rim"],["sph.material.opacity","Opacity",0,1,.01,"%","How much of the background shows through"],["sph.material.exposure","Exposure",.2,2.5,.01,"\xD7","Overall brightness of the sphere"]]],["interior","Interior",e=>Jd.includes(e.sph.base)?[["sph.interior.amount",e.sph.base==="liquid"?"Density":"Amount",-1,1,.01,"%","How much is inside: more points, flakes, beads or cloud"],["sph.interior.size","Size",.3,2.5,.01,"\xD7","Scale of what is inside"],["sph.interior.speed","Motion",0,4,.01,"\xD7","Speed of the inner movement (also the metal and porcelain flow)"],["sph.interior.glow","Glow",0,3,.01,"\xD7","Brightness of what is inside"],...e.sph.base==="liquid"?[["sph.interior.fill","Fill level",0,1,.01,"%","How full the sphere is"]]:[]]:[["sph.interior.speed","Flow speed",0,4,.01,"\xD7","Speed of the surface flow and inner movement"]]],["light","Lighting",()=>[["sph.light.angle","Key angle",-180,180,1,"\xB0","Direction of the main soft box around the sphere"],["sph.light.height","Key height",-30,90,1,"\xB0","Height of the main soft box"],["sph.light.key","Key light",0,3,.01,"\xD7","Strength of the main soft box"],["sph.light.rim","Rim light",0,3,.01,"\xD7","Strength of the second (rim) soft box"],["sph.light.environment","Environment",0,2,.01,"\xD7","Brightness of the studio room reflected in the sphere"],["sph.light.horizon","Horizon",0,3,.01,"\xD7","The bright horizon line in reflections"],["sph.light.colour","Light colour","color","Colour of all the light"]]],["motion","Motion",()=>[["sph.motion.spin","Idle spin",-1.5,1.5,.01,"r/s","Turntable speed when nobody touches it (negative turns the other way)"],["sph.motion.tilt","Axis tilt",-1.2,1.2,.01,"rad","Rest tilt of the spin axis towards the viewer"],["sph.motion.roll","Axis roll",-1.6,1.6,.01,"rad","Sideways tilt of the spin axis"],["sph.motion.bob","Float",0,.4,.005,"r","Up-and-down float amplitude"],["sph.motion.bobSpeed","Float speed",0,3,.01,"Hz","Float cycles per second"],["sph.motion.breathe","Breathing",0,.12,.001,"%","Slow pulse of the size"],["sph.motion.pointer","Pointer follow",0,3,.01,"\xD7","How much it leans towards the pointer"],["sph.motion.stir","Tap stir",0,3,.01,"\xD7","How much a tap stirs what is inside"],["sph.motion.inertia","Drag inertia",0,2,.01,"\xD7","How long it keeps turning after a drag"],["sph.motion.speech","Speech pulse",0,3,.01,"\xD7","How much it pulses with a voice (test below)"]]],["scene","Scene",()=>[["sph.scene.background","Background","seg",[["none","None"],["solid","Solid"],["gradient","Gradient"]],"Transparent, a solid colour or a soft radial gradient"],["sph.scene.colour","Colour","color","Background colour (outer colour of the gradient)"],["sph.scene.colour2","Centre colour","color","Inner colour of the gradient"],["sph.scene.size","Sphere size",.3,1.2,.01,"%","Size of the sphere in its frame (leave room for the shadow)"],["sph.scene.shadow","Floor shadow",0,1,.01,"%","Soft contact shadow under the sphere"],["sph.scene.reflection","Reflection",0,1,.01,"%","Mirror reflection on the floor"]]]],ds={scene:["Studio light",[["scene.exposure","Exposure",-2,2,.1,"EV"],["scene.left","Left light",0,1,.01,"%"],["scene.right","Right light",0,1,.01,"%"],["scene.env","Environment",0,1,.01,"%"]]],light:["Orb light",[["orb.light.colour","Colour","color"],["orb.light.strength","Strength",0,1,.01,"%"],["orb.light.x","Position X",-.6,.6,.01,"r"],["orb.light.y","Position Y",-.8,.6,.01,"r"]]],slider:["Capsule",[["slider.length","Length",240,600,1,"px"],["slider.height","Height",60,130,1,"px"],["slider.tint","Glass tint","color"],["slider.tintAmount","Tint amount",0,1,.01,"%"],["slider.preset","Orb thumb","select",ro.map(e=>[e.id,e.name])]]],wave:["Wave",[["wave.strength","Strength",.1,1,.01,"%"],["wave.scale","Ring scale",40,140,1,"px"],["wave.exposure","Environment",0,1,.01,"%"]]],bg:["Environment",[["bg.exposure","Dark \u2192 warm",0,1,.01,"%"],["bg.horizon","Horizon",.15,.45,.01,"%"],["bg.lamp","Orb lamp (dark)",0,1,.01,"%"]]],ctl:["Crystal controls",[["ctl.tint","Tint","color"],["ctl.tintAmount","Tint amount",0,1,.01,"%"],["ctl.depth","Optical depth",0,10,.5,"px"],["ctl.radius","Corner radius",6,999,1,"px"],["ctl.blur","Backdrop blur",0,24,1,"px"]]]},Zd={"orb-slider":["slider","light","scene"],"orb-wave":["wave"],"background-pack":["bg"],"crystal-controls":["ctl"]},ri=e=>e.family==="orb"?Qd.map(([a,r,t])=>[a,r,t(e)]):Zd[e.family].map(a=>[a,ds[a][0],ds[a][1]]),cs=new Set(["sph.material.dispersion","sph.material.iridescence","sph.material.opacity","sph.material.rim","sph.interior.glow","sph.light.rim","sph.light.horizon","sph.motion.roll","sph.motion.bobSpeed","sph.motion.pointer","sph.motion.stir","sph.motion.inertia","sph.motion.speech","sph.scene.colour2","sph.scene.reflection"]),ec=[[1900,"Candle"],[2700,"Warm"],[4e3,"Neutral"],[5600,"Daylight"],[6500,"Cool"],[8500,"Sky"]],tc=e=>typeof e[2]=="number",oi=e=>e[5]==="%"?100:1,ac={undo:'<path d="M9 7H4V2"/><path d="M4 7a9 9 0 1 1-1 7"/>',redo:'<path d="M15 7h5V2"/><path d="M20 7a9 9 0 1 0 1 7"/>',orbit:'<circle cx="12" cy="12" r="8"/><ellipse cx="12" cy="12" rx="8" ry="3"/>',light:'<circle cx="12" cy="12" r="3.5"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2"/>',zoom:'<circle cx="11" cy="11" r="6"/><path d="M20 20l-4.5-4.5M8.5 11h5M11 8.5v5"/>',reset:'<path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 4v5h5"/>',stir:'<path d="M4 15c3-6 6 6 9 0s6-6 7 0"/>',bg:'<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M4 12h16M12 4v16"/>',fit:'<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',more:'<circle cx="6" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="18" cy="12" r="1"/>',plus:'<path d="M12 6v12M6 12h12"/>',minus:'<path d="M6 12h12"/>',chev:'<path d="M2 3.5l2.5 2.5L7 3.5"/>',close:'<path d="M6 6l12 12M18 6L6 18"/>',open:'<path d="M14 4h6v6M20 4l-9 9"/><path d="M18 14v6H4V6h6"/>',dup:'<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V4H4v12h4"/>',del:'<path d="M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13"/>',sound:'<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16 9a4 4 0 0 1 0 6"/>',camera:'<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>'},Bt=(e,a="0 0 24 24")=>`<svg viewBox="${a}" aria-hidden="true">${ac[e]}</svg>`,rc=typeof navigator<"u"&&/Mac|iP/.test(navigator.platform||navigator.userAgent),Fa=rc?"\u2318":"Ctrl+",ii=!1;function oc(){if(ii||document.getElementById("sx-css")){ii=!0;return}let e=document.createElement("style");e.id="sx-css",e.textContent=Jn,document.head.append(e),ii=!0}function hs({api:e,audio:a,top:r,page:t,query:l,ICON:p,flash:i,product:d,store:c}){oc();let f=new Proxy({},{get:(m,h)=>(...S)=>d.orb?.[h]?.(...S)});function g(){return s.family==="orb"&&s.preset==="clear"&&s.sph?.base==="clear"}let b=new Set(["sph.base","sph.material.tint","sph.material.refraction","sph.material.frost","sph.material.exposure","sph.interior.amount","sph.interior.size","sph.interior.speed","sph.interior.glow","sph.light.key","sph.light.environment","sph.light.colour","sph.motion.spin","sph.motion.stir","sph.motion.speech"]),E=()=>go(s.sph),Y=()=>({dark:!0,envBoost:s.sph.light.environment,envLevel:s.sph.light.environment,keyLevel:s.sph.light.key,exposure:Math.log2(Math.max(.05,s.sph.material.exposure))*2,left:.65,right:.55}),s;try{let m=JSON.parse(sessionStorage.getItem(ss));s=m&&m.v===us?ai(m):null}catch{s=null}if(s||(s=Ja()),l.design&&c.design(l.design)){let m=c.design(l.design);s=ai({...structuredClone(m.draft),family:m.family}),s.designId=m.id,s.designName=m.name}else l.family&&na(l.family)&&(l.family!==s.family||l.preset&&l.preset!==s.preset)&&(s=Ja(l.family,Wt.some(m=>m.id===l.preset)?l.preset:"clear"));let $=s.designId?JSON.stringify(ge(s)):null,v=[JSON.stringify(s)],z=0,N=[["voice_audition.samantha","Voice \xB7 Samantha"],["voice_audition.daniel","Voice \xB7 Daniel"],["home.samantha","Welcome narration"],...jr.map(m=>[`sfx.${m.id}`,`Sound \xB7 ${m.name}`])],j=l.sound&&N.some(m=>m[0]===l.sound)?l.sound:N[0][0];function F(){let[m,h]=j.split(".");m==="sfx"?a.playUrl(j,jr.find(S=>S.id===h).file,{from:0}):a.play(m,{voice:h,kind:"audition",from:0}),a.sfx("select")}let _=l.sound?setTimeout(()=>{_=null,F()},900):null,X=()=>{clearTimeout(_),_=null},M=a.store.on((m,h)=>{(h.voice&&!a.voiceOn||h.sounds&&!a.soundsOn)&&X()}),L="orbit",A="props",W="material",k=!1,q={material:!0,interior:!0,light:!0,motion:!1,scene:!1,slider:!0,wave:!0,bg:!0,ctl:!0,scene_:!0},U={},ee=()=>{try{sessionStorage.setItem(ss,JSON.stringify(s))}catch{}};function oe(){let m=JSON.stringify(s);m!==v[z]&&(v.splice(z+1),v.push(m),z=v.length-1,v.length>120&&(v.shift(),z--)),ee(),Oe()}document.body.classList.add("dark-ui","sx-on"),t.innerHTML=`
    <section class="sx" aria-label="Studio">
      <header class="sx-top" data-top></header>
      <nav class="sx-rail" aria-label="Tools" data-rail></nav>
      <div class="sx-cv t-orbit" data-view tabindex="0" aria-label="Canvas. Drag to use the selected tool; arrow keys also work.">
        <div class="sx-pool" aria-hidden="true"></div><div class="sx-floor" aria-hidden="true"></div>
        <div class="sx-stage" data-stage><div class="sx-frame"></div></div><div class="sx-vig" aria-hidden="true"></div>
        <div class="st-screen" data-screen hidden></div>
        <div class="st-cap" data-scap hidden></div>
        <div class="st-kit" data-kit hidden></div>
        <div class="sx-hud" data-hud></div>
        <div class="sx-zoom" data-zoombar>
          <button class="sx-ib" type="button" data-zo="-1" aria-label="Zoom out" data-tip="Zoom out">${Bt("minus")}</button>
          <button class="sx-ib" type="button" data-zo="0" aria-label="Fit" data-tip="Fit (R)">${Bt("fit")}</button>
          <button class="sx-ib" type="button" data-zo="1" aria-label="Zoom in" data-tip="Zoom in">${Bt("plus")}</button>
        </div>
      </div>
      <button class="sx-grab" type="button" data-grab aria-label="Show or hide the controls" aria-expanded="false"><i></i></button>
      <aside class="sx-ins" aria-label="Inspector" data-ins></aside>
    </section>
    <div class="sx-modal" data-modal hidden></div>`;let J=t.querySelector(".sx"),se=t.querySelector("[data-top]"),ve=t.querySelector("[data-rail]"),be=t.querySelector("[data-view]"),H=t.querySelector("[data-stage]"),u=t.querySelector("[data-ins]"),C=t.querySelector("[data-modal]"),I=t.querySelector("[data-hud]"),B=t.querySelector("[data-grab]"),R=m=>{J.classList.toggle("peek",!m),B.setAttribute("aria-expanded",m)};matchMedia("(max-width: 820px)").matches&&R(!1);{let m=null;B.addEventListener("pointerdown",h=>{m=h.clientY,B.setPointerCapture(h.pointerId)}),B.addEventListener("click",h=>{h.detail===0&&R(J.classList.contains("peek"))}),B.addEventListener("pointercancel",()=>{m=null}),B.addEventListener("pointerup",h=>{if(m==null)return;let S=h.clientY-m;m=null,R(Math.abs(S)<12?J.classList.contains("peek"):S<0)}),u.addEventListener("click",h=>{h.target.closest("[data-tab],[data-chip]")&&R(!0)},!0)}let ce=cr(H,s.preset,{config:s.sph}),ze=0,Me=0,xe=new Proxy(ce,{get(m,h){if(g()){if(h==="rotate")return K=>{ze+=K*.01,f.setObjectYaw(ze)};if(h==="stir")return()=>f.nudge(ut(.8*(s.sph.motion.stir??1),0,1.5));if(h==="setSpeech")return K=>f.setSpeech(ut(K*(s.sph.motion.speech??1)));if(h==="resetView")return()=>{ze=0,f.setObjectYaw(0)};if(h==="canvas")return null}let S=m[h];return typeof S=="function"?S.bind(m):S}});xe.canvas?.addEventListener("pointerdown",()=>{L!=="orbit"||at||(Qt=!0)});let me=()=>s.designName||(s.family==="orb"?`${gs(s.preset).name} Orb`:na(s.family).name);function qe(){se.innerHTML=`
      <h1 class="vh">Studio</h1>
      <div class="sx-doc">
        <span class="sx-dirty" data-dirty title="Unsaved changes"></span>
        <input class="sx-name" data-name value="${At(me())}" aria-label="Design name" maxlength="48" spellcheck="false" data-tip="Rename">
        <select class="sx-sel" data-fam aria-label="Object">${ba.map(h=>`<option value="${h.id}"${h.id===s.family?" selected":""}>${At(h.name)}</option>`).join("")}</select>
        ${s.family==="orb"?`<select class="sx-sel" data-pre aria-label="Start from a version">${Wt.map(h=>`<option value="${h.id}"${h.id===s.preset?" selected":""}>${At(h.name)}</option>`).join("")}</select>`:""}
      </div>
      <span class="sx-sp"></span>
      <button class="sx-ib sx-more" type="button" data-more aria-label="More: object, version, reset" aria-expanded="false">${Bt("more")}</button>
      <button class="sx-ib" type="button" data-undo aria-label="Undo" data-tip="Undo (${Fa}Z)">${Bt("undo")}</button>
      <button class="sx-ib" type="button" data-redo aria-label="Redo" data-tip="Redo (${Fa}\u21E7Z)">${Bt("redo")}</button>
      <button class="sx-ib" type="button" data-resetall aria-label="Reset to the version" data-tip="Reset to the version">${Bt("reset")}</button>
      <span class="sx-sep hide-m"></span>
      <button class="sx-tb" type="button" data-save data-tip="Save to My designs (${Fa}S)">Save</button>
      <button class="sx-tb pri" type="button" data-export data-tip="Export code (${Fa}E)">Export</button>`,se.querySelector("[data-fam]").addEventListener("change",h=>{let S=s.preset;s=Ja(h.target.value,S),a.sfx("press"),de(),oe()}),se.querySelector("[data-pre]")?.addEventListener("change",h=>bt(h.target.value));let m=se.querySelector("[data-name]");m.addEventListener("change",()=>{s.designName=m.value.trim().slice(0,48)||void 0,s.designId&&c.renameDesign(s.designId,me()),m.value=me(),ee(),Ie()}),m.addEventListener("keydown",h=>{h.key==="Enter"&&m.blur()}),se.querySelector("[data-more]").addEventListener("click",h=>{let S=J.classList.toggle("more-open");h.currentTarget.setAttribute("aria-expanded",S),a.sfx("press")}),se.querySelector("[data-undo]").addEventListener("click",()=>Ve(-1)),se.querySelector("[data-redo]").addEventListener("click",()=>Ve(1)),se.querySelector("[data-resetall]").addEventListener("click",()=>{let h={designId:s.designId,designName:s.designName,zoom:s.zoom};s={...Ja(s.family,s.preset),...h},a.sfx("press"),de(),oe(),i("Reset to the version\u2019s defaults.")}),se.querySelector("[data-save]").addEventListener("click",()=>st()),se.querySelector("[data-export]").addEventListener("click",()=>yt()),Oe()}function Oe(){let m=se.querySelector("[data-undo]"),h=se.querySelector("[data-redo]");m&&(m.disabled=z<=0),h&&(h.disabled=z>=v.length-1),se.querySelector("[data-dirty]")?.classList.toggle("on",JSON.stringify(ge(s))!==$)}function Ve(m){let h=ut(z+m,0,v.length-1);h!==z&&(z=h,s=JSON.parse(v[h]),a.sfx("press"),ee(),de(),Oe())}function bt(m){let h={zoom:s.zoom};s={...Ja("orb",m),...h},a.sfx("press"),xe.stir(),de(),oe()}function rt(){let m=s.family==="orb",h=[["orbit","Orbit (V) \xB7 or hold space and drag"],["light",m?"Move the key light (L)":"Move the light (L)"],["zoom","Zoom: drag up/down (Z)"]].filter(([S])=>m||S==="orbit"||S==="light"&&s.family==="orb-slider");ve.innerHTML=h.map(([S,K])=>`<button class="sx-ib" type="button" data-tool="${S}" aria-pressed="${S===L}" aria-label="${K}" data-tip="${K}">${Bt(S)}</button>`).join("")+(m?`<hr><button class="sx-ib" type="button" data-stir aria-label="Stir" data-tip="Stir what is inside">${Bt("stir")}</button>
        <button class="sx-ib" type="button" data-checker aria-pressed="${k}" aria-label="Transparency grid" data-tip="Transparency grid">${Bt("bg")}</button>
        <button class="sx-ib" type="button" data-snap aria-label="Download PNG" data-tip="Download a PNG">${Bt("camera")}</button>
        <button class="sx-ib" type="button" data-speak aria-label="Test with a voice" data-tip="Test the speech pulse">${Bt("sound")}</button>`:""),ve.querySelectorAll("[data-tool]").forEach(S=>S.addEventListener("click",()=>Je(S.dataset.tool))),ve.querySelector("[data-stir]")?.addEventListener("click",()=>{xe.stir(),a.sfx("press")}),ve.querySelector("[data-checker]")?.addEventListener("click",()=>{k=!k,be.classList.toggle("checker",k),rt()}),ve.querySelector("[data-snap]")?.addEventListener("click",()=>Zt()),ve.querySelector("[data-speak]")?.addEventListener("click",()=>F())}function Je(m,h=!1){L=m,be.className=be.className.replace(/\bt-\w+/g,"")+` t-${m}`,be.classList.toggle("checker",k),H.style.pointerEvents=m==="orbit"&&!at?"":"none",h||a.sfx("press"),rt(),Se()}let Ge=(m,h)=>{let S=m*oi(h),K=h[4]*oi(h),Q=K>=1?0:K>=.1?1:K>=.01?2:3;return(+S.toFixed(Q)).toString()},ke=()=>s.family==="orb"?{sph:dr(s.preset)}:Ja(s.family);function we(m,h){let[S,K]=m,Q=Mt(s,S),Fe=`sx-${S.replace(/\./g,"-")}`,Ue=tc(m)?m[6]:m[3+(m[2]==="select"||m[2]==="seg"?1:0)],It=Mt(h,S)!==void 0&&JSON.stringify(Mt(h,S))!==JSON.stringify(Q)?" mod":"",nt=wt=>`<label class="sx-lab${It}" for="${Fe}"${wt?" data-scrub":""}${Ue?` title="${At(Ue)}${wt?" \u2014 drag to scrub":""}"`:""}>${At(K)}</label>`;if(g()&&S.startsWith("sph.")&&!b.has(S))return ha().replace(/^<div class="sx-row/,'<div inert title="Not available on the real Orb yet" class="sx-row sx-off');if(S==="sph.material.dispersion"&&["chrome","porcelain","bloom"].includes(s.sph?.base))return ha().replace(/^<div class="sx-row/,'<div inert title="Opaque material: no light passes through to split" class="sx-row sx-off');return ha();function ha(){if(m[2]==="color")return`<div class="sx-row full">${nt()}<span class="sx-col"><input type="color" id="${Fe}" data-path="${S}" value="${Q}"><input class="sx-num" data-hex="${S}" value="${Q}" aria-label="${At(K)} hex" spellcheck="false" maxlength="7"></span></div>`;if(m[2]==="select")return`<div class="sx-row full">${nt()}<select class="sx-sel" id="${Fe}" data-path="${S}">${m[3].map(([et,ia])=>`<option value="${et}"${et===Q?" selected":""}>${At(ia)}</option>`).join("")}</select></div>`;if(m[2]==="seg")return`<div class="sx-row full">${nt()}<span class="sx-seg" role="group" id="${Fe}">${m[3].map(([et,ia])=>`<button type="button" data-seg="${S}" data-v="${et}" aria-pressed="${et===Q}">${ia}</button>`).join("")}</span></div>`;let[,,wt,Ye,mt,vt]=m,Te=(Q-wt)/(Ye-wt)*100;return`<div class="sx-row">${nt(!0)}<input class="sx-rng" type="range" id="${Fe}" data-path="${S}" min="${wt}" max="${Ye}" step="${mt}" value="${Q}" style="--p:${Te}%" aria-label="${At(K)}">
      <span class="sx-nw"><input class="sx-num" type="text" inputmode="decimal" data-num="${S}" value="${Ge(Q,m)}" aria-label="${At(K)}${vt?` (${vt})`:""}"><i>${vt}</i></span></div>`}}let fe=()=>ri(s).flatMap(m=>m[2]),Re=m=>fe().find(h=>h[0]===m),We=()=>matchMedia("(max-width: 820px)").matches;function Ie(){let m=u.querySelector(".sx-body")?.scrollTop??0,h=ri(s),S=ke();h.some(Q=>Q[0]===W)||(W=h[0][0]);let K=[["props","Properties"],["designs","My designs"],["feedback","Feedback"]];u.innerHTML=`
      <div class="sx-tabs" role="tablist" aria-label="Inspector">${K.map(([Q,Fe])=>`<button class="sx-tab" role="tab" type="button" data-tab="${Q}" aria-selected="${Q===A}">${Fe}</button>`).join("")}</div>
      ${A==="props"?`<div class="sx-chips" role="group" aria-label="Section">${h.map(([Q,Fe])=>`<button type="button" data-chip="${Q}" aria-pressed="${Q===W}">${Fe}</button>`).join("")}</div>`:""}
      <div class="sx-body" data-body>${A==="props"?h.map(([Q,Fe,Ue])=>{let It=q[Q]??!0,nt=Ue.filter(Te=>Mt(S,Te[0])!==void 0&&JSON.stringify(Mt(S,Te[0]))!==JSON.stringify(Mt(s,Te[0]))).length,ha=Te=>Mt(S,Te[0])!==void 0&&JSON.stringify(Mt(S,Te[0]))!==JSON.stringify(Mt(s,Te[0])),wt=U[Q]?[]:Ue.filter(Te=>cs.has(Te[0])&&!ha(Te)),Ye=Ue.filter(Te=>!wt.includes(Te)),mt=Te=>!(g()&&Te[0].startsWith("sph.")&&!b.has(Te[0])),vt=Ue.filter(Te=>cs.has(Te[0])&&mt(Te)).length;return`<section class="sx-sec${Q===W?"":" m-off"}" data-sec="${Q}"><button class="sx-sh" type="button" data-tog="${Q}" aria-expanded="${It}">${Bt("chev","0 0 9 9")}${Fe}<span class="n">${nt?`${nt} changed`:""}</span></button>
          <div class="sx-rows" ${It?"":"hidden"}>${Ye.map(Te=>we(Te,S)).join("")}
          ${Q==="light"&&s.family==="orb"?`<div class="sx-row full"><span class="sx-lab">Temperature</span><span class="sx-seg sx-k" role="group" aria-label="Light colour temperature">${ec.map(([Te,et])=>`<button type="button" data-kelvin="${Te}" title="${Te} K" aria-pressed="${yr(Te)===Mt(s,"sph.light.colour")}">${et}</button>`).join("")}</span></div>`:""}
          ${vt||nt?`<div class="sx-acts sx-adv">${vt?`<button class="sx-tb" type="button" data-more="${Q}" aria-expanded="${!!U[Q]}">${U[Q]?"Fewer controls":`More controls (${wt.filter(mt).length})`}</button>`:""}${nt?`<button class="sx-tb" type="button" data-secreset="${Q}">Reset ${At(Fe.toLowerCase())}</button>`:""}</div>`:""}
          ${(()=>{let Te=g()?Ue.filter(et=>et[0].startsWith("sph.")&&!b.has(et[0])).length:0;return Te?`<p class="sx-offn">${Te} more ${Te===1?"control applies":"controls apply"} to the other versions of the Orb.</p>`:Q==="material"&&["chrome","porcelain","bloom"].includes(s.sph?.base)?'<p class="sx-offn">Dispersion applies to glass; this material is opaque.</p>':""})()}
          ${Q==="motion"?`<div class="sx-row full"><span class="sx-lab">Test sound</span><select class="sx-sel" data-snd aria-label="Sound to test">${N.map(([Te,et])=>`<option value="${Te}"${Te===j?" selected":""}>${At(et)}</option>`).join("")}</select></div>
            <div class="sx-acts"><button class="sx-tb" type="button" data-testsnd>Play to test the pulse</button><button class="sx-tb" type="button" data-stir2>Stir</button></div>`:""}
          ${Q==="wave"?'<div class="sx-acts"><button class="sx-tb" type="button" data-trigger>Trigger a wave</button></div>':""}
          </div></section>`}).join("")+'<p class="sx-hint sx-pad">Drag a label to scrub (<span class="sx-kbd">\u21E7</span> \xD710, <span class="sx-kbd">\u2325</span> fine). Gold dots mark values changed from the version; double-click a label to restore it.</p>':A==="designs"?Qe():Rt()}</div>`,u.querySelector("[data-body]").scrollTop=m,Ct()}function Qe(){let m=c.designs();return`<div class="sx-pad">
      <h3 class="sx-h">My designs</h3>
      ${m.length?`<div class="sx-ds">${m.map(h=>`<article class="sx-d${h.id===s.designId?" cur":""}" data-did="${At(h.id)}">
        ${h.thumb?`<img src="${h.thumb}" alt="">`:'<span class="ph"></span>'}
        <div><input value="${At(h.name)}" aria-label="Design name" maxlength="48" data-dn><small>${At(h.familyName||"")} \xB7 ${new Date(h.at).toLocaleDateString()}</small></div>
        <div class="ab"><button class="sx-ib" type="button" data-dopen aria-label="Open" data-tip="Open">${Bt("open")}</button><button class="sx-ib" type="button" data-ddup aria-label="Duplicate" data-tip="Duplicate">${Bt("dup")}</button><button class="sx-ib" type="button" data-ddel aria-label="Delete" data-tip="Delete">${Bt("del")}</button></div>
      </article>`).join("")}</div>`:'<p class="sx-empty">Nothing saved yet. Save keeps the design on this device; it also appears in Account \u2192 My Designs.</p>'}
      <div class="sx-acts" style="margin-bottom:16px"><button class="sx-tb pri" type="button" data-savenew>Save as new design</button>${s.designId?'<button class="sx-tb" type="button" data-new>New from version</button>':""}</div>
      ${s.family==="orb"?`<h3 class="sx-h">Start from a version</h3><div class="sx-vers">${Wt.map(h=>`<button class="sx-ver" type="button" data-ver="${h.id}" aria-pressed="${h.id===s.preset&&!s.designId}" title="${At(h.line)}">${At(h.name)}</button>`).join("")}</div>`:""}
    </div>`}function Rt(){return`<div class="sx-ea">
      ${'<p class="access">Studio is in early access \u2014 free while we build it. Designs stay on this device.</p>'}
      ${Zi("studio")}${Fr({tone:"dark",heading:!1})}
      <h3 class="sx-h" style="margin-top:18px">Shortcuts</h3>
      <p class="sx-hint"><span class="sx-kbd">${Fa}Z</span> undo \xB7 <span class="sx-kbd">${Fa}\u21E7Z</span> redo \xB7 <span class="sx-kbd">${Fa}S</span> save \xB7 <span class="sx-kbd">${Fa}E</span> export \xB7 <span class="sx-kbd">V</span> orbit \xB7 <span class="sx-kbd">L</span> light \xB7 <span class="sx-kbd">Z</span> zoom \xB7 <span class="sx-kbd">R</span> reset view \xB7 <span class="sx-kbd">space</span>+drag orbit</p>
    </div>`}function Ct(){u.querySelectorAll("[data-tab]").forEach(h=>h.addEventListener("click",()=>{A=h.dataset.tab,a.sfx("press"),Ie()})),u.querySelectorAll("[data-chip]").forEach(h=>h.addEventListener("click",()=>{W=h.dataset.chip,a.sfx("press"),Ie()})),u.querySelectorAll("[data-tog]").forEach(h=>h.addEventListener("click",()=>{We()||(q[h.dataset.tog]=!(q[h.dataset.tog]??!0),a.sfx("press"),Ie())})),A==="feedback"&&(en(u,{sfx:h=>a.sfx(h)}),lo(u),mr(u,{sfx:h=>a.sfx(h)})),A==="designs"&&V(),u.querySelectorAll("input[type=range][data-path]").forEach(h=>{h.addEventListener("input",()=>{ie(h.dataset.path,+h.value),Ee(h.dataset.path)}),h.addEventListener("change",()=>{oe(),Ae(),a.sfx("release")})}),u.querySelectorAll("input[type=color][data-path]").forEach(h=>{h.addEventListener("input",()=>{ie(h.dataset.path,h.value);let S=u.querySelector(`[data-hex="${h.dataset.path}"]`);S&&(S.value=h.value)}),h.addEventListener("change",()=>{oe(),Ae()})}),u.querySelectorAll("[data-hex]").forEach(h=>{h.addEventListener("input",()=>{/^#[0-9a-f]{6}$/i.test(h.value)&&(ie(h.dataset.hex,h.value.toLowerCase()),u.querySelector(`input[type=color][data-path="${h.dataset.hex}"]`).value=h.value)}),h.addEventListener("change",()=>{/^#[0-9a-f]{6}$/i.test(h.value)||(h.value=Mt(s,h.dataset.hex)),oe(),Ae()})}),u.querySelectorAll("select[data-path]").forEach(h=>h.addEventListener("change",()=>{if(h.dataset.path==="sph.base"){let[S,K]=gn[h.value];s.sph.material.tint=Vo(S),s.sph.material.accent=Vo(K)}ie(h.dataset.path,h.value),a.sfx("press"),xe.stir(),Ie(),oe()})),u.querySelectorAll("[data-seg]").forEach(h=>h.addEventListener("click",()=>{ie(h.dataset.seg,h.dataset.v),a.sfx("press"),Ie(),oe()})),u.querySelectorAll("[data-num]").forEach(h=>{let S=Re(h.dataset.num);if(!S)return;let[,,K,Q]=S,Fe=oi(S);h.addEventListener("input",()=>{let Ue=parseFloat(h.value);Number.isFinite(Ue)&&(ie(h.dataset.num,ut(Ue/Fe,K,Q)),pe(h.dataset.num))}),h.addEventListener("change",()=>{Ee(h.dataset.num),oe(),Ae()}),h.addEventListener("keydown",Ue=>{if(Ue.key==="Enter"&&h.blur(),Ue.key==="ArrowUp"||Ue.key==="ArrowDown"){Ue.preventDefault();let It=S[4]*(Ue.shiftKey?10:Ue.altKey?.1:1);ie(h.dataset.num,ut(Mt(s,h.dataset.num)+(Ue.key==="ArrowUp"?It:-It),K,Q)),Ee(h.dataset.num),oe()}}),h.addEventListener("focus",()=>h.select())}),u.querySelectorAll("[data-scrub]").forEach(h=>{let S=h.getAttribute("for").replace(/^sx-/,"").replace(/-/g,"."),K=Re(S);if(!K)return;let[,,Q,Fe,Ue]=K;h.addEventListener("pointerdown",It=>{if(It.button)return;It.preventDefault(),h.setPointerCapture(It.pointerId);let nt=It.clientX,ha=Mt(s,S),wt=(Fe-Q)/240,Ye=vt=>{let Te=vt.shiftKey?10:vt.altKey?.1:1,et=ut(ha+(vt.clientX-nt)*wt*Te,Q,Fe);et=Math.round(et/Ue)*Ue,ie(S,+et.toFixed(5)),Ee(S)},mt=()=>{h.removeEventListener("pointermove",Ye),h.removeEventListener("pointerup",mt),h.removeEventListener("pointercancel",mt),oe(),Ae()};h.addEventListener("pointermove",Ye),h.addEventListener("pointerup",mt),h.addEventListener("pointercancel",mt)})});let m=h=>{let S=ke();for(let K of h){let Q=Mt(S,K);Q!==void 0&&ie(K,structuredClone(Q))}oe(),a.sfx("release"),Ie()};u.querySelectorAll(".sx-lab[for]").forEach(h=>h.addEventListener("dblclick",S=>{S.preventDefault(),m([h.getAttribute("for").replace(/^sx-/,"").replace(/-/g,".")])})),u.querySelectorAll("[data-secreset]").forEach(h=>h.addEventListener("click",()=>m((ri(s).find(S=>S[0]===h.dataset.secreset)?.[2]??[]).map(S=>S[0])))),u.querySelectorAll("[data-more]").forEach(h=>h.addEventListener("click",()=>{U[h.dataset.more]=!U[h.dataset.more],a.sfx("press"),Ie()})),u.querySelectorAll("[data-kelvin]").forEach(h=>h.addEventListener("click",()=>{ie("sph.light.colour",yr(+h.dataset.kelvin)),oe(),a.sfx("press"),Ie()})),u.querySelector("[data-snd]")?.addEventListener("change",h=>{j=h.target.value}),u.querySelector("[data-testsnd]")?.addEventListener("click",()=>F()),u.querySelector("[data-stir2]")?.addEventListener("click",()=>xe.stir()),u.querySelector("[data-trigger]")?.addEventListener("click",()=>_a())}function V(){u.querySelectorAll("[data-did]").forEach(m=>{let h=m.dataset.did,S=()=>c.design(h);m.querySelector("[data-dn]").addEventListener("change",K=>{let Q=K.target.value.trim()||"Untitled design";c.renameDesign(h,Q),s.designId===h&&(s.designName=Q,ee(),qe()),a.sfx("confirm")}),m.querySelector("[data-dopen]").addEventListener("click",()=>ae(S())),m.querySelector("[data-ddup]").addEventListener("click",()=>{let K=S();if(!K)return;if(c.designs().length>=40){i("You have 40 designs, the most this browser keeps. Delete one first.");return}let Q={...structuredClone(K),id:Date.now().toString(36),name:`${K.name} copy`.slice(0,48),at:new Date().toISOString()};c.saveDesign(Q)&&(a.sfx("confirm"),Ie())}),m.querySelector("[data-ddel]").addEventListener("click",()=>{let K=S();K&&confirm(`Delete \u201C${K.name}\u201D? This cannot be undone.`)&&(c.deleteDesign(h),s.designId===h&&(delete s.designId,$=null,ee(),Oe()),a.sfx("close"),Ie())})}),u.querySelector("[data-savenew]")?.addEventListener("click",()=>st(!0)),u.querySelector("[data-new]")?.addEventListener("click",()=>bt(s.preset)),u.querySelectorAll("[data-ver]").forEach(m=>m.addEventListener("click",()=>bt(m.dataset.ver)))}function ae(m){m&&(s=ai({...structuredClone(m.draft),family:m.family}),s.designId=m.id,s.designName=m.name,$=JSON.stringify(ge(s)),a.sfx("press"),de(),oe(),i(`Opened \u201C${m.name}\u201D.`))}function pe(m){let h=u.querySelector(`input[type=range][data-path="${m}"]`);h&&(h.value=Mt(s,m),h.style.setProperty("--p",`${(h.value-h.min)/(h.max-h.min)*100}%`))}function Ee(m){let h=u.querySelector(`[data-num="${m}"]`),S=Re(m);h&&S&&document.activeElement!==h&&(h.value=Ge(Mt(s,m),S)),pe(m)}function Ae(){let m=ke();u.querySelectorAll(".sx-lab[for]").forEach(h=>{let S=h.getAttribute("for").replace(/^sx-/,"").replace(/-/g,"."),K=Mt(m,S);K!==void 0&&h.classList.toggle("mod",JSON.stringify(K)!==JSON.stringify(Mt(s,S)))}),u.querySelectorAll("[data-sec]").forEach(h=>{let S=h.querySelectorAll(".sx-lab.mod").length,K=h.querySelector(".n");K&&(K.textContent=S?`${S} changed`:"")}),Oe()}function ie(m,h){let S=m.split("."),K=s;for(let Q of S.slice(0,-1))K=K[Q];K[S.at(-1)]=h,le()}function le(){let m=s.family;if(m==="orb"){let h=g();for(let S of H.children)S.style.visibility=h?"hidden":"";h?d.show(E(),Y()):(ce.setConfig({...s.sph,variant:s.preset}),d.hide())}else{let h=e.chamber,S=s.scene;Object.assign(h,{left:S.left,right:S.right,exposure:S.exposure,yaw:s.view.yaw*ls,pitch:s.view.pitch*ls,platform:!1});let K={dark:!0,envBoost:Wd(.55,1.6,S.env),exposure:S.exposure,left:S.left,right:S.right};if(m==="orb-slider"){let Q=Yt(fa(s.slider.preset).config);Object.assign(Q.light,{strength:s.orb.light.strength,colour:s.orb.light.colour,x:s.orb.light.x,y:s.orb.light.y}),d.show(Q,K)}else m==="orb-wave"||m==="background-pack"?d.show(Yt(fa("original").config),K):d.hide();f.setView({yaw:0,pitch:0}),ft.set({strength:s.wave.strength,scale:s.wave.scale,horizon:m==="background-pack"?s.bg.horizon:.3,lamp:s.bg.lamp}),m==="orb-wave"&&ft.setExposure(s.wave.exposure),m==="background-pack"&&ft.setExposure(s.bg.exposure),ot(),tt()}Se(),ee()}function Se(){let m=Math.round(s.zoom*100);I.innerHTML=s.family==="orb"?`<b>${m}%</b><b>${{orbit:"Orbit",light:"Key light",zoom:"Zoom"}[L]}</b>${L==="light"?`<b>${Math.round(s.sph.light.angle)}\xB0 \xB7 ${Math.round(s.sph.light.height)}\xB0</b>`:""}`:""}function de(){let m=s.family,h=t.querySelector("[data-screen]"),S=t.querySelector("[data-scap]"),K=t.querySelector("[data-kit]");H.hidden=m!=="orb",t.querySelector("[data-zoombar]").hidden=m!=="orb",h.hidden=!(m==="orb-wave"||m==="background-pack"),S.hidden=m!=="orb-slider",K.hidden=m!=="crystal-controls",Nr(),e.removeBackdrop(ft.canvas),h.hidden||(mo(h),e.addBackdrop(ft.canvas),ft.setExposure(m==="background-pack"?s.bg.exposure:s.wave.exposure,!0)),m==="orb-slider"&&(S.innerHTML='<span class="cap-label">slide to enter</span>',S.setAttribute("role","slider"),S.tabIndex=0,S.setAttribute("aria-label","Slide to enter")),m==="crystal-controls"&&(K.innerHTML=`<div class="kit-swatch"><button class="gb primary" type="button">Start project</button><button class="gb" type="button">Secondary</button><input class="gi" placeholder="Enter text" aria-label="Example field"><select class="gsel" aria-label="Example select"><option>Select</option><option>Clear</option></select><button class="gsw" role="switch" type="button" aria-checked="true" aria-label="Example switch"></button><button class="gb gc" type="button" aria-label="Confirm">${p.check}</button></div>`),K.querySelector(".gsw")?.addEventListener("click",Q=>{Q.currentTarget.setAttribute("aria-checked",String(Q.currentTarget.getAttribute("aria-checked")!=="true")),a.sfx("press")}),m!=="orb"&&L==="zoom"&&(L="orbit"),qe(),rt(),Ie(),le(),Je(L,!0)}let Be=0;function ot(){let m=t.querySelector("[data-scap]");if(!m||m.hidden)return;let h=s.slider,S=h.tint,K=h.tintAmount;m.style.background=`linear-gradient(180deg, ${wr(S,.1+K*.35)}, ${wr(S,.03+K*.2)} 50%, ${wr(S,.08+K*.3)})`}function tt(){let m=t.querySelector("[data-kit]");if(!m||m.hidden)return;let h=s.ctl,S=h.depth,K=m.querySelector("style");K||(K=document.createElement("style"),m.append(K)),K.textContent=`.st-kit .gb,.st-kit .gi,.st-kit .gsel{border-radius:${h.radius}px;-webkit-backdrop-filter:blur(${h.blur}px) saturate(1.5);backdrop-filter:blur(${h.blur}px) saturate(1.5)}
      .st-kit .gb:not(.primary){background:linear-gradient(180deg,${wr(h.tint,.3+h.tintAmount*.4)},${wr(h.tint,.08+h.tintAmount*.3)} 50%,${wr(h.tint,.25+h.tintAmount*.35)});
        box-shadow:inset 0 ${S*.3}px ${S*.2}px rgba(255,255,255,.95),inset 0 -${S*.6}px ${S}px -1px rgba(255,255,255,.75),inset 0 0 0 1px rgba(150,158,166,.18),inset 0 -${S*2}px ${S*2.8}px -${S*2}px rgba(120,128,136,.35),0 1px 1px rgba(40,44,50,.1),0 ${S*2}px ${S*4}px -${S*2}px rgba(40,44,50,.38)}`}let De=null,at=!1,Qt=!1;be.addEventListener("pointerdown",m=>{if(m.target.closest("[data-zoombar],.st-cap,.st-kit,.st-screen"))return;let h=Qt;Qt=!1,!(s.family==="orb"&&L==="orbit"&&h&&!at)&&(De={x:m.clientX,y:m.clientY,lx:m.clientX,ly:m.clientY,v:{...s.view},z:s.zoom,l:{...s.sph.light},ol:{...s.orb.light}},be.setPointerCapture(m.pointerId),be.classList.add("grab"))}),be.addEventListener("pointermove",m=>{if(!De)return;let h=m.clientX-De.x,S=m.clientY-De.y,K=at?"orbit":L;if(s.family==="orb")K==="orbit"&&xe.rotate(m.clientX-De.lx,m.clientY-De.ly),K==="light"&&(s.sph.light.angle=(De.l.angle+h*.5+540)%360-180,s.sph.light.height=ut(De.l.height-S*.35,-30,90),le(),Ee("sph.light.angle"),Ee("sph.light.height")),K==="zoom"&&Ne(De.z*Math.exp(-S*.005));else{if(K==="orbit"&&(s.view.yaw=ut(De.v.yaw-h*.25,-60,60),s.view.pitch=ut(De.v.pitch+S*.2,-20,35)),K==="light"){let Q=d.pose.d||300;s.orb.light.x=ut(De.ol.x+h/Q*1.6,-.6,.6),s.orb.light.y=ut(De.ol.y-S/Q*1.6,-.8,.6),Ee("orb.light.x"),Ee("orb.light.y")}le()}De.lx=m.clientX,De.ly=m.clientY});let Dt=1,zt=1/0,Ce={want:NaN,shown:NaN};function Ne(m){s.zoom=li(Dt,m,zt).zoom,Se()}let je=()=>{De&&(De=null,be.classList.remove("grab"),oe(),Ae())};be.addEventListener("pointerup",je),be.addEventListener("pointercancel",je),be.addEventListener("wheel",m=>{s.family==="orb"&&(m.preventDefault(),Ne(s.zoom*Math.exp(-m.deltaY*.0015)),clearTimeout(be._t),be._t=setTimeout(ee,300))},{passive:!1}),t.querySelectorAll("[data-zo]").forEach(m=>m.addEventListener("click",()=>{let h=+m.dataset.zo;Ne(h?s.zoom*(h>0?1.25:.8):1),h||xe.resetView(),ee(),a.sfx("press")})),be.addEventListener("keydown",m=>{let h={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[m.key];if(h){if(m.preventDefault(),s.family==="orb"){L==="light"?(s.sph.light.angle=ut(s.sph.light.angle+h[0]*5,-180,180),s.sph.light.height=ut(s.sph.light.height-h[1]*5,-30,90),le(),Ie(),oe()):L==="zoom"?Ne(s.zoom*(h[1]<0?1.1:h[1]>0?.9:1)):xe.rotate(h[0]*12,h[1]*12);return}L==="orbit"&&(s.view.yaw=ut(s.view.yaw-h[0]*5,-60,60),s.view.pitch=ut(s.view.pitch+h[1]*3,-20,35)),L==="light"&&(s.orb.light.x=ut(s.orb.light.x+h[0]*.05,-.6,.6),s.orb.light.y=ut(s.orb.light.y-h[1]*.05,-.8,.6)),le(),Ie(),oe()}});let Ht=m=>m&&(m.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(m.tagName))&&!(m.type==="range"||m.type==="color");function jt(m){if(!C.hidden){m.key==="Escape"&&it();return}let h=m.metaKey||m.ctrlKey,S=m.key.toLowerCase();if(h&&S==="s"){m.preventDefault(),st();return}if(h&&S==="e"){m.preventDefault(),yt();return}if(!Ht(m.target)){if(h&&S==="z"){m.preventDefault(),Ve(m.shiftKey?1:-1);return}if(h&&S==="y"){m.preventDefault(),Ve(1);return}if(!(h||m.altKey)){if(m.key===" "){at||(at=!0,be.classList.add("t-orbit"),H.style.pointerEvents="none"),(m.target===document.body||be.contains(m.target))&&m.preventDefault();return}S==="v"?Je("orbit"):S==="l"&&(s.family==="orb"||s.family==="orb-slider")?Je("light"):S==="z"&&s.family==="orb"?Je("zoom"):S==="r"&&(Ne(1),xe.resetView(),s.family!=="orb"&&(s.view={yaw:0,pitch:0,zoom:1},le(),oe()),Se(),ee())}}}function Nt(m){m.key===" "&&(at=!1,Je(L))}document.addEventListener("keydown",jt),document.addEventListener("keyup",Nt);let ht=t.querySelector("[data-scap]"),lt=null;ht.addEventListener("pointerdown",m=>{m.stopPropagation(),lt={x:m.clientX,v:Be},ht.setPointerCapture(m.pointerId),a.sfx("press")}),ht.addEventListener("pointermove",m=>{lt&&(Be=ut(lt.v+(m.clientX-lt.x)/(ht.offsetWidth-ht.offsetHeight)))});let Vt=()=>{lt&&(lt=null,a.sfx("release"),f.nudge(.5),Be>.92?(Be=1,a.sfx("confirm")):Be=0)};ht.addEventListener("pointerup",Vt),ht.addEventListener("pointercancel",Vt),ht.addEventListener("keydown",m=>{m.key==="ArrowRight"&&(Be=ut(Be+.1)),m.key==="ArrowLeft"&&(Be=ut(Be-.1))});function _a(){let m=t.querySelector("[data-screen]"),h=m.getBoundingClientRect();ft.impact(h.width/2,h.height*(1-.3)+10,s.wave.strength),f.nudge(.8),a.sfx("detent")}t.querySelector("[data-screen]").addEventListener("pointerdown",m=>{if(s.family!=="orb-wave")return;let h=m.currentTarget.getBoundingClientRect();ft.impact(m.clientX-h.left,m.clientY-h.top,s.wave.strength),a.sfx("detent")});function ge(m){let{designId:h,designName:S,zoom:K,...Q}=m;return Q}async function xt(){try{if(s.family==="orb"&&xe.canvas){let S=xe.canvas,K=Math.min(S.width,S.height),Q=document.createElement("canvas");Q.width=Q.height=240;let Fe=Q.getContext("2d");return Fe.fillStyle="#0b0c0c",Fe.fillRect(0,0,240,240),Fe.drawImage(S,(S.width-K)/2,(S.height-K)/2,K,K,0,0,240,240),Q.toDataURL("image/jpeg",.8)}let m=Xt(),h=await e.exportPNG(m,d.element||document.createElement("div"));if(h){let S=await createImageBitmap(h),K=document.createElement("canvas"),Q=360;return K.width=Q,K.height=Math.round(Q*m.h/m.w),K.getContext("2d").drawImage(S,0,0,K.width,K.height),K.toDataURL("image/jpeg",.78)}}catch{}return null}async function st(m=!1){let h=na(s.family),S=!m&&s.designId||Date.now().toString(36),K=m&&s.designId?`${me()} copy`.slice(0,48):me(),Q=await xt();c.saveDesign({id:S,name:K,family:s.family,familyName:h.name,preset:s.preset,schema:1,at:new Date().toISOString(),draft:ge(s),thumb:Q})?(s.designId=S,s.designName=K,$=JSON.stringify(ge(s)),ee(),a.sfx("confirm"),i("Saved to My designs (on this device)."),qe(),A==="designs"&&Ie()):i("Could not save: this browser\u2019s storage is full or unavailable.")}let Et=()=>({...s.sph,variant:s.preset}),ja=()=>fn(Et(),dr(s.preset));function Sa(m=Kd){let h=ja(),S=360;return`<div data-light-orb data-variant="${s.preset}"${h==="e30"?"":` data-config="${h}"`} style="width:${S}px;height:${S}px"></div>
<script type="module" src="${m}"><\/script>`}function ua(){let m=s.sph.scene,h=m.background==="none"?"#0b0c0c":m.colour;return`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${At(me())} \xB7 The Light Orb</title>
<style>
  html,body{margin:0;height:100%;background:${h}}
  body{display:grid;place-items:center}
  [data-light-orb]{width:min(82vmin,560px)!important;height:min(82vmin,560px)!important}
</style>
</head>
<body>
${Sa()}
</body>
</html>
`}function Wa(){return s.family==="orb"?JSON.stringify({product:"orb",schema:1,name:me(),variant:s.preset,config:Et(),changed:mn(dr(s.preset),Et()),embed:{attribute:"data-config",value:ja()}},null,2):JSON.stringify({schema:1,product:s.family,name:me(),config:s[{"orb-slider":"slider","orb-wave":"wave","background-pack":"bg","crystal-controls":"ctl"}[s.family]],scene:s.scene,note:"Configuration for The Light Orb renderer. Development export; not a licensed product package."},null,2)}let Gt="embed",ga=()=>me().toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")||"light-orb";function yt(){s.family!=="orb"&&(Gt="json"),Ot(),C.hidden=!1,a.sfx("open"),C.querySelector("[data-xtab][aria-selected=true]")?.focus()}function it(){C.hidden=!0,a.sfx("close"),be.focus({preventScroll:!0})}function Ot(){let m=s.family==="orb",h=m?[["embed","Embed code"],["html","HTML page"],["json","JSON"]]:[["json","JSON"]],S={embed:[Sa(),"Paste into any page. The data-config attribute holds your design (only what differs from the version), so it looks and moves exactly like this.",[["copy","Copy code","pri"],["dlsnip","Download snippet"]]],html:[ua(),"A complete page with your Orb, ready to open or upload.",[["dlhtml","Download .html","pri"],["copy","Copy"]]],json:[Wa(),m?"The full configuration. The embed accepts it as data-config too (plain JSON or base64).":"The configuration of this object.",[["dljson","Download .json","pri"],["copy","Copy"]]]}[Gt];C.innerHTML=`<div class="sx-dlg" role="dialog" aria-modal="true" aria-labelledby="sx-xt">
      <div class="sx-dh"><h2 id="sx-xt">Export \xB7 ${At(me())}</h2><button class="sx-ib" type="button" data-xclose aria-label="Close">${Bt("close")}</button></div>
      <div class="sx-tabs" role="tablist">${h.map(([Q,Fe])=>`<button class="sx-tab" role="tab" type="button" data-xtab="${Q}" aria-selected="${Q===Gt}">${Fe}</button>`).join("")}</div>
      <div class="sx-db"><p>${S[1]}</p><textarea class="sx-code" readonly spellcheck="false" aria-label="Code">${At(S[0])}</textarea>
        <div class="sx-acts">${S[2].map(([Q,Fe,Ue])=>`<button class="sx-tb${Ue?" "+Ue:""}" type="button" data-xa="${Q}">${Fe}</button>`).join("")}${m?'<button class="sx-tb" type="button" data-xa="png">Download PNG</button>':""}</div></div></div>`,C.querySelector("[data-xclose]").addEventListener("click",it),C.onclick=Q=>{Q.target===C&&it()},C.querySelectorAll("[data-xtab]").forEach(Q=>Q.addEventListener("click",()=>{Gt=Q.dataset.xtab,a.sfx("press"),Ot(),C.querySelector(`[data-xtab="${Gt}"]`).focus()}));let K=S[0];C.querySelectorAll("[data-xa]").forEach(Q=>Q.addEventListener("click",async()=>{let Fe=Q.dataset.xa;if(Fe==="copy"){let Ue=!1;try{await navigator.clipboard.writeText(K),Ue=!0}catch{C.querySelector("textarea").select(),Ue=document.execCommand?.("copy")}Q.textContent=Ue?"Copied":"Select and copy",a.sfx("confirm"),setTimeout(()=>{Q.textContent=Fe==="copy"&&Gt==="embed"?"Copy code":"Copy"},1600)}Fe==="dlsnip"&&Lt(new Blob([K],{type:"text/plain"}),`${ga()}-embed.txt`),Fe==="dlhtml"&&Lt(new Blob([K],{type:"text/html"}),`${ga()}.html`),Fe==="dljson"&&Lt(new Blob([K],{type:"application/json"}),`${ga()}.json`),Fe==="png"&&Zt()}))}async function Zt(){if(s.family==="orb"&&xe.canvas){xe.canvas.toBlob(m=>{m&&(Lt(m,`${ga()}.png`),i("Downloaded a PNG of the Orb."))});return}if(d.element){let m=await e.exportPNG(Xt(),d.element);m&&Lt(m,`${ga()}.png`)}}function Lt(m,h){let S=document.createElement("a");S.href=URL.createObjectURL(m),S.download=h,document.body.append(S),S.click(),setTimeout(()=>{URL.revokeObjectURL(S.href),S.remove()},1e3),a.sfx("confirm")}function Xt(){let m=be.getBoundingClientRect();return{x:m.left,y:m.top,w:m.width,h:m.height}}function Tr(){let m=document.querySelector(".hd"),h=m?Math.round(m.getBoundingClientRect().bottom):72;J._hh!==h&&(J._hh=h,J.style.setProperty("--sx-top",`${Math.max(0,h)}px`));let S=Xt(),K=s.family,Q=S.x+S.w/2,Fe=t.querySelector("[data-screen]"),Ue=t.querySelector("[data-scap]"),It=t.querySelector("[data-kit]"),nt=innerHeight,ha={warm:0,room:"chamber",stage:S,emission:1,orb:{x:50,y:nt-52,d:46,vis:0}},wt=Ye=>({...ha,product:Ye,grounds:Ye&&Ye.ground?[{y:Ye.ground,x:Ye.x,d:Ye.d}]:[]});if(K==="orb"){let Ye=Math.min(S.w-48,S.h-48)*.74,mt=$a=>{let _t=$a?.getBoundingClientRect();return _t&&_t.width>0&&_t.height>0?{l:_t.left,t:_t.top,r:_t.right,b:_t.bottom}:null},vt=[ve,t.querySelector("[data-zoombar]"),I,B,u,se].map(mt).filter(Boolean),Te=Gd({l:S.x,t:S.y,r:S.x+S.w,b:S.y+S.h},vt,innerWidth<=820?16:24,Ud(s.sph.scene.size)),et=S.w>80&&S.h>80,ia=et?Xd(Ce,s.zoom,Ye,Te):li(Ye,s.zoom,Te);et&&(Dt=Ye,zt=Te,ia.zoom!==s.zoom&&(s.zoom=ia.zoom,Se()));let Mr=Math.floor(ia.size);if(H._s!==Mr&&(H._s=Mr,H.style.width=H.style.height=`${Mr}px`),xe.setSpeech(a.playing?a.energy():0),!g())return wt(null);let zo=performance.now()/1e3,qr=Me?Math.min(.05,zo-Me):0;Me=zo,De||(ze+=(s.sph.motion.spin??0)*Math.PI*2*qr*.25,f.setObjectYaw(ze));let La=H.getBoundingClientRect();return wt({x:La.left+La.width/2,y:La.top+La.height/2,d:La.width*.9*(s.sph.scene.size??1),vis:1,snap:!0})}if(K==="orb-slider"){let Ye=s.slider,mt=Math.min(1,(S.w-40)/Ye.length),vt=Ye.length*mt,Te=Ye.height*mt;Object.assign(Ue.style,{left:`${Q-vt/2}px`,top:`${S.y+S.h*.5-Te/2}px`,width:`${vt}px`,height:`${Te}px`});let et=Te*.84,ia=(Te-et)/2;return wt({x:Q-vt/2+ia+et/2+Be*(vt-Te),y:S.y+S.h*.5,d:et,vis:1,snap:!0})}if(K==="orb-wave"||K==="background-pack"){let Ye=Math.min(S.w*.86,900),mt=Math.min(S.h*.72,Ye*.62);Object.assign(Fe.style,{left:`${Q-Ye/2}px`,top:`${S.y+S.h*.5-mt/2}px`,width:`${Ye}px`,height:`${mt}px`});let vt=K==="background-pack"?s.bg.horizon:.3,Te=Math.min(90,Ye*.12),et=mt*(1-vt)+Te*.1-Te/2;return ft.setOrb({x:Ye/2,y:et,d:Te}),wt({x:Q,y:S.y+S.h*.5-mt/2+et,d:Te,vis:1})}return K==="crystal-controls"&&Object.assign(It.style,{left:`${S.x+20}px`,top:`${S.y+20}px`,width:`${S.w-40}px`,height:`${S.h-40}px`}),wt(null)}return de(),{frame:Tr,reapply:()=>le(),voiceResponse:()=>s.family==="orb"?ut(s.sph.motion.speech*.6):.6,leave(){X(),M(),document.removeEventListener("keydown",jt),document.removeEventListener("keyup",Nt),xe.dispose(),Nr(),e.removeBackdrop(ft.canvas),document.body.classList.remove("dark-ui","sx-on"),d.hide(),Object.assign(e.chamber,{yaw:0,pitch:0})},get draft(){return s}}}function wr(e,a){let r=parseInt(e.slice(1),16);return`rgba(${r>>16&255},${r>>8&255},${r&255},${a.toFixed(3)})`}function ms(e){let a=null,r=null,t=null,l={},p={emission:1},i=document.createElement("div");i.className="x-product",i.style.cssText="position:fixed;inset:0;pointer-events:none;z-index:31",document.body.append(i);let d={x:-999,y:-999,d:100,vis:0},c={x:-999,y:-999,d:100,vis:0,vx:0,vy:0,vd:0},f=!0,g=!1,b=$=>{$.persisted||E()};addEventListener("pagehide",b);function E(){g||(g=!0,f=!0,removeEventListener("pagehide",b),a?.dispose(),a=null,t=null,l={},i.remove())}function Y(){return g||a||r||(r=Bi({container:i,diameter:240,driven:!0,background:xa().orbBackground}).then($=>{if(g){$.dispose(),r=null;return}return a=$,r=null,$.attachPointer(document.createElement("div"))(),$.setBackdrop((v,z)=>{if(l.dark===!0)return e.drawBackdrop(v,z,c);let N=v.createRadialGradient(z.extent*.5,z.extent*.4,0,z.extent*.5,z.extent*.4,z.extent*.75);N.addColorStop(0,"#fbfbfa"),N.addColorStop(.7,"#e3e5e4"),N.addColorStop(1,"#d6d8d7"),v.fillStyle=N,v.fillRect(0,0,z.extent,z.extent)}),$.setVisibility(0),$.tick(performance.now()),t&&s(),$}).catch(()=>{r=null})),r}function s(){a&&t&&(p=uo(a,t,{lightStage:l.dark!==!0,...l}),a.setEmission(Math.min(1.4,p.emission)))}return{dispose:E,get orb(){return a},get element(){return a?.element},get output(){return p},show($,v={}){g||(t=Yt($),l=v,f=!1,Y(),s())},update($,v=l){g||(t=Yt($),l=v,s())},reapply(){g||s()},hide(){f=!0,a&&(a.setVisibility(0),a.setView({yaw:0,pitch:0}),a.setObjectYaw(0),a.setSpeech(0),a.tick(performance.now())),c.vis=0,c.x=-999},attachPointer($){return a?a.attachPointer($,{range:"volume"}):(Y()?.then(v=>v?.attachPointer($,{range:"volume"})),null)},frame($){if(!a)return;if(!$||f){(c.vis>0||a.element.style.visibility!=="hidden")&&(c.vis=0,a.setVisibility(0),a.tick(performance.now()));return}let v=1/60,z=9;if($.snap||c.x<-900)Object.assign(c,{x:$.x,y:$.y,d:$.d,vx:0,vy:0,vd:0});else if(Math.abs($.d-c.d)<2&&Math.abs(c.vd)<1)Object.assign(c,{x:$.x,y:$.y,vx:0,vy:0});else for(let N of["x","y","d"]){let j="v"+N;c[j]+=(z*z*($[N]-c[N])-2*z*c[j])*v,c[N]+=c[j]*v}c.vis+=(($.vis??1)-c.vis)*.2,a.holdRaster(Math.ceil(Math.max(c.d,$.d,120)*1.06)),a.setPose({x:c.x,y:c.y,diameter:c.d}),a.setVisibility(c.vis),a.tick(performance.now())},pose:c}}var di=typeof window<"u"?window.SpeechRecognition||window.webkitSpeechRecognition:null,ci=!!di;function bs({onresult:e,onend:a,onerror:r,lang:t}){if(!di)return r?.("unsupported"),null;let l=new di;l.lang=t||navigator.language||"en-US",l.interimResults=!0,l.maxAlternatives=1,l.continuous=!1;let p="",i="";l.onresult=d=>{i=[...d.results].map(c=>c[0].transcript).join(" "),d.results[d.results.length-1].isFinal&&(p=i),e?.(i,!!p)},l.onerror=d=>r?.(d.error),l.onend=()=>a?.(p||i);try{l.start()}catch{return r?.("busy"),null}return l}var fs=e=>String(e).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/[^a-z0-9\s]/g," ").replace(/\s+/g," ").trim(),ya=(e,...a)=>a.some(r=>new RegExp(`\\b${r}\\b`).test(e)),ic={home:["home","start","beginning","inicio","principio","portada"],products:[...Ua[0].words,"productos","producto","tienda","objetos"],templates:[...Ua[1].words,"plantillas","plantilla","composiciones"],studio:[...Ua[2].words,"estudio","editar","personalizar","disenar"],sound:[...Ua[3].words,"sonido","sonidos","voces","escuchar","audio"],membership:["membership","member","plans","plan","pricing","price","prices","membresia","miembro","planes","precio","precios","cuesta","cost"],account:["account","profile","downloads","cuenta","perfil","descargas"],signin:["sign in","log in","login","iniciar sesion","entrar"]},nc={home:"#/",membership:"#/membership",account:"#/account",signin:"#/signin"},sc={"orb-slider":["slider","deslizador"],"orb-wave":["wave","ola","onda","ripple"],"background-pack":["background","backgrounds","fondo","fondos"],"crystal-controls":["controls","buttons","controles","botones","crystal"]},la=(e,a={})=>({say:e.text,id:e.id,lang:e.lang??"en",...a});function vo(){return"en"}function xs(e,{here:a,presentation:r,lang:t="en"}){let l=fs(e),p=vo(e,t),i=c=>pr(c,p);if(!l)return la(i("reply.missed"),{intent:"fallback"});if(l.split(" ").length<=3&&ya(l,"stop","quiet","silence","shh","para","calla","callate","silencio","basta"))return{say:"",stop:!0,command:!0};if(ya(l,"where am i","where are we","donde estoy","donde estamos","que es esto","what is this","what is here","que hay aqui"))return la(r(p),{intent:"where"});if(ya(l,"help","what can you do","what can i do","ayuda","ayudame","que puedes hacer","que puedo hacer"))return la(i("reply.help"),{intent:"help"});if(ya(l,"thank you","thanks","gracias"))return la(i("reply.thanks"),{intent:"thanks"});if(ya(l,"who are you","what are you","quien eres","que eres","como te llamas","your name"))return la(i("reply.who"),{intent:"who"});if(ya(l,"back","go back","atras","volver","vuelve"))return la(i("reply.back"),{back:!0,command:!0});for(let[c,f]of Object.entries(sc))if(ya(l,...f)){let g=ba.find(b=>b.id===c&&b.published!==!1);if(g)return la(qn(g),{go:`#/products/${c}`,quiet:!0,command:!0})}let d=[...St,...Wo].find(c=>c.published!==!1&&[c.name,c.label,c.id].filter(Boolean).some(f=>ya(l,fs(f))));if(d)return la(An(d),{go:d.sector?`#/${d.sector}/${d.id}`:`#/templates/${d.id}`,quiet:!0,command:!0});for(let[c,f]of Object.entries(ic))if(ya(l,...f)){if(c===a){let g=r(p);return la(p==="es"?{text:`Ya estamos aqu\xED. ${g.text}`,lang:"es"}:Mn(g),{command:!0})}return{go:nc[c]??`#/${c}`,command:!0}}return l.split(" ").length<=5&&ya(l,"hello","hi","hey","hola","buenas","buenos dias","buenas tardes","buenas noches","good morning","good evening")?la(i("reply.intro"),{intent:"hello"}):ya(l,"the orb","orb","esfera","la orb","bola")?la(p==="es"?{text:"Aqu\xED est\xE1 la Orb. Prueba sus veinte versiones.",lang:"es"}:Cn(),{go:`#/products/${ba[0].id}`,quiet:!0}):la(i("reply.unknown"),{intent:"fallback"})}var vs=()=>!!ao,lc=new Set(["#/","#/products","#/templates","#/studio","#/sound","#/design","#/about","#/membership","#/account","#/privacy","#/terms","#/licence","#/signin","#/signup","#/changelog",...St.map(e=>e.sector?`#/${e.sector}`:`#/templates/${e.id}`),...Wo.filter(e=>e.published!==!1).map(e=>`#/${e.sector}/${e.id}`)]);function dc(e){if(typeof e!="string"||!e.startsWith("#/"))return;let a=no[e.slice(2)],r=a?`#/${a}`:e;if(lc.has(r))return r;let t=/^#\/products\/([a-z0-9-]+)(?:\?variant=[a-z0-9-]+)?$/.exec(r);return t&&ba.some(l=>l.id===t[1]&&l.published!==!1)?r:void 0}async function ys(e,a,{timeout:r=8e3}={}){if(!ao)throw new Error("disabled");let t=new AbortController,l=setTimeout(()=>t.abort(),r);try{let p=await fetch(ao,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({messages:e,page:a}),signal:t.signal});if(!p.ok)throw new Error(`http ${p.status}`);let i=await p.json(),d=typeof i.say=="string"?i.say.trim().slice(0,600):"";if(!d)throw new Error("empty");return{say:d,go:dc(i.go)}}finally{clearTimeout(l)}}var pi=()=>import("./chunk-HVE5OTBS.js"),Ut={saved:"lightorb:saved",designs:"lightorb:designs",profile:"lightorb:profile"},Ca=(e,a)=>{try{return JSON.parse(localStorage.getItem(e))??a}catch{return a}},Yr=(e,a)=>{try{return localStorage.setItem(e,JSON.stringify(a)),!0}catch{return!1}},gt={saved:()=>Ca(Ut.saved,[]),isSaved:(e,a)=>Ca(Ut.saved,[]).some(r=>r.type===e&&r.id===a),toggleSaved(e,a,r,t){let l=Ca(Ut.saved,[]),p=l.findIndex(i=>i.type===e&&i.id===a);return p>=0?l.splice(p,1):l.unshift({type:e,id:a,name:r,href:t,at:new Date().toISOString()}),Yr(Ut.saved,l),p<0},designs:()=>Ca(Ut.designs,[]),design:e=>Ca(Ut.designs,[]).find(a=>a.id===e),saveDesign(e){let a=Ca(Ut.designs,[]),r=a.findIndex(t=>t.id===e.id);return r>=0?a[r]=e:a.unshift(e),Yr(Ut.designs,a.slice(0,40))},renameDesign(e,a){let r=Ca(Ut.designs,[]),t=r.find(l=>l.id===e);t&&(t.name=a,Yr(Ut.designs,r))},deleteDesign(e){Yr(Ut.designs,Ca(Ut.designs,[]).filter(a=>a.id!==e))},profile:()=>Ca(Ut.profile,null),setProfile:e=>Yr(Ut.profile,e)},ws=[["profile","Profile"],["designs","My Designs"],["saved","Saved"],["downloads","Downloads"]],cc='<p class="note">Your designs and saved items are kept in this browser. Accounts that sync across devices come later; your early-access email will carry over.</p>';function Qa(e,a,r="profile"){if(Kt){pi().then(d=>d.accountLive(e,a,r,ks));return}let{esc:t,audio:l}=a;ws.some(d=>d[0]===r)||(r="profile");let p=gt.profile();e.innerHTML=`
    <section class="dest acct">
      <header class="dh"><p class="kicker">Account${p?.email?" \xB7 Early access":""}</p><h1>${p?.name?t(p.name):"Your space"}</h1>${cc}</header>
      <nav class="segbar acct-tabs" aria-label="Account">${ws.map(([d,c])=>`<a class="pill" href="#/account/${d}" ${d===r?'aria-current="page" aria-pressed="true"':""}>${c}</a>`).join("")}</nav>
      <div class="acct-body" data-body></div>
      ${Or()}
    </section>${a.footer()}`;let i=e.querySelector("[data-body]");if(r==="profile"){let d=p?.email;i.innerHTML=`${d?"":`<div class="joincta glass"><h2>Join early access</h2><p>Free. Leave your email and we tell you when new pieces and Studio updates open. Your designs stay on this device either way.</p>
        <div class="acts eq"><a class="gb small primary" href="#/signup">Join early access</a><a class="gb small" href="#/signin">I already joined</a></div></div>`}
      <form class="form" data-prof>
        <label class="fl"><span>Display name</span><input class="gi" name="name" value="${t(p?.name||"")}" placeholder="How the site greets you" maxlength="40" autocomplete="name"></label>
        <div class="acts"><button class="gb primary" type="submit">Save on this device</button>${p?'<button class="gb" type="button" data-forget>Sign out on this device</button>':""}</div>
        <p class="note" data-profmsg role="status" aria-live="polite"></p>
      </form>
      <div class="kv"><span>Email</span><b>${d?t(p.email):"Not joined yet"}</b>${p?.joined?`<span>Joined</span><b>${new Date(p.joined).toLocaleDateString()}</b>`:""}<span>Plan</span><b>${"Early access \xB7 free"}</b><span>Sound</span><b>${l.prefs.master?"On":"Off"}</b><span>Narration</span><b>${l.prefs.guide?"On":"Off"}</b><span>Guide voice</span><b><a href="#/sound">${t(qa(l.prefs.voice).name)}</a></b></div>`,i.querySelector("[data-prof]").addEventListener("submit",c=>{c.preventDefault();let f=c.target.name.value.trim(),g={...gt.profile()??{},name:f};f||delete g.name,gt.setProfile(Object.keys(g).length?g:null),l.sfx("confirm"),Qa(e,a,"profile"),e.querySelector("[data-profmsg]").textContent="Saved on this device."}),i.querySelector("[data-prof] .gi").addEventListener("input",c=>{c.isTrusted&&l.sfx("type")}),i.querySelector("[data-forget]")?.addEventListener("click",()=>{if(confirm("Forget your name and email on this browser? Your designs and saved items stay.")){try{localStorage.removeItem(Ut.profile)}catch{}Qa(e,a,"profile")}})}ks(e,a,i,r)}function ks(e,a,r,t){let{esc:l,audio:p}=a;if(t==="designs"){let i=gt.designs();r.innerHTML=i.length?`<div class="dgrid">${i.map(d=>`<article class="dc" data-d="${d.id}">
        <a class="dc-img" href="#/studio?design=${d.id}" aria-label="Open ${l(d.name)} in Studio">${d.thumb?`<img src="${d.thumb}" alt="">`:""}</a>
        <input class="dc-n gi" value="${l(d.name)}" aria-label="Design name" maxlength="48">
        <p class="note">${l(d.familyName)} \xB7 ${new Date(d.at).toLocaleDateString()}</p>
        <div class="acts"><a class="gb small primary" href="#/studio?design=${d.id}">Open in Studio</a><button class="gb small" type="button" data-dup>Duplicate</button><button class="gb small" type="button" data-del>Delete</button></div></article>`).join("")}</div>`:'<div class="empty"><h2>No designs yet</h2><p>Designs you save in Studio appear here, with a picture of each one.</p><a class="gb primary" href="#/products">Browse products</a></div>',r.querySelectorAll("[data-d]").forEach(d=>{let c=d.dataset.d,f=d.querySelector(".dc-n");f.addEventListener("change",()=>{gt.renameDesign(c,f.value.trim()||"Untitled design"),p.sfx("confirm")}),f.addEventListener("input",g=>{g.isTrusted&&p.sfx("type")}),d.querySelector("[data-dup]").addEventListener("click",()=>{let g=gt.designs().find(E=>E.id===c);if(!g)return;if(gt.designs().length>=40){let E=d.querySelector("[data-dup]");E.textContent="Limit of 40 \u2014 delete one first",E.disabled=!0;return}let b={...structuredClone(g),id:Date.now().toString(36),name:`${g.name} copy`.slice(0,48),at:new Date().toISOString()};gt.saveDesign(b)&&(p.sfx("confirm"),Qa(e,a,"designs"))}),d.querySelector("[data-del]").addEventListener("click",()=>{confirm(`Delete \u201C${f.value}\u201D? This cannot be undone.`)&&(gt.deleteDesign(c),p.sfx("close"),Qa(e,a,"designs"))})})}if(t==="saved"){let i=gt.saved();r.innerHTML=i.length?`<ul class="slist">${i.map((d,c)=>`<li><span class="kicker">${d.type}</span><a href="${d.href}">${l(d.name)}</a><button class="pill" type="button" data-rm="${c}">Remove</button></li>`).join("")}</ul>`:'<div class="empty"><h2>Nothing saved yet</h2><p>Save products, templates and sounds to find them here.</p><a class="gb primary" href="#/products">Explore products</a></div>',r.querySelectorAll("[data-rm]").forEach(d=>d.addEventListener("click",()=>{let c=i[+d.dataset.rm];gt.toggleSaved(c.type,c.id),p.sfx("close"),Qa(e,a,"saved")}))}t==="downloads"&&(r.innerHTML=ra?'<div class="empty"><h2>Nothing to buy right now</h2><p>During early access there is nothing to buy: explore every piece and request a piece\u2019s source code from its page.</p><div class="acts eq"><a class="gb primary" href="#/products">Browse products</a><a class="gb" href="#/studio">Studio \xB7 coming soon</a></div></div>':'<div class="empty"><h2>Everything is free right now</h2><p>During early access there is nothing to buy: take The Orb with its embed code from its product page.</p><div class="acts eq"><a class="gb primary" href="#/products">Browse products</a><a class="gb" href="#/studio">Studio \xB7 coming soon</a></div></div>',r.querySelector("[data-restore]")?.addEventListener("click",()=>Da.restore()))}function ui(e,a,r){if(Kt){pi().then(i=>i.signLive(e,a,r));return}let t=r==="up",l=gt.profile();e.innerHTML=`
    <section class="dest sign">
      <header class="dh"><p class="kicker">Early access \xB7 free</p><h1>${t?"Join early access":"Welcome back"}</h1>
        <p class="dh-l">${t?"Everything is free while we build it. Leave your email and we write when new pieces and Studio updates open. Your designs are saved on this device.":"There are no passwords yet. Enter the email you joined with to use it on this device; your designs from another browser stay there until accounts sync."}</p></header>
      ${l?.email?`<div class="joined glass"><p class="kicker">Already in</p><h2>You joined as ${a.esc(l.email)}</h2><div class="acts eq"><a class="gb small primary" href="#/products">Browse products</a><a class="gb small" href="#/account">Your account</a></div></div>`:""}
      <form class="form" data-sign novalidate${l?.email?" hidden":""}>
        ${t?'<label class="fl"><span>Name <i class="opt">(optional)</i></span><input class="gi" name="name" autocomplete="name" maxlength="40" placeholder="How the site greets you"></label>':""}
        <label class="fl"><span>Email</span><input class="gi" type="email" name="email" autocomplete="email" inputmode="email" required placeholder="you@example.com"></label>
        <div class="acts"><button class="gb primary" type="submit"><span>${t?"Join early access":"Continue"}</span></button><a class="gb" href="#/products">Browse products without joining</a></div>
        <p class="note" data-signmsg role="status" aria-live="polite">We only keep your email${t?" and name":""} to tell you about new pieces and Studio updates. See <a href="#/privacy">privacy</a>; leave any time.</p>
        <p class="note">${t?'Already joined? <a href="#/signin">Use your email here</a>':'New here? <a href="#/signup">Join early access</a>'}</p>
      </form>
      ${Or()}
    </section>${a.footer()}`;let p=e.querySelector("[data-sign]");p.addEventListener("submit",async i=>{i.preventDefault();let d=p.querySelector("[data-signmsg]"),c=p.querySelector("button[type=submit]"),f=p.email.value.trim();if(!Aa(f)){d.textContent="Please enter a valid email address.",p.email.focus();return}c.disabled=!0,c.setAttribute("aria-busy","true");let g=await Ji({email:f,name:p.name?.value,source:"signup"});if(!g.ok){d.textContent=g.error,c.disabled=!1,c.removeAttribute("aria-busy");return}a.audio.sfx("confirm");let b=document.createElement("div");b.innerHTML=Qi(f);let E=b.firstElementChild;p.replaceWith(E),E.focus({preventScroll:!0})})}function Ss(e,a){if(Kt){pi().then(p=>p.membershipLive(e,a));return}let r=Ki,t=gt.profile(),l=r.plans.map(p=>`<article class="plan soon"><p class="kicker">After launch \xB7 preview</p><h2>${p.name}</h2><p>${p.line}</p><ul>${p.points.map(i=>`<li>${i}</li>`).join("")}</ul></article>`).join("");e.innerHTML=`
    <section class="dest memb">
      ${ra?'<header class="dh"><p class="kicker">Membership</p><h1>Free to explore, while it takes shape</h1><p class="dh-l">The pieces are open to try while The Light Orb is being built. Source code is available on request, piece by piece. Membership is not open yet.</p></header>':'<header class="dh"><p class="kicker">Membership</p><h1>Early access is free</h1><p class="dh-l">Everything is open while we build it: Studio, The Orb with its embed code, and each piece as it arrives. What you take now stays free to use. Paid plans come later.</p></header>'}
      <div class="memb-sl glass">${Fr()}</div>
      ${ra?`<article class="plan em now"><p class="kicker">Current plan</p><h2>Early access</h2><p>Everything on the site is open to explore, for everyone.</p>
        <ul><li>Studio: coming soon \u2014 join its list above</li><li>The Orb in twenty-six versions</li><li>New pieces as they open</li><li>Source code on request, piece by piece</li></ul>`:`<article class="plan em now"><p class="kicker">Current plan</p><h2>Early access \u2014 free</h2><p>Everything on the site, for everyone.</p>
        <ul><li>Studio: coming soon \u2014 join its list above</li><li>The Orb in twenty-six versions, with its embed code</li><li>New pieces as they open, free while in early access</li></ul>`}
        <div class="acts eq">${t?.email?'<span class="pill" aria-disabled="true">You\u2019re in</span>':'<a class="gb primary" href="#/signup">Join early access</a>'}<a class="gb" href="#/studio">Studio \xB7 coming soon</a></div></article>
      <h2 class="plans-h">Plans after launch</h2><p class="note plans-n">A preview of how The Light Orb will work after early access. Prices are not set yet.</p>
      <div class="plans">${l}</div>
      ${Or()}
    </section>${a.footer()}`,e.querySelectorAll("[data-join]").forEach(p=>p.addEventListener("click",()=>Da.subscribe(p.dataset.join))),mr(e,{sfx:p=>a.audio?.sfx?.(p)})}var $s=e=>String(e).replace(/[&<>"]/g,a=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[a]),Es=`<p class="am-t">Your account</p>
  <a class="gb small primary" href="#/signin" role="menuitem">Sign in</a>
  <a class="gb small" href="#/signup" role="menuitem">Create a free account</a>
  <a class="am-l" href="#/membership" role="menuitem">See plans</a>`;function Ls(e,{sfx:a=()=>{}}={}){if(!Kt)return;let r=e.querySelector("[data-acctbtn]"),t=e.querySelector("[data-acctp]");if(!r||!t)return;let l=0,p=()=>{t.hidden=!0,r.setAttribute("aria-expanded","false")},i=c=>{let f=c.profile.display_name;t.innerHTML=`<div class="am-who"><b>${$s(f||c.user.email)}</b>${f?`<small>${$s(c.user.email)}</small>`:""}<span class="am-plan">${c.plan.name}</span></div>
      <a class="am-l" href="#/account" role="menuitem">Account</a>
      <a class="am-l" href="#/membership" role="menuitem">${c.plan.id==="free"?"Plans":"Your plan"}</a>
      <button class="am-l" type="button" role="menuitem" data-amout>Sign out</button>`,t.querySelector("[data-amout]").addEventListener("click",async()=>{await tn().signOut("local"),a("close"),p(),location.hash="#/signin"})};async function d(){let c=++l;if(t.hidden=!1,r.setAttribute("aria-expanded","true"),!an()){t.innerHTML=Es;return}let f=nn();f?i(f):t.innerHTML='<p class="am-t">Your account</p><p class="note"><span class="think" role="status">One moment<span class="think-d" aria-hidden="true"><i></i><i></i><i></i></span></span></p>';let g=await on().catch(()=>f);if(!(c!==l||t.hidden)){if(!g){t.innerHTML=Es;return}sn(g,f)||i(g)}}r.addEventListener("click",c=>{c.preventDefault(),t.hidden?(a("open"),d()):p()}),document.addEventListener("click",c=>{!t.hidden&&!c.target.closest(".acctw")&&p()}),addEventListener("keydown",c=>{c.key==="Escape"&&!t.hidden&&(p(),r.focus())}),addEventListener("hashchange",p),ln()}var Ts=`<svg class="wm-o" viewBox="0 0 100 100" aria-hidden="true" focusable="false"><defs><mask id="wm-counter"><rect width="100" height="100" fill="#fff"/>
  <path fill="#000" d="M49 9C31 9 23 29 23 50c0 24 12 42 30 42 15 0 23-9 23-20 0-9-7-12-11-21-4-9-2-19 0-27 1-9-5-15-16-15z"/></mask></defs>
  <circle cx="50" cy="50" r="46" fill="currentColor" mask="url(#wm-counter)"/></svg>`,Ur=`<span class="wm-t">The Light</span>${Ts}<span class="wm-t wm-rb">rb</span>`,yo=Ts;var pc=new Set(["orb","orb-slider","crystal-controls"]),wo={orbVersion:aa["orb-version"].eur,orbAll:aa["orb-all"].eur,"orb-slider":aa["orb-slider"].eur,"crystal-controls":aa["crystal-controls"].eur,lens:aa.lens.eur,type:aa.type.eur,"the-light-orb":aa["the-light-orb"].eur,berries:aa.berries.eur,brunito:aa.brunito.eur},uc=new Set(["light-orb","voice-orb"]),gc=new Set(["berries","brunito","beauty"]),hc=e=>e==="orb"?"orb-version":e,Ms=e=>aa[hc(e)]?.later??null,kr=(e,a,r="")=>`<p class="price-big"${r}><b data-price>${e.label}</b>${!e.free&&!e.ask&&Ms(a)?`<s data-was>${Ms(a)} \u20AC</s><span class="price-tag">Launch price</span>`:""}</p>`,qs=e=>aa[e]?.later?`Launch price \xB7 later ${aa[e].later} \u20AC. `:"";function da(e,a=null){if(uc.has(e))return{free:!1,ask:!0,eur:null,label:"Price on request",note:"Ask for a price: one email, a reply from me."};if(pc.has(e)&&(!a||a==="clear"))return{free:!0,ask:!1,eur:0,label:"Free",note:"Free: request its code and I will send it."};if(e==="orb")return{free:!1,ask:!1,eur:wo.orbVersion,label:`${wo.orbVersion} \u20AC`,note:`${qs("orb-version")}All 26 versions: ${wo.orbAll} \u20AC. Included in the Lifetime Pass.`};let r=wo[e];return r==null?{free:!1,ask:!1,eur:null,label:"Price soon",note:""}:{free:!1,ask:!1,eur:r,label:`${r} \u20AC`,note:qs(e)+(gc.has(e)?"A complete website. Not part of the Lifetime Pass.":"Included in the Lifetime Pass.")}}var Vr="Checkout opens soon \u2014 nothing can be bought yet.";var Ba=Math.min(2,window.devicePixelRatio||1),js=matchMedia("(prefers-reduced-motion: reduce)").matches,ct=(e,a,r)=>e<a?a:e>r?r:e,wa=Math.random,Za=null,Os=e=>{Za=e},ko=(e,a=.5)=>{Is&&Za&&Za.sfx(e,Number.isFinite(a)?a:.5)},er={squish(e){ko(e>.45?"level":"detent",ct(e,0,1))},glass(){ko("select")},twang(e){ko("level",ct(e/160,0,1))},thunk(e){ko("detent",ct(1/e,0,1))}},Gr=new Set;new MutationObserver(()=>Gr.forEach(e=>e.retheme?.())).observe(document.documentElement,{attributes:!0,attributeFilter:["data-theme"]});var gi=0,hi=0,Is=!1,As=0,mc=matchMedia("(pointer: coarse)").matches,Ps=-1e9;addEventListener("scroll",()=>{Ps=performance.now()},{capture:!0,passive:!0});function Rs(e){let a=Math.min(.033,(e-hi)/1e3);hi=e;let r=e/1e3,t=e-Ps<140;if(!document.hidden){As++;let l=0;for(let p of Gr)if(p.vis&&(!Is||p.detail)){if(!p.detail&&t){p.acc=Math.min(.1,(p.acc||0)+a);continue}if(!p.detail&&mc&&(l+++As)%2){p.acc=(p.acc||0)+a;continue}p.step(a+(p.detail?0:p.acc||0),r),p.acc=0}}gi=Gr.size?requestAnimationFrame(Rs):0}function fc(e,a,r={}){let t=a(e,r);t.cv=e,t.vis=!1,t.lastUser=-1e9,t.detail=!!r.detail,t.autoOn=i=>r.auto!==!1&&!js&&i-t.lastUser>2400,t.io=new IntersectionObserver(i=>i.forEach(d=>t.vis=d.isIntersecting),{rootMargin:"80px"}),t.io.observe(e),t.ro=new ResizeObserver(()=>{let i=e.getBoundingClientRect();i.width>2&&i.height>2&&(t.resize(i.width,i.height),t.step(0,performance.now()/1e3))}),t.ro.observe(e);let l=i=>{let d=e.getBoundingClientRect();return[i.clientX-d.left,i.clientY-d.top]},p=(i,d)=>e.addEventListener(i,c=>{if(!t.ptr)return;let[f,g]=l(c);if(t.ptr(d,f,g,c)!==!1&&(t.lastUser=performance.now()/1e3),d==="down"&&t.detail){try{e.setPointerCapture(c.pointerId)}catch{}t.drag={x:f,y:g,t:performance.now()}}if(t.detail&&Za)if(d==="move"&&t.drag){let b=performance.now(),E=Math.hypot(f-t.drag.x,g-t.drag.y)/Math.max(8,b-t.drag.t)*1e3;t.drag={x:f,y:g,t:b},Za.friction(Number.isFinite(E)?Math.min(1,E/700):0)}else(d==="up"||d==="leave")&&(t.drag=null,Za.friction(0))});return p("pointerdown","down"),p("pointermove","move"),p("pointerup","up"),p("pointercancel","up"),p("pointerleave","leave"),Gr.add(t),gi||(hi=performance.now(),gi=requestAnimationFrame(Rs)),t}function bc(e){e.io.disconnect(),e.ro.disconnect(),Gr.delete(e)}function xc(e,a){let r=!a.detail,t=e.getContext("2d"),l=document.createElement("canvas"),p=l.getContext("2d"),i=[{abs:[.035,.014,.008],inner:0,scatter:0,sc:[0,0,0],fres:.85,shadow:.09,caustic:22},{abs:[0,0,0],inner:.08,scatter:.82,sc:[250,250,248],fres:.35,shadow:.14,caustic:6},{abs:[1.25,1.2,1.12],inner:.12,scatter:.04,sc:[90,92,95],fres:.7,shadow:.2,caustic:4}],d={tint:0,stiff:220,damp:7},c=r?72:112,f=5200*Math.pow((c-1)/(r?63:103),2),g=.34,b={x:0,y:0,down:!1,press:0,max:1,cx:0,cy:0,t0:0,was:!1},E,Y,s,$,v,z,N,j,F,_,X,M,L,A,W,k,q,U,ee,oe,J,se,ve,be,H,u,C=.01,I=1,B=0,R,ce,ze,Me,xe,me=!1,qe=!1,Oe=!1,Ve=()=>document.documentElement.dataset.theme==="dark",bt=Ve(),rt=(ke,we,fe)=>{let Re=ke/.14,We=we/.14,Ie=Math.abs(Re-Math.round(Re)),Qe=Math.abs(We-Math.round(We)),Rt=Ie<.022||Qe<.022;return 246-6*(we+1)/2-3*Math.min(1,ke*ke/($*$))-(Rt?4.5*fe:0)},Je=()=>{let ke=0;for(let we=0;we<J;we++){let fe=we/(J-1)*2-1;for(let Re=0;Re<oe;Re++,ke++)H[ke]=rt((Re/(oe-1)*2-1)*$,fe,1)}qe=!1,Oe=!1},Ge={S:d,resize(ke,we){E=ke,Y=we,e.width=Math.round(ke*Ba),e.height=Math.round(we*Ba),$=ke/we,s=Math.max(24,Math.round(c/$)),v=2*$/(c-1);let fe=c*s;j=new Float32Array(fe),M=new Float32Array(fe),L=new Float32Array(fe),A=new Float32Array(fe),W=new Float32Array(fe),k=new Float32Array(fe),q=new Float32Array(fe),U=new Float32Array(fe),ee=new Float32Array(fe),R=new Float32Array(fe),ce=new Float32Array(fe),ze=new Uint8Array(fe),Me=new Uint8Array(fe),xe=new Uint8Array(fe),z=$>=1?Math.min($*.66,1.4):$*.78,N=$>=1?.7:.62;let Re=(ae,pe)=>{let Ee=Math.atan2(pe,ae),Ae=1+.035*Math.sin(Ee*3+.6)+.02*Math.sin(Ee*5+2.1),ie=Math.pow(Math.pow(Math.abs(ae)/(z*Ae),3.2)+Math.pow(Math.abs(pe)/(N*Ae),3.2),1/3.2),le=ct((1-ie)/.26,0,1);return g*Math.sqrt(1-Math.pow(1-le,2))};for(let ae=0;ae<s;ae++)for(let pe=0;pe<c;pe++)j[ae*c+pe]=Re((pe/(c-1)*2-1)*$,ae/(s-1)*2-1);let We=r?14e4:66e4,Ie=Math.min(Ba,1.25,Math.sqrt(We/(ke*we)))*I;oe=Math.max(8,Math.round(ke*Ie)),J=Math.max(8,Math.round(we*Ie)),l.width=oe,l.height=J,se=p.createImageData(oe,J),C=2*$/(oe-1);let Qe=oe*J,Rt=new Uint8Array(c*s);ve=new Int32Array(Qe*3),be=new Float32Array(Qe*6),H=new Float32Array(Qe),u=new Uint8Array(Qe),F=new Float32Array(Qe),_=new Float32Array(Qe),X=new Float32Array(Qe);for(let ae=0;ae<s;ae++)for(let pe=0;pe<c;pe++)if(!(j[ae*c+pe]<=0))for(let Ee=-5;Ee<=5;Ee++)for(let Ae=-5;Ae<=5;Ae++){let ie=ae+Ee,le=pe+Ae;ie>=0&&ie<s&&le>=0&&le<c&&(Rt[ie*c+le]=1)}let Ct=[[0,0],[-.06/v,-.1/v],[-.16/v,-.26/v]],V=0;for(let ae=0;ae<J;ae++){let pe=ae/(J-1)*2-1;for(let Ee=0;Ee<oe;Ee++,V++){let Ae=(Ee/(oe-1)*2-1)*$,ie=(Ae/$+1)/2*(c-1),le=(pe+1)/2*(s-1);H[V]=rt(Ae,pe,1);let Se=0;for(let de=0;de<3;de++){let Be=ct(ie+Ct[de][0],0,c-1.001),ot=ct(le+Ct[de][1],0,s-1.001),tt=Be|0,De=ot|0,at=De*c+tt;ve[V*3+de]=at,be[V*6+de*2]=Be-tt,be[V*6+de*2+1]=ot-De,Se|=Rt[at]}if(u[V]=Se,Se){let de=C*.5,Be=Re(Ae,pe);F[V]=Be,_[V]=(Re(Ae+de,pe)-Be)/de,X[V]=(Re(Ae,pe+de)-Be)/de}}}qe=!1,Oe=!1},set(){Oe=!1},ptr(ke,we,fe,Re){let We=(we/E*2-1)*$,Ie=fe/Y*2-1;if(r){if(Re.pointerType!=="mouse")return!1;ke==="move"?(b.down=!0,b.max=.5,b.x=We,b.y=Ie):ke==="leave"&&(b.down=!1);return}ke==="down"?(b.down=!0,b.max=1,b.x=We,b.y=Ie,b.was=!1,er.squish(.25)):ke==="move"&&b.down?(b.x=We,b.y=Ie):(ke==="up"||ke==="leave")&&(b.down&&b.press>.3&&er.squish(b.press*.5),b.down=!1)},step(ke,we){if(Ve()!==bt&&(bt=Ve(),H&&Je()),Ge.autoOn(we)){let ie=we%3.6,le=ie<1.6;if(le&&!b.auto&&(b.auto=!0,b.down=!0,b.max=r?.8:.9,b.cx=(wa()-.5)*z*.9,b.cy=(wa()-.5)*N*.6,b.t0=we),le){let Se=we-b.t0;b.x=b.cx+Math.sin(Se*1.2)*z*.16,b.y=b.cy+Math.cos(Se)*N*.1}else b.auto&&(b.auto=!1,b.down=!1)}else b.auto&&(b.auto=!1,r&&(b.down=!1));let fe=b.down?b.max:0;b.press+=(fe-b.press)*Math.min(1,ke*(b.down?js?8:1.6:6)),b.press>.85&&!b.was&&!r&&(b.was=!0,er.squish(.6));let Re=Math.max(1,Math.ceil(ke*240)),We=ke/Re,Ie=f,Qe=.17,Rt=b.press*(110+d.stiff*.55);if(Oe&&!b.down&&b.press<1e-4)return;let Ct=0,V=0;for(let ie=1;ie<s-1;ie++)for(let le=1;le<c-1;le++){let Se=ie*c+le;if(j[Se]<=0)continue;let de=(le/(c-1)*2-1)*$-b.x,Be=ie/(s-1)*2-1-b.y,ot=de*de+Be*Be,tt=Math.exp(-ot/(Qe*Qe)),De=j[Se]/g;U[Se]=-Rt*tt*De,Ct+=U[Se];let at=Math.sqrt(ot)-Qe*2;ee[Se]=Math.exp(-at*at/(Qe*Qe*1.6))*De,V+=ee[Se]}let ae=V>0?-Ct/V:0;for(let ie=0;ie<Re&&ke>0;ie++){for(let le=1;le<s-1;le++)for(let Se=1;Se<c-1;Se++){let de=le*c+Se;if(j[de]<=0){M[de]=0,L[de]=0;continue}L[de]+=(Ie*(M[de-1]+M[de+1]+M[de-c]+M[de+c]-4*M[de])-d.stiff*M[de]-d.damp*L[de]+U[de]+ee[de]*ae)*We}for(let le=0;le<M.length;le++)j[le]<=0||(M[le]+=L[le]*We,M[le]<-j[le]*.82&&(M[le]=-j[le]*.82,L[le]*=-.2))}let pe=0;for(let ie=0;ie<M.length;ie++){A[ie]=Math.max(0,j[ie]+M[ie]),q[ie]=A[ie];let le=Math.abs(M[ie])+Math.abs(L[ie]);le>pe&&(pe=le)}let Ee=Oe;if(Oe=!b.down&&b.press<1e-4&&pe<2e-5,Oe&&Ee)return;for(let ie=1;ie<s-1;ie++)for(let le=1;le<c-1;le++){let Se=ie*c+le;W[Se]=(M[Se+1]-M[Se-1])/(2*v),k[Se]=(M[Se+c]-M[Se-c])/(2*v)}for(let ie=0;ie<3;ie++){for(let le=1;le<s-1;le++)for(let Se=1;Se<c-1;Se++){let de=le*c+Se;q[de]=(q[de-1]+q[de]*2+q[de+1])/4}for(let le=1;le<c-1;le++)for(let Se=1;Se<s-1;Se++){let de=Se*c+le;q[de]=(q[de-c]+q[de]*2+q[de+c])/4}}let Ae=performance.now();Ge.render(),Ge.cost(performance.now()-Ae)},render(){let ke=se.data,we=[-.42,-.62,.66],fe=[-.22,-.34,.91],Re=Math.hypot(...fe);fe[0]/=Re,fe[1]/=Re,fe[2]/=Re;let We=i[d.tint],Ie=(Ce,Ne,je)=>{Ne=ct(Ne,0,c-1.001),je=ct(je,0,s-1.001);let Ht=Ne|0,jt=je|0,Nt=Ne-Ht,ht=je-jt,lt=jt*c+Ht;return(Ce[lt]*(1-Nt)+Ce[lt+1]*Nt)*(1-ht)+(Ce[lt+c]*(1-Nt)+Ce[lt+c+1]*Nt)*ht},Qe=(Ce,Ne,je)=>{let Ht=ve[Ne*3+je],jt=be[Ne*6+je*2],Nt=be[Ne*6+je*2+1];return(Ce[Ht]*(1-jt)+Ce[Ht+1]*jt)*(1-Nt)+(Ce[Ht+c]*(1-jt)+Ce[Ht+c+1]*jt)*Nt};if(!qe){for(let Ce=0,Ne=0;Ce<H.length;Ce++,Ne+=4)ke[Ne]=H[Ce],ke[Ne+1]=H[Ce],ke[Ne+2]=H[Ce]-1,ke[Ne+3]=255;qe=!0,me=!1,R.fill(-1)}let Rt=!1;for(let Ce=0;Ce<A.length;Ce++){let Ne=Math.abs(A[Ce]-R[Ce])>2e-6||Math.abs(q[Ce]-ce[Ce])>2e-6;ze[Ce]=Ne,Ne&&(Rt=!0,R[Ce]=A[Ce],ce[Ce]=q[Ce])}if(!Rt&&me)return;me=!0;let Ct=Math.ceil(.46/v)+2;for(let Ce=0;Ce<s;Ce++){let Ne=-1e9;for(let je=0;je<c;je++)ze[Ce*c+je]&&(Ne=je),Me[Ce*c+je]=je-Ne<=Ct;Ne=1e9;for(let je=c-1;je>=0;je--)ze[Ce*c+je]&&(Ne=je),Ne-je<=Ct&&(Me[Ce*c+je]=1)}for(let Ce=0;Ce<c;Ce++){let Ne=-1e9;for(let je=0;je<s;je++)Me[je*c+Ce]&&(Ne=je),xe[je*c+Ce]=je-Ne<=Ct;Ne=1e9;for(let je=s-1;je>=0;je--)Me[je*c+Ce]&&(Ne=je),Ne-je<=Ct&&(xe[je*c+Ce]=1)}let V=We.abs,ae=We.scatter,pe=We.shadow,Ee=We.caustic,Ae=We.inner,ie=We.fres,le=1-ae*.12,Se=ae*.16,de=1/g,Be=.06/v,ot=.1/v,tt=(c-1)/2,De=(s-1)/2,at=1/$,Qt=C*1.3,Dt=0,zt=0;for(let Ce=0;Ce<J;Ce++){let Ne=Ce/(J-1)*2-1;for(let je=0;je<oe;je++,Dt+=4,zt++){if(!u[zt]||!xe[ve[zt*3]])continue;let Ht=(je/(oe-1)*2-1)*$,jt=F[zt],Nt=jt>0?Math.max(0,jt+Qe(M,zt,0)):0,ht=Qe(q,zt,1)*de;ht=ht<0?0:ht>1?1:ht;let lt=Qe(q,zt,2)*de;lt=lt<0?0:lt>1?1:lt,lt*=lt;let Vt=H[zt]*(1-ht*pe)+(ht>.25?lt*lt*(ht-.25)*Ee:0);if(Nt<1e-4){ke[Dt]=Vt,ke[Dt+1]=Vt,ke[Dt+2]=Vt-1;continue}let _a=_[zt]+Qe(W,zt,0),ge=X[zt]+Qe(k,zt,0),xt=-_a*.7,st=-ge*.7,Et=1/Math.sqrt(xt*xt+st*st+1),ja=xt*Et,Sa=st*Et,ua=Nt*de,Wa=.16+ua*.28,Gt=Ht+ja*Wa,ga=Ne+Sa*Wa,yt=Ie(q,(Gt*at+1)*tt-Be,(ga+1)*De-ot)*de;yt=yt<0?0:yt>1?1:yt;let it=Et*Et,Ot=rt(Gt,ga,it*it*Et*1.6)*(1-yt*Ae),Zt=V[0]?Ot*Math.exp(-V[0]*ua):Ot,Lt=V[1]?Ot*Math.exp(-V[1]*ua):Ot,Xt=V[2]?Ot*Math.exp(-V[2]*ua):Ot;if(ae){let K=ae*(1-Math.exp(-ua*2.2));Zt+=(We.sc[0]-Zt)*K,Lt+=(We.sc[1]-Lt)*K,Xt+=(We.sc[2]-Xt)*K}let Tr=ja*we[0]+Sa*we[1]+Et*we[2],m=le+Se*(Tr>0?Tr:0);if(Zt*=m,Lt*=m,Xt*=m,Et<.9995){let K=-Sa*1.5+.25;K=K<0?0:K>1?1:K;let Q=112+130*K,Fe=Math.pow(1-Et,2.6)*ie;Zt+=(Q-Zt)*Fe,Lt+=(Q-Lt)*Fe,Xt+=(Q+2-Xt)*Fe}let h=ja*fe[0]+Sa*fe[1]+Et*fe[2];if(h>.95){let K=Math.pow(h,90),Q=(K*1.1+(h>.985?Math.pow(h,400)*1.2:0))*255;Zt+=Q,Lt+=Q,Xt+=Q}let S=Nt/(Math.sqrt(_a*_a+ge*ge)*Qt+1e-4);S>1&&(S=1),ke[Dt]=Vt+(Zt-Vt)*S,ke[Dt+1]=Vt+(Lt-Vt)*S,ke[Dt+2]=Vt-1+(Xt-Vt+1)*S}}p.putImageData(se,0,0),t.imageSmoothingEnabled=!0,t.imageSmoothingQuality="high",t.drawImage(l,0,0,e.width,e.height)},cost(ke){Ge.ms=ke,window.__gelCost&&window.__gelCost.push(ke),ke>(r?7:13)?B++:B=Math.max(0,B-1),B>12&&I>.56&&!b.down&&b.press<.05&&(I=Math.max(.55,I*.82),B=0,Ge.resize(E,Y))}};return Ge}function vc(e,a){let r=!a.detail,t=e.getContext("2d"),l=document.createElement("canvas"),p=l.getContext("2d"),i=document.createElement("canvas"),d=i.getContext("2d"),c={size:0,mag:.7,ca:.35},f,g,b,E,Y=80,s={x:0,y:0},$={x:0,y:0},v={x:0,y:0},z=!1,N=!0,j={},F=!1;function _(){let M=p;if(M.setTransform(b,0,0,b,0,0),M.fillStyle="#f1f1ef",M.fillRect(0,0,f,g),r&&Math.min(f,g)<300){let H=Math.min(f*.25,g*.21);M.fillStyle="#262827",M.font=`200 ${H}px "Helvetica Neue",Inter,Arial`,M.textBaseline="alphabetic";let u=f*.11,C=g*.44;M.fillText("Look",u,C),M.fillText("closer.",u,C+H*1.02),M.strokeStyle="rgba(38,40,39,.65)",M.lineWidth=.6;let I=f*.72,B=g*.84,R=Math.min(f,g)*.2;for(let ce=0;ce<12;ce++){M.beginPath();for(let ze=0;ze<=48;ze++){let Me=ze/48*Math.PI*2,xe=R*(.18+ce*.07)*(1+.12*Math.sin(Me*3+ce*.4)),me=I+Math.cos(Me)*xe*1.15,qe=B+Math.sin(Me)*xe*.78;ze?M.lineTo(me,qe):M.moveTo(me,qe)}M.stroke()}v={x:f*.42,y:g*.42},E=M.getImageData(0,0,l.width,l.height);return}let L=f/g>1.15,A=Math.max(r?30:20,Math.min(f,g)*.08),W=Math.min(f*(L?r?.075:.09:.13),g*.15,84);M.fillStyle="#262827",M.font=`200 ${W}px "Helvetica Neue",Inter,Arial`,M.textBaseline="top",(L?["Light bends","here."]:["Light","bends here."]).forEach((H,u)=>M.fillText(H,A,A+u*W*1.02));let k="A lens does not add anything to the page. It only redistributes what is already there, pulling the centre toward you and folding the edge away. Every line keeps its weight; only its position changes.".split(" "),q=ct(Math.min(f,g)*.032,9,12);M.font=`${q}px "Helvetica Neue",Arial`,M.fillStyle="#4a4c4b";let U=L?f*.53:A,ee=L?f*.24:f-2*A,oe=L?A+6:A+W*2.4,J="";v={x:U+Math.min(ee*.4,70),y:oe+q*4};for(let H of k){let u=J?J+" "+H:H;M.measureText(u).width>ee?(M.fillText(J,U,oe),oe+=q*1.45,J=H):J=u}M.fillText(J,U,oe),M.strokeStyle="rgba(38,40,39,.72)",M.lineWidth=.7;let se=L?f*.78:f*.62,ve=L?g*.68:g*.78,be=Math.min(f,g)*(L?.25:.2);for(let H=0;H<20;H++){M.beginPath();for(let u=0;u<=64;u++){let C=u/64*Math.PI*2,I=be*(.15+H*.043)*(1+.12*Math.sin(C*3+H*.4)+.05*Math.sin(C*7)),B=se+Math.cos(C)*I*1.15,R=ve+Math.sin(C)*I*.78;u?M.lineTo(B,R):M.moveTo(B,R)}M.stroke()}M.strokeStyle="rgba(38,40,39,.16)";for(let H=0;H<8;H++)M.beginPath(),M.moveTo(A,g*(L?.58:.62)+H*7),M.lineTo(f*(L?.4:.42),g*(L?.58:.62)+H*7),M.stroke();E=M.getImageData(0,0,l.width,l.height)}let X={S:c,resize(M,L){f=M,g=L,b=Math.min(Ba,r?1.5:2),e.width=l.width=Math.round(M*b),e.height=l.height=Math.round(L*b),_(),Y=c.size?c.size/2:ct(Math.min(M,L)*.24,46,140),(!F||!r)&&(s={...v},$={...v},F=!0),N=!0},set(M){M==="size"&&(Y=c.size/2),N=!0},retheme(){f&&(_(),N=!0)},ptr(M,L,A,W){if(r&&W.pointerType!=="mouse")return!1;if(M==="leave"){z=!1;return}if(r&&M==="down")return!1;(M==="move"||M==="down")&&(!z&&!r&&er.glass(),z=!0,$={x:L,y:A})},step(M,L){r&&X.autoOn(L)&&($={x:f*(.5+.3*Math.sin(L*.38)),y:g*(.5+.2*Math.sin(L*.53+1))});let A=1-Math.exp(-M*(z?20:r?2.2:3));s.x+=($.x-s.x)*A,s.y+=($.y-s.y)*A,!(!N&&Math.abs(s.x-j.x)<.05&&Math.abs(s.y-j.y)<.05)&&(j={x:s.x,y:s.y},N=!1,X.render(L))},render(M){t.setTransform(1,0,0,1,0,0),t.drawImage(l,0,0),t.setTransform(b,0,0,b,0,0);let L=s.x,A=s.y,W=L+Y*.16,k=A+Y*.3,q=t.createRadialGradient(W,k,Y*.2,W,k,Y*1.15);q.addColorStop(0,"rgba(0,0,0,.10)"),q.addColorStop(.75,"rgba(0,0,0,.05)"),q.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=q,t.beginPath(),t.ellipse(W,k,Y*1.15,Y,0,0,7),t.fill(),q=t.createRadialGradient(W+Y*.1,k+Y*.12,0,W+Y*.1,k+Y*.12,Y*.45),q.addColorStop(0,"rgba(255,255,255,.75)"),q.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=q,t.beginPath(),t.arc(W+Y*.1,k+Y*.12,Y*.45,0,7),t.fill();let U=Math.round(Y*b),ee=U*2+2;i.width!==ee&&(i.width=i.height=ee),(!X.ob||X.ob.width!==ee)&&(X.ob=d.createImageData(ee,ee));let oe=X.ob,J=oe.data,se=E.data,ve=E.width,be=E.height,H=L*b,u=A*b,C=c.mag,I=c.ca;for(let B=0;B<ee;B++)for(let R=0;R<ee;R++){let ce=R-U-1,ze=B-U-1,Me=Math.hypot(ce,ze)/U;if(Me>1.003)continue;let xe=(B*ee+R)*4,me=Math.sqrt(Math.max(0,1-Me*Me)),qe=1/(1+C*Math.pow(me,.7)),Oe=Math.pow(1-me,3)*.55,Ve=Me>0?ce/(Me*U):0,bt=Me>0?ze/(Me*U):0;for(let Re=0;Re<3;Re++){let We=1+(Re-1)*I*.06*(1-me),Ie=ct(H+ce*qe*We+Ve*Oe*U|0,0,ve-1),Qe=ct(u+ze*qe*We+bt*Oe*U|0,0,be-1);J[xe+Re]=se[(Qe*ve+Ie)*4+Re]*(Me>.9?.985-(Me-.9)*1.6:.985)}let rt=ce/U+.38,Je=ze/U+.42,Ge=Math.exp(-(rt*rt+Je*Je)/.004)*.75+Math.exp(-(rt*rt*4+Je*Je)/.25)*.04,ke=Math.exp(-Math.pow((Me-.955)/.012,2))*Math.max(0,-(ce+ze)/U)*.55,we=Math.exp(-(Math.pow(ce/U-.45,2)+Math.pow(ze/U-.5,2))/.012)*.12,fe=(Ge+ke+we)*255;J[xe]+=fe,J[xe+1]+=fe,J[xe+2]+=fe+1,J[xe+3]=255*ct((1.003-Me)/.012,0,1)}d.putImageData(oe,0,0),t.setTransform(1,0,0,1,0,0),t.drawImage(i,H-U-1,u-U-1),t.setTransform(b,0,0,b,0,0),t.strokeStyle="rgba(0,0,0,.08)",t.lineWidth=.6,t.beginPath(),t.arc(L,A,Y,0,7),t.stroke()}};return X}function yc(e,a){let r=!a.detail,t=e.getContext("2d"),l=document.createElement("canvas"),p=l.getContext("2d"),i={word:a.word||"Elastic",reach:80,snap:12},d,c,f,g,b=null,E=null,Y={x:0,y:0},s={x:0,y:0},$={x:0,y:0},v=null,z=!1,N={next:0},j=!1;function F(){p.setTransform(1,0,0,1,0,0),p.fillStyle="#f6f6f5",p.fillRect(0,0,l.width,l.height),p.setTransform(f,0,0,f,0,0);let L=Math.min(c*.46,d*.25);p.font=`300 ${L}px "Helvetica Neue",Inter,Arial`,p.letterSpacing="-0.04em";let A=p.measureText(i.word).width;A>d*.84&&(L*=d*.84/A,p.font=`300 ${L}px "Helvetica Neue",Inter,Arial`),p.fillStyle="#262827",p.textAlign="center",p.textBaseline="middle",p.fillText(i.word,d/2,c*.5),g=p.getImageData(0,0,l.width,l.height);let W=g.data,k=g.width,q=1e9,U=1e9,ee=-1,oe=-1;for(let J=0;J<g.height;J++)for(let se=0;se<k;se++)W[(J*k+se)*4]<238&&(se<q&&(q=se),se>ee&&(ee=se),J<U&&(U=J),J>oe&&(oe=J));b=ee<0?null:{x0:q-1,y0:U-1,x1:ee+2,y1:oe+2},E=t.createImageData(l.width,l.height)}let _=()=>i.reach*ct(Math.min(d,c)/380,.45,1.3),X=L=>{let A=Math.hypot(L.x,L.y),W=Math.min(Math.min(d,c)*.5,_()*1.8),k=A>0?W*Math.tanh(A/W)/A:0;return{x:L.x*k,y:L.y*k}},M={S:i,resize(L,A){d=L,c=A,f=Math.min(Ba,r?1.25:1.5),e.width=l.width=Math.round(L*f),e.height=l.height=Math.round(A*f),F(),j=!1},set(L){L==="word"&&F(),j=!1},retheme(){d&&(F(),j=!1)},ptr(L,A,W,k){if(r)return!1;L==="down"?(Math.hypot(s.x,s.y)<2&&(Y={x:A,y:W},s={x:0,y:0}),v={x:A-s.x,y:W-s.y},$={x:0,y:0},z=!1,j=!1):L==="move"&&v?(s=X({x:A-v.x,y:W-v.y}),j=!1):(L==="up"||L==="leave")&&v&&(er.twang(Math.hypot(s.x,s.y)),v=null)},step(L,A){if(!v&&M.autoOn(A)){if(!z&&A>N.next){z=!0,N.t0=A,Y={x:d*(.28+.44*wa()),y:c*(.42+.16*wa())};{let W=_()*.85;N.tx=ct((wa()-.5)*d*.14,-W,W),N.ty=(wa()<.6?-1:1)*Math.min(W,c*(.15+.08*wa()))}s={x:0,y:0},$={x:0,y:0}}if(z){let W=(A-N.t0)/.75;if(W<1){let k=1-Math.pow(1-W,3);s={x:N.tx*k,y:N.ty*k}}else W>1.3&&(z=!1,N.next=A+1.4+wa()*1.2)}j=!1}else z&&(z=!1);if(!v&&!z){let W=i.snap*i.snap*1.6,k=i.snap*.55;for(let q=0;q<4;q++){let U=L/4;$.x+=(-W*s.x-k*$.x)*U,$.y+=(-W*s.y-k*$.y)*U,s.x+=$.x*U,s.y+=$.y*U}}if(!v&&!z&&Math.hypot(s.x,s.y)<.15&&Math.hypot($.x,$.y)<.5){if(j)return;s={x:0,y:0},j=!0}M.render()},render(){if(t.setTransform(1,0,0,1,0,0),t.drawImage(l,0,0),Math.hypot(s.x,s.y)<.15||!b)return;let L=_()*f,A=Y.x*f,W=Y.y*f,k=s.x*f,q=s.y*f,U=Math.hypot(k,q),ee=L*3+U,oe=ct(Math.floor(Math.max(Math.min(A,A+k)-ee,b.x0-U-1)),0,e.width),J=ct(Math.ceil(Math.min(Math.max(A,A+k)+ee,b.x1+U+1)),0,e.width),se=ct(Math.floor(Math.max(Math.min(W,W+q)-ee,b.y0-U-1)),0,e.height),ve=ct(Math.ceil(Math.min(Math.max(W,W+q)+ee,b.y1+U+1)),0,e.height),be=J-oe,H=ve-se;if(be<2||H<2)return;let u=E.data,C=E.width,I=g.data,B=g.width,R=g.height,ce=1/(2*L*L);for(let ze=0;ze<H;ze++)for(let Me=0;Me<be;Me++){let xe=oe+Me,me=se+ze,qe=xe,Oe=me;for(let fe=0;fe<3;fe++){let Re=qe-A,We=Oe-W,Ie=Math.exp(-(Re*Re+We*We)*ce);qe=xe-k*Ie,Oe=me-q*Ie}qe=ct(qe,0,B-1.001),Oe=ct(Oe,0,R-1.001);let Ve=qe|0,bt=Oe|0,rt=qe-Ve,Je=Oe-bt,Ge=(bt*B+Ve)*4,ke=Ge+B*4,we=(me*C+xe)*4;for(let fe=0;fe<3;fe++)u[we+fe]=(I[Ge+fe]*(1-rt)+I[Ge+4+fe]*rt)*(1-Je)+(I[ke+fe]*(1-rt)+I[ke+4+fe]*rt)*Je;u[we+3]=255}t.putImageData(E,0,0,oe,se,be,H)}};return M}function wc(e,a){let r=!a.detail,t=e.getContext("2d"),l={k:100,lines:!0},p,i,d,c=[],f=[],g=null,b={next:0},E,Y=[{n:"graphite",m:1.8,g:"420 g"},{n:"ceramic",m:.8,g:"180 g"},{n:"alu",m:1.1,g:"240 g"},{n:"graphite",m:1.8,g:"420 g"},{n:"ceramic",m:.8,g:"180 g"}];function s(z,N){let j=null,F=1e9;for(let _ of c){if(_.t&&_.t!==z)continue;let X=Math.hypot(_.x-z.x,_.y-z.y);X<F&&(F=X,j=_)}return N||F<d*.9?j:null}function $(z,N,j,F,_){t.beginPath(),t.roundRect?t.roundRect(z,N,j,F,_):t.rect(z,N,j,F)}let v={S:l,resize(z,N){p=z,i=N,e.width=Math.round(z*Ba),e.height=Math.round(N*Ba);let j=z>=N,F=j?r?3:4:2,_=j?2:r?3:4;d=Math.min(z/(F+1.1),N/(_+.9))*.84;let X=d*1.2;c=[];for(let A=0;A<_;A++)for(let W=0;W<F;W++)c.push({x:z/2+(W-(F-1)/2)*X,y:N/2+(A-(_-1)/2)*X,t:null});let M=Math.min(r?4:5,c.length-1);f=Y.slice(0,M).map((A,W)=>({...A,i:W,x:0,y:0,vx:0,vy:0,z:0,slot:null}));let L=j?[0,1,3+(r?1:2),2].concat([4]):[0,1,2,4,5];f.forEach((A,W)=>{let k=c[L[W]%c.length];A.slot=k,k.t=A,A.x=k.x,A.y=k.y}),g=null,v.drawn=!1},ptr(z,N,j,F){if(r)return!1;if(z==="down"){let _=null;for(let X of f)Math.abs(N-X.x)<d*.5&&Math.abs(j-X.y)<d*.5&&(!_||X.z>=_.z)&&(_=X);if(!_)return!1;g={t:_,px:N,py:j,ox:N-(_.slot?_.slot.x:_.x),oy:j-(_.slot?_.slot.y:_.y)}}else z==="move"&&g&&!g.auto?(g.px=N,g.py=j):(z==="up"||z==="leave")&&g&&!g.auto&&(g=null)},step(z,N){if(v.autoOn(N)&&(!g||g.auto)){if(!g&&N>b.next){let M=f[wa()*f.length|0],L=c.filter(A=>!A.t);if(M&&M.slot&&L.length){let A=L[wa()*L.length|0];g={t:M,auto:!0,px:M.x,py:M.y,ox:0,oy:0,fx:M.x,fy:M.y,tx:A.x,ty:A.y,t0:N}}}if(g&&g.auto){let M=(N-g.t0)/1.15;if(M>=1)g=null,b.next=N+1.3+wa();else{let L=M<.5?4*M*M*M:1-Math.pow(-2*M+2,3)/2,A=Math.sin(M*Math.PI)*d*.18;g.px=g.fx+(g.tx-g.fx)*L,g.py=g.fy+(g.ty-g.fy)*L-A}}}else g&&g.auto&&!v.autoOn(N)&&(g=null);let j=3,F=z/j,_=l.k;for(let M=0;M<j&&z>0;M++)for(let L of f){let A=0,W=0;if(g&&g.t===L){let q=g.px-g.ox,U=g.py-g.oy;if(L.slot){let J=q-L.slot.x,se=U-L.slot.y;if(Math.hypot(J,se)<d*.42*(_/100)){L.x=L.slot.x+J*.14,L.y=L.slot.y+se*.14,L.vx=L.vy=0;continue}L.slot.t=null,L.slot=null,er.thunk(L.m*1.6)}let ee=260/L.m;A+=(q-L.x)*ee,W+=(U-L.y)*ee;let oe=s(L);if(oe){let J=oe.x-L.x,se=oe.y-L.y,ve=Math.hypot(J,se);if(ve<d*.9){let be=_*14*(1-ve/(d*.9))/L.m;A+=J/(ve+1)*be*d*.12,W+=se/(ve+1)*be*d*.12}}L.z+=(1-L.z)*.2}else if(L.slot){let q=_*6/L.m;A+=(L.slot.x-L.x)*q,W+=(L.slot.y-L.y)*q,L.z+=(0-L.z)*.25}else{let q=s(L,!0);q&&(q.t=L,L.slot=q,er.thunk(L.m))}for(let q of f)if(q!==L){let U=L.x-q.x,ee=L.y-q.y,oe=Math.hypot(U,ee);if(oe<d*1.02&&oe>0){let J=(d*1.02-oe)*900;A+=U/oe*J,W+=ee/oe*J}}let k=2*Math.sqrt(260/L.m)*.9;L.vx+=(A/L.m-k*L.vx)*F,L.vy+=(W/L.m-k*L.vy)*F,L.x+=L.vx*F,L.y+=L.vy*F}let X=!!g;for(let M of f)(Math.abs(M.vx)+Math.abs(M.vy)>.02||M.z>.002||M.slot&&Math.abs(M.x-M.slot.x)+Math.abs(M.y-M.slot.y)>.05)&&(X=!0);!X&&v.drawn||(v.drawn=!X,v.render())},set(){v.drawn=!1},retheme(){v.drawn=!1},render(){let z=Ba;t.setTransform(z,0,0,z,0,0);let N=t.createLinearGradient(0,0,0,i);if(N.addColorStop(0,"#e9eae9"),N.addColorStop(1,"#dddfde"),t.fillStyle=N,t.fillRect(0,0,p,i),l.lines){t.strokeStyle="#262827",t.lineWidth=.8,t.lineCap="round";let j=ct(d*.17,11,16);for(let F=j/2;F<i;F+=j)for(let _=j/2;_<p;_+=j){let X=0,M=0,L=!1;for(let k of f){let q=_-k.x,U=F-k.y;if(Math.abs(q)<d*.52&&Math.abs(U)<d*.52){L=!0;break}let ee=q*q+U*U,oe=Math.sqrt(ee),J=ee*ee*oe,se=-U*d*d*k.m;X+=3*se*q/J,M+=3*se*U/J+d*d*k.m/(ee*oe)}if(L)continue;let A=Math.hypot(X,M);if(A<1e-4)continue;t.globalAlpha=ct(A*d*.3*(l.k/100),.03,.5);let W=j*.36;t.beginPath(),t.moveTo(_-X/A*W,F-M/A*W),t.lineTo(_+X/A*W,F+M/A*W),t.stroke()}t.globalAlpha=1}for(let j of c)t.strokeStyle="rgba(38,40,39,.2)",t.lineWidth=1,t.beginPath(),t.arc(j.x,j.y,2.5,0,7),t.stroke(),t.strokeStyle="rgba(38,40,39,.07)",$(j.x-d/2,j.y-d/2,d,d,d*.12),t.stroke();[...f].sort((j,F)=>j.z-F.z).forEach(j=>{let F=d*.48,_=1+j.z*.04,X=d*.13;t.save(),t.translate(j.x,j.y),t.scale(_,_),t.shadowColor="rgba(0,0,0,"+(.14+j.z*.12)+")",t.shadowBlur=8+j.z*30,t.shadowOffsetY=3+j.z*16;let M=t.createLinearGradient(0,-F,0,F);if(j.n==="graphite"?(M.addColorStop(0,"#3d3f40"),M.addColorStop(1,"#252627")):j.n==="ceramic"?(M.addColorStop(0,"#fff"),M.addColorStop(1,"#ececea")):(M.addColorStop(0,"#dcdddf"),M.addColorStop(1,"#bfc1c3")),t.fillStyle=M,$(-F,-F,F*2,F*2,X),t.fill(),t.shadowColor="transparent",j.n==="alu"){t.save(),$(-F,-F,F*2,F*2,X),t.clip(),t.strokeStyle="rgba(255,255,255,.35)",t.lineWidth=.5;for(let L=-F;L<F;L+=2.2)t.beginPath(),t.moveTo(-F,L),t.lineTo(F,L),t.stroke();t.restore()}t.strokeStyle=j.n==="graphite"?"rgba(255,255,255,.16)":"rgba(255,255,255,.95)",t.beginPath(),t.moveTo(-F+X,-F+.5),t.lineTo(F-X,-F+.5),t.stroke(),j.n!=="graphite"&&(t.strokeStyle="rgba(0,0,0,.07)",$(-F,-F,F*2,F*2,X),t.stroke()),d>70&&(t.fillStyle=j.n==="graphite"?"rgba(243,243,241,.5)":"rgba(38,40,39,.42)",t.font='10px "Helvetica Neue",Arial',t.textAlign="right",t.fillText(j.g,F-10,F-10)),t.beginPath(),t.arc(0,0,F*.16,0,7),t.strokeStyle=j.n==="graphite"?"rgba(255,255,255,.1)":"rgba(0,0,0,.08)",t.stroke(),t.restore()})}};return v}var kc={gel:xc,lens:vc,type:yc,mag:wc},Sr=[{id:"gel",name:"Gel Press",cat:"Materials",line:"Clear gel that sinks under pressure and slowly recovers.",lead:"A slab of clear gel that keeps its volume. Press and it sinks, the displaced mass rises around your finger, and it settles back on its own time.",hint:"Press, hold and drag",ctl:[{t:"sw",k:"tint",l:"Material",o:[["Clear","#eef3f4"],["Milk","#fafaf8"],["Smoke","#5c5f61"]]},{t:"r",k:"stiff",l:"Firmness",min:60,max:600},{t:"r",k:"damp",l:"Viscosity",min:2,max:30}]},{id:"lens",name:"Interactive Lens",cat:"Materials",line:"Thick optical glass that bends the page beneath it.",lead:"A disc of thick optical glass. It enlarges the centre, folds the edge with a trace of colour and leaves a point of focused light in its shadow.",hint:"Move or drag the lens",ctl:[{t:"r",k:"size",l:"Diameter",min:120,max:320},{t:"r",k:"mag",l:"Power",min:0,max:1.4,step:.01},{t:"r",k:"ca",l:"Dispersion",min:0,max:1,step:.01}]},{id:"type",name:"Elastic Lettering",cat:"Typography",line:"Letters that stretch under tension and snap back.",lead:"The glyphs themselves stretch. Grab any part of a letter and pull: strokes thin and lengthen, then snap back past rest and settle.",hint:"Grab a letter and pull",ctl:[{t:"txt",k:"word",l:"Word"},{t:"r",k:"reach",l:"Reach",min:30,max:160},{t:"r",k:"snap",l:"Snap",min:4,max:40}]},{id:"mag",name:"Magnetic Stack",cat:"Interaction",line:"Weighted pieces that pull, resist and settle into place.",lead:"Weighted modules on a magnetic rack. Graphite lags behind your hand, ceramic follows quickly, and every slot holds on before it lets go.",hint:"Drag a piece to another slot",ctl:[{t:"r",k:"k",l:"Field strength",min:20,max:200},{t:"chk",k:"lines",l:"Show field"}]}];function Xr(e,a,r={}){Fs();let t=document.createElement("canvas");t.className="obj-cv",t.setAttribute("aria-hidden","true"),e.prepend(t);let l=fc(t,kc[a],r);return{piece:l,dispose(){bc(l),t.remove()}}}var Cs=e=>typeof e=="number"&&e%1?e.toFixed(2):e;function Ds(e,a,r,t){Fs();let l=Sr.find(c=>c.id===r),p=Xr(e,r,{detail:!0,auto:!1}),i=p.piece.S;r==="lens"&&(i.size=Math.round(ct(e.clientWidth*.38,140,240)),p.piece.set("size")),a.insertAdjacentHTML("beforeend",l.ctl.map(c=>{let f=i[c.k];return c.t==="sw"?`<div class="obj-ctl"><span>${c.l}</span><div class="obj-sw">${c.o.map((g,b)=>`<button type="button" aria-label="${g[0]}" aria-pressed="${b===f}" data-k="${c.k}" data-v="${b}" style="background:${g[1]}"></button>`).join("")}</div></div>`:c.t==="txt"?`<label class="obj-ctl"><span>${c.l}</span><input class="obj-txt" data-k="${c.k}" value="${f}" maxlength="14"></label>`:c.t==="chk"?`<label class="obj-ctl"><span>${c.l}</span><input type="checkbox" data-k="${c.k}"${f?" checked":""}></label>`:`<label class="obj-ctl"><span>${c.l}</span><input type="range" data-k="${c.k}" min="${c.min}" max="${c.max}" step="${c.step||1}" value="${f}"><output>${Cs(f)}</output></label>`}).join(""));let d=c=>c.style.setProperty("--p",`${(c.value-c.min)/(c.max-c.min)*100}%`);return a.querySelectorAll("input[type=range]").forEach(d),a.addEventListener("input",c=>{c.target.type==="range"&&d(c.target);let f=c.target.dataset.k;if(!f)return;let g=c.target.type==="checkbox"?c.target.checked:c.target.type==="range"?+c.target.value:c.target.value||" ";i[f]=g,p.piece.set?.(f);let b=c.target.nextElementSibling;b?.tagName==="OUTPUT"&&(b.textContent=Cs(g))}),a.addEventListener("click",c=>{let f=c.target.closest(".obj-sw button");f&&(i[f.dataset.k]=+f.dataset.v,p.piece.set?.(f.dataset.k),f.parentElement.querySelectorAll("button").forEach(g=>g.setAttribute("aria-pressed",String(g===f))))}),t?.addEventListener("click",()=>{let c=document.createElement("a");c.href=URL.createObjectURL(new Blob([JSON.stringify({product:r,name:l.name,version:"preview",settings:{...i}},null,2)],{type:"application/json"})),c.download=`${r}-settings.json`,c.click(),setTimeout(()=>URL.revokeObjectURL(c.href),1e3)}),{dispose:()=>{Za?.friction(0),p.dispose()}}}var zs=!1;function Fs(){if(zs)return;zs=!0;let e=document.createElement("style");e.textContent=`
.obj-cv{position:absolute;inset:0;width:100%;height:100%;display:block;border-radius:inherit}
.file-v.has-obj{background:#efefed}
:root[data-theme=dark] .file-v.has-obj,:root[data-theme=dark] .obj-stage{background:#efefed}
.file-v.has-obj::after{display:none}
.file-tag{position:absolute;right:10px;top:10px;z-index:2;font:500 10px/1 var(--mono,ui-monospace,monospace);padding:5px 7px;border-radius:7px;background:rgba(255,255,255,.72);color:var(--ink,#262827);letter-spacing:.02em;pointer-events:none}
.file-p.soon{color:var(--muted,#8a8c8b)}
:root[data-theme=dark] .file-tag{background:rgba(22,23,24,.62);color:#e9eae8}
.obj-detail{font-family:var(--font,"Helvetica Neue",Inter,Arial,sans-serif);color:var(--ink,#262827);-webkit-font-smoothing:antialiased;position:fixed;inset:0;z-index:80;display:flex;align-items:center;justify-content:center;padding:28px;background:rgba(243,243,241,.5);-webkit-backdrop-filter:blur(22px);backdrop-filter:blur(22px);animation:obj-f .25s ease both}
@keyframes obj-f{from{opacity:0}}
.obj-sheet{position:relative;display:grid;grid-template-columns:minmax(0,1fr) 340px;width:min(1240px,100%);height:min(760px,100%);border-radius:30px;overflow:hidden;animation:obj-r .4s cubic-bezier(.2,.7,.2,1) both}
@keyframes obj-r{from{opacity:0;transform:translateY(14px) scale(.985)}}
.obj-stage{position:relative;margin:10px;border-radius:22px;overflow:hidden;background:#efefed}
.obj-stage .obj-cv{touch-action:none;cursor:grab}
.obj-hint{position:absolute;left:16px;bottom:14px;z-index:2;font-size:11px;color:var(--muted,#8a8c8b);pointer-events:none}
.obj-panel{display:flex;flex-direction:column;gap:16px;padding:28px 26px 22px 16px;overflow:auto}
.obj-crumb{font-size:11px;color:var(--muted,#8a8c8b)}
.obj-panel h2{font-weight:200;font-size:38px;letter-spacing:-.03em;line-height:1;margin:0}
.obj-lead{font-size:13px;color:var(--soft,#5d5f5e);margin:0}
.obj-status{display:inline-flex;align-items:center;gap:8px;font-size:12px;color:var(--soft,#5d5f5e)}.obj-status i{width:6px;height:6px;border-radius:50%;background:#b8bab9}
.obj-group{border-top:1px solid rgba(38,40,39,.1);padding-top:14px;display:flex;flex-direction:column;gap:12px}
.obj-group h4{font-size:11px;font-weight:400;color:var(--muted,#8a8c8b);margin:0}
.obj-ctl{display:flex;align-items:center;justify-content:space-between;gap:14px;font-size:12px;color:var(--soft,#5d5f5e);min-height:28px}
.obj-ctl input[type=range]{flex:1;min-width:0;accent-color:#262827}.obj-ctl output{min-width:30px;text-align:right;color:var(--muted,#8a8c8b);font-variant-numeric:tabular-nums}
.obj-txt{flex:1;font:13px inherit;border:0;border-bottom:1px solid rgba(38,40,39,.15);background:transparent;padding:4px 0;color:inherit;outline:0}
.obj-sw{display:flex;gap:9px}.obj-sw button{width:22px;height:22px;border-radius:50%;border:0;cursor:pointer;box-shadow:0 0 0 1px rgba(0,0,0,.1),inset 0 -3px 6px rgba(0,0,0,.12),inset 0 2px 3px rgba(255,255,255,.9)}.obj-sw button[aria-pressed=true]{outline:1px solid #262827;outline-offset:3px}
.obj-inc{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:6px;font-size:12px;color:var(--soft,#5d5f5e)}.obj-inc li:before{content:"";display:inline-block;width:4px;height:4px;border-radius:50%;background:#b8bab9;margin:0 9px 2px 0}
.obj-acts{display:flex;gap:8px;flex-wrap:wrap;margin-top:auto;padding-top:6px}
.obj-x{position:absolute;right:16px;top:16px;z-index:3;width:34px;padding:0}
html.obj-lock,html.obj-lock body{overflow:hidden}
@media (max-width:700px){.obj-detail{padding:0;align-items:stretch}.obj-sheet{display:block;height:100%;border-radius:0;overflow:auto;background:#f6f6f5}.obj-stage{height:min(62vh,125vw)}.obj-panel{overflow:visible;padding:16px 20px calc(28px + env(safe-area-inset-bottom))}.obj-panel h2{font-size:32px}.obj-ctl{min-height:42px}.obj-x{position:fixed;right:16px;top:16px;width:40px;height:40px}}
/* Information panel (2026-10-28): the sheet is graphite in both themes (info-panel.css.js styles the panel);
   the stage keeps its tone. Dark theme (2026-10-27): a graphite sheet over a dark scrim. The shared dark .glass rule left the sheet
   translucent over a pale scrim, so white headings and grey copy sat on light grey. */
:root[data-theme=dark] .obj-detail{color:#ecedea;background:rgba(6,6,7,.62)}
.obj-detail .obj-sheet.glass,:root[data-theme=dark] .obj-detail .obj-sheet.glass{background:linear-gradient(180deg,#1b1c1d,#141516 60%,#111213)!important;
  box-shadow:inset 0 1px 0 rgba(255,255,255,.1),inset 0 0 0 1px rgba(255,255,255,.07),0 40px 90px -30px rgba(0,0,0,.9)!important}
.obj-detail .obj-sheet.glass::after{display:none}
.obj-detail .obj-sheet.glass{color:#eeefec}
:root .obj-panel.info-dark.info-dark{background:none;box-shadow:none}
.obj-x.gb{color:#eeefec!important;background:rgba(22,23,24,.78)!important;-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);box-shadow:inset 0 1px 0 rgba(255,255,255,.25),inset 0 0 0 1px rgba(255,255,255,.1)!important}
:root[data-theme=dark] .obj-panel h2{color:#f1f2ef}
:root[data-theme=dark] .obj-lead,:root[data-theme=dark] .obj-status,:root[data-theme=dark] .obj-ctl,:root[data-theme=dark] .obj-inc{color:#b4b7b4}
:root[data-theme=dark] .obj-crumb,:root[data-theme=dark] .obj-group h4,:root[data-theme=dark] .obj-ctl output,:root[data-theme=dark] .obj-hint{color:#8c8f8d}
:root[data-theme=dark] .obj-group{border-top-color:rgba(255,255,255,.09)}
:root[data-theme=dark] .obj-status i,:root[data-theme=dark] .obj-inc li:before{background:#6f7270}
:root[data-theme=dark] .obj-ctl input[type=range],:root[data-theme=dark] .obj-ctl input[type=checkbox]{accent-color:#e9eae8}
:root[data-theme=dark] .obj-txt{border-bottom-color:rgba(255,255,255,.18)}
:root[data-theme=dark] .obj-sw button{box-shadow:0 0 0 1px rgba(255,255,255,.14),inset 0 -3px 6px rgba(0,0,0,.25),inset 0 2px 3px rgba(255,255,255,.5)}
:root[data-theme=dark] .obj-sw button[aria-pressed=true]{outline-color:#ecedea}
:root[data-theme=dark] .obj-stage{box-shadow:inset 0 0 0 1px rgba(255,255,255,.06)}
@media (max-width:700px){.obj-detail .obj-sheet.glass,:root[data-theme=dark] .obj-detail .obj-sheet.glass{background:#141516!important}}
@media (prefers-reduced-motion:reduce){.obj-detail,.obj-sheet{animation:none}}
`,document.head.append(e)}var Kr=[{id:"clear",name:"Clear",line:"Thick clear glass with a bright lower rim, for light pages.",dark:!1,v:{page:"#F3F3F1",ink:"#262827",muted:"#6b6f6c",line:"rgba(38,40,39,.07)",body:"linear-gradient(180deg,rgba(255,255,255,.96),rgba(246,247,246,.72) 52%,rgba(226,230,228,.78))",edge:"#ffffff",depth:"rgba(130,142,138,.5)",shadow:"rgba(38,40,39,.3)",spec:"rgba(255,255,255,.95)",caustic:"rgba(176,212,228,.6)",tint:"linear-gradient(180deg,#43484a,#1f2322 60%,#2c302f)",tintInk:"#f4f5f3",fill:"#2a2e2d",well:"linear-gradient(180deg,rgba(214,218,216,.7),rgba(246,247,246,.9))",orb:"radial-gradient(circle at 50% 62%,rgba(214,232,240,.55),rgba(255,255,255,.22) 58%,rgba(186,200,206,.65))",squish:"1"}},{id:"smoke",name:"Smoke",line:"Smoked glass that darkens to the rim, for dark pages.",dark:!0,v:{page:"#141716",ink:"#ECEEEB",muted:"#9DA29F",line:"rgba(255,255,255,.08)",body:"linear-gradient(180deg,rgba(255,255,255,.17),rgba(255,255,255,.05) 50%,rgba(0,0,0,.22))",edge:"rgba(255,255,255,.38)",depth:"rgba(0,0,0,.6)",shadow:"rgba(0,0,0,.75)",spec:"rgba(255,255,255,.4)",caustic:"rgba(150,186,200,.4)",tint:"linear-gradient(180deg,#fbfbfa,#d6d9d6)",tintInk:"#161918",fill:"#e7e9e6",well:"linear-gradient(180deg,rgba(0,0,0,.45),rgba(255,255,255,.04))",orb:"radial-gradient(circle at 50% 62%,rgba(120,130,136,.55),rgba(40,44,46,.35) 58%,rgba(10,12,12,.75))",squish:"1"}},{id:"chrome",name:"Chrome",line:"Liquid chrome that folds the room it reflects.",dark:!1,v:{page:"#E2E4E3",ink:"#1c1e1d",muted:"#5d6260",line:"rgba(0,0,0,.1)",body:"linear-gradient(180deg,#ffffff 0%,#c3c8c7 24%,#f5f6f6 46%,#8f9594 72%,#e4e7e6 100%)",edge:"#ffffff",depth:"rgba(60,66,64,.6)",shadow:"rgba(30,34,33,.42)",spec:"rgba(255,255,255,1)",caustic:"rgba(255,255,255,.7)",tint:"linear-gradient(180deg,#6c7271 0%,#1d201f 48%,#4a4f4e 100%)",tintInk:"#f3f4f3",fill:"#3a3f3e",well:"linear-gradient(180deg,#a9aeac,#eef0ef)",orb:"conic-gradient(from 210deg,#fdfdfd,#8e9493,#f2f3f3,#5d6362,#e9ebea,#a3a8a7,#fdfdfd)",squish:"1"}},{id:"porcelain",name:"Porcelain",line:"Opaque glazed porcelain with a warm greige accent.",dark:!1,v:{page:"#EFEDE8",ink:"#2e2c29",muted:"#6e6a63",line:"rgba(60,50,40,.08)",body:"linear-gradient(180deg,#fffefb,#f4f1eb 58%,#e5e0d6)",edge:"#ffffff",depth:"rgba(170,158,140,.45)",shadow:"rgba(80,68,52,.26)",spec:"rgba(255,255,255,.9)",caustic:"rgba(207,200,189,.55)",tint:"linear-gradient(180deg,#ddd6ca,#bdb3a3)",tintInk:"#2e2c29",fill:"#bfb5a5",well:"linear-gradient(180deg,#e2ddd3,#faf8f4)",orb:"radial-gradient(circle at 50% 60%,#fbf9f5,#ece7de 60%,#d2cabc)",squish:"1"}},{id:"gel",name:"Gel",line:"Soft sea-glass gel that gives a little when you press it.",dark:!1,v:{page:"#E8EEEC",ink:"#1f302b",muted:"#5b6f69",line:"rgba(30,70,60,.08)",body:"linear-gradient(180deg,rgba(244,252,249,.94),rgba(198,228,218,.62) 56%,rgba(156,200,186,.7))",edge:"rgba(255,255,255,.95)",depth:"rgba(70,124,108,.5)",shadow:"rgba(30,70,60,.3)",spec:"rgba(255,255,255,.95)",caustic:"rgba(130,226,196,.65)",tint:"linear-gradient(180deg,#a6dccb,#5d9c89)",tintInk:"#0f2a22",fill:"#6aa894",well:"linear-gradient(180deg,rgba(170,206,194,.6),rgba(240,250,246,.9))",orb:"radial-gradient(circle at 50% 60%,rgba(190,240,222,.75),rgba(150,214,192,.45) 58%,rgba(90,160,138,.7))",squish:"1.6"}},{id:"bloom",name:"Bloom",line:"Milky glass holding a slow pink cloud.",dark:!1,v:{page:"#F2EEEE",ink:"#33282b",muted:"#7a6a6e",line:"rgba(80,40,50,.07)",body:"linear-gradient(180deg,rgba(255,252,252,.96),rgba(246,232,236,.72) 54%,rgba(230,206,214,.75))",edge:"#ffffff",depth:"rgba(190,140,156,.45)",shadow:"rgba(90,50,62,.26)",spec:"rgba(255,255,255,.95)",caustic:"rgba(255,170,198,.6)",tint:"linear-gradient(180deg,#f3c9d6,#d9909f)",tintInk:"#3a1d25",fill:"#df9fb0",well:"linear-gradient(180deg,rgba(226,206,212,.7),rgba(255,250,251,.9))",orb:"radial-gradient(circle at 46% 58%,rgba(255,188,208,.85),rgba(255,236,242,.5) 50%,rgba(222,190,200,.7))",squish:"1.2"}}],Sc=e=>Kr.find(a=>a.id===e)??Kr[0],$c=e=>Object.entries(e.v).map(([a,r])=>`--cc-${a.replace(/[A-Z]/g,t=>"-"+t.toLowerCase())}:${r};`).join(`
  `),Ec=`
*{box-sizing:border-box}
body{margin:0;min-height:100vh;display:grid;place-items:center;background:var(--cc-page);color:var(--cc-ink);
  font:400 15px/1.4 "Helvetica Neue",Inter,system-ui,-apple-system,Arial,sans-serif;-webkit-font-smoothing:antialiased}
.cc-stage{display:flex;flex-wrap:wrap;gap:18px;align-items:center;justify-content:center;max-width:560px;padding:32px}
/* Shared glass: a body, a bright upper refraction band, a caustic gathered at the
   lower rim, and a highlight that follows the pointer (--mx/--my, set by the script). */
.cc-glass{position:relative;isolation:isolate;overflow:hidden;border:0;color:var(--cc-ink);background:var(--cc-body);
  box-shadow:inset 0 1px 0 var(--cc-edge),inset 0 -10px 16px -10px var(--cc-depth),inset 0 0 0 1px var(--cc-line),
    0 1px 1px var(--cc-shadow),0 14px 26px -16px var(--cc-shadow);
  transform:translateY(var(--lift,0px)) scale(var(--sx,1),var(--sy,1));
  transition:transform .55s cubic-bezier(.3,1.7,.45,1),box-shadow .3s ease,background .3s ease}
.cc-glass::before{content:"";position:absolute;inset:0;z-index:-1;pointer-events:none;border-radius:inherit;
  background:radial-gradient(90px circle at var(--mx,30%) var(--my,0%),var(--cc-spec),transparent 70%);opacity:.45;transition:opacity .3s}
.cc-glass::after{content:"";position:absolute;inset:1px;z-index:-1;pointer-events:none;border-radius:inherit;
  background:linear-gradient(180deg,rgba(255,255,255,.55),rgba(255,255,255,0) 46%),
    radial-gradient(60% 55% at var(--cx,50%) 108%,var(--cc-caustic),transparent 70%);
  animation:cc-drift 9s ease-in-out infinite alternate}
@keyframes cc-drift{from{--cx:38%}to{--cx:62%}}
@property --cx{syntax:"<percentage>";inherits:false;initial-value:50%}
.cc-glass:hover{--lift:-1px}.cc-glass:hover::before{opacity:1}
.cc-glass:focus-visible{outline:none;box-shadow:inset 0 1px 0 var(--cc-edge),inset 0 0 0 1px var(--cc-line),0 0 0 3px var(--cc-page),0 0 0 5px var(--cc-fill)}
/* Button */
.cc-btn{display:inline-flex;align-items:center;justify-content:center;gap:9px;height:46px;padding:0 24px;border-radius:999px;cursor:pointer;
  font-family:inherit;font-size:14px;font-weight:500;line-height:1;letter-spacing:.005em;-webkit-tap-highlight-color:transparent;white-space:nowrap}
.cc-btn:active,.cc-btn.is-down{--sx:calc(1 + .015 * var(--cc-squish));--sy:calc(1 - .05 * var(--cc-squish));--lift:1px;transition-duration:.12s}
.cc-btn.primary{background:var(--cc-tint);color:var(--cc-tint-ink)}
.cc-btn.round{width:46px;padding:0}
.cc-btn svg{width:17px;height:17px;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}
.cc-btn[disabled]{opacity:.42;cursor:not-allowed;--lift:0px}
.cc-btn[aria-busy=true]{color:transparent}
.cc-btn[aria-busy=true] .cc-spin{position:absolute;inset:0;margin:auto;width:16px;height:16px;border-radius:50%;border:1.5px solid var(--cc-muted);border-top-color:var(--cc-ink);animation:cc-spin .8s linear infinite}
@keyframes cc-spin{to{transform:rotate(1turn)}}
/* Switch: the knob is a small orb with a springy travel and a stretch while pressed. */
.cc-switch{width:62px;height:36px;border-radius:999px;padding:0;cursor:pointer;background:var(--cc-well)}
.cc-switch[aria-checked=true]{background:var(--cc-tint)}
.cc-knob{position:absolute;left:4px;top:4px;width:28px;height:28px;border-radius:999px;background:var(--cc-body);
  box-shadow:inset 0 1px 0 var(--cc-edge),inset 0 -4px 6px -3px var(--cc-depth),0 4px 8px -3px var(--cc-shadow);
  transition:transform .6s cubic-bezier(.3,1.8,.4,1),width .25s ease}
.cc-switch:active .cc-knob{width:34px}
.cc-switch[aria-checked=true] .cc-knob{transform:translateX(26px)}
.cc-switch[aria-checked=true]:active .cc-knob{transform:translateX(20px)}
/* Field: recessed glass with a caret in the material's colour. */
.cc-field{width:230px;height:46px;padding:0 18px;border-radius:999px;font:inherit;color:var(--cc-ink);caret-color:var(--cc-fill);background:var(--cc-well);
  box-shadow:inset 0 2px 5px var(--cc-depth),inset 0 0 0 1px var(--cc-line),0 1px 0 var(--cc-edge)}
.cc-field::placeholder{color:var(--cc-muted)}
.cc-field:focus{outline:none;box-shadow:inset 0 2px 5px var(--cc-depth),inset 0 0 0 1px var(--cc-line),0 0 0 3px var(--cc-page),0 0 0 5px var(--cc-fill)}
/* Range: a glass groove filled with light, and an orb for a thumb. */
.cc-range{-webkit-appearance:none;appearance:none;width:230px;height:30px;margin:0;background:transparent;cursor:pointer;--p:60%}
.cc-range::-webkit-slider-runnable-track{height:10px;border-radius:99px;background:linear-gradient(90deg,var(--cc-fill) var(--p),transparent var(--p)),var(--cc-well);box-shadow:inset 0 1px 3px var(--cc-depth),0 1px 0 var(--cc-edge)}
.cc-range::-moz-range-track{height:10px;border-radius:99px;background:linear-gradient(90deg,var(--cc-fill) var(--p),transparent var(--p)),var(--cc-well);box-shadow:inset 0 1px 3px var(--cc-depth),0 1px 0 var(--cc-edge)}
.cc-range::-webkit-slider-thumb{-webkit-appearance:none;width:26px;height:26px;margin-top:-8px;border-radius:50%;border:0;background:radial-gradient(circle at 34% 28%,#fff 0 8%,rgba(255,255,255,0) 26%),radial-gradient(circle at 64% 82%,var(--cc-caustic),transparent 46%),var(--cc-orb);box-shadow:inset 0 0 0 1px rgba(255,255,255,.7),0 5px 10px -4px var(--cc-shadow);transition:transform .4s cubic-bezier(.3,1.8,.4,1)}
.cc-range::-moz-range-thumb{width:26px;height:26px;border-radius:50%;border:0;background:radial-gradient(circle at 34% 28%,#fff 0 8%,rgba(255,255,255,0) 26%),radial-gradient(circle at 64% 82%,var(--cc-caustic),transparent 46%),var(--cc-orb);box-shadow:inset 0 0 0 1px rgba(255,255,255,.7),0 5px 10px -4px var(--cc-shadow)}
.cc-range:active::-webkit-slider-thumb{transform:scale(1.15)}
.cc-range:focus-visible{outline:2px solid var(--cc-fill);outline-offset:4px;border-radius:99px}
/* The orb (slider thumb): specular point, refraction ring, caustic and a slow inner light. */
.cc-orb{position:absolute;border-radius:50%;background:var(--cc-orb);overflow:hidden;
  box-shadow:inset 0 0 0 1px rgba(255,255,255,.75),inset 0 -6px 12px -4px var(--cc-depth),0 10px 18px -8px var(--cc-shadow)}
.cc-orb::before{content:"";position:absolute;inset:-30%;background:conic-gradient(from 0deg,transparent,var(--cc-caustic),transparent 30%,rgba(255,255,255,.5),transparent 60%);filter:blur(6px);opacity:.75;animation:cc-turn 7s linear infinite}
.cc-orb::after{content:"";position:absolute;inset:0;border-radius:50%;
  background:radial-gradient(circle at 33% 26%,#fff 0 7%,rgba(255,255,255,.55) 12%,rgba(255,255,255,0) 30%),
    radial-gradient(circle at 50% 50%,transparent 58%,rgba(255,255,255,.55) 70%,transparent 78%),
    radial-gradient(circle at 62% 84%,var(--cc-caustic),transparent 42%)}
@keyframes cc-turn{to{transform:rotate(1turn)}}
/* Slide to confirm */
.cc-slide{width:min(420px,86vw);height:var(--h,84px);border-radius:999px;cursor:grab;touch-action:none;background:var(--cc-well);user-select:none;-webkit-user-select:none;
  box-shadow:inset 0 2px 6px var(--cc-depth),inset 0 0 0 1px var(--cc-line),0 1px 0 var(--cc-edge),0 18px 34px -24px var(--cc-shadow)}
.cc-slide:active{cursor:grabbing}
.cc-slide .cc-trail{position:absolute;left:0;top:0;bottom:0;width:calc(var(--h,84px) + var(--x,0px));border-radius:999px;background:var(--cc-body);opacity:.85;
  box-shadow:inset 0 1px 0 var(--cc-edge),inset 0 -8px 14px -10px var(--cc-depth)}
.cc-slide .cc-label{position:absolute;inset:0;display:grid;place-items:center;padding-left:var(--h,84px);font-family:inherit;font-size:16px;font-weight:300;line-height:1;letter-spacing:.02em;
  color:transparent;background:linear-gradient(100deg,var(--cc-muted) 35%,var(--cc-ink) 50%,var(--cc-muted) 65%);background-size:250% 100%;-webkit-background-clip:text;background-clip:text;
  animation:cc-shine 3.4s linear infinite;opacity:calc(1 - var(--k,0) * 1.4)}
@keyframes cc-shine{from{background-position:100% 0}to{background-position:-150% 0}}
.cc-slide .cc-orb{left:6px;top:6px;width:calc(var(--h,84px) - 12px);height:calc(var(--h,84px) - 12px);transform:translateX(var(--x,0px)) scale(var(--os,1))}
.cc-slide.done .cc-label{animation:none;opacity:1;padding-left:0;padding-right:var(--h,84px);color:var(--cc-ink);background:none}
.cc-slide:focus-visible{outline:2px solid var(--cc-fill);outline-offset:4px}
.cc-check{display:inline-flex;align-items:center;gap:10px;cursor:pointer;font-size:14px;color:var(--cc-ink);-webkit-tap-highlight-color:transparent}
.cc-check input{position:absolute;opacity:0;width:1px;height:1px;pointer-events:none}
.cc-box{display:grid;place-items:center;width:26px;height:26px;border-radius:9px;background:var(--cc-well);color:transparent;
  box-shadow:inset 0 2px 4px var(--cc-depth),inset 0 0 0 1px var(--cc-line),0 1px 0 var(--cc-edge)}
.cc-box svg{width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round;transform:scale(.4);opacity:0;transition:transform .45s cubic-bezier(.3,1.8,.4,1),opacity .2s}
.cc-check input:checked + .cc-box{background:var(--cc-tint);color:var(--cc-tint-ink);box-shadow:inset 0 1px 0 var(--cc-edge),0 4px 10px -5px var(--cc-shadow)}
.cc-check input:checked + .cc-box svg{transform:none;opacity:1}
.cc-check input:focus-visible + .cc-box{outline:2px solid var(--cc-fill);outline-offset:3px}
.cc-check input:disabled + .cc-box{opacity:.42}
/* Tabs: a glass groove; the selected tab is a raised pill that springs between positions. */
.cc-tabs{display:inline-flex;position:relative;padding:4px;border-radius:999px;background:var(--cc-well);
  box-shadow:inset 0 2px 5px var(--cc-depth),inset 0 0 0 1px var(--cc-line),0 1px 0 var(--cc-edge)}
.cc-tabs .cc-pill{position:absolute;top:4px;bottom:4px;left:0;width:0;border-radius:999px;background:var(--cc-body);
  box-shadow:inset 0 1px 0 var(--cc-edge),inset 0 -6px 10px -8px var(--cc-depth),0 6px 12px -8px var(--cc-shadow);transition:transform .55s cubic-bezier(.3,1.5,.45,1),width .35s ease}
.cc-tabs [role=tab]{position:relative;z-index:1;height:38px;padding:0 18px;border:0;border-radius:999px;background:none;font:inherit;font-size:14px;color:var(--cc-muted);cursor:pointer;-webkit-tap-highlight-color:transparent}
.cc-tabs [role=tab][aria-selected=true]{color:var(--cc-ink);font-weight:500}
.cc-tabs [role=tab]:focus-visible{outline:2px solid var(--cc-fill);outline-offset:-2px}
/* Select: the native control (keyboard, screen readers and phone pickers keep working), in recessed glass. */
.cc-select{-webkit-appearance:none;appearance:none;width:230px;height:46px;padding:0 44px 0 18px;border:0;border-radius:999px;font:inherit;font-size:14px;color:var(--cc-ink);cursor:pointer;
  background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23888' stroke-width='1.8' stroke-linecap='round'%3E%3Cpath d='M7 10l5 5 5-5'/%3E%3C/svg%3E") right 16px center/16px no-repeat,var(--cc-well);
  box-shadow:inset 0 2px 5px var(--cc-depth),inset 0 0 0 1px var(--cc-line),0 1px 0 var(--cc-edge)}
.cc-select:focus-visible{outline:none;box-shadow:inset 0 2px 5px var(--cc-depth),inset 0 0 0 1px var(--cc-line),0 0 0 3px var(--cc-page),0 0 0 5px var(--cc-fill)}
.cc-row{display:flex;gap:14px;align-items:center;justify-content:center;flex-wrap:wrap;width:100%}
body.mini .cc-stage{transform:scale(.78);padding:0}
body.mini{overflow:hidden;background:transparent!important}
body.mini{margin:0;height:100vh;display:flex;align-items:center;justify-content:center}body.mini .cc-stage{flex:none;width:340px;max-width:none}
@media (max-width:320px){body.mini .cc-stage{transform:scale(.62)}}
@media (max-width:220px){body.mini .cc-stage{transform:scale(.42)}}
@media (max-width:140px){body.mini .cc-stage{transform:scale(.29)}}
@media (prefers-reduced-motion:reduce){*{animation:none!important;transition-duration:.01s!important}}
`,Lc=`
// Pointer light: the highlight follows the pointer over any glass element; on touch screens it
// gathers where the finger presses and follows it while it moves.
document.querySelectorAll('.cc-glass').forEach(el => { const at = e => {
  const r = el.getBoundingClientRect();
  el.style.setProperty('--mx', (e.clientX - r.left) + 'px'); el.style.setProperty('--my', (e.clientY - r.top) + 'px');
}; el.addEventListener('pointerdown', at); el.addEventListener('pointermove', at); });
// Tabs: click or arrow keys move the selection; the pill springs under the chosen tab.
document.querySelectorAll('.cc-tabs').forEach(t => {
  const tabs = [...t.querySelectorAll('[role=tab]')], pill = t.querySelector('.cc-pill');
  const place = () => { const b = tabs.find(x => x.getAttribute('aria-selected') === 'true') || tabs[0]; if (!pill || !b.offsetWidth) return; pill.style.width = b.offsetWidth + 'px'; pill.style.transform = 'translateX(' + b.offsetLeft + 'px)'; };
  const pick = (b, focus) => { tabs.forEach(x => { const on = x === b; x.setAttribute('aria-selected', String(on)); x.tabIndex = on ? 0 : -1; }); if (focus) b.focus(); place(); t.dispatchEvent(new CustomEvent('change', { detail: { index: tabs.indexOf(b), label: b.textContent }, bubbles: true })); };
  tabs.forEach((b, i) => { b.addEventListener('click', () => pick(b)); b.addEventListener('keydown', e => {
    const k = { ArrowRight: 1, ArrowLeft: -1, Home: -i, End: tabs.length - 1 - i }[e.key]; if (k === undefined) return; e.preventDefault(); pick(tabs[(i + k + tabs.length) % tabs.length], true); }); });
  place(); addEventListener('resize', place); document.fonts && document.fonts.ready.then(place);
});
document.querySelectorAll('.cc-switch').forEach(s => s.addEventListener('click', () => s.setAttribute('aria-checked', String(s.getAttribute('aria-checked') !== 'true'))));
document.querySelectorAll('.cc-range').forEach(r => { const lo = +(r.min || 0), hi = +(r.max || 100), f = () => r.style.setProperty('--p', ((r.value - lo) / (hi - lo) * 100) + '%'); r.addEventListener('input', f); f(); });
// Slide to confirm: drag the orb; on release a spring carries it home or to the end.
document.querySelectorAll('.cc-slide').forEach(s => {
  const orb = s.querySelector('.cc-orb'), label = s.querySelector('.cc-label'), text = label.textContent;
  let x = 0, v = 0, target = 0, drag = null, raf = 0;
  const max = () => s.clientWidth - s.clientHeight;
  const paint = () => { const m = max(), k = m ? x / m : 0; s.style.setProperty('--x', x + 'px'); s.style.setProperty('--k', k.toFixed(3)); s.setAttribute('aria-valuenow', Math.round(k * 100)); };
  const tick = () => {           // damped spring: stiffness 260, damping 20
    const a = (target - x) * 260 - v * 20; v += a / 60; x += v / 60; paint();
    if (Math.abs(target - x) < .3 && Math.abs(v) < .3) { x = target; paint(); raf = 0; return; }
    raf = requestAnimationFrame(tick);
  };
  const settle = to => { target = to; if (!raf) raf = requestAnimationFrame(tick); };
  const finish = ok => {
    s.classList.toggle('done', ok); label.textContent = ok ? (s.dataset.done || 'Welcome') : text; settle(ok ? max() : 0);
    if (ok) { s.dispatchEvent(new CustomEvent('confirm', { bubbles: true })); setTimeout(() => finish(false), 2200); }
  };
  s.addEventListener('pointerdown', e => { if (s.classList.contains('done')) return; cancelAnimationFrame(raf); raf = 0; drag = { x: e.clientX - x }; s.setPointerCapture(e.pointerId); orb.style.setProperty('--os', '1.06'); });
  s.addEventListener('pointermove', e => { if (!drag) return; const n = Math.max(0, Math.min(max(), e.clientX - drag.x)); v = (n - x) * 60; x = n; paint(); });
  const up = () => { if (!drag) return; drag = null; orb.style.setProperty('--os', '1'); finish(x > max() * .86); };
  s.addEventListener('pointerup', up); s.addEventListener('pointercancel', up);
  s.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === 'End') { finish(true); e.preventDefault(); }
    if (e.key === 'ArrowRight') { settle(Math.min(max(), target + max() / 8)); if (target >= max()) finish(true); e.preventDefault(); }
    if (e.key === 'ArrowLeft' || e.key === 'Home') { settle(0); e.preventDefault(); }
  });
  addEventListener('resize', () => { if (s.classList.contains('done')) { x = target = max(); paint(); } });
});
`,Tc=`
(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  let on = true, n = 0; const t0 = performance.now(), coarse = matchMedia('(pointer: coarse)').matches;
  addEventListener('message', e => { if (e.data === 'lo:pause') on = false; if (e.data === 'lo:play') on = true; });
  const glass = [...document.querySelectorAll('.cc-glass')], sw = document.querySelector('.cc-switch'), rg = document.querySelector('.cc-range'), sl = document.querySelector('.cc-slide');
  let flip = 2.2;
  requestAnimationFrame(function f(now) {
    requestAnimationFrame(f); if (!on || (coarse && (n++ & 1))) return; const t = (now - t0) / 1000;
    glass.forEach((el, i) => { el.style.setProperty('--mx', (el.clientWidth * (.5 + .46 * Math.sin(t * .6 + i * 1.7))) + 'px'); el.style.setProperty('--my', (el.clientHeight * (.45 + .4 * Math.cos(t * .8 + i))) + 'px'); });
    if (rg) { rg.value = 50 + 32 * Math.sin(t * .7); rg.style.setProperty('--p', rg.value + '%'); }
    if (sw && t > flip) { flip = t + 2.6; sw.setAttribute('aria-checked', String(sw.getAttribute('aria-checked') !== 'true')); }
    if (sl) { const m = sl.clientWidth - sl.clientHeight, c = (t % 4.2) / 4.2, k = c < .45 ? .5 - .5 * Math.cos(c / .45 * Math.PI) : c < .6 ? 1 : c < .95 ? .5 + .5 * Math.cos((c - .6) / .35 * Math.PI) : 0;
      sl.style.setProperty('--x', (k * m) + 'px'); sl.style.setProperty('--k', k.toFixed(3)); }
  });
})();`,Mc="addEventListener('message', e => { if (e.data === 'lo:theme:dark' || e.data === 'lo:theme:light') document.body.classList.toggle('dark', e.data === 'lo:theme:dark'); });",mi='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',qc={"crystal-controls":`<div class="cc-stage">
  <div class="cc-row">
    <button class="cc-btn cc-glass primary" type="button">Continue</button>
    <button class="cc-btn cc-glass" type="button">Secondary</button>
    <button class="cc-btn cc-glass round" type="button" aria-label="Confirm">${mi}</button>
  </div>
  <div class="cc-row">
    <button class="cc-switch cc-glass" role="switch" type="button" aria-checked="true" aria-label="Notifications"><span class="cc-knob"></span></button>
    <input class="cc-field" placeholder="Your name" aria-label="Your name">
  </div>
  <div class="cc-row">
    <input class="cc-range" type="range" min="0" max="100" value="60" aria-label="Level">
  </div>
  <div class="cc-row">
    <div class="cc-tabs" role="tablist" aria-label="View"><span class="cc-pill" aria-hidden="true"></span><button role="tab" type="button" aria-selected="true">Day</button><button role="tab" type="button" aria-selected="false" tabindex="-1">Week</button><button role="tab" type="button" aria-selected="false" tabindex="-1">Month</button></div>
  </div>
  <div class="cc-row">
    <select class="cc-select" aria-label="Size"><option>Small</option><option selected>Medium</option><option>Large</option></select>
    <label class="cc-check"><input type="checkbox" checked><span class="cc-box">${mi}</span>Remember me</label>
  </div>
  <div class="cc-row">
    <button class="cc-btn cc-glass" type="button" disabled>Disabled</button>
    <button class="cc-btn cc-glass" type="button" aria-busy="true">Loading<span class="cc-spin"></span></button>
  </div>
</div>`,"orb-slider":`<div class="cc-stage">
  <div class="cc-slide cc-glass" role="slider" tabindex="0" aria-label="Slide to enter" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0" data-done="Welcome">
    <span class="cc-trail"></span><span class="cc-label">slide to enter</span><span class="cc-orb"></span>
  </div>
</div>`},Ac={"crystal-controls":`<div class="cc-stage">
  <div class="cc-row"><button class="cc-btn cc-glass primary" type="button" tabindex="-1">Continue</button><button class="cc-btn cc-glass round" type="button" tabindex="-1" aria-label="Confirm">${mi}</button></div>
  <div class="cc-row"><button class="cc-switch cc-glass" role="switch" type="button" tabindex="-1" aria-checked="true" aria-label="Switch"><span class="cc-knob"></span></button><input class="cc-range" type="range" value="62" tabindex="-1" aria-label="Level" style="width:150px"></div>
</div>`,"orb-slider":'<div class="cc-stage"><div class="cc-slide cc-glass" style="--h:64px;width:280px" aria-hidden="true"><span class="cc-trail"></span><span class="cc-label">slide to enter</span><span class="cc-orb"></span></div></div>'},Bs={"crystal-controls":"Crystal Controls","orb-slider":"Orb Slider"},Ns={clear:"radial-gradient(90% 80% at 50% 38%,#a9adae,#6c7071 82%)",chrome:"linear-gradient(180deg,#8f9293,#55585a)",porcelain:"radial-gradient(90% 80% at 50% 40%,#aca8a2,#76726c 82%)",gel:"radial-gradient(90% 80% at 50% 40%,#9ea6a4,#646c6a 82%)",bloom:"radial-gradient(90% 80% at 50% 40%,#aaa1a5,#736b6f 82%)"};function tr(e,a,{mini:r=!1,dark:t=!1}={}){let l=Sc(a);return`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${Bs[e]} \xB7 ${l.name} \u2014 The Light Orb</title>
<!-- ${Bs[e]} \xB7 ${l.name}. Free for personal and commercial use (The Light Orb licence).
     Change the material by editing the --cc-* variables below. -->
<style>
:root{
  ${$c(l)}
}${Ec}</style>
</head>
<body${r?` class="mini${t?" dark":""}"`:""}>
${(r?Ac:qc)[e]}
${r&&Ns[l.id]?`<style>body.mini.dark{background:${Ns[l.id]}}</style>`:""}
<script>${Lc}${r?Tc+Mc:""}<\/script>
</body>
</html>
`}var Hs=`
.v3{--paper:#F4F3EF;--paper-2:#ECEBE6;--smoke:#DCDBD5;--stone:#8F8C84;--ink:#23241F;--ink-2:#4A4B45;--line:rgba(35,36,31,.12);
  --champagne:#B89E6A;--champagne-soft:rgba(184,158,106,.16);--room:#181715;--room-ink:#EDEAE2;--warm:#FFE9C2;--lamp:255,236,200;
  --stage:#1A1B19;--stage-ink:#ECEBE6;
  --display:"Fraunces",Georgia,"Times New Roman",serif;--text:"Inter","Helvetica Neue",ui-sans-serif,system-ui,sans-serif;--mono:ui-monospace,SFMono-Regular,Menlo,monospace;
  --ease-out:cubic-bezier(.2,.7,.1,1);--ease-io:cubic-bezier(.6,0,.2,1);--gut:clamp(16px,3.2vw,48px);
  position:relative;color:var(--ink);font:400 16px/1.55 var(--text);-webkit-font-smoothing:antialiased;overflow-x:clip}
html[data-theme=dark] .v3{--paper:#151614;--paper-2:#1C1D1A;--smoke:#2A2B27;--stone:#8E8B83;--ink:#ECEBE6;--ink-2:#B9B7B0;--line:rgba(236,235,230,.12)}
.v3 *,.v3 *::before,.v3 *::after{box-sizing:border-box}
.v3 a{color:inherit}.v3 img,.v3 canvas,.v3 iframe{display:block;max-width:100%}
.v3 :focus-visible{outline:1.5px solid var(--champagne);outline-offset:3px;border-radius:4px}
.v3 .v3-vh{position:absolute!important;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
/* Type: Fraunces for display (large sizes only), Inter for text, mono for labels. Wordmark untouched. */
.v3 .v3-label,.v3 .v3-honest{font:500 11px/1.4 var(--mono);letter-spacing:.06em;text-transform:uppercase;color:var(--stone)}
.v3 .v3-h-xl,.v3 .v3-h-l,.v3 .v3-num,.v3 .v3-disp{font-family:var(--display);font-weight:300;font-variation-settings:"opsz" 144,"SOFT" 30;letter-spacing:-.035em;margin:0}
.v3 .v3-h-l{font-size:clamp(40px,5.4vw,88px);line-height:.95}
.v3 .v3-h-m{font:400 clamp(22px,2.2vw,32px)/1.08 var(--text);letter-spacing:-.02em;margin:0}
.v3 .v3-lede{font:400 clamp(16px,1.2vw,19px)/1.5 var(--text);color:var(--ink-2);max-width:36ch;margin:0}
.v3 .v3-small{font-size:13px;color:var(--stone)}
.v3 .v3-btn{display:inline-flex;align-items:center;gap:10px;height:44px;padding:0 20px;border-radius:99px;font:500 14px/1 var(--text);text-decoration:none;border:0;cursor:pointer;
  background:var(--ink);color:var(--paper);transition:transform .24s var(--ease-out)}
.v3 .v3-btn:hover{transform:translateY(-1px)}.v3 .v3-btn:active{transform:scale(.98)}
.v3 .v3-btn.v3-ghost{background:transparent;color:inherit;box-shadow:inset 0 0 0 1px currentColor}
.v3 .v3-btn.v3-small{height:40px;padding:0 15px;font-size:13px}.v3 .v3-btn.v3-lamp{background:var(--warm);color:#1a1916}
.v3 .v3-btn[hidden]{display:none}
.v3 .v3-st{display:inline-flex;align-items:center;gap:7px;font:500 11px/1 var(--mono);letter-spacing:.06em;text-transform:uppercase;padding:6px 9px;border-radius:99px;box-shadow:inset 0 0 0 1px var(--line)}
.v3 .v3-st i{width:6px;height:6px;border-radius:50%;background:currentColor}
.v3 .v3-st.v3-live{color:#3d7a52}.v3 .v3-st.v3-dev{color:#9a7432}.v3 .v3-st.v3-plan{color:var(--stone)}
.v3 .v3-rv{opacity:0;transform:translateY(16px);transition:opacity .8s var(--ease-out),transform .8s var(--ease-out);transition-delay:var(--d,0ms)}
.v3 .v3-rv.v3-in{opacity:1;transform:none}
@media (prefers-reduced-motion:reduce){.v3 .v3-rv{opacity:1;transform:none;transition:none}.v3 .v3-beam-line{animation:none!important}}
.v3 .v3-sec{padding:clamp(72px,10vh,128px) var(--gut)}

/* \u2500\u2500 Room light (fixed layers inside the view): dark opening \u2192 chapters \u2192 dark close \u2500\u2500 */
.v3 .v3-tint{position:fixed;inset:0;z-index:-2;background:var(--tint,var(--paper));transition:background 1.4s var(--ease-io);pointer-events:none}
.v3 .v3-room{position:fixed;inset:0;z-index:-1;background:radial-gradient(80vmax 70vmax at var(--bx,60%) var(--by,40%),#26231f,var(--room) 70%);opacity:var(--dark,1);pointer-events:none}
.v3.v3-is-dark,.v3.v3-is-dusk{color:var(--room-ink)}
.v3.v3-is-dark .v3-label,.v3.v3-is-dark .v3-honest,.v3.v3-is-dusk .v3-label,.v3.v3-is-dusk .v3-honest{color:#a7a296}
.v3.v3-is-dark .v3-lede,.v3.v3-is-dusk .v3-lede,.v3.v3-is-dusk .v3-chap-l{color:#cfcabd}

/* \u2500\u2500 01 Light table: one dominant surface (refinement: scale and impact) \u2500\u2500 */
.v3 .v3-table{position:relative;min-height:100svh;padding:92px var(--gut) 32px;display:grid;grid-template-columns:repeat(12,1fr);grid-template-rows:1fr auto;gap:20px}
.v3 .v3-surf{position:relative;border-radius:10px;overflow:hidden;background:#eee;box-shadow:0 50px 100px -50px rgba(0,0,0,.8)}
.v3 .v3-surf .v3-cap{position:absolute;left:12px;bottom:10px;z-index:3;color:#a39f95}
.v3 .v3-site{grid-column:4/13;grid-row:1;align-self:start;margin-top:4px;aspect-ratio:16/9.4;background:#fff}
.v3 .v3-site .v3-bar{height:28px;display:flex;align-items:center;gap:6px;padding:0 10px;background:#ececea;border-bottom:1px solid #d9d9d6;font:500 11px/1 var(--mono);color:#8a8a86}
.v3 .v3-site .v3-bar i{width:7px;height:7px;border-radius:50%;background:#cfcfcb}.v3 .v3-site .v3-bar span{margin-left:10px}
.v3 .v3-site img{width:100%;height:calc(100% - 28px);object-fit:cover;object-position:top}
.v3 .v3-ui{grid-column:7/10;grid-row:1;align-self:end;aspect-ratio:4/3;z-index:2;background:#e9e8e4;transform:translateY(18%)}
.v3 .v3-ui iframe{position:absolute;inset:0;width:62.5%;height:62.5%;transform:scale(1.6);transform-origin:0 0;border:0;pointer-events:none}
.v3 .v3-hmat{grid-column:10/13;grid-row:1;align-self:end;aspect-ratio:1;z-index:2;background:#f2f1ee;transform:translateY(12%)}
.v3 .v3-shade{position:fixed;inset:0;z-index:4;background:rgba(24,23,21,.86);pointer-events:none;opacity:var(--open,1);
  -webkit-mask:radial-gradient(circle var(--br,26vmax) at var(--bx,60%) var(--by,40%),transparent 0,transparent 35%,#000 100%);
          mask:radial-gradient(circle var(--br,26vmax) at var(--bx,60%) var(--by,40%),transparent 0,transparent 35%,#000 100%)}
.v3 .v3-warmth{position:fixed;inset:0;z-index:5;pointer-events:none;mix-blend-mode:soft-light;opacity:calc(var(--open,1)*.9);
  background:radial-gradient(circle calc(var(--br,26vmax)*.8) at var(--bx,60%) var(--by,40%),rgba(var(--lamp),.75),transparent 70%)}
.v3 .v3-copy{grid-column:1/8;grid-row:1/3;align-self:end;position:relative;z-index:6;display:grid;gap:20px;padding-bottom:6px}
.v3 .v3-copy h1{position:relative;font-size:clamp(56px,8.2vw,148px);line-height:.9;color:rgba(237,234,226,.82)}
/* The light on the headline: a second, warmer copy of the text revealed by a radial mask at the beam
   (2026-11-09). Replaces background-clip:text, whose per-line background painted a hairline between lines. */
.v3 .v3-h1-glow{position:absolute;inset:0;color:#fff6e2;pointer-events:none;user-select:none;
  -webkit-mask:radial-gradient(circle calc(var(--br,26vmax)*.9) at var(--tx,50%) var(--ty,50%),#000 0,rgba(0,0,0,.7) 30%,transparent 70%);
          mask:radial-gradient(circle calc(var(--br,26vmax)*.9) at var(--tx,50%) var(--ty,50%),#000 0,rgba(0,0,0,.7) 30%,transparent 70%)}
.v3:not(.v3-is-dark) .v3-copy h1{color:var(--ink)}.v3:not(.v3-is-dark) .v3-h1-glow{display:none}
.v3 .v3-copy .v3-acts{display:flex;gap:10px;flex-wrap:wrap}
.v3 .v3-rail{display:flex;gap:6px;flex-wrap:wrap;margin-top:4px}
.v3 .v3-rail a{font:500 11px/1 var(--mono);letter-spacing:.06em;text-transform:uppercase;text-decoration:none;padding:13px 12px;border-radius:99px;box-shadow:inset 0 0 0 1px rgba(237,234,226,.2);color:#cfcabd}
.v3:not(.v3-is-dark) .v3-rail a{color:var(--ink-2);box-shadow:inset 0 0 0 1px var(--line)}
.v3 .v3-rail a b{font-weight:500;color:var(--warm);margin-right:6px}
.v3 .v3-table .v3-hint{position:absolute;right:var(--gut);bottom:30px;z-index:6;color:#8f8b82;display:flex;gap:10px;align-items:center}
.v3 .v3-table .v3-hint i{width:22px;height:22px;border-radius:50%;background:radial-gradient(circle,#fff3dc,rgba(255,236,200,0) 70%)}
.v3:not(.v3-is-dark) .v3-table .v3-hint{opacity:0}
@media (max-width:860px){
  .v3 .v3-table{grid-template-rows:auto auto auto;padding-top:84px;gap:14px}
  .v3 .v3-site{grid-column:1/-1}.v3 .v3-ui{grid-column:1/8;grid-row:2;transform:none;margin-top:-56px}.v3 .v3-hmat{grid-column:8/13;grid-row:2;transform:none;margin-top:-20px}
  .v3 .v3-copy{grid-column:1/-1;grid-row:3}.v3 .v3-table .v3-hint{display:none}.v3 .v3-copy h1{font-size:clamp(46px,13vw,72px)}
}

/* \u2500\u2500 Chapters \u2500\u2500 */
.v3 .v3-chap-hd{display:grid;grid-template-columns:2fr 5fr 5fr;gap:24px;align-items:end;margin-bottom:48px;position:relative;padding-bottom:24px}
.v3 .v3-chap-hd .v3-num{font-size:clamp(76px,9vw,152px);line-height:.78;color:var(--stone)}
.v3 .v3-chap-hd .v3-label{display:block;margin-bottom:10px}
.v3 .v3-chap-l{margin:0;color:var(--ink-2);max-width:40ch;justify-self:end}
.v3 .v3-beam-line{position:absolute;left:0;right:0;bottom:0;height:1px;background:linear-gradient(90deg,transparent,rgba(var(--lamp),1) 50%,transparent),var(--line);background-size:30% 100%,100% 100%;background-repeat:no-repeat;background-position:-40% 0,0 0}
.v3 .v3-chap-hd.v3-in .v3-beam-line{animation:v3sweep 1.8s var(--ease-out) forwards}
@keyframes v3sweep{to{background-position:140% 0,0 0}}
@media (max-width:860px){.v3 .v3-chap-hd{grid-template-columns:auto 1fr;gap:8px 16px}.v3 .v3-chap-l{grid-column:1/-1;justify-self:start}}

/* Work */
.v3 .v3-work{display:grid;grid-template-columns:repeat(12,1fr);gap:24px}
.v3 .v3-browser{grid-column:1/-1;border-radius:14px;overflow:hidden;background:#fff;box-shadow:0 60px 120px -60px rgba(35,36,31,.45),0 0 0 1px var(--line)}
.v3 .v3-browser .v3-bar{height:38px;display:flex;align-items:center;gap:7px;padding:0 14px;background:#efeeea;border-bottom:1px solid var(--line);font:500 11px/1 var(--mono);color:var(--stone)}
.v3 .v3-browser .v3-bar i{width:9px;height:9px;border-radius:50%;background:#d6d5d0}.v3 .v3-browser .v3-bar span{margin:0 auto}
.v3 .v3-browser iframe{width:100%;height:min(76vh,740px);border:0;background:#fff}
.v3 .v3-wcap{grid-column:1/-1;display:grid;grid-template-columns:repeat(12,1fr);gap:24px;margin:16px 0 40px}
.v3 .v3-wcap h3{grid-column:1/5}.v3 .v3-wcap p{grid-column:5/10;margin:0;color:var(--ink-2)}.v3 .v3-wcap .v3-honest{grid-column:10/13;justify-self:end;text-align:right}
.v3 .v3-case{grid-column:1/-1;display:grid;grid-template-columns:7fr 5fr;gap:32px;align-items:center}
.v3 .v3-still{position:relative;margin:0;border-radius:14px;overflow:hidden;background:var(--smoke);aspect-ratio:16/10}
.v3 .v3-still img{width:100%;height:100%;object-fit:cover;object-position:top}
.v3 .v3-still::after{content:"";position:absolute;inset:0;background:linear-gradient(105deg,transparent 35%,rgba(var(--lamp),.35) 50%,transparent 65%);transform:translateX(-120%);pointer-events:none}
.v3 .v3-still.v3-in::after{transition:transform 1.6s var(--ease-out);transform:translateX(120%)}
.v3 .v3-case-t{display:grid;gap:12px;align-content:center}.v3 .v3-case-t p{margin:0;color:var(--ink-2);max-width:44ch}
.v3 .v3-facts{display:grid;grid-template-columns:auto 1fr;gap:8px 16px;margin:4px 0 6px;font-size:14px;border-top:1px solid var(--line);padding-top:14px}
.v3 .v3-facts dt{font:500 11px/1.7 var(--mono);letter-spacing:.06em;text-transform:uppercase;color:var(--stone)}.v3 .v3-facts dd{margin:0}
.v3 .v3-case-t .v3-btn{justify-self:start}
/* Ombra: a single line now (refinement: page length), still visibly unfinished */
.v3 .v3-wip{grid-column:1/-1;display:flex;align-items:center;gap:20px;margin-top:32px;padding:14px 16px;border-radius:14px;border:1px dashed color-mix(in srgb,var(--ink) 28%,transparent)}
.v3 .v3-wip img{width:120px;aspect-ratio:16/10;object-fit:cover;object-position:left top;border-radius:6px;flex:none}
.v3 .v3-wip p{margin:0;color:var(--ink-2);font-size:14.5px}.v3 .v3-wip b{font-weight:500;color:var(--ink)}
.v3 .v3-contact{grid-column:1/-1;margin-top:48px;display:flex;justify-content:space-between;align-items:end;gap:24px;flex-wrap:wrap}
@media (max-width:860px){.v3 .v3-wcap h3,.v3 .v3-wcap p,.v3 .v3-wcap .v3-honest{grid-column:1/-1;justify-self:start;text-align:left}.v3 .v3-case{grid-template-columns:1fr}.v3 .v3-browser iframe{height:66vh}.v3 .v3-wip img{width:84px}}

/* Creed */
.v3 .v3-creed h2{max-width:20ch;margin-bottom:40px}
.v3 .v3-proofs{display:grid;grid-template-columns:repeat(4,1fr);gap:24px;border-top:1px solid var(--line)}
.v3 .v3-pf{display:grid;gap:8px;align-content:start;padding-top:20px}
.v3 .v3-pf .v3-num{font-size:clamp(52px,5.4vw,88px);line-height:.85;font-variant-numeric:tabular-nums;color:var(--ink)}
.v3 .v3-pf p{margin:0;color:var(--ink-2);font-size:14.5px;max-width:30ch}
@media (max-width:860px){.v3 .v3-proofs{grid-template-columns:1fr 1fr}}

/* Products on the homepage */
.v3 .v3-bento{display:grid;grid-template-columns:repeat(12,1fr);grid-auto-rows:minmax(150px,auto);gap:16px}
.v3 .v3-pm{position:relative;border-radius:16px;overflow:hidden;display:block;text-decoration:none;color:inherit;isolation:isolate;transition:transform .7s var(--ease-out)}
.v3 .v3-pm:hover,.v3 .v3-pm:focus-visible{transform:translateY(-3px)}
.v3 .v3-pm .v3-live{position:absolute;inset:0}
.v3 .v3-pm .v3-live iframe{position:absolute;inset:0;width:62.5%;height:62.5%;transform:scale(1.6);transform-origin:0 0;border:0}
.v3 .v3-pm .v3-tag{position:absolute;left:16px;right:16px;bottom:14px;z-index:3;display:flex;justify-content:space-between;align-items:baseline;gap:10px;pointer-events:none}
.v3 .v3-pm .v3-tag b{font:400 19px/1.1 var(--text);letter-spacing:-.01em}.v3 .v3-pm .v3-tag .v3-honest{color:inherit;opacity:.7}
.v3 .v3-pm.v3-orb{grid-column:1/6;grid-row:span 4;background:radial-gradient(80% 60% at 50% 42%,#2b2925,#1B1B19);color:var(--room-ink)}
.v3 .v3-pm.v3-type{grid-column:6/13;grid-row:span 2;background:#F1EEE6;color:#23241F}
.v3 .v3-pm.v3-lens{grid-column:6/10;grid-row:span 2;background:#E3E2DD;color:#23241F}
.v3 .v3-pm.v3-kit{grid-column:10/13;grid-row:span 2;background:#D4D5D2;color:#23241F}
.v3 .v3-pm.v3-more{grid-column:1/13;grid-row:span 1;min-height:88px;box-shadow:inset 0 0 0 1px var(--line);display:flex;align-items:center;justify-content:space-between;padding:0 24px}
@media (max-width:860px){.v3 .v3-bento{grid-auto-rows:minmax(120px,auto)}.v3 .v3-pm{grid-column:1/-1!important}.v3 .v3-pm.v3-orb{grid-row:span 3}.v3 .v3-pm.v3-lens,.v3 .v3-pm.v3-kit{grid-column:span 6!important}.v3 .v3-pm.v3-more{padding:20px}}

/* Studio (real engine) \u2014 refinement: grouped tabs, help on demand, a calmer instrument */

/* Lights out */
.v3 .v3-close{position:relative;min-height:92vh;display:grid;place-items:center;text-align:center;padding:96px var(--gut)}
.v3 .v3-close .v3-big{font-size:clamp(64px,12vw,210px);line-height:.9;letter-spacing:-.055em;display:inline-flex;align-items:center;gap:.04em;color:var(--room-ink);font-family:"Helvetica Neue","Inter",sans-serif;font-weight:300}
.v3:not(.v3-is-dark) .v3-close .v3-big{color:var(--ink)}
.v3 .v3-close .v3-big .wm-o{width:.74em;height:.74em;margin:0 .02em 0 .26em;color:var(--warm);filter:drop-shadow(0 0 calc(var(--glow,0) * 30px) rgba(var(--lamp),.9)) drop-shadow(0 0 calc(var(--glow,0) * 90px) rgba(var(--lamp),.55));transform:translate(var(--ox,0),var(--oy,0))}
.v3 .v3-close .v3-cin{display:grid;gap:30px;justify-items:center}.v3 .v3-close .v3-acts{display:flex;gap:10px;flex-wrap:wrap;justify-content:center}

/* \u2500\u2500 Header in V3's dark rooms (the site's own header, recoloured; nothing replaced) \u2500\u2500 */
body.v3-dark .lo-top{--ink:#EDEAE2;--muted:#B9B5AB;color:#EDEAE2}
body.v3-dark .lo-top .hd::before{background:linear-gradient(180deg,rgba(24,23,21,.94),rgba(24,23,21,.72) 62%,rgba(24,23,21,0))}
body.v3-dark .lo-top .wm-o{color:#FFE9C2;filter:drop-shadow(0 0 6px rgba(255,236,200,.85)) drop-shadow(0 0 18px rgba(255,236,200,.45))}

/* \u2500\u2500 Touch and phones: 44px targets, 12px minimum labels \u2500\u2500 */
/* Studio \xB7 Coming soon on the home page (non-interactive) */
.v3 .v3-soon{display:grid;grid-template-columns:5fr 7fr;align-items:center;border-radius:24px;overflow:hidden;background:rgba(10,9,8,.55);box-shadow:inset 0 0 0 1px rgba(255,255,255,.06)}
.v3 .v3-soon-v{aspect-ratio:1;display:grid;place-items:center;background:radial-gradient(60% 55% at 50% 45%,rgba(233,211,166,.10),transparent 70%)}
.v3 .v3-soon-v i{width:46%;aspect-ratio:1;border-radius:50%;background:radial-gradient(circle at 38% 32%,rgba(255,246,226,.55),rgba(233,211,166,.16) 38%,rgba(255,255,255,.03) 64%);box-shadow:inset 0 0 0 1px rgba(255,255,255,.12),0 0 80px rgba(233,211,166,.12)}
.v3 .v3-soon-i{padding:clamp(22px,4vw,48px);display:grid;gap:14px;color:var(--room-ink)}
.v3 .v3-soon-i p{margin:0;max-width:34em;color:#cfcabd;line-height:1.55}
.v3 .v3-soon-i .v3-soon-h{font:300 clamp(24px,2.6vw,34px)/1.15 var(--display);color:var(--room-ink)}
@media (max-width:860px){.v3 .v3-soon{grid-template-columns:1fr}.v3 .v3-soon-v{aspect-ratio:auto;height:180px}.v3 .v3-soon-v i{width:auto;height:70%}}
@media (pointer:coarse),(max-width:860px){.v3 .v3-btn.v3-small{height:44px}}
@media (max-width:700px){.v3 .v3-label,.v3 .v3-honest,.v3 .v3-st,.v3 .v3-facts dt,.v3 .v3-rail a,.v3 .v3-site .v3-bar,.v3 .v3-browser .v3-bar{font-size:12px}}
`;var $r=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches,fi=(e,a=0,r=1)=>Math.min(r,Math.max(a,e)),_s=!1,Ws=!1;function Ys(){if(!_s){let e=document.createElement("style");e.dataset.v3="",e.textContent=Hs,document.head.append(e),_s=!0}if(!Ws){let e=document.createElement("link");e.rel="stylesheet",e.href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,300&family=Inter:wght@400;500&display=swap",document.head.append(e),Ws=!0}}function Us(){let e=[];return{add(a){return e.push(a),a},dispose(){for(;e.length;)try{e.pop()()}catch{}},get size(){return e.length}}}function ar(e,a,r){let t=new IntersectionObserver(a,r);return e.add(()=>t.disconnect()),t}function Er(e,a,r,t,l){a.addEventListener(r,t,l),e.add(()=>a.removeEventListener(r,t,l))}function Vs(e,a){let r=a.querySelectorAll(".v3-rv");if($r){r.forEach(l=>l.classList.add("v3-in"));return}let t=ar(e,l=>l.forEach(p=>{p.isIntersecting&&(p.target.classList.add("v3-in"),t.unobserve(p.target))}),{rootMargin:"0px 0px -8% 0px"});r.forEach(l=>t.observe(l))}var Gs=(e,a,r=!0)=>e(a,"clear",{mini:r}).replace("<style>","<style>html,body{background:transparent!important}");function Xs(e,{budget:a,mount:r}){let t=new Map,l=0,p={get size(){return t.size},get spent(){return l},ids:()=>[...t.keys()].map(i=>i.dataset.id??i.dataset.live??i.dataset.kit??"orb"),async activate(i,d=1){if(t.has(i)||l+d>a)return;l+=d,t.set(i,{h:null,cost:d});let c=await r(i),f=t.get(i);if(!f){c?.dispose?.();return}f.h=c,i.classList.add("v3-is-live")},release(i){let d=t.get(i);d&&(d.h?.dispose?.(),t.delete(i),l-=d.cost,i.classList.remove("v3-is-live"))},each(i){t.forEach((d,c)=>i(d.h,c))}};return e.add(()=>{[...t.keys()].forEach(i=>p.release(i))}),p}var Cc={day:"#F4F3EF",gallery:"#E9E8E3",dusk:"#26241F"};function Ks(e,{audio:a,footer:r}){Ys();let t=Us(),l=(k,q)=>{try{a?.sfx?.(k,q)}catch{}},p=to();e.innerHTML=`<div class="v3 v3-is-dark" data-v3-home>
  <div class="v3-tint"></div><div class="v3-room"></div>
  <section class="v3-table" id="v3-table" aria-labelledby="v3-h1">
    <figure class="v3-surf v3-site" style="margin:0" aria-label="Volta, an invented journal designed and built by the studio"><div class="v3-bar"><i></i><i></i><i></i><span>volta \u2014 an invented journal</span></div><img src="./media/work/volta-opening.jpg" alt=""><span class="v3-cap v3-honest">Website</span></figure>
    <div class="v3-surf v3-ui" aria-hidden="true"><span class="v3-cap v3-honest">Interface</span></div>
    <div class="v3-surf v3-hmat" data-live="lens" aria-hidden="true"><span class="v3-cap v3-honest">Material</span></div>
    <div class="v3-shade" aria-hidden="true"></div><div class="v3-warmth" aria-hidden="true"></div>
    <div class="v3-copy">
      <span class="v3-label">Independent digital design studio</span>
      <h1 id="v3-h1" class="v3-h-xl" style="--d:80ms">Digital things,<br>made to feel alive.<span class="v3-h1-glow" aria-hidden="true">Digital things,<br>made to feel alive.</span></h1>
      <p class="v3-lede" style="--d:160ms">Websites, interactive products and the tools between them \u2014 designed and built by one studio, with light as its material.</p>
      <div class="v3-acts" style="--d:240ms"><a class="v3-btn v3-lamp" href="#v3-work" data-jump>See the work</a><a class="v3-btn v3-ghost" href="#/products">Products</a></div>
      <nav class="v3-rail" style="--d:300ms" aria-label="Chapters"><a href="#v3-work" data-jump><b>01</b>Websites</a><a href="#v3-products" data-jump><b>02</b>Products</a><a href="#v3-studio" data-jump><b>03</b>Studio</a></nav>
    </div>
    <span class="v3-hint v3-honest" aria-hidden="true"><i></i>Move the light</span>
  </section>

  <section class="v3-sec v3-chap" id="v3-work" data-light="day" aria-labelledby="v3-w">
    <header class="v3-chap-hd"><span class="v3-num v3-rv">01</span><div class="v3-rv"><span class="v3-label">Chapter one \xB7 in daylight</span><h2 class="v3-h-l" id="v3-w">Websites</h2></div><p class="v3-rv v3-chap-l">Sites designed and built end to end. Each one shown for exactly what it is.</p><i class="v3-beam-line" aria-hidden="true"></i></header>
    <div class="v3-work">
      <div class="v3-browser v3-rv"><div class="v3-bar"><i></i><i></i><i></i><span>volta \u2014 scroll inside, pull a letter, move the lens</span></div><iframe src="./work/volta/example-volta.html" title="Volta, a live demonstration website" loading="lazy"></iframe></div>
      <div class="v3-wcap"><h3 class="v3-h-m">Volta</h3><p>A journal about material things. Editorial typography, a masthead you can stretch and an essay under a lens \u2014 two studio products installed on one site.</p><span class="v3-honest">Studio demonstration \xB7 invented journal \xB7 not a client commission</span></div>
      <article class="v3-case v3-rv" aria-labelledby="v3-b">
        <figure class="v3-still"><img src="./media/templates/brunito.cover.jpg" alt="Brunito ecommerce website: home page with an editorial hero and collection links" loading="lazy"></figure>
        <div class="v3-case-t"><span class="v3-honest">Ecommerce design &amp; development \xB7 independent demo project</span><h3 class="v3-h-m" id="v3-b">Brunito</h3>
          <p>A complete shop, designed and built as a working demonstration of what we make for commerce: an editorial homepage, collections, product pages with real variants and galleries, and a cart.</p>
          <dl class="v3-facts"><dt>Pages</dt><dd>Home, collections, product, cart drawer, cart</dd><dt>Devices</dt><dd>Desktop, tablet and mobile</dd><dt>Checkout</dt><dd>Purchases disabled \u2014 it is a demonstration</dd><dt>Client</dt><dd>None \u2014 an independent project</dd></dl>
          <a class="v3-btn v3-ghost v3-small" href="https://carlatres3.github.io/brunito/" target="_blank" rel="noopener">Open the live demo \u2197</a></div>
      </article>
      <aside class="v3-wip v3-rv" aria-label="Ombra, in progress"><img src="./media/work/ombra-opening.jpg" alt="" loading="lazy"><p><b>Ombra</b> \u2014 an editorial site for an invented furniture studio, <b>in progress</b>. Not shown until it is finished.</p></aside>
      <div class="v3-contact"><h3 class="v3-h-l v3-rv" style="max-width:13ch">Have a site that should feel alive?</h3><a class="v3-btn v3-rv" href="#/design">Start a project \u2192</a></div>
    </div>
  </section>

  <section class="v3-sec v3-creed" data-light="day" aria-labelledby="v3-cr">
    <h2 class="v3-h-l v3-rv" id="v3-cr">We design with light, motion and sound \u2014 and we measure it.</h2>
    <div class="v3-proofs" data-creed>
      <div class="v3-pf v3-rv"><span class="v3-label">Real, not recorded</span><b class="v3-num" data-proof="live">\u2014</b><p><span data-proof="liveword">pieces running live on this page right now.</span> <span data-proof="video">\u2014</span> videos pretending to be interactive.</p></div>
      <div class="v3-pf v3-rv" style="--d:100ms"><span class="v3-label">Measured, not claimed</span><b class="v3-num" data-proof="lcp">\u2014</b><p>seconds until this page's largest element appeared on <em>your</em> device, before you first scrolled \u2014 read from your browser.</p></div>
      <div class="v3-pf v3-rv" style="--d:200ms"><span class="v3-label">Light before layout</span><b class="v3-num" data-proof="kb">\u2014</b><p>kilobytes this page has transferred so far, fonts and the live site included.</p></div>
      <div class="v3-pf v3-rv" style="--d:300ms"><span class="v3-label">Quiet by default</span><b class="v3-num" data-proof="snd">\u2014</b><p>is your interface-sound setting. Sound is part of the work, and it is always yours to switch off.</p></div>
    </div>
  </section>

  <section class="v3-sec v3-chap" id="v3-products" data-light="gallery" aria-labelledby="v3-p">
    <header class="v3-chap-hd"><span class="v3-num v3-rv">02</span><div class="v3-rv"><span class="v3-label">Chapter two \xB7 gallery light</span><h2 class="v3-h-l" id="v3-p">Products</h2></div><p class="v3-rv v3-chap-l">Objects and interface pieces for other people's websites. Every one below is the real piece, running.</p><i class="v3-beam-line" aria-hidden="true"></i></header>
    <div class="v3-bento">
      <a class="v3-pm v3-orb v3-rv" href="#/products/orb" data-orb><div class="v3-live"></div><span class="v3-tag"><b>The Orb</b><span class="v3-honest">Flagship \xB7 conversational \xB7 in development</span></span></a>
      <a class="v3-pm v3-type v3-rv" href="#/products?obj=type" data-live="type"><span class="v3-tag"><b>Elastic Lettering</b><span class="v3-honest">Effect</span></span></a>
      <a class="v3-pm v3-lens v3-rv" href="#/products?obj=lens" data-live="lens"><span class="v3-tag"><b>Interactive Lens</b><span class="v3-honest">Material</span></span></a>
      <a class="v3-pm v3-kit v3-rv" href="#/products/crystal-controls" data-kit="crystal-controls"><div class="v3-live"></div><span class="v3-tag"><b>Crystal Controls</b><span class="v3-honest">Interface kit</span></span></a>
      <a class="v3-pm v3-more v3-rv" href="#/products"><span class="v3-h-m">The whole collection</span><span class="v3-honest">5 published \xB7 free to try \xB7 code on request</span></a>
    </div>
  </section>

  <section class="v3-sec v3-chap" id="v3-studio" data-light="dusk" aria-labelledby="v3-s">
    <header class="v3-chap-hd"><span class="v3-num v3-rv">03</span><div class="v3-rv"><span class="v3-label">Chapter three \xB7 at dusk</span><h2 class="v3-h-l" id="v3-s">Studio</h2></div><p class="v3-rv v3-chap-l">The instrument we design with. It is closed to the public while it takes shape.</p><i class="v3-beam-line" aria-hidden="true"></i></header>
    <div class="v3-soon v3-rv">
      <div class="v3-soon-v" aria-hidden="true"><i></i></div>
      <div class="v3-soon-i">
        <span class="v3-label">Coming soon</span>
        <p class="v3-soon-h">Studio is not open yet.</p>
        <p>A creative space to explore, experiment and bring digital ideas to life. Until it opens, the products are here to use.</p>
        <div class="v3-acts"><a class="v3-btn v3-ghost v3-small" href="#/studio">Get notified</a><a class="v3-btn v3-ghost v3-small" href="#/products">Browse the products</a></div>
      </div>
    </div>
  </section>

  <section class="v3-close" data-close aria-labelledby="v3-c">
    <div class="v3-cin"><span class="v3-label">The Light Orb</span><h2 class="v3-vh" id="v3-c">The Light Orb</h2>
      <div class="v3-big" aria-hidden="true" data-bigwm></div>
      <p class="v3-lede" style="margin:auto;color:inherit;opacity:.75">When the page goes dark, one light is left. Bring us the rest.</p>
      <div class="v3-acts"><a class="v3-btn v3-lamp" href="#/design">Start a project</a><a class="v3-btn v3-ghost" href="#/products">Explore products</a></div></div>
  </section>
  ${r()}
</div>`;let i=e.querySelector("[data-v3-home]"),d=i.querySelector("#v3-table"),c=i.querySelector("[data-close]");i.querySelector("[data-bigwm]").innerHTML=Ur.replaceAll("wm-counter","wm-counter-v3big"),Vs(t,i),t.add(()=>document.body.classList.remove("v3-dark")),Er(t,i,"click",k=>{let q=k.target.closest("[data-jump]");q&&(k.preventDefault(),i.querySelector(q.getAttribute("href"))?.scrollIntoView({behavior:$r?"auto":"smooth"}))});let f=1,g=0,b=!1,E=!1,Y=()=>{let k=Math.max(f,g);i.style.setProperty("--dark",k.toFixed(3)),i.style.setProperty("--open",f.toFixed(3)),i.classList.toggle("v3-is-dark",k>.5),document.body.classList.toggle("v3-dark",k>.5||b),i.querySelector("[data-bigwm]").style.setProperty("--glow",g.toFixed(2));let q=g>.9;q&&!E&&l("close",.25),E=q},s=()=>{let k=d.getBoundingClientRect();f=1-fi((-k.top/k.height-.08)/.5);let q=c.getBoundingClientRect();g=fi(1.15-q.top/(innerHeight*.75)),Y()};Er(t,e,"scroll",s,{passive:!0}),s();let $=ar(t,k=>k.forEach(q=>{if(!q.isIntersecting)return;let U=q.target.dataset.light;i.style.setProperty("--tint",Cc[U]),b=U==="dusk",i.classList.toggle("v3-is-dusk",b),Y()}),{rootMargin:"-50% 0px -50% 0px"});i.querySelectorAll("[data-light]").forEach(k=>$.observe(k)),i.querySelectorAll(".v3-chap-hd").forEach(k=>{let q=ar(t,([U])=>{U.isIntersecting&&(k.classList.add("v3-in"),q.disconnect())},{threshold:.6});q.observe(k)}),i.querySelectorAll(".v3-still").forEach(k=>{let q=ar(t,([U])=>{U.isIntersecting&&(k.classList.add("v3-in"),q.disconnect())},{threshold:.4});q.observe(k)});let v={x:innerWidth*.62,y:innerHeight*.38,tx:innerWidth*.62,ty:innerHeight*.38},z=0,N=0;Er(t,window,"pointermove",k=>{k.pointerType!=="touch"&&(v.tx=k.clientX,v.ty=k.clientY,z=performance.now())},{passive:!0}),Er(t,d,"pointerdown",k=>{v.tx=k.clientX,v.ty=k.clientY,z=performance.now(),l("select",.2)});let j=i.querySelector("#v3-h1"),F=[...d.querySelectorAll(".v3-surf")],_=k=>{if(N=requestAnimationFrame(_),f<.02)return;if(performance.now()-z>2600&&!$r){let ee=F.map(u=>{let C=u.getBoundingClientRect();return[C.left+C.width*.5,C.top+C.height*.45]}),oe=k/4200%ee.length,J=Math.floor(oe),se=oe-J,ve=ee[J],be=ee[(J+1)%ee.length],H=se*se*(3-2*se);v.tx=ve[0]+(be[0]-ve[0])*H+Math.sin(k/1300)*30,v.ty=ve[1]+(be[1]-ve[1])*H+Math.cos(k/1700)*24}let q=$r?1:.085;v.x+=(v.tx-v.x)*q,v.y+=(v.ty-v.y)*q,i.style.setProperty("--bx",`${v.x}px`),i.style.setProperty("--by",`${v.y}px`);let U=j.getBoundingClientRect();j.style.setProperty("--tx",`${v.x-U.left}px`),j.style.setProperty("--ty",`${v.y-U.top}px`)};N=requestAnimationFrame(_),t.add(()=>cancelAnimationFrame(N)),Er(t,window,"pointermove",k=>{if(g<.3||$r)return;let q=i.querySelector("[data-bigwm]");q.style.setProperty("--ox",`${(k.clientX/innerWidth-.5)*10}px`),q.style.setProperty("--oy",`${(k.clientY/innerHeight-.5)*10}px`)},{passive:!0});let X=Xs(t,{budget:matchMedia("(pointer: coarse)").matches?4:8,mount:async k=>{if(k.dataset.live)return Xr(k,k.dataset.live);if(k.dataset.kit!==void 0||k.classList.contains("v3-ui")){let q=document.createElement("iframe");return q.title="Crystal Controls, live",q.srcdoc=Gs(tr,"crystal-controls"),(k.querySelector(".v3-live")??k).prepend(q),{dispose:()=>q.remove()}}if(k.dataset.orb!==void 0){let{mountSphere:q}=await import("./chunk-VQGIH6RC.js"),U=q(k.querySelector(".v3-live"),"dawn");return{dispose:()=>U.dispose()}}}}),M=ar(t,k=>k.forEach(q=>q.isIntersecting?X.activate(q.target,q.target.dataset.orb!==void 0?2:1):X.release(q.target)),{rootMargin:"150px"});i.querySelectorAll("[data-live],[data-kit],[data-orb],.v3-surf.v3-ui").forEach(k=>M.observe(k));let L=null;try{let k=new PerformanceObserver(q=>{let U=q.getEntries().at(-1);U&&(L=U.startTime)});k.observe({type:"largest-contentful-paint",buffered:!0}),t.add(()=>k.disconnect())}catch{}let A=k=>i.querySelector(`[data-proof="${k}"]`),W=()=>{let k=X.size+i.querySelectorAll(".v3-browser iframe").length;A("live").textContent=k,A("liveword").textContent=k===1?"piece running live on this page right now.":"pieces running live on this page right now.",A("video").textContent=i.querySelectorAll("video").length,A("lcp").textContent=L==null?"n/a":(L/1e3).toFixed(2);let q=performance.getEntriesByType("resource").reduce((U,ee)=>U+(ee.transferSize||0),0)+(performance.getEntriesByType("navigation")[0]?.transferSize||0);A("kb").textContent=q?Math.round(q/1024).toLocaleString("en"):"n/a",A("snd").textContent=p.sounds?"On":"Off"};ar(t,([q])=>{q.isIntersecting&&W()}).observe(i.querySelector("[data-creed]"));{let k=p.on?.(W);k&&t.add(k)}return window.__v3home={pool:X},t.add(()=>{window.__v3home?.pool===X&&delete window.__v3home}),()=>t.dispose()}var Qs="lightorb:cart",So=()=>{try{return JSON.parse(localStorage.getItem(Qs))??[]}catch{return[]}},Js=e=>{try{localStorage.setItem(Qs,JSON.stringify(e))}catch{}bi.forEach(a=>a(e))},bi=new Set,oa={items:So,has:e=>So().some(a=>a.id===e),add(e){let a=So();a.some(r=>r.id===e.id)||(a.push({...e,at:new Date().toISOString()}),Js(a))},remove(e){Js(So().filter(a=>a.id!==e))},toggle(e){return oa.has(e.id)?(oa.remove(e.id),!1):(oa.add(e),!0)},on(e){return bi.add(e),()=>bi.delete(e)}};var Jr="Carla Tres Garc\xEDa",Zs="39934017Z",el="hello@thelightorb.com",zc="11 November 2026",tl="Avenida Duque de Loul\xE9 91, Lisboa, Portugal",ka=`<a href="mailto:${el}">${el}</a>`,jc={privacy:{kicker:"Privacy",title:"Privacy",lede:"What this site collects, why, and what you can ask for. Short version: very little, and nothing is sold.",body:`
    <h2>Who is responsible</h2>
    <p>The Light Orb is run by ${Jr} (NIF ${Zs}), a sole trader (the data controller). Address: ${tl}. Contact: ${ka}.</p>
    <h2>Visiting the site</h2>
    <p>We count visits with GoatCounter, a privacy-friendly analytics service that sets no cookies and does not track you across sites. It records the page address, referrer, browser type, screen size and an approximate country, without storing your IP address. If your browser sends Do Not Track or Global Privacy Control, nothing is counted at all. Legal basis: our legitimate interest in knowing which pages are used.</p>
    <h2>Early access and the waitlist</h2>
    <p>If you join early access (or the waitlist) we keep your email address, the name you give if any, the date, where you signed up (for example "footer") and your browser language \u2014 nothing else. It is stored in Cloudflare Workers KV, the owner receives one notification email about each new sign-up (sent through Resend), and it is used only to tell you when pieces and Studio updates open. Your display name, designs and saved items stay in your browser. Legal basis: your consent, which you can withdraw at any time by writing to ${ka}; we then delete your address.</p>
    <h2>Your account</h2>
    <p>If you create an account we keep your email address, the display name you choose (if any), the date you confirmed your email, your plan (which plan, how you got it, when it started and ends, and whether it was refunded) and, if you joined the Studio list, the fact that you did so, so the site does not ask you again. Your password is never seen or stored by us: sign-in is run by Supabase, which keeps it only as a secure one-way hash. Accounts are stored by Supabase in the European Union (Paris). The email that confirms your address and any password-reset email are sent through Resend from hello@thelightorb.com. To keep you signed in, a sign-in token is stored in your browser; signing out removes it. Legal basis: providing the account you asked for (a contract). We keep your account while it exists. You can delete it at any time from Account \u2192 Sign-in &amp; security, or by writing to ${ka}: your account, profile and plan records are removed straight away; payment records that the law requires us to keep (see Payments) stay with Stripe and in our accounts.</p>
    <h2>Payments</h2>
    <p>Payments are processed by Stripe. We never see or store your card details. When you pay we receive from Stripe that the payment was made, the plan, the amount, a Stripe reference and the account it belongs to (we pass your account's internal id to Stripe so the plan reaches the right account). Stripe also processes your payment data as an independent controller under its own privacy policy. Legal basis: the contract, and our legal obligation to keep invoices and tax records, which are kept for as long as tax law requires (in general several years).</p>
    <h2>Web design inquiries</h2>
    <p>If you send a project through the Web Design form, what you write (your name, email, project details and any optional answers) and the time of sending are delivered as one email to ${Jr}, sent through Resend from our Cloudflare Worker. It is used only to reply to you and discuss your project; it is not added to any mailing list. The Worker does not store the message itself, only a random submission code for one day so the same message is not sent twice. Legal basis: steps you ask us to take before a possible contract. You can ask for the email to be deleted at any time by writing to ${ka}.</p>
    <h2>Requesting code</h2>
    <p>If you use Request Code on a product we keep your name, email, the product and version you asked about, what you wrote about its use (if anything), your browser language and the time. It is stored in Cloudflare Workers KV before anything else happens, so the request is not lost if an email fails, and it is sent as one email to ${Jr} through Resend. It is used only to answer that request; it is not added to any mailing list. Legal basis: steps you ask us to take before a possible agreement. It is kept no longer than two years, or less if you ask us to delete it by writing to ${ka}.</p>
    <h2>Studio Membership list</h2>
    <p>If you join the Studio Membership list we keep your email address, the date, your browser language, the version of the consent you ticked and a random code that lets you leave. It is kept apart from every other list and used only to email you when Studio Membership opens. You receive a confirmation email (sent through Resend) with a link to leave; leaving removes your address from this list only. Legal basis: your consent, which you can withdraw at any time through that link or by writing to ${ka}. It is kept until Studio Membership opens and the announcement is sent, and no longer than two years.</p>
    <h2>Talking with the Orb</h2>
    <p>When you ask the guide Orb a question, the text of the conversation and the page you are on are sent through our Cloudflare Worker to Anthropic, which generates the reply. We do not store or log these conversations. Anthropic processes them as our service provider under its own commercial terms. Please do not share personal information in the conversation.</p>
    <h2>Voice</h2>
    <p>Speech recognition is done by your browser. Depending on your browser, the recognised audio may be processed by its maker (for example Google or Apple). We never receive or keep your voice.</p>
    <p>The guide always speaks with one voice. Lines without a recording are spoken on your device: the first time, your browser downloads the open voice model (about 90 MB) from Hugging Face, which sees an ordinary download request. The text being spoken is never sent anywhere.</p>
    <h2>Orb microphone</h2>
    <p>Every version of The Orb can react to sound from your microphone after you turn it on and allow browser access. The sound is analysed locally in your browser, without recording, storage or upload. Input stops when you turn it off, leave the product or hide the page.</p>
    <h2>Stored on your device</h2>
    <p>The site uses your browser's local storage to remember your preferences (sound, voice, light or dark), saved items, your display name and your designs, plus short-lived session storage for scroll position. If you have an account, it also keeps your sign-in token and a copy of your name, email and plan so your account opens instantly; signing out stops them being used. This stays on your device; we cannot see it. You can clear it from your browser settings.</p>
    <h2>Providers and transfers</h2>
    <p>Vercel and GitHub (site hosting), Supabase (accounts, stored in the EU), Stripe (payments), Cloudflare (Worker and waitlist storage), Resend (account emails sent to you, sign-up notifications, code requests and web design inquiries emailed to the owner, and the Studio Membership confirmation emailed to you), GoatCounter (visit counts) and Anthropic (Orb replies). Some of them are based in the United States; transfers rely on the EU\u2013US Data Privacy Framework or standard contractual clauses.</p>
    <h2>How long</h2>
    <p>Waitlist emails are kept until the pieces open and the announcement is sent, or until you ask us to delete them, and in any case no longer than two years. Visit counts are aggregated.</p>
    <h2>Your rights</h2>
    <p>Under the GDPR you can ask for access, correction, deletion, restriction, portability, or object to processing, and withdraw consent, by writing to ${ka}. You can also complain to the Spanish Data Protection Agency (AEPD, aepd.es).</p>`},terms:{kicker:"Terms",title:"Terms of use",lede:"The rules for using this website.",body:`
    <h2>Who we are</h2>
    <p>This website is run by ${Jr} (NIF ${Zs}), a sole trader. Address: ${tl}. Contact: ${ka}.</p>
    <h2>Using the site</h2>
    <p>You may browse the site, try the previews, and use Studio and the guide Orb for your own personal or professional exploration. Please do not misuse it: no attempts to break, overload or scrape it, and no unlawful or abusive use of the guide Orb.</p>
    <h2>The guide Orb</h2>
    <p>The Orb's replies are generated automatically and may be incomplete or wrong. They are not professional advice and do not bind us; prices and terms are only those shown on the site.</p>
    <h2>Content and pieces</h2>
    <p>The design, text, images, sounds and code of this site belong to ${Jr} unless stated otherwise. Using any piece or template you obtain, free or paid, is governed by the <a href="#/licence">licence</a>.</p>
    <h2>Your account</h2>
    <p>An account is for one person. Use a real email address you can read, keep your password to yourself and sign out on shared computers. You are responsible for what is done with your account. We may suspend an account that is used to break these terms or the law, and we will tell you why. You can delete your account at any time from Account \u2192 Sign-in &amp; security.</p>
    <h2>Plans</h2>
    <p><b>Free account</b> \u2014 free. You can try every piece and take the free pieces with their code. Paid pieces and templates are not included.</p>
    <p><b>Lifetime Pass</b> \u2014 one payment, no subscription. It gives your account every piece on the site, free and paid, with its code, and the complete The Light Orb template, for as long as The Light Orb offers them. Sector and ecommerce websites (for example Berries and Brunito) are sold separately and are not part of the Pass. "Lifetime" means the life of the service, not a promise that it will run forever; if it ever closes, we will tell you in advance so you can download what is yours. Use of each piece follows the <a href="#/licence">licence</a>.</p>
    <p><b>Studio</b> \u2014 a subscription, monthly or yearly. It can only be bought once Studio opens. It renews automatically at the end of each period until you cancel; you can cancel at any time and keep access until the end of the period you have paid.</p>
    <h2>Purchases</h2>
    <p>Prices are shown in euros on the Membership page. Any taxes are shown at checkout, before you pay. Payment is handled by Stripe; your plan is added to the account you were signed in with, normally within a minute. If you bought while signed out, or the plan does not appear, write to ${ka} with your Stripe receipt and we will add it.</p>
    <h2>Right of withdrawal and refunds</h2>
    <p>If you are a consumer in the EU you normally have 14 days to withdraw from an online purchase. The Lifetime Pass gives you digital content straight away: at checkout you ask for immediate access and acknowledge that, once access has started, you lose the right of withdrawal. For a Studio subscription you can withdraw within 14 days; if you asked for it to start straight away, we refund the unused part. Beyond this, write to ${ka} and we will look at every request fairly. A refunded plan ends when the refund is made.</p>
    <h2>Availability and liability</h2>
    <p>The site is offered as it is and may change or be unavailable at times. We are not liable for indirect losses arising from its use, except where the law does not allow this to be limited. Nothing here limits your rights as a consumer.</p>
    <h2>Law</h2>
    <p>These terms are governed by Spanish law. If you are a consumer, you keep the protection of the law and the courts of your place of residence.</p>`},licence:{kicker:"Licence",title:"Licence",lede:"What you can do with the free pieces, and with the paid pieces and templates.",body:`
    <h2>The free Orb (Original version)</h2>
    <p>Free for personal and commercial use: websites, apps, client work, products. Attribution ("Orb by The Light Orb") is appreciated, not required. You may not resell or redistribute the code itself as a product, template or asset pack, or present it as your own. It includes Three.js (MIT licence).</p>
    <h2>Early access</h2>
    <p>While The Light Orb is being built, every piece can be tried on the site, and the free pieces come with their code. Anything you obtain for free stays free to use under the licence that applies to it, also after paid plans open. Paid pieces and The Light Orb template come with the Lifetime Pass; sector and ecommerce websites are sold separately; Studio opens later.</p>
    <h2>Paid pieces \u2014 personal</h2>
    <p>For your own projects, personal or commercial, by one person. Use the piece in as many of your own projects as you like.</p>
    <h2>Paid pieces \u2014 commercial</h2>
    <p>For one person's client and commercial work: you may build the piece into work you deliver to clients or sell, as long as it is part of a larger work and not offered on its own.</p>
    <h2>Team licence</h2>
    <p>Everyone in one team or company may use the pieces under the commercial terms above.</p>
    <h2>Never allowed</h2>
    <p>Reselling, sharing or redistributing the source files, alone or in a pack, template, library or marketplace, even modified or for free; or using them to build a product that competes with The Light Orb.</p>
    <h2>No warranty</h2>
    <p>Code is provided as it is. Questions about a use not covered here: ${ka}.</p>`}},al={privacy:"Privacy",terms:"Terms of use",licence:"Licence"};function $o(e,a,r){let t=jc[r];e.innerHTML=`
    <section class="dest legal">
      <header class="dh"><p class="kicker">${t.kicker}</p><h1>${t.title}</h1><p class="dh-l">${t.lede}</p></header>
      <div class="legal-b">${t.body}
        <p class="note">Last updated ${zc}. <a href="#/privacy">Privacy</a> \xB7 <a href="#/terms">Terms</a> \xB7 <a href="#/licence">Licence</a></p></div>
    </section>${a.footer()}`}var rl={now:"Available now",site:"On this website",dev:"In development",future:"Future capability",note:"Good to know"},Oc={clear:"Clear glass",chrome:"Liquid metal",porcelain:"Porcelain",bloom:"Bloom",core:"Core",points:"Points of light",glitter:"Glitter",beads:"Beads"},Ic=()=>Object.entries(Oc).map(([e,a])=>{let r=Wt.filter(t=>t.base===e);return{id:r[0].id,name:a,line:r[0].line,also:r.slice(1).map(t=>t.name)}}),Pc={orb:{capabilities:[{status:"now",ask:"Can I move it?",title:"Turns under your hand",line:"Yes. Drag it and it turns with weight and inertia; let go and it settles back into a slow turn of its own."},{status:"now",ask:"What happens if I tap it?",title:"Stirs when tapped",line:"Whatever is inside \u2014 light, cloud, flakes or beads \u2014 moves faster for a moment, then calms down again."},{status:"now",ask:"What if I prefer less motion?",title:"Calm when asked",line:"It follows the reduced-motion setting of your device and stays still and quiet."},{status:"site",ask:"Can it talk with me?",title:"A guide you can talk to",line:"The guide Orb on this website answers typed or spoken questions. That guide belongs to this site; it is not part of The Orb you receive."},{status:"dev",ask:"Could it talk with my own visitors?",title:"Conversational",line:"That is the next step: an Orb that holds a conversation on your website. It is being designed and cannot be taken yet."},{status:"future",ask:"Could it do things for them?",title:"Agent",line:"Planned: carrying out simple tasks for a visitor, always with their permission. Not built yet."},{status:"future",ask:"And work with my business information?",title:"Connected",line:"Planned: linking the Orb to your own content and tools. Not built yet."}],delivery:()=>[["Access","Try every version free on the product page \u2014 no sign-up."],["Code",ra?"Source code on request, from the product page. The demo never needs it.":"The embed code is on the product page."],["You receive",na("orb").receives.join(" \xB7 ")],["Technology","Three.js r186 \xB7 WebGL 2."],["Compatibility","Current Chrome, Safari, Edge and Firefox."],["Requirements","WebGL 2. Without it, show a still image instead."],["Limitations","One per page is the intended use: a live 3D object costs more battery than an image on phones."],["Licence",'Personal and commercial use; no resale of the source. <a href="#/licence">Read the licence</a>']],unverified:["Web component / React / Next.js packages","Conversational, Agent and Connected levels","Studio customisation (Studio is closed)"],families:Ic,versions:()=>Wt.length}},ol=e=>Pc[e]??null;var _e=e=>String(e).replace(/[&<>"]/g,a=>`&#${a.charCodeAt(0)};`),Na=(e,a)=>`<h3 class="dk-k dk-r" id="dk-${e.id}"><span>${a}</span>${_e(e.kicker)}</h3>${e.statement?`<p class="dk-big dk-r">${_e(e.statement)}</p>`:""}`,il=e=>`<span class="dk-chip dk-chip-${e}">${rl[e]}</span>`,nl={hero:(e,a)=>`<div class="dk-hero"><div class="dk-hero-t">${Na(e,a)}${e.body.map((r,t)=>`<p class="dk-p dk-r${t===e.body.length-1&&e.emphasis?" dk-em":""}">${_e(r)}</p>`).join("")}</div>
    ${e.media?`<figure class="dk-hero-v dk-r"><img src="${e.media.src}" alt="${_e(e.media.alt)}" loading="lazy" decoding="async"><figcaption>${_e(e.media.caption)}</figcaption></figure>`:""}</div>`,capabilities:(e,a)=>{let r=["now","site","dev","future","note"],t=r.flatMap(p=>e.items.filter(i=>i.status===p)),l=r.map(p=>[p,t.filter(i=>i.status===p)]).filter(p=>p[1].length);return`<div class="dk-cx"><div class="dk-cx-l">${Na(e,a)}<p class="dk-p dk-r">${_e(e.lead)}</p>
      <ul class="dk-legend dk-legend-row dk-r">${l.map(([p,i])=>`<li>${il(p)}<span>${i.length}</span></li>`).join("")}</ul></div>
      <div class="dk-chatbox dk-r" data-dk-chat>
        <div class="dk-chat-top"><i class="dk-av" aria-hidden="true">${yo}</i><div><b>${_e(e.who||"The Orb")}</b><span>Illustrated answers \xB7 written in advance</span></div></div>
        <ol class="dk-chat" data-dk-log aria-live="polite" aria-label="Questions and answers about ${_e(e.who||"The Orb")}"></ol>
        <div class="dk-chat-ask"><p>Ask about</p><div class="dk-chat-qs">${t.map((p,i)=>`<button type="button" class="dk-qbtn" data-dk-q="${i}">${_e(p.ask)}</button>`).join("")}</div></div>
      </div></div>
      <p class="dk-note dk-r">${_e(e.note)}</p>`},demo:(e,a)=>`<div class="dk-demo"><div class="dk-demo-v" data-dk-demo-view><div class="dk-demo-host" data-dk-demo aria-hidden="true"></div><p class="dk-demo-cur" aria-live="polite"><b data-dk-state-name></b><span class="dk-demo-tip"> \xB7 ${e.tip?_e(e.tip):""}</span></p></div>
    <div class="dk-demo-l">${Na(e,a)}<p class="dk-p dk-r">${_e(e.lead)}</p>${e.states.map(r=>`<button type="button" class="dk-state dk-r" data-dk-state="${r.id}" aria-pressed="false"><b>${_e(r.name)}</b><span>${_e(r.line)}${r.also?.length?` Also ${_e(r.also.join(", "))}.`:""}</span></button>`).join("")}
    ${e.unavailable?`<p class="dk-unavail dk-r">${_e(e.unavailable)}</p>`:""}</div></div>`,uses:(e,a)=>`<div class="dk-uses-h">${Na(e,a)}<p class="dk-p dk-r">${_e(e.lead)}</p></div>
    <div class="dk-uses">${e.items.map((r,t)=>`<figure class="dk-use dk-r${t===0||r.real?" dk-use-wide":""}${r.real?" dk-use-real":""}">${r.real?`<div class="dk-ex dk-ex-real"><img src="${r.real.img}" alt="${_e(r.real.alt)}" loading="lazy" decoding="async"></div>`:Rc(r.example)}
      <figcaption><b>${_e(r.title)}</b><span>${_e(r.line)}</span><em>${r.real?`<a href="${r.real.href}">${_e(r.real.label)}</a>`:"Design example \xB7 not an available template"}</em></figcaption></figure>`).join("")}</div>`,facts:(e,a)=>`${Na(e,a)}<dl class="dk-facts">${e.rows.map(([r,t])=>`<div class="dk-f dk-r"><dt>${_e(r)}</dt><dd>${t}</dd></div>`).join("")}</dl>`,actions:(e,a)=>`${Na(e,a)}<div class="dk-acts dk-r">${e.actions.map(r=>r.href?`<a class="gb small${r.primary?" primary":""}" href="${r.href}">${_e(r.label)}</a>`:`<button class="gb small${r.primary?" primary":""}" type="button" data-dk-act="${r.act}">${_e(r.label)}</button>`).join("")}</div>`,custom:(e,a)=>`${Na(e,a)}${e.html}`,list:(e,a)=>`${Na(e,a)}<ul class="dk-list">${e.items.map(r=>`<li class="dk-r">${_e(r)}</li>`).join("")}</ul>`};function Rc(e){return`<div class="dk-ex dk-ex-${e.tone} dk-ex-${e.align||"split"}" aria-hidden="true">
    <div class="dk-ex-nav"><b>${_e(e.brand)}</b><span class="dk-ex-links"><span>${e.nav.map(_e).join("</span><span>")}</span></span></div>
    <div class="dk-ex-body"><div class="dk-ex-t"><small>${_e(e.eyebrow)}</small><strong>${_e(e.headline)}</strong><p>${_e(e.sub)}</p><i>${_e(e.cta)}</i></div>
      <div class="dk-ex-img"><img src="${e.img}" alt="" loading="lazy" decoding="async"></div></div></div>`}var sl={capabilities(e,a,r){let t=["now","site","dev","future","note"],l=t.flatMap(b=>a.items.filter(E=>E.status===b)),p=e.querySelector("[data-dk-log]"),i=[...e.querySelectorAll("[data-dk-q]")],d=[],c=()=>{p.scrollTop=p.scrollHeight},f=b=>`<li class="dk-a dk-a-${b.status}"><i class="dk-av" aria-hidden="true">${yo}</i><div><p class="dk-a-h"><b>${_e(b.title)}</b>${il(b.status)}</p><p class="dk-a-l">${_e(b.line)}</p></div></li>`,g=(b,E)=>{let Y=l[b];if(i[b].setAttribute("aria-pressed","true"),i[b].classList.add("is-asked"),p.insertAdjacentHTML("beforeend",`<li class="dk-q"><span>${_e(Y.ask)}</span></li>`),E||r.reduced){p.insertAdjacentHTML("beforeend",f(Y)),c();return}p.insertAdjacentHTML("beforeend",`<li class="dk-a dk-typing" aria-hidden="true"><i class="dk-av">${yo}</i><div><span></span><span></span><span></span></div></li>`),c(),d.push(setTimeout(()=>{p.querySelector(".dk-typing")?.remove(),p.insertAdjacentHTML("beforeend",f(Y)),c()},650))};return i.forEach((b,E)=>{b.setAttribute("aria-pressed","false"),b.addEventListener("click",()=>{p.querySelector(".dk-typing")||g(E)})}),g(0,!0),()=>d.forEach(clearTimeout)},demo(e,a,r){let t=e.querySelector("[data-dk-demo]"),l=e.querySelector("[data-dk-demo-view]"),p=e.querySelector("[data-dk-state-name]"),i=[...e.querySelectorAll("[data-dk-state]")],d=r.demos[a.demo],c=null,f="",g=!1,b=($,{force:v=!1}={})=>{$!==f&&(!v&&!g||(f=$,c?.show($),p.textContent=a.states.find(z=>z.id===$)?.name??"",i.forEach(z=>z.setAttribute("aria-pressed",String(z.dataset.dkState===$)))))},E=new IntersectionObserver(([$])=>{g=$.intersectionRatio>.6,g&&s()},{threshold:[0,.6,1]});E.observe(l);let Y=new IntersectionObserver($=>{$.some(v=>v.isIntersecting)&&!c&&(c=d.mount(t,{reduced:r.reduced,initial:f||a.states[0].id}),Y.disconnect())},{rootMargin:"400px"});Y.observe(t),b(a.states[0].id,{force:!0}),i.forEach($=>{$.addEventListener("click",()=>b($.dataset.dkState,{force:!0})),$.addEventListener("pointerenter",v=>{v.pointerType==="mouse"&&b($.dataset.dkState,{force:!0})})});function s(){if(r.reduced)return;let $=r.viewport(),v=$.top+$.height*.55,z=null,N=1e9;for(let j of i){let F=j.getBoundingClientRect();if(F.bottom<$.top||F.top>$.top+$.height)continue;let _=Math.abs(F.top+F.height/2-v);_<N&&(N=_,z=j)}z&&b(z.dataset.dkState)}return r.onScroll(s),()=>{E.disconnect(),Y.disconnect(),c?.dispose()}}};function Eo(e){let a=String(e.blocks.length).padStart(2,"0");return`<section class="dk dk-surf-${e.surface||"stone"}" id="pd-more" aria-label="${_e(e.name)} \u2014 the full story">
  <div class="dk-intro"><h2 class="dk-title">${_e(e.name)}, in detail.</h2></div>
  <div class="dk-ws">
    <div class="dk-mon">
      <div class="dk-chrome" aria-hidden="true"><span class="dk-dots"><i></i><i></i><i></i></span><span class="dk-navi"><svg viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6"/></svg><svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg></span><span class="dk-url"><svg viewBox="0 0 24 24"><rect x="6" y="11" width="12" height="9" rx="2"/><path d="M9 11V8a3 3 0 0 1 6 0v3"/></svg><span>thelightorb.com/products/${_e(e.id)}</span></span><svg class="dk-rel" viewBox="0 0 24 24"><path d="M19 12a7 7 0 1 1-2.05-4.95M19 5v4h-4"/></svg></div>
      <div class="dk-screen" data-dk-screen tabindex="0" role="region" aria-label="${_e(e.name)} story. Scrolls on its own; at the end, scrolling continues down the page.">
        <header class="dk-bar"><span class="dk-bar-n">${_e(e.name)}</span><span class="dk-bar-cur" data-dk-cur></span><span class="dk-bar-s" aria-hidden="true"><i data-dk-progress></i></span><span class="dk-bar-c"><b data-dk-num>01</b> / ${a}</span></header>
        ${e.blocks.map((r,t)=>`<section class="dk-sec dk-t-${r.type}" data-dk-block="${t}" aria-labelledby="dk-${r.id}">${nl[r.type](r,String(t+1).padStart(2,"0"))}</section>`).join("")}
        <p class="dk-end">End of the story \u2014 keep scrolling to continue.</p>
      </div>
      <p class="dk-hint" data-dk-hint aria-hidden="true">Scroll inside <svg viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></svg></p>
    </div>
  </div>
</section>`}function Lo(e,{story:a,reduced:r,demos:t,act:l={}}){let p=e.querySelector(".dk");if(!p)return{dispose(){}};let i=p.querySelector("[data-dk-screen]"),d=p.querySelector("[data-dk-progress]"),c=p.querySelector("[data-dk-num]"),f=p.querySelector("[data-dk-cur]"),g=()=>getComputedStyle(i).overflowY==="auto",b=e.closest("main")??e,E=[],Y=[],s=()=>Math.max(0,document.querySelector(".hd")?.getBoundingClientRect().bottom??0),$=()=>p.style.setProperty("--dk-top",g()?`${Math.round(p.querySelector(".dk-bar")?.getBoundingClientRect().height??40)}px`:`${Math.round(s())+8}px`);$();let v=()=>{if(g()){let q=i.getBoundingClientRect();return{top:q.top+48,height:q.height-48}}let W=p.querySelector("[data-dk-demo-view]"),k=s()+(W?W.getBoundingClientRect().height:0);return{top:k,height:innerHeight-k}},z={reduced:r,demos:t,viewport:v,onScroll:W=>Y.push(W)};p.querySelectorAll("[data-dk-block]").forEach(W=>{let k=a.blocks[+W.dataset.dkBlock],q=sl[k.type]?.(W,k,z);q&&E.push(q)});let N,j=()=>{if(N?.disconnect(),r){p.classList.add("dk-still");return}N=new IntersectionObserver(W=>W.forEach(k=>{k.isIntersecting&&(k.target.classList.add("in"),N.unobserve(k.target))}),{root:g()?i:null,rootMargin:"0px 0px -6% 0px",threshold:.05}),p.querySelectorAll(".dk-r:not(.in)").forEach(W=>N.observe(W))};j();let F=[...p.querySelectorAll("[data-dk-block]")],_=0,X=()=>{_||(_=requestAnimationFrame(()=>{if(_=0,g()){let U=i.scrollTop/Math.max(1,i.scrollHeight-i.clientHeight);d.style.transform=`scaleX(${U.toFixed(3)})`,p.classList.toggle("dk-moved",i.scrollTop>24)}let W=v(),k=W.top+W.height*.3,q=0;F.forEach((U,ee)=>{U.getBoundingClientRect().top<=k&&(q=ee)}),c.textContent=String(q+1).padStart(2,"0"),f.textContent=a.blocks[q].kicker,Y.forEach(U=>U())}))};i.addEventListener("scroll",X,{passive:!0}),b.addEventListener("scroll",X,{passive:!0}),addEventListener("scroll",X,{passive:!0});let M=()=>{$(),X()};addEventListener("resize",M);let L=matchMedia("(min-width: 761px) and (pointer: fine)"),A=()=>{j(),M()};return L.addEventListener("change",A),p.querySelectorAll("[data-dk-act]").forEach(W=>W.addEventListener("click",()=>l[W.dataset.dkAct]?.())),X(),E.push(()=>{N?.disconnect(),cancelAnimationFrame(_),i.removeEventListener("scroll",X),b.removeEventListener("scroll",X),removeEventListener("scroll",X),removeEventListener("resize",M),L.removeEventListener("change",A)}),{dispose:()=>E.forEach(W=>W())}}var ll=`url("data:image/svg+xml,${encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg' width='520' height='520'><filter id='a'><feTurbulence type='fractalNoise' baseFrequency='.006' numOctaves='4' seed='7'/><feColorMatrix values='0 0 0 0 .55  0 0 0 0 .53  0 0 0 0 .5  0 0 0 .55 0'/></filter><filter id='b'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' seed='3'/><feColorMatrix values='0 0 0 0 .4  0 0 0 0 .38  0 0 0 0 .36  0 0 0 .16 0'/></filter><rect width='100%' height='100%' filter='url(#a)' opacity='.34'/><rect width='100%' height='100%' filter='url(#b)'/></svg>")}")`,dl=`
/* \u2500\u2500 Desk Story (desk/desk.js) \u2500\u2500 */
.dk{--stone:#ece8e2;--stone-2:#e2ddd5;--frame:#3d3c39;--frame-2:#2b2a28;--alu:#d9d6d0;--alu-2:#b9b5ae;--scr:#f8f7f4;--ink:#1c1d1c;--mut:#5c5f5d;--faint:#8a8c8a;--rule:rgba(0,0,0,.07);--red:#a50d2f;--dk-top:72px;
  position:relative;isolation:isolate;margin-top:clamp(24px,3vw,40px);padding:clamp(28px,4vw,56px) 16px clamp(72px,8vw,120px);scroll-margin-top:72px;color:var(--ink)}
.dk::before{content:"";position:absolute;inset:0;z-index:-1;background:${ll},linear-gradient(180deg,#f0ede8,var(--stone) 40%,var(--stone-2));background-size:520px 520px,auto;
  -webkit-mask-image:linear-gradient(180deg,transparent,#000 140px,#000 calc(100% - 260px),transparent);mask-image:linear-gradient(180deg,transparent,#000 140px,#000 calc(100% - 260px),transparent)}
html[data-theme=dark] .dk{--stone:#2a2927;--stone-2:#21201e;--frame:#111;--frame-2:#0a0a0a;--alu:#4a4845;--alu-2:#353432;--scr:#171817;--ink:#ecebe8;--mut:#a7a9a6;--faint:#7a7c79;--rule:rgba(255,255,255,.08);--red:#a50d2f}
html[data-theme=dark] .dk::before{background:${ll},linear-gradient(180deg,#2e2d2b,var(--stone) 40%,var(--stone-2));background-size:520px 520px,auto}
.dk-intro{max-width:1180px;margin:0 auto clamp(26px,3vw,40px);display:grid;gap:10px}
.dk-eyebrow{margin:0;font:500 11px/1 var(--font);letter-spacing:.18em;text-transform:uppercase;color:#837d74}
.dk-title{margin:0;font:250 clamp(28px,3.2vw,44px)/1.05 var(--font);letter-spacing:-.025em}
/* the container: a clean panel with its own scroll (owner 2026-11-10: no monitor frame, neck or base) */
.dk-ws{max-width:1180px;margin:0 auto}
.dk-mon{position:relative;border-radius:16px;overflow:hidden;background:var(--scr);box-shadow:0 0 0 1px rgba(0,0,0,.09),0 1px 0 rgba(255,255,255,.7),0 50px 90px -50px rgba(50,42,32,.45),0 22px 40px -28px rgba(50,42,32,.3)}
/* the window: a static browser frame; only the page inside it scrolls (owner 2026-11-10) */
.dk-chrome{display:grid;grid-template-columns:auto auto 1fr auto;align-items:center;gap:18px;padding:12px 18px;background:color-mix(in srgb,var(--scr) 92%,var(--stone));border-bottom:1px solid var(--rule)}
.dk-dots{display:flex;gap:7px}.dk-dots i{width:11px;height:11px;border-radius:50%;background:color-mix(in srgb,var(--ink) 14%,transparent)}
.dk-navi{display:flex;gap:10px;color:var(--faint)}.dk-chrome svg{width:15px;height:15px;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}
.dk-url{justify-self:center;display:flex;align-items:center;gap:8px;width:min(100%,460px);justify-content:center;padding:8px 14px;border-radius:9px;background:var(--scr);box-shadow:inset 0 0 0 1px var(--rule);font:400 13px/1.2 var(--font);letter-spacing:.01em;color:var(--mut);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0;box-sizing:border-box}
.dk-url svg{width:12px;height:12px;flex:none}.dk-url span{overflow:hidden;text-overflow:ellipsis}.dk-rel{color:var(--faint)}
.dk-screen{position:relative;height:min(72vh,700px);overflow-y:auto;overscroll-behavior:auto;border-radius:0;background:var(--scr);color:var(--ink);scrollbar-width:thin;scrollbar-color:rgba(0,0,0,.22) transparent}
.dk-screen:focus-visible{outline:2px solid #fff;outline-offset:3px}
/* top bar */
.dk-bar{position:sticky;top:0;z-index:3;display:flex;align-items:center;gap:14px;padding:13px clamp(20px,3vw,40px);font:500 11.5px/1 var(--font);letter-spacing:.04em;color:var(--mut);
  background:color-mix(in srgb,var(--scr) 88%,transparent);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);border-bottom:1px solid var(--rule)}
.dk-bar-n{color:var(--ink)}.dk-bar-cur{color:var(--faint)}.dk-bar-cur:not(:empty)::before{content:"\xB7";margin-right:10px}
.dk-bar-s{flex:1;height:1px;background:var(--rule);overflow:hidden}.dk-bar-s i{display:block;height:100%;background:var(--ink);transform:scaleX(0);transform-origin:0 50%}
.dk-bar-c{font-variant-numeric:tabular-nums}.dk-bar-c b{color:var(--ink);font-weight:500}
.dk-hint{position:absolute;right:28px;bottom:24px;margin:0;display:flex;align-items:center;gap:6px;padding:7px 12px;border-radius:999px;font:500 11.5px/1 var(--font);color:var(--ink);
  background:color-mix(in srgb,var(--scr) 82%,transparent);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);box-shadow:0 0 0 1px var(--rule),0 8px 20px -12px rgba(0,0,0,.3);pointer-events:none;transition:opacity .5s}
.dk-hint svg{width:13px;height:13px;fill:none;stroke:currentColor;stroke-width:1.6}
@media (prefers-reduced-motion:no-preference){.dk-hint svg{animation:dk-nudge 1.8s ease-in-out infinite}@keyframes dk-nudge{50%{transform:translateY(3px)}}}
.dk-moved .dk-hint{opacity:0}
/* type and rhythm */
.dk-sec{padding:clamp(48px,5.6vw,84px) clamp(24px,5vw,80px);border-top:1px solid var(--rule)}.dk-sec:first-of-type{border-top:0}
.dk-k{display:flex;gap:12px;margin:0 0 18px;font:500 11px/1 var(--font);letter-spacing:.16em;text-transform:uppercase;color:var(--faint)}.dk-k span{color:var(--ink)}
.dk-big{margin:0 0 22px;font:250 clamp(30px,3.6vw,52px)/1.04 var(--font);letter-spacing:-.03em;max-width:15em;text-wrap:balance}
.dk-p{margin:0 0 14px;font-size:16px;line-height:1.62;color:var(--mut);max-width:34em}.dk-em{color:var(--ink)}
.dk-note{margin:18px 0 0;font-size:13px;line-height:1.5;color:var(--faint)}
/* 01 hero */
.dk-hero{display:grid;grid-template-columns:1.08fr .92fr;gap:clamp(28px,4.5vw,64px);align-items:center}
.dk-hero-v{margin:0}.dk-hero-v img{display:block;width:100%;aspect-ratio:1;object-fit:cover;border-radius:16px;background:#efefee}
.dk-hero:not(:has(.dk-hero-v)){grid-template-columns:minmax(0,46em)}
.dk-list{margin:18px 0 0;padding:0;list-style:none;display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,260px),1fr));gap:12px}
.dk-list li{padding:16px 18px;border-radius:14px;background:color-mix(in srgb,var(--ink) 4%,transparent);box-shadow:inset 0 0 0 1px var(--rule);color:var(--mut);font-size:15px;line-height:1.55}
.dk-hero-v figcaption{margin-top:10px;font-size:12px;color:var(--faint)}
/* 02 capabilities: statement left (pinned while the list moves), groups by status right */
.dk-two{display:grid;grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr);gap:clamp(28px,5vw,72px);align-items:start}
.dk-two-l{position:sticky;top:72px}
.dk-legend{list-style:none;margin:8px 0 0;padding:0;display:grid;gap:8px}.dk-legend li{display:flex;align-items:center;gap:10px;font-size:13px;color:var(--faint);font-variant-numeric:tabular-nums}
.dk-chip{display:inline-block;white-space:nowrap;font:500 10.5px/1 var(--font);letter-spacing:.06em;text-transform:uppercase;padding:5px 8px;border-radius:999px;box-shadow:inset 0 0 0 1px currentColor}
/* status tags in the Studio granate (owner 2026-11-10): available filled, the rest outlined */
.dk-chip-now{color:#fff;background:var(--red);box-shadow:none}.dk-chip-note{color:var(--red);opacity:.85}.dk-chip-site,.dk-chip-dev,.dk-chip-future{color:var(--red)}.dk-chip-future{opacity:.72}
html[data-theme=dark] .dk-chip-now{color:#fff}
.dk-grp{padding:6px 0 18px}.dk-grp+.dk-grp{border-top:1px solid var(--rule);padding-top:18px}.dk-grp-h{margin:0 0 6px}
.dk-grp ul{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,230px),1fr));gap:4px 28px}
.dk-grp li{display:grid;gap:4px;padding:10px 0}.dk-grp b{font-weight:500;font-size:15.5px}.dk-grp li span{font-size:14px;line-height:1.55;color:var(--mut)}
/* 02 as a chat: heading left, a message window right with question buttons under it */
.dk-cx{display:grid;grid-template-columns:minmax(0,.85fr) minmax(0,1.15fr);gap:clamp(28px,5vw,72px);align-items:start}
.dk-cx-l{position:sticky;top:72px}
.dk-legend-row{display:flex;flex-wrap:wrap;gap:8px 14px}
.dk-chatbox{display:grid;grid-template-columns:minmax(0,1fr);grid-template-rows:auto minmax(0,1fr) auto;min-width:0;height:min(560px,62vh);min-height:420px;border-radius:22px;background:var(--scr);box-shadow:0 0 0 1px var(--rule),0 30px 60px -40px rgba(50,42,32,.45);overflow:hidden}
.dk-chat-top{display:flex;align-items:center;gap:12px;padding:14px 18px;border-bottom:1px solid var(--rule)}
.dk-chat-top b{display:block;font-weight:500;font-size:14.5px}.dk-chat-top span{display:block;margin-top:2px;font-size:12px;color:var(--faint)}
.dk-chat{list-style:none;margin:0;padding:18px;display:flex;flex-direction:column;min-width:0;box-sizing:border-box;gap:10px;overflow-y:auto;scroll-behavior:smooth;scrollbar-width:thin}
.dk-q{align-self:flex-end;max-width:80%}.dk-q span{display:block;padding:10px 15px;border-radius:18px 18px 4px 18px;background:var(--ink);color:var(--scr);font-size:14.5px;line-height:1.45}
.dk-a{display:grid;grid-template-columns:26px minmax(0,1fr);gap:9px;align-items:end;max-width:92%;min-width:0;box-sizing:border-box}.dk-a>div{min-width:0}.dk-q span{overflow-wrap:anywhere}
.dk-av{display:grid;place-items:center;width:26px;height:26px;flex:none;color:var(--ink)}.dk-av svg{width:22px;height:22px;display:block}
.dk-chat-top .dk-av{width:30px;height:30px}.dk-chat-top .dk-av svg{width:28px;height:28px}
.dk-a>div{padding:12px 15px;border-radius:18px 18px 18px 4px;background:color-mix(in srgb,var(--stone) 50%,var(--scr));box-shadow:inset 0 0 0 1px var(--rule)}
.dk-a-h{display:flex;flex-wrap:wrap;align-items:center;gap:6px 10px;margin:0 0 5px}.dk-a-h b{font-weight:500;font-size:15px}
.dk-a-l{margin:0;font-size:14px;line-height:1.55;color:var(--mut)}
.dk-a-dev>div,.dk-a-future>div{background:transparent}
.dk-typing>div{display:flex;gap:4px;padding:14px 16px}.dk-typing span{width:6px;height:6px;border-radius:50%;background:var(--faint);animation:dk-dot 1s infinite ease-in-out}
.dk-typing span:nth-child(2){animation-delay:.15s}.dk-typing span:nth-child(3){animation-delay:.3s}@keyframes dk-dot{0%,80%,100%{opacity:.25;transform:none}40%{opacity:1;transform:translateY(-2px)}}
@media (prefers-reduced-motion:no-preference){.dk-chat>li{animation:dk-in .35s cubic-bezier(.2,.7,.2,1)}@keyframes dk-in{from{opacity:0;transform:translateY(6px)}}}
.dk-chat-ask{padding:12px 14px 14px;border-top:1px solid var(--rule)}.dk-chat-ask p{margin:0 0 8px;font:500 10.5px/1 var(--font);letter-spacing:.14em;text-transform:uppercase;color:var(--faint)}
.dk-chat-qs{display:flex;gap:8px;overflow-x:auto;scrollbar-width:none;padding-bottom:2px;-webkit-mask:linear-gradient(90deg,#000 90%,transparent);mask:linear-gradient(90deg,#000 90%,transparent)}.dk-chat-qs::-webkit-scrollbar{display:none}
.dk-qbtn{flex:none;font:inherit;font-size:13.5px;padding:9px 14px;border-radius:999px;border:0;cursor:pointer;color:var(--ink);background:color-mix(in srgb,var(--stone) 55%,var(--scr));box-shadow:inset 0 0 0 1px var(--rule);transition:background .2s,opacity .2s}
.dk-qbtn:hover{background:color-mix(in srgb,var(--stone) 85%,var(--scr))}.dk-qbtn.is-asked{opacity:.5}.dk-qbtn:focus-visible{outline:2px solid var(--ink);outline-offset:2px}
.dk-t-capabilities>.dk-note{margin-top:18px}
/* 03 live demo */
.dk-demo{display:grid;grid-template-columns:minmax(0,.95fr) minmax(0,1.05fr);gap:clamp(28px,5vw,72px);align-items:start}
.dk-demo-v{position:sticky;top:64px}.dk-demo-host{aspect-ratio:1;width:100%;max-width:400px;border-radius:50%}
.dk-demo-cur{margin:8px 0 0;font-size:13px;color:var(--faint)}.dk-demo-cur b{font-weight:500;color:var(--ink)}
.dk-state{display:grid;gap:4px;width:100%;text-align:left;font:inherit;color:inherit;background:none;border:0;border-left:2px solid var(--rule);padding:12px 0 12px 16px;cursor:pointer;transition:border-color .35s,opacity .35s;opacity:.6}
.dk-state[aria-pressed=true]{border-color:var(--ink);opacity:1}.dk-state:hover{opacity:1}.dk-state:focus-visible{outline:2px solid var(--ink);outline-offset:2px}
.dk-state b{font-weight:500;font-size:15.5px}.dk-state span{font-size:14px;line-height:1.5;color:var(--mut)}
.dk-unavail{margin:22px 0 0;font-size:13.5px;line-height:1.5;color:var(--red)}
/* 04 design examples: one wide, then a pair */
.dk-uses-h{max-width:640px}
.dk-uses{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:clamp(22px,2.6vw,36px) clamp(18px,2.2vw,30px);margin-top:clamp(16px,2vw,26px)}
.dk-use{margin:0}.dk-use-wide{grid-column:1/-1}
.dk-use figcaption{display:grid;gap:3px;margin-top:12px}.dk-use figcaption b{font-weight:500;font-size:15px}.dk-use figcaption span{color:var(--mut);font-size:14px;line-height:1.5}
.dk-use figcaption em{font-style:normal;font-size:12px;color:var(--faint)}.dk-use figcaption em a{color:var(--ink)}
.dk-ex{--ex-bg:#f4f2ee;--ex-ink:#1b1b1a;--ex-mut:#6d6c69;position:relative;overflow:hidden;border-radius:12px;background:var(--ex-bg);color:var(--ex-ink);box-shadow:0 0 0 1px rgba(0,0,0,.06),0 20px 44px -30px rgba(0,0,0,.4);aspect-ratio:16/10;display:grid;grid-template-rows:auto 1fr}
.dk-use-wide .dk-ex{aspect-ratio:21/9}
.dk-ex-ink{--ex-bg:#151615;--ex-ink:#f1efea;--ex-mut:#9c9a95}.dk-ex-sand{--ex-bg:#ebe4d8;--ex-ink:#2a241c;--ex-mut:#7b7163}
.dk-ex-nav{display:flex;justify-content:space-between;align-items:center;padding:14px 20px;font-size:11px;letter-spacing:.06em}.dk-ex-nav b{font-weight:600;letter-spacing:.12em}.dk-ex-links{display:flex;gap:16px;color:var(--ex-mut)}
.dk-ex-body{display:grid;grid-template-columns:1fr 1fr;align-items:center;gap:12px;padding:0 20px 18px;min-height:0}
.dk-ex-t{display:grid;gap:8px;align-content:center}.dk-ex-t small{font-size:10px;letter-spacing:.14em;text-transform:uppercase;color:var(--ex-mut)}
.dk-ex-t strong{font:250 clamp(20px,2.4vw,34px)/1.02 var(--font);letter-spacing:-.025em}.dk-use-wide .dk-ex-t strong{font-size:clamp(26px,3.4vw,50px)}
.dk-ex-t p{margin:0;font-size:12px;color:var(--ex-mut)}.dk-ex-t i{justify-self:start;font-style:normal;font-size:11px;padding:7px 12px;border-radius:999px;background:var(--ex-ink);color:var(--ex-bg);margin-top:4px}
.dk-ex-img{height:100%;min-height:0;display:grid;place-items:center}.dk-ex-img img{max-height:100%;width:auto;max-width:100%;aspect-ratio:1;object-fit:cover;border-radius:10px}
.dk-ex-ink .dk-ex-img img{border-radius:50%}
.dk-use-real .dk-ex{aspect-ratio:21/8}.dk-ex-real{display:block}.dk-ex-real img{display:block;width:100%;height:100%;object-fit:cover}
/* 05 facts, 06 actions */
.dk-facts{margin:0;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 48px}
.dk-f{padding:16px 0;border-top:1px solid var(--rule)}.dk-f dt{font:500 10.5px/1 var(--font);letter-spacing:.14em;text-transform:uppercase;color:var(--faint);margin-bottom:8px}
.dk-f dd{margin:0;font-size:15px;line-height:1.55}.dk-f dd a{color:inherit}
.dk-acts{display:flex;flex-wrap:wrap;gap:10px}
.dk-end{margin:0;padding:26px 16px 36px;text-align:center;font-size:12px;color:var(--faint)}
/* motion: reveal once, quietly */
@media (prefers-reduced-motion:no-preference){.dk:not(.dk-still) .dk-r{opacity:0;transform:translateY(12px);transition:opacity .6s cubic-bezier(.2,.7,.2,1),transform .6s cubic-bezier(.2,.7,.2,1)}
  .dk:not(.dk-still) .dk-r.in{opacity:1;transform:none}.dk:not(.dk-still) .dk-state.dk-r.in{opacity:.6}.dk:not(.dk-still) .dk-state.dk-r.in[aria-pressed=true]{opacity:1}}
/* phones, portrait tablets, touch-only: the same display in the page's own scroll */
@media (max-width:760px),(pointer:coarse){
  .dk{padding:24px 12px 72px}
  .dk-mon{border-radius:12px}.dk-screen{height:min(74svh,640px)}
  .dk-chrome{grid-template-columns:auto 1fr;gap:12px;padding:10px 12px}.dk-navi,.dk-rel{display:none}.dk-url{font-size:11px;padding:7px 10px}
  .dk-bar-cur,.dk-hint{display:none}
  .dk-sec{padding:44px 20px}
  .dk-hero,.dk-two,.dk-demo,.dk-facts{grid-template-columns:1fr}.dk-two-l{position:static}
  .dk-cx{grid-template-columns:1fr}.dk-cx-l{position:static}.dk-chatbox{height:min(520px,64svh);min-height:380px}.dk-q{max-width:88%}.dk-a{max-width:100%}
  .dk-demo-v{position:sticky;top:var(--dk-top);z-index:2;display:grid;grid-template-columns:76px minmax(0,1fr);align-items:center;column-gap:14px;box-sizing:border-box;width:calc(100% + 40px);margin:0 -20px;padding:10px 20px;background:color-mix(in srgb,var(--scr) 94%,transparent);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);border-bottom:1px solid var(--rule)}
  .dk-demo-host{position:relative;width:76px;height:76px;max-width:none;overflow:hidden}.dk-demo-host canvas{width:100%!important;height:100%!important}.dk-demo-cur{margin:0;font-size:15px}
  .dk-demo{display:flex;flex-direction:column;gap:0}.dk-demo-l{display:contents}.dk-demo-l>.dk-k,.dk-demo-l>.dk-big,.dk-demo-l>.dk-p{order:0}.dk-demo-v{order:1;margin-bottom:8px}.dk-state,.dk-unavail{order:2}
  .dk-uses{grid-template-columns:1fr}.dk-ex,.dk-use-wide .dk-ex{aspect-ratio:auto}.dk-use-real .dk-ex{aspect-ratio:16/10}.dk-ex-img{min-height:150px}.dk-ex-body{padding-bottom:20px}
  .dk-ex-body{grid-template-columns:1.1fr .9fr}
}
`;var cl=e=>({mount(a,{reduced:r,initial:t}){let l=e(a,t,{reduced:r,interactive:!0});return{show:p=>l.setKind(p),dispose:()=>l.dispose()}}});function pl(){let e=ol("orb"),a=e.families();return{id:"orb",name:"The Orb",surface:"stone",blocks:[{type:"hero",id:"meet",kicker:"Meet The Orb",statement:"A sphere of glass and light, made to live in your page.",body:["The Orb is a real-time 3D object for websites. It is drawn live in the visitor\u2019s browser \u2014 not a video loop, not a still image \u2014 so it answers every gesture and keeps a slow, natural motion of its own.",`${e.versions()} versions in ${a.length} material families, from clear glass to liquid metal and porcelain, all drawn by one lightweight renderer.`,"Most 3D on the web is a picture you look at. The Orb is an object you touch."],emphasis:!0,media:{src:"./media/products/orb-original.jpg",alt:"The Orb in clear glass",caption:"The Orb \xB7 Clear"}},{type:"capabilities",id:"do",kicker:"Interaction & capabilities",statement:"Ask it what it can do.",lead:"Every answer carries its real status. Only what you can try today is marked available; everything else says plainly that it is still to come.",items:e.capabilities,note:"An illustrated conversation: the questions are examples. Conversational, Agent and Connected cannot be taken yet."},{type:"demo",id:"mat",demo:"sphere",kicker:"Materials & appearance",statement:`${e.versions()} versions in ${a.length} families.`,lead:"Choose a family \u2014 or simply keep scrolling \u2014 and the Orb beside it changes, live. Every family is drawn by the same renderer, so you can compare them side by side before you choose.",tip:"drag to turn",states:a,unavailable:"Shaping your own material, light and movement in Studio is not available yet \u2014 Studio is coming soon."},{type:"uses",id:"use",kicker:"In a real website",statement:"Built into this website.",lead:"The Light Orb is designed around this object: it greets you on the home page, guides you through the site and answers your questions. The opening of this website is available as a template.",items:[{title:"This website",line:"The Orb as host: a quiet greeting, the quotation and the four destinations.",real:{img:"./media/templates/the-light-orb.cover.jpg",alt:"The Light Orb website opening",href:"#/templates/the-light-orb",label:"See the template"}}]},{type:"facts",id:"get",kicker:"What you receive",statement:"Clear terms, nothing implied.",rows:e.delivery()},{type:"actions",id:"next",kicker:"Explore further",statement:"Turn it, ask for the code \u2014 or have a website made around it.",actions:[{act:"request",label:"Request code",primary:!0},{act:"top",label:"Back to The Orb"},{href:"#/products",label:"All products"},{href:"#/design",label:"Custom web design"}]}]}}var Dc={"orb-slider":"./media/products/orb-slider.jpg","crystal-controls":"./media/products/crystal-controls.jpg","light-orb":"./media/cards/orb.jpg","voice-orb":"./media/cards/orb.jpg"},ul={lens:{title:"Cosmetics \xB7 Berries",line:"In the Cosmetics template the product lens magnifies the labels of the Berries products, so a visitor can read them up close.",real:{img:"./media/templates/berries.cover.jpg",alt:"The Berries website, Cosmetics template",href:"#/beauty/berries",label:"See it in the Cosmetics template"}}},Qr=e=>e.replace(/\.$/,""),To=e=>e.map(Qr).join(". ")+".";function Fc(e,a){let r=bo[e],t=Dc[e],l=[{status:"now",ask:`What is ${a}?`,title:"What it is",line:r.is},{status:"now",ask:"What does it do?",title:"Qualities",line:To(r.qualities)},{status:"now",ask:"Can I make it mine?",title:"Customisation",line:To(r.custom)},{status:"now",ask:"How do I add it to my site?",title:"Integration",line:To(r.tech)},...r.limits.map((p,i)=>({status:"note",ask:i?"Anything else?":"Anything I should know?",title:"Good to know",line:Qr(p)+"."}))];return{id:e,name:a,surface:"stone",blocks:[{type:"hero",id:"meet",kicker:`Meet ${a}`,statement:r.is,emphasis:!0,body:[To(r.qualities.slice(0,2))],media:t?{src:t,alt:a,caption:a}:null},{type:"capabilities",id:"ask",who:a,kicker:"Ask it",statement:"Ask it what it can do.",lead:"Pick a question. Every answer is written in advance from what the piece really does today \u2014 and what it does not.",items:l,note:"An illustrated conversation: the questions are examples, the answers are the product\u2019s facts."},...ul[e]?[{type:"uses",id:"use",kicker:"In a real website",statement:"Proven in a real website.",lead:`${a} already works inside one of our own templates.`,items:[ul[e]]}]:[],{type:"facts",id:"get",kicker:"What you receive",statement:"Clear terms, nothing implied.",rows:[["Integration",r.tech.map(Qr).join(" \xB7 ")],["Customise",r.custom.map(Qr).join(" \xB7 ")],["Limits",r.limits.map(Qr).join(" \xB7 ")]]},{type:"actions",id:"next",kicker:"Explore further",statement:`Try ${a} again \u2014 or have a website made around it.`,actions:[{act:"top",label:`Back to ${a}`,primary:!0},{href:"#/products",label:"All products"},{href:"#/design",label:"Custom web design"}]}]}}var gl={},Ha=(e,a=e)=>e==="orb"?gl.orb??=pl():bo[e]?gl[e]??=Fc(e,a):null;var He=":root .info-dark.info-dark",hl=`
${He}{--ink:#eeefec;--soft:#c3c6c3;--muted:#a3a6a3;--faint:#8b8e8c;--line:rgba(255,255,255,.1);--hair:rgba(255,255,255,.1);--dark-ink:#eeefec;
  color:var(--ink);background:linear-gradient(180deg,#1a1b1c 0%,#141516 55%,#111213 100%);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.08),inset 0 0 0 1px rgba(255,255,255,.06),0 30px 60px -36px rgba(0,0,0,.55);color-scheme:dark}
/* product pages: the column becomes the panel */
${He}.pd-info{padding:clamp(22px,2.4vw,34px);border-radius:24px;align-self:start}
${He} h1,${He} h2{color:var(--ink)}
${He} .kicker,${He} .lbl,${He} .var-line,${He} .facts dt,${He} .acc p,${He} .studio-lock small{color:var(--muted)}
${He} .lede,${He} .facts dd{color:var(--soft)}
${He} a:not(.gb){color:inherit}
${He} .facts,${He} .acc,${He} .facts.ds-facts{border-top-color:var(--line)}
/* buttons: graphite glass with a crisp top rim; the primary is the light one (as in the dark theme) */
${He} .gb:not(.primary){color:var(--ink)!important;background:linear-gradient(180deg,rgba(255,255,255,.1),rgba(255,255,255,.04) 55%,rgba(255,255,255,.07))!important;
  box-shadow:inset 0 1px 0 rgba(255,255,255,.28),inset 0 0 0 1px rgba(255,255,255,.1),0 1px 0 rgba(0,0,0,.6),0 8px 18px -10px rgba(0,0,0,.8)!important}
${He} .gb:not(.primary):hover{background:linear-gradient(180deg,rgba(255,255,255,.14),rgba(255,255,255,.06) 55%,rgba(255,255,255,.09))!important}
${He} .gb.primary{color:#141516!important;background:linear-gradient(180deg,#f6f7f5,#e1e3e0)!important;box-shadow:inset 0 1px 1px #fff,0 8px 22px -10px rgba(0,0,0,.7)!important}
${He} .gb::before,${He} .gb::after{display:none}
${He} .gb[disabled]{opacity:.5}
/* versions, environments: the segbar and its single travelling indicator */
${He} .segbar{background:rgba(0,0,0,.35)!important;box-shadow:inset 0 1px 2px rgba(0,0,0,.5),inset 0 0 0 1px rgba(255,255,255,.06)!important}
${He} .segbar .pill{color:var(--muted)}
${He} .segbar .pill[aria-checked=true],${He} .segbar .pill[aria-pressed=true],${He} .segbar .pill.ix-cand,${He} .segbar .pill:hover{color:var(--ink)}
${He} .ix-sel{background:linear-gradient(180deg,rgba(255,255,255,.2),rgba(255,255,255,.07) 55%,rgba(255,255,255,.12));box-shadow:inset 0 1px .5px rgba(255,255,255,.35),inset 0 0 0 .5px rgba(255,255,255,.14),0 6px 14px -8px rgba(0,0,0,.8)}
${He} .ix-sel::after{opacity:calc(.12 + var(--ix-on,0) * .3)}
/* cards inside the panel */
${He} .studio-lock{background:rgba(255,255,255,.05)!important;box-shadow:inset 0 0 0 1px rgba(255,255,255,.08)!important;color:var(--ink)}
${He} .free-c{background:rgba(0,0,0,.35)!important;color:#dfe1de;box-shadow:inset 0 0 0 1px rgba(255,255,255,.07)!important}
${He} .gi,${He} input:not([type=range]):not([type=checkbox]):not([type=radio]),${He} textarea,${He} select{color:var(--ink);background:rgba(255,255,255,.06)!important;box-shadow:inset 0 0 0 1px rgba(255,255,255,.12)!important;border-color:rgba(255,255,255,.14)}
${He} input::placeholder,${He} textarea::placeholder{color:var(--faint)}
${He} input[type=range],${He} input[type=checkbox]{accent-color:#e9eae8}
${He} :focus-visible{outline-color:#eeefec}
${He} .obj-sw button[aria-pressed=true]{outline-color:#eeefec}
${He} .obj-sw button{box-shadow:0 0 0 1px rgba(255,255,255,.14),inset 0 -3px 6px rgba(0,0,0,.25),inset 0 2px 3px rgba(255,255,255,.5)}
`;var Bc="https://thelightorb.com",xi=typeof document<"u"&&!!document.querySelector('meta[name="lo-entries"]')&&location.hostname!=="carlatres3.github.io",ml="The Light Orb is a creative digital design studio creating interactive digital products, website templates and custom web experiences.",fl={products:"Products",templates:"Templates",design:"Web Design",about:"About",studio:"Studio",sound:"Sound",changelog:"What\u2019s new"},Nc=e=>e.toLowerCase().replace(/\s+/g,"-"),Hc=e=>Ua.find(a=>a.id===e)?.line;function bl(e){let a=/^#\/([^?]*)(?:\?(.*))?$/.exec(e||"#/");if(!a)return null;let r=a[1].split("/").filter(Boolean),t=new URLSearchParams(a[2]||"");if(!r.length)return a[2]?null:{path:"/",name:"The Light Orb",desc:ml};let[l,p]=r;if(l==="products"&&!p&&t.has("obj")&&[...t.keys()].length===1){let i=Sr.find(d=>d.id===t.get("obj"));return i&&{path:`/products/${Nc(i.name)}`,name:i.name,desc:i.line}}if(a[2]||r.length>2)return null;if(!p)return fl[l]?{path:`/${l}`,name:fl[l],desc:Hc(l)||ml}:null;if(l==="products"){let i=io.find(d=>d.id===p)??Wr.find(d=>d.id===p);return i&&{path:`/products/${p}`,name:i.name,desc:i.line}}if(l==="templates"){let i=St.find(d=>d.id===p);return i&&{path:`/templates/${p}`,name:i.label??i.name,desc:i.line}}return null}function vi(e){if(!(!xi||!e))for(let a of e.querySelectorAll('a[href^="#/"]')){let r=bl(a.getAttribute("href"));r&&(a.dataset.hash=a.getAttribute("href"),a.setAttribute("href",r.path))}}function xl(e){if(!xi)return;let a=bl(e);if(!a)return;let r=a.path==="/"?"The Light Orb":`${a.name} \xB7 The Light Orb`,t=Bc+(a.path==="/"?"/":a.path);document.title=r;let l=(p,i,d)=>{let c=document.querySelector(p);c&&d&&c.setAttribute(i,d)};l('meta[name="description"]',"content",a.desc),l('link[rel="canonical"]',"href",t),l('meta[property="og:url"]',"content",t),l('meta[property="og:title"]',"content",r),l('meta[property="og:description"]',"content",a.desc)}xi&&addEventListener("click",e=>{if(e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;let a=e.target.closest?.("a[data-hash]");!a||a.target&&a.target!=="_self"||(e.preventDefault(),location.hash!==a.dataset.hash&&(location.hash=a.dataset.hash))});var ca=()=>matchMedia("(prefers-reduced-motion: reduce)").matches;function yi(e){let a=[],r=t=>[...t.childNodes].forEach(l=>{if(l.nodeType===3){let p=document.createDocumentFragment();l.textContent.split(/(\s+)/).forEach(i=>{if(!i)return;if(/^\s+$/.test(i)){p.append(" ");return}let d=document.createElement("span");d.className="tm-w";let c=document.createElement("span");c.className="tm-i",c.textContent=i,d.append(c),p.append(d),a.push(d)}),l.replaceWith(p)}else l.nodeType===1&&r(l)});return r(e),a.forEach((t,l)=>t.style.setProperty("--k",l)),a}var vl="aeosnrtlcdmuhgpbfy\xB7\u2014/\u25E6";function yl(e,{duration:a=620,delay:r=0}={}){let t=e.textContent;if(!t.trim()||t.length>40||ca())return;e.setAttribute("aria-label",t);let l=[...t].map((c,f)=>({c,i:f,at:c===" "?0:r+f/t.length*a*.7+Math.random()*a*.3})),p=performance.now(),i=0,d=c=>{let f=c-p,g=!0;e.textContent=l.map(b=>f>=b.at?b.c:(g=!1,f<r?"\u2007":vl[Math.random()*vl.length|0])).join(""),!g&&e.isConnected?i=requestAnimationFrame(d):e.textContent=t};return i=requestAnimationFrame(d),()=>{cancelAnimationFrame(i),e.textContent=t}}function wi(e,a,{ratio:r=.35,margin:t="0px"}={}){if(!("IntersectionObserver"in window))return a(e),()=>{};let l=new IntersectionObserver(p=>{p.some(i=>i.isIntersecting)&&(l.disconnect(),a(e))},{threshold:r,rootMargin:t});return l.observe(e),()=>l.disconnect()}function Mo(e,a,{speed:r=1,onParagraph:t=()=>{},onDone:l=()=>{}}={}){let p=document.createElement("div");p.className="tm-sr",p.innerHTML=a.map(k=>`<p>${k.html}</p>`).join(""),p.querySelectorAll("a").forEach(k=>{k.tabIndex=-1});let i=document.createElement("div");i.className="tm-live",i.setAttribute("aria-hidden","true");let d=document.createElement("span");d.className="tm-caret";let c=document.createElement("div");c.className="tm-ghost",c.setAttribute("aria-hidden","true"),c.innerHTML=p.innerHTML,c.querySelectorAll("a").forEach(k=>{k.tabIndex=-1}),e.replaceChildren(p,c,i);let f,g=new Promise(k=>{f=k}),b=0,E=0,Y=!1,s=()=>{Y||(Y=!0,clearTimeout(b),cancelAnimationFrame(E),i.innerHTML=a.map(k=>`<p>${k.html}</p>`).join(""),i.lastElementChild?.append(d),d.classList.add("rest"),setTimeout(()=>d.classList.add("gone"),2600),p.remove(),i.removeAttribute("aria-hidden"),i.querySelectorAll("a").forEach(k=>k.removeAttribute("tabindex")),e.classList.add("tm-done"),l(),f())};if(ca())return s(),d.remove(),{skip(){},done:g};let $=a.reduce((k,q)=>k+q.text.length,0),v=[],z=300,N=0;a.forEach((k,q)=>{q&&(z+=q===1?320:220),v.push({at:z,para:q}),(k.runs??[{t:"text",s:k.text}]).forEach(U=>{v.push({at:z,run:U}),[...U.s].forEach((ee,oe)=>{let J=U.s[oe+1]??"",se=10*(.6+Math.random()*.8);/[a-z]/i.test(ee)&&/[a-z]/i.test(J)&&(se*=.8),ee===","&&(se+=80),".?!".includes(ee)&&(se+=150),ee==="\u2014"&&(se+=50),se*=++N>$*.35?.5:1,v.push({at:z,ch:ee}),z+=se})})});let j=null,F=null,_=0,X=0,M=0,L=k=>{if(k.para!==void 0){j=document.createElement("p"),i.append(j),j.append(d),t(k.para);return}if(k.run){if(k.run.t==="a"){let q=document.createElement("a");q.href=k.run.href,q.tabIndex=-1,j.insertBefore(q,d),F=q.appendChild(document.createTextNode(""))}else F=j.insertBefore(document.createTextNode(""),d);return}F.data+=k.ch,M=k.at},A=k=>{if(Y)return;X||(X=k);let q=(k-X)*r;for(;_<v.length&&v[_].at<=q;)L(v[_++]);if(d.classList.toggle("rest",q-M>120),_>=v.length){b=setTimeout(s,350);return}E=requestAnimationFrame(A)};d.classList.add("rest"),i.append(d),E=requestAnimationFrame(A);let W=s;return{skip:()=>{cancelAnimationFrame(E),W()},done:g}}var wl=`
/* \u2500\u2500 type-motion.js (Creative Experience V2) \u2500\u2500 */
/* The mask clips the bottom edge only (the word rises through it): top and sides are open, so
   tight tracking, overhangs and accents never lose a sliver, during the reveal or after it. The
   bottom edge sits below the descender (padding cancelled by the margin, so layout is unchanged). */
.tm-w{display:inline-block;vertical-align:top;padding-bottom:.26em;margin-bottom:-.26em;clip-path:inset(-1em -.5em 0 -.5em)}
.tm-i{display:inline-block;transform:translateY(135%);transition:transform 1.05s cubic-bezier(.2,.75,.15,1) calc(var(--d,0ms) + var(--k) * 70ms)}
.tm-on .tm-i{transform:none}
.tm-ghost{visibility:hidden}
.tm-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);clip-path:inset(50%);white-space:nowrap}
.tm-caret{display:inline-block;width:1px;height:1.05em;margin-left:1px;vertical-align:-.16em;background:currentColor;opacity:.85}
.tm-caret.rest{animation:tm-blink 1.06s steps(1) infinite}
.tm-caret.gone{opacity:0;transition:opacity .6s;animation:none}
@keyframes tm-blink{50%{opacity:0}}
@media (prefers-reduced-motion:reduce){.tm-i{transform:none;transition:none}.tm-caret{display:none}}
`;var $l=["Personal Website / Portfolio","Business Website","Online Store","Landing Page","Interactive Experience","Something Else","I\u2019m Not Sure Yet"],_c=["Present a business","Display products","Sell products online","Accept bookings or inquiries","Showcase creative work","Include interactive experiences","Something else","I need advice"],Wc=["As soon as possible","Within 1\u20133 months","Flexible","Not sure yet"],Jt={name:100,email:254,idea:5e3,ideaMin:20,design:2e3,refs:2e3,budget:200},$i="lo:inquiry",Yc=[["Visual identity","A look for the website, made from your brand, your references and what you love."],["Structure & UX/UI","How the site is organised, how it reads and how it feels to move through."],["Responsive layouts","Compositions designed for phones, tablets and large screens \u2014 not shrunk."],["Interaction & motion","Components, animations and small moments that make it feel alive."],["Online stores","Product catalogues, product presentation and setup, selling online."],["Portfolios & business sites","Creative portfolios, studios, shops, services, landing pages."],["Experimental experiences","Materials, light, sound and 3D, when the idea asks for it."],["Integrations","Other tools the project needs, agreed together."]],Uc=[["Your Idea","Tell me what you want to create, what you like, and what matters to your project."],["The Direction","We define the visual approach, structure, functionality and scope."],["Design & Development","I turn the agreed concept into a fully designed, functional digital experience."],["The Final Experience","The website is reviewed, refined and prepared for launch."]],Ea=e=>String(e??"").replace(/[&<>"]/g,a=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[a]),El=()=>{try{return JSON.parse(sessionStorage.getItem($i))??{}}catch{return{}}},Vc=e=>{try{sessionStorage.setItem($i,JSON.stringify(e))}catch{}},Gc=()=>{try{sessionStorage.removeItem($i)}catch{}},kl=()=>crypto.randomUUID?.()??`${Date.now().toString(36)}-${Math.random().toString(36).slice(2,12)}`;function Sl(e){let a={};String(e.name??"").trim()?e.name.trim().length>Jt.name&&(a.name=`Please keep your name under ${Jt.name} characters.`):a.name="Please tell me your name.",Aa(String(e.email??""))||(a.email="Please enter a valid email address, so I can reply."),$l.includes(e.type)||(a.type="Choose the option closest to what you have in mind.");let r=String(e.idea??"").trim();r.length<Jt.ideaMin?a.idea="Tell me a little about your idea \u2014 a few sentences are enough.":r.length>Jt.idea&&(a.idea=`Please keep it under ${Jt.idea} characters.`);for(let t of["design","refs","budget"])String(e[t]??"").length>Jt[t]&&(a[t]=`Please keep this under ${Jt[t]} characters.`);return a}var ki=(e,a,r,t)=>a.map((l,p)=>{let i=r==="radio"?t===l:(t??[]).includes(l);return`<label class="ch"><input type="${r}" name="${e}" value="${Ea(l)}"${i?" checked":""}${r==="radio"&&e==="type"&&p===0?" required":""}><span>${Ea(l)}</span></label>`}).join("");function Xc(e){let a=!!Ya;return`<form class="iq" data-iq novalidate aria-describedby="iq-privacy">
    <div class="iq-row2">
      <label class="fl"><span>Name</span><input class="gi" name="name" autocomplete="name" maxlength="${Jt.name}" required aria-required="true" value="${Ea(e.name)}"><em class="err" data-err="name" id="e-name"></em></label>
      <label class="fl"><span>Email</span><input class="gi" type="email" name="email" autocomplete="email" inputmode="email" maxlength="${Jt.email}" required aria-required="true" value="${Ea(e.email)}"><em class="err" data-err="email" id="e-email"></em></label>
    </div>
    <fieldset class="iq-set" data-set="type"><legend>What are you looking to create?</legend>
      <div class="chs" role="radiogroup" aria-required="true">${ki("type",$l,"radio",e.type)}</div><em class="err" data-err="type" id="e-type"></em></fieldset>
    <label class="fl"><span>Tell me about your idea</span>
      <textarea class="gi iq-ta" name="idea" rows="7" maxlength="${Jt.idea}" required aria-required="true" placeholder="What is it, who is it for, what would make it feel right?">${Ea(e.idea)}</textarea>
      <span class="iq-meta"><em class="err" data-err="idea" id="e-idea"></em><small data-count></small></span></label>
    <details class="iq-more" data-more${e.more?" open":""}><summary><span>A little more, if you like</span><small>Optional \xB7 design, references, timing, budget</small></summary>
      <div class="iq-more-b">
        <label class="fl"><span>What kind of design do you like?</span><textarea class="gi" name="design" rows="3" maxlength="${Jt.design}" placeholder="Colours, materials, styles, moods\u2026">${Ea(e.design)}</textarea><em class="err" data-err="design"></em></label>
        <label class="fl"><span>Any websites or references you love?</span><textarea class="gi" name="refs" rows="3" maxlength="${Jt.refs}" placeholder="Links, or a few words about them">${Ea(e.refs)}</textarea><em class="err" data-err="refs"></em></label>
        <fieldset class="iq-set"><legend>What should your website do?</legend><div class="chs">${ki("functions",_c,"checkbox",e.functions)}</div></fieldset>
        <fieldset class="iq-set"><legend>When would you like to launch?</legend><div class="chs" role="radiogroup">${ki("timeline",Wc,"radio",e.timeline)}</div></fieldset>
        <label class="fl"><span>Do you have a budget in mind? <i class="opt">Optional \u2014 a rough idea is fine</i></span><input class="gi" name="budget" maxlength="${Jt.budget}" value="${Ea(e.budget)}"><em class="err" data-err="budget"></em></label>
      </div></details>
    <label class="iq-hp" aria-hidden="true">Leave this empty<input name="website" tabindex="-1" autocomplete="off"></label>
    <div class="iq-send"><button class="gb primary" type="submit" data-send${a?"":" disabled"}><span>Send My Project</span></button>
      <p class="iq-status" data-status role="status" aria-live="polite">${a?"":"Project inquiries open soon \u2014 nothing typed here is sent yet."}</p></div>
    <p class="note" id="iq-privacy">What you write here is sent by email to Carla only, to reply to you and talk about your project. It is not added to any mailing list. See <a href="#/privacy">privacy</a>.</p>
  </form>`}var Kc=`<div class="iq-done" role="status" tabindex="-1" data-done><span class="iq-done-orb" aria-hidden="true"></span>
  <p class="kicker">Sent</p><h3>Your idea is on its way.</h3><p>Thank you for sharing it \u2014 I\u2019ll be in touch soon.</p>
  <div class="acts eq"><a class="tl" href="#/templates">Explore Templates</a><a class="tl" href="#/products">Discover Products</a></div></div>`;function Jc(e,{audio:a}){let r=e.querySelector("[data-iq]");if(!r)return;let t=r.querySelector("[data-status]"),l=r.querySelector("[data-send]"),p=r.querySelector("[data-count]"),i=r.elements.idea,d=Date.now(),c=El().key||kl(),f=!1,g=()=>({name:r.elements.name.value,email:r.elements.email.value,type:r.querySelector("[name=type]:checked")?.value??"",idea:i.value,design:r.elements.design.value,refs:r.elements.refs.value,functions:[...r.querySelectorAll("[name=functions]:checked")].map(s=>s.value),timeline:r.querySelector("[name=timeline]:checked")?.value??"",budget:r.elements.budget.value}),b=()=>Vc({...g(),key:c,more:r.querySelector("[data-more]").open}),E=()=>{let s=i.value.trim().length;p.textContent=s?`${s} / ${Jt.idea}`:""},Y=s=>{r.querySelectorAll("[data-err]").forEach($=>{let v=$.dataset.err,z=s[v]??"";$.textContent=z;let N=v==="type"?r.querySelector("[data-set=type]"):r.elements[v];N&&(N.toggleAttribute("aria-invalid",!!z),N.setAttribute&&(z&&$.id?N.setAttribute("aria-describedby",$.id):N.removeAttribute?.("aria-describedby")))})};E(),r.addEventListener("input",s=>{b(),s.target===i&&E();let $=s.target.name,v=r.querySelector(`[data-err="${$}"]`);if(v?.textContent&&!Sl(g())[$]){v.textContent="";let z=$==="type"?r.querySelector("[data-set=type]"):s.target;z.removeAttribute("aria-invalid"),z.removeAttribute("aria-describedby")}}),r.querySelector("[data-more]").addEventListener("toggle",s=>{b(),a?.sfx(s.target.open?"open":"close")}),r.addEventListener("submit",async s=>{if(s.preventDefault(),f||!Ya)return;let $=g(),v=Sl($);Y(v);let z=Object.keys(v)[0];if(z){t.textContent="A few details are missing \u2014 see the highlighted fields.",(z==="type"?r.querySelector("[name=type]"):r.elements[z])?.focus(),["design","refs","budget"].includes(z)&&(r.querySelector("[data-more]").open=!0);return}f=!0,l.disabled=!0,l.setAttribute("aria-busy","true"),r.setAttribute("aria-busy","true"),t.textContent="Sending\u2026";let N=!1,j="";try{let F=await fetch(Ya,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({...$,website:r.elements.website.value,key:c,elapsed:Date.now()-d,lang:(navigator.language||"en").slice(0,5)})}),_=await F.json().catch(()=>({}));N=F.ok&&_?.ok===!0,N||(j=F.status===429?"Your message was not sent: too many tries for now. Please wait a little and try again \u2014 everything you wrote is still here.":F.status===400&&_?.field?"Your message was not sent: please check the highlighted field.":"Your message was not sent. Please try again in a moment, or write to hello@thelightorb.com \u2014 everything you wrote is still here."),!N&&_?.field&&Y({[_.field]:"Please check this field."})}catch{j="Your message was not sent \u2014 the connection failed. Please try again; everything you wrote is still here."}if(f=!1,l.removeAttribute("aria-busy"),r.removeAttribute("aria-busy"),N){Gc(),c=kl(),Xe("inquiry_sent",{type:$.type}),a?.sfx("confirm");let F=document.createElement("div");F.innerHTML=Kc;let _=F.firstElementChild;r.replaceWith(_),_.focus({preventScroll:!0}),_.scrollIntoView({block:"center",behavior:ca()?"auto":"smooth"});return}l.disabled=!1,t.textContent=j,t.setAttribute("role","alert"),Xe("inquiry_failed")})}function Qc(e,a){let r=a.querySelector(".hx-h");if(yi(r),a.querySelectorAll("[data-decrypt]").forEach((p,i)=>yl(p,{delay:120+i*900})),requestAnimationFrame(()=>requestAnimationFrame(()=>a.classList.add("tm-on"))),ca())return;let t=0,l=()=>{cancelAnimationFrame(t),t=requestAnimationFrame(()=>{let p=a.getBoundingClientRect(),i=Math.min(1,Math.max(0,-p.top/Math.max(1,p.height)));a.style.setProperty("--sp",i.toFixed(3))})};e.addEventListener("scroll",l,{passive:!0})}var Zc=[[".wd-custom",".wd-custom-t",".wd-custom-t>p",".wd-list>li",".wd-poss>.kicker, .wd-poss>.note"],[".wd-proc",null,null,null,null],[".wd-proof",null,".wd-proof-l",null,".wd-pc"],[".wd-quote",".wd-quote>div:first-child",".wd-quote>div:last-child>p",null,null],[".wd-form",".wd-form-t",".wd-form-t>p:not(.kicker)",null,".wd-form-b, .iq>*"]];function ep(e){if(ca()||!("IntersectionObserver"in window))return;let a=e.querySelector(".wd");if(!a)return;a.classList.add("mo-on");let r=(d,c)=>setTimeout(()=>{d.classList.remove("mo-pre","mo-in","mo-row"),d.style.removeProperty("--md")},c),t=(d,c)=>{d.classList.add("mo-pre"),d.style.setProperty("--md",`${Math.round(c)}ms`)},l=(d,c=1500)=>{d.classList.add("mo-in"),r(d,c+(parseFloat(d.style.getPropertyValue("--md"))||0))},p=new IntersectionObserver(d=>d.forEach(c=>{c.isIntersecting&&(p.unobserve(c.target),c.target.__mo?.())}),{threshold:.15,rootMargin:"0px 0px -8% 0px"}),i=(d,c)=>{d.__mo=c,p.observe(d)};for(let[d,c,f,g,b]of Zc){let E=e.querySelector(d);if(!E)continue;let Y=c?E.querySelector(c):E,s=Y.querySelector(":scope>.kicker"),$=Y.querySelector(":scope>h2"),v=$?yi($):[],z=f?[...E.querySelectorAll(f)]:[];s&&t(s,0),$&&($.classList.add("mo-h"),$.style.setProperty("--d","180ms"));let N=180+Math.min(v.length,9)*70+260;z.forEach((F,_)=>t(F,N+_*120));let j=b?[...E.querySelectorAll(b)]:[];if(j.forEach((F,_)=>t(F,(z.length?N+140:220)+Math.min(_,8)*95)),i(Y,()=>{s&&l(s),$&&($.classList.add("tm-on"),setTimeout(()=>{$.classList.remove("mo-h")},N+1200)),z.forEach(F=>l(F)),j.length&&Y===E&&j.forEach(F=>l(F,1700))}),j.length&&Y!==E){let F=j[0].closest(".wd-poss, .wd-form-b")??j[0];i(F,()=>j.forEach(_=>l(_,1700)))}g&&E.querySelectorAll(g).forEach(F=>{F.classList.add("mo-row"),t(F,0),i(F,()=>l(F,1300))})}tp(e),ap(e)}function tp(e){matchMedia("(hover:hover) and (pointer:fine)").matches&&e.querySelectorAll(".wd-pc").forEach(a=>{let r=0,t=.5,l=.5,p=()=>{r=0,a.style.setProperty("--tx",(t-.5).toFixed(3)),a.style.setProperty("--ty",(l-.5).toFixed(3))};a.addEventListener("pointermove",i=>{if(i.pointerType!=="mouse")return;let d=a.getBoundingClientRect();t=(i.clientX-d.left)/d.width,l=(i.clientY-d.top)/d.height,a.classList.add("mo-tilt"),r||(r=requestAnimationFrame(p))}),a.addEventListener("pointerleave",()=>{cancelAnimationFrame(r),r=0,a.classList.remove("mo-tilt"),a.style.removeProperty("--tx"),a.style.removeProperty("--ty")})})}function ap(e){matchMedia("(hover:hover) and (pointer:fine)").matches&&e.querySelectorAll(".wd .acts .gb.primary").forEach(a=>{let r=0,t=0,l=0,p=()=>{r=0,a.style.setProperty("--mx",`${t.toFixed(1)}px`),a.style.setProperty("--my",`${l.toFixed(1)}px`)};a.addEventListener("pointermove",i=>{let d=a.getBoundingClientRect();t=((i.clientX-d.left)/d.width-.5)*8,l=((i.clientY-d.top)/d.height-.5)*6,r||(r=requestAnimationFrame(p))}),a.addEventListener("pointerleave",()=>{cancelAnimationFrame(r),r=0,a.style.removeProperty("--mx"),a.style.removeProperty("--my")})})}function rp(e){let a=[...e.querySelectorAll(".wd-step")],r=e.querySelector(".wd-path"),t=e.querySelector(".wd-steps-w"),l=0,p=()=>{let E=getComputedStyle(e.querySelector(".wd-steps")).gridTemplateColumns.split(" ").length===1,Y=e.querySelector(".wd-steps"),s=N=>{let j=N.querySelector(".wd-bead");return[Y.offsetLeft+N.offsetLeft+j.offsetLeft,Y.offsetTop+N.offsetTop+j.offsetTop]},$=a.map(s),v=$.map(N=>N[E?1:0]),z=v[v.length-1]-v[0];r.style.left=`${$[0][0]+9}px`,r.style.top=`${$[0][1]+9}px`,r.style.setProperty("--len",`${z}px`),r.style.setProperty("--to",String(z?(v[l]-v[0])/z:0))},i=E=>{l=E,a.forEach((Y,s)=>{Y.classList.toggle("on",s===E),Y.classList.toggle("past",s<E),s===E?Y.setAttribute("aria-current","step"):Y.removeAttribute("aria-current")}),p(),ca()||(r.classList.remove("glint"),r.offsetWidth,r.classList.add("glint"))};a.forEach((E,Y)=>{E.addEventListener("pointerenter",s=>{s.pointerType==="mouse"&&e.classList.contains("in")&&i(Y)}),E.addEventListener("focus",()=>i(Y)),E.addEventListener("click",()=>i(Y))}),new ResizeObserver(()=>p()).observe(t);let c=e.closest(".lo")||window,f=0,g=()=>{if(f=0,!e.isConnected){c.removeEventListener("scroll",b);return}if(!e.classList.contains("in")||getComputedStyle(e.querySelector(".wd-steps")).gridTemplateColumns.split(" ").length!==1)return;let E=innerHeight*.55,Y=0;a.forEach((s,$)=>{s.querySelector(".wd-bead").getBoundingClientRect().top<E&&(Y=$)}),Y!==l&&i(Y)},b=()=>{f||(f=requestAnimationFrame(g))};if(c.addEventListener("scroll",b,{passive:!0}),ca()){e.classList.add("in"),i(0);return}e.classList.add("pre"),wi(e,()=>{e.classList.add("in"),setTimeout(()=>i(0),1100)},{ratio:.25})}function Ll(e,a,r={}){let t=El();e.innerHTML=`
    <article class="wd">
      <section class="wd-hero hx" aria-labelledby="wd-h">
        <p class="kicker hx-k"><span data-decrypt>Web Design</span></p>
        <h1 id="wd-h" class="hx-h"><span class="hx-l hx-a">A website</span> <span class="hx-l hx-b">that feels like</span> <span class="hx-l hx-c"><em>yours.</em></span></h1>
        <p class="hx-note" aria-hidden="true"><span data-decrypt>Designed &amp; developed</span><span data-decrypt>one project at a time</span></p>
        <div class="hx-foot">
          <p class="lede">Your ideas, your vision, your identity. I design and develop custom websites, built around what makes your project different.</p>
          <div class="acts"><button class="gb primary" type="button" data-to-form>Start a Project</button><a class="tl" href="#wd-proof" data-to-proof>See what I build <span aria-hidden="true">\u2192</span></a></div>
        </div>
      </section>

      <section class="wd-custom" aria-labelledby="wd-c">
        <div class="wd-custom-t">
          <p class="kicker">Custom</p>
          <h2 id="wd-c">Not just a template. Something entirely yours.</h2>
          <p>The templates on this site are ready to explore. But you don\u2019t have to start from one: I can design a website around you \u2014 your content, your products, your brand, the interactions you imagine and what the site needs to do.</p>
          <p>Both sides are part of the work: the visual design, and the development that makes it real, responsive and ready to use.</p>
        </div>
        <div class="wd-poss"><p class="kicker">What it can include</p>
          <ul class="wd-list">${Yc.map(([p,i])=>`<li><b>${p}</b><span>${i}</span></li>`).join("")}</ul>
          <p class="note">Every project is different; what is included is agreed together, one project at a time.</p></div>
      </section>

      <section class="wd-proc" aria-labelledby="wd-p">
        <p class="kicker">Working together</p><h2 id="wd-p">From an idea to a finished website.</h2>
        <div class="wd-steps-w"><span class="wd-path" aria-hidden="true"><i></i></span><ol class="wd-steps">${Uc.map(([p,i],d)=>`<li class="wd-step" tabindex="0" style="--i:${d}"><span class="wd-bead" aria-hidden="true"></span><span class="wd-n">${String(d+1).padStart(2,"0")}</span><h3>${p}</h3><p>${i}</p></li>`).join("")}</ol></div>
      </section>

      <section class="wd-proof" id="wd-proof" aria-labelledby="wd-pr">
        <p class="kicker">Made here</p><h2 id="wd-pr">The work speaks in materials.</h2>
        <p class="wd-proof-l">Every piece and template on this site \u2014 the interactive objects, the complete websites, the way each one answers your hand \u2014 was designed and built by me, from the first sketch to the last line of code. It is the clearest description of the custom websites I make for others: try them.</p>
        <div class="wd-proof-g">
          <a class="wd-pc glass" href="#/products"><span class="wd-pc-k">Pieces</span><b>Products</b><span>Interactive pieces for websites \u2014 glass, light, motion and sound \u2014 each one live on its own page.</span><i>Explore \u2192</i></a>
          <a class="wd-pc glass" href="#/templates"><span class="wd-pc-k">Composition</span><b>Templates</b><span>Complete websites, from a skincare brand to an online shop, each with a live preview on desktop and phone.</span><i>Browse \u2192</i></a>
          <a class="wd-pc glass" href="#/studio"><span class="wd-pc-k">Tool</span><b>Studio</b><span>A space to customise a piece \u2014 its light, material and movement \u2014 and export your own version.</span><i>Coming soon \u2192</i></a>
        </div>
      </section>

      <section class="wd-quote" aria-labelledby="wd-q">
        <div><p class="kicker">Investment</p><h2 id="wd-q">Quoted for each project.</h2></div>
        <div><p>There are no fixed packages: a one-page invitation and an online store are different projects. After a first conversation about what the site needs to do, its pages and your timing, you receive a quote for that project.</p>
          <p class="note">Mentioning a budget in the form is optional, and helps shape the proposal.</p></div>
      </section>

      <section class="wd-form" id="wd-inquiry" aria-labelledby="wd-f" tabindex="-1">
        <div class="wd-form-t"><p class="kicker">Start a project</p><h2 id="wd-f">Tell me what you\u2019re imagining.</h2>
          <p>Have something in mind? Tell me about your idea, the kind of website you\u2019d love to create, and anything that inspires you.</p>
          <p class="note">Four things are needed; everything else is optional. I read every message personally.</p>
          ${Wi?'<p class="note">Prefer email? Write to <a href="mailto:hello@thelightorb.com">hello@thelightorb.com</a>.</p>':'<p class="iq-pending" role="note"><b>Sending is being connected.</b> Until it is confirmed, the form only says \u201Csent\u201D when the message has really been delivered. You can also write directly to <a href="mailto:hello@thelightorb.com">hello@thelightorb.com</a>.</p>'}</div>
        <div class="wd-form-b glass">${Xc(t)}</div>
      </section>
    </article>${a.footer()}`;let l=(p=!0)=>{let i=e.querySelector("#wd-inquiry"),d=matchMedia("(pointer:coarse)").matches,c=p&&!d&&!ca();e.scrollTo({top:e.scrollTop+i.getBoundingClientRect().top-96,behavior:c?"smooth":"instant"}),setTimeout(()=>{i.isConnected&&i.querySelector("[name=name]")?.focus({preventScroll:!d})},c?600:0)};e.querySelector("[data-to-proof]")?.addEventListener("click",p=>{p.preventDefault();let i=e.querySelector("#wd-proof");e.scrollTo({top:e.scrollTop+i.getBoundingClientRect().top-96,behavior:ca()?"auto":"smooth"})}),e.querySelector("[data-to-form]").addEventListener("click",()=>{a.audio?.sfx("select"),Xe("inquiry_start"),l()}),Jc(e,a),Qc(e,e.querySelector(".hx")),rp(e.querySelector(".wd-proc")),ep(e),r.to==="inquiry"&&requestAnimationFrame(()=>requestAnimationFrame(()=>l(!1)))}var qo=[[{t:"text",s:"Hi there,"}],[{t:"text",s:"I\u2019m Carla, a web designer and developer creating digital experiences that go beyond traditional layouts."}],[{t:"text",s:"I\u2019m drawn to design, movement, materials and interaction \u2014 to the way they can change how a website feels in your hands."}],[{t:"text",s:"The Light Orb is my creative digital design studio, where I develop my own ideas: the digital pieces in "},{t:"a",s:"Products",href:"#/products"},{t:"text",s:", and the interactive "},{t:"a",s:"Templates",href:"#/templates"},{t:"text",s:"."}],[{t:"text",s:"I also design and build custom websites for people and brands who want something that feels genuinely their own."}],[{t:"text",s:"\u2014 Carla"}]].map(e=>({runs:e,text:e.map(a=>a.s).join(""),html:e.map(a=>a.t==="a"?`<a href="${a.href}">${Ea(a.s)}</a>`:Ea(a.s)).join("")})),Si=!1;function Tl(e,a){let r="";try{r=new Intl.DateTimeFormat("en-GB",{timeZone:"Europe/Lisbon",hour:"2-digit",minute:"2-digit"}).format(new Date)}catch{}e.innerHTML=`
    <article class="ab nt">
      <aside class="nt-meta" aria-label="About the author">
        <p class="nt-k">A note from</p>
        <p class="nt-name">Carla Tres</p>
        <p>Lisbon, Portugal</p>
        <p>Creative Web Designer &amp; Developer</p>
        ${r?`<p class="nt-time"><span class="nt-dot" aria-hidden="true"></span>${r} in Lisbon</p>`:""}
      </aside>
      <div class="nt-main">
        <p class="kicker">About</p>
        <h1>Behind the work.</h1>
        <div class="nt-body" data-note></div>
        <button class="tl nt-skip" type="button" data-skip>Read it all now</button>
        <div class="acts nt-acts"><a class="gb primary" href="#/design?to=inquiry">Let\u2019s Create Something</a><a class="tl" href="#/design">About Web Design <span aria-hidden="true">\u2192</span></a></div>
      </div>
    </article>${a.footer()}`;let t=e.querySelector(".nt"),l=e.querySelector("[data-note]"),p=e.querySelector("[data-skip]"),i=()=>{p.hidden=!0,t.classList.add("acts-in"),l.querySelectorAll(".tm-live a").forEach(g=>g.removeAttribute("tabindex"))};if(Si||ca()){Mo(l,qo.map(g=>({...g})),{}).skip(),l.querySelector(".tm-caret")?.remove(),i();return}l.innerHTML=`<div class="tm-sr">${qo.map(g=>`<p>${g.html.replace(/<a /g,'<a tabindex="-1" ')}</p>`).join("")}</div>`;let d=null,c=wi(l,()=>{Si=!0,d=Mo(l,qo,{onParagraph:g=>{g===2&&t.classList.add("acts-in")},onDone:i})},{ratio:.1});p.addEventListener("click",()=>{if(a.audio?.sfx?.("select"),d){d.skip();return}c(),Si=!0,Mo(l,qo,{onDone:i}).skip()}),l.addEventListener("click",()=>{d&&!l.classList.contains("tm-done")&&d.skip()});let f=g=>{if(!t.isConnected){removeEventListener("keydown",f);return}d&&!l.classList.contains("tm-done")&&!g.metaKey&&!g.ctrlKey&&d.skip()};addEventListener("keydown",f)}var Ml='<span class="wdm" aria-hidden="true"><span class="wdm-l">wd</span><em>Web Design</em></span>';if(typeof document<"u"&&!ca()){let e=0,a=null;document.addEventListener("pointermove",r=>{if(r.pointerType!=="mouse")return;let t=r.target.closest?.(".dg-design");if(!t){a&&(a.style.removeProperty("--mx"),a.style.removeProperty("--my"),a=null);return}a=t,cancelAnimationFrame(e),e=requestAnimationFrame(()=>{let l=t.getBoundingClientRect();t.style.setProperty("--mx",((r.clientX-l.left)/l.width-.5).toFixed(3)),t.style.setProperty("--my",((r.clientY-l.top)/l.height-.5).toFixed(3))})},{passive:!0})}var ql=`
/* \u2500\u2500 Web Design \xB7 About (2026-10-21) \u2014 same tokens, glass and type as the rest \u2500\u2500 */
.wd,.ab{padding:110px clamp(16px,4vw,56px) 40px;max-width:1240px;margin:0 auto}
.wd h1,.ab h1{margin:0 0 18px;font:200 clamp(34px,4vw,54px)/1.06 var(--font);letter-spacing:-.025em}
.wd h2{margin:0 0 16px;font:250 clamp(25px,2.4vw,34px)/1.15 var(--font);letter-spacing:-.015em;max-width:24ch}
.wd p,.ab p{line-height:1.6}
.wd .acts,.ab .acts{display:flex;flex-wrap:wrap;align-items:center;gap:14px 22px;margin-top:26px}
.wd .tl:hover,.ab .tl:hover{color:var(--ink)}
.wd section{margin-bottom:clamp(90px,11vw,150px)}
/* hero (V2): the headline is the visual \u2014 no mockup. Twelve columns, asymmetric. */
.hx{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));column-gap:clamp(12px,2vw,28px);align-content:center;min-height:min(780px,calc(100svh - 130px))}
.hx-k{grid-column:1/-1;margin:0 0 clamp(18px,3vh,34px)}
.wd .hx-h{grid-column:1/-1;margin:0;font:200 clamp(38px,8.4vw,132px)/.96 var(--font);letter-spacing:-.048em;color:var(--ink)}
.hx-l{display:block;will-change:translate}
.hx-a{translate:calc(var(--sp,0) * -36px) 0}
.hx-b{padding-left:17%;translate:calc(var(--sp,0) * 64px) 0;transform:translateX(-2.2vw);transition:transform 1.5s cubic-bezier(.2,.7,.1,1) .75s}
.hx-c{text-align:right;translate:calc(var(--sp,0) * -20px) calc(var(--sp,0) * -26px)}
.hx-c em{display:inline-block;font-style:normal;font-weight:300;transform-origin:70% 80%;transform:scale(.9);letter-spacing:.01em;
  transition:transform 1.7s cubic-bezier(.16,.8,.12,1) 1s,letter-spacing 1.7s cubic-bezier(.16,.8,.12,1) 1s}
.hx-c .tm-i{--d:260ms}
.tm-on .hx-b{transform:none}.tm-on .hx-c em{transform:none;letter-spacing:-.05em}
.hx-note{grid-column:1/span 4;align-self:start;display:grid;gap:4px;margin:clamp(26px,5vh,54px) 0 0;padding-top:14px;position:relative;font:500 11px/1.4 var(--font);letter-spacing:.14em;text-transform:uppercase;color:var(--faint)}
.hx-note::before{content:"";position:absolute;top:0;left:0;width:56px;height:1px;background:var(--ink);opacity:.4;transform-origin:left;transform:scaleX(0);transition:transform 1.2s cubic-bezier(.2,.7,.1,1) 1.1s}
.tm-on .hx-note::before{transform:none}
.hx-foot{grid-column:7/-1;margin-top:clamp(26px,5vh,54px);opacity:0;transform:translateY(10px);transition:opacity 1s ease 1.35s,transform 1.2s cubic-bezier(.2,.7,.1,1) 1.35s}
.tm-on .hx-foot{opacity:1;transform:none}
.hx-foot .lede{max-width:40ch;margin:0;color:var(--muted);font-size:clamp(15.5px,1.2vw,17.5px)}
.hx-foot .acts{transition-delay:1.6s}
/* custom: text and an index of possibilities */
.wd-custom{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:clamp(28px,6vw,90px);align-items:start}
.wd-custom-t p{max-width:48ch;color:var(--muted)}
.wd-list{list-style:none;margin:0;padding:0;border-top:1px solid var(--line)}
.wd-list li{display:grid;grid-template-columns:minmax(120px,.8fr) 1.4fr;gap:16px;padding:14px 0;border-bottom:1px solid var(--line);font-size:14.5px;transition:padding .35s var(--ease)}
.wd-list b{font-weight:500}.wd-list span{color:var(--muted);line-height:1.5}
.wd-list li:hover{padding-left:8px}
/* process (V2): a path that is walked \u2014 the line draws to the active point */
.wd-steps-w{position:relative;margin-top:44px}
.wd-steps{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:28px;position:relative}
.wd-path{position:absolute;left:9px;top:9px;height:1px;width:var(--len,0px);background:var(--line);transform-origin:0 0;transform:scaleX(0);transition:transform 1.3s cubic-bezier(.3,.6,.1,1) .35s}
.wd-path i{position:absolute;inset:0;background:var(--ink);opacity:.55;transform-origin:0 0;transform:scaleX(var(--to,0));transition:transform 1.1s cubic-bezier(.3,.6,.1,1);overflow:hidden}
.wd-path i::after{content:"";position:absolute;top:-1px;bottom:-1px;width:80px;left:-80px;background:linear-gradient(90deg,transparent,#fff,transparent);opacity:0}
.wd-path.glint i::after{animation:wd-glint 1.1s cubic-bezier(.4,0,.2,1)}
@keyframes wd-glint{0%{left:-80px;opacity:0}20%{opacity:.9}100%{left:100%;opacity:0}}
.wd-proc.in .wd-path,.wd-proc:not(.pre) .wd-path{transform:none}
.wd-step{position:relative;padding-top:38px;outline:none;cursor:default;-webkit-tap-highlight-color:transparent}
.wd-bead{position:absolute;left:0;top:0;width:19px;height:19px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff,#e9ebe9 55%,#cdd1ce);box-shadow:inset 0 1px 1px #fff,0 0 0 1px rgba(38,40,39,.1),0 4px 10px -4px rgba(38,40,39,.3);transition:transform .7s cubic-bezier(.2,.8,.2,1),box-shadow .7s ease,background .7s ease}
.wd-bead::after{content:"";position:absolute;inset:3px 5px auto 4px;height:5px;border-radius:50%;background:linear-gradient(180deg,rgba(255,255,255,.95),rgba(255,255,255,0));opacity:.6;transition:transform .7s cubic-bezier(.2,.8,.2,1),opacity .7s}
.wd-step.past .wd-bead{background:radial-gradient(circle at 35% 30%,#fff,#dfe2df 60%,#c4c8c5)}
.wd-step.on .wd-bead{transform:scale(1.22);box-shadow:inset 0 1px 1px #fff,inset 0 -3px 5px rgba(140,146,142,.35),0 0 0 1px rgba(38,40,39,.16),0 0 22px 3px rgba(255,255,255,.95),0 8px 16px -6px rgba(38,40,39,.35)}
.wd-step.on .wd-bead::after{transform:translate(2px,1px);opacity:1}
.wd-step:focus-visible .wd-bead{outline:2px solid var(--ink);outline-offset:4px}
.wd-n{display:inline-block;font:500 12px/1 var(--mono);color:var(--faint);letter-spacing:.04em;transform-origin:0 100%;transition:color .5s,transform .7s cubic-bezier(.2,.8,.2,1)}
.wd-step.on .wd-n{color:var(--ink);transform:scale(1.25)}
.wd-step h3{margin:12px 0 8px;font:350 18px/1.25 var(--font);transition:font-weight .5s}
.wd-step.on h3{font-weight:450}
.wd-step p{margin:0;font-size:14.5px;color:var(--muted);max-width:30ch;transition:color .5s}
.wd-step.on p{color:var(--ink)}
/* entrance: label, headline, line, then each step */
.wd-proc.pre .wd-step{opacity:0;transform:translateY(12px)}
.wd-proc .wd-step{transition:opacity .9s ease,transform 1s cubic-bezier(.2,.7,.1,1)}
.wd-proc .wd-step{transition-delay:calc(.75s + var(--i) * .2s)}
.wd-proc.in .wd-step{opacity:1;transform:none}
/* a quiet pointer to the work already here */
/* inquiry */
.wd-form{display:grid;grid-template-columns:minmax(0,.75fr) minmax(0,1.25fr);gap:clamp(24px,5vw,70px);align-items:start;outline:none}
.wd-form-t{position:sticky;top:110px}.wd-form-t>p:not(.kicker):not(.note){color:var(--muted);max-width:38ch}
.wd-form-b{padding:clamp(20px,3vw,36px);border-radius:26px}
.iq{display:grid;gap:22px;position:relative;z-index:1}
.iq-row2{display:grid;grid-template-columns:1fr 1fr;gap:16px}
.iq .fl>span:first-child,.iq legend{font:500 13.5px/1.3 var(--font);color:var(--ink)}
.iq .gi{width:100%;box-sizing:border-box;font-size:15px;transition:box-shadow .2s var(--ease),background .2s}
.iq textarea.gi{height:auto;min-height:96px;padding:12px 14px;line-height:1.55;resize:vertical}
.iq .iq-ta{min-height:170px}
.iq .gi:focus{outline:none;box-shadow:inset 0 0 0 1.5px var(--ink),0 0 0 5px rgba(38,40,39,.06)}
.iq .gi[aria-invalid]{box-shadow:inset 0 0 0 1.5px #9b4a3f}
.iq-set{border:0;margin:0;padding:0;min-width:0}.iq-set legend{padding:0;margin-bottom:10px}
.iq-set[aria-invalid] .ch span{box-shadow:inset 0 0 0 1px rgba(155,74,63,.55)}
.chs{display:flex;flex-wrap:wrap;gap:8px}
.ch{position:relative;cursor:pointer}
.ch input{position:absolute;opacity:0;inset:0;margin:0;cursor:pointer}
.ch span{display:inline-flex;align-items:center;min-height:36px;padding:0 14px;border-radius:999px;font-size:13.5px;color:var(--muted);background:rgba(255,255,255,.5);box-shadow:inset 0 0 0 1px rgba(38,40,39,.12);transition:background .2s,color .2s,box-shadow .2s}
.ch:hover span{color:var(--ink);box-shadow:inset 0 0 0 1px rgba(38,40,39,.24)}
.ch input:checked+span{color:var(--ink);background:linear-gradient(180deg,#fff,#f1f2f0);box-shadow:inset 0 0 0 1.5px var(--ink),inset 0 2px 1px #fff,0 4px 10px -7px rgba(38,40,39,.4)}
.ch input:focus-visible+span{outline:2px solid var(--ink);outline-offset:3px}
.err{font-style:normal;font-size:12.5px;color:#9b4a3f;min-height:0}.err:empty{display:none}
.iq-meta{display:flex;justify-content:space-between;gap:10px}.iq-meta small{margin-left:auto;font-size:12px;color:var(--faint)}
.iq-more{border-top:1px solid var(--line);padding-top:16px}
.iq-more summary{cursor:pointer;list-style:none;display:flex;flex-wrap:wrap;align-items:baseline;gap:6px 12px;font:500 14px/1.3 var(--font)}
.iq-more summary::-webkit-details-marker{display:none}
.iq-more summary::before{content:"+";display:inline-grid;place-items:center;width:22px;height:22px;border-radius:50%;box-shadow:inset 0 0 0 1px rgba(38,40,39,.2);font-weight:300;transition:transform .35s var(--ease)}
.iq-more[open] summary::before{transform:rotate(45deg)}
.iq-more summary small{font-weight:400;color:var(--faint);font-size:12.5px}
.iq-more summary:focus-visible{outline:2px solid var(--ink);outline-offset:4px;border-radius:6px}
.iq-more-b{display:grid;gap:22px;padding-top:20px}
.iq-more[open] .iq-more-b{animation:iqin .45s var(--ease)}
@keyframes iqin{from{opacity:0;transform:translateY(-6px)}}
.iq-hp{position:absolute;left:-9999px;width:1px;height:1px;overflow:hidden}
.iq-send{display:flex;flex-wrap:wrap;align-items:center;gap:12px 18px}
.iq-status{margin:0;font-size:13.5px;color:var(--muted);flex:1;min-width:200px}
.iq-status[role=alert]{color:#9b4a3f}
.iq-done{padding:clamp(8px,2vw,20px);border-radius:24px;text-align:left;outline:none}
.iq-done h3{margin:0 0 8px;font:250 26px/1.2 var(--font)}.iq-done p{color:var(--muted);margin:0}
.iq-done-orb{display:block;width:44px;height:44px;margin-bottom:20px;border-radius:50%;background:radial-gradient(circle at 40% 64%,#fff 0 14%,transparent 46%),radial-gradient(circle at 35% 28%,#fff,#dfe2df 55%,#bfc3c0);box-shadow:inset 0 -4px 8px rgba(120,126,122,.3),0 0 30px 6px rgba(255,255,255,.8);animation:iqglow 2.8s var(--ease) infinite alternate}
@keyframes iqglow{to{box-shadow:inset 0 -4px 8px rgba(120,126,122,.3),0 0 44px 12px rgba(255,255,255,.95)}}
/* about (V2): a note written live \u2014 metadata, a thin rule, the writing */
.nt{display:grid;grid-template-columns:minmax(150px,220px) minmax(0,1fr);gap:clamp(24px,5vw,80px);align-items:start;min-height:calc(100svh - 220px);padding-top:clamp(120px,18vh,180px)}
.nt-meta{position:sticky;top:120px;font-size:13px;color:var(--muted);padding-top:6px}
.nt-meta p{margin:0 0 3px;line-height:1.45}
.nt-k{font:500 10.5px/1 var(--font)!important;letter-spacing:.16em;text-transform:uppercase;color:var(--faint);margin-bottom:14px!important}
.nt-name{font-size:15px;color:var(--ink)}
.nt-time{margin-top:18px!important;font-variant-numeric:tabular-nums;color:var(--faint);display:flex;align-items:center;gap:8px}
.nt-dot{width:5px;height:5px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff,#bfc3c0);box-shadow:0 0 0 1px rgba(38,40,39,.12)}
.nt-main{border-left:1px solid var(--line);padding-left:clamp(22px,4vw,64px);max-width:64ch}
.nt-main h1{margin-bottom:clamp(26px,4vh,40px)}
.nt-body{position:relative;display:grid}
.nt-body .tm-live,.nt-body .tm-ghost{grid-area:1/1}
.tm-ghost{visibility:hidden}
.nt-body p{margin:0 0 .85em;font:300 clamp(17.5px,1.45vw,21px)/1.62 var(--font);color:var(--ink);letter-spacing:-.003em}
.nt-body p:first-child{margin-bottom:.6em}
.nt-body .tm-ghost p:last-child,.nt-body.tm-done p:last-child{color:var(--muted);margin:1.1em 0 0}
.nt-body a{color:inherit;text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:4px;text-decoration-color:var(--line)}
.nt-body a:hover{text-decoration-color:currentColor}
.nt-skip{margin-top:14px;font-size:12.5px;color:var(--faint)}
.nt-acts{transition:opacity .9s ease,translate 1s cubic-bezier(.2,.7,.1,1)}
.nt:not(.acts-in) .nt-acts:not(:focus-within){opacity:0;translate:0 8px}
/* home: the Web Design card's glimpse, and what Products holds */
.dg-design{background:radial-gradient(80% 60% at 50% 42%,#fff,#e7e9e7)}
.wdm{position:relative;display:grid;place-items:center;width:100%;height:100%;container-type:inline-size}
.wdm-l{font:100 clamp(64px,44cqi,190px)/1 var(--font);letter-spacing:-.05em;color:#262827;padding-bottom:.08em}
.wdm em{position:absolute;left:10%;bottom:8%;font:500 10px/1 var(--font);letter-spacing:.18em;text-transform:uppercase;font-style:normal;color:var(--faint);opacity:0;transition:opacity .8s .3s}
:is(.dg-c,.arc-c):is(.on,:hover,:focus-visible) .wdm em,.arc-c[aria-current=true] .wdm em{opacity:1}
.sel-more{margin:8px auto 0;text-align:center;font-size:13px;color:var(--faint);display:flex;justify-content:center;flex-wrap:wrap;gap:4px 10px}
.sel-more a{color:var(--muted);text-decoration:none}.sel-more a:hover{color:var(--ink);text-decoration:underline;text-underline-offset:3px}
/* inside Products: a quiet row above the page title */
.ptabs{display:flex;gap:18px;margin:0 0 14px;font-size:13px}
.ptabs a{color:var(--faint);text-decoration:none;padding:4px 0;border-bottom:1px solid transparent}
.ptabs a:hover{color:var(--ink)}.ptabs a[aria-current]{color:var(--ink);border-bottom-color:currentColor}
/* header: the Products menu */
.nv-g{position:relative;display:flex;align-items:center}
.nv-g>a{padding-right:4px!important}
.nv-x{display:grid;place-items:center;width:22px;height:30px;padding:0;border:0;background:none;color:var(--muted);cursor:pointer;border-radius:6px}
.nv-x svg{width:13px;height:13px;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round;transition:transform .3s var(--ease)}
.nv-g.open .nv-x svg{transform:rotate(180deg)}.nv-x:hover{color:var(--ink)}.nv-x:focus-visible{outline:2px solid var(--ink);outline-offset:1px}
.nv-p{left:0;right:auto;top:44px;width:260px;padding:8px;gap:2px;transform-origin:30px 0;z-index:40}
.nv-p a{display:grid;gap:3px;padding:10px 12px;border-radius:12px;text-decoration:none;color:var(--ink)}
.nv-p a b{font:500 14px/1.2 var(--font)}.nv-p a small{font-size:12.5px;color:var(--muted);line-height:1.35}
.nv-p a:hover,.nv-p a:focus-visible{background:rgba(38,40,39,.05);outline:none}
.nv-p a[aria-current]{box-shadow:inset 0 0 0 1px rgba(38,40,39,.14)}
body[data-route=studio] .nv-x{color:var(--dark-muted)}
body[data-route=studio] .nv-p{background:rgba(20,22,21,.92);color:var(--dark-ink)}
body[data-route=studio] .nv-p a{color:var(--dark-ink)}body[data-route=studio] .nv-p a small{color:var(--dark-muted)}
/* dark theme */
html[data-theme=dark] .iq-done-orb,html[data-theme=dark] .wd-bead{background:radial-gradient(circle at 42% 64%,rgba(255,255,255,.9) 0 12%,transparent 46%),radial-gradient(circle at 35% 28%,rgba(255,255,255,.5),rgba(255,255,255,.08) 55%,rgba(230,220,200,.12));box-shadow:inset 0 1px 1px rgba(255,255,255,.35),inset 0 0 0 1px rgba(255,255,255,.12),0 10px 24px -10px rgba(0,0,0,.9)}
html[data-theme=dark] .ch span{background:rgba(255,255,255,.04);box-shadow:inset 0 0 0 1px rgba(255,255,255,.12)}
html[data-theme=dark] .ch input:checked+span{background:rgba(255,255,255,.12);box-shadow:inset 0 0 0 1.5px var(--ink),inset 0 1px 0 rgba(255,255,255,.2)}
html[data-theme=dark] .iq .gi:focus{box-shadow:inset 0 0 0 1.5px var(--ink),0 0 0 5px rgba(255,255,255,.05)}
html[data-theme=dark] .err,html[data-theme=dark] .iq-status[role=alert]{color:#e0a397}
html[data-theme=dark] .iq .gi[aria-invalid]{box-shadow:inset 0 0 0 1.5px #c98477}
html[data-theme=dark] .nv-p a:hover,html[data-theme=dark] .nv-p a:focus-visible{background:rgba(255,255,255,.06)}
html[data-theme=dark] .dg-design{background:radial-gradient(80% 60% at 50% 45%,#232425,#111213)}
html[data-theme=dark] .wdm-l{color:#eceeeb}
html[data-theme=dark] .wd-path i{background:var(--champagne,#E6DCC8)}html[data-theme=dark] .wd-path i::after{background:linear-gradient(90deg,transparent,rgba(255,255,255,.7),transparent)}
@media (max-width:900px){
  .wd-custom,.wd-form{grid-template-columns:1fr}
  .wd-form-t{position:static}
  .hx-b{padding-left:9%}
  .hx-note{grid-column:1/-1}.hx-foot{grid-column:1/-1}
  /* process: a vertical path */
  .wd-steps{grid-template-columns:1fr;gap:34px;padding-left:40px}
  .wd-path{width:1px;height:var(--len,0px);transform:scaleY(0)}
  .wd-path i{transform:scaleY(var(--to,0))}
  .wd-path i::after{left:-1px;right:-1px;width:auto;top:-80px;height:80px;background:linear-gradient(180deg,transparent,#fff,transparent)}
  .wd-path.glint i::after{animation-name:wd-glint-v}
  .wd-step{padding-top:0}.wd-bead{left:-40px}
  .nt{grid-template-columns:1fr;gap:28px}
  .nt-meta{position:static;display:flex;flex-wrap:wrap;gap:2px 14px;align-items:baseline}
  .nt-meta p{margin:0}.nt-k{flex-basis:100%;margin-bottom:6px!important}.nt-time{margin-top:0!important}
}
@keyframes wd-glint-v{0%{top:-80px;opacity:0}20%{opacity:.9}100%{top:100%;opacity:0}}
@media (max-width:640px){
  .wd,.ab{padding-top:128px}
  .hx{min-height:calc(100svh - 160px)}
  .wd .hx-h{font-size:clamp(36px,11.2vw,64px);letter-spacing:-.04em}
  .hx-b{padding-left:0}
  .nt{padding-top:128px}
  .nt-main{border-left:0;padding-left:0;border-top:1px solid var(--line);padding-top:24px}
  .iq-row2{grid-template-columns:1fr}
  .wd-list li{grid-template-columns:1fr;gap:4px}
  .wd-form-b{padding:18px;border-radius:20px}
  .nv-p{width:min(260px,calc(100vw - 24px))}
}
/* \u2500\u2500 motion system (perf/motion pass 2026-10-28): see bindMotion. Transform/opacity only. \u2500\u2500 */
.wd{--mo-e:cubic-bezier(.2,.75,.15,1);--mo-e2:cubic-bezier(.16,.84,.24,1)}
/* label: the hero note's hairline draws, the label follows it */
.wd.mo-on .kicker.mo-pre{position:relative}
.wd.mo-on .kicker.mo-pre::before{content:"";position:absolute;left:0;top:50%;width:22px;height:1px;background:currentColor;opacity:.5;transform-origin:0 50%;transform:scaleX(0);transition:transform .6s var(--mo-e) var(--md),opacity .5s ease calc(var(--md) + .55s)}
.wd.mo-on .kicker.mo-pre{opacity:0;transform:translateX(-10px);transition:opacity .7s ease calc(var(--md) + .25s),transform .9s var(--mo-e) calc(var(--md) + .25s)}
.wd.mo-on .kicker.mo-pre.mo-in{opacity:1;transform:none}
.wd.mo-on .kicker.mo-pre.mo-in::before{transform:scaleX(1);opacity:0}
/* heading: words through a mask (type-motion), a little faster than the hero */
.wd h2.mo-h .tm-i{transition-duration:.95s;transition-timing-function:var(--mo-e2)}
/* paragraphs, notes, group items: settle up into place */
.wd.mo-on .mo-pre:not(.kicker):not(.mo-row){opacity:0;transform:translateY(16px);transition:opacity .8s ease var(--md),transform 1.1s var(--mo-e) var(--md)}
.wd.mo-on .mo-pre.mo-in:not(.kicker):not(.mo-row){opacity:1;transform:none}
/* service rows: ruled as they are reached, then the text */
.wd.mo-on .wd-list>li.mo-row{position:relative;border-bottom-color:transparent}
.wd.mo-on .wd-list>li.mo-row::after{content:"";position:absolute;left:0;right:0;bottom:-1px;height:1px;background:var(--line);transform-origin:0 50%;transform:scaleX(0);transition:transform .9s var(--mo-e)}
.wd.mo-on .wd-list>li.mo-row>*{opacity:0;transform:translateX(-8px);transition:opacity .6s ease .28s,transform .8s var(--mo-e) .28s}
.wd.mo-on .wd-list>li.mo-row>span{transition-delay:.4s}
.wd.mo-on .wd-list>li.mo-row.mo-in::after{transform:none}
.wd.mo-on .wd-list>li.mo-row.mo-in>*{opacity:1;transform:none}
/* cards: rise with depth, one after another */
.wd-proof-g{perspective:1200px}
.wd.mo-on .wd-pc.mo-pre{opacity:0;transform:translateY(38px) rotateX(9deg) scale(.97);transform-origin:50% 100%;transition:opacity .9s ease var(--md),transform 1.25s var(--mo-e2) var(--md)}
.wd.mo-on .wd-pc.mo-pre.mo-in{opacity:1;transform:none}
/* the backdrop behind these panels is the flat pearl surface: the blur only cost a re-render per moving frame */
.wd .wd-pc.glass,.wd .wd-form-b.glass{-webkit-backdrop-filter:none;backdrop-filter:none}
.wd-pc{position:relative;overflow:hidden;transform-style:preserve-3d}
.wd-pc::after{content:"";position:absolute;width:260px;height:260px;left:calc(50% - 130px);top:calc(50% - 130px);border-radius:50%;pointer-events:none;
  background:radial-gradient(closest-side,rgba(255,255,255,.55),rgba(255,255,255,0));opacity:0;transform:translate(calc(var(--tx,0) * 220px),calc(var(--ty,0) * 160px));transition:opacity .5s ease}
.wd-pc i{display:inline-block;transition:transform .45s var(--mo-e)}
@media (hover:hover) and (pointer:fine){
  .wd-pc.mo-tilt{transform:rotateX(calc(var(--ty,0) * -7deg)) rotateY(calc(var(--tx,0) * 8deg)) translateY(-3px);transition:transform .25s ease-out}
  .wd-pc:not(.mo-tilt){transition:transform .7s var(--mo-e)}
  .wd-pc.mo-tilt::after{opacity:1}
  .wd-pc:hover i,.wd-pc:focus-visible i{transform:translateX(5px)}
}
html[data-theme=dark] .wd-pc::after{background:radial-gradient(closest-side,rgba(255,255,255,.12),rgba(255,255,255,0))}
/* CTA: drawn toward the pointer, gives under a press; arrow links lead */
.wd .acts .gb.primary{translate:var(--mx,0) var(--my,0);transition:translate .5s var(--mo-e),transform .18s ease,box-shadow .3s,background .3s}
.wd .acts .gb.primary:active{transform:scale(.965)}
.wd .tl>span[aria-hidden]{display:inline-block;transition:transform .45s var(--mo-e)}
.wd .tl:hover>span[aria-hidden],.wd .tl:focus-visible>span[aria-hidden]{transform:translateX(5px)}
.wd .gb:focus-visible,.wd .tl:focus-visible,.wd-pc:focus-visible{transition:outline-offset .25s var(--mo-e)}
/* scroll-linked depth, compositor only: the three cards drift at different rates, Investment's
   heading leads its copy. Uses the translate property, so entrances and tilt (transform) are untouched. */
@supports (animation-timeline:view()){
  @media (min-width:821px){
    .wd-pc:nth-child(1){animation:wd-depth-a linear both;animation-timeline:view();animation-range:entry 0% exit 100%}
    .wd-pc:nth-child(3){animation:wd-depth-b linear both;animation-timeline:view();animation-range:entry 0% exit 100%}
    .wd-quote>div:first-child{animation:wd-depth-a linear both;animation-timeline:view();animation-range:entry 0% exit 100%}
  }
  @keyframes wd-depth-a{from{translate:0 22px}to{translate:0 -22px}}
  @keyframes wd-depth-b{from{translate:0 -14px}to{translate:0 14px}}
}
@media (prefers-reduced-motion:reduce){.wd-pc,.wd-pc i,.wd .tl>span[aria-hidden],.wd .acts .gb.primary,.wd-pc:nth-child(n),.wd-quote>div{transition:none;animation:none!important;translate:none!important}.wd-pc::after{display:none}.wd-bead,.wd-bead::after,.wd-n,.wd-path,.wd-path i,.wd-list li,.nv-x svg,.hx-b,.hx-c em,.hx-foot,.hx-note::before,.nt-acts{transition:none}.hx-l{translate:none}.wd-path i::after,.iq-more[open] .iq-more-b,.iq-done-orb{animation:none}}
${wl}
`;var op=[{date:"2026-11-16",items:["Seven products, all on one page: The Orb, Interactive Lens, Orb Slider, Light Orb, Elastic Lettering, Crystal Controls and Talking Orb. Each one can be tried live.","Light Orb: the real light inside the glass, with five controls. Talking Orb: the Orb answers your voice through the microphone.","Each product page shows the code you paste and exactly what you receive. Every piece is sent on request while checkout opens.","Membership: a free account and the Lifetime Pass at its launch price."]},{date:"2026-10-27",items:["Every section, product and template now has its own address, such as thelightorb.com/products/orb, so it can be found and shared.","Opening a link to a product or page goes straight there, without the intro.","Four new interactive Objects in Products: Gel Press, Interactive Lens, Elastic Lettering and Magnetic Stack, coming to early access.","Products can be filtered by category and shown as a grid or large cards.","Bloom listens: with your permission, the Bloom Orb answers your voice through the microphone.","Web Design has a new typographic opening and an interactive look at the process.","Refined glass on buttons, filters and cards, and a dark mode with neutral graphite surfaces.","On phones, the three offers on the welcome take turns on one line.","A new site icon: the O of the wordmark."]},{date:"2026-10-23",items:["BRUNITO, an interactive ecommerce template, can be explored in Templates.","The Light Orb moved to its own address, thelightorb.com."]}],ip=e=>new Date(`${e}T12:00:00Z`).toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric"});function Al(e,a){e.innerHTML=`
    <section class="dest legal">
      <header class="dh"><p class="kicker">Changelog</p><h1>What\u2019s new</h1><p class="dh-l">New pieces and changes to The Light Orb, newest first.</p></header>
      <div class="legal-b">${op.map(r=>`<h2><time datetime="${r.date}">${ip(r.date)}</time></h2><ul>${r.items.map(t=>`<li>${a.esc(t)}</li>`).join("")}</ul>`).join("")}</div>
    </section>${a.footer()}`}var Ei=e=>e.free||e.ask?e.note:`${e.note} ${Vr}`.trim(),pa=(e,a=0,r=1)=>Math.min(r,Math.max(a,e)),Lr=(e,a,r)=>e+(a-e)*r,za=e=>{let a=pa(e);return a*a*(3-2*a)},np=(e,a,r,t,l)=>za((e-a)/(r-a))*(1-za((e-t)/(l-t))),he=e=>String(e).replace(/[&<>"]/g,a=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[a]),rr={get:(e,a)=>{try{return JSON.parse(sessionStorage.getItem(e))??a}catch{return a}},set:(e,a)=>{try{sessionStorage.setItem(e,JSON.stringify(a))}catch{}}},Ke={play:'<svg viewBox="0 0 24 24"><path d="M8 5.5v13l10.5-6.5z" fill="currentColor" stroke="none"/></svg>',pause:'<svg viewBox="0 0 24 24"><path d="M8 5v14M16 5v14"/></svg>',replay:'<svg viewBox="0 0 24 24"><path d="M4 12a8 8 0 1 0 2.4-5.7M4 4v4.5h4.5"/></svg>',prev:'<svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg>',next:'<svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg>',sound:'<svg viewBox="0 0 24 24"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"/></svg>',mute:'<svg viewBox="0 0 24 24"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M16 9.5l5 5M21 9.5l-5 5"/></svg>',moon:'<svg viewBox="0 0 24 24"><path d="M19 14.5A7.5 7.5 0 0 1 9.5 5a7.5 7.5 0 1 0 9.5 9.5z"/></svg>',sun:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3.8"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M5.6 18.4L7 17M17 7l1.4-1.4"/></svg>',user:'<svg viewBox="0 0 24 24"><circle cx="12" cy="8.5" r="3.6"/><path d="M4.5 20c1.4-3.6 4.2-5.4 7.5-5.4s6.1 1.8 7.5 5.4"/></svg>',heart:'<svg viewBox="0 0 24 24"><path d="M12 20s-7.5-4.4-7.5-10A4.3 4.3 0 0 1 12 7.4 4.3 4.3 0 0 1 19.5 10c0 5.6-7.5 10-7.5 10z"/></svg>',back:'<svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg>',check:'<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',down:'<svg viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></svg>',bag:'<svg viewBox="0 0 24 24"><path d="M5.5 8.5h13l-1 11h-11z"/><path d="M9 8.5V7a3 3 0 0 1 6 0v1.5"/></svg>',lock:'<svg viewBox="0 0 24 24"><rect x="5.5" y="10.5" width="13" height="9" rx="2"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"/></svg>',orb:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"/><circle cx="11" cy="15" r="1.6" fill="currentColor" stroke="none"/></svg>'},Li={pieces:"products",materials:"products"},sp=`
.nav-soon{display:inline-block;margin-left:5px;padding:2px 6px 3px;border-radius:999px;font:500 9.5px/1 var(--font);letter-spacing:.06em;text-transform:uppercase;vertical-align:2px;color:var(--muted);box-shadow:inset 0 0 0 1px currentColor;opacity:.75}
.wel-acts{display:flex;flex-wrap:wrap;gap:10px;justify-content:inherit}
@media (max-width:520px){.nav a[data-nav=studio]{position:relative}.nav-soon{position:absolute;top:-3px;right:-6px;margin:0;padding:1px 4px 2px;font-size:7.5px;letter-spacing:.04em}}
.lo-on .skip{display:none}
.pd-studio-soon{margin:14px 0 0;font-size:13.5px;line-height:1.5;color:#a50d2f}.pd-studio-soon a{color:inherit}
/* Studio granate (owner 2026-11-10): one colour, the same in light and dark themes. */
.hd .nav a[data-nav=studio],html[data-theme=dark] .hd .nav a[data-nav=studio]{color:#a50d2f!important;font-weight:500}
.hd .nav a[data-nav=studio]::before{content:"";display:inline-block;width:6px;height:6px;margin-right:7px;vertical-align:2px;border-radius:50%;background:#a50d2f;box-shadow:0 0 0 3px rgba(165,13,47,.14),0 0 10px rgba(165,13,47,.5)}
.hd .nav a[data-nav=studio]:hover,.hd .nav a[data-nav=studio][aria-current],html[data-theme=dark] .hd .nav a[data-nav=studio]:hover{color:#860a26!important}
.hd .nav a[data-nav=studio][aria-current]::after{background:#a50d2f}
.ss .ss-f .sl-f button.gb,html[data-theme=dark] .ss .ss-f .sl-f button.gb{background:#a50d2f!important;color:#fff!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.22),0 8px 20px -10px rgba(165,13,47,.6)!important}
.ss .ss-f .sl-f button.gb:hover{background:#860a26!important}
.ss .ss-f .sl-f input[type=email],html[data-theme=dark] .ss .ss-f .sl-f input[type=email]{color:#a50d2f;caret-color:#a50d2f}
/* New label on a template card (owner 2026-11-11): only the word, in the Studio granate */
.tcard-new{position:absolute;top:20px;right:22px;z-index:3;font:600 10.5px/1 var(--font);letter-spacing:.16em;text-transform:uppercase;color:#a50d2f}`;function Cl(e){document.getElementById("seo-entry")?.remove();try{localStorage.setItem("lo:intro-seen","1")}catch{}let{orb:a,reduced:r}=e,t=Sn();Os(t);let l=document.createElement("style");l.textContent=Rn+Dn+ql+_n+Hn+(/[?&]cx=0\b/.test(location.search)?"":Wn)+Vn+Kn+ns+hl+es+dl+sp,document.documentElement.classList.add("ds2"),document.head.append(l),Nn(),document.documentElement.classList.add("lo-on");let p=ms(e),i=Ti("main","lo");i.setAttribute("aria-label","The Light Orb"),i.tabIndex=-1;let d=Ti("div","lo-top");document.body.append(i,d),d.innerHTML=`
    <header class="hd" data-hd>
      <a class="wm" href="#/" aria-label="The Light Orb \u2014 Home" data-home>${Ur}</a>
      <nav class="nav" aria-label="Main">${Ui.map(o=>o.children?`<div class="nv-g" data-nvg><a href="${o.route}" data-nav="${o.id}" data-top>${o.label}</a><button class="nv-x" type="button" data-nvx aria-expanded="false" aria-controls="nv-${o.id}" aria-label="${o.label}: ${o.children.map(n=>n.label).join(", ")}">${Ke.down}</button>
        <div class="menu pane nv-p" id="nv-${o.id}" data-nvp hidden>${o.children.map(n=>`<a href="${n.route}" data-sub="${n.id}"><b>${n.label}</b><small>${n.line}</small></a>`).join("")}</div></div>`:`<a href="${o.route}" data-nav="${o.id}" data-top${o.soon?` aria-label="${o.label}, coming soon"`:""}>${o.label}${o.soon?'<span class="nav-soon" aria-hidden="true"><i>Soon</i></span>':""}</a>`).join("")}</nav>
      <div class="hd-r">
        <a class="nav-m" href="#/membership" data-nav="membership">Membership</a>
        <div class="snd" data-sndhost></div>
        <div class="thm"><button class="gb gc small" type="button" data-theme-btn aria-pressed="false" aria-label="Dark mode" title="Dark mode">${Ke.moon}</button></div>
        <div class="cartw"${" hidden"}><button class="gb gc small" type="button" data-cartbtn aria-haspopup="dialog" aria-expanded="false" aria-label="Cart">${Ke.bag}<span class="cart-n" data-cartn hidden></span></button>
          <div class="menu pane cart-p" role="dialog" aria-label="Cart" data-cartp hidden></div></div>
        ${Kt?`<div class="acctw"><a class="gb gc small" href="#/account" aria-label="Account" data-nav="account" data-acctbtn aria-haspopup="menu" aria-expanded="false" aria-controls="acct-p">${Ke.user}</a>
          <div class="menu pane acct-p" id="acct-p" role="menu" aria-label="Account" data-acctp hidden></div></div>`:`<a class="gb gc small" href="#/account" aria-label="Account" data-nav="account">${Ke.user}</a>`}
      </div>
    </header>
    <button class="guide-hit" type="button" data-guide aria-label="Talk with the Orb"></button>
    <div class="caption" data-caption aria-live="polite"></div>`,d.querySelectorAll("[data-nvg]").forEach(o=>{let n=o.querySelector("[data-nvx]"),x=o.querySelector("[data-nvp]"),y=0,T=(w,Z)=>{clearTimeout(y),x.hidden!==!w&&(x.hidden=!w,n.setAttribute("aria-expanded",String(w)),o.classList.toggle("open",w),Z&&w&&x.querySelector("a")?.focus())};n.addEventListener("click",()=>{T(x.hidden),t.sfx(x.hidden?"close":"open")}),n.addEventListener("keydown",w=>{w.key==="ArrowDown"&&(w.preventDefault(),T(!0,!0))}),o.addEventListener("pointerenter",w=>{w.pointerType==="mouse"&&T(!0)}),o.addEventListener("pointerleave",w=>{w.pointerType==="mouse"&&(y=setTimeout(()=>T(!1),220))}),o.addEventListener("keydown",w=>{w.key==="Escape"&&!x.hidden&&(T(!1),n.focus())}),x.addEventListener("keydown",w=>{let Z=[...x.querySelectorAll("a")],re=Z.indexOf(document.activeElement);(w.key==="ArrowDown"||w.key==="ArrowUp")&&(w.preventDefault(),Z[(re+(w.key==="ArrowDown"?1:Z.length-1))%Z.length].focus())}),o.addEventListener("focusout",w=>{o.contains(w.relatedTarget)||T(!1)}),document.addEventListener("pointerdown",w=>{o.contains(w.target)||T(!1)}),addEventListener("hashchange",()=>T(!1))});let c=d.querySelector("[data-hd]"),f=d.querySelector("[data-caption]"),g=d.querySelector("[data-guide]"),b=d.querySelector("[data-theme-btn]"),E=()=>{let o=Va()==="dark";b.setAttribute("aria-pressed",String(o)),b.innerHTML=o?Ke.sun:Ke.moon,b.setAttribute("aria-label","Dark mode"),b.title=o?"Switch to light mode":"Switch to dark mode"};E(),b.addEventListener("click",()=>{Jo(Va()==="dark"?"light":"dark"),Xe(`theme_${Va()}`)}),document.addEventListener("lightorb:theme",()=>{E(),ge.name!=="studio"&&(H(),p.reapply())});let Y=_i(d.querySelector("[data-sndhost]"),t.store,{buttonClass:"gb gc small",onToggle:(o,n)=>{Xe(`${o==="voice"?"voice":"sound"}_${n?"on":"off"}`),o==="sfx"&&n&&t.sfx("select")}}),s=0;t.store.on((o,n)=>{n.voice&&!t.voiceOn&&(fe=null,Ie())});let $=()=>{t.voiceOn||t.toggle("voice",!0)},v=0,z=0,N=null,j="a,button,input,select,textarea,summary,[role=slider],[role=tab],.arc-c,.dg-c,.file,.tcard",F="h1,h2,h3,p,li,dt,dd,blockquote,figcaption,label",_=NaN,X=null;function M(){let o=()=>{f.style.top="",f.style.bottom="",f.style.left=""};if(!f.classList.contains("on")){Number.isFinite(_)&&(o(),_=NaN);return}o();let n=f.getBoundingClientRect(),x=n.width,y=n.height,T=8,w=innerWidth,Z=n.top,re=n.left+x/2,O=(c.getBoundingClientRect().bottom||0)+T,ne=(window.visualViewport?.height??innerHeight)-10,Le=Pe=>[...document.querySelectorAll(Pe)].filter(Ze=>Ze!==f&&!f.contains(Ze)&&Ze!==g&&!Ze.closest("[hidden],[inert]")).map(Ze=>Ze.getBoundingClientRect()).filter(Ze=>Ze.width&&Ze.height&&Ze.bottom>O&&Ze.top<ne),P=Le(j),D=Le(F),te=X&&X.vis>.5?[{top:X.y-X.d/2,bottom:X.y+X.d/2,left:X.x-X.d/2,right:X.x+X.d/2}]:[],ye=[...new Set([re,w-x/2-12,x/2+12].map(Pe=>Math.round(Math.min(w-x/2-12,Math.max(x/2+12,Pe)))))],ue=(Pe,Ze)=>{let ea=Pe.filter(pt=>pt.right>Ze-x/2-T&&pt.left<Ze+x/2+T),Oa=pt=>ea.every(Pt=>pt+y+T<=Pt.top||pt-T>=Pt.bottom);return Oa(Z)?Z:[O,ne-y,...ea.flatMap(pt=>[pt.bottom+T,pt.top-T-y])].filter(pt=>pt>=O&&pt+y<=ne&&Oa(pt)).sort((pt,Pt)=>Math.abs(pt-Z)-Math.abs(Pt-Z))[0]},$e=null;for(let Pe of[[...P,...D,...te],[...P,...D],P]){for(let Ze of ye){let ea=ue(Pe,Ze);if(ea!==void 0){$e={x:Ze,y:ea};break}}if($e)break}if(!$e||Math.abs($e.y-Z)<.5&&Math.abs($e.x-re)<.5){_=NaN;return}f.style.top=`${$e.y.toFixed(1)}px`,f.style.bottom="auto",f.style.left=`${$e.x}px`,_=$e.y}let L=0,A=()=>{L||(L=requestAnimationFrame(()=>{L=0,M()}))};new MutationObserver(A).observe(f,{attributes:!0,attributeFilter:["class"],childList:!0,characterData:!0,subtree:!0}),addEventListener("resize",A),window.visualViewport?.addEventListener("resize",A);let W=(()=>{let o=document.createElement("canvas").getContext("2d");return n=>(o.font=getComputedStyle(f).font,o.measureText(n).width)})();function k(o){let n=Math.min(560,innerWidth*.84)-34,x=[],y="";for(let T of String(o).split(/\s+/).filter(Boolean)){let w=y?`${y} ${T}`:T;y&&W(w)>n?(x.push(y),y=T):y=w}return y&&x.push(y),x.length?x:[""]}function q(o,{follow:n=!1}={}){let x=k(o),y=Math.max(1,String(o).length),T=++z,w=performance.now(),Z=Math.max(3200,y*70),re=-1;clearTimeout(v),f.classList.add("on");let O=()=>{if(T!==z)return;let Le=n&&t.playing&&t.state.kind==="guide"&&t.state.clip!=="speech"&&t.position>0?t.position:(performance.now()-w)/Z,P=0,D=0;for(;D<x.length-1&&(P+=x[D].length+1,!(Le*y<P));D++);D!==re&&(re=D,f.textContent=x[D]),Le<1||n&&t.playing&&t.state.kind==="guide"?requestAnimationFrame(O):v=setTimeout(()=>{T===z&&(f.classList.remove("on"),N=null,U())},900)};O()}function U(){let o=t.prefs;i.querySelectorAll("[data-enable]").forEach(x=>{x.hidden=o.master});let n=t.state.clip?.split(".")[0];if(so[n]&&n!=="home"){let x=t.state.kind==="guide"&&["playing","loading"].includes(t.state.status);x&&N!==n?(N=n,q(so[n],{follow:!0})):!x&&N===n&&(N=null,z++,f.classList.remove("on"))}}t.on(U),t.on(()=>{!t.playing&&t.state.status!=="loading"&&document.querySelectorAll("[data-speaking]").forEach(o=>o.removeAttribute("data-speaking"))}),Ls(d,{sfx:o=>t.sfx(o)});let ee=d.querySelector("[data-cartbtn]"),oe=d.querySelector("[data-cartp]"),J=d.querySelector("[data-cartn]");function se(){let o=oa.items();J.hidden=!o.length,J.textContent=o.length,oe.innerHTML=`<p class="kicker">Cart</p>${o.length?`<ul class="cart-l">${o.map(n=>`<li><a href="${n.href}">${he(n.name)}</a><button class="pill" type="button" data-cartrm="${n.id}">Remove</button></li>`).join("")}</ul>`:'<p class="note">Your cart is empty.</p>'}
      ${Da.canCheckout(o)?'<button class="gb primary" type="button" data-checkout>Checkout</button>':'<button class="gb primary" type="button" disabled>Checkout opens soon</button><p class="note">No payment can be taken yet; items stay in this browser.</p>'}`,oe.querySelector("[data-checkout]")?.addEventListener("click",()=>{let n=Da.checkout(oa.items());n&&oa.remove(n)}),oe.querySelectorAll("[data-cartrm]").forEach(n=>n.addEventListener("click",()=>{oa.remove(n.dataset.cartrm),t.sfx("close")}))}oa.on(se),se();let ve=o=>{oe.hidden=!o,ee.setAttribute("aria-expanded",String(o)),t.sfx(o?"open":"close")};ee.addEventListener("click",()=>ve(oe.hidden)),document.addEventListener("pointerdown",o=>{!oe.hidden&&!o.target.closest(".cartw")&&ve(!1)}),document.addEventListener("keydown",o=>{o.key==="Escape"&&!oe.hidden&&(ve(!1),ee.focus())});let be={emission:1,voice:_o.voice},H=()=>{be=uo(a,Yt(_o)),a.setRibbon?.(0)};H();let u=()=>({home:"home",products:"products",templates:"templates",...lr?{studio:"studio"}:{},sound:"sound"})[ge.name],C=()=>matchMedia("(pointer: coarse)").matches&&Math.min(innerWidth,innerHeight)<820,I=o=>{try{return localStorage.getItem(o)}catch{return null}},B=o=>{try{localStorage.setItem(o,"1")}catch{}},R="en",ce=null,ze=document.createElement("style");ze.textContent=`.orb-ask{position:fixed;left:50%;bottom:calc(18px + env(safe-area-inset-bottom,0px));transform:translate(-50%,6px);z-index:30;display:flex;align-items:center;gap:8px;width:min(420px,calc(100vw - 32px));box-sizing:border-box;
  padding:6px 6px 6px 14px;border-radius:999px;background:rgba(255,255,255,.74);-webkit-backdrop-filter:blur(16px);backdrop-filter:blur(16px);box-shadow:inset 0 1px 0 rgba(255,255,255,.9),0 0 0 1px rgba(38,40,39,.08),0 8px 30px rgba(38,40,39,.08);opacity:0;transition:opacity .25s,transform .35s var(--ease)}
.orb-ask.on{opacity:1;transform:translate(-50%,0)}
.orb-ask[hidden]{display:none}
.orb-ask input{flex:1;min-width:0;border:0;background:transparent;font:inherit;font-size:16px;color:var(--ink);outline:none;padding:8px 0}
.orb-ask input::placeholder{color:var(--muted)}
.orb-ask .st{font-size:13px;color:var(--muted);white-space:nowrap}
.orb-ask .st:empty{display:none}
.orb-ask button{flex:none;width:36px;height:36px;border-radius:50%;border:0;background:rgba(38,40,39,.06);color:var(--ink);display:grid;place-items:center;cursor:pointer;padding:0}
.orb-ask button[aria-pressed=true]{background:var(--ink);color:#fff}
.orb-ask button svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}
.orb-ask button[hidden]{display:none}
body[data-route=studio] .orb-ask{background:rgba(30,34,32,.84);box-shadow:0 0 0 1px rgba(255,255,255,.08)}
body[data-route=studio] .orb-ask input{color:var(--dark-ink)}
body.orb-asking .caption{bottom:calc(76px + env(safe-area-inset-bottom,0px))}
@media (pointer:coarse) and (max-width:820px){.caption{font-size:13.5px;line-height:1.35}}`,document.head.append(ze);let Me='<svg viewBox="0 0 24 24"><rect x="9" y="3.5" width="6" height="11" rx="3"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v2.5"/></svg>',xe='<svg viewBox="0 0 24 24"><path d="M5 12h13M13 6.5l5.5 5.5-5.5 5.5"/></svg>',me=Ti("form","orb-ask");me.hidden=!0,me.setAttribute("role","search"),me.setAttribute("aria-label","Ask the Orb"),me.innerHTML=`<span class="st" data-st aria-live="polite"></span><input type="text" data-q placeholder="${R==="es"?"Pregunta a la Orb\u2026":"Ask the Orb\u2026"}" aria-label="Ask the Orb" autocomplete="off" enterkeyhint="send" maxlength="300">
    <button type="button" data-mic aria-label="Speak" aria-pressed="false"${ci?"":" hidden"}>${Me}</button><button type="submit" aria-label="Send">${xe}</button>`,d.append(me);let qe=me.querySelector("[data-st]"),Oe=me.querySelector("[data-q]"),Ve=me.querySelector("[data-mic]");g.setAttribute("aria-label","Talk with the Orb");let bt=!ci,rt=()=>{me.hidden=!1,document.body.classList.add("orb-asking"),requestAnimationFrame(()=>me.classList.add("on"))},Je=()=>{at++,Ge(),me.classList.remove("on"),me.hidden=!0,document.body.classList.remove("orb-asking"),Oe.blur()};function Ge(){if(we){let o=we;we=null,o.abort()}Ve.setAttribute("aria-pressed","false"),qe.textContent=""}function ke(){bt||we||(t.stop(),ce=null,qe.textContent=R==="es"?"Escuchando\u2026":"Listening\u2026",Ve.setAttribute("aria-pressed","true"),we=bs({lang:R==="es"?"es-ES":/^en/i.test(navigator.language)?navigator.language:"en-US",onresult:o=>{qe.textContent="",Oe.value=o},onerror:o=>{we=null,Ve.setAttribute("aria-pressed","false"),qe.textContent="",(o==="not-allowed"||o==="service-not-allowed"||o==="unsupported")&&(Xe("mic_denied"),bt=!0,Ve.hidden=!0,tt(pr("reply.mic",R),"answer"),C()||Oe.focus())},onend:o=>{we&&(we=null,Ve.setAttribute("aria-pressed","false"),qe.textContent="",Oe.value="",o.trim()&&zt(o))}}),we||(Ve.setAttribute("aria-pressed","false"),qe.textContent=""))}Ve.addEventListener("click",()=>{we?Ge():ke()}),Oe.addEventListener("input",()=>{we&&Ge()}),me.addEventListener("submit",o=>{o.preventDefault();let n=Oe.value.trim();Oe.value="",Ge(),n&&(Xe("orb_typed"),zt(n))}),document.addEventListener("keydown",o=>{o.key==="Escape"&&!me.hidden&&Je()}),document.addEventListener("pointerdown",o=>{!me.hidden&&!o.target.closest(".orb-ask,[data-guide]")&&!Oe.value&&!we&&Je()});let we=null,fe=null,Re=null,We=null;g.addEventListener("pointerdown",o=>{Re={x:o.clientX,y:o.clientY}}),g.addEventListener("click",()=>{if($(),je=performance.now()/1e3,Xe("orb_tap"),we){Ge();return}let o=Re&&document.elementsFromPoint(Re.x,Re.y).map(ae).find(Boolean);if(Re=null,o){ie(o);return}if(t.playing||t.state.status==="loading"){Ie();return}t.sfx("select"),rt(),B("lo:orb:greet");let n=location.hash||"#/";if(We===n){Ie();return}We=n,Ie(),tt(jt(),"answer")});function Ie(){s++,at++,Ge(),t.stop(),ce=null,Ee=null,Ae=null,Ne(""),document.querySelectorAll("[data-speaking]").forEach(o=>o.removeAttribute("data-speaking"))}document.addEventListener("keydown",o=>{o.key==="Escape"&&(t.playing||t.state.status==="loading")&&Ie()});let Qe="h1,h2,h3,h4,p,blockquote,figcaption,li,dt,dd,[data-speak]",Rt="a,button,[data-href],[role=button]:not([data-speak]),[role=tab],summary,label,input,select,textarea,[contenteditable]",Ct=`${Rt},form,.hd,.sndc,.orb-ask,.caption,[data-ins],[data-rail],[data-view],[data-modal],[data-hud],.menu,.cart-p,.arc,.dg`,V=o=>{let n=(o.getAttribute("aria-label")||o.innerText||o.textContent||"").replace(/\s+/g," ").trim();return/^\S+\.(m4a|wav|mp3|json|js|html|zip)$/i.test(n)?"":n},ae=o=>{let n=o?.closest?.(Qe);return n&&i.contains(n)&&!n.closest(Ct)&&!n.querySelector("input,select,textarea,button")&&V(n).length>1&&V(n).length<900?n:null},pe=o=>{let n=2166136261;for(let x=0;x<o.length;x++)n^=o.charCodeAt(x),n=Math.imul(n,16777619);return`text.${(n>>>0).toString(36)}`},Ee=null,Ae=null;function ie(o,n=V(o)){if(n){if(Ae===o&&(t.playing||t.state.status==="loading")){Ie();return}$(),Ie(),Xe("words_spoken"),Ae=o,Ee=pe(n),o.setAttribute("data-speaking",""),tt({id:Ee,text:n,lang:"en"},"answer")}}i.addEventListener("click",o=>{if(o.target.closest?.(Rt)||String(getSelection?.()??"").trim())return;let n=ae(o.target);n&&ie(n)}),i.addEventListener("keydown",o=>{if((o.key==="Enter"||o.key===" ")&&!o.altKey&&o.target.matches?.(Qe)&&ae(o.target)===o.target&&(o.preventDefault(),ie(o.target)),o.key==="Enter"&&o.altKey&&o.target.closest?.("a,button")){o.preventDefault();let n=o.target.closest("a,button");ie(n,V(n))}});let le=()=>i.querySelectorAll("h1,h2,h3,blockquote p,[data-speak]").forEach(o=>{ae(o)===o&&!o.hasAttribute("tabindex")&&o.setAttribute("tabindex","0")}),Se=null;i.addEventListener("pointerover",o=>{let n=o.pointerType==="mouse"&&!o.target.closest?.(Rt)?ae(o.target):null;n!==Se&&(Se?.classList.remove("rd"),Se=n,n?.classList.add("rd"))}),i.addEventListener("pointerleave",()=>{Se?.classList.remove("rd"),Se=null});let de=null,Be=!1;addEventListener("pointerdown",o=>{let n=o.target.closest?.("a,button,[data-href],.arc-c,.dg-c");!n||n.closest("[data-guide],[data-sound],.sndc,.sx,.orb-ask")||!V(n)||n.querySelector("svg")&&!n.innerText.trim()||(de={t:n,x:o.clientX,y:o.clientY,timer:setTimeout(()=>{Be=!0,ie(n,V(n))},520)})},!0);let ot=o=>{de&&(o.type!=="pointermove"||Math.hypot(o.clientX-de.x,o.clientY-de.y)>8)&&(clearTimeout(de.timer),de=null)};if(addEventListener("pointermove",ot,!0),addEventListener("pointerup",ot,!0),addEventListener("pointercancel",ot,!0),addEventListener("click",o=>{Be&&(Be=!1,o.preventDefault(),o.stopPropagation())},!0),addEventListener("contextmenu",o=>{(Be||de)&&o.preventDefault()},!0),!I("lo:orb:greet")){let o=n=>{if(n.target.closest?.("[data-guide],.orb-ask,.sndc")||(removeEventListener("pointerdown",o,!0),!C()))return;let x=s;setTimeout(()=>{x!==s||!t.voiceOn||I("lo:orb:greet")||ce||we||(B("lo:orb:greet"),tt(pr("reply.greet",R),"answer"))},900)};addEventListener("pointerdown",o,!0)}function tt(o,n="answer"){if(!o?.text)return;if(q(o.text,{follow:t.voiceOn}),!t.voiceOn){ce=null;return}je=performance.now()/1e3,ce=n,t.say(o.text,{id:o.lang==="es"?void 0:o.id??void 0,lang:o.lang,onend:()=>{ce===n&&(ce=null)}})||(ce=null)}let De=[],at=0,Qt=(o,n)=>{for(De.push({role:o,content:n});De.length>12;)De.shift();for(;De.length&&De[0].role!=="user";)De.shift()};function Dt(){let o=Sa(),n=o.name==="products"&&o.id?ba.find(x=>x.id===o.id):null;return{route:location.hash||"#/",title:document.title,presentation:jt("en").text,product:n?.name,variant:n?o.query.variant||(n.id==="orb"?"clear":void 0):void 0,lang:R}}async function zt(o){R=vo(o,R);let n=xs(o,{here:ge.name,presentation:jt,lang:R});if(Xe(n.intent==="fallback"?"orb_fallback":"orb_command",{intent:n.intent||(n.stop?"stop":n.back?"back":n.go?`go:${n.go.split("?")[0].replace("#/","")}`:"answer")}),!(n.stop||n.back||n.command&&o.trim().split(/\s+/).length<=3)&&n.intent!=="hello"&&vs()&&o.trim()){let y=++at;Ne("\u2026"),Qt("user",o.trim());try{let T=await ys(De.slice(),Dt());return y!==at?void 0:(Qt("assistant",T.say),Ce({say:T.say,go:T.go,lang:vo(T.say,R)}))}catch{if(y!==at)return;De.pop()}}Ce(n)}function Ce(o){if(o.stop){t.stop(),ce=null,Ne("");return}if(o.back&&history.back(),o.go&&location.hash!==o.go){fe=o.say?{text:o.say,id:o.id,lang:o.lang}:null,location.hash=o.go;return}o.say?tt({text:o.say,id:o.id,lang:o.lang},"answer"):o.go||Ne("")}function Ne(o){clearTimeout(v),z++,f.textContent=o,f.classList.toggle("on",!!o),o||U()}let je=-99,Ht=0,jt=(o=R)=>Tn(o,ge.name,ge.id);function Nt(){tt(jt(),"arrival")}let ht=!1,lt=()=>i.scrollTop>innerHeight*.25;function Vt(){if(!t.voiceOn||ht||I("lo:orb:greet")||ce==="answer"||we||lt())return;ht=!0,B("lo:orb:greet");let o=s,n=pr("reply.greet",R),x=()=>{o===s&&t.voiceOn&&ge.name==="home"&&!ce&&!we&&!lt()&&tt(n,"arrival")};if(navigator.userActivation&&!navigator.userActivation.hasBeenActive){q(n.text);let y=T=>{removeEventListener("pointerdown",y,!0),removeEventListener("keydown",y,!0),!T.target.closest?.("[data-guide],.orb-ask,.sndc")&&setTimeout(x,250)};addEventListener("pointerdown",y,!0),addEventListener("keydown",y,!0);return}x()}function _a(o){let n=fe,x=s;fe=null,we&&!n&&Ge(),setTimeout(()=>{if(!(x!==s||location.hash!==o||!t.voiceOn)){if(n){tt(n,"answer");return}ge.name==="home"&&Vt()}},450)}let ge={name:""},xt=null,st=[],Et=Ra.find(o=>o.host===location.hostname)??null,ja={products:"Products",templates:"Templates",studio:"Studio",soon:"Studio \xB7 Coming soon",sound:"Sound",membership:"Membership",account:"Account",signin:"Sign in",signup:"Sign up",design:"Web Design",about:"About",...Object.fromEntries(Ra.map(o=>[o.id,o.name])),changelog:"What\u2019s new",...al};function Sa(){let[o,n=""]=(location.hash.replace(/^#/,"")||"/").split("?"),x=o.split("/").filter(Boolean),y=Object.fromEntries(new URLSearchParams(n)),T=Li[x[0]]||x[0]||"home";return{name:T==="studio"&&!lr?"soon":T,id:x[1]||null,query:y,raw:x[0]}}function ua(){let o=Sa(),n=no[[o.raw,o.id].filter(Boolean).join("/")];if(n){location.replace(`#/${n}`);return}if(o.raw&&Li[o.raw]){location.replace(`#/${Li[o.raw]}${o.id?"/"+o.id:""}`);return}if(!["home","products","templates","studio","soon","sound","membership","account","signin","signup","privacy","terms","licence","design","about","changelog",...Ra.map(w=>w.id)].includes(o.name)){location.replace("#/");return}if(Et&&o.name!==Et.id){location.replace(`https://thelightorb.com/${o.name==="home"?"":location.hash}`);return}st.forEach(w=>w()),st=[],dt=null,xt&&o.name!=="studio"&&(xt.leave(),xt=null),p.hide(),Nr(),e.removeBackdrop(ft.canvas),H();let x=ge.name;ge=o,s++,at++,document.title=ge.name==="home"?"The Light Orb":`${ja[ge.name]??ge.name} \xB7 The Light Orb`,i.className=`lo r-${ge.name}`,document.body.dataset.route=ge.name,Yi(),ge.name==="studio"&&x!=="studio"&&Xe("studio_open"),d.querySelectorAll("[data-nav]").forEach(w=>w.toggleAttribute("aria-current",(Vi[w.dataset.nav]??[w.dataset.nav]).includes(ge.name)||w.dataset.nav==="account"&&["account","signin","signup"].includes(ge.name))),d.querySelectorAll("[data-sub]").forEach(w=>w.toggleAttribute("aria-current",w.dataset.sub===ge.name)),x&&Ie(),({home:Ho?()=>st.push(Ks(i,yt)):Xt,products:ge.id?Pl:qi,templates:ge.id?Xl:Vl,studio:rd,soon:ad,sound:ed,membership:()=>Ss(i,yt),account:()=>Qa(i,yt,ge.id),signin:()=>ui(i,yt,"in"),signup:()=>ui(i,yt,"up"),privacy:()=>$o(i,yt,"privacy"),terms:()=>$o(i,yt,"terms"),licence:()=>$o(i,yt,"licence"),changelog:()=>Al(i,yt),design:()=>Ll(i,yt,ge.query),about:()=>Tl(i,yt),...Object.fromEntries(Ra.map(w=>[w.id,()=>(ge.id?Zl:Ql)(w)]))}[ge.name]??Xt)(),vi(i),vi(d),xl(location.hash),lo(i),le();let T=x?null:rr.get(`lo:scroll:${location.hash}`,null);i.scrollTop=T??0,_a(location.hash),x&&i.focus({preventScroll:!0})}let Wa=-1e9,Gt=84,ga=()=>d.classList.toggle("is-scrolled",i.scrollTop>6);i.addEventListener("scroll",ga,{passive:!0}),addEventListener("hashchange",()=>requestAnimationFrame(ga)),i.addEventListener("scroll",A,{passive:!0}),addEventListener("hashchange",A),i.addEventListener("scroll",()=>{Wa=performance.now(),rr.set(`lo:scroll:${location.hash}`,i.scrollTop),ge.name==="home"&&ce==="arrival"&&lt()&&(t.stop(),ce=null,Ne("")),(C()||innerWidth<700)&&f.classList.contains("on")&&!t.playing&&i.scrollTop>40&&Ne("")},{passive:!0}),addEventListener("hashchange",ua),d.querySelector("[data-home]").addEventListener("click",o=>{o.preventDefault(),rr.set("lo:scroll:#/",0),ge.name==="home"?i.scrollTo({top:0,behavior:r?"auto":"smooth"}):location.hash="#/"});let yt={page:i,audio:t,ICON:Ke,esc:he,store:gt,go:o=>{location.hash=o},flash:q,api:e,product:p,footer:()=>nt()},it=rr.get("lo:sel",0),Ot=[],Zt=new URLSearchParams(location.search).get("sel");Zt&&rr.set("lo:selv",Zt);let Lt=rr.get("lo:selv","arc")==="grid";function Xt(){if(i.innerHTML=`
      <section class="wel" aria-labelledby="hello">
        <div class="wel-copy ${r?"shown":"reveal"}" data-welcopy>
          <h1 id="hello" class="wel-h"><span>Hello.</span></h1>
          <p class="wel-line">Digital pieces, website templates, and custom web design. Made to be explored.</p>
          <p class="wel-offer" aria-label="What is here"><a href="#/products">Interactive digital pieces</a><span aria-hidden="true">\xB7</span><a href="#/templates">Website templates</a><span aria-hidden="true">\xB7</span><a href="#/design">Custom web design</a></p>
          <a class="gb primary wel-go" href="#select" data-go>Let\u2019s go</a>
        </div>
      </section>
      <section class="qt" aria-label="Quotation">
        <figure class="qt-fig" data-qt><blockquote><p data-speak>${zr.text}</p></blockquote>
          <figcaption>${zr.author} \xB7 <a href="${zr.source}" rel="noopener" target="_blank">${zr.work}</a></figcaption></figure>
      </section>
      <section class="sel${Lt?" sel-grid":""}" id="select" aria-labelledby="sel-t">
        <h2 id="sel-t" class="sel-t"><span data-speak tabindex="0">Where would you like to begin?</span></h2>
        ${Lt?`<nav class="dg" aria-label="Destinations">${Ma.map((o,n)=>`<a class="dg-c" href="${o.route}" data-c="${n}">${m(o)}<span class="dg-t">${o.label}</span><span class="dg-s">${o.line}</span></a>`).join("")}</nav>`:`<div class="arc" data-arc role="group" aria-roledescription="carousel" aria-label="Destinations">
          ${Ma.map((o,n)=>`<a class="arc-c" href="${o.route}" data-c="${n}" aria-label="${o.label}: ${o.line}">${m(o,"arc-img")}<span class="arc-l">${o.label}</span><span class="arc-s">${o.line}</span></a>`).join("")}
        </div>
        <div class="arc-ctl"><button class="gb gc small" type="button" data-step="-1" aria-label="Previous">${Ke.prev}</button>
          <div class="segbar" role="tablist" aria-label="Choose destination">${Ma.map((o,n)=>`<button class="pill" role="tab" type="button" data-dot="${n}">${o.label}</button>`).join("")}</div>
          <button class="gb gc small" type="button" data-step="1" aria-label="Next">${Ke.next}</button></div>`}
      </section>
      ${nt()}`,Ot=[...i.querySelectorAll("[data-c]")],i.querySelector("[data-go]")?.addEventListener("click",o=>{o.preventDefault(),t.sfx("select"),i.scrollTo({top:i.scrollTop+i.querySelector("#sel-t").getBoundingClientRect().top-110,behavior:r?"auto":"smooth"})}),i.querySelector("[data-enable]")?.addEventListener("click",()=>{Xe("sound_enable"),t.set({guide:!0,sfx:!0}),t.sfx("confirm"),C()||Nt()}),Lt)Ot.forEach((o,n)=>{o.addEventListener("pointerenter",()=>h(n)),o.addEventListener("focus",()=>h(n)),o.addEventListener("click",()=>{t.sfx("open"),Xe("destination",{id:Ma[n].id})})}),S(!0);else{i.querySelectorAll("[data-step]").forEach(n=>n.addEventListener("click",()=>h(it+ +n.dataset.step))),i.querySelectorAll("[data-dot]").forEach(n=>n.addEventListener("click",()=>h(+n.dataset.dot))),Ot.forEach((n,x)=>n.addEventListener("click",y=>{if(Fe){y.preventDefault();return}x!==it?(y.preventDefault(),h(x)):(t.sfx("open"),Xe("destination",{id:Ma[x].id}))}));let o=i.querySelector("[data-arc]");o.addEventListener("keydown",n=>{n.key==="ArrowRight"&&(h(it+1),n.preventDefault()),n.key==="ArrowLeft"&&(h(it-1),n.preventDefault())}),Ue(o,n=>h(it+n),()=>S()),S(!0)}U()}function Tr(o){let n=String(Ma.indexOf(o)+1).padStart(2,"0");return`<span class="arc-img cv cv-${o.id}"><span class="cv-grain"></span><span class="cv-n">${n}</span><span class="cv-t">${o.label}</span></span>`}function m(o,n=""){let x={products:'<img class="lo-light-only" src="./media/cards/products.jpg" alt="" decoding="async" fetchpriority="low"><img class="lo-dark-only" src="./media/cards/products-dark.jpg" alt="" decoding="async" loading="lazy" fetchpriority="low">',templates:'<span class="dg-win"><img class="lo-light-only" src="./media/templates/the-light-orb.cover.jpg" alt="" decoding="async" fetchpriority="low"><img class="lo-dark-only" src="./media/cards/templates-dark.jpg" alt="" decoding="async" loading="lazy" fetchpriority="low"></span>',studio:'<img src="./media/cards/orb-dark.jpg" alt="" decoding="async" fetchpriority="low">',design:Ml,sound:`<span class="cv-wave">${[.3,.55,.8,.45,.95,.6,.35,.7,.5,.85,.4,.65,.3,.5].map(y=>`<i style="--h:${y}"></i>`).join("")}</span>`}[o.id];return`<span class="dg-img dg-${o.id} ${n}">${x}</span>`}function h(o,n=!0){let x=pa(o,0,Ma.length-1);x!==it&&(it=x,rr.set("lo:sel",it),n&&t.sfx("detent"),a.nudge?.(.5)),S()}function S(o){if(Lt){Ot.forEach((y,T)=>y.classList.toggle("on",T===it));return}let n=Ot[0]?.offsetWidth||300,x=n*.7;Ot.forEach((y,T)=>{let w=T-it+K/(x*1.2),Z=Math.abs(w);y.style.transition=o||Q?"none":"",y.style.transform=`translateX(${w*x}px) translateZ(${-Z*150}px) rotateY(${pa(-w*30,-48,48)}deg) scale(${1-Math.min(Z,2)*.1})`,y.style.zIndex=String(10-Math.round(Z)),y.classList.toggle("on",T===it),y.tabIndex=T===it?0:-1,y.setAttribute("aria-current",T===it?"true":"false")}),i.querySelectorAll("[data-dot]").forEach((y,T)=>y.setAttribute("aria-selected",String(T===it))),i.querySelectorAll("[data-step]").forEach(y=>{y.disabled=+y.dataset.step<0&&it===0||+y.dataset.step>0&&it===Ma.length-1})}let K=0,Q=!1,Fe=!1;function Ue(o,n,x){let y=0,T=0,w=null,Z=null,re=0,O=0,ne=null;o.addEventListener("touchstart",te=>{let ye=te.touches[0];re=ye.clientX,O=ye.clientY,ne=null},{passive:!0}),o.addEventListener("touchmove",te=>{if(te.touches.length>1)return;let ye=te.touches[0],ue=ye.clientX-re,$e=ye.clientY-O;!ne&&Math.hypot(ue,$e)>6&&(ne=Math.abs(ue)>Math.abs($e)?"x":"y"),ne==="x"&&te.cancelable&&te.preventDefault()},{passive:!1}),o.addEventListener("touchend",()=>{setTimeout(()=>{ne=null},0)},{passive:!0}),o.addEventListener("pointerdown",te=>{te.button||(y=te.clientX,T=te.clientY,w=te.pointerId,Z=null,Fe=!1)}),o.addEventListener("pointermove",te=>{if(te.pointerId!==w)return;let ye=te.clientX-y,ue=te.clientY-T;!Z&&Math.hypot(ye,ue)>8&&(Z=ne??(Math.abs(ye)>Math.abs(ue)?"x":"y"),Z==="x"&&(o.setPointerCapture(w),Q=!0)),Z==="x"&&(K=ye,Fe=!0,x())});let Le=te=>{if(te.pointerId===w){if(w=null,Q=!1,Z==="x"){let ye=K<-60?1:K>60?-1:0;K=0,n(ye),x(),setTimeout(()=>{Fe=!1},0)}Z=null}};o.addEventListener("pointerup",Le),o.addEventListener("pointercancel",Le),o.addEventListener("dragstart",te=>te.preventDefault());let P=0,D=0;o.addEventListener("wheel",te=>{if(Math.abs(te.deltaX)<=Math.abs(te.deltaY))return;te.preventDefault();let ye=performance.now();ye<D||(P+=te.deltaX,Math.abs(P)>60&&(n(Math.sign(P)),P=0,D=ye+380))},{passive:!1})}function It(o){return""}function nt(){return`<footer class="ft"><a href="#/" class="wm small" aria-label="The Light Orb \u2014 Home">${Ur}</a>
      <nav aria-label="Footer"><a href="#/design">Web Design</a><a href="#/about">About</a><a href="#/sound">Sound</a><a href="#/membership">Membership</a><a href="#/changelog">What\u2019s new</a><a href="#/account">Account</a>${Kt||gt.profile()?.email?"":'<a href="#/signup">Join early access</a>'}<a href="intro.html?replay">Replay intro</a><a href="mailto:hello@thelightorb.com">Contact</a></nav>
      <nav aria-label="Legal"><a href="#/privacy">Privacy</a><a href="#/terms">Terms</a><a href="#/licence">Licence</a></nav>
      ${["membership","signup","signin"].includes(ge.name)||gt.profile()?.email?"":Ir("footer",{compact:!0})}</footer>`}let ha=0,wt={"orb-slider":Kr,"orb-wave":[{id:"gentle",name:"Gentle",line:"Wide, soft ripples.",p:{strength:.6,scale:110}},{id:"classic",name:"Classic",line:"The ripple from the intro.",p:{strength:1,scale:70}},{id:"deep",name:"Deep",line:"Tight, strong rings.",p:{strength:1.6,scale:45}},{id:"rain",name:"Rain",line:"Many small, quick rings, like drops on water.",p:{strength:.5,scale:28}}],"background-pack":[{id:"classic",name:"Classic",line:"The horizon as in the intro.",p:{horizon:.3,lamp:.9}},{id:"wide",name:"Wide floor",line:"A low horizon and more floor.",p:{horizon:.18,lamp:.9}},{id:"high",name:"High horizon",line:"A high horizon and more sky.",p:{horizon:.45,lamp:.9}},{id:"lantern",name:"Lantern",line:"A brighter lamp around the Orb in the dark world.",p:{horizon:.3,lamp:1.6}}],"crystal-controls":Kr},Ye=o=>o?.code==="kit",mt=(o,n,x)=>`<iframe class="kit-frame" data-kit="${o}|${n}|${x?1:0}" title="${x?"Preview":"Live preview"}"${x?' tabindex="-1" aria-hidden="true" loading="lazy"':""}></iframe>`,vt=o=>o.querySelectorAll("[data-kit]").forEach(n=>{let[x,y,T]=n.dataset.kit.split("|");n.srcdoc=tr(x,y,{mini:T==="1"})}),Te=[...Sr.filter(o=>oo.includes(o.id)).map(o=>({id:`obj-${o.id}`,obj:o.id,fam:"obj",ext:".obj",cat:o.cat,name:o.name,kind:o.line})),...Wr.map(o=>({id:o.id,live:o.id,fam:"live",ext:".orb",cat:o.cat,name:o.name,kind:o.line,sphere:o.sphere,badge:o.badge,href:`#/products/${o.id}`})),...Wt.map(o=>({id:`orb-${o.id}`,fam:"orb",variant:o.id,sphere:o.id,ext:".orb",cat:"Orbs",name:o.id==="clear"?"The Orb":`The Orb \xB7 ${o.name}`,kind:o.id==="clear"?`${Wt.length} versions: clear glass, metal, porcelain, bloom, and glass holding light, glitter or beads.`:o.line,lookupOnly:o.id!=="clear",href:`#/products/orb${o.id==="clear"?"":`?variant=${o.id}`}`})),...io.filter(o=>o.id!=="orb").flatMap(o=>wt[o.id].map((n,x)=>({id:x?`${o.id}-${n.id}`:o.id,fam:o.id,variant:x?n.id:null,ext:Ye(o)?".html":".kit",cat:Ye(o)?"Controls":"Effects",name:x?`${o.name} \xB7 ${n.name}`:o.name,kind:x?n.line:`Six glass materials. ${n.line}`,lookupOnly:x>0,mini:Ye(o)?mt(o.id,o.id==="orb-slider"&&n.id==="clear"?"smoke":n.id,!0):null,cls:n.cls,dark:n.dark,img:Ye(o)?null:`./media/products/${o.id}.jpg`,pos:o.id==="background-pack"?`50% ${Math.round(30+(n.p.horizon-.3)*160)}%`:null,href:`#/products/${o.id}${x?`?variant=${n.id}`:""}`})))],et=(()=>{let o=Te.filter(ue=>ue.fam==="orb"),n=Te.filter(ue=>Ye(na(ue.fam))),x=Te.filter(ue=>ue.obj),y={};o.forEach(ue=>(y[Wt.find($e=>$e.id===ue.variant)?.base??"x"]||=[]).push(ue));let T=Object.values(y),w=[];for(let ue=0;w.length<o.length;ue++)T.forEach($e=>$e[ue]&&w.push($e[ue]));let Z=[...new Set(n.map(ue=>ue.fam))],re=[];for(let ue=0;re.length<n.length;ue++)Z.forEach($e=>{let Pe=n.filter(Ze=>Ze.fam===$e)[ue];Pe&&re.push(Pe)});let O={1:"lens",4:"type"},ne={6:"light-orb",12:"voice-orb"},Le=Te.length,P=[],D=0,te=0,ye=0;for(let ue=0;ue<Le;ue++){if(O[ue]){P.push(x.find(Pe=>Pe.obj===O[ue]));continue}if(ne[ue]){P.push(Te.find(Pe=>Pe.live===ne[ue]));continue}ye+=re.length,ye>=w.length+re.length-ye&&P.at(-1)?.fam!==re[te]?.fam&&!Ye(na(P.at(-1)?.fam))&&te<re.length||D>=w.length?(P.push(re[te++]),ye-=w.length+re.length):P.push(w[D++])}return P.filter(Boolean).concat(w.slice(D),re.slice(te)).filter((ue,$e,Pe)=>Pe.indexOf(ue)===$e)})(),ia=["orb-clear","obj-lens","orb-slider","light-orb","obj-type","crystal-controls","voice-orb"],Mr=()=>et.filter(o=>!o.lookupOnly).sort((o,n)=>{let x=ia.indexOf(o.id),y=ia.indexOf(n.id);return(x<0?99:x)-(y<0?99:y)}),zo=ra?"Free to try \xB7 Code on request":"Free \xB7 Early access",qr=(o,n="")=>"";function La(o){o.querySelectorAll("[data-cart]").forEach(n=>n.addEventListener("click",x=>{x.preventDefault(),x.stopPropagation();let y=et.find(w=>w.id===n.dataset.cart)||id().find(w=>w.id===n.dataset.cart),T=oa.toggle({id:y.id,name:y.name,href:y.href||"#/sound"});T&&Xe("add_to_cart",{item:y.id}),n.setAttribute("aria-pressed",String(T)),n.querySelector("span").textContent=T?"In cart":"Add to cart",t.sfx(T?"confirm":"select")}))}let $a=(o,n,x)=>`<button class="gb small" type="button" data-fsave="${o}|${n}" data-name="${he(x)}" aria-pressed="${gt.isSaved(o,n)}">${Ke.heart}<span>${gt.isSaved(o,n)?"Saved":"Save"}</span></button>`;function _t(o,n){o.querySelectorAll("[data-fsave]").forEach(x=>x.addEventListener("click",y=>{y.preventDefault(),y.stopPropagation();let[T,w]=x.dataset.fsave.split("|"),Z=gt.toggleSaved(T,w,x.dataset.name,n(T,w));Z&&Xe("save",{kind:T,item:w}),x.setAttribute("aria-pressed",String(Z)),x.querySelector("span").textContent=Z?"Saved":"Save",t.sfx(Z?"confirm":"select")}))}let Ar="All";function qi(){let o;try{o=localStorage.getItem("lo.productsView")}catch{}Ar="All",o!=="grid"&&o!=="large"&&(o=matchMedia("(max-width: 700px)").matches?"grid":"large");let n='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21"/></svg>',x=P=>`<article class="file glass" data-href="${P.href}" data-cat="${P.cat}">
        <div class="file-v" data-sphere="${P.sphere}"><span class="file-ext">${P.ext}</span><span class="lv-badge">${P.live==="voice-orb"?n:""}${P.badge}</span></div>
        <div class="file-m"><h3><a class="file-link" href="${P.href}">${he(P.name)}</a></h3><p class="file-c">${P.cat}</p><p>${he(P.kind)}</p><p class="file-p">${da(P.live).label}</p></div>
        <div class="file-a"><a class="gb small primary" href="${P.href}">${P.live==="voice-orb"?"Try it":"Open"}</a>${$a("product",P.id,P.name)}</div></article>`,y=P=>P.live?x(P):P.obj?`<article class="file glass" data-obj-card="${P.obj}" data-cat="${P.cat}" tabindex="0">
        <div class="file-v has-obj" data-obj="${P.obj}"><span class="file-ext">${P.ext}</span><span class="file-tag">New</span></div>
        <div class="file-m"><h3><a class="file-link" href="#/products?obj=${P.obj}" data-obj-open="${P.obj}">${he(P.name)}</a></h3><p class="file-c">${P.cat}</p><p>${he(P.kind)}</p><p class="file-p">${da(P.obj).label}</p></div>
        <div class="file-a obj-a"><button class="gb small primary" type="button" data-obj-open="${P.obj}">Open</button>${$a("product",P.id,P.name)}</div></article>`:`<article class="file glass" data-href="${P.href}" data-cat="${P.cat}">
        <div class="file-v ${P.cls??""}${P.mini?" has-kit":""}${P.dark?" is-dark":""}"${P.sphere?` data-sphere="${P.sphere}"`:""}>${P.img?`<img src="${P.img}" alt="" draggable="false" loading="lazy"${P.pos?` style="object-position:${P.pos}"`:""}>`:""}${P.mini??""}<span class="file-ext">${P.ext}</span></div>
        <div class="file-m"><h3><a class="file-link" href="${P.href}">${he(P.name)}</a></h3><p class="file-c">${P.cat}</p><p>${he(P.kind)}</p><p class="file-p">${da(P.fam,P.variant).label}</p></div>
        <div class="file-a ds-a">${`${P.fam==="orb"||Ye(na(P.fam))?`<a class="gb small" href="${P.href}${P.href.includes("?")?"&":"?"}${ra?'try=1">Try it \u2014 free':'get=1">Get it free'}</a>`:`<a class="gb small" href="${P.href}">Coming to early access</a>`}`}${$a("product",P.id,P.name)}</div></article>`;i.innerHTML=`
      <section class="dest shop">
        ${It("products")}
        <header class="dh dh-row"><div><h1>All Products</h1><p class="dh-l">Interactive pieces for your website. Open any one to try it live.</p></div><div class="segbar view-tg" role="radiogroup" aria-label="View">${["grid","large"].map(P=>`<button class="pill" role="radio" type="button" data-pview="${P}" aria-checked="${P===o}">${P==="grid"?"Grid":"Large"}</button>`).join("")}</div></header>
        <!-- Owner 2026-11-12: no category filter while the collection is small; bring it back when it grows. -->
        <div class="file-grid${o==="grid"?" is-compact":""}">${Mr().map(y).join("")}</div>
      </section>${nt()}`,La(i),_t(i,(P,D)=>et.find(te=>te.id===D)?.href??"#/products");let T=()=>document.documentElement.dataset.theme==="dark",w=P=>{let[D,te]=P.dataset.kit.split("|");return tr(D,te,{mini:!0,dark:T()})},Z=new IntersectionObserver(P=>P.forEach(D=>{let te=D.target;D.isIntersecting?te.srcdoc||(te.srcdoc=w(te)):te.srcdoc&&(te.removeAttribute("srcdoc"),te.src="about:blank")}),{rootMargin:"600px 0px"}),re=new IntersectionObserver(P=>P.forEach(D=>D.target.contentWindow?.postMessage(D.isIntersecting?"lo:play":"lo:pause","*")));i.querySelectorAll(".file-v .kit-frame").forEach(P=>{Z.observe(P),re.observe(P),P.addEventListener("load",()=>P.contentWindow?.postMessage("lo:play","*"))});let O=new MutationObserver(()=>i.querySelectorAll(".file-v .kit-frame[srcdoc]").forEach(P=>P.contentWindow?.postMessage(`lo:theme:${T()?"dark":"light"}`,"*")));O.observe(document.documentElement,{attributes:!0,attributeFilter:["data-theme"]}),st.push(()=>{Z.disconnect(),re.disconnect(),O.disconnect()}),i.querySelectorAll(".file[data-href]").forEach(P=>P.addEventListener("click",D=>{D.defaultPrevented||D.target.closest("button, a")||(t.sfx("open"),location.hash=P.dataset.href)})),i.querySelectorAll("[data-obj]").forEach(P=>{let D=Xr(P,P.dataset.obj);st.push(()=>D.dispose())});let ne=P=>{t.sfx("open"),location.hash=`#/products/${P}`};i.querySelectorAll("[data-obj-card]").forEach(P=>{P.addEventListener("click",D=>{if(!D.target.closest("[data-fsave]")){if(D.target.closest("a.file-link")){if(D.button||D.metaKey||D.ctrlKey||D.shiftKey)return;D.preventDefault()}ne(P.dataset.objCard)}}),P.addEventListener("keydown",D=>{(D.key==="Enter"||D.key===" ")&&D.target===P&&(D.preventDefault(),ne(P.dataset.objCard))})});let Le=()=>{i.querySelectorAll(".shop-cats [data-cat]").forEach(P=>P.setAttribute("aria-pressed",String(P.dataset.cat===Ar))),i.querySelectorAll(".file-grid .file").forEach(P=>{P.hidden=Ar!=="All"&&P.dataset.cat!==Ar})};if(i.querySelectorAll(".shop-cats [data-cat]").forEach(P=>P.addEventListener("click",()=>{Ar=P.dataset.cat,t.sfx("select"),Le()})),Le(),ge.query.obj&&oo.includes(ge.query.obj)){location.replace(`#/products/${ge.query.obj}`);return}i.querySelectorAll("[data-sphere]").forEach(P=>{let D=cr(P,P.dataset.sphere,{reduced:r,interactive:o!=="grid"});st.push(()=>D.dispose())}),i.querySelectorAll("[data-pview]").forEach(P=>P.addEventListener("click",()=>{if(P.dataset.pview===o)return;try{localStorage.setItem("lo.productsView",P.dataset.pview)}catch{}t.sfx("press");let D=scrollY;st.forEach(te=>te()),st=[],qi(),scrollTo(0,D)}))}function Il(o){let n=Sr.find(w=>w.id===o),x=da(o),y=Ha(o,n.name);document.title=`${n.name} \xB7 Products \xB7 The Light Orb`,i.innerHTML=`
      <section class="pd">
        <a class="back tl" href="#/products">${Ke.back}<span>Products</span></a>
        <div class="pd-grid">
          <div class="pd-stage glass obj-pstage" data-ostage><span class="obj-hint">${he(n.hint)}</span></div>
          <div class="pd-info info-dark">
            <p class="kicker">${he(n.cat)}</p><h1>${he(n.name)}</h1><p class="lede">${he(n.lead)}</p>
            <div class="buy">${kr(x,o)}<div class="acts eq">${Xa(o,n.name)}${$a("product",`obj-${o}`,n.name)}</div></div>
            <p class="note pd-pnote buy-note">${he(Ei(x))}</p>
            <div class="obj-custom" data-ocust><p class="lbl">Customise</p></div>
            <dl class="facts ds-facts"><dt>Includes</dt><dd>Web Component and React module \xB7 Offline demo page \xB7 A settings file you export from here \xB7 Keyboard, touch and reduced-motion support</dd>${Hr(o)}
              <dt>Questions</dt><dd><a href="mailto:hello@thelightorb.com">hello@thelightorb.com</a></dd></dl>
            <div class="acts"><button class="gb small" type="button" data-export>Export settings</button></div>
          </div>
        </div>
      </section>${y?Eo(y):""}${nt()}`;let T=Ds(i.querySelector("[data-ostage]"),i.querySelector("[data-ocust]"),o,i.querySelector("[data-export]"));if(st.push(()=>T.dispose()),Ka(i,{audio:t}),_t(i,()=>`#/products/${o}`),y){let w=Lo(i,{story:y,reduced:r,demos:{},act:{top:()=>i.querySelector(".pd")?.scrollIntoView({behavior:r?"auto":"smooth",block:"start"})}});st.push(()=>w.dispose())}Xe("product_open",{product:o})}function Pl(){if(oo.includes(ge.id)){Il(ge.id);return}let o=os(ge.id);if(o){let O=is(o,{page:i,product:p,audio:t,esc:he,ICON:Ke,footer:nt,cleanup:st,track:Xe,reduced:r,desk:{deskHTML:Eo,bindDesk:Lo,storyOf:Ha}});dt={id:o.id,el:O.el,host:O.host,live:!0},_t(i,()=>`#/products/${o.id}`);return}let n=na(ge.id);if(!n||n.published===!1){location.replace("#/products");return}let x=Ye(n),y=n.id==="orb"?Wt:wt[n.id],T=y.some(O=>O.id===ge.query.variant)?ge.query.variant:y[0].id,w=O=>y.find(ne=>ne.id===O),Z=O=>n.id==="orb"?`orb-${O}`:O===y[0].id?n.id:`${n.id}-${O}`;if(i.innerHTML=`
      <section class="pd">
        <a class="back tl" href="#/products">${Ke.back}<span>Products</span></a>
        <div class="pd-grid">
          <div class="pd-stage glass${x?" has-kit":""}" data-stage>${x?mt(n.id,T,!1):Hl(n.id)}</div>
          <div class="pd-info info-dark">
            <p class="kicker">${he(n.id==="orb"?"Sphere":n.kind)}</p><h1>${he(n.name)}</h1>
            <p class="lede">${he(jo[n.id].lede)}</p>
            ${y?`<div class="vars"><p class="lbl">Version</p><div class="segbar" role="radiogroup" aria-label="Version">${y.map(O=>`<button class="pill" role="radio" type="button" data-variant="${O.id}" aria-checked="${O.id===T}">${O.name}</button>`).join("")}</div><p class="var-line" data-vline></p></div>`:""}
            <div class="buy">${kr(da(n.id,T),n.id)}<div class="acts eq">${n.id==="orb"||x?ra?Xa(n.id,n.name):`<button class="gb small primary" type="button" data-getfree>${Ke.check}<span>Get it free</span></button>`:'<button class="gb small primary" type="button" data-soon aria-expanded="false" aria-controls="ea-wait"><span>Coming to early access</span></button>'}${$a("product",Z(T),n.name)}</div></div><p class="note pd-pnote buy-note" data-pnote>${Ei(da(n.id,T))}</p>
            ${ra&&(n.id==="orb"||x)?"":n.id==="orb"?Dl():x?Fl():`<div class="ea-wait" id="ea-wait" hidden>${Ir("product",{compact:!0,label:`Get an email when ${he(n.name)} is ready to take, free`})}</div>`}
            ${lr?`<a class="studio-lock" href="#/studio?family=${n.id}">${Ke.check}<span><b>Customise in Studio</b><small>Open to everyone \xB7 Beta</small></span></a>`:'<p class="pd-studio-soon">Customising in Studio is not available yet \u2014 Studio is coming soon. <a href="#/studio">Get notified</a></p>'}
            <dl class="facts ds-facts"><dt>What it does</dt><dd>${he(jo[n.id].does)}</dd><dt>You receive</dt><dd>${n.receives.map(he).join(" \xB7 ")}</dd>
              <dt>Availability</dt><dd>${n.id==="orb"||x?ra?"Try every version free, right here, no sign-up. The Clear version is free with its code; the others have a price, and checkout opens soon.":"Free during early access \u2014 the code is on this page.":"Not available to take yet. Leave your email above to hear when it is."}</dd>
              <dt>Licence</dt><dd>Personal and commercial use; no resale of the source. <a href="#/licence">Read the licence</a></dd>${Hr(n.id)}
              <dt>Questions</dt><dd><a href="mailto:hello@thelightorb.com">hello@thelightorb.com</a></dd></dl>
            <details class="acc"><summary>Compatibility and installation</summary><p>${he(jo[n.id].tech)}</p></details>
          </div>
        </div>
        ${Ha(n.id,n.name)?"":`<p class="pd-scroll"><a href="#pd-more" data-pdmore>More about ${he(n.name)} ${Ke.down}</a></p>`}
      </section>${Ha(n.id,n.name)?Eo(Ha(n.id,n.name)):Zn(n.id,n.name)}${nt()}`,La(i),_t(i,(O,ne)=>`#/products/${n.id}`),Yl(n.id,i.querySelector("[data-stage]"),T),i.querySelector("[data-pdmore]")?.addEventListener("click",O=>{O.preventDefault(),i.querySelector("#pd-more")?.scrollIntoView({behavior:r?"auto":"smooth",block:"start"})}),Ha(n.id,n.name)){let O=Lo(i,{story:Ha(n.id,n.name),reduced:r,demos:{sphere:cl(cr)},act:{top:()=>i.querySelector(".pd")?.scrollIntoView({behavior:r?"auto":"smooth",block:"start"}),request:()=>{let ne=i.querySelector("[data-request-code]");ne?.scrollIntoView({behavior:r?"auto":"smooth",block:"center"}),setTimeout(()=>ne?.click(),r?0:450)}}});st.push(()=>O.dispose())}Xe("product_open",{product:n.id,variant:T});let re=O=>{dt.sphere?.setKind(O),dt.bloomMic?.setVariant(O),n.id==="orb"&&dt&&Wl(O===_l);let ne=w(O),Le=i.querySelector("[data-stage]");if(x){Le.querySelector("[data-kit]").dataset.kit=`${n.id}|${O}|0`,vt(Le);let ue=i.querySelector(".free-c code");ue&&(ue.textContent=tr(n.id,O))}else n.id!=="orb"&&(Le.classList.remove("v-dark","v-frost","v-compact"),ne.cls&&Le.classList.add(ne.cls),ne.p&&ft.set(ne.p));i.querySelectorAll("[data-variant]").forEach(ue=>ue.setAttribute("aria-checked",String(ue.dataset.variant===O)));let P=i.querySelector("[data-vline]");P&&(P.textContent=w(O).line);{let ue=da(n.id,O);i.querySelector(".price-big").outerHTML=kr(ue,n.id),i.querySelector("[data-pnote]").textContent=Ei(ue)}if(n.id==="orb"){let ue=O==="clear",$e=i.querySelector("[data-free]");$e&&($e.hidden=!ue);let Pe=i.querySelector(".free-c code");Pe&&(Pe.textContent=Ai(O))}let D=i.querySelector("[data-cart]");if(D&&(D.dataset.cart=Z(O)),D){let ue=oa.has(D.dataset.cart);D.setAttribute("aria-pressed",String(ue)),D.querySelector("span").textContent=ue?"In cart":"Add to cart"}let te=i.querySelector("[data-fsave]");te.dataset.fsave=`product|${Z(O)}`;let ye=gt.isSaved("product",Z(O));te.setAttribute("aria-pressed",String(ye)),te.querySelector("span").textContent=ye?"Saved":"Save",history.replaceState(null,"",`#/products/${n.id}${O===y[0].id?"":`?variant=${O}`}`)};Nl(i,x?n.id:"orb"),Ka(i,{audio:t,variant:()=>i.querySelector("[data-variant][aria-checked=true]")?.dataset.variant??"",autoOpen:!!(ge.query.request||ge.query.get)}),ge.query.get&&setTimeout(()=>i.querySelector("[data-getfree]")?.click(),60),i.querySelector("[data-download]")?.addEventListener("click",()=>{let O=i.querySelector("[data-variant][aria-checked=true]")?.dataset.variant??y[0].id;Bl(`${n.id}-${O}.html`,tr(n.id,O)),t.sfx("confirm"),Xe("free_code_download",{product:n.id,variant:O})}),i.querySelector("[data-getfree]")?.addEventListener("click",()=>{let O=i.querySelector("[data-freebtn]");O?.getAttribute("aria-expanded")!=="true"&&O?.click(),O?.scrollIntoView({block:"nearest",behavior:"smooth"})}),i.querySelector("[data-soon]")?.addEventListener("click",O=>{let ne=i.querySelector("#ea-wait"),Le=ne.hidden;ne.hidden=!Le,O.currentTarget.setAttribute("aria-expanded",String(Le)),t.sfx(Le?"open":"close"),Le&&ne.querySelector("input")?.focus()}),i.querySelectorAll("[data-variant]").forEach(O=>O.addEventListener("click",()=>{re(O.dataset.variant),t.sfx("select"),Xe("variant",{product:n.id,variant:O.dataset.variant})})),re(T)}let Ai=(o="clear")=>`<div data-light-orb${o==="clear"?"":` data-variant="${o}"`} style="width:320px;height:320px"></div>
<script type="module" src="https://thelightorb.com/embed/v1/orb.js"><\/script>`,Rl=Ai();function Dl(){return`<div class="free" data-free><button class="tl" type="button" data-freebtn aria-expanded="false" aria-controls="free-code">${Ke.check}<span>Get the code \u2014 free</span></button>
      <p class="note pd-facts">Works on any website \xB7 one script tag, about 170 KB compressed \xB7 respects reduced motion</p>
      <div class="free-p" id="free-code" hidden><p class="note">Paste this where the Orb should appear. It fills the box you give it; drag to turn it, tap to stir it.</p>
        <pre class="free-c glass"><code>${he(Rl)}</code></pre>
        <div class="acts"><button class="gb small" type="button" data-copy><span>Copy code</span></button></div>
        <p class="note">Free for personal and commercial use. Attribution appreciated. No resale of the code itself. <a href="#/licence">Licence</a></p></div></div>`}function Fl(){return`<div class="free" data-free><button class="tl" type="button" data-freebtn aria-expanded="false" aria-controls="free-code">${Ke.check}<span>Get the code \u2014 free</span></button>
      <p class="note pd-facts">Works on any website \xB7 one .html file, about 14 KB, no dependencies \xB7 respects reduced motion</p>
      <div class="free-p" id="free-code" hidden><p class="note">One self-contained file: open it in a browser, or paste its style, markup and script into your page. Change the material with the --cc-* variables at the top.</p>
        <pre class="free-c glass kit-code"><code></code></pre>
        <div class="acts"><button class="gb small" type="button" data-copy><span>Copy code</span></button><button class="gb small" type="button" data-download><span>Download .html</span></button></div>
        <p class="note">Free for personal and commercial use. Attribution appreciated. No resale of the code itself. <a href="#/licence">Licence</a></p></div></div>`}function Bl(o,n){let x=URL.createObjectURL(new Blob([n],{type:"text/html"})),y=document.createElement("a");y.href=x,y.download=o,document.body.append(y),y.click(),y.remove(),setTimeout(()=>URL.revokeObjectURL(x),1e3)}function Nl(o,n="orb"){let x=o.querySelector("[data-freebtn]");if(!x)return;let y=o.querySelector("#free-code"),T=o.querySelector("[data-copy]");x.addEventListener("click",()=>{let w=y.hidden;y.hidden=!w,x.setAttribute("aria-expanded",String(w)),t.sfx(w?"open":"select"),w&&Xe("free_code_open",{product:n})}),T.addEventListener("click",async()=>{let w=!1;try{await navigator.clipboard.writeText(o.querySelector(".free-c code").textContent),w=!0}catch{let Z=document.createRange();Z.selectNodeContents(o.querySelector(".free-c code"));let re=getSelection();re.removeAllRanges(),re.addRange(Z)}T.querySelector("span").textContent=w?"Copied":"Selected \u2014 press Copy",w&&(t.sfx("select"),Xe("free_code_copy",{product:n})),setTimeout(()=>{T.isConnected&&(T.querySelector("span").textContent="Copy code")},2200)})}let jo={orb:{lede:"A 3D sphere you can place in your own work. Choose the material and what it holds inside.",does:"Drag to turn it; it keeps turning slowly on its own. A tap makes whatever is in it move a little faster. Twenty-six versions: clear glass, liquid metal, porcelain, bloom, six premium colours, and glass holding a light, points of light, glitter or beads.",tech:"An ES module built on Three.js r186 (WebGL 2). Works in current Chrome, Safari, Edge and Firefox. The integration notes explain how to place it in a page and choose a version."},"orb-slider":{lede:"A glass capsule whose thumb is a small orb with its own slow inner light. Slide it to enter.",does:"A slide-to-confirm control. Drag the orb; let go and a spring carries it home, or to the end to confirm (it then sends a confirm event). Arrow keys, Enter, Home and End work too.",tech:"One HTML file: CSS variables for the material and a few lines of plain JavaScript. No framework, no WebGL. Current Chrome, Safari, Edge and Firefox."},"orb-wave":{lede:"The ripple the Orb leaves on the floor when it lands, drawn in light.",does:"Each touch raises a wave that spreads across the surface and fades.",tech:"A full-screen shader with an impact API: position, strength and scale. Needs WebGL 2."},"background-pack":{lede:"Two environments in one pack: a dark world and a light one, and the change between them.",does:"Moves smoothly from dark to light, controlled by a single exposure value.",tech:"A full-screen shader with exposure, horizon and lamp controls. Needs WebGL 2."},"crystal-controls":{lede:"Buttons, switches, fields, sliders, tabs, a select and a checkbox in six glass materials. A highlight follows the pointer; presses give like glass on a spring.",does:"Every control has default, hover, focus, pressed, selected, disabled and loading states. Choose Clear, Smoke, Chrome, Porcelain, Gel or Bloom; each is a set of CSS variables.",tech:"One HTML file: plain CSS and a few lines of JavaScript for the pointer light and the slider spring. No framework. Current Chrome, Safari, Edge and Firefox."}};function Hl(o){return o==="orb"?'<div class="pd-sph" data-sph></div><span class="pd-hint">Drag to turn it. Tap to stir it.</span>':o==="orb-slider"?'<div class="cap" data-cap role="slider" tabindex="0" aria-label="Slide to enter" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><span class="cap-l">slide to enter</span></div>':o==="orb-wave"?'<button class="gb small pd-btn" type="button" data-drop>Drop the Orb</button><span class="pd-hint">Or tap the floor.</span>':o==="background-pack"?'<div class="segbar pd-seg" role="radiogroup" aria-label="Environment"><button class="pill" role="radio" type="button" data-env="0" aria-checked="false">Dark world</button><button class="pill" role="radio" type="button" data-env="1" aria-checked="true">Light</button></div>':`<div class="kit"><button class="gb primary" type="button">Continue</button><button class="gb" type="button">Secondary</button><button class="gb gc" type="button" aria-label="Confirm">${Ke.check}</button>
      <button class="gsw" role="switch" type="button" aria-checked="true" aria-label="Example switch"></button><input class="gi" placeholder="Your name" aria-label="Example field">
      <input class="grange" type="range" value="60" aria-label="Example slider" style="--p:60%"><button class="gb" type="button" disabled>Disabled</button><button class="gb" type="button" aria-busy="true">Loading</button></div>`}let dt=null,_l=matchMedia("(pointer:coarse)").matches?null:"clear";function Wl(o){if(!dt)return;dt.real=o;let n=dt.el.querySelector("[data-sph]");if(n)for(let x of n.children)x.style.visibility=o?"hidden":"";o?p.show(Yt(fa("original").config)):p.hide()}function Yl(o,n,x="clear"){if(dt={id:o,el:n,cap:0,drop:null},!(o==="crystal-controls"||o==="orb-slider")){if(o!=="orb"&&p.show(Yt(fa("original").config)),o==="orb"){dt.sphere=cr(n.querySelector("[data-sph]"),x,{reduced:r}),st.push(()=>dt?.sphere?.dispose());let y=n.querySelector("[data-sph]"),T=null,w=0,Z=0,re=0,O=()=>{re=0,!(!dt?.real||T)&&(w*=.94,Z+=w,p.orb?.setObjectYaw(Z),Math.abs(w)>5e-4&&(re=requestAnimationFrame(O)))};y.addEventListener("pointerdown",Le=>{dt?.real&&(T={x:Le.clientX,t:performance.now(),moved:0},y.setPointerCapture(Le.pointerId))}),y.addEventListener("pointermove",Le=>{if(!T||!dt?.real)return;let P=Le.clientX-T.x;T.x=Le.clientX,T.moved+=Math.abs(P),w=P*.012,Z+=w,p.orb?.setObjectYaw(Z)});let ne=()=>{if(!T)return;let Le=T.moved<6;T=null,Le?(p.orb?.nudge(.8),t.sfx("detent")):re||(re=requestAnimationFrame(O))};y.addEventListener("pointerup",ne),y.addEventListener("pointercancel",ne),st.push(()=>{cancelAnimationFrame(re),dt?.real&&p.hide()})}if(o==="orb-slider"){let y=n.querySelector("[data-cap]"),T=null,w=re=>{dt.cap=pa(re),y.setAttribute("aria-valuenow",Math.round(dt.cap*100))};y.addEventListener("pointerdown",re=>{T={x:re.clientX,v:dt.cap},y.setPointerCapture(re.pointerId),t.sfx("select")}),y.addEventListener("pointermove",re=>{T&&w(T.v+(re.clientX-T.x)/(y.offsetWidth-y.offsetHeight))});let Z=()=>{T&&(T=null,p.orb?.nudge(.5),dt.cap>.9?(w(1),t.sfx("confirm")):(w(0),t.sfx("select")))};y.addEventListener("pointerup",Z),y.addEventListener("pointercancel",Z),y.addEventListener("keydown",re=>{re.key==="ArrowRight"&&w(dt.cap+.1),re.key==="ArrowLeft"&&w(dt.cap-.1),re.key==="End"&&w(1),re.key==="Home"&&w(0)})}if((o==="orb-wave"||o==="background-pack")&&(mo(n),e.addBackdrop(ft.canvas),ft.set({horizon:.3,strength:1,scale:70}),ft.setExposure(o==="background-pack"?1:0,!0),o==="orb-wave"&&(n.addEventListener("pointerdown",y=>{if(y.target.closest("button"))return;let T=n.getBoundingClientRect(),w=y.clientY-T.top;w>T.height*.55&&(ft.impact(y.clientX-T.left,w),p.orb?.nudge(.7),t.sfx("detent"))}),n.querySelector("[data-drop]").addEventListener("click",()=>{dt.drop={vy:0,y:null,contacts:0},t.sfx("select")})),o==="background-pack"&&n.querySelectorAll("[data-env]").forEach(y=>y.addEventListener("click",()=>{ft.setExposure(+y.dataset.env),t.sfx("open"),n.querySelectorAll("[data-env]").forEach(T=>T.setAttribute("aria-checked",String(T===y)))}))),o==="crystal-controls"){n.querySelectorAll(".gb:not([disabled])").forEach(T=>T.addEventListener("click",()=>t.sfx("select"))),n.querySelector(".gsw").addEventListener("click",T=>{let w=T.currentTarget;w.setAttribute("aria-checked",String(w.getAttribute("aria-checked")!=="true")),t.sfx("select")}),n.querySelector(".gi").addEventListener("input",T=>{T.isTrusted&&t.sfx("type")});let y=n.querySelector(".grange");y.addEventListener("input",()=>{y.style.setProperty("--p",`${y.value}%`),t.sfx("level",y.value/100)})}}}let eo=2,Oo=(o,n="")=>`<span class="dev" data-dev><span class="dev-body"><span class="dev-screen"><img src="${o.cover.src}" alt="${he(n)}" draggable="false" decoding="async" fetchpriority="high"${n?' width="1600" height="1000"':""}></span><span class="dev-glare" aria-hidden="true"></span></span><span class="dev-floor" aria-hidden="true"></span></span>`;function Ci(o){r||o.querySelectorAll("[data-dev]").forEach(n=>{n.addEventListener("pointermove",x=>{let y=n.getBoundingClientRect();n.style.setProperty("--ry",`${((x.clientX-y.left)/y.width-.5)*10}deg`),n.style.setProperty("--rx",`${((x.clientY-y.top)/y.height-.5)*-8}deg`)}),n.addEventListener("pointerleave",()=>{n.style.removeProperty("--ry"),n.style.removeProperty("--rx")})})}let dp=o=>`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${o.name} \u2014 starter</title>
<!-- ${o.name} starter, from The Light Orb (free during early access; see the licence).
     The Orb comes from the hosted embed; change data-variant to any version, e.g. chrome. -->
<style>
:root{--bg:#F3F3F1;--ink:#262827;--muted:#616562;--line:rgba(38,40,39,.1)}
*{box-sizing:border-box}
body{margin:0;background:radial-gradient(90% 70% at 50% 30%,#ffffff,var(--bg) 70%);color:var(--ink);font:400 16px/1.5 "Helvetica Neue",Inter,system-ui,sans-serif;-webkit-font-smoothing:antialiased}
main{min-height:100vh;display:grid;place-items:center;align-content:center;gap:28px;padding:48px 20px;text-align:center}
.orb{width:min(300px,64vw);aspect-ratio:1}
h1{margin:0;font-weight:300;font-size:clamp(30px,6vw,52px);letter-spacing:-.02em}
blockquote{margin:0 auto;max-width:34em;color:var(--muted);font-weight:300}
blockquote cite{display:block;margin-top:8px;font-size:13px;font-style:normal}
nav{display:flex;flex-wrap:wrap;gap:12px;justify-content:center}
nav a{display:inline-flex;align-items:center;height:44px;padding:0 22px;border-radius:999px;color:var(--ink);text-decoration:none;font-weight:500;font-size:14px;
  background:linear-gradient(180deg,#fff,#f6f7f6 55%,#eceeec);box-shadow:inset 0 2px 1px #fff,inset 0 -3px 4px -2px rgba(150,156,152,.35),0 0 0 1px rgba(38,40,39,.06),0 8px 18px -10px rgba(38,40,39,.32);transition:transform .4s cubic-bezier(.3,1.7,.45,1)}
nav a:hover{transform:translateY(-1px)}nav a:active{transform:scale(.97)}
nav a:focus-visible{outline:2px solid var(--ink);outline-offset:3px}
</style>
</head>
<body>
<main>
  <div class="orb" data-light-orb data-variant="clear"></div>
  <h1>Hello.</h1>
  <blockquote>Your quotation here.<cite>Its author</cite></blockquote>
  <nav aria-label="Destinations"><a href="#products">Products</a><a href="#templates">Templates</a><a href="#studio">Studio</a><a href="#sound">Sound</a></nav>
</main>
<script type="module" src="https://thelightorb.com/embed/v1/orb.js"><\/script>
</body>
</html>
`,Ul=()=>{let o=St.length;return`${o} ${o===1?"template":"templates"}`};function Vl(){let o=St.length+eo;i.innerHTML=`
      <section class="dest tpl">
        <header class="dh"><h1>complete compositions</h1></header>
        <div class="folder" data-folder>
          <div class="folder-tab glass"><span>templates</span><small>${Ul()}${eo?` \xB7 ${eo} in the making`:""}</small></div>
          <div class="folder-body glass"><span class="folder-glow" aria-hidden="true"></span><span class="folder-num" data-fnum aria-hidden="true"></span>
            <div class="folder-track" data-track role="listbox" aria-label="Templates" tabindex="0">
              ${St.map((O,ne)=>`<button class="tcard glass" type="button" role="option" data-t="${ne}" aria-label="Open ${he(O.label??O.name)}">
                <span class="tcard-n">${String(ne+1).padStart(2,"0")}</span>
                <span class="tcard-cv">${Oo(O)}</span>
                ${O.isNew?'<span class="tcard-new">New</span>':""}${O.category?`<span class="tcard-tag">${he(O.category.toLowerCase())}</span>`:""}<span class="tcard-t">${he(O.label??O.name)}</span><span class="tcard-l">${he(O.line)}</span></button>`).join("")}
              ${Array.from({length:eo},(O,ne)=>`<div class="tcard glass soon" aria-hidden="true"><span class="tcard-n">${String(St.length+ne+1).padStart(2,"0")}</span><span class="tcard-cv"><span class="soon-orb"></span><span class="soon-lbl">In the making</span></span><span class="tcard-t">Next composition</span><span class="tcard-l">Joining the collection soon.</span></div>`).join("")}
            </div>
            <div class="folder-open" data-open hidden></div>
            <div class="folder-ctl" data-fctl><button class="gb gc small" type="button" data-fstep="-1" aria-label="Previous">${Ke.prev}</button><span class="count" data-fcount></span><button class="gb gc small" type="button" data-fstep="1" aria-label="Next">${Ke.next}</button></div>
          </div>
        </div>
      </section>${nt()}`;let n=i.querySelector("[data-track]"),x=[...n.children],y=i.querySelector("[data-fctl]"),T=0,w=O=>{x.forEach((ne,Le)=>{let P=Le-T+K/340,D=Math.abs(P);ne.style.transition=O||Q?"none":"",ne.style.transform=`translateX(calc(-50% + ${P*96}%)) translateZ(${-D*120}px) rotateY(${pa(-P*18,-30,30)}deg) scale(${1-Math.min(D,2)*.08})`,ne.style.zIndex=String(10-Math.round(D)),ne.style.opacity=String(D>2.2?0:1-D*.22),ne.classList.toggle("on",Le===T),ne.tagName==="BUTTON"&&ne.setAttribute("aria-selected",String(Le===T))}),i.querySelector("[data-fnum]").textContent=String(T+1).padStart(2,"0"),i.querySelector("[data-fcount]").textContent=T<St.length?`${String(T+1).padStart(2,"0")} / ${String(St.length).padStart(2,"0")}`:"In the making",i.querySelectorAll("[data-fstep]").forEach(ne=>{ne.disabled=+ne.dataset.fstep<0&&T===0||+ne.dataset.fstep>0&&T===o-1})},Z=O=>{let ne=pa(T+O,0,o-1);ne!==T&&(T=ne,t.sfx("detent")),w()};i.querySelectorAll("[data-fstep]").forEach(O=>O.addEventListener("click",()=>Z(+O.dataset.fstep))),n.addEventListener("keydown",O=>{O.key==="ArrowRight"&&(Z(1),O.preventDefault()),O.key==="ArrowLeft"&&(Z(-1),O.preventDefault())}),Ue(n,Z,()=>w());let re=O=>{let ne=St[O];t.sfx("open"),location.hash=ne.sector?Yo(Ra.find(Le=>Le.id===ne.sector)):`#/templates/${ne.id}`};x.forEach((O,ne)=>O.tagName==="BUTTON"&&O.addEventListener("click",Le=>{if(Fe){Le.preventDefault();return}re(ne)})),w(!0)}function cp(o){o.querySelectorAll("[data-vt]").forEach(n=>n.addEventListener("click",x=>{if(r||!document.startViewTransition||x.metaKey||x.ctrlKey)return;x.preventDefault();let y=n.getAttribute("href");o.querySelector("[data-dev]")?.style.setProperty("view-transition-name","tpl-device"),document.startViewTransition(()=>{history.pushState(null,"",y),ua()})}))}let Gl={fera:{what:"An editorial ecommerce website for luxury fashion and intimates. f\xE9ra is the fictional example brand: cinematic storytelling, warm colour photography and black-and-white portraits flow into a complete demo shop.",special:"A leopard opening film reveals the wordmark behind the animal. Asymmetric collection layouts alternate model portraits and studio photography; a compact view shows the pieces on their own.",pages:["Film-led homepage and collection stories","All products: editorial and compact views","Product pages with galleries and related pieces","Shopping bag with sizes and quantities","Demonstration checkout, with no real orders or payments"],responsive:"Layouts, spacing and image proportions adapt to desktop, tablet and phone. Touch controls and reduced-motion preferences are supported.",tech:"HTML, CSS and JavaScript, with responsive photography and a video-led opening."},"the-light-orb":{what:"The opening of this website as a starting point: the Orb hosts the page, a greeting arrives under it, a quotation follows and the visitor chooses where to go.",special:"The Orb is a live WebGL glass object, not a picture: it turns when dragged and answers a tap. The rest is quiet HTML and CSS around it.",pages:["One page: welcome, quotation and destination selector","Hosted Orb embed (any of its versions via data-variant)","Four destination links ready to rename"],responsive:"Fluid type and spacing; the Orb scales with the viewport and the destinations wrap onto several lines on phones.",tech:"Plain HTML and CSS with one ES module script (the hosted Orb embed, Three.js r186, WebGL 2). No framework, no build step. Current Chrome, Edge, Firefox and Safari.",use:"Edit the greeting, quotation and links. Change data-variant on the Orb to switch its material.",availability:"On request: write with Request it and Carla replies with the template.",starter:["One .html file you open in any browser","The live Orb from the hosted embed, any version","Greeting, quotation slot and four destination links, ready to edit","Fluid layout for phones and large screens"],full:["The arrival sequence: the Orb hosting the page as you scroll","Quotation scene and the destination selector with its motion","Narration and glass sound effects","Source files, documentation and a licence for the whole composition"]}};function Xl(){let o=St.find(te=>te.id===ge.id);if(!o){location.replace("#/templates");return}if(o.sector){location.replace(Yo(Ra.find(te=>te.id===o.sector)));return}let n=Gl[o.id]??{},x=(te,ye)=>ye?`<dt>${te}</dt><dd>${ye}</dd>`:"",y=da(o.id),T=(o.label??o.name).toLowerCase(),w=o.demo??"intro.html?skip#/",Z=o.demo?`<a class="gb small primary" href="${o.demo}" target="_blank" rel="noopener" aria-label="Open the full website, opens in a new tab">Open full website</a>`:"",re=Xa(o.id,o.name,{cls:o.demo?"gb small":"gb small primary",label:"Request it"});i.innerHTML=`
      <section class="pd tpd">
        <a class="back tl" href="#/templates">${Ke.back}<span>templates</span></a>
        <div class="pd-grid">
          <div class="tpd-stage">
            <div class="tpd-glass glass">
              <figure class="pd-stage cover-big" data-tcover>${Oo(o,`The beginning of the ${o.name} template.`)}
                <button class="gb small primary tpd-play" type="button" data-play-live aria-label="Play: scroll the real ${he(T)} website here">${Ke.play}<span>Scroll the website</span></button></figure>
              <div class="tpd-live" data-live hidden><div class="tpd-frame" data-frame><iframe title="${he(T)} \u2014 live preview" data-src="${w}"></iframe></div></div>
            </div>
            <div class="tpd-bar"><div class="segbar" role="radiogroup" aria-label="Preview">
              <button class="pill" role="radio" type="button" data-pv="cover" aria-checked="true">Cover</button>
              <button class="pill" role="radio" type="button" data-pv="1280" aria-checked="false">Desktop</button>
              <button class="pill" role="radio" type="button" data-pv="390" aria-checked="false">Phone</button></div>
              <span class="note" data-covermeta></span></div>
          </div>
          <div class="pd-info"><p class="kicker">${he(o.category??"Template")} \xB7 Templates ${String(St.indexOf(o)+1).padStart(2,"0")}</p><h1>${he(T)}</h1>${o.credit?`<p class="fo-label">${he(o.credit)}</p>`:""}<p class="lede">${he(n.what??o.line)}</p>
            <div class="buy">${kr(y,o.id)}<div class="acts eq">${Z}${re}${$a("template",o.id,o.name)}</div></div>
            <p class="note buy-note">${he(y.note.replace(/^Launch price · later \d+ €\. /,""))} ${Vr}${o.demo?" The demo runs on its own, with purchases disabled.":""}</p>
            <dl class="facts">
              ${x("Sections",(n.pages??o.includes).map(he).join(" \xB7 "))}
              ${x("Working features",(o.features??[]).map(he).join(" \xB7 "))}
              ${x("What makes it",he(n.special??""))}
              ${x("Responsive",he(n.responsive??""))}
              ${x("Built with",he(n.tech??""))}
              ${x("Format",o.format??(o.demo?"Ecommerce website \xB7 desktop, tablet and phone":"Single-page website \xB7 desktop and phone"))}
            </dl>
            <a class="studio-lock" href="#/design"><span><b>Want one like it for your brand?</b><small>Custom web design by The Light Orb</small></span></a>
          </div>
        </div>
      </section>${nt()}`,i.querySelector("[data-play-live]")?.addEventListener("click",()=>i.querySelector('[data-pv="1280"]').click()),Ci(i),i.querySelector("[data-tcover] [data-dev]")?.style.setProperty("view-transition-name","tpl-device"),_t(i,(te,ye)=>`#/templates/${ye}`),Ka(i,{audio:t});let O=i.querySelector("[data-tcover]"),ne=i.querySelector("[data-live]"),Le=i.querySelector("[data-frame]"),P=Le?.querySelector("iframe"),D=()=>{let te=+Le.dataset.w||1280,ye=te>700?800:844,ue=Math.min(1,ne.clientWidth/te);Object.assign(P.style,{width:`${te}px`,height:`${ye}px`,transform:`scale(${ue})`}),Le.style.height=`${ye*ue}px`,Le.style.width=`${te*ue}px`};Le&&i.querySelectorAll("[data-pv]").forEach(te=>te.addEventListener("click",()=>{Le&&i.querySelectorAll("[data-pv]").forEach($e=>$e.setAttribute("aria-checked",String($e===te))),t.sfx("press");let ye=te.dataset.pv,ue=()=>{O.hidden=!0,O.classList.remove("is-loading"),ne.hidden=!1,D()};if(ye==="cover"){O.hidden=!1,O.classList.remove("is-loading"),ne.hidden=!0;return}if(Le.dataset.w=ye,Xe("template_live_preview",{template:o.id,width:ye}),P.src){ue();return}O.hidden=!1,ne.hidden=!0,O.classList.add("is-loading"),P.addEventListener("load",()=>setTimeout(()=>{i.querySelector('[data-pv][aria-checked="true"]')?.dataset.pv!=="cover"?ue():O.classList.remove("is-loading")},1400),{once:!0}),P.src=P.dataset.src})),Le&&(addEventListener("resize",D),st.push(()=>removeEventListener("resize",D))),fetch(o.cover.meta).then(te=>te.json()).then(te=>{let ye=i.querySelector("[data-covermeta]");ye&&(ye.textContent=`Cover: a capture of the live website, ${te.captured}. Press play, or Desktop and Phone, to scroll the real site here.`)}).catch(()=>{})}let Kl=()=>Et?"https://thelightorb.com/#/templates":"#/templates",Jl=()=>Et?"https://thelightorb.com/":"#/";function Ql(o){let n=Cr(o.id),x=[...new Set(n.map(w=>w.category))],y=x.includes(ge.query.c)?ge.query.c:"All";i.innerHTML=`
      <section class="dest shop sector">
        <a class="back tl" href="${Kl()}">${Ke.back}<span>Templates</span></a>
        <header class="dh dh-row sector-h"><div><p class="kicker">Website templates</p><p class="sector-line">${he(o.line)}</p></div>
          <h1 class="relief" aria-label="${he(o.name)}"><span aria-hidden="true">${he(o.name.toUpperCase())}</span></h1></header>
        ${x.length>1?`<div class="shop-cats" role="toolbar" aria-label="Filter by category"><div class="segbar">${["All",...x].map(w=>`<button class="pill" type="button" data-cat="${he(w)}" aria-pressed="${w===y}">${he(w)}<span class="n">${w==="All"?n.length:n.filter(Z=>Z.category===w).length}</span></button>`).join("")}</div></div>`:""}
        <div class="file-grid sector-grid">${n.map(w=>`<article class="file glass" data-href="#/${o.id}/${w.id}" data-cat="${he(w.category)}">
          <div class="file-v site-v"><img src="${w.cover.src}" alt="" draggable="false" decoding="async" fetchpriority="high"><span class="file-ext">Website</span></div>
          <div class="file-m"><h3><a class="file-link" href="#/${o.id}/${w.id}">${he(w.name)}</a></h3><p class="file-c">${he(w.category)}</p><p>${he(w.line)}</p></div>
          <div class="file-a"><a class="gb small primary" href="#/${o.id}/${w.id}">Open</a><a class="gb small" href="${w.demo}" target="_blank" rel="noopener" aria-label="Full website, opens in a new tab">Full website</a></div></article>`).join("")}</div>
        <p class="note sector-more">More ${he(o.name.toLowerCase())} websites are in the making. Only finished, working websites are listed.</p>
      </section>${nt()}`,i.querySelectorAll(".file[data-href]").forEach(w=>w.addEventListener("click",Z=>{Z.target.closest("button, a")||(t.sfx("open"),location.hash=w.dataset.href)}));let T=()=>{i.querySelectorAll(".shop-cats [data-cat]").forEach(w=>w.setAttribute("aria-pressed",String(w.dataset.cat===y))),i.querySelectorAll(".sector-grid .file").forEach(w=>{w.hidden=y!=="All"&&w.dataset.cat!==y})};i.querySelectorAll(".shop-cats [data-cat]").forEach(w=>w.addEventListener("click",()=>{y=w.dataset.cat,t.sfx("select"),T()})),T()}function Zl(o){let n=Cr(o.id).find(re=>re.id===ge.id);if(!n){location.replace(`#/${o.id}`);return}document.title=`${n.name} \xB7 ${o.name} \xB7 The Light Orb`,i.innerHTML=`
      <section class="pd tpd">
        <a class="back tl" href="#/${o.id}">${Ke.back}<span>${he(o.name)}</span></a>
        <div class="pd-grid">
          <div class="tpd-stage">
            <div class="tpd-glass glass">
              <figure class="pd-stage cover-big" data-tcover>${Oo(n,`The beginning of the ${n.name} website.`)}
                <button class="gb small primary tpd-play" type="button" data-play-live aria-label="Play: scroll the real ${he(n.name)} website here">${Ke.play}<span>Scroll the website</span></button></figure>
              <div class="tpd-live" data-live hidden><div class="tpd-frame" data-frame><iframe title="${he(n.name)} \u2014 live preview" data-src="${n.demo}"></iframe></div></div>
            </div>
            <div class="tpd-bar"><div class="segbar" role="radiogroup" aria-label="Preview">
              <button class="pill" role="radio" type="button" data-pv="cover" aria-checked="true">Cover</button>
              <button class="pill" role="radio" type="button" data-pv="1280" aria-checked="false">Desktop</button>
              <button class="pill" role="radio" type="button" data-pv="390" aria-checked="false">Phone</button></div>
              <span class="note" data-covermeta></span></div>
          </div>
          <div class="pd-info"><p class="kicker">${he(n.category)} \xB7 ${he(o.name)} ${String(Cr(o.id).indexOf(n)+1).padStart(2,"0")}</p><h1>${he(n.name)}</h1><p class="lede">${he(n.line)}</p>
            <div class="buy">${kr(da(n.id),n.id)}<div class="acts eq"><a class="gb small primary" href="${n.demo}" target="_blank" rel="noopener" aria-label="Open the full website, opens in a new tab">Open full website</a>${$a("template",`${o.id}-${n.id}`,n.name)}</div></div>
            <p class="note buy-note">${da(n.id).note.replace(/^Launch price · later \d+ €\. /,"")} ${Vr} In the demo, the shop keeps a local cart only, with no payments or orders.</p>
            <dl class="facts"><dt>Sections</dt><dd>${n.sections.map(he).join(" \xB7 ")}</dd><dt>Working features</dt><dd>${n.features.map(he).join(" \xB7 ")}</dd><dt>Format</dt><dd>Single-page website \xB7 desktop and phone</dd></dl>
            <a class="studio-lock" href="${Et?"https://thelightorb.com/#/design":"#/design"}"><span><b>Want one like it for your brand?</b><small>Custom web design by The Light Orb</small></span></a>
            <p class="note"><a href="${Jl()}">\u2190 The Light Orb</a></p>
          </div>
        </div>
      </section>${nt()}`,Ci(i),_t(i,()=>`#/${o.id}/${n.id}`);let x=i.querySelector("[data-tcover]"),y=i.querySelector("[data-live]"),T=i.querySelector("[data-frame]"),w=T.querySelector("iframe"),Z=()=>{let re=+T.dataset.w||1280,O=re>700?800:844,ne=Math.min(1,y.clientWidth/re);Object.assign(w.style,{width:`${re}px`,height:`${O}px`,transform:`scale(${ne})`}),T.style.height=`${O*ne}px`,T.style.width=`${re*ne}px`};i.querySelectorAll("[data-pv]").forEach(re=>re.addEventListener("click",()=>{i.querySelectorAll("[data-pv]").forEach(Le=>Le.setAttribute("aria-checked",String(Le===re))),t.sfx("press");let O=re.dataset.pv,ne=()=>{x.hidden=!0,x.classList.remove("is-loading"),y.hidden=!1,Z()};if(O==="cover"){x.hidden=!1,x.classList.remove("is-loading"),y.hidden=!0;return}if(T.dataset.w=O,Xe("template_live_preview",{template:n.id,width:O}),w.src){ne();return}x.hidden=!1,y.hidden=!0,x.classList.add("is-loading"),w.addEventListener("load",()=>setTimeout(()=>{i.querySelector('[data-pv][aria-checked="true"]')?.dataset.pv!=="cover"?ne():x.classList.remove("is-loading")},1400),{once:!0}),w.src=w.dataset.src})),i.querySelector("[data-play-live]").addEventListener("click",()=>i.querySelector('[data-pv="1280"]').click()),addEventListener("resize",Z),st.push(()=>removeEventListener("resize",Z)),fetch(n.cover.meta).then(re=>re.json()).then(re=>{let O=i.querySelector("[data-covermeta]");O&&(O.textContent=`Cover: a capture of the live website, ${re.captured}. Press play, or Desktop and Phone, to scroll the real site here.`)}).catch(()=>{})}function ed(){let o=t.prefs.voice,n=[...Xi.map(D=>({group:D.full?"voices":"more",key:`voice_audition.${D.id}`,clip:"voice_audition",voice:D.id,title:D.name,tag:`${D.accent} \xB7 ${D.gender}`,sub:D.line,use:D.id,note:D.full?"":`Page narration in ${D.name}; other guide lines in ${qa(D.lines).name}.`})),...["home","products","templates","studio","sound"].map(D=>({group:"guide",key:`${D}.${o}`,clip:D,voice:o,title:D==="home"?"Welcome":D[0].toUpperCase()+D.slice(1),sub:so[D]})),...jr.map(D=>({group:"sfx",key:`sfx.${D.id}`,url:D.file,title:D.name,sub:D.line}))],x=(D,te,ye,ue=!0)=>`<details class="sg"${ue?" open":""}><summary><h2>${te}</h2><span class="sg-n">${n.filter($e=>$e.group===D).length}</span><p>${ye}</p></summary><div class="sgrid">${n.filter($e=>$e.group===D).map($e=>`
      <article class="si si-row"><button class="si-play gb gc small" type="button" data-play="${$e.key}" aria-label="Play ${he($e.title)}">${Ke.play}</button>
        <div class="si-t"><h3>${he($e.title)}${$e.tag?`<span class="file-ext">${he($e.tag)}</span>`:'<span class="file-ext">.m4a</span>'}</h3><p>${he($e.sub)}</p>${$e.note?`<p class="note">${he($e.note)}</p>`:""}</div>
        <div class="si-w" data-wave="${$e.key}" role="slider" tabindex="0" aria-label="Position in ${he($e.title)}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><canvas></canvas></div>
        <div class="si-m"><span class="si-d" data-dur="${$e.key}">\u2013:\u2013\u2013</span></div>
        <div class="si-x eq">${$e.use===o?'<span class="gb small" aria-label="Heart is the guide\u2019s voice"><span>Guide voice</span></span>':""}${$e.group!=="guide"?qr({id:`sound-${$e.key}`}):""}${$a("sound",$e.key,$e.title)}</div></article>`).join("")}</div></details>`;i.innerHTML=`
      <section class="dest snd-dest">
        ${It("sound")}
        <header class="dh"><h1>Voices and sounds</h1><p class="dh-l">Twelve neural voices, each reading the same line. The guide always speaks with <b>${he(qa(o).name)}</b>, the voice that says hello.</p></header>
        ${x("voices","Guide voices","Each voice reading the same line. The guide itself always speaks with Heart.")}
        ${x("more","More voices","Different characters for the guide. Compare them on the same line.",!1)}
        ${x("guide","Guide narration",`What the guide says on each page, in ${he(qa(o).name)}\u2019s voice.`,!1)}
        ${x("sfx","Interface sounds","Short, quiet sounds for touch, panels and wheels.")}
      </section>${nt()}`,i.querySelectorAll(".si").forEach(D=>{D.querySelector('[data-play^="sfx."]')&&(D.querySelector(".file-ext").textContent=".wav")}),_t(i,()=>"#/sound");let y=new Map,T=(D,te)=>{let ye=i.querySelector(`[data-dur="${CSS.escape(D)}"]`);ye&&(ye.textContent=te)},w=new Set,Z=D=>{w.has(D.key)||(w.add(D.key),(D.url?t.peaksUrl(D.url,80):t.peaks(D.clip,D.voice,80)).then(te=>{y.set(D.key,te),T(D.key,td(te.duration))}).catch(()=>{w.delete(D.key),T(D.key,"Unavailable")}))},re="IntersectionObserver"in window?new IntersectionObserver(D=>D.forEach(te=>{if(!te.target.isConnected){re.unobserve(te.target);return}if(te.isIntersecting){re.unobserve(te.target);let ye=n.find(ue=>ue.key===te.target.dataset.wave);ye&&Z(ye)}}),{rootMargin:"200px 0px"}):null;i.querySelectorAll("[data-wave]").forEach(D=>re?re.observe(D):Z(n.find(te=>te.key===D.dataset.wave))),Io=n;let O=D=>D.url?D.key:`${D.clip}.${D.voice}`;La(i);let ne=(D,te=0)=>(Z(D),D.url?t.playUrl(D.key,D.url,{from:te}):t.play(D.clip,{voice:D.voice,kind:"audition",from:te}));i.querySelectorAll("[data-play]").forEach(D=>D.addEventListener("click",()=>{let te=n.find(ue=>ue.key===D.dataset.play),ye=O(te);t.state.clip===ye&&t.playing?t.pause():t.state.clip===ye&&t.state.status==="paused"?t.resume():ne(te)})),i.querySelectorAll("[data-wave]").forEach(D=>{let te=n.find(Pe=>Pe.key===D.dataset.wave),ye=O(te),ue=!1,$e=Pe=>{let Ze=D.getBoundingClientRect();return pa((Pe.clientX-Ze.left)/Ze.width)};D.addEventListener("pointerdown",async Pe=>{ue=!0,D.setPointerCapture(Pe.pointerId);let Ze=$e(Pe);t.state.clip!==ye&&await ne(te),t.seek(Ze)}),D.addEventListener("pointermove",Pe=>{ue&&t.state.clip===ye&&t.seek($e(Pe))}),D.addEventListener("pointerup",()=>{ue=!1}),D.addEventListener("keydown",Pe=>{t.state.clip!==ye||!t.duration||(Pe.key==="ArrowRight"&&t.seek(t.position+1/t.duration),Pe.key==="ArrowLeft"&&t.seek(t.position-1/t.duration))})});let Le=0,P=()=>{if(Le=requestAnimationFrame(P),Io!==n){cancelAnimationFrame(Le);return}for(let D of i.querySelectorAll("[data-wave]")){let te=n.find(Pa=>Pa.key===D.dataset.wave);if(!te)continue;let ye=O(te),ue=y.get(te.key),$e=D.firstElementChild,Pe=D.getBoundingClientRect();if(Pe.bottom<0||Pe.top>innerHeight)continue;let Ze=t.state.clip===ye,ea=Ze?t.position:0,Oa=Ze?t.state.energy:0,pt=Ze&&t.playing;D.setAttribute("aria-valuenow",Math.round(ea*100));let Pt=i.querySelector(`[data-play="${CSS.escape(te.key)}"]`);if(Pt&&Pt.dataset.on!==String(pt)&&(Pt.dataset.on=String(pt),Pt.innerHTML=pt?Ke.pause:Ke.play,Pt.setAttribute("aria-label",`${pt?"Pause":"Play"} ${te.title}`)),!ue)continue;let kt=Math.min(devicePixelRatio||1,2);$e.width!==Math.round(Pe.width*kt)&&($e.width=Math.round(Pe.width*kt),$e.height=Math.round(Pe.height*kt));let ta=$e.getContext("2d");ta.setTransform(kt,0,0,kt,0,0),ta.clearRect(0,0,Pe.width,Pe.height);let ma=ue.bins.length,Ia=Math.min(2,Pe.width/ma*.4),Bo=Math.max(.5,(Pe.width-Ia*(ma-1))/ma),ud=Pe.height/2;for(let Pa=0;Pa<ma;Pa++){let Di=(Pa+.5)/ma<=ea,gd=Di&&Math.abs((Pa+.5)/ma-ea)<2.5/ma?Oa:0,Fi=Math.max(2,(ue.bins[Pa]*.9+gd*.2)*(Pe.height-4));ta.fillStyle=Di?"#262827":"rgba(38,40,39,.2)",ta.beginPath(),ta.roundRect(Pa*(Bo+Ia),ud-Fi/2,Bo,Fi,Bo/2),ta.fill()}}};P(),st.push(()=>cancelAnimationFrame(Le))}let td=o=>`${Math.floor(o/60)}:${String(Math.round(o%60)).padStart(2,"0")}`;function ad(){i.innerHTML=Xn()+nt(),mr(i,{sfx:t.sfx})}function rd(){if(xt&&(xt.leave(),xt=null),!0){i.innerHTML="",xt=hs({api:e,audio:t,top:d,page:i,query:ge.query,ICON:Ke,flash:q,product:p,store:gt});return}i.innerHTML=`
      <section class="st-lock">
        <div class="lock-blur" aria-hidden="true"><i class="lb-bar"></i><i class="lb-sph"></i><i class="lb-ins"></i></div>
        <div class="lock-card glass dark">
          <span class="lock-i">${Ke.lock}</span>
          <p class="kicker">Studio</p><h1>For members</h1>
          <p>Shape the sphere: its material, its colour and what moves inside it. Studio opens with membership.</p>
          <div class="acts eq"><a class="gb small primary" href="#/membership">See membership</a><a class="gb small" href="#/products">Browse products</a></div>
        </div>
      </section>`}function od(o,n,{W:x,H:y}){let T=t.energy(),w=t.playing&&(t.state.kind==="guide"||t.state.kind==="audition"&&ge.name==="sound");a.setSpeech(w&&!Ro()?T*(r?.35:.9):0),Ht+=((w&&!Ro()||we?1:0)-Ht)*Math.min(1,n*(w?4:1.2));{let O=o-je,ne=O<0?0:O<3.5?za(O/.4):1-za((O-3.5)/1.6);a.setRibbon?.(Math.max(ne,Ht))}p.orb?.setSpeech(t.playing&&t.state.kind==="audition"&&Ro()?T*(r?.35:1):0);let Z=x<700,re;if(xt)re=xt.frame(o,n,{W:x,H:y}),p.frame(re.product??null);else if(ge.name==="home"&&!Ho)re=cd(x,y,Z);else{let O=ld(x,y,Z);if(Z){let ne=performance.now()-Wa;Do+=((ne<700?.7:1)-Do)*Math.min(1,n*6),O.vis=Do}o-Oi>.18&&(Oi=o,ji=!(t.playing||we)&&(sd(O)||matchMedia("(pointer:coarse)").matches&&!!document.activeElement?.matches("input,textarea,select"))),sr+=((ji?1:0)-sr)*Math.min(1,n*7),O.x+=(x-(Z?15:17)-O.x)*sr,O.d+=((Z?30:34)-O.d)*sr,O.vis=Math.max(O.vis*(1-sr*.25),sr>.5?.62:0),re={warm:0,orb:O,emission:be.emission}}if(!xt){let O=pd(x,y,n);p.frame(O),O?.ground&&(re.grounds||=[]).push({y:O.ground,x:O.x,d:O.d})}return X=xt?null:re.orb,dd(xt?re.product&&ge.name==="studio"&&nd()==="orb"?{...re.product,passive:!0}:null:re.orb),re}let zi=null,Io=[],id=()=>Io.map(o=>({id:`sound-${o.key}`,name:o.title,href:"#/sound"})),nd=()=>xt?.draft?.family??"orb",Po=null;addEventListener("pointerdown",o=>{Po=ge.name==="studio"&&g.classList.contains("passive")&&!g.hidden?{x:o.clientX,y:o.clientY,t:performance.now()}:null},!0),addEventListener("pointerup",o=>{let n=Po;if(Po=null,!n||Math.hypot(o.clientX-n.x,o.clientY-n.y)>5||performance.now()-n.t>350)return;let x=g.getBoundingClientRect();Math.hypot(o.clientX-(x.left+x.width/2),o.clientY-(x.top+x.height/2))>x.width/2||o.target.closest?.("button,a,input,select,label,.sx-ins,.st-top")||g.click()},!0);let Ta={x:0,y:0,t:0,v:0};addEventListener("pointermove",o=>{if(o.pointerType!=="mouse"||o.buttons)return;let n=performance.now(),x=Math.hypot(o.clientX-Ta.x,o.clientY-Ta.y),y=Math.max(8,n-Ta.t);if(x<2)return;Ta.v+=(x/y*1e3-Ta.v)*.35,Ta.x=o.clientX,Ta.y=o.clientY,Ta.t=n;let T=o.target.closest?.("[data-guide]")?"orb":o.target.closest?.(".gb,.gsw,.gi,.gsel,.pill,.arc-c,.dg-c,button,a")?"glass":"air";t.motion(Math.min(1,Ta.v/2e3),T)},{passive:!0});let nr=null;addEventListener("pointermove",o=>{if(ge.name!=="studio"||!(o.buttons&1)||!o.target.closest?.("[data-view], input[type=range]")){nr=null;return}let n=performance.now();if(nr){let x=Math.hypot(o.clientX-nr.x,o.clientY-nr.y)/Math.max(8,n-nr.t)*1e3;t.friction(Math.min(1,x/700))}nr={x:o.clientX,y:o.clientY,t:n}},{passive:!0});let Ro=()=>!1,Do=1,sr=0,ji=!1,Oi=0,Ii="p,h1,h2,h3,h4,li,dd,dt,a,button,input,select,textarea,label,img,figcaption,blockquote,small,b,em,i,code,pre,form,summary,iframe,[role=slider]";function sd(o){let n=o.d/2+6;for(let[x,y]of[[0,0],[-n,0],[0,-n],[-n*.7,-n*.7],[-n,n*.5]])for(let T of document.elementsFromPoint(o.x+x,o.y+y))if(!(T===g||T.closest?.(".lo-top")||T.tagName==="CANVAS")){if(!i.contains(T)){if(T===document.body||T===document.documentElement)break;continue}if(T.matches(Ii)||T.closest(Ii))return!0;break}return!1}let Pi=0,Fo=()=>{Pi=parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--lo-safe-bottom"))||0};Fo(),addEventListener("resize",Fo),window.visualViewport?.addEventListener("resize",Fo);let ld=(o,n,x)=>({x:o-(x?34:50),y:n-Pi-(x?38:52),d:x?40:50,vis:1});function dd(o){let n=o&&(o.vis??1)>.5;if(g.hidden=!n,g.classList.toggle("passive",!!o?.passive),n){let x=Math.max(44,o.d);Object.assign(g.style,{left:`${pa(o.x-x/2,0,innerWidth-x)}px`,top:`${pa(o.y-x/2,0,innerHeight-x)}px`,width:`${x}px`,height:`${x}px`})}}function cd(o,n,x){let y=i.scrollTop/n,T=i.querySelector("[data-welcopy]"),w=i.querySelector("[data-qt]"),Z=i.querySelector(".wel-ctl"),re=1-za((y-.04)/.2),O=Ot[it],ne=O?.getBoundingClientRect(),Le=(i.querySelector(".qt")?.offsetTop??n)/n,P=(i.querySelector("#select")?.offsetTop??2*n)/n,D=i.querySelector("#sel-t"),te=D?(D.getBoundingClientRect().top+i.scrollTop-i.getBoundingClientRect().top)/n:2,ye=te-.8,ue=np(y,.13,.3,ye-.22,ye),$e=[...re>.01?[T,Z]:[],...ue>.01?[w]:[],D,...Ot,i.querySelector(".arc-ctl"),i.querySelector(".sel-more"),i.querySelector(".ft")].filter(Boolean).map(kt=>kt.getBoundingClientRect()).filter(kt=>kt.width&&kt.height&&kt.bottom>0&&kt.top<n&&kt.right>0&&kt.left<o).map(({left:kt,top:ta,right:ma,bottom:Ia})=>({left:kt,top:ta,right:ma,bottom:Ia}));T&&(T.style.setProperty("--wipe",re.toFixed(3)),T.style.visibility=re<.01?"hidden":"",T.classList.toggle("leaving",re<.97)),Z&&(Z.style.setProperty("--wipe",re.toFixed(3)),Z.style.visibility=re<.01?"hidden":""),w&&(w.style.setProperty("--wipe",ue.toFixed(3)),w.style.transform=`translateY(${(20*(1-za((y-.13)/.17))-24*za((y-ye+.22)/.22)).toFixed(1)}px)`,w.style.visibility=ue<.01?"hidden":"");let Pe=n-Gt,Ze=x?pa(Math.min(o*.42,Pe*.3),110,240):pa(Math.min(o*.19,n*.28),120,280),ea={x:o/2,y:x?Gt+Pe*.25:n*.29,d:Ze},Oa={x:o/2,y:n*.87,d:Ze*.3},pt=za((y-.08)/Math.max(.3,Le-.5)),Pt={x:Lr(ea.x,Oa.x,pt),y:Lr(ea.y,Oa.y,pt),d:Lr(ea.d,Oa.d,pt)};if(O){let kt=ne,ta=za((y-ye+.1)/.2);if(ta>0){let ma=x?40:50,Ia={x:Lt?kt.left+kt.width/2:o/2,y:kt.bottom+44,d:ma};Pt={x:Lr(Pt.x,Ia.x,ta),y:Lr(Pt.y,Ia.y,ta),d:Lr(Pt.d,Ia.d,ta)}}}return{orb:{...Pt,vis:1},guideAvoid:$e,warm:1,ground:{y:Pt.y+Pt.d/2},emission:be.emission}}function pd(o,n,x){if(ge.name==="sound"&&zi?.isConnected){let y=zi.getBoundingClientRect(),T=Math.min(y.width,y.height)*.78;return y.bottom>0?{x:y.left+y.width/2,y:y.top+y.height/2,d:T,vis:1,ground:y.top+y.height/2+T/2}:null}if(ge.name==="products"&&!ge.id){let y=i.querySelector("[data-orbslot]");if(!y)return null;let T=y.getBoundingClientRect(),w=y.closest(".pc")?.classList.contains("on"),Z=Math.min(T.width,T.height)*.74;return T.width>10?{x:T.left+T.width/2,y:T.top+T.height/2,d:Z,vis:w?1:.7,ground:T.top+T.height/2+Z/2}:null}if(ge.name==="products"&&ge.id&&dt?.el?.isConnected){let y=dt,T=y.el.getBoundingClientRect();if(y.live){let w=y.host.getBoundingClientRect();if(w.width<10||w.bottom<0||w.top>n)return null;let Z=Math.min(w.width,w.height)*.8;return{x:w.left+w.width/2,y:w.top+w.height/2,d:Z,vis:1,ground:w.top+w.height/2+Z/2}}if(y.id==="orb"){if(!y.real)return null;let w=y.el.querySelector("[data-sph]")?.getBoundingClientRect();if(!w||w.width<10||w.bottom<0||w.top>n)return null;let Z=Math.min(w.width,w.height)*.8;return{x:w.left+w.width/2,y:w.top+w.height/2,d:Z,vis:1,snap:!0}}if(y.id==="orb-slider"){let w=y.el.querySelector("[data-cap]");if(!w)return null;let Z=w.getBoundingClientRect(),re=Z.height*.84,O=(Z.height-re)/2;return{x:Z.left+O+re/2+y.cap*(Z.width-Z.height),y:Z.top+Z.height/2,d:re,vis:1,snap:!0}}if(y.id==="orb-wave"||y.id==="background-pack"){let w=Math.min(96,T.width*.16),Z=T.height*.7+w*.1,re=Z-w/2;if(y.drop){let O=y.drop;O.y==null&&(O.y=-T.height*.45),O.vy+=2600*x,O.y+=O.vy*x,O.y>=0&&(O.y=0,ft.impact(T.width/2,Z,pa(O.vy/1400)),p.orb?.nudge(.8),t.sfx("detent"),O.vy*=-.38,(++O.contacts>2||Math.abs(O.vy)<120)&&(y.drop=null)),re+=y.drop?y.drop.y:0}return ft.setOrb({x:T.width/2,y:re,d:w}),{x:T.left+T.width/2,y:T.top+re,d:w,vis:1,snap:!!y.drop}}}return null}let Ri=()=>{let o=document.activeElement;if(ge.name!=="design"||!matchMedia("(pointer:coarse)").matches||!o?.matches(".iq input:not([type=radio]):not([type=checkbox]),.iq textarea")||!i.contains(o))return;let n=window.visualViewport,x=o.getBoundingClientRect(),y=Math.max(n?.offsetTop||0,c.getBoundingClientRect().bottom)+12,T=(n?.offsetTop||0)+(n?.height||innerHeight)-16;(x.top<y||x.bottom>T)&&(i.scrollTop+=x.top-(y+Math.max(0,(T-y-Math.min(x.height,T-y))/2)))};i.addEventListener("focusin",()=>requestAnimationFrame(Ri)),window.visualViewport?.addEventListener("resize",()=>requestAnimationFrame(Ri)),addEventListener("resize",()=>{ge.name==="home"&&S(!0)}),/^(localhost|127\.0\.0\.1)$/.test(location.hostname)&&(window.__lo={audio:t,worldPreview:ft,product:p,store:gt,readableTexts:()=>[...new Set([...i.querySelectorAll(Qe)].map(ae).filter(Boolean))].map(o=>{let n=V(o);return{id:pe(n),text:n}}),linkLabels:()=>[...i.querySelectorAll("a,button,[data-href],.arc-c,.dg-c")].filter(o=>!o.closest(".hd,.sx")&&V(o)).map(o=>{let n=V(o);return{id:pe(n),text:n}}),get studio(){return xt},get route(){return ge},get sel(){return it},get psel(){return ha}});try{Object.keys(sessionStorage).filter(o=>o.startsWith("lo:scroll:")||o==="lo:sel").forEach(o=>sessionStorage.removeItem(o))}catch{}it=0,rn();{let o=d.querySelector(".hd"),n=()=>{Gt=Math.round(o.getBoundingClientRect().height)||84,document.documentElement.style.setProperty("--hd-h",`${Gt}px`)};n(),window.ResizeObserver?new ResizeObserver(n).observe(o):addEventListener("resize",n)}ua(),U();{let o=()=>[...new Set([...St,...Ra.flatMap(n=>Cr(n.id))].map(n=>n.cover?.src).filter(Boolean))].forEach(n=>{let x=new Image;x.decoding="async",x.src=n});(window.requestIdleCallback??(n=>setTimeout(n,1500)))(o,{timeout:4e3})}return{frame:od,audio:t,get route(){return ge},get studio(){return xt},reapply:()=>H()}}function Ti(e,a){let r=document.createElement(e);return r.className=a,r}var Ao={hostDuration:.95,follow:10,damping:.92,pearl:[243,243,241],chamber:[23,26,25],whiten:2.2},or=matchMedia("(prefers-reduced-motion: reduce)").matches,Zr=(e,a=0,r=1)=>Math.min(r,Math.max(a,e)),ir=(e,a,r)=>e+(a-e)*r,zl=e=>{let a=Zr(e);return a<.5?4*a*a*a:1-(-2*a+2)**3/2},jl=(e,a,r)=>e.map((t,l)=>ir(t,a[l],r)),Co=(e,a=1)=>`rgba(${e[0]|0},${e[1]|0},${e[2]|0},${a})`,Ol=!1;document.addEventListener("lightorb:intro-complete",e=>Mi(e.detail));window.__lightorbIntroComplete&&Mi(window.__lightorbIntroComplete.detail);document.body.classList.contains("static")&&Mi(null);function lp(){let e=document.createElement("div");e.style.cssText="position:absolute;left:0;top:0;border-radius:50%;pointer-events:none;will-change:transform;background:radial-gradient(circle at 34% 28%,#fff 0 10%,rgba(255,255,255,.55) 24%,rgba(225,228,230,.35) 58%,rgba(170,176,180,.45) 100%);box-shadow:inset 0 0 0 1px rgba(255,255,255,.7),inset 0 -12px 24px rgba(120,126,130,.18),0 18px 30px -18px rgba(38,40,39,.45)";let a=()=>a,r={element:e,place(t){e.style.width=e.style.height=`${t.d}px`,e.style.transform=`translate(${t.x-t.d/2}px,${t.y-t.d/2}px)`,e.style.opacity=t.visibility??1}};return new Proxy(r,{get:(t,l)=>l in t?t[l]:a})}function Mi(e){if(Ol)return;let r=document.querySelector(".intro").querySelector(".intro-world"),t=e?.orb??lp();Ol=!0;for(let H of document.querySelectorAll(".intro .cue, .skip"))H.setAttribute("aria-hidden","true"),H.inert=!0;let l=document.createElement("style");l.textContent=".x-surface,.x-orb{position:fixed;inset:0;pointer-events:none}.x-surface{z-index:6;width:100%;height:100%}.x-orb{z-index:30}",document.head.append(l);let p=document.createElement("canvas");p.className="x-surface",p.setAttribute("aria-hidden","true");let i=document.createElement("div");i.className="x-orb",document.body.append(p,i),i.append(t.element),t.attachPointer(document.createElement("div"))();let d=p.getContext("2d");t.prepareTone("ivory"),t.prepareTone("dark");let c=0,f=0,g=1,b="",E=()=>{b="",c=Math.max(1,innerWidth),f=Math.max(1,innerHeight),g=Math.min(devicePixelRatio||1,1.5),p.width=Math.round(c*g),p.height=Math.round(f*g)};E(),addEventListener("resize",E),p.addEventListener("contextrestored",()=>{b=""});let Y=performance.now()/1e3,s={x:0,y:0,d:0,vx:0,vy:0,vd:0,from:null,hosted:!1},$=new Set,v=null,z=null,N=0,j=1,F=1,_=1,X=Y,M={left:.65,right:.55,env:.5,exposure:0,yaw:0,pitch:0,platform:!0},L=(H,u)=>{let C=performance.now()/1e3,I=Zr(C-X,0,.05);X=C,s.from||(s.from={x:H.x,y:H.y,d:H.d}),v=z?.frame(C,I,{W:c,H:f})??null;let B=v?.orb??{x:c/2,y:f*.42,d:Math.min(c*.3,f*.42)},R=or?1:zl((C-Y)/Ao.hostDuration);if(!s.hosted)s.x=ir(s.from.x,B.x,R),s.y=ir(s.from.y,B.y,R),s.d=ir(s.from.d,B.d,R),R>=1&&(s.hosted=!0,t.attachPointer(document.createElement("div"))(),z?.reapply?.(),t.setMono?.(!1));else if(or||v?.snap)s.x=B.x,s.y=B.y,s.d=B.d,s.vx=s.vy=s.vd=0;else{let qe=Ao.follow,Oe=Ao.damping;s.vx+=(qe*qe*(B.x-s.x)-2*Oe*qe*s.vx)*I,s.x+=s.vx*I,s.vy+=(qe*qe*(B.y-s.y)-2*Oe*qe*s.vy)*I,s.y+=s.vy*I,s.vd+=(qe*qe*(B.d-s.d)-2*Oe*qe*s.vd)*I,s.d+=s.vd*I}s.hosted&&!s.hostedAt&&(s.hostedAt=C);let ce=or?1:zl((C-Y-.25)/Ao.whiten),ze=Math.min(v?.warm??1,1-ce);j=or?ze:ir(j,ze,.2),N=ir(N,v?.room==="chamber"?1:0,or?1:.12),F=ir(F,v?.orb?.vis??1,or?1:.14);let Me=1;for(let qe of v?.guideAvoid??[]){let Oe=Zr(s.x,qe.left,qe.right),Ve=Zr(s.y,qe.top,qe.bottom);Me=Math.min(Me,Zr((Math.hypot(s.x-Oe,s.y-Ve)-s.d/2)/4))}_=F*Me,Number.isFinite(s.x+s.y+s.d)||(console.warn("orb pose NaN",JSON.stringify(B),JSON.stringify(s)),Object.assign(s,{x:B.x,y:B.y,d:B.d,vx:0,vy:0,vd:0}));let xe=b;ee();let me=j<.002;return s.hosted&&(t.setIdleSkip?.(!0),(b!==xe||!me||$.size)&&t.refresh?.()),{...H,x:s.x,y:s.y,d:s.d,squash:0,contact:0,worldY:me?-9999:s.y,hideWorld:me,visibility:_,emission:H.emission*(v?.emission??1),raster:Math.ceil(Math.max(s.d,B.d,140)*1.06)}};if(e?.orb)e.takeOver(L);else{let H=()=>{t.place(L({x:c/2,y:f/2,d:0,emission:1})),requestAnimationFrame(H)};requestAnimationFrame(H)}try{ee()}catch{}try{t.setBackdrop((H,u)=>U(H,u,s))}catch(H){console.warn("backdrop",H)}let A=(()=>{try{let H=document.createElement("canvas").getContext("2d");return H.filter="blur(1px)",H.filter==="blur(1px)"}catch{return!1}})(),W=document.createElement("canvas"),k=W.getContext("2d");function q(H,u,C,I){return W.width!==I&&(W.width=W.height=I),k.globalCompositeOperation="copy",k.drawImage(r,H,u,C,C,0,0,I,I),k.globalCompositeOperation="saturation",k.fillStyle="#808080",k.fillRect(0,0,I,I),k.globalCompositeOperation="destination-in",k.drawImage(r,H,u,C,C,0,0,I,I),k.globalCompositeOperation="source-over",W}function U(H,u,C){let I=C.d/u.diameter,B=u.extent*I,R=C.x-B/2,ce=C.y-B/2,ze=u.extent/B,Me=xe=>xe.width>0&&xe.height>0;if(H.fillStyle=Co(xa().pearl),H.fillRect(0,0,u.extent,u.extent),j>.002&&Me(r)){let xe=r.width/Math.max(1,innerWidth),me=!document.documentElement.classList.contains("warm");me&&A&&(H.filter="grayscale(1) contrast(1.06)"),me&&!A?H.drawImage(q(R*xe,ce*xe,B*xe,u.extent),0,0):H.drawImage(r,R*xe,ce*xe,B*xe,B*xe,0,0,u.extent,u.extent),me&&A&&(H.filter="none")}Me(p)&&H.drawImage(p,R*g,ce*g,B*g,B*g,0,0,u.extent,u.extent);for(let xe of $){if(!xe.isConnected||!Me(xe))continue;let me=xe.getBoundingClientRect();me.right<R||me.left>R+B||me.bottom<ce||me.top>ce+B||H.drawImage(xe,(me.left-R)*ze,(me.top-ce)*ze,me.width*ze,me.height*ze)}}function ee(){let H=1-j,u=H>0&&H<.999,C=JSON.stringify([xa(),c,f,g,H>0,u||v?.glows?.length?H:0,N>.002?N:0,u?[s.x,s.y]:0,v?.glows,v?.grounds,N>.002?[M,v?.stage,v?.product?.x,v?.product?.d,v?.product?.ground]:0]);if(C===b)return;if(d.setTransform(g,0,0,g,0,0),d.clearRect(0,0,c,f),H>0){d.globalAlpha=1;let B=xa(),R=B.pearl,ce=d.createLinearGradient(0,0,0,f);if(ce.addColorStop(0,Co(jl(R,B.top,.5))),ce.addColorStop(.6,Co(R)),ce.addColorStop(1,Co(jl(R,B.low,.55))),d.fillStyle=ce,d.fillRect(0,0,c,f),oe(c*.62,-f*.12,Math.max(c*.85,f*.55),B.sky,B.skyA),oe(c*.05,f*1.05,c*.45,B.mass,B.massA),d.globalAlpha=1,H<.999){let ze=Math.hypot(c,f),Me=s.x||c/2,xe=s.y||f/2,me=H*H*(3-2*H),qe=Math.max(0,ze*1.15*me-ze*.45),Oe=qe+ze*.55,Ve=d.createRadialGradient(Me,xe,qe,Me,xe,Oe);Ve.addColorStop(0,`rgba(0,0,0,${Math.min(1,me*1.6)})`),Ve.addColorStop(1,"rgba(0,0,0,0)"),d.globalCompositeOperation="destination-in",d.fillStyle=Ve,d.fillRect(0,0,c,f),d.globalCompositeOperation="source-over"}}let I=xa();for(let B of v?.glows??[]){d.save(),d.globalAlpha=B.k*H,d.translate(B.x,B.y),d.scale(1,B.h/B.w);let R=d.createRadialGradient(0,0,0,0,0,B.w);R.addColorStop(0,`rgba(${I.glow},${I.glowA})`),R.addColorStop(.5,`rgba(${I.glow},${I.glowA*.31})`),R.addColorStop(1,`rgba(${I.glow},0)`),d.fillStyle=R,d.fillRect(-B.w,-B.w,B.w*2,B.w*2),d.restore()}N>.002&&se(N);for(let B of v?.grounds??[])ve(B,B,1);b=C}function oe(H,u,C,I,B){let R=d.createRadialGradient(H,u,0,H,u,C);R.addColorStop(0,`rgba(${I},${B})`),R.addColorStop(1,`rgba(${I},0)`),d.fillStyle=R,d.fillRect(H-C,u-C,C*2,C*2)}let J=Array.from({length:160},(H,u)=>{let C=Math.sin(u*12.9898)*43758.5453,I=C-Math.floor(C),B=Math.sin(u*78.233)*12345.678%1;return[I*Math.PI*2,Math.abs(B)*.9-.25,.3+u%7/10]});function se(H){let u=v?.stage??{x:0,y:0,w:c,h:f},C=2**(M.exposure*.5),I=M.left,B=M.right,R=u.x+u.w/2,ce=u.y+u.h*.52,ze=M.yaw,Me=M.pitch;d.save(),d.globalAlpha=H,d.fillStyle="#070808",d.fillRect(0,0,c,f),d.fillStyle="#ffffff";for(let[rt,Je,Ge]of J){let ke=rt-ze*Ge,we=R+Math.sin(ke)*u.w*.9,fe=ce-(Je+Me*.6*Ge)*u.h;Math.cos(ke)<-.2||we<u.x||we>u.x+u.w||(d.globalAlpha=H*.1*Ge*C,d.fillRect(we,fe,1.1,1.1))}d.globalAlpha=H;let xe=ce+u.h*(.12-Me*.55),me=v?.product?.ground??ce+u.h*.18,qe=d.createLinearGradient(0,xe,0,u.y+u.h);qe.addColorStop(0,"rgba(255,255,255,0)"),qe.addColorStop(.25,`rgba(255,255,255,${.035*C})`),qe.addColorStop(1,"rgba(255,255,255,0)"),d.fillStyle=qe,d.fillRect(u.x,xe,u.w,u.y+u.h-xe);let Oe=v?.product?.x??R,Ve=v?.product?.d??u.h*.4;for(let[rt,Je]of[[-1,I],[1,B]]){if(Je<=.01)continue;let Ge=Oe+rt*Ve*(1.1+.5*Math.sin(ze*rt+.4)),ke=.18+.3*Math.max(0,Math.sin(.15+Me));d.save(),d.translate(Ge,me),d.scale(1,ke);let we=d.createRadialGradient(0,0,0,0,0,Ve*1.3);we.addColorStop(0,`rgba(240,242,240,${.12*Je*C})`),we.addColorStop(1,"rgba(240,242,240,0)"),d.fillStyle=we,d.beginPath(),d.arc(0,0,Ve*1.3,0,Math.PI*2),d.fill(),d.restore();let fe=rt<0?u.x:u.x+u.w,Re=d.createRadialGradient(fe,ce,0,fe,ce,u.w*.45);Re.addColorStop(0,`rgba(230,234,232,${.07*Je*C})`),Re.addColorStop(1,"rgba(230,234,232,0)"),d.fillStyle=Re,d.fillRect(u.x,u.y,u.w,u.h)}let bt=d.createRadialGradient(R,ce,u.h*.2,R,ce,Math.hypot(u.w,u.h)*.62);bt.addColorStop(0,"rgba(0,0,0,0)"),bt.addColorStop(1,"rgba(0,0,0,.55)"),d.fillStyle=bt,d.fillRect(0,0,c,f),d.restore()}function ve(H,u,C){if(!Number.isFinite(u.d+u.x+H.y)||u.d<=0)return;let I=u.d/2,B=N>.5||xa().orb.dark;d.save(),d.globalAlpha=C,d.translate(u.x,H.y),d.scale(1,.2);let R=d.createRadialGradient(0,0,0,0,0,I*1.5);B?(R.addColorStop(0,"rgba(240,240,236,.12)"),R.addColorStop(1,"rgba(240,240,236,0)"),d.globalCompositeOperation="lighter"):(R.addColorStop(0,"rgba(70,72,78,.22)"),R.addColorStop(.5,"rgba(70,72,78,.07)"),R.addColorStop(1,"rgba(70,72,78,0)")),d.fillStyle=R,d.beginPath(),d.arc(0,0,I*1.5,0,Math.PI*2),d.fill(),d.restore()}let be={orb:t,reduced:or,chamber:M,body:{get x(){return s.x},get y(){return s.y},get d(){return s.d},get hosted(){return s.hosted}},addBackdrop:H=>$.add(H),removeBackdrop:H=>$.delete(H),drawBackdrop:U,exportPNG(H,u=t.element){let I=document.createElement("canvas");I.width=Math.round(H.w*2),I.height=Math.round(H.h*2);let B=I.getContext("2d");B.drawImage(p,H.x*g,H.y*g,H.w*g,H.h*g,0,0,I.width,I.height);for(let R of u.querySelectorAll("canvas")){let ce=R.getBoundingClientRect();B.drawImage(R,(ce.left-H.x)*2,(ce.top-H.y)*2,ce.width*2,ce.height*2)}return new Promise(R=>I.toBlob(R,"image/png"))}};z=Cl(be),/^(localhost|127\.0\.0\.1)$/.test(location.hostname)&&(window.__exit={api:be,body:s,site:z,get scene(){return v},get visibility(){return _}})}export{Ao as EXIT};
