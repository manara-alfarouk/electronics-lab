Name:"lab-hint",children:["التوصيل: ",h.wire]})]},h.n))]})}var Wl=Tt(_l()),it=Tt(kt()),Ph=()=>{let[t,e]=(0,Wl.useState)(location.hash.slice(1)||"/");return(0,Wl
.useEffect)(()=>{let l=()=>{e(location.hash.slice(1)||"/"),window.scrollTo(0,0)};return addEventListener("hashchange",l),()=>removeEventListener("hashchange",l)
},[]),t};function tg({children:t}){let e=Ph(),l=Wl.default.Children.toArray(t).flat(),a=l.find(n=>n.props.path===e)||l.find(n=>n.props.path==="/");return a?a.pr
ops.element:null}function gi(t){return null}function $l({to:t,children:e,...l}){return(0,it.jsx)("a",{href:"#"+t,...l,children:e})}function Il({to:t,end:e,child
ren:l}){let a=Ph(),n=e?a===t:a.startsWith(t);return(0,it.jsx)("a",{href:"#"+t,className:n?"is-active":"","aria-current":n?"page":void 0,children:l})}function eg
({children:t,lang:e,dir:l}){return(0,it.jsx)("main",{className:"file-card",lang:e,dir:l,children:t})}function lg({title:t,fact:e,intro:l}){return(0,it.jsxs)("he
ader",{className:"file-header",children:[(0,it.jsx)("h1",{children:t}),e&&(0,it.jsx)("div",{className:"file-fact",children:e}),l&&(0,it.jsx)("p",{className:"fil
e-intro",children:l})]})}function Fl({label:t,heading:e,children:l}){return(0,it.jsxs)("section",{className:"file-group",children:[t&&(e?(0,it.jsx)("h2",{childr
en:t}):(0,it.jsx)("div",{className:"lab-label",children:t})),l]})}function vt({children:t}){return(0,it.jsx)("p",{className:"file-p",children:t})}function Eu({t
itle:t,tone:e,children:l}){return(0,it.jsxs)("aside",{className:"file-callout tone-"+e,children:[(0,it.jsx)("b",{children:t}),(0,it.jsx)("div",{children:l})]})}
function ag({children:t}){return(0,it.jsx)("footer",{className:"file-closing",children:t})}function Fs({children:t}){return(0,it.jsx)("div",{className:"file-row
s",children:t})}function Ps({number:t,name:e,detail:l,value:a,valueKnown:n}){return(0,it.jsxs)("div",{className:"file-row",children:[t!==void 0&&(0,it.jsx)("spa
n",{className:"file-num",children:t}),(0,it.jsxs)("span",{className:"file-rowmain",children:[(0,it.jsx)("b",{children:e}),l&&(0,it.jsx)("small",{children:l})]})
,a!==void 0&&(0,it.jsx)("span",{className:"file-val "+(n?"known":""),children:a})]})}function vi({variant:t="primary",children:e,className:l="",...a}){return(0,
it.jsx)("button",{type:"button",className:"file-button "+l,"data-variant":t,...a,children:e})}function Ft({label:t,options:e,value:l,onChange:a}){return(0,it.js
xs)("div",{className:"lab-choice",children:[(0,it.jsx)("div",{className:"lab-label",children:t}),(0,it.jsx)("div",{className:"lab-btns",children:e.map(n=>(0,it.
jsx)("button",{type:"button",className:"lab-opt "+(n.value===l?"is-right":""),onClick:()=>a(n.value),children:n.label},n.value))})]})}function Ze({label:t,min:e
,max:l,value:a,onChange:n,describe:i,step:u=1}){return(0,it.jsxs)("label",{className:"lab-slider",children:[(0,it.jsxs)("span",{className:"lab-label",children:[
t,": ",(0,it.jsx)("b",{children:i?i(a):a})]}),(0,it.jsx)("input",{type:"range",min:e,max:l,step:u,value:a,onChange:c=>n(Number(c.target.value))})]})}function ng
({label:t,value:e,onChange:l}){return(0,it.jsxs)("label",{className:"lab-slider",children:[(0,it.jsx)("span",{className:"lab-label",children:t}),(0,it.jsx)("inp
ut",{className:"file-input",value:e,onChange:a=>l(a.target.value)})]})}function Mu(t,e){let[l,a]=(0,Wl.useState)(()=>{try{let i=localStorage.getItem("elab:"+t);
return i?JSON.parse(i):e}catch{return e}}),n=(0,Wl.useCallback)(i=>a(u=>{let c=typeof i=="function"?i(u):i;try{localStorage.setItem("elab:"+t,JSON.stringify(c))
}catch{}return c}),[t]);return[l,n,"ready"]}var Dl=Tt(_l());var Q=Tt(kt()),dn={stop:!0},ig=t=>typeof t=="number"&&!Number.isInteger(t)?t.toFixed(2):String(t),Au
=class{out={};mode={};btn=!1;pot=512;log=[];lines=[];partial="";running=!1;stopped=!1;error="";t0=0;pending=[];notify=()=>{};tick=0;servo=0;strikes=0;strikeTime
s=[];servos={};env=null;now(){return performance.now()-this.t0}reset(){this.out={},this.mode={},this.log=[],this.lines=[],this.partial="",this.error="",this.sto
pped=!1,this.t0=performance.now(),this.tick=0,this.servo=0,this.strikes=0,this.strikeTimes=[],this.servos={}}stop(){this.stopped=!0,this.pending.forEach(e=>e())
,this.pending=[]}pressAt=0;setBtn(e){if(e)this.pressAt=performance.now();else if(this.btn&&performance.now()-this.pressAt<180){let l=180-(performance.now()-this
.pressAt);setTimeout(()=>{this.btn&&this.setBtn(!1)},l);return}e!==this.btn&&(this.btn=e,this.log.push({t:this.now(),kind:"btn",pin:2,v:e?1:0}),this.notify())}s
etPot(e){this.pot=e,this.log.push({t:this.now(),kind:"pot",pin:14,v:e}),this.notify()}api(){let e=this,l=()=>{if(e.stopped)throw dn};class a{pin=6;attach(u){l()
,this.pin=Number(u)||6}write(u){l();let c=Math.max(0,Math.min(180,Number(u)||0));c>=160&&e.servo<160&&(e.strikes++,e.strikeTimes.push(e.now())),e.servo=c,e.serv
os[this.pin]=c,e.log.push({t:e.now(),kind:"servo",pin:this.pin,v:c}),e.notify()}read(){return e.servo}}return{Servo:a,HIGH:1,LOW:0,OUTPUT:"OUTPUT",INPUT:"INPUT"
,INPUT_PULLUP:"INPUT_PULLUP",A0:14,A1:15,LED_BUILTIN:13,PI:Math.PI,pinMode:(i,u)=>{l(),e.mode[i]=u,e.notify()},digitalWrite:(i,u)=>{l();let c=u?1:0;e.out[i]=c?2
55:0,e.log.push({t:e.now(),kind:"write",pin:i,v:c}),e.notify()},analogWrite:(i,u)=>{l();let c=Math.max(0,Math.min(255,Math.round(Number(u)||0)));e.out[i]=c,e.lo
g.push({t:e.now(),kind:"pwm",pin:i,v:c}),e.notify()},digitalRead:i=>(l(),e.env?e.env.dread(i):i===2?e.mode[2]==="INPUT_PULLUP"?e.btn?0:1:e.btn?1:0:0),analogRead
:i=>(l(),e.env?e.env.aread(i):i===14?e.pot:0),pulseIn:async i=>(l(),await new Promise(u=>setTimeout(u,0)),e.env?e.env.pulse(i):0),tone:i=>{l(),e.out[i]=255,e.mo
de[i]="OUTPUT",e.notify()},noTone:i=>{l(),e.out[i]=0,e.notify()},delayMicroseconds:i=>new Promise((u,c)=>{if(e.stopped)return c(dn);setTimeout(u,0)}),delay:i=>n
ew Promise((u,c)=>{if(e.stopped)return c(dn);let r=()=>{e.stopped?c(dn):u()},o=setTimeout(()=>{e.pending=e.pending.filter(h=>h!==g),r()},Math.max(0,Number(i)||0
)),g=()=>{clearTimeout(o),c(dn)};e.pending.push(g)}),millis:()=>Math.floor(e.now()),random:(i,u)=>u===void 0?Math.floor(Math.random()*i):i+Math.floor(Math.rando
m()*(u-i)),map:(i,u,c,r,o)=>Math.trunc((i-u)*(o-r)/(c-u)+r),constrain:(i,u,c)=>Math.min(c,Math.max(u,i)),min:Math.min,max:Math.max,abs:Math.abs,sqrt:Math.sqrt,p
ow:Math.pow,Serial:{begin:()=>{},print:i=>{e.partial+=ig(i),e.notify()},println:(i="")=>{e.lines.push(e.partial+ig(i)),e.partial="",e.lines.length>200&&e.lines.
shift(),e.notify()}},__tick:async()=>{if(e.tick++,e.stopped)throw dn;e.tick%300===0&&await new Promise(i=>setTimeout(i,0))}}}async run(e){this.reset(),this.runn
ing=!0,this.notify();try{let l=Yp(e,this.api());await l.setup?.();let a=performance.now()+9e4;for(;!this.stopped;)if(await l.loop?.(),await new Promise(n=>setTi
meout(n,0)),performance.now()>a){this.error="وقّفت الكود تلقائي بعد ٩٠ ثانية.";break}}catch(l){l!==dn&&(this.error=l instanceof SyntaxError?"فيه غلطة في كتابة ا
لكود: "+l.message:"حصل خطأ وقت التشغيل: "+(l?.message||String(l)))}this.running=!1,this.notify()}},t0="(?:unsigned\\s+)?(?:long|int|byte|float|double|bool|boole
an|char|short|String)";function qp(t){let e=t.replace(/^\s*#include.*$/gm,"");e=e.replace(/^\s*#define\s+(\w+)\s+(.+)$/gm,"const $1 = $2;");let l=[],a=new RegEx
p("\\b(?:void|"+t0+")\\s+(\\w+)\\s*\\(([^)]*)\\)\\s*\\{","g");e=e.replace(a,(n,i,u)=>{l.push(i);let c=u.split(",").map(r=>r.trim()).filter(Boolean).map(r=>r.rep
lace(new RegExp("^(?:const\\s+)?"+t0+"\\s+"),"").replace(/^&/,""));return"async function "+i+"("+c.join(", ")+") {"}),e=e.replace(/\bServo\s+(\w+)\s*;/g,"let $1
 = new Servo();"),e=e.replace(new RegExp("\\b(?:const\\s+)?"+t0+"\\s+(?=[A-Za-z_])","g"),"let "),e=e.replace(/\blet\s+(\w+)\s*;/g,"let $1 = 0;"),e=e.replace(/\b
(delay|delayMicroseconds|pulseIn)\s*\(/g,"await $1(");for(let n of l)e=e.replace(new RegExp("(?<!function\\s)\\b"+n+"\\s*\\(","g"),(i,u)=>{let c=e.slice(Math.ma
x(0,u-6),u);return/async function\s*$/.test(e.slice(0,u))||/function\s*$/.test(c)?i:"await "+n+"("});return e=e.replace(/\bwhile\s*\(([^)]*)\)/g,"while ((await 
__tick(), ($1)))"),e}function Yp(t,e){let l=qp(t),a=Object.keys(e),i=new Function(...a,l+`@@NL@@;return { setup: typeof setup === "function" ? setup : null, loo
p: typeof loop === "function" ? loop : null };`)(...a.map(u=>e[u]));return{setup:i.setup||void 0,loop:i.loop||void 0}}var jp=[{pin:13,label:"13 (L)",color:"#f59
e0b"},{pin:8,label:"8",color:"#ef4444"},{pin:9,label:"9 ~",color:"#22c55e"},{pin:10,label:"10",color:"#3b82f6"},{pin:11,label:"11",color:"#eab308"}];function Pl
({starter:t,checks:e,hint:l,blade:a,solution:n}){let[i,u]=(0,Dl.useState)(t),[,c]=(0,Dl.useReducer)(d=>d+1,0),r=(0,Dl.useRef)(null);r.current||(r.current=new Au
);let o=r.current,g=(0,Dl.useRef)(0);o.notify=()=>{g.current||(g.current=requestAnimationFrame(()=>{g.current=0,c()}))},(0,Dl.useEffect)(()=>()=>{o.stop()},[]);
let[h,s]=(0,Dl.useState)({});e.forEach((d,f)=>{!h[f]&&d.test(o)&&setTimeout(()=>s(y=>({...y,[f]:!0})),0)});let p=()=>{o.running||(s({}),o.run(i))},x=()=>o.stop(
),T=o.lines.join(`@@NL@@`)+(o.partial?(o.lines.length?`@@NL@@`:"")+o.partial:""),w=e.length>0&&e.every((d,f)=>h[f]);return(0,Q.jsxs)("div",{className:"lab-sim",
children:[(0,Q.jsxs)("div",{className:"lab-code",children:[(0,Q.jsx)("div",{className:"lab-label",children:"الكود (C لأردوينو)"}),(0,Q.jsx)("textarea",{dir:"ltr
",spellCheck:!1,value:i,onChange:d=>u(d.target.value),rows:Math.min(22,Math.max(10,i.split(`@@NL@@`).length+1)),"aria-label":"كود أردوينو"}),(0,Q.jsxs)("div",{c
lassName:"lab-btns",children:[o.running?(0,Q.jsx)(vi,{variant:"secondary",onClick:x,children:"إيقاف"}):(0,Q.jsx)(vi,{variant:"primary",onClick:p,children:"تشغيل
"}),(0,Q.jsx)(vi,{variant:"ghost",onClick:()=>{o.stop(),u(t),s({})},children:"رجّع الكود الأصلي"})]}),o.error&&(0,Q.jsx)("div",{className:"lab-error",role:"aler
t",children:o.error})]}),(0,Q.jsxs)("div",{className:"lab-board",children:[(0,Q.jsxs)("div",{className:"lab-label",children:["اللوحة (محاكاة)",o.running?" · شغّ
الة":" · واقفة"]}),(0,Q.jsxs)("svg",{viewBox:"0 0 300 150",className:"lab-svg",role:"img","aria-label":"لوحة أردوينو وLEDs وزرار",children:[(0,Q.jsx)("rect",{x:
"2",y:"2",width:"296",height:"146",rx:"10",fill:"#0f766e",opacity:"0.12",stroke:"#0f766e"}),jp.map((d,f)=>{let y=o.mode[d.pin]==="OUTPUT"?(o.out[d.pin]||0)/255:
0,S=30+f*60;return(0,Q.jsxs)("g",{children:[(0,Q.jsx)("circle",{cx:S,cy:"40",r:"20",fill:d.color,opacity:.12+.88*y}),y>.05&&(0,Q.jsx)("circle",{cx:S,cy:"40",r:"
28",fill:d.color,opacity:.25*y}),(0,Q.jsx)("circle",{cx:S,cy:"40",r:"20",fill:"none",stroke:"#251f21",strokeWidth:"1.5"}),(0,Q.jsx)("text",{x:S,y:"80",textAncho
r:"middle",fontSize:"11",fill:"#251f21",children:d.label}),(0,Q.jsxs)("text",{x:S,y:"93",textAnchor:"middle",fontSize:"9",fill:"#585254",children:[Math.round(y*
100),"%"]})]},d.pin)}),(0,Q.jsxs)("g",{role:"button",tabIndex:0,"aria-label":"الزرار على بن 2 (اضغط وامسك)",style:{cursor:"pointer",touchAction:"none"},onPointe
rDown:d=>{d.target.setPointerCapture?.(d.pointerId),o.setBtn(!0)},onPointerUp:()=>o.setBtn(!1),onPointerCancel:()=>o.setBtn(!1),onKeyDown:d=>{(d.key===" "||d.ke
y==="Enter")&&!o.btn&&(d.preventDefault(),o.setBtn(!0))},onKeyUp:d=>{(d.key===" "||d.key==="Enter")&&o.setBtn(!1)},children:[(0,Q.jsx)("rect",{x:"20",y:"106",wi
dth:"110",height:"34",rx:"8",fill:o.btn?"#73a89a":"#eae9ea",stroke:"#251f21"}),(0,Q.jsx)("text",{x:"75",y:"127",textAnchor:"middle",fontSize:"12",fill:"#251f21"
,children:o.btn?"الزرار مضغوط":"زرار (بن 2): اضغط"})]})]}),(0,Q.jsxs)("label",{className:"lab-pot",children:[(0,Q.jsxs)("span",{children:["بوتنشيومتر A0: ",(0,Q
.jsx)("bdi",{children:o.pot})]}),(0,Q.jsx)("input",{type:"range",min:0,max:1023,value:o.pot,onChange:d=>o.setPot(Number(d.target.value)),"aria-label":"البوتنشيو
متر A0"})]}),(0,Q.jsx)("div",{className:"lab-label",children:"الشاشة التسلسلية (Serial Monitor)"}),(0,Q.jsx)("pre",{className:"lab-serial",dir:"ltr",children:T|
|"—"})]}),a&&(0,Q.jsxs)("div",{className:"lab-blade",children:[(0,Q.jsxs)("div",{className:"lab-label",children:["النصل المتحرك (سيرفو على بن 6) · ضربات: ",(0,Q
.jsx)("bdi",{children:o.strikes})]}),(0,Q.jsxs)("svg",{viewBox:"0 0 300 150",className:"lab-svg",role:"img","aria-label":"ذراع بنصل متحرك بيضرب هدف",children:[(
0,Q.jsx)("rect",{x:"205",y:"70",width:"50",height:"62",rx:"4",fill:o.servo>=160?"#ef4444":"#eae9ea",stroke:"#251f21"}),(0,Q.jsx)("text",{x:"230",y:"105",textAnc
hor:"middle",fontSize:"11",fill:"#251f21",children:"الهدف"}),(0,Q.jsx)("rect",{x:"10",y:"130",width:"280",height:"8",fill:"#585254"}),(0,Q.jsxs)("g",{style:{tra
nsform:`rotate(${o.servo}deg)`,transformOrigin:"110px 120px",transition:"transform 0.12s linear"},children:[(0,Q.jsx)("rect",{x:"14",y:"116",width:"96",height:"
8",rx:"3",fill:"#a8a29e",stroke:"#251f21"}),(0,Q.jsx)("polygon",{points:"12,113 12,127 2,120",fill:"#e5e7eb",stroke:"#251f21"})]}),(0,Q.jsx)("circle",{cx:"110",
cy:"120",r:"9",fill:"#251f21"}),(0,Q.jsxs)("text",{x:"110",y:"148",textAnchor:"middle",fontSize:"10",fill:"#585254",children:["زاوية: ",Math.round(o.servo),"°"]
})]})]}),(0,Q.jsxs)("div",{className:"lab-checks",children:[(0,Q.jsxs)("div",{className:"lab-label",children:["التحدّي ",w?"· تمام، خلّصته ✅":""]}),l&&(0,Q.jsx)
("p",{className:"lab-hint",children:l}),(0,Q.jsx)("ul",{children:e.map((d,f)=>(0,Q.jsxs)("li",{className:h[f]?"is-ok":"",children:[h[f]?"✔ ":"○ ",d.label]},f))}
),n&&(0,Q.jsxs)("details",{className:"lab-sol",children:[(0,Q.jsx)("summary",{children:"عايز الحل؟ (جرّب الأول)"}),(0,Q.jsx)("pre",{dir:"ltr",children:n})]}),(0
,Q.jsx)("p",{className:"lab-note",children:"الفحص بيتعمل على اللي بيحصل فعلاً وقت التشغيل، فشغّل الكود."})]})]})}var rt=Tt(_l());var bi={v:3,r:30},Du={v:6,r:30}
,zu={v:5,r:330},Ou=16,ug=t=>10*(t.v??bi.v),Ha=[{x:-30,y:0,l:""},{x:30,y:0,l:""}],Cu=(t,e,l)=>t.map((a,n)=>({x:(n-(t.length-1)/2)*e,y:l,l:a})),ka=[{name:"5V"},{n
ame:"GND"},{name:"A0",pin:14},{name:"A1",pin:15},{name:"D2",pin:2},{name:"D3",pin:3},{name:"D5",pin:5},{name:"D6",pin:6},{name:"D9",pin:9},{name:"D10",pin:10},{
name:"D11",pin:11},{name:"D13",pin:13}],nl={battery:Ha,resistor:Ha,led:Ha,bulb:Ha,motor:Ha,buzzer:Ha,switch:Ha,cap:Ha,pot:[{x:-30,y:0,l:"1"},{x:0,y:32,l:"W"},{x
:30,y:0,l:"3"}],arduino:ka.map((t,e)=>e<4?{x:-58,y:-70+e*20,l:t.name}:{x:58,y:-70+(e-4)*20,l:t.name}),servo:Cu(["VCC","GND","SIG"],26,38),temp:Cu(["VCC","OUT","
GND"],26,34),dist:Cu(["VCC","TRIG","ECHO","GND"],22,36),pir:Cu(["VCC","OUT","GND"],26,34),ir:Cu(["VCC","OUT","GND"],26,34)},Xp={temp:2.7,dist:4.5,pir:4.5,ir:3.3
,servo:3.5},wr=t=>ka.findIndex(e=>e.pin===t);function ta(t,e){let l=nl[t.type][e]||{x:0,y:0};return t.rot===0?{x:t.x+l.x,y:t.y+l.y}:{x:t.x-l.y,y:t.y+l.x}}var Qp
={mode:{},out:{}};function cg(t,e,l,a=Qp){let n={},i=t.filter(f=>!l[f.id]);i.forEach(f=>nl[f.type].forEach((y,S)=>{n[f.id+":"+S]=f.id+":"+S}));let u=f=>(n[f]===
void 0&&(n[f]=f),n[f]===f?f:n[f]=u(n[f]));e.forEach(([f,y])=>{n[f]!==void 0&&n[y]!==void 0&&(n[u(f)]=u(y))});let c=i.find(f=>f.type==="battery"),r=i.find(f=>f.t
ype==="arduino"),o={};if(t.forEach(f=>{o[f.id]={vd:0,i:0,p:0}}),!c&&!r)return{res:o,ground:!1,nets:{},iterations:0,ok:!0};let g=u(c?c.id+":1":r.id+":1"),h={},s=
0;Object.keys(n).forEach(f=>{let y=u(f);y!==g&&h[y]===void 0&&(h[y]=s++)});let p=f=>{let y=u(f);return y===g?-1:h[y]},x={},T=0,w=!0,d=new Array(s).fill(0);for(l
et f=0;f<60;f++){T=f+1;let y=Array.from({length:s},()=>new Array(s).fill(0)),S=new Array(s).fill(0),C=(z,k,Y)=>{z>=0&&(y[z][z]+=Y),k>=0&&(y[k][k]+=Y),z>=0&&k>=0
&&(y[z][k]-=Y,y[k][z]-=Y)},G=(z,k,Y,B)=>{let P=1/B;C(z,k,P),z>=0&&(S[z]+=Y*P),k>=0&&(S[k]-=Y*P)};for(let z=0;z<s;z++)y[z][z]+=1e-9;i.forEach(z=>{let k=nl[z.type
].map((P,$)=>p(z.id+":"+$)),[Y,B]=k;switch(z.type){case"battery":G(Y,B,z.v??5,.5);break;case"resistor":C(Y,B,1/(z.r??220));break;case"bulb":C(Y,B,1/ug(z));break
;case"motor":C(Y,B,1/Du.r);break;case"buzzer":C(Y,B,1/zu.r);break;case"switch":C(Y,B,z.closed?1e3:1e-9);break;case"cap":C(Y,B,1e-9);break;case"led":x[z.id]?G(Y,
B,2,5):C(Y,B,1e-9);break;case"pot":{let P=Math.max(0,Math.min(1,z.s??.5));C(Y,k[1],1/Math.max(1,1e4*P)),C(k[1],k[2],1/Math.max(1,1e4*(1-P)));break}case"arduino"
:{G(k[0],k[1],5,2),ka.forEach((P,$)=>{if(P.pin===void 0)return;let Nt=a.mode[P.pin];Nt==="OUTPUT"?G(k[$],k[1],(a.out[P.pin]||0)/255*5,25):Nt==="INPUT_PULLUP"&&C
(k[$],k[0],1/2e4)});break}case"servo":C(Y,B,1/30);break;case"temp":C(Y,k[2],1/1e4),x[z.id]&&G(k[1],k[2],Math.max(0,.5+.01*(z.s??25)),100);break;case"pir":C(Y,k[
2],1/5e3),x[z.id]&&G(k[1],k[2],z.s?3.3:0,100);break;case"ir":C(Y,k[2],1/1e3),x[z.id]&&G(k[1],k[2],z.s?0:5,100);break;case"dist":C(Y,k[3],1/330);break}});let U=y
.map((z,k)=>[...z,S[k]]);for(let z=0;z<s;z++){let k=z;for(let Y=z+1;Y<s;Y++)Math.abs(U[Y][z])>Math.abs(U[k][z])&&(k=Y);if(Math.abs(U[k][z])<1e-15){w=!1;continue
}[U[z],U[k]]=[U[k],U[z]];for(let Y=z+1;Y<s;Y++){let B=U[Y][z]/U[z][z];if(B)for(let P=z;P<=s;P++)U[Y][P]-=B*U[z][P]}}d=new Array(s).fill(0);for(let z=s-1;z>=0;z-
-){let k=U[z][s];for(let Y=z+1;Y<s;Y++)k-=U[z][Y]*d[Y];d[z]=Math.abs(U[z][z])<1e-15?0:k/U[z][z]}let _=z=>{let k=p(z);return k<0?0:d[k]},X=z=>nl[z.type].length-1
,L=!1;if(i.forEach(z=>{if(z.type==="led"){let k=_(z.id+":0")-_(z.id+":1");x[z.id]?(k-2)/5<0&&(x[z.id]=!1,L=!0):k>2&&(x[z.id]=!0,L=!0)}else if(z.type==="temp"||z
.type==="pir"||z.type==="ir"||z.type==="dist"||z.type==="servo"){let k=_(z.id+":0")-_(z.id+":"+(z.type==="dist"?3:z.type==="servo"?1:2)),Y=Xp[z.type]??3,B=x[z.i
d]?k>=Y-.3:k>=Y;!!x[z.id]!==B&&(x[z.id]=B,L=!0)}}),!L){i.forEach(k=>{let Y=nl[k.type].map(($,Nt)=>k.id+":"+Nt),B=_(Y[0])-_(Y[1]),P=0;switch(k.type){case"battery
":P=(k.v??5)/.5-B/.5;break;case"resistor":P=B/(k.r??220);break;case"bulb":P=B/ug(k);break;case"motor":P=B/Du.r;break;case"buzzer":P=B/zu.r;break;case"switch":P=
B*(k.closed?1e3:1e-9);break;case"cap":P=0;break;case"led":P=x[k.id]?(B-2)/5:0;break;case"pot":{let $=_(Y[0])-_(Y[2]);o[k.id]={vd:$,i:$/1e4,p:Math.abs($*$/1e4)};
return}case"arduino":{let $=_(Y[0])-_(Y[1]),Nt={};ka.forEach((Kt,la)=>{if(Kt.pin===void 0)return;let Ke=_(Y[la])-_(Y[1]),ul=a.mode[Kt.pin];Nt[Kt.pin]={v:Ke,i:ul
==="OUTPUT"?((a.out[Kt.pin]||0)/255*5-Ke)/25:ul==="INPUT_PULLUP"?(_(Y[0])-_(Y[1])-Ke)/2e4:0}}),o[k.id]={vd:$,i:(5-$)/2,p:Math.abs($*(5-$)/2),pins:Nt};return}cas
e"servo":{let $=_(Y[0])-_(Y[1]);o[k.id]={vd:$,i:$/30,p:Math.abs($*$/30),on:!!x[k.id]};return}case"temp":case"pir":case"ir":{let $=_(Y[0])-_(Y[2]),Nt=k.type==="t
emp"?1e4:k.type==="pir"?5e3:1e3;o[k.id]={vd:$,i:$/Nt,p:Math.abs($*$/Nt),on:!!x[k.id]};return}case"dist":{let $=_(Y[0])-_(Y[3]);o[k.id]={vd:$,i:$/330,p:Math.abs(
$*$/330),on:!!x[k.id]};return}}o[k.id]={vd:B,i:P,p:Math.abs(B*P)}});let z={};return Object.keys(n).forEach(k=>{z[k]=_(k)}),{res:o,ground:!0,nets:z,iterations:T,
ok:w}}}return{res:o,ground:!0,nets:{},iterations:T,ok:!1}}function _r(t,e){let l=Math.abs(e.vd),a=Math.abs(e.i);switch(t.type){case"battery":return a>5?"boom":a
>2?"smoke":"ok";case"resistor":{let n=e.p/.25;return n>8?"boom":n>2?"smoke":"ok"}case"led":return a>.1?"boom":a>.03?"smoke":"ok";case"bulb":{let n=t.v??bi.v;ret
urn l>n*3?"boom":l>n*1.25?"smoke":"ok"}case"motor":return l>Du.v*3?"boom":l>Du.v*1.5?"smoke":"ok";case"buzzer":return l>zu.v*3?"boom":l>zu.v*1.5?"smoke":"ok";ca
se"cap":return l>Ou*2?"boom":l>Ou*1.25||e.vd<-1?"smoke":"ok";case"switch":return a>10?"smoke":"ok";case"pot":return e.p>1?"boom":e.p>.5?"smoke":"ok";case"servo"
:return e.vd<-1||l>7.5?l>12?"boom":"smoke":"ok";case"temp":case"dist":case"pir":case"ir":return l>12?"boom":l>6.5||e.vd<-.7?"smoke":"ok";case"arduino":{let n=Ma
th.max(0,...Object.values(e.pins||{}).map(i=>Math.abs(i.i)));return n>.2||a>1||l>12?"boom":n>.04||a>.5||l>6.5?"smoke":"ok"}}}function rg(t,e,l){let a=(u,c=2)=>(
Math.round(u*10**c)/10**c).toString(),n=a(Math.abs(e.i)*1e3,0),i=l==="boom"?"وانفجرت (كارتون)":"وطلع منها دخان";switch(t.type){case"battery":return`القصر: التيا
ر اللي طلع من البطارية حوالي ${a(Math.abs(e.i),1)} أمبير لأن مفيش حِمل يحدّه. البطارية سخنت جدًا ${i}.`;case"resistor":return`المقاومة بتبدّد ${a(e.p,2)} وات وه
ي مقررة ربع وات، فسخنت واحترقت.`;case"led":return`التيار في الـ LED حوالي ${n} مللي أمبير وحدّها الآمن ٣٠. من غير مقاومة تحدّ التيار، الـ LED ${l==="boom"?"اتفج
رت":"احترقت"}.`;case"bulb":return`الفولت على اللمبة ${a(Math.abs(e.vd),1)} وهي مقررة ${t.v??bi.v} فولت، فاتحرقت.`;case"motor":return`الفولت على المحرك ${a(Math.
abs(e.vd),1)} وهو مقرر ${Du.v} فولت، فسخّن واحترق.`;case"buzzer":return`الفولت على الجرس ${a(Math.abs(e.vd),1)} وهو مقرر ${zu.v} فولت، فاحترق.`;case"cap":return
 e.vd<-1?"المكثف اتوصّل بالعكس (القطبية)، فسخن وطلع دخان.":`الفولت على المكثف ${a(Math.abs(e.vd),1)} وهو مقرر ${Ou} فولت، فانتفخ ${l==="boom"?"وانفجر (كارتون)":
"وطلع دخان"}.`;case"switch":return"التيار أعلى من تحمّل المفتاح.";case"pot":return`البوتنشيومتر اتحمّل ${a(e.p,2)} وات، وهو بيستحمل أقل من كده بكتير، فسخن واحتر
ق.`;case"servo":return e.vd<-1?"السيرفو اتوصّل بالعكس (VCC وGND مقلوبين)، فاحترق.":`الفولت على السيرفو ${a(Math.abs(e.vd),1)} وهو بيشتغل من ٤٫٨ لـ ٦ فولت، فاحتر
ق.`;case"temp":case"dist":case"pir":case"ir":return e.vd<-.7?"الحساس اتوصّل بالعكس (VCC وGND مقلوبين)، فاحترق.":`الفولت على الحساس ${a(Math.abs(e.vd),1)} وهو بي
ستحمل حوالي ٥ فولت (أقصاه ٦)، فاحترق.`;case"arduino":{let u=Object.entries(e.pins||{}).sort((c,r)=>Math.abs(r[1].i)-Math.abs(c[1].i))[0];return u&&Math.abs(u[1]
.i)>.04?`البن ${u[0]==="14"?"A0":u[0]==="15"?"A1":"D"+u[0]} طلّع/استقبل ${a(Math.abs(u[1].i)*1e3,0)} مللي أمبير وأقصى حد للبن الواحد ٤٠. محتاج مقاومة تحدّ التيا
ر. الأردوينو ${l==="boom"?"اتفجر":"اتحرق وطلع دخان"}.`:Math.abs(e.vd)>6.5?`فولت عالي (${a(Math.abs(e.vd),1)}) دخل على بن الـ5V. الأردوينو ${l==="boom"?"اتفجر":"
اتحرق"}.`:`السحب من بن الـ5V وصل ${a(Math.abs(e.i)*1e3,0)} مللي أمبير وهو بيستحمل حوالي ٥٠٠. الأردوينو ${l==="boom"?"اتفجر":"سخن واحترق"}.`}}}var K=Tt(_l());var
 m=Tt(kt());function _u({x:t,y:e}){return(0,m.jsx)("g",{"aria-hidden":"true",children:[0,1,2].map(l=>(0,m.jsx)("circle",{className:"lab-smoke",style:{animationD
elay:l*.6+"s"},cx:t+(l-1)*6,cy:e,r:"6",fill:"#9ca3af"},l))})}function Lu(){try{let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=new t,l=e
.sampleRate*.7,a=e.createBuffer(1,l,e.sampleRate),n=a.getChannelData(0);for(let r=0;r<l;r++)n[r]=(Math.random()*2-1)*Math.pow(1-r/l,2.5);let i=e.createBufferSou
rce();i.buffer=a;let u=e.createBiquadFilter();u.type="lowpass",u.frequency.value=600;let c=e.createGain();c.gain.value=.7,i.connect(u),u.connect(c),c.connect(e.
destination),i.start()}catch{}}function Hu({x:t,y:e,size:l=60}){let a=Array.from({length:24},(n,i)=>{let u=i/24*Math.PI*2,c=i%2?l*.55:l;return`${(t+Math.cos(u)*
c).toFixed(1)},${(e+Math.sin(u)*c).toFixed(1)}`}).join(" ");return(0,m.jsxs)("g",{className:"lab-boom",style:{transformOrigin:`${t}px ${e}px`},"aria-hidden":"tr
ue",children:[(0,m.jsx)("polygon",{points:a,fill:"#f97316",stroke:"#7f1d1d",strokeWidth:"2"}),(0,m.jsx)("circle",{cx:t,cy:e,r:l*.45,fill:"#fde047"}),(0,m.jsx)("
text",{x:t,y:e+6,textAnchor:"middle",fontSize:l*.32,fontWeight:"700",fill:"#7f1d1d",children:"بووم!"})]})}var Uu=(t,e,l)=>Math.min(l,Math.max(e,t)),Pt=(t,e=2)=>
(Math.round(t*10**e)/10**e).toString();function dg({mA:t,children:e}){let l=Uu(4-Math.log10(Math.max(t,.01))*1.2,.3,8),a="M30,30 H270 V110 H30 Z";return(0,m.jsx
s)("svg",{viewBox:"0 0 300 140",className:"lab-svg",role:"img","aria-label":"دايرة كهربا فيها بطارية ومقاومة والتيار بيمشي",children:[(0,m.jsx)("path",{d:a,fill
:"none",stroke:"#585254",strokeWidth:"2"}),(0,m.jsx)("rect",{x:"12",y:"55",width:"36",height:"30",fill:"#fff",stroke:"none"}),(0,m.jsx)("line",{x1:"18",y1:"58",
x2:"42",y2:"58",stroke:"#251f21",strokeWidth:"3"}),(0,m.jsx)("line",{x1:"24",y1:"68",x2:"36",y2:"68",stroke:"#251f21",strokeWidth:"3"}),(0,m.jsx)("line",{x1:"18
",y1:"78",x2:"42",y2:"78",stroke:"#251f21",strokeWidth:"3"}),(0,m.jsx)("text",{x:"52",y:"72",fontSize:"11",fill:"#585254",children:"بطارية"}),(0,m.jsx)("rect",{
x:"115",y:"18",width:"70",height:"24",rx:"3",fill:"#fff",stroke:"#251f21",strokeWidth:"2"}),(0,m.jsx)("text",{x:"150",y:"34",textAnchor:"middle",fontSize:"11",f
ill:"#251f21",children:"مقاومة"}),e,t>.01&&[0,1,2,3,4,5].map(n=>(0,m.jsx)("circle",{r:"4",fill:"#0f766e",children:(0,m.jsx)("animateMotion",{dur:l+"s",begin:-n*
l/6+"s",repeatCount:"indefinite",path:a})},l+"-"+n))]})}function mg(){let[t,e]=(0,K.useState)(9),[l,a]=(0,K.useState)(330),n=t/l,i=n*1e3,u=t*n;return(0,m.jsxs)(
"div",{className:"lab-panel",children:[(0,m.jsx)(dg,{mA:i}),(0,m.jsx)(Ze,{label:"الفولت V",min:1,max:24,value:t,onChange:e,describe:c=>`${c} فولت`}),(0,m.jsx)(Z
e,{label:"المقاومة R",min:10,max:2e3,value:l,onChange:a,describe:c=>`${c} أوم`}),(0,m.jsxs)("div",{className:"lab-result",dir:"ltr",children:[(0,m.jsxs)("div",{
children:["I = V / R = ",t," / ",l," = ",(0,m.jsxs)("b",{children:[Pt(i,i<10?2:0)," mA"]})]}),(0,m.jsxs)("div",{children:["P = V × I = ",(0,m.jsxs)("b",{childre
n:[Pt(u,2)," W"]})]})]}),(0,m.jsx)("p",{className:"lab-note",children:u>.25?"تنبيه: المقاومة العادية ربع وات. القدرة هنا أكتر من كده، يعني هتسخن وممكن تتحرق.":"
القدرة أقل من ربع وات، المقاومة العادية تستحمل."})]})}var og=[{id:"red",name:"أحمر",vf:2,color:"#ef4444"},{id:"green",name:"أخضر",vf:2.2,color:"#22c55e"},{id:"b
lue",name:"أزرق",vf:3.2,color:"#3b82f6"}],Zp=[10,47,100,220,330,1e3,1e4];function yg(){let[t,e]=(0,K.useState)("red"),[l,a]=(0,K.useState)(220),n=og.find(h=>h.i
d===t),c=Math.max(0,(5-n.vf)/l)*1e3,r=c>30,o=r?0:Uu(c/20,0,1),g=r?"احترقت 💥 التيار أكتر من حدها (٣٠ مللي أمبير)":c<1?"مش بتنور تقريبًا (التيار ضعيف قوي)":c<=20?
"شغّالة وآمنة":"بتنور جامد بس على الحد، الأفضل تكبّر المقاومة";return(0,m.jsxs)("div",{className:"lab-panel",children:[(0,m.jsxs)("svg",{viewBox:"0 0 300 120",c
lassName:"lab-svg",role:"img","aria-label":"LED متوصلة بمقاومة على ٥ فولت",children:[(0,m.jsx)("circle",{cx:"150",cy:"60",r:"34",fill:r?"#251f21":n.color,opacit
y:r?1:.12+.88*o}),o>.1&&(0,m.jsx)("circle",{cx:"150",cy:"60",r:"48",fill:n.color,opacity:.25*o}),(0,m.jsx)("circle",{cx:"150",cy:"60",r:"34",fill:"none",stroke:
"#251f21",strokeWidth:"2"}),(0,m.jsx)("text",{x:"150",y:"112",textAnchor:"middle",fontSize:"12",fill:"#251f21",children:r?"LED محروقة":"LED"})]}),(0,m.jsx)(Ft,{
label:"لون الـ LED",options:og.map(h=>({value:h.id,label:h.name})),value:t,onChange:e}),(0,m.jsx)(Ft,{label:"المقاومة (أوم)",options:Zp.map(h=>({value:String(h)
,label:String(h)})),value:String(l),onChange:h=>a(Number(h))}),(0,m.jsx)("div",{className:"lab-result",dir:"ltr",children:(0,m.jsxs)("div",{children:["I = (5V −
 ",n.vf,"V) / ",l,"Ω = ",(0,m.jsxs)("b",{children:[Pt(c,1)," mA"]})]})}),(0,m.jsxs)("p",{className:"lab-note",children:[(0,m.jsx)("b",{children:g}),". (بنفترض م
صدر ٥ فولت وجهد الـ LED التقريبي ",n.vf," فولت، والقيم دي تقريبية.)"]})]})}function hg(){let[t,e]=(0,K.useState)("series"),[l,a]=(0,K.useState)(100),[n,i]=(0,K.
useState)(220),u=9,c=t==="series"?l+n:l*n/(l+n),r=u/c*1e3;return(0,m.jsxs)("div",{className:"lab-panel",children:[(0,m.jsx)(Ft,{label:"طريقة التوصيل",options:[{
value:"series",label:"على التوالي"},{value:"parallel",label:"على التوازي"}],value:t,onChange:e}),(0,m.jsx)(Ze,{label:"R1",min:10,max:1e3,value:l,onChange:a,desc
ribe:o=>`${o} أوم`}),(0,m.jsx)(Ze,{label:"R2",min:10,max:1e3,value:n,onChange:i,describe:o=>`${o} أوم`}),(0,m.jsx)(dg,{mA:r}),(0,m.jsxs)("div",{className:"lab-r
esult",dir:"ltr",children:[(0,m.jsxs)("div",{children:[t==="series"?`Rt = R1 + R2 = ${l} + ${n}`:`Rt = (R1×R2)/(R1+R2) = (${l}×${n})/(${l+n})`," = ",(0,m.jsxs)(
"b",{children:[Pt(c,1)," Ω"]})]}),(0,m.jsxs)("div",{children:["I (من بطارية 9V) = 9 / ",Pt(c,1)," = ",(0,m.jsxs)("b",{children:[Pt(r,1)," mA"]})]})]}),(0,m.jsx)
("p",{className:"lab-note",children:"لاحظ: على التوالي المقاومة الكلية بتزيد، وعلى التوازي بتقل وتبقى أقل من أصغر مقاومة."})]})}function gg(){let[t,e]=(0,K.useS
tate)("A"),[l,a]=(0,K.useState)("9600"),n=Array.from(t.replace(/[^\x20-\x7e]/g,"")).slice(0,3),i=14,u=10,c=[],r=20,o=60;c.push(`${u},${r}`),u+=i,c.push(`${u},${
r}`);let g=[],h=n.map(x=>{let T=x.charCodeAt(0),w=[0,...Array.from({length:8},(d,f)=>T>>f&1),1];return{ch:x,code:T,bits:w}});h.forEach(x=>{x.bits.forEach((T,w)=
>{let d=T?r:o;c.push(`${u},${d}`),u+=i,c.push(`${u},${d}`),g.push({x:u-i/2,t:w===0?"S":w===9?"P":String(T)})}),c.push(`${u},${r}`),u+=i,c.push(`${u},${r}`)});le
t s=Math.max(300,u+10),p=1e6/Number(l);return(0,m.jsxs)("div",{className:"lab-panel",children:[(0,m.jsx)(ng,{label:"اكتب حرف أو كلمة قصيرة (لحد ٣ حروف إنجليزي)"
,value:t,onChange:e}),(0,m.jsx)(Ft,{label:"سرعة الإرسال (baud)",options:["9600","57600","115200"].map(x=>({value:x,label:x})),value:l,onChange:a}),(0,m.jsx)("di
v",{className:"lab-scroll",dir:"ltr",children:(0,m.jsxs)("svg",{viewBox:`0 -14 ${s} 90`,width:s,height:"90",role:"img","aria-label":"شكل إشارة UART",children:[(
0,m.jsx)("polyline",{points:c.join(" "),fill:"none",stroke:"#0f766e",strokeWidth:"2"}),g.map((x,T)=>(0,m.jsx)("text",{x:x.x,y:"76",fontSize:"9",textAnchor:"midd
le",fill:"#585254",children:x.t},T))]})}),(0,m.jsxs)("div",{className:"lab-result",dir:"ltr",children:[h.length===0&&(0,m.jsx)("div",{children:"اكتب حرف"}),h.ma
p((x,T)=>(0,m.jsxs)("div",{children:["'",x.ch,"' = ASCII ",x.code," = ",(0,m.jsx)("b",{children:x.code.toString(2).padStart(8,"0")})," (بيتّبعت من اليمين لليسار
: أصغر بت الأول)"]},T)),(0,m.jsxs)("div",{children:["زمن البت الواحد = ",Pt(p,1)," µs ، الإطار الواحد = 10 بت = ",Pt(p*10,0)," µs"]})]}),(0,m.jsx)("p",{classNam
e:"lab-note",children:"S = بت البداية (صفر)، بعدها ٨ بتات بيانات، P = بت النهاية (واحد). الخط بيفضل على واحد وهو فاضي. UART من غير ساعة (clock)، فالطرفين لازم ي
تفقوا على نفس السرعة."})]})}function vg(){let[t,e]=(0,K.useState)(39),[l,a]=(0,K.useState)(165),[n,i]=(0,K.useState)(!1),u=(y,S)=>Array.from({length:S},(C,G)=>y
>>S-1-G&1),c=[...u(t,7).map(y=>({b:y,t:"A"})),{b:n?1:0,t:n?"R":"W"},{b:0,t:"ACK"},...u(l,8).map(y=>({b:y,t:"D"})),{b:0,t:"ACK"}],r=15,o=45,g=80,h=110,s=16,p=`10
,${g} `,x=`10,${r} `,T=10+s;p+=`${T},${g} ${T},${h} `,x+=`${T},${r} `,T+=s,x+=`${T},${r} ${T},${o} `,p+=`${T},${h} `;let w=[];c.forEach(y=>{let S=y.b?g:h;p+=`${
T},${S} `,T+=s,x+=`${T},${o} ${T},${r} `,p+=`${T},${S} `,T+=s,x+=`${T},${r} ${T},${o} `,p+=`${T},${S} `,w.push({x:T-s,t:y.t==="ACK"?"ACK":String(y.b)})}),p+=`${
T},${h} `,x+=`${T},${o} ${T+s},${o} ${T+s},${r} `,p+=`${T+s},${h} ${T+s},${g} ${T+2*s},${g}`,x+=`${T+2*s},${r}`;let d=T+3*s+10,f=y=>"0x"+y.toString(16).toUpperC
ase().padStart(2,"0");return(0,m.jsxs)("div",{className:"lab-panel",children:[(0,m.jsx)(Ft,{label:"عنوان الجهاز (7 بت)",options:[39,60,104].map(y=>({value:Strin
g(y),label:f(y)})),value:String(t),onChange:y=>e(Number(y))}),(0,m.jsx)(Ft,{label:"البايت اللي هيتبعت",options:[0,85,165,255].map(y=>({value:String(y),label:f(y
)})),value:String(l),onChange:y=>a(Number(y))}),(0,m.jsx)(Ft,{label:"العملية",options:[{value:"w",label:"كتابة (W)"},{value:"r",label:"قراءة (R)"}],value:n?"r":
"w",onChange:y=>i(y==="r")}),(0,m.jsx)("div",{className:"lab-scroll",dir:"ltr",children:(0,m.jsxs)("svg",{viewBox:`0 0 ${d} 130`,width:d,height:"130",role:"img"
,"aria-label":"شكل إشارتي SCL وSDA في I2C",children:[(0,m.jsx)("text",{x:"2",y:"10",fontSize:"10",fill:"#585254",children:"SCL (الساعة)"}),(0,m.jsx)("polyline",
{points:x,fill:"none",stroke:"#585254",strokeWidth:"2"}),(0,m.jsx)("text",{x:"2",y:"75",fontSize:"10",fill:"#585254",children:"SDA (البيانات)"}),(0,m.jsx)("poly
line",{points:p,fill:"none",stroke:"#0f766e",strokeWidth:"2"}),w.map((y,S)=>(0,m.jsx)("text",{x:y.x+s/2,y:"128",fontSize:"8",textAnchor:"middle",fill:"#585254",
children:y.t},S))]})}),(0,m.jsx)("div",{className:"lab-result",dir:"ltr",children:(0,m.jsxs)("div",{children:["START → ",f(t)," (",u(t,7).join(""),") + ",n?"R(1
)":"W(0)"," → ACK → ",f(l)," (",u(l,8).join(""),") → ACK → STOP"]})}),(0,m.jsx)("p",{className:"lab-note",children:"سلكين بس: SCL (الساعة) وSDA (البيانات). الما
ستر (الأردوينو) بيبدأ، يبعت عنوان الجهاز، والجهاز يرد ACK (بيشد الخط لصفر) لو موجود. البيانات بتتغير والساعة واطية وبتتقرا والساعة عالية. الرسم تعليمي مبسّط وبي
سيب تفاصيل زي ضبط التوقيت."})]})}function bg(){let[t,e]=(0,K.useState)(2e3),[l,a]=(0,K.useState)(500),[n,i]=(0,K.useState)("80"),u=t/l/(Number(n)/100),[c,r]=(0,
K.useState)(9),g=(c-4.2)/(l/1e3);return(0,m.jsxs)("div",{className:"lab-panel",children:[(0,m.jsx)(Ze,{label:"سعة البطارية",min:500,max:5e3,value:t,onChange:e,d
escribe:h=>`${h} مللي أمبير ساعة`}),(0,m.jsx)(Ze,{label:"تيار الشحن",min:100,max:2e3,value:l,onChange:a,describe:h=>`${h} مللي أمبير`}),(0,m.jsx)(Ft,{label:"كفا
ءة الشحن التقريبية",options:["70","80","90"].map(h=>({value:h,label:h+"٪"})),value:n,onChange:i}),(0,m.jsx)("div",{className:"lab-result",dir:"ltr",children:(0,
m.jsxs)("div",{children:["t ≈ Capacity / Current / efficiency = ",t," / ",l," / ",Number(n)/100," = ",(0,m.jsxs)("b",{children:[Pt(u,1)," h"]})]})}),(0,m.jsx)("
p",{className:"lab-note",children:"ده حساب تقريبي للوقت. تيار الشحن الآمن لبطارية ليثيوم عادةً حوالي نص السعة (٠٫٥C) أو أقل، لكن شوف ورقة بيانات بطاريتك. الشحن 
الحقيقي لليثيوم بيحتاج دايرة شحن مخصوصة (زي TP4056) بتتحكم في الجهد (٤٫٢ فولت) والتيار، ومينفعش مقاومة لوحدها تعمل الشغلة دي، والحرارة والأمان مهمين جدًا."}),(0
,m.jsx)(Ze,{label:"جهد مصدر الشحن",min:5,max:12,value:c,onChange:r,describe:h=>`${h} فولت`}),(0,m.jsx)("div",{className:"lab-result",dir:"ltr",children:(0,m.jsx
s)("div",{children:["لو بس بنتخيل مقاومة: R = (Vin − 4.2) / I = ",(0,m.jsxs)("b",{children:[Pt(g,1)," Ω"]})," (للتوضيح الرياضي فقط)"]})})]})}var Ur=[{n:"الكبّاس
 (Compressor)",t:"بيضغط غاز التبريد فيسخّن ويبقى ضغطه عالي.",c:"#ef4444"},{n:"المكثّف (Condenser)",t:"الغاز الساخن بيرمي حرارته للهوا بره، فيتحول لسائل.",c:"#f5
9e0b"},{n:"صمام التمدد / الكابيلاري",t:"السائل بيعدّي من فتحة ضيقة، فضغطه وحرارته بيقلوا قوي.",c:"#3b82f6"},{n:"المبخّر (Evaporator)",t:"السائل البارد بيسحب حرا
رة الأوضة ويتحول غاز، وده اللي بيبرّد الهوا. وبعدين يرجع للكبّاس.",c:"#22c55e"}];function pg(){let[t,e]=(0,K.useState)(0);return(0,m.jsxs)("div",{className:"lab
-panel",children:[(0,m.jsxs)("svg",{viewBox:"0 0 300 150",className:"lab-svg",role:"img","aria-label":"دورة التبريد",children:[Ur.map((l,a)=>{let n=[[150,20],[2
50,75],[150,130],[50,75]][a],i=[[250,75],[150,130],[50,75],[150,20]][a];return(0,m.jsxs)("g",{onClick:()=>e(a),style:{cursor:"pointer"},children:[(0,m.jsx)("lin
e",{x1:n[0],y1:n[1],x2:i[0],y2:i[1],stroke:"#585254",strokeWidth:"2",markerEnd:"none"}),(0,m.jsx)("circle",{cx:n[0],cy:n[1],r:t===a?17:13,fill:l.c,opacity:t===a
?1:.5,stroke:"#251f21"}),(0,m.jsx)("text",{x:n[0],y:n[1]+4,textAnchor:"middle",fontSize:"11",fill:"#fff",children:a+1})]},a)}),(0,m.jsx)("text",{x:"150",y:"80",
textAnchor:"middle",fontSize:"11",fill:"#585254",children:"اضغط على رقم"})]}),(0,m.jsx)(Ft,{label:"المرحلة",options:Ur.map((l,a)=>({value:String(a),label:String
(a+1)})),value:String(t),onChange:l=>e(Number(l))}),(0,m.jsxs)("div",{className:"lab-result",children:[(0,m.jsx)("b",{children:Ur[t].n}),(0,m.jsx)("br",{}),Ur[t
].t]}),(0,m.jsx)("p",{className:"lab-note",children:"ده شرح مبسّط للدورة وليس محاكاة فيزيائية. شغل التكييف الحقيقي (غاز، ضغوط، كهربا قوية) خطر ولازم تدريب عملي 
مع فني متمرس."})]})}function xg({items:t}){let[e,l]=(0,K.useState)({});return(0,m.jsx)("div",{className:"lab-quiz",children:t.map((a,n)=>(0,m.jsxs)("div",{class
Name:"lab-q",children:[(0,m.jsxs)("div",{className:"lab-qt",children:[n+1,". ",a.q]}),(0,m.jsx)("div",{className:"lab-opts",children:a.options.map((i,u)=>{let r
=e[n]===u?u===a.answer?"is-right":"is-wrong":"";return(0,m.jsx)("button",{type:"button",className:"lab-opt "+r,onClick:()=>l(o=>({...o,[n]:u})),children:i},u)})
}),e[n]!==void 0&&(0,m.jsxs)("div",{className:"lab-why",children:[e[n]===a.answer?"صح ✔ ":"مش دقيق. ",a.why]})]},n))})}var il={"B+":{x:40,y:50,label:"+"},"B-":{
x:40,y:150,label:"−"},S1:{x:120,y:30,label:""},S2:{x:200,y:30,label:""},R1:{x:120,y:90,label:""},R2:{x:200,y:90,label:""},A:{x:120,y:160,label:"+"},K:{x:200,y:1
60,label:"−"}},Sg=Object.keys(il),Kp=[["B+","S1"],["S2","R1"],["R2","A"],["K","B-"]],Jp=470;function Wp(t,e,l=!1){let a={};Sg.forEach(f=>{a[f]=f});let n=f=>a[f]
===f?f:a[f]=n(a[f]);t.forEach(([f,y])=>{a[n(f)]=n(y)});let i=f=>n(f),u=[];e&&u.push({from:i("S1"),to:i("S2"),kind:"sw"},{from:i("S2"),to:i("S1"),kind:"sw"}),u.p
ush({from:i("R1"),to:i("R2"),kind:"res"},{from:i("R2"),to:i("R1"),kind:"res"}),l||u.push({from:i("A"),to:i("K"),kind:"led"},{from:i("K"),to:i("A"),kind:"ledrev"
});let c=i("B+"),r=i("B-"),o=l?" (الـ LED محروقة: شيلها وركّب واحدة جديدة)":"";if(c===r)return{code:"short",msg:"قصر دايرة! السالب والموجب متوصلين مباشرة بسلك. 
في الحقيقي ده بيسخّن البطارية ويحرقها. فك السلك ده."};let g=[],h=(f,y,S)=>{if(f===r){g.push(S);return}u.forEach(C=>{C.from===f&&!y.has(C.to)&&h(C.to,new Set([..
.y,C.to]),[...S,C])})};h(c,new Set([c]),[]);let s=(f,y)=>f.some(S=>S.kind===y);return g.find(f=>s(f,"led")&&s(f,"res"))?{code:"lit",msg:`اشتغلت! التيار حوالي ${
Pt(7/Jp*1e3,1)} مللي أمبير، وده آمن للـ LED.`}:g.find(f=>s(f,"led")&&!s(f,"res"))?{code:"burnt",msg:"الـ LED اتحرقت! مفيش مقاومة تحدّ التيار. ركّب المقاومة في ا
لمسار."}:g.find(f=>!s(f,"res")&&!s(f,"led"))?{code:"short",msg:"قصر دايرة: المسار ده مفيهوش حِمل (مقاومة أو LED) خالص."}:g.find(f=>s(f,"res"))?{code:"resonly",m
sg:"التيار ماشي في المقاومة بس، وملوش LED. وصّل الـ LED في المسار."}:g.find(f=>s(f,"ledrev"))?{code:"rev",msg:"الـ LED متوصلة بالعكس. الطرف + (الأنود) لازم ناحي
ة موجب البطارية."}:!e&&t.length>=3?{code:"open",msg:"الدايرة مفتوحة، مفيش تيار. جرّب تقفل المفتاح (ON) لو الأسلاك كاملة."}:l?{code:"dead",msg:"الـ LED محروقة وم
بقتش بتشتغل. شيلها وحطها في السلة، وركّب واحدة جديدة من المخزن."}:{code:"open",msg:"الدايرة مفتوحة، مفيش تيار. كمّل الأسلاك: البطارية + ← مفتاح ← مقاومة ← LED ←
 البطارية −."}}var fg=[{id:"meter",name:"ملتيميتر",live:!0,t:"بيقيس الفولت والتيار والمقاومة. في الورشة دي اختاره وبعدين اقيس على القطع.",s:"قبل ما تقيس تيار، ا
تأكد إن الجهاز على الوضع الصح."},{id:"screw",name:"مفك",live:!1,t:"لربط وفك مسامير الكلمات (terminals) وأغطية الأجهزة.",s:"افصل الكهربا قبل ما تفتح أي جهاز."},{
id:"wrench",name:"مفتاح ربط",live:!1,t:"للصواميل والوصلات الميكانيكية.",s:"ما تستخدمش عزم زيادة، ممكن تكسر الوصلة."},{id:"cutter",name:"قصّاصة أسلاك",live:!1,t:
"لقص وتعرية الأسلاك قبل التوصيل.",s:"اقص السلك وهو مفصول عن الكهربا."},{id:"solder",name:"كاوية لحام",live:!1,t:"لتثبيت القطع الإلكترونية على اللوحة.",s:"سخونته
ا حوالي ٣٥٠ درجة، حطها على الحامل دايمًا."},{id:"tape",name:"شريط عازل",live:!1,t:"لعزل الوصلات المكشوفة.",s:"العزل مش بديل عن الوصلة الصح."}],$p=[{n:"بطارية ٩ 
فولت",on:!0},{n:"مفتاح",on:!0},{n:"مقاومة ٤٧٠ أوم",on:!0},{n:"LED أحمر",on:!0},{n:"سيرفو بنصل (في معمل أردوينو)",on:!0},{n:"محرك DC",on:!1},{n:"ريلاي",on:!1},{n
:"ترانزستور",on:!1}];function Ng(){let[t,e]=(0,K.useState)([]),[l,a]=(0,K.useState)(null),[n,i]=(0,K.useState)(!0),[u,c]=(0,K.useState)("meter"),[r,o]=(0,K.useS
tate)(""),[g,h]=(0,K.useState)(!1),[s,p]=(0,K.useState)(3),[x,T]=(0,K.useState)(0),[w,d]=(0,K.useState)(!1),[f,y]=(0,K.useState)(!1),[S,C]=(0,K.useState)(!1),G=
Wp(t,n,g||w);G.code==="short"&&!f&&setTimeout(()=>{y(!0),C(!0),Lu(),setTimeout(()=>C(!1),3e3)},300);let U=f?{code:"bdead",msg:"البطارية باظت بعد القصر (انفجار ك
ارتوني). ليه؟ السلك وصّل الموجب بالسالب من غير أي حِمل، فالتيار بقى ضخم وسخّن البطارية وانفجرت. فك الأسلاك وركّب بطارية جديدة، وما تعملش كده في الحقيقي أبدًا."}
:G;U.code==="burnt"&&!g&&!w&&setTimeout(()=>h(!0),0);let _=U.code==="burnt"?{...U,msg:U.msg+" (طلع دخان 💨)"}:U,X=B=>{if(l===null){a(B);return}if(l===B){a(null);
return}let P=t.findIndex(([$,Nt])=>$===l&&Nt===B||$===B&&Nt===l);e($=>P>=0?$.filter((Nt,Kt)=>Kt!==P):[...$,[l,B]]),a(null)},L=fg.find(B=>B.id===u),z=_.code==="l
it"||_.code==="resonly"?9-(_.code==="lit"?2:0):0,k=B=>{o(B==="bat"?"البطارية: ٩٫٠ فولت":B==="res"?`على المقاومة: ${Pt(z,1)} فولت`:`على الـ LED: ${_.code==="lit"
?"٢٫٠ فولت (تقريبي)":_.code==="burnt"?"٠ فولت (محروقة)":"٠ فولت"}`)},Y=_.code==="lit";return(0,m.jsxs)("div",{className:"lab-panel"+(S?" lab-shake":""),children
:[(0,m.jsx)("div",{className:"lab-label",children:"قطع الورشة"}),(0,m.jsx)("ul",{className:"lab-chips",children:$p.map(B=>(0,m.jsxs)("li",{className:B.on?"is-li
ve":"",children:[B.n,B.on?"":" (قريبًا)"]},B.n))}),(0,m.jsx)("div",{className:"lab-label",children:"على الطاولة: وصّل الأسلاك (اضغط طرفين)"}),(0,m.jsxs)("svg",{
viewBox:"0 0 260 190",className:"lab-svg",role:"group","aria-label":"طاولة التوصيل",children:[(0,m.jsx)("rect",{x:"1",y:"1",width:"258",height:"188",rx:"8",fill
:"#fafaf9",stroke:"#eae9ea"}),(0,m.jsx)("rect",{x:"20",y:"40",width:"40",height:"120",rx:"4",fill:f?"#44403c":"#f4efec",stroke:"#251f21"}),S&&(0,m.jsx)(Hu,{x:75
,y:100,size:48}),f&&!S&&(0,m.jsx)(_u,{x:40,y:34}),(0,m.jsx)("text",{x:"40",y:"104",textAnchor:"middle",fontSize:"10",fill:f?"#fff":"#251f21",children:"٩V"}),(0,
m.jsx)("rect",{x:"130",y:"18",width:"60",height:"24",rx:"3",fill:"#f4efec",stroke:"#251f21"}),(0,m.jsxs)("text",{x:"160",y:"34",textAnchor:"middle",fontSize:"10
",children:["مفتاح ",n?"ON":"OFF"]}),(0,m.jsx)("rect",{x:"130",y:"78",width:"60",height:"24",rx:"3",fill:"#f4efec",stroke:"#251f21"}),(0,m.jsx)("text",{x:"160",
y:"94",textAnchor:"middle",fontSize:"10",children:"٤٧٠Ω"}),!w&&(0,m.jsx)("circle",{cx:"160",cy:"160",r:"20",fill:g?"#251f21":"#ef4444",opacity:Y||g?1:.15,stroke
:"#251f21"}),w&&(0,m.jsx)("text",{x:"160",y:"164",textAnchor:"middle",fontSize:"10",fill:"#585254",children:"(مكان الـ LED فاضي)"}),g&&!w&&(0,m.jsx)(_u,{x:160,y
:138}),Y&&(0,m.jsx)("circle",{cx:"160",cy:"160",r:"30",fill:"#ef4444",opacity:"0.25"}),t.map(([B,P],$)=>{let Nt=il[B],Kt=il[P],la=(Nt.x+Kt.x)/2,Ke=(Nt.y+Kt.y)/2
,ul=Kt.x-Nt.x,j=Kt.y-Nt.y,ot=Math.hypot(ul,j)||1,At=22,ft=la-j/ot*At,cl=Ke+ul/ot*At;return(0,m.jsx)("path",{d:`M${Nt.x},${Nt.y} Q${ft},${cl} ${Kt.x},${Kt.y}`,fi
ll:"none",stroke:"#0f766e",strokeWidth:"3",strokeLinecap:"round"},$)}),Sg.map(B=>(0,m.jsxs)("g",{role:"button",tabIndex:0,"aria-label":`طرف ${B}`,style:{cursor:
"pointer"},onClick:()=>X(B),onKeyDown:P=>{(P.key==="Enter"||P.key===" ")&&(P.preventDefault(),X(B))},children:[(0,m.jsx)("circle",{cx:il[B].x,cy:il[B].y,r:"16",
fill:"transparent"}),(0,m.jsx)("circle",{cx:il[B].x,cy:il[B].y,r:"7",fill:l===B?"#0f766e":"#fff",stroke:"#251f21",strokeWidth:"2"}),il[B].label&&(0,m.jsx)("text
",{x:il[B].x,y:il[B].y-11,textAnchor:"middle",fontSize:"11",fill:"#251f21",children:il[B].label})]},B))]}),(0,m.jsxs)("div",{className:"lab-btns",children:[(0,m
.jsxs)("button",{type:"button",className:"lab-opt",onClick:()=>i(B=>!B),children:["المفتاح: ",n?"شغّال (ON)":"مقفول (OFF)"]}),(0,m.jsx)("button",{type:"button",
className:"lab-opt",onClick:()=>{e([]),a(null)},children:"امسح الأسلاك"}),(0,m.jsx)("button",{type:"button",className:"lab-opt",onClick:()=>{e(Kp),a(null)},chil
dren:"وريني الحل"})]}),f&&(0,m.jsx)("div",{className:"lab-btns",children:(0,m.jsx)("button",{type:"button",className:"lab-opt",onClick:()=>{y(!1),e([]),a(null)}
,children:"ركّب بطارية جديدة (وامسح الأسلاك)"})}),(0,m.jsx)("p",{className:"lab-verdict is-"+(f||g&&!w?"burnt":_.code),role:"status",children:g&&!w&&_.code!=="b
urnt"?"الـ LED محروقة ومبقتش بتشتغل. شيلها وركّب واحدة جديدة.":_.msg}),(0,m.jsxs)("div",{className:"lab-btns",children:[!w&&(0,m.jsxs)("button",{type:"button",c
lassName:"lab-opt",onClick:()=>{d(!0),g?(T(B=>B+1),h(!1)):p(B=>B+1)},children:["شيل الـ LED",g?" (ارميها في السلة)":" (رجّعها المخزن)"]}),w&&(0,m.jsx)("button",
{type:"button",className:"lab-opt",disabled:s<1,onClick:()=>{p(B=>B-1),d(!1),h(!1)},children:"ركّب LED من المخزن"}),(0,m.jsxs)("span",{className:"lab-stock",chi
ldren:["المخزن: ",(0,m.jsx)("bdi",{children:s})," LED · السلة: ",(0,m.jsx)("bdi",{children:x})," محروقة"]})]}),(0,m.jsx)("div",{className:"lab-label",children:"
العدّة (اختار أداة)"}),(0,m.jsx)("div",{className:"lab-btns",children:fg.map(B=>(0,m.jsx)("button",{type:"button",className:"lab-opt "+(u===B.id?"is-right":""),
onClick:()=>{c(B.id),o("")},children:B.name},B.id))}),(0,m.jsxs)("div",{className:"lab-result",children:[(0,m.jsx)("b",{children:L.name}),": ",L.t,(0,m.jsx)("br
",{}),"تنبيه أمان: ",L.s,!L.live&&(0,m.jsxs)(m.Fragment,{children:[(0,m.jsx)("br",{}),(0,m.jsx)("i",{children:"الأداة دي للتعريف بس في النسخة دي، مش بتتفاعل مع 
الطاولة."})]})]}),u==="meter"&&(0,m.jsxs)("div",{className:"lab-btns",children:[(0,m.jsx)("button",{type:"button",className:"lab-opt",onClick:()=>k("bat"),child
ren:"قيس البطارية"}),(0,m.jsx)("button",{type:"button",className:"lab-opt",onClick:()=>k("res"),children:"قيس المقاومة"}),(0,m.jsx)("button",{type:"button",clas
sName:"lab-opt",onClick:()=>k("led"),children:"قيس الـ LED"})]}),u==="meter"&&r&&(0,m.jsx)("div",{className:"lab-result",role:"status",children:(0,m.jsx)("b",{c
hildren:r})}),(0,m.jsx)("p",{className:"lab-note",children:"المحاكاة هنا منطقية (اتصال وقطبية وقصر)، مش فيزيائية كاملة. الفك والتركيب بالمفك والمفتاح في درس «فك
 وتركيب موتور»."})]})}var Ru=[{id:"bulb",name:"لمبة",rated:2,color:"#facc15",stock:3,run:"بتنور"},{id:"led",name:"LED",rated:2,color:"#ef4444",stock:3,run:"بتنو
ر"},{id:"motor",name:"محرك DC",rated:6,color:"#60a5fa",stock:2,run:"بيلف"},{id:"buzzer",name:"جرس (Buzzer)",rated:5,color:"#a78bfa",stock:2,run:"بيرنّ"},{id:"fa
n",name:"مروحة",rated:12,color:"#34d399",stock:2,run:"بتلف"},{id:"cap",name:"مكثف",rated:16,color:"#fbbf24",stock:2,run:"بيشحن"}];function Tg(){let[t,e]=(0,K.us
eState)("bulb"),[l,a]=(0,K.useState)("2"),[n,i]=(0,K.useState)(!1),[u,c]=(0,K.useState)({}),[r,o]=(0,K.useState)({}),[g,h]=(0,K.useState)(Object.fromEntries(Ru.
map(L=>[L.id,L.stock]))),[s,p]=(0,K.useState)({}),x=Ru.find(L=>L.id===t),T=!!u[t],w=!!r[t],d=u[t]==="boom",f=Number(l),y=f/x.rated,S=n&&f>x.rated?(f-x.rated)/.0
2:0,C=n&&f>x.rated,G=!C&&f>x.rated*1.25;G&&!T&&!w&&setTimeout(()=>{c(L=>({...L,[t]:y>=3?"boom":"smoke"})),y>=3&&Lu()},400);let U=!T&&!w&&!G,_=C?1:Uu(y,0,1),X=w?
"مكان القطعة فاضي. ركّب واحدة من المخزن.":d?`${x.name} انفجرت 💥💥 (كارتون، مش حقيقي). ليه؟ الفولت (${f}V) أكتر من ٣ أضعاف المقرر (${x.rated}V)، والدايرة مقفولة، 
فالتيار والحرارة زادوا فجأة والقطعة اتفجرت. شيلها وارمها في السلة، وركّب جديدة، وقلّل الفولت أو ضيف مقاومة حماية.`:T?`${x.name} احترقت 💥 ليه؟ الفولت (${f}V) أعل
ى من المقرر ليها (${x.rated}V)، والدايرة مقفولة فالتيار مشي فيها زيادة وسخّنها وطلع دخان. الحل: شيلها ورميها في السلة، ركّب جديدة، وقلّل الفولت أو ضيف مقاومة حم
اية.`:C?`المقاومة ${Math.round(S)} أوم بتاخد الفولت الزيادة، فالـ${x.name} شغالة آمنة.`:G?"خطر! الفولت أعلى من المقرر بكتير... القطعة هتحترق.":y>1.02?"الفولت أع
لى شوية من المقرر. شغالة بس عمرها هيقل.":y<.5?`الفولت قليل (أقل من نص المقرر). ${x.name} مش هتشتغل كويس.`:`الفولت مناسب. ${x.name} ${x.run} عادي.`;return(0,m.js
xs)("div",{className:"lab-panel"+(d&&!w?" lab-shake":""),children:[(0,m.jsx)(Ft,{label:"القطعة (المقرر ليها)",options:Ru.map(L=>({value:L.id,label:`${L.name} ${
L.rated}V`})),value:t,onChange:e}),(0,m.jsxs)("svg",{viewBox:"0 0 260 130",className:"lab-svg",role:"img","aria-label":`${x.name} متوصلة ببطارية`,children:[(0,m
.jsx)("rect",{x:"20",y:"40",width:"40",height:"60",rx:"4",fill:"#f4efec",stroke:"#251f21"}),(0,m.jsxs)("text",{x:"40",y:"75",textAnchor:"middle",fontSize:"12",c
hildren:[f,"V"]}),(0,m.jsx)("path",{d:"M60,55 H120 M60,85 H120 M200,70 H230 V110 H40 V100",fill:"none",stroke:"#585254",strokeWidth:"2"}),C&&(0,m.jsxs)(m.Fragme
nt,{children:[(0,m.jsx)("rect",{x:"120",y:"45",width:"40",height:"20",fill:"#fff",stroke:"#251f21"}),(0,m.jsxs)("text",{x:"140",y:"59",textAnchor:"middle",fontS
ize:"9",children:[Math.round(S),"Ω"]})]}),!w&&(0,m.jsx)("circle",{cx:"170",cy:"70",r:"24",fill:T?"#251f21":x.color,opacity:T?1:.15+.85*_,stroke:"#251f21",stroke
Width:"2"}),!w&&!T&&_>.3&&(0,m.jsx)("circle",{cx:"170",cy:"70",r:"36",fill:x.color,opacity:.25*_}),w&&(0,m.jsx)("text",{x:"170",y:"74",textAnchor:"middle",fontS
ize:"10",fill:"#585254",children:"فاضي"}),T&&!w&&!d&&(0,m.jsx)(_u,{x:170,y:42}),d&&!w&&(0,m.jsx)(Hu,{x:170,y:70,size:50})]}),(0,m.jsx)(Ft,{label:"جهد البطارية",
options:["1.5","2","5","9","12","24","48"].map(L=>({value:L,label:L+" فولت"})),value:l,onChange:a}),(0,m.jsxs)("div",{className:"lab-btns",children:[(0,m.jsxs)(
"button",{type:"button",className:"lab-opt "+(n?"is-right":""),onClick:()=>i(L=>!L),children:["مقاومة حماية: ",n?"موجودة":"مفيش"]}),!w&&(0,m.jsxs)("button",{typ
e:"button",className:"lab-opt",onClick:()=>{o(L=>({...L,[t]:!0})),T?(p(L=>({...L,[t]:(L[t]||0)+1})),c(L=>({...L,[t]:!1}))):h(L=>({...L,[t]:L[t]+1}))},children:[
"شيل ",x.name,T?" (للسلة)":" (للمخزن)"]}),w&&(0,m.jsxs)("button",{type:"button",className:"lab-opt",disabled:g[t]<1,onClick:()=>{h(L=>({...L,[t]:L[t]-1})),o(L=>
({...L,[t]:!1})),c(L=>({...L,[t]:!1}))},children:["ركّب ",x.name," جديدة"]})]}),(0,m.jsx)("p",{className:"lab-verdict "+(T?"is-burnt":G?"is-short":U&&y>=.5?"is-
lit":""),role:"status",children:X}),(0,m.jsx)("div",{className:"lab-result",children:(0,m.jsxs)("span",{className:"lab-stock",children:["المخزن: ",Ru.map(L=>`${
L.name} ${g[L.id]}`).join(" · "),(0,m.jsx)("br",{}),"السلة (محروق): ",Ru.filter(L=>s[L.id]).map(L=>`${L.name} ${s[L.id]}`).join(" · ")||"فاضية"]})}),(0,m.jsx)("
p",{className:"lab-note",children:"القاعدة المبسّطة هنا: أي قطعة بتحترق (دخان) لو الفولت عليها أعلى من ١٫٢٥ ضعف المقرر من غير مقاومة حماية، ولو زاد عن ٣ أضعاف ب
تنفجر بتأثير كارتوني. المقاومة بتتحسب لتيار ٢٠ مللي أمبير (مناسبة للمبة/LED، مش لمحرك أو مروحة بتحتاج تيار أكبر). القطع الحقيقية بتختلف، وده تقريب تعليمي."})]})
}var e0=[{n:"السحب (Intake)",t:"المكبس بينزل وصمام السحب مفتوح، فبيدخل خليط هوا وبنزين."},{n:"الضغط (Compression)",t:"الصمامات مقفولة والمكبس بيطلع ويضغط الخليط
."},{n:"الاحتراق / القدرة (Power)",t:"شمعة الإشعال بتولّع الخليط فينفجر ويدفع المكبس لتحت. ده الشوط اللي بيدّي قوة."},{n:"العادم (Exhaust)",t:"المكبس بيطلع وصما
م العادم مفتوح فبيطرد الغازات."}];function Eg(){let[t,e]=(0,K.useState)(0),l=[95,35,95,35];return(0,m.jsxs)("div",{className:"lab-panel",children:[(0,m.jsxs)("s
vg",{viewBox:"0 0 200 140",className:"lab-svg",role:"img","aria-label":"مكبس في اسطوانة موتور",children:[(0,m.jsx)("rect",{x:"70",y:"20",width:"60",height:"105"
,fill:"#f4efec",stroke:"#251f21",strokeWidth:"2"}),t===2&&(0,m.jsx)("rect",{x:"72",y:"22",width:"56",height:"30",fill:"#f59e0b",opacity:"0.7"}),(0,m.jsx)("rect"
,{x:"72",y:l[t]-10+20,width:"56",height:"14",fill:"#a8a29e",stroke:"#251f21",style:{transition:"all .4s"}}),(0,m.jsx)("line",{x1:"100",y1:l[t]+24,x2:"100",y2:"1
35",stroke:"#251f21",strokeWidth:"3"}),(0,m.jsx)("text",{x:"100",y:"14",textAnchor:"middle",fontSize:"10",fill:"#585254",children:"شمعة"})]}),(0,m.jsx)(Ft,{labe
l:"الشوط",options:e0.map((n,i)=>({value:String(i),label:String(i+1)})),value:String(t),onChange:n=>e(Number(n))}),(0,m.jsxs)("div",{className:"lab-result",child
ren:[(0,m.jsx)("b",{children:e0[t].n}),(0,m.jsx)("br",{}),e0[t].t]}),(0,m.jsx)("p",{className:"lab-note",children:"ده رسم توضيحي لموتور بنزين رباعي الأشواط، مش 
محاكاة حقيقية لعربية. وفك وتركيب الموتور الحقيقي محتاج عدّة وتدريب عملي."})]})}var wu=[{id:"power",name:"افصل الكهربا (الفيشة)",tool:"hand",detail:"أول خطوة داي
مًا."},{id:"screws",name:"مسامير الغطاء",tool:"screw",detail:"٤ مسامير بتتفك بمفك."},{id:"cover",name:"الغطاء",tool:"hand",detail:"بيتشال باليد بعد المسامير."},
{id:"nut",name:"صامولة المحور",tool:"wrench",detail:"بتتفك بمفتاح ربط."},{id:"rotor",name:"الدوّار (Rotor)",tool:"hand",detail:"بيتشال باليد بعد الصامولة."}],Lr
=[{id:"hand",name:"إيد"},{id:"screw",name:"مفك"},{id:"wrench",name:"مفتاح ربط"},{id:"cutter",name:"قصّاصة"}];function Mg(){let[t,e]=(0,K.useState)([]),[l,a]=(0,
K.useState)("hand"),[n,i]=(0,K.useState)("ابدأ: اختار أداة، وبعدين اضغط على الجزء اللي عايز تفكّه."),[u,c]=(0,K.useState)(!1),r=wu.filter(x=>!t.includes(x.id)),
o=r[0],g=x=>{if(x.id!=="power"&&!t.includes("power")){c(!0),Lu(),i("⚡ صدمة (كارتون)! حاولت تفك والكهربا لسه موصّلة. في الحقيقي ده خطر على حياتك. افصل الكهربا ال
أول.");return}if(x.id!==o.id){i(`مينفعش تفك "${x.name}" دلوقتي. لازم تفك "${o.name}" الأول (الترتيب مهم).`);return}if(l!==x.tool){let T=Lr.find(w=>w.id===x.tool
).name;i(`الأداة غلط. "${x.name}" محتاجة: ${T}. الأداة المختارة: ${Lr.find(w=>w.id===l).name}.`);return}e(T=>[...T,x.id]),c(!1),i(`تمام، فكّيت "${x.name}".`)},h
=x=>{let T=t[t.length-1];if(x!==T){i("التركيب بالعكس: ركّب آخر جزء اتفك الأول.");return}let w=wu.find(d=>d.id===x);if(l!==w.tool){i(`لتركيب "${w.name}" محتاج: $
{Lr.find(d=>d.id===w.tool).name}.`);return}e(d=>d.slice(0,-1)),i(`ركّبت "${w.name}".`)},s=x=>!t.includes(x),p=t.length===wu.length;return(0,m.jsxs)("div",{class
Name:"lab-panel"+(u?" lab-shake":""),children:[(0,m.jsxs)("svg",{viewBox:"0 0 300 170",className:"lab-svg",role:"img","aria-label":"موتور صغير بغطاء ومسامير وصا
مولة",children:[(0,m.jsx)("rect",{x:"40",y:"110",width:"220",height:"40",rx:"6",fill:"#d6d3d1",stroke:"#251f21",strokeWidth:"2"}),s("rotor")&&(0,m.jsx)("circle"
,{cx:"150",cy:"80",r:"32",fill:"#93c5fd",stroke:"#251f21",strokeWidth:"2"}),s("nut")&&(0,m.jsx)("polygon",{points:"150,66 162,73 162,87 150,94 138,87 138,73",fi
ll:"#9ca3af",stroke:"#251f21",strokeWidth:"2"}),s("cover")&&(0,m.jsx)("rect",{x:"85",y:"40",width:"130",height:"70",rx:"10",fill:"#fca5a5",stroke:"#251f21",stro
keWidth:"2"}),s("screws")&&[[95,50],[205,50],[95,100],[205,100]].map((x,T)=>s("cover")&&(0,m.jsx)("circle",{cx:x[0],cy:x[1],r:"5",fill:"#6b7280",stroke:"#251f21
"},T)),(0,m.jsx)("text",{x:"150",y:"165",textAnchor:"middle",fontSize:"10",fill:"#585254",children:s("power")?"الكهربا: موصّلة ⚡":"الكهربا: مفصولة ✔"}),u&&(0,m.
jsx)(Hu,{x:150,y:80,size:46})]}),(0,m.jsx)("div",{className:"lab-label",children:"اختار الأداة"}),(0,m.jsx)("div",{className:"lab-btns",children:Lr.map(x=>(0,m.
jsx)("button",{type:"button",className:"lab-opt "+(l===x.id?"is-right":""),onClick:()=>a(x.id),children:x.name},x.id))}),(0,m.jsx)("div",{className:"lab-label",
children:"على الجهاز (اضغط للفك)"}),(0,m.jsxs)("div",{className:"lab-btns",children:[r.slice().reverse().map(x=>(0,m.jsx)("button",{type:"button",className:"lab
-opt",onClick:()=>g(x),children:x.name},x.id)),r.length===0&&(0,m.jsx)("span",{className:"lab-stock",children:"كله اتفك"})]}),(0,m.jsx)("div",{className:"lab-la
bel",children:"في الصينية (اضغط للتركيب بالعكس)"}),(0,m.jsxs)("div",{className:"lab-btns",children:[t.slice().reverse().map(x=>(0,m.jsx)("button",{type:"button"
,className:"lab-opt",onClick:()=>h(x),children:wu.find(T=>T.id===x).name},x)),t.length===0&&(0,m.jsx)("span",{className:"lab-stock",children:"فاضية"})]}),(0,m.j
sxs)("p",{className:"lab-verdict "+(u?"is-burnt":p?"is-lit":""),role:"status",children:[n,p&&t.length===wu.length?" كده فكّيته كله. دلوقتي ركّبه بالعكس.":"",t.l
ength===0&&!u&&n.startsWith("تمام، ركّبت")?" رجع الجهاز كامل ✔":""]}),(0,m.jsx)("p",{className:"lab-note",children:"دي لعبة ترتيب وأدوات: بتتعلم تفصل الكهربا ال
أول، وتختار الأداة الصح، وتفك وتركّب بالترتيب. جهاز تعليمي مبسّط، مش موديل لجهاز حقيقي."})]})}var sg=[{id:"lamp",name:"لمبة LED",w:10},{id:"fan",name:"مروحة",w:
60},{id:"fridge",name:"تلاجة",w:150},{id:"wash",name:"غسالة",w:500},{id:"iron",name:"مكواة",w:1200},{id:"heater",name:"سخان",w:2e3}];function Ag(){let[t,e]=(0,K
.useState)({lamp:!0}),[l,a]=(0,K.useState)("16"),n=220,i=sg.filter(r=>t[r.id]).reduce((r,o)=>r+o.w,0),u=i/n,c=u>Number(l);return(0,m.jsxs)("div",{className:"lab
-panel",children:[(0,m.jsx)("div",{className:"lab-label",children:"شغّل الأجهزة (على دايرة واحدة 220 فولت)"}),(0,m.jsx)("div",{className:"lab-btns",children:sg.
map(r=>(0,m.jsxs)("button",{type:"button",className:"lab-opt "+(t[r.id]?"is-right":""),onClick:()=>e(o=>({...o,[r.id]:!o[r.id]})),children:[r.name," ",(0,m.jsxs
)("bdi",{children:[r.w,"W"]})]},r.id))}),(0,m.jsx)(Ft,{label:"قاطع الحماية (أمبير)",options:["6","10","16","20","32"].map(r=>({value:r,label:r+"A"})),value:l,on
Change:a}),(0,m.jsxs)("svg",{viewBox:"0 0 260 90",className:"lab-svg",role:"img","aria-label":"قاطع حماية",children:[(0,m.jsx)("rect",{x:"90",y:"10",width:"80",
height:"70",rx:"8",fill:"#f4efec",stroke:"#251f21",strokeWidth:"2"}),(0,m.jsx)("rect",{x:"120",y:c?50:20,width:"20",height:"25",rx:"3",fill:c?"#ef4444":"#16a34a
",stroke:"#251f21"}),(0,m.jsxs)("text",{x:"130",y:"74",textAnchor:"middle",fontSize:"10",children:[c?"فصل":"شغّال"," ",l,"A"]})]}),(0,m.jsx)("div",{className:"l
ab-result",dir:"ltr",children:(0,m.jsxs)("div",{children:["P = ",(0,m.jsxs)("b",{children:[i," W"]})," · I = P / V = ",i," / ",n," = ",(0,m.jsxs)("b",{children:
[Pt(u,1)," A"]})]})}),(0,m.jsx)("p",{className:"lab-verdict "+(c?"is-burnt":"is-lit"),role:"status",children:c?`القاطع فصل! التيار (${Pt(u,1)}A) أعلى من قدرة ال
قاطع (${l}A). ده شغله: بيفصل قبل ما الأسلاك تسخن وتولّع. قلّل الأحمال.`:`التيار ${Pt(u,1)}A تحت حد القاطع ${l}A. تمام.`}),(0,m.jsx)("p",{className:"lab-note",ch
ildren:'ملحوظة أمان: ما تكبّرش القاطع عشان "ما يفصلش". القاطع لازم يتناسب مع سمك السلك. تركيب الكهربا الحقيقية بيتعمل بمعرفة كهربائي مؤهل. القيم هنا للتعليم.'})
]})}function Cg(){let[t,e]=(0,K.useState)(12),[l,a]=(0,K.useState)(36),[n,i]=(0,K.useState)(300),[u,c]=(0,K.useState)(2),r=n*t/l,o=u*l/t,g=8+t*1.2,h=8+l*1.2,s=U
u(8e3/n,.2,8),p=Uu(8e3/r,.2,40),x=20+g,T=x+g+h+2,w=T+h+20;return(0,m.jsxs)("div",{className:"lab-panel",children:[(0,m.jsxs)("svg",{viewBox:`0 0 ${w} 150`,class
Name:"lab-svg",role:"img","aria-label":"ترسين متعشقين",children:[(0,m.jsxs)("g",{children:[(0,m.jsx)("circle",{cx:x,cy:"75",r:g,fill:"#bfdbfe",stroke:"#251f21",
strokeWidth:"4",strokeDasharray:"4 3"}),(0,m.jsx)("line",{x1:x,y1:75-g+6,x2:x,y2:"75",stroke:"#251f21",strokeWidth:"3",children:(0,m.jsx)("animateTransform",{at
tributeName:"transform",type:"rotate",from:`0 ${x} 75`,to:`360 ${x} 75`,dur:s+"s",repeatCount:"indefinite"})})]}),(0,m.jsxs)("g",{children:[(0,m.jsx)("circle",{
cx:T,cy:"75",r:h,fill:"#fecaca",stroke:"#251f21",strokeWidth:"4",strokeDasharray:"4 3"}),(0,m.jsx)("line",{x1:T,y1:75-h+6,x2:T,y2:"75",stroke:"#251f21",strokeWi
dth:"3",children:(0,m.jsx)("animateTransform",{attributeName:"transform",type:"rotate",from:`360 ${T} 75`,to:`0 ${T} 75`,dur:p+"s",repeatCount:"indefinite"})})]
})]}),(0,m.jsx)(Ze,{label:"أسنان ترس الدخل (الأزرق)",min:8,max:40,value:t,onChange:e,describe:d=>`${d} سن`}),(0,m.jsx)(Ze,{label:"أسنان ترس الخرج (الأحمر)",min:
8,max:60,value:l,onChange:a,describe:d=>`${d} سن`}),(0,m.jsx)(Ze,{label:"سرعة الدخل",min:60,max:1200,value:n,onChange:i,describe:d=>`${d} لفة في الدقيقة`}),(0,m
.jsx)(Ze,{label:"عزم الدخل",min:1,max:10,value:u,onChange:c,describe:d=>`${d} نيوتن.متر`}),(0,m.jsxs)("div",{className:"lab-result",dir:"ltr",children:[(0,m.jsx
s)("div",{children:["ratio = N2 / N1 = ",l," / ",t," = ",(0,m.jsx)("b",{children:Pt(l/t,2)})]}),(0,m.jsxs)("div",{children:["speed out = ",n," × ",t,"/",l," = "
,(0,m.jsxs)("b",{children:[Pt(r,0)," rpm"]})]}),(0,m.jsxs)("div",{children:["torque out = ",u," × ",l,"/",t," = ",(0,m.jsxs)("b",{children:[Pt(o,1)," N·m"]})," 
(من غير فقد)"]})]}),(0,m.jsx)("p",{className:"lab-note",children:"الترس الأكبر بيبطّأ السرعة ويزوّد العزم، والعكس صحيح. الحساب مثالي ومن غير احتكاك أو فقد."})]}
)}var b=Tt(kt()),l0=["#111111","#7c3f00","#dc2626","#f97316","#facc15","#16a34a","#2563eb","#7c3aed","#9ca3af","#ffffff"];function Ip(t){let e=Math.max(0,Math.f
loor(Math.log10(Math.max(1,t)))-1),l=Math.round(t/10**e);return[l0[Math.floor(l/10)%10],l0[l%10],l0[Math.min(9,e)],"#d4a017"]}function a0(){return(0,b.jsxs)("de
fs",{children:[(0,b.jsxs)("linearGradient",{id:"gMetal",x1:"0",y1:"0",x2:"0",y2:"1",children:[(0,b.jsx)("stop",{offset:"0",stopColor:"#f5f5f4"}),(0,b.jsx)("stop
",{offset:"0.45",stopColor:"#a8a29e"}),(0,b.jsx)("stop",{offset:"1",stopColor:"#57534e"})]}),(0,b.jsxs)("linearGradient",{id:"gCopper",x1:"0",y1:"0",x2:"0",y2:"
1",children:[(0,b.jsx)("stop",{offset:"0",stopColor:"#fcd9a8"}),(0,b.jsx)("stop",{offset:"0.5",stopColor:"#d08a3c"}),(0,b.jsx)("stop",{offset:"1",stopColor:"#7c
4a14"})]}),(0,b.jsxs)("linearGradient",{id:"gBlack",x1:"0",y1:"0",x2:"0",y2:"1",children:[(0,b.jsx)("stop",{offset:"0",stopColor:"#57534e"}),(0,b.jsx)("stop",{o
ffset:"0.5",stopColor:"#1c1917"}),(0,b.jsx)("stop",{offset:"1",stopColor:"#0c0a09"})]}),(0,b.jsxs)("linearGradient",{id:"gBeige",x1:"0",y1:"0",x2:"0",y2:"1",chi
ldren:[(0,b.jsx)("stop",{offset:"0",stopColor:"#f7e6c4"}),(0,b.jsx)("stop",{offset:"0.5",stopColor:"#e2c58f"}),(0,b.jsx)("stop",{offset:"1",stopColor:"#b8935a"}
)]}),(0,b.jsxs)("linearGradient",{id:"gBlue",x1:"0",y1:"0",x2:"0",y2:"1",children:[(0,b.jsx)("stop",{offset:"0",stopColor:"#60a5fa"}),(0,b.jsx)("stop",{offset:"
1",stopColor:"#1d4ed8"})]}),(0,b.jsxs)("linearGradient",{id:"gPcb",x1:"0",y1:"0",x2:"1",y2:"1",children:[(0,b.jsx)("stop",{offset:"0",stopColor:"#0e7490"}),(0,b
.jsx)("stop",{offset:"1",stopColor:"#0a4f66"})]}),(0,b.jsxs)("linearGradient",{id:"gGreen",x1:"0",y1:"0",x2:"1",y2:"1",children:[(0,b.jsx)("stop",{offset:"0",st
opColor:"#15803d"}),(0,b.jsx)("stop",{offset:"1",stopColor:"#14532d"})]}),(0,b.jsxs)("radialGradient",{id:"gGlass",cx:"0.35",cy:"0.3",r:"0.8",children:[(0,b.jsx
)("stop",{offset:"0",stopColor:"#ffffff",stopOpacity:"0.95"}),(0,b.jsx)("stop",{offset:"0.5",stopColor:"#e5f3ff",stopOpacity:"0.55"}),(0,b.jsx)("stop",{offset:"
1",stopColor:"#bcd7ea",stopOpacity:"0.55"})]}),(0,b.jsxs)("radialGradient",{id:"gRedLed",cx:"0.35",cy:"0.3",r:"0.9",children:[(0,b.jsx)("stop",{offset:"0",stopC
olor:"#fecaca"}),(0,b.jsx)("stop",{offset:"0.6",stopColor:"#ef4444"}),(0,b.jsx)("stop",{offset:"1",stopColor:"#991b1b"})]}),(0,b.jsxs)("radialGradient",{id:"gDo
me",cx:"0.4",cy:"0.3",r:"0.85",children:[(0,b.jsx)("stop",{offset:"0",stopColor:"#ffffff"}),(0,b.jsx)("stop",{offset:"1",stopColor:"#d6d3d1"})]})]})}var Te={str
oke:"#cbd5e1",strokeWidth:2.4,strokeLinecap:"round"},et={stroke:"#1c1917",strokeWidth:1.2};function n0({p:t,v:e,i:l,on:a,dead:n,angle:i}){let u=t.type,c=!!n;swi
tch(u){case"battery":return(0,b.jsxs)("g",{children:[(0,b.jsx)("path",{d:"M-30 0 H-24 M20 0 H30",...Te}),(0,b.jsx)("rect",{x:"-22",y:"-12",width:"42",height:"24
",rx:"4",fill:"url(#gBlack)",...et}),(0,b.jsx)("rect",{x:"-22",y:"-12",width:"14",height:"24",rx:"4",fill:"url(#gCopper)",...et}),(0,b.jsx)("rect",{x:"-26",y:"-
5",width:"5",height:"10",rx:"1.5",fill:"url(#gMetal)",...et}),(0,b.jsx)("rect",{x:"-8",y:"-12",width:"3",height:"24",fill:"#facc15"}),(0,b.jsxs)("text",{x:"6",y
:"-1",textAnchor:"middle",fontSize:"8",fontWeight:"bold",fill:"#facc15",style:{direction:"ltr"},children:[t.v??5,"V"]}),(0,b.jsx)("text",{x:"-15",y:"4",textAnch
or:"middle",fontSize:"11",fontWeight:"bold",fill:"#3b1d06",children:"+"}),(0,b.jsx)("rect",{x:"-22",y:"-12",width:"42",height:"7",rx:"3",fill:"#fff",opacity:"0.
12"}),c&&(0,b.jsx)("rect",{x:"-22",y:"-12",width:"42",height:"24",rx:"4",fill:"#000",opacity:"0.55"})]});case"resistor":{let r=Ip(t.r??220);return(0,b.jsxs)("g"
,{children:[(0,b.jsx)("path",{d:"M-30 0 H-20 M20 0 H30",...Te}),(0,b.jsx)("path",{d:"M-17 -6 Q-21 -6 -21 -9 Q-21 -10 -18 -10 H18 Q21 -10 21 -9 Q21 -6 17 -6 V6 Q
21 6 21 9 Q21 10 18 10 H-18 Q-21 10 -21 9 Q-21 6 -17 6 Z",fill:c?"#44403c":"url(#gBeige)",...et}),!c&&r.map((o,g)=>(0,b.jsx)("rect",{x:-13+g*7.5+(g===3?3:0),y:"
-8.2",width:"3.4",height:"16.4",fill:o},g)),(0,b.jsx)("rect",{x:"-18",y:"-8",width:"36",height:"4",rx:"2",fill:"#fff",opacity:"0.25"})]})}case"led":{let r=a?Mat
h.min(1,Math.abs(l)/.02):0;return(0,b.jsxs)("g",{children:[a&&(0,b.jsx)("circle",{cx:"0",cy:"-10",r:"26",fill:"#ef4444",opacity:.18+.3*r}),(0,b.jsx)("path",{d:"
M-30 0 H-5 V-4 M30 0 H5 V-4",...Te}),(0,b.jsx)("path",{d:"M-5 -4 V1",...Te}),(0,b.jsx)("path",{d:"M-10 -2 V-10 A10 10 0 0 1 10 -10 V-2 Z",fill:c?"#292524":"url(
#gRedLed)",fillOpacity:c||a?1:.75,...et}),(0,b.jsx)("rect",{x:"-12",y:"-3",width:"24",height:"4",rx:"1.5",fill:c?"#44403c":"#fca5a5",...et}),!c&&(0,b.jsx)("elli
pse",{cx:"-4",cy:"-15",rx:"3",ry:"4.5",fill:"#fff",opacity:a?.8:.5}),a&&!c&&(0,b.jsx)("circle",{cx:"0",cy:"-10",r:"7",fill:"#fff",opacity:.5*r}),(0,b.jsx)("path
",{d:"M-9 -2 V-9",stroke:"#7f1d1d",strokeWidth:"0.8",opacity:"0.5"})]})}case"bulb":{let r=t.v??3,o=c?0:Math.min(1.3,Math.abs(e)/r);return(0,b.jsxs)("g",{childre
n:[o>.25&&(0,b.jsx)("circle",{cx:"0",cy:"-6",r:"30",fill:"#facc15",opacity:Math.min(.45,.3*o)}),(0,b.jsx)("path",{d:"M-30 0 H-6 M30 0 H6",...Te}),(0,b.jsx)("pat
h",{d:"M-10 -2 L-10 3 H10 V-2 Z",fill:"url(#gMetal)",...et}),(0,b.jsx)("rect",{x:"-10",y:"3",width:"20",height:"9",rx:"1",fill:"url(#gMetal)",...et}),[5,8].map(
g=>(0,b.jsx)("line",{x1:"-10",x2:"10",y1:g,y2:g,stroke:"#44403c",strokeWidth:"0.8"},g)),(0,b.jsx)("rect",{x:"-3",y:"12",width:"6",height:"3",rx:"1",fill:"#44403
c"}),(0,b.jsx)("path",{d:"M-10 -2 C-18 -8 -15 -22 0 -22 C15 -22 18 -8 10 -2 Z",fill:o>.1?"#fde68a":"url(#gGlass)",fillOpacity:o>.1?.35+.5*Math.min(1,o):1,...et}
),(0,b.jsx)("path",{d:"M-4 -3 V-11 M4 -3 V-11",stroke:"#78716c",strokeWidth:"0.9"}),(0,b.jsx)("path",{d:"M-4 -11 Q-2 -15 0 -11 Q2 -15 4 -11",fill:"none",stroke:
c?"#1c1917":o>.1?"#f97316":"#57534e",strokeWidth:o>.1?1.8:1}),c&&(0,b.jsx)("path",{d:"M-14 -8 C-8 -20 8 -20 14 -8",fill:"#000",opacity:"0.5"})]})}case"motor":{l
et r=c?0:Math.min(1.5,Math.abs(e)/6);return(0,b.jsxs)("g",{children:[(0,b.jsx)("path",{d:"M-30 -4 H-22 M-30 4 H-22",...Te}),(0,b.jsx)("rect",{x:"-22",y:"-12",wi
dth:"34",height:"24",rx:"3",fill:c?"#44403c":"url(#gMetal)",...et}),(0,b.jsx)("rect",{x:"-22",y:"-12",width:"6",height:"24",rx:"2",fill:"url(#gBlack)",...et}),(
0,b.jsx)("rect",{x:"12",y:"-8",width:"5",height:"16",rx:"1.5",fill:"url(#gBlack)",...et}),(0,b.jsx)("rect",{x:"17",y:"-1.6",width:"9",height:"3.2",fill:"url(#gM
etal)",...et}),(0,b.jsxs)("g",{transform:"translate(26 0)",children:[r>.1?(0,b.jsxs)("g",{children:[(0,b.jsx)("animateTransform",{attributeName:"transform",type
:"rotate",from:"0",to:"360",dur:(.5/r).toFixed(2)+"s",repeatCount:"indefinite"}),(0,b.jsx)("ellipse",{cx:"0",cy:"-5",rx:"2.5",ry:"6",fill:"#ef4444",opacity:"0.8
5"}),(0,b.jsx)("ellipse",{cx:"0",cy:"5",rx:"2.5",ry:"6",fill:"#ef4444",opacity:"0.85"})]}):(0,b.jsxs)("g",{children:[(0,b.jsx)("ellipse",{cx:"0",cy:"-5",rx:"2.5
",ry:"6",fill:"#ef4444"}),(0,b.jsx)("ellipse",{cx:"0",cy:"5",rx:"2.5",ry:"6",fill:"#ef4444"})]}),(0,b.jsx)("circle",{r:"2",fill:"#1c1917"})]}),(0,b.jsx)("text",
{x:"-3",y:"4",textAnchor:"middle",fontSize:"9",fontWeight:"bold",fill:"#292524",opacity:"0.7",children:"M"}),(0,b.jsx)("rect",{x:"-16",y:"-12",width:"26",height
:"5",rx:"2",fill:"#fff",opacity:"0.35"})]})}case"buzzer":{let r=!c&&Math.abs(e)>=2;return(0,b.jsxs)("g",{children:[(0,b.jsx)("path",{d:"M-30 0 H-12 M30 0 H12",.
..Te}),(0,b.jsx)("circle",{cx:"0",cy:"0",r:"15",fill:c?"#44403c":"url(#gBlack)",...et}),(0,b.jsx)("circle",{cx:"0",cy:"0",r:"3",fill:"#0c0a09",stroke:"#57534e"}
),(0,b.jsx)("circle",{cx:"0",cy:"0",r:"9",fill:"none",stroke:"#44403c",strokeWidth:"0.8"}),(0,b.jsx)("text",{x:"-9",y:"-6",fontSize:"8",fontWeight:"bold",fill:"
#e7e5e4",children:"+"}),(0,b.jsx)("path",{d:"M-9 -9 A12 12 0 0 1 4 -12",stroke:"#fff",opacity:"0.18",strokeWidth:"3",fill:"none"}),r&&[0,1].map(o=>(0,b.jsx)("pa
th",{d:`M${18+o*6} ${-8-o*3} Q${24+o*6} 0 ${18+o*6} ${8+o*3}`,fill:"none",stroke:"#7c3aed",strokeWidth:"2",strokeLinecap:"round",children:(0,b.jsx)("animate",{a
ttributeName:"opacity",values:"1;0.15;1",dur:"0.4s",repeatCount:"indefinite"})},o))]})}case"switch":return(0,b.jsxs)("g",{children:[(0,b.jsx)("path",{d:"M-30 0 
H-16 M30 0 H16",...Te}),(0,b.jsx)("rect",{x:"-18",y:"-9",width:"36",height:"18",rx:"3",fill:"url(#gBlack)",...et}),(0,b.jsx)("rect",{x:"-14",y:"-6",width:"28",h
eight:"12",rx:"2",fill:"#292524"}),(0,b.jsx)("circle",{cx:"-11",cy:"0",r:"2.6",fill:"url(#gCopper)"}),(0,b.jsx)("circle",{cx:"11",cy:"0",r:"2.6",fill:"url(#gCop
per)"}),(0,b.jsxs)("g",{style:{transition:"all 0.12s"},children:[(0,b.jsx)("line",{x1:"-11",y1:"0",x2:"11",y2:t.closed?0:-13,stroke:"url(#gMetal)",strokeWidth:"
3.4",strokeLinecap:"round"}),(0,b.jsx)("line",{x1:"-11",y1:"0",x2:"11",y2:t.closed?0:-13,stroke:"#78716c",strokeWidth:"0.8"})]}),(0,b.jsx)("circle",{cx:"13",cy:
"-13",r:"0"}),(0,b.jsx)("circle",{cx:"0",cy:"7.5",r:"1.8",fill:t.closed?"#22c55e":"#ef4444"})]});case"cap":return(0,b.jsxs)("g",{children:[(0,b.jsx)("path",{d:"
M-30 0 H-8 M30 0 H8",...Te}),(0,b.jsx)("rect",{x:"-10",y:"-20",width:"20",height:"26",rx:"3",fill:c?"#44403c":"url(#gBlue)",...et}),(0,b.jsx)("rect",{x:"-10",y:
"-20",width:"20",height:"5",rx:"2",fill:"url(#gMetal)",...et}),(0,b.jsx)("rect",{x:"-10",y:"-15",width:"7",height:"21",fill:"#e5e7eb",opacity:"0.9"}),[-12,-6,0]
.map(r=>(0,b.jsx)("text",{x:"-6.5",y:r+3,textAnchor:"middle",fontSize:"7",fontWeight:"bold",fill:"#111",children:"−"},r)),(0,b.jsx)("text",{x:"4",y:"-4",textAnc
hor:"middle",
