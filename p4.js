Error!==void 0&&(u=e.onCaughtError),e.onRecoverableError!==void 0&&(c=e.onRecoverableError),e.formState!==void 0&&(o=e.formState)),l=yv(t,1,!0,l,e??null,a,n,o,i
,u,c,Sv),l.context=vv(null),e=l.current,a=El(),a=qr(a),n=la(a),n.callback=null,ea(e,n,a),e=a,l.current.lanes=e,Pi(l,e),me(l),t[Kn]=l.current,Ms(t),new yo(l)};vo
.version="19.3.1"});var Nv=Il((Kp,Ev)=>{"use strict";function Tv(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDC
E!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Tv)}catch(t){console.error(t)}}Tv(),Ev.exports=xv()});var zv=Il(ho=>{"use strict";var ap=Symbol.for("
react.transitional.element"),np=Symbol.for("react.fragment");function Mv(t,l,e){var a=null;if(e!==void 0&&(a=""+e),l.key!==void 0&&(a=""+l.key),"key"in l){e={};
for(var n in l)n!=="key"&&(e[n]=l[n])}else e=l;return l=e.ref,{$$typeof:ap,type:t,key:a,ref:l!==void 0?l:null,props:e}}ho.Fragment=np;ho.jsx=Mv;ho.jsxs=Mv});var
 il=Il(($p,Av)=>{"use strict";Av.exports=zv()});var dh=Ut(Nv());var Ue=Ut(pa()),lt=Ut(il()),Ov=()=>{let[t,l]=(0,Ue.useState)(location.hash.slice(1)||"/");return
(0,Ue.useEffect)(()=>{let e=()=>{l(location.hash.slice(1)||"/"),window.scrollTo(0,0)};return addEventListener("hashchange",e),()=>removeEventListener("hashchang
e",e)},[]),t};function Cv({children:t}){let l=Ov(),e=Ue.default.Children.toArray(t).flat(),a=e.find(n=>n.props.path===l)||e.find(n=>n.props.path==="/");return a
?a.props.element:null}function bo(t){return null}function Za({to:t,children:l,...e}){return(0,lt.jsx)("a",{href:"#"+t,...e,children:l})}function ka({to:t,end:l,
children:e}){let a=Ov(),n=l?a===t:a.startsWith(t);return(0,lt.jsx)("a",{href:"#"+t,className:n?"is-active":"","aria-current":n?"page":void 0,children:e})}functi
on _v({children:t,lang:l,dir:e}){return(0,lt.jsx)("main",{className:"file-card",lang:l,dir:e,children:t})}function Dv({title:t,fact:l,intro:e}){return(0,lt.jsxs
)("header",{className:"file-header",children:[(0,lt.jsx)("h1",{children:t}),l&&(0,lt.jsx)("div",{className:"file-fact",children:l}),e&&(0,lt.jsx)("p",{className
:"file-intro",children:e})]})}function ha({label:t,heading:l,children:e}){return(0,lt.jsxs)("section",{className:"file-group",children:[t&&(l?(0,lt.jsx)("h2",{c
hildren:t}):(0,lt.jsx)("div",{className:"lab-label",children:t})),e]})}function yt({children:t}){return(0,lt.jsx)("p",{className:"file-p",children:t})}function 
go({title:t,tone:l,children:e}){return(0,lt.jsxs)("aside",{className:"file-callout tone-"+l,children:[(0,lt.jsx)("b",{children:t}),(0,lt.jsx)("div",{children:e}
)]})}function Rv({children:t}){return(0,lt.jsx)("footer",{className:"file-closing",children:t})}function Ls({children:t}){return(0,lt.jsx)("div",{className:"fil
e-rows",children:t})}function Bs({number:t,name:l,detail:e,value:a,valueKnown:n}){return(0,lt.jsxs)("div",{className:"file-row",children:[t!==void 0&&(0,lt.jsx)
("span",{className:"file-num",children:t}),(0,lt.jsxs)("span",{className:"file-rowmain",children:[(0,lt.jsx)("b",{children:l}),e&&(0,lt.jsx)("small",{children:e
})]}),a!==void 0&&(0,lt.jsx)("span",{className:"file-val "+(n?"known":""),children:a})]})}function ti({variant:t="primary",children:l,className:e="",...a}){retu
rn(0,lt.jsx)("button",{type:"button",className:"file-button "+e,"data-variant":t,...a,children:l})}function Yt({label:t,options:l,value:e,onChange:a}){return(0,
lt.jsxs)("div",{className:"lab-choice",children:[(0,lt.jsx)("div",{className:"lab-label",children:t}),(0,lt.jsx)("div",{className:"lab-btns",children:l.map(n=>(
0,lt.jsx)("button",{type:"button",className:"lab-opt "+(n.value===e?"is-right":""),onClick:()=>a(n.value),children:n.label},n.value))})]})}function Bl({label:t,
min:l,max:e,value:a,onChange:n,describe:i,step:u=1}){return(0,lt.jsxs)("label",{className:"lab-slider",children:[(0,lt.jsxs)("span",{className:"lab-label",child
ren:[t,": ",(0,lt.jsx)("b",{children:i?i(a):a})]}),(0,lt.jsx)("input",{type:"range",min:l,max:e,step:u,value:a,onChange:c=>n(Number(c.target.value))})]})}functi
on Uv({label:t,value:l,onChange:e}){return(0,lt.jsxs)("label",{className:"lab-slider",children:[(0,lt.jsx)("span",{className:"lab-label",children:t}),(0,lt.jsx)
("input",{className:"file-input",value:l,onChange:a=>e(a.target.value)})]})}function ou(t,l){let[e,a]=(0,Ue.useState)(()=>{try{let i=localStorage.getItem("elab:
"+t);return i?JSON.parse(i):l}catch{return l}}),n=(0,Ue.useCallback)(i=>a(u=>{let c=typeof i=="function"?i(u):i;try{localStorage.setItem("elab:"+t,JSON.stringif
y(c))}catch{}return c}),[t]);return[e,n,"ready"]}var ye=Ut(pa());var Y=Ut(il()),Ka={stop:!0},Hv=t=>typeof t=="number"&&!Number.isInteger(t)?t.toFixed(2):String(
t),fu=class{out={};mode={};btn=!1;pot=512;log=[];lines=[];partial="";running=!1;stopped=!1;error="";t0=0;pending=[];notify=()=>{};tick=0;servo=0;strikes=0;strik
eTimes=[];servos={};env=null;now(){return performance.now()-this.t0}reset(){this.out={},this.mode={},this.log=[],this.lines=[],this.partial="",this.error="",thi
s.stopped=!1,this.t0=performance.now(),this.tick=0,this.servo=0,this.strikes=0,this.strikeTimes=[],this.servos={}}stop(){this.stopped=!0,this.pending.forEach(l=
>l()),this.pending=[]}pressAt=0;setBtn(l){if(l)this.pressAt=performance.now();else if(this.btn&&performance.now()-this.pressAt<180){let e=180-(performance.now()
-this.pressAt);setTimeout(()=>{this.btn&&this.setBtn(!1)},e);return}l!==this.btn&&(this.btn=l,this.log.push({t:this.now(),kind:"btn",pin:2,v:l?1:0}),this.notify
())}setPot(l){this.pot=l,this.log.push({t:this.now(),kind:"pot",pin:14,v:l}),this.notify()}api(){let l=this,e=()=>{if(l.stopped)throw Ka};class a{pin=6;attach(u
){e(),this.pin=Number(u)||6}write(u){e();let c=Math.max(0,Math.min(180,Number(u)||0));c>=160&&l.servo<160&&(l.strikes++,l.strikeTimes.push(l.now())),l.servo=c,l
.servos[this.pin]=c,l.log.push({t:l.now(),kind:"servo",pin:this.pin,v:c}),l.notify()}read(){return l.servo}}return{Servo:a,HIGH:1,LOW:0,OUTPUT:"OUTPUT",INPUT:"I
NPUT",INPUT_PULLUP:"INPUT_PULLUP",A0:14,A1:15,LED_BUILTIN:13,PI:Math.PI,pinMode:(i,u)=>{e(),l.mode[i]=u,l.notify()},digitalWrite:(i,u)=>{e();let c=u?1:0;l.out[i
]=c?255:0,l.log.push({t:l.now(),kind:"write",pin:i,v:c}),l.notify()},analogWrite:(i,u)=>{e();let c=Math.max(0,Math.min(255,Math.round(Number(u)||0)));l.out[i]=c
,l.log.push({t:l.now(),kind:"pwm",pin:i,v:c}),l.notify()},digitalRead:i=>(e(),l.env?l.env.dread(i):i===2?l.mode[2]==="INPUT_PULLUP"?l.btn?0:1:l.btn?1:0:0),analo
gRead:i=>(e(),l.env?l.env.aread(i):i===14?l.pot:0),pulseIn:async i=>(e(),await new Promise(u=>setTimeout(u,0)),l.env?l.env.pulse(i):0),tone:i=>{e(),l.out[i]=255
,l.mode[i]="OUTPUT",l.notify()},noTone:i=>{e(),l.out[i]=0,l.notify()},delayMicroseconds:i=>new Promise((u,c)=>{if(l.stopped)return c(Ka);setTimeout(u,0)}),delay
:i=>new Promise((u,c)=>{if(l.stopped)return c(Ka);let o=()=>{l.stopped?c(Ka):u()},f=setTimeout(()=>{l.pending=l.pending.filter(p=>p!==v),o()},Math.max(0,Number(
i)||0)),v=()=>{clearTimeout(f),c(Ka)};l.pending.push(v)}),millis:()=>Math.floor(l.now()),random:(i,u)=>u===void 0?Math.floor(Math.random()*i):i+Math.floor(Math.
random()*(u-i)),map:(i,u,c,o,f)=>Math.trunc((i-u)*(f-o)/(c-u)+o),constrain:(i,u,c)=>Math.min(c,Math.max(u,i)),min:Math.min,max:Math.max,abs:Math.abs,sqrt:Math.s
qrt,pow:Math.pow,Serial:{begin:()=>{},print:i=>{l.partial+=Hv(i),l.notify()},println:(i="")=>{l.lines.push(l.partial+Hv(i)),l.partial="",l.lines.length>200&&l.l
ines.shift(),l.notify()}},__tick:async()=>{if(l.tick++,l.stopped)throw Ka;l.tick%300===0&&await new Promise(i=>setTimeout(i,0))}}}async run(l){this.reset(),this
.running=!0,this.notify();try{let e=up(l,this.api());await e.setup?.();let a=performance.now()+9e4;for(;!this.stopped;)if(await e.loop?.(),await new Promise(n=>
setTimeout(n,0)),performance.now()>a){this.error="\u0648\u0642\u0651\u0641\u062A \u0627\u0644\u0643\u0648\u062F \u062A\u0644\u0642\u0627\u0626\u064A \u0628\u063
9\u062F \u0669\u0660 \u062B\u0627\u0646\u064A\u0629.";break}}catch(e){e!==Ka&&(this.error=e instanceof SyntaxError?"\u0641\u064A\u0647 \u063A\u0644\u0637\u0629 
\u0641\u064A \u0643\u062A\u0627\u0628\u0629 \u0627\u0644\u0643\u0648\u062F: "+e.message:"\u062D\u0635\u0644 \u062E\u0637\u0623 \u0648\u0642\u062A \u0627\u0644\u
062A\u0634\u063A\u064A\u0644: "+(e?.message||String(e)))}this.running=!1,this.notify()}},ws="(?:unsigned\\s+)?(?:long|int|byte|float|double|bool|boolean|char|sh
ort|String)";function ip(t){let l=t.replace(/^\s*#include.*$/gm,"");l=l.replace(/^\s*#define\s+(\w+)\s+(.+)$/gm,"const $1 = $2;");let e=[],a=new RegExp("\\b(?:v
oid|"+ws+")\\s+(\\w+)\\s*\\(([^)]*)\\)\\s*\\{","g");l=l.replace(a,(n,i,u)=>{e.push(i);let c=u.split(",").map(o=>o.trim()).filter(Boolean).map(o=>o.replace(new R
egExp("^(?:const\\s+)?"+ws+"\\s+"),"").replace(/^&/,""));return"async function "+i+"("+c.join(", ")+") {"}),l=l.replace(/\bServo\s+(\w+)\s*;/g,"let $1 = new Ser
vo();"),l=l.replace(new RegExp("\\b(?:const\\s+)?"+ws+"\\s+(?=[A-Za-z_])","g"),"let "),l=l.replace(/\blet\s+(\w+)\s*;/g,"let $1 = 0;"),l=l.replace(/\b(delay|del
ayMicroseconds|pulseIn)\s*\(/g,"await $1(");for(let n of e)l=l.replace(new RegExp("(?<!function\\s)\\b"+n+"\\s*\\(","g"),(i,u)=>{let c=l.slice(Math.max(0,u-6),u
);return/async function\s*$/.test(l.slice(0,u))||/function\s*$/.test(c)?i:"await "+n+"("});return l=l.replace(/\bwhile\s*\(([^)]*)\)/g,"while ((await __tick(), 
($1)))"),l}function up(t,l){let e=ip(t),a=Object.keys(l),i=new Function(...a,e+`@@NL@@;return { setup: typeof setup === "function" ? setup : null, loop: typeof 
loop === "function" ? loop : null };`)(...a.map(u=>l[u]));return{setup:i.setup||void 0,loop:i.loop||void 0}}var cp=[{pin:13,label:"13 (L)",color:"#f59e0b"},{pin
:8,label:"8",color:"#ef4444"},{pin:9,label:"9 ~",color:"#22c55e"},{pin:10,label:"10",color:"#3b82f6"},{pin:11,label:"11",color:"#eab308"}];function He({starter:
t,checks:l,hint:e,blade:a,solution:n}){let[i,u]=(0,ye.useState)(t),[,c]=(0,ye.useReducer)(s=>s+1,0),o=(0,ye.useRef)(null);o.current||(o.current=new fu);let f=o.
current,v=(0,ye.useRef)(0);f.notify=()=>{v.current||(v.current=requestAnimationFrame(()=>{v.current=0,c()}))},(0,ye.useEffect)(()=>()=>{f.stop()},[]);let[p,d]=(
0,ye.useState)({});l.forEach((s,r)=>{!p[r]&&s.test(f)&&setTimeout(()=>d(y=>({...y,[r]:!0})),0)});let g=()=>{f.running||(d({}),f.run(i))},S=()=>f.stop(),T=f.line
s.join(`@@NL@@`)+(f.partial?(f.lines.length?`@@NL@@`:"")+f.partial:""),C=l.length>0&&l.every((s,r)=>p[r]);return(0,Y.jsxs)("div",{className:"lab-sim",children:[
(0,Y.jsxs)("div",{className:"lab-code",children:[(0,Y.jsx)("div",{className:"lab-label",children:"\u0627\u0644\u0643\u0648\u062F (C \u0644\u0623\u0631\u062F\u06
48\u064A\u0646\u0648)"}),(0,Y.jsx)("textarea",{dir:"ltr",spellCheck:!1,value:i,onChange:s=>u(s.target.value),rows:Math.min(22,Math.max(10,i.split(`@@NL@@`).leng
th+1)),"aria-label":"\u0643\u0648\u062F \u0623\u0631\u062F\u0648\u064A\u0646\u0648"}),(0,Y.jsxs)("div",{className:"lab-btns",children:[f.running?(0,Y.jsx)(ti,{v
ariant:"secondary",onClick:S,children:"\u0625\u064A\u0642\u0627\u0641"}):(0,Y.jsx)(ti,{variant:"primary",onClick:g,children:"\u062A\u0634\u063A\u064A\u0644"}),(
0,Y.jsx)(ti,{variant:"ghost",onClick:()=>{f.stop(),u(t),d({})},children:"\u0631\u062C\u0651\u0639 \u0627\u0644\u0643\u0648\u062F \u0627\u0644\u0623\u0635\u0644\
u064A"})]}),f.error&&(0,Y.jsx)("div",{className:"lab-error",role:"alert",children:f.error})]}),(0,Y.jsxs)("div",{className:"lab-board",children:[(0,Y.jsxs)("div
",{className:"lab-label",children:["\u0627\u0644\u0644\u0648\u062D\u0629 (\u0645\u062D\u0627\u0643\u0627\u0629)",f.running?" \xB7 \u0634\u063A\u0651\u0627\u0644
\u0629":" \xB7 \u0648\u0627\u0642\u0641\u0629"]}),(0,Y.jsxs)("svg",{viewBox:"0 0 300 150",className:"lab-svg",role:"img","aria-label":"\u0644\u0648\u062D\u0629 
\u0623\u0631\u062F\u0648\u064A\u0646\u0648 \u0648LEDs \u0648\u0632\u0631\u0627\u0631",children:[(0,Y.jsx)("rect",{x:"2",y:"2",width:"296",height:"146",rx:"10",f
ill:"#0f766e",opacity:"0.12",stroke:"#0f766e"}),cp.map((s,r)=>{let y=f.mode[s.pin]==="OUTPUT"?(f.out[s.pin]||0)/255:0,x=30+r*60;return(0,Y.jsxs)("g",{children:[
(0,Y.jsx)("circle",{cx:x,cy:"40",r:"20",fill:s.color,opacity:.12+.88*y}),y>.05&&(0,Y.jsx)("circle",{cx:x,cy:"40",r:"28",fill:s.color,opacity:.25*y}),(0,Y.jsx)("
circle",{cx:x,cy:"40",r:"20",fill:"none",stroke:"#251f21",strokeWidth:"1.5"}),(0,Y.jsx)("text",{x,y:"80",textAnchor:"middle",fontSize:"11",fill:"#251f21",childr
en:s.label}),(0,Y.jsxs)("text",{x,y:"93",textAnchor:"middle",fontSize:"9",fill:"#585254",children:[Math.round(y*100),"%"]})]},s.pin)}),(0,Y.jsxs)("g",{role:"but
ton",tabIndex:0,"aria-label":"\u0627\u0644\u0632\u0631\u0627\u0631 \u0639\u0644\u0649 \u0628\u0646 2 (\u0627\u0636\u063A\u0637 \u0648\u0627\u0645\u0633\u0643)",
style:{cursor:"pointer",touchAction:"none"},onPointerDown:s=>{s.target.setPointerCapture?.(s.pointerId),f.setBtn(!0)},onPointerUp:()=>f.setBtn(!1),onPointerCanc
el:()=>f.setBtn(!1),onKeyDown:s=>{(s.key===" "||s.key==="Enter")&&!f.btn&&(s.preventDefault(),f.setBtn(!0))},onKeyUp:s=>{(s.key===" "||s.key==="Enter")&&f.setBt
n(!1)},children:[(0,Y.jsx)("rect",{x:"20",y:"106",width:"110",height:"34",rx:"8",fill:f.btn?"#73a89a":"#eae9ea",stroke:"#251f21"}),(0,Y.jsx)("text",{x:"75",y:"1
27",textAnchor:"middle",fontSize:"12",fill:"#251f21",children:f.btn?"\u0627\u0644\u0632\u0631\u0627\u0631 \u0645\u0636\u063A\u0648\u0637":"\u0632\u0631\u0627\u0
631 (\u0628\u0646 2): \u0627\u0636\u063A\u0637"})]})]}),(0,Y.jsxs)("label",{className:"lab-pot",children:[(0,Y.jsxs)("span",{children:["\u0628\u0648\u062A\u0646
\u0634\u064A\u0648\u0645\u062A\u0631 A0: ",(0,Y.jsx)("bdi",{children:f.pot})]}),(0,Y.jsx)("input",{type:"range",min:0,max:1023,value:f.pot,onChange:s=>f.setPot(
Number(s.target.value)),"aria-label":"\u0627\u0644\u0628\u0648\u062A\u0646\u0634\u064A\u0648\u0645\u062A\u0631 A0"})]}),(0,Y.jsx)("div",{className:"lab-label",c
hildren:"\u0627\u0644\u0634\u0627\u0634\u0629 \u0627\u0644\u062A\u0633\u0644\u0633\u0644\u064A\u0629 (Serial Monitor)"}),(0,Y.jsx)("pre",{className:"lab-serial"
,dir:"ltr",children:T||"\u2014"})]}),a&&(0,Y.jsxs)("div",{className:"lab-blade",children:[(0,Y.jsxs)("div",{className:"lab-label",children:["\u0627\u0644\u0646\
u0635\u0644 \u0627\u0644\u0645\u062A\u062D\u0631\u0643 (\u0633\u064A\u0631\u0641\u0648 \u0639\u0644\u0649 \u0628\u0646 6) \xB7 \u0636\u0631\u0628\u0627\u062A: "
,(0,Y.jsx)("bdi",{children:f.strikes})]}),(0,Y.jsxs)("svg",{viewBox:"0 0 300 150",className:"lab-svg",role:"img","aria-label":"\u0630\u0631\u0627\u0639 \u0628\u
0646\u0635\u0644 \u0645\u062A\u062D\u0631\u0643 \u0628\u064A\u0636\u0631\u0628 \u0647\u062F\u0641",children:[(0,Y.jsx)("rect",{x:"205",y:"70",width:"50",height:
"62",rx:"4",fill:f.servo>=160?"#ef4444":"#eae9ea",stroke:"#251f21"}),(0,Y.jsx)("text",{x:"230",y:"105",textAnchor:"middle",fontSize:"11",fill:"#251f21",children
:"\u0627\u0644\u0647\u062F\u0641"}),(0,Y.jsx)("rect",{x:"10",y:"130",width:"280",height:"8",fill:"#585254"}),(0,Y.jsxs)("g",{style:{transform:`rotate(${f.servo}
deg)`,transformOrigin:"110px 120px",transition:"transform 0.12s linear"},children:[(0,Y.jsx)("rect",{x:"14",y:"116",width:"96",height:"8",rx:"3",fill:"#a8a29e",
stroke:"#251f21"}),(0,Y.jsx)("polygon",{points:"12,113 12,127 2,120",fill:"#e5e7eb",stroke:"#251f21"})]}),(0,Y.jsx)("circle",{cx:"110",cy:"120",r:"9",fill:"#251
f21"}),(0,Y.jsxs)("text",{x:"110",y:"148",textAnchor:"middle",fontSize:"10",fill:"#585254",children:["\u0632\u0627\u0648\u064A\u0629: ",Math.round(f.servo),"\xB
0"]})]})]}),(0,Y.jsxs)("div",{className:"lab-checks",children:[(0,Y.jsxs)("div",{className:"lab-label",children:["\u0627\u0644\u062A\u062D\u062F\u0651\u064A ",C
?"\xB7 \u062A\u0645\u0627\u0645\u060C \u062E\u0644\u0651\u0635\u062A\u0647 \u2705":""]}),e&&(0,Y.jsx)("p",{className:"lab-hint",children:e}),(0,Y.jsx)("ul",{chi
ldren:l.map((s,r)=>(0,Y.jsxs)("li",{className:p[r]?"is-ok":"",children:[p[r]?"\u2714 ":"\u25CB ",s.label]},r))}),n&&(0,Y.jsxs)("details",{className:"lab-sol",ch
ildren:[(0,Y.jsx)("summary",{children:"\u0639\u0627\u064A\u0632 \u0627\u0644\u062D\u0644\u061F (\u062C\u0631\u0651\u0628 \u0627\u0644\u0623\u0648\u0644)"}),(0,Y
.jsx)("pre",{dir:"ltr",children:n})]}),(0,Y.jsx)("p",{className:"lab-note",children:"\u0627\u0644\u0641\u062D\u0635 \u0628\u064A\u062A\u0639\u0645\u0644 \u0639\
u0644\u0649 \u0627\u0644\u0644\u064A \u0628\u064A\u062D\u0635\u0644 \u0641\u0639\u0644\u0627\u064B \u0648\u0642\u062A \u0627\u0644\u062A\u0634\u063A\u064A\u0644
\u060C \u0641\u0634\u063A\u0651\u0644 \u0627\u0644\u0643\u0648\u062F."})]})]})}var nt=Ut(pa());var li={v:3,r:30},su={v:6,r:30},du={v:5,r:330},mu=16,Lv=t=>10*(t.
v??li.v),ba=[{x:-30,y:0,l:""},{x:30,y:0,l:""}],ru=(t,l,e)=>t.map((a,n)=>({x:(n-(t.length-1)/2)*l,y:e,l:a})),ga=[{name:"5V"},{name:"GND"},{name:"A0",pin:14},{nam
e:"A1",pin:15},{name:"D2",pin:2},{name:"D3",pin:3},{name:"D5",pin:5},{name:"D6",pin:6},{name:"D9",pin:9},{name:"D10",pin:10},{name:"D11",pin:11},{name:"D13",pin
:13}],Jl={battery:ba,resistor:ba,led:ba,bulb:ba,motor:ba,buzzer:ba,switch:ba,cap:ba,pot:[{x:-30,y:0,l:"1"},{x:0,y:32,l:"W"},{x:30,y:0,l:"3"}],arduino:ga.map((t,
l)=>l<4?{x:-58,y:-70+l*20,l:t.name}:{x:58,y:-70+(l-4)*20,l:t.name}),servo:ru(["VCC","GND","SIG"],26,38),temp:ru(["VCC","OUT","GND"],26,34),dist:ru(["VCC","TRIG"
,"ECHO","GND"],22,36),pir:ru(["VCC","OUT","GND"],26,34),ir:ru(["VCC","OUT","GND"],26,34)},op={temp:2.7,dist:4.5,pir:4.5,ir:3.3,servo:3.5},po=t=>ga.findIndex(l=>
l.pin===t);function Le(t,l){let e=Jl[t.type][l]||{x:0,y:0};return t.rot===0?{x:t.x+e.x,y:t.y+e.y}:{x:t.x-e.y,y:t.y+e.x}}var fp={mode:{},out:{}};function Bv(t,l,
e,a=fp){let n={},i=t.filter(r=>!e[r.id]);i.forEach(r=>Jl[r.type].forEach((y,x)=>{n[r.id+":"+x]=r.id+":"+x}));let u=r=>(n[r]===void 0&&(n[r]=r),n[r]===r?r:n[r]=u
(n[r]));l.forEach(([r,y])=>{n[r]!==void 0&&n[y]!==void 0&&(n[u(r)]=u(y))});let c=i.find(r=>r.type==="battery"),o=i.find(r=>r.type==="arduino"),f={};if(t.forEach
(r=>{f[r.id]={vd:0,i:0,p:0}}),!c&&!o)return{res:f,ground:!1,nets:{},iterations:0,ok:!0};let v=u(c?c.id+":1":o.id+":1"),p={},d=0;Object.keys(n).forEach(r=>{let y
=u(r);y!==v&&p[y]===void 0&&(p[y]=d++)});let g=r=>{let y=u(r);return y===v?-1:p[y]},S={},T=0,C=!0,s=new Array(d).fill(0);for(let r=0;r<60;r++){T=r+1;let y=Array
.from({length:d},()=>new Array(d).fill(0)),x=new Array(d).fill(0),O=(R,B,V)=>{R>=0&&(y[R][R]+=V),B>=0&&(y[B][B]+=V),R>=0&&B>=0&&(y[R][B]-=V,y[B][R]-=V)},G=(R,B,
V,w)=>{let J=1/w;O(R,B,J),R>=0&&(x[R]+=V*J),B>=0&&(x[B]-=V*J)};for(let R=0;R<d;R++)y[R][R]+=1e-9;i.forEach(R=>{let B=Jl[R.type].map((J,$)=>g(R.id+":"+$)),[V,w]=
B;switch(R.type){case"battery":G(V,w,R.v??5,.5);break;case"resistor":O(V,w,1/(R.r??220));break;case"bulb":O(V,w,1/Lv(R));break;case"motor":O(V,w,1/su.r);break;c
ase"buzzer":O(V,w,1/du.r);break;case"switch":O(V,w,R.closed?1e3:1e-9);break;case"cap":O(V,w,1e-9);break;case"led":S[R.id]?G(V,w,2,5):O(V,w,1e-9);break;case"pot"
:{let J=Math.max(0,Math.min(1,R.s??.5));O(V,B[1],1/Math.max(1,1e4*J)),O(B[1],B[2],1/Math.max(1,1e4*(1-J)));break}case"arduino":{G(B[0],B[1],5,2),ga.forEach((J,$
)=>{if(J.pin===void 0)return;let Tt=a.mode[J.pin];Tt==="OUTPUT"?G(B[$],B[1],(a.out[J.pin]||0)/255*5,25):Tt==="INPUT_PULLUP"&&O(B[$],B[0],1/2e4)});break}case"ser
vo":O(V,w,1/30);break;case"temp":O(V,B[2],1/1e4),S[R.id]&&G(B[1],B[2],Math.max(0,.5+.01*(R.s??25)),100);break;case"pir":O(V,B[2],1/5e3),S[R.id]&&G(B[1],B[2],R.s
?3.3:0,100);break;case"ir":O(V,B[2],1/1e3),S[R.id]&&G(B[1],B[2],R.s?0:5,100);break;case"dist":O(V,B[3],1/330);break}});let D=y.map((R,B)=>[...R,x[B]]);for(let R
=0;R<d;R++){let B=R;for(let V=R+1;V<d;V++)Math.abs(D[V][R])>Math.abs(D[B][R])&&(B=V);if(Math.abs(D[B][R])<1e-15){C=!1;continue}[D[R],D[B]]=[D[B],D[R]];for(let V
=R+1;V<d;V++){let w=D[V][R]/D[R][R];if(w)for(let J=R;J<=d;J++)D[V][J]-=w*D[R][J]}}s=new Array(d).fill(0);for(let R=d-1;R>=0;R--){let B=D[R][d];for(let V=R+1;V<d
;V++)B-=D[R][V]*s[V];s[R]=Math.abs(D[R][R])<1e-15?0:B/D[R][R]}let U=R=>{let B=g(R);return B<0?0:s[B]},Z=R=>Jl[R.type].length-1,H=!1;if(i.forEach(R=>{if(R.type==
="led"){let B=U(R.id+":0")-U(R.id+":1");S[R.id]?(B-2)/5<0&&(S[R.id]=!1,H=!0):B>2&&(S[R.id]=!0,H=!0)}else if(R.type==="temp"||R.type==="pir"||R.type==="ir"||R.ty
pe==="dist"||R.type==="servo"){let B=U(R.id+":0")-U(R.id+":"+(R.type==="dist"?3:R.type==="servo"?1:2)),V=op[R.type]??3,w=S[R.id]?B>=V-.3:B>=V;!!S[R.id]!==w&&(S[
R.id]=w,H=!0)}}),!H){i.forEach(B=>{let V=Jl[B.type].map(($,Tt)=>B.id+":"+Tt),w=U(V[0])-U(V[1]),J=0;switch(B.type){case"battery":J=(B.v??5)/.5-w/.5;break;case"re
sistor":J=w/(B.r??220);break;case"bulb":J=w/Lv(B);break;case"motor":J=w/su.r;break;case"buzzer":J=w/du.r;break;case"switch":J=w*(B.closed?1e3:1e-9);break;case"c
ap":J=0;break;case"led":J=S[B.id]?(w-2)/5:0;break;case"pot":{let $=U(V[0])-U(V[2]);f[B.id]={vd:$,i:$/1e4,p:Math.abs($*$/1e4)};return}case"arduino":{let $=U(V[0]
)-U(V[1]),Tt={};ga.forEach((Qt,ai)=>{if(Qt.pin===void 0)return;let we=U(V[ai])-U(V[1]),wl=a.mode[Qt.pin];Tt[Qt.pin]={v:we,i:wl==="OUTPUT"?((a.out[Qt.pin]||0)/25
5*5-we)/25:wl==="INPUT_PULLUP"?(U(V[0])-U(V[1])-we)/2e4:0}}),f[B.id]={vd:$,i:(5-$)/2,p:Math.abs($*(5-$)/2),pins:Tt};return}case"servo":{let $=U(V[0])-U(V[1]);f[
B.id]={vd:$,i:$/30,p:Math.abs($*$/30),on:!!S[B.id]};return}case"temp":case"pir":case"ir":{let $=U(V[0])-U(V[2]),Tt=B.type==="temp"?1e4:B.type==="pir"?5e3:1e3;f[
B.id]={vd:$,i:$/Tt,p:Math.abs($*$/Tt),on:!!S[B.id]};return}case"dist":{let $=U(V[0])-U(V[3]);f[B.id]={vd:$,i:$/330,p:Math.abs($*$/330),on:!!S[B.id]};return}}f[B
.id]={vd:w,i:J,p:Math.abs(w*J)}});let R={};return Object.keys(n).forEach(B=>{R[B]=U(B)}),{res:f,ground:!0,nets:R,iterations:T,ok:C}}}return{res:f,ground:!0,nets
:{},iterations:T,ok:!1}}function So(t,l){let e=Math.abs(l.vd),a=Math.abs(l.i);switch(t.type){case"battery":return a>5?"boom":a>2?"smoke":"ok";case"resistor":{le
t n=l.p/.25;return n>8?"boom":n>2?"smoke":"ok"}case"led":return a>.1?"boom":a>.03?"smoke":"ok";case"bulb":{let n=t.v??li.v;return e>n*3?"boom":e>n*1.25?"smoke":
"ok"}case"motor":return e>su.v*3?"boom":e>su.v*1.5?"smoke":"ok";case"buzzer":return e>du.v*3?"boom":e>du.v*1.5?"smoke":"ok";case"cap":return e>mu*2?"boom":e>mu*
1.25||l.vd<-1?"smoke":"ok";case"switch":return a>10?"smoke":"ok";case"pot":return l.p>1?"boom":l.p>.5?"smoke":"ok";case"servo":return l.vd<-1||e>7.5?e>12?"boom"
:"smoke":"ok";case"temp":case"dist":case"pir":case"ir":return e>12?"boom":e>6.5||l.vd<-.7?"smoke":"ok";case"arduino":{let n=Math.max(0,...Object.values(l.pins||
{}).map(i=>Math.abs(i.i)));return n>.2||a>1||e>12?"boom":n>.04||a>.5||e>6.5?"smoke":"ok"}}}function wv(t,l,e){let a=(u,c=2)=>(Math.round(u*10**c)/10**c).toStrin
g(),n=a(Math.abs(l.i)*1e3,0),i=e==="boom"?"\u0648\u0627\u0646\u0641\u062C\u0631\u062A (\u0643\u0627\u0631\u062A\u0648\u0646)":"\u0648\u0637\u0644\u0639 \u0645\u
0646\u0647\u0627 \u062F\u062E\u0627\u0646";switch(t.type){case"battery":return`\u0627\u0644\u0642\u0635\u0631: \u0627\u0644\u062A\u064A\u0627\u0631 \u0627\u0644
\u0644\u064A \u0637\u0644\u0639 \u0645\u0646 \u0627\u0644\u0628\u0637\u0627\u0631\u064A\u0629 \u062D\u0648\u0627\u0644\u064A ${a(Math.abs(l.i),1)} \u0623\u0645\
u0628\u064A\u0631 \u0644\u0623\u0646 \u0645\u0641\u064A\u0634 \u062D\u0650\u0645\u0644 \u064A\u062D\u062F\u0651\u0647. \u0627\u0644\u0628\u0637\u0627\u0631\u064
A\u0629 \u0633\u062E\u0646\u062A \u062C\u062F\u064B\u0627 ${i}.`;case"resistor":return`\u0627\u0644\u0645\u0642\u0627\u0648\u0645\u0629 \u0628\u062A\u0628\u062F
\u0651\u062F ${a(l.p,2)} \u0648\u0627\u062A \u0648\u0647\u064A \u0645\u0642\u0631\u0631\u0629 \u0631\u0628\u0639 \u0648\u0627\u062A\u060C \u0641\u0633\u062E\u06
46\u062A \u0648\u0627\u062D\u062A\u0631\u0642\u062A.`;case"led":return`\u0627\u0644\u062A\u064A\u0627\u0631 \u0641\u064A \u0627\u0644\u0640 LED \u062D\u0648\u06
27\u0644\u064A ${n} \u0645\u0644\u0644\u064A \u0623\u0645\u0628\u064A\u0631 \u0648\u062D\u062F\u0651\u0647\u0627 \u0627\u0644\u0622\u0645\u0646 \u0663\u0660. \u
0645\u0646 \u063A\u064A\u0631 \u0645\u0642\u0627\u0648\u0645\u0629 \u062A\u062D\u062F\u0651 \u0627\u0644\u062A\u064A\u0627\u0631\u060C \u0627\u0644\u0640 LED ${
e==="boom"?"\u0627\u062A\u0641\u062C\u0631\u062A":"\u0627\u062D\u062A\u0631\u0642\u062A"}.`;case"bulb":return`\u0627\u0644\u0641\u0648\u0644\u062A \u0639\u0644\
u0649 \u0627\u0644\u0644\u0645\u0628\u0629 ${a(Math.abs(l.vd),1)} \u0648\u0647\u064A \u0645\u0642\u0631\u0631\u0629 ${t.v??li.v} \u0641\u0648\u0644\u062A\u060C 
\u0641\u0627\u062A\u062D\u0631\u0642\u062A.`;case"motor":return`\u0627\u0644\u0641\u0648\u0644\u062A \u0639\u0644\u0649 \u0627\u0644\u0645\u062D\u0631\u0643 ${a
(Math.abs(l.vd),1)} \u0648\u0647\u0648 \u0645\u0642\u0631\u0631 ${su.v} \u0641\u0648\u0644\u062A\u060C \u0641\u0633\u062E\u0651\u0646 \u0648\u0627\u062D\u062A\u
0631\u0642.`;case"buzzer":return`\u0627\u0644\u0641\u0648\u0644\u062A \u0639\u0644\u0649 \u0627\u0644\u062C\u0631\u0633 ${a(Math.abs(l.vd),1)} \u0648\u0647\u064
8 \u0645\u0642\u0631\u0631 ${du.v} \u0641\u0648\u0644\u062A\u060C \u0641\u0627\u062D\u062A\u0631\u0642.`;case"cap":return l.vd<-1?"\u0627\u0644\u0645\u0643\u062
B\u0641 \u0627\u062A\u0648\u0635\u0651\u0644 \u0628\u0627\u0644\u0639\u0643\u0633 (\u0627\u0644\u0642\u0637\u0628\u064A\u0629)\u060C \u0641\u0633\u062E\u0646 \u
0648\u0637\u0644\u0639 \u062F\u062E\u0627\u0646.":`\u0627\u0644\u0641\u0648\u0644\u062A \u0639\u0644\u0649 \u0627\u0644\u0645\u0643\u062B\u0641 ${a(Math.abs(l.v
d),1)} \u0648\u0647\u0648 \u0645\u0642\u0631\u0631 ${mu} \u0641\u0648\u0644\u062A\u060C \u0641\u0627\u0646\u062A\u0641\u062E ${e==="boom"?"\u0648\u0627\u0646\u0
641\u062C\u0631 (\u0643\u0627\u0631\u062A\u0648\u0646)":"\u0648\u0637\u0644\u0639 \u062F\u062E\u0627\u0646"}.`;case"switch":return"\u0627\u0644\u062A\u064A\u062
7\u0631 \u0623\u0639\u0644\u0649 \u0645\u0646 \u062A\u062D\u0645\u0651\u0644 \u0627\u0644\u0645\u0641\u062A\u0627\u062D.";case"pot":return`\u0627\u0644\u0628\u0
648\u062A\u0646\u0634\u064A\u0648\u0645\u062A\u0631 \u0627\u062A\u062D\u0645\u0651\u0644 ${a(l.p,2)} \u0648\u0627\u062A\u060C \u0648\u0647\u0648 \u0628\u064A\u0
633\u062A\u062D\u0645\u0644 \u0623\u0642\u0644 \u0645\u0646 \u0643\u062F\u0647 \u0628\u0643\u062A\u064A\u0631\u060C \u0641\u0633\u062E\u0646 \u0648\u0627\u062D\
u062A\u0631\u0642.`;case"servo":return l.vd<-1?"\u0627\u0644\u0633\u064A\u0631\u0641\u0648 \u0627\u062A\u0648\u0635\u0651\u0644 \u0628\u0627\u0644\u0639\u0643\u
0633 (VCC \u0648GND \u0645\u0642\u0644\u0648\u0628\u064A\u0646)\u060C \u0641\u0627\u062D\u062A\u0631\u0642.":`\u0627\u0644\u0641\u0648\u0644\u062A \u0639\u0644\
u0649 \u0627\u0644\u0633\u064A\u0631\u0641\u0648 ${a(Math.abs(l.vd),1)} \u0648\u0647\u0648 \u0628\u064A\u0634\u062A\u063A\u0644 \u0645\u0646 \u0664\u066B\u0668 
\u0644\u0640 \u0666 \u0641\u0648\u0644\u062A\u060C \u0641\u0627\u062D\u062A\u0631\u0642.`;case"temp":case"dist":case"pir":case"ir":return l.vd<-.7?"\u0627\u0644
\u062D\u0633\u0627\u0633 \u0627\u062A\u0648\u0635\u0651\u0644 \u0628\u0627\u0644\u0639\u0643\u0633 (VCC \u0648GND \u0645\u0642\u0644\u0648\u0628\u064A\u0646)\u0
60C \u0641\u0627\u062D\u062A\u0631\u0642.":`\u0627\u0644\u0641\u0648\u0644\u062A \u0639\u0644\u0649 \u0627\u0644\u062D\u0633\u0627\u0633 ${a(Math.abs(l.vd),1)} 
\u0648\u0647\u0648 \u0628\u064A\u0633\u062A\u062D\u0645\u0644 \u062D\u0648\u0627\u0644\u064A \u0665 \u0641\u0648\u0644\u062A (\u0623\u0642\u0635\u0627\u0647 \u0
666)\u060C \u0641\u0627\u062D\u062A\u0631\u0642.`;case"arduino":{let u=Object.entries(l.pins||{}).sort((c,o)=>Math.abs(o[1].i)-Math.abs(c[1].i))[0];return u&&Ma
th.abs(u[1].i)>.04?`\u0627\u0644\u0628\u0646 ${u[0]==="14"?"A0":u[0]==="15"?"A1":"D"+u[0]} \u0637\u0644\u0651\u0639/\u0627\u0633\u062A\u0642\u0628\u0644 ${a(Mat
h.abs(u[1].i)*1e3,0)} \u0645\u0644\u0644\u064A \u0623\u0645\u0628\u064A\u0631 \u0648\u0623\u0642\u0635\u0649 \u062D\u062F \u0644\u0644\u0628\u0646 \u0627\u0644\
u0648\u0627\u062D\u062F \u0664\u0660. \u0645\u062D\u062A\u0627\u062C \u0645\u0642\u0627\u0648\u0645\u0629 \u062A\u062D\u062F\u0651 \u0627\u0644\u062A\u064A\u062
7\u0631. \u0627\u0644\u0623\u0631\u062F\u0648\u064A\u0646\u0648 ${e==="boom"?"\u0627\u062A\u0641\u062C\u0631":"\u0627\u062A\u062D\u0631\u0642 \u0648\u0637\u0644
\u0639 \u062F\u062E\u0627\u0646"}.`:Math.abs(l.vd)>6.5?`\u0641\u0648\u0644\u062A \u0639\u0627\u0644\u064A (${a(Math.abs(l.vd),1)}) \u062F\u062E\u0644 \u0639\u06
44\u0649 \u0628\u0646 \u0627\u0644\u06405V. \u0627\u0644\u0623\u0631\u062F\u0648\u064A\u0646\u0648 ${e==="boom"?"\u0627\u062A\u0641\u062C\u0631":"\u0627\u062A\u
062D\u0631\u0642"}.`:`\u0627\u0644\u0633\u062D\u0628 \u0645\u0646 \u0628\u0646 \u0627\u0644\u06405V \u0648\u0635\u0644 ${a(Math.abs(l.i)*1e3,0)} \u0645\u0644\u0
644\u064A \u0623\u0645\u0628\u064A\u0631 \u0648\u0647\u0648 \u0628\u064A\u0633\u062A\u062D\u0645\u0644 \u062D\u0648\u0627\u0644\u064A \u0665\u0660\u0660. \u0627
\u0644\u0623\u0631\u062F\u0648\u064A\u0646\u0648 ${e==="boom"?"\u0627\u062A\u0641\u062C\u0631":"\u0633\u062E\u0646 \u0648\u0627\u062D\u062A\u0631\u0642"}.`}}}va
r Q=Ut(pa());var m=Ut(il());function hu({x:t,y:l}){return(0,m.jsx)("g",{"aria-hidden":"true",children:[0,1,2].map(e=>(0,m.jsx)("circle",{className:"lab-smoke",s
tyle:{animationDelay:e*.6+"s"},cx:t+(e-1)*6,cy:l,r:"6",fill:"#9ca3af"},e))})}function gu(){try{let t=window.AudioContext||window.webkitAudioContext;if(!t)return
;let l=new t,e=l.sampleRate*.7,a=l.createBuffer(1,e,l.sampleRate),n=a.getChannelData(0);for(let o=0;o<e;o++)n[o]=(Math.random()*2-1)*Math.pow(1-o/e,2.5);let i=l
.createBufferSource();i.buffer=a;let u=l.createBiquadFilter();u.type="lowpass",u.frequency.value=600;let c=l.createGain();c.gain.value=.7,i.connect(u),u.connect
(c),c.connect(l.destination),i.start()}catch{}}function pu({x:t,y:l,size:e=60}){let a=Array.from({length:24},(n,i)=>{let u=i/24*Math.PI*2,c=i%2?e*.55:e;return`$
{(t+Math.cos(u)*c).toFixed(1)},${(l+Math.sin(u)*c).toFixed(1)}`}).join(" ");return(0,m.jsxs)("g",{className:"lab-boom",style:{transformOrigin:`${t}px ${l}px`},"
aria-hidden":"true",children:[(0,m.jsx)("polygon",{points:a,fill:"#f97316",stroke:"#7f1d1d",strokeWidth:"2"}),(0,m.jsx)("circle",{cx:t,cy:l,r:e*.45,fill:"#fde04
7"}),(0,m.jsx)("text",{x:t,y:l+6,textAnchor:"middle",fontSize:e*.32,fontWeight:"700",fill:"#7f1d1d",children:"\u0628\u0648\u0648\u0645!"})]})}var bu=(t,l,e)=>Ma
th.min(e,Math.max(l,t)),jt=(t,l=2)=>(Math.round(t*10**l)/10**l).toString();function Yv({mA:t,children:l}){let e=bu(4-Math.log10(Math.max(t,.01))*1.2,.3,8),a="M3
0,30 H270 V110 H30 Z";return(0,m.jsxs)("svg",{viewBox:"0 0 300 140",className:"lab-svg",role:"img","aria-label":"\u062F\u0627\u064A\u0631\u0629 \u0643\u0647\u06
31\u0628\u0627 \u0641\u064A\u0647\u0627 \u0628\u0637\u0627\u0631\u064A\u0629 \u0648\u0645\u0642\u0627\u0648\u0645\u0629 \u0648\u0627\u0644\u062A\u064A\u0627\u06
31 \u0628\u064A\u0645\u0634\u064A",children:[(0,m.jsx)("path",{d:a,fill:"none",stroke:"#585254",strokeWidth:"2"}),(0,m.jsx)("rect",{x:"12",y:"55",width:"36",hei
ght:"30",fill:"#fff",stroke:"none"}),(0,m.jsx)("line",{x1:"18",y1:"58",x2:"42",y2:"58",stroke:"#251f21",strokeWidth:"3"}),(0,m.jsx)("line",{x1:"24",y1:"68",x2:"
36",y2:"68",stroke:"#251f21",strokeWidth:"3"}),(0,m.jsx)("line",{x1:"18",y1:"78",x2:"42",y2:"78",stroke:"#251f21",strokeWidth:"3"}),(0,m.jsx)("text",{x:"52",y:"
72",fontSize:"11",fill:"#585254",children:"\u0628\u0637\u0627\u0631\u064A\u0629"}),(0,m.jsx)("rect",{x:"115",y:"18",width:"70",height:"24",rx:"3",fill:"#fff",st
roke:"#251f21",strokeWidth:"2"}),(0,m.jsx)("text",{x:"150",y:"34",textAnchor:"middle",fontSize:"11",fill:"#251f21",children:"\u0645\u0642\u0627\u0648\u0645\u062
9"}),l,t>.01&&[0,1,2,3,4,5].map(n=>(0,m.jsx)("circle",{r:"4",fill:"#0f766e",children:(0,m.jsx)("animateMotion",{dur:e+"s",begin:-n*e/6+"s",repeatCount:"indefini
te",path:a})},e+"-"+n))]})}function jv(){let[t,l]=(0,Q.useState)(9),[e,a]=(0,Q.useState)(330),n=t/e,i=n*1e3,u=t*n;return(0,m.jsxs)("div",{className:"lab-panel",
children:[(0,m.jsx)(Yv,{mA:i}),(0,m.jsx)(Bl,{label:"\u0627\u0644\u0641\u0648\u0644\u062A V",min:1,max:24,value:t,onChange:l,describe:c=>`${c} \u0641\u0648\u0644
\u062A`}),(0,m.jsx)(Bl,{label:"\u0627\u0644\u0645\u0642\u0627\u0648\u0645\u0629 R",min:10,max:2e3,value:e,onChange:a,describe:c=>`${c} \u0623\u0648\u0645`}),(0,
m.jsxs)("div",{className:"lab-result",dir:"ltr",children:[(0,m.jsxs)("div",{children:["I = V / R = ",t," / ",e," = ",(0,m.jsxs)("b",{children:[jt(i,i<10?2:0)," 
mA"]})]}),(0,m.jsxs)("div",{children:["P = V \xD7 I = ",(0,m.jsxs)("b",{children:[jt(u,2)," W"]})]})]}),(0,m.jsx)("p",{className:"lab-note",children:u>.25?"\u06
2A\u0646\u0628\u064A\u0647: \u0627\u0644\u0645\u0642\u0627\u0648\u0645\u0629 \u0627\u0644\u0639\u0627\u062F\u064A\u0629 \u0631\u0628\u0639 \u0648\u0627\u062A. \
u0627\u0644\u0642\u062F\u0631\u0629 \u0647\u0646\u0627 \u0623\u0643\u062A\u0631 \u0645\u0646 \u0643\u062F\u0647\u060C \u064A\u0639\u0646\u064A \u0647\u062A\u063
3\u062E\u0646 \u0648\u0645\u0645\u0643\u0646 \u062A\u062A\u062D\u0631\u0642.":"\u0627\u0644\u0642\u062F\u0631\u0629 \u0623\u0642\u0644 \u0645\u0646 \u0631\u0628
\u0639 \u0648\u0627\u062A\u060C \u0627\u0644\u0645\u0642\u0627\u0648\u0645\u0629 \u0627\u0644\u0639\u0627\u062F\u064A\u0629 \u062A\u0633\u062A\u062D\u0645\u0644
."})]})}var qv=[{id:"red",name:"\u0623\u062D\u0645\u0631",vf:2,color:"#ef4444"},{id:"green",name:"\u0623\u062E\u0636\u0631",vf:2.2,color:"#22c55e"},{id:"blue",n
ame:"\u0623\u0632\u0631\u0642",vf:3.2,color:"#3b82f6"}],rp=[10,47,100,220,330,1e3,1e4];function Qv(){let[t,l]=(0,Q.useState)("red"),[e,a]=(0,Q.useState)(220),n=
qv.find(p=>p.id===t),c=Math.max(0,(5-n.vf)/e)*1e3,o=c>30,f=o?0:bu(c/20,0,1),v=o?"\u0627\u062D\u062A\u0631\u0642\u062A \u{1F4A5} \u0627\u0644\u062A\u064A\u0627\u
0631 \u0623\u0643\u062A\u0631 \u0645\u0646 \u062D\u062F\u0647\u0627 (\u0663\u0660 \u0645\u0644\u0644\u064A \u0623\u0645\u0628\u064A\u0631)":c<1?"\u0645\u0634 \u
0628\u062A\u0646\u0648\u0631 \u062A\u0642\u0631\u064A\u0628\u064B\u0627 (\u0627\u0644\u062A\u064A\u0627\u0631 \u0636\u0639\u064A\u0641 \u0642\u0648\u064A)":c<=2
0?"\u0634\u063A\u0651\u0627\u0644\u0629 \u0648\u0622\u0645\u0646\u0629":"\u0628\u062A\u0646\u0648\u0631 \u062C\u0627\u0645\u062F \u0628\u0633 \u0639\u0644\u0649
 \u0627\u0644\u062D\u062F\u060C \u0627\u0644\u0623\u0641\u0636\u0644 \u062A\u0643\u0628\u0651\u0631 \u0627\u0644\u0645\u0642\u0627\u0648\u0645\u0629";return(0,m
.jsxs)("div",{className:"lab-panel",children:[(0,m.jsxs)("svg",{viewBox:"0 0 300 120",className:"lab-svg",role:"img","aria-label":"LED \u0645\u062A\u0648\u0635\
u0644\u0629 \u0628\u0645\u0642\u0627\u0648\u0645\u0629 \u0639\u0644\u0649 \u0665 \u0641\u0648\u0644\u062A",children:[(0,m.jsx)("circle",{cx:"150",cy:"60",r:"34"
,fill:o?"#251f21":n.color,opacity:o?1:.12+.88*f}),f>.1&&(0,m.jsx)("circle",{cx:"150",cy:"60",r:"48",fill:n.color,opacity:.25*f}),(0,m.jsx)("circle",{cx:"150",cy
:"60",r:"34",fill:"none",stroke:"#251f21",strokeWidth:"2"}),(0,m.jsx)("text",{x:"150",y:"112",textAnchor:"middle",fontSize:"12",fill:"#251f21",children:o?"LED \
u0645\u062D\u0631\u0648\u0642\u0629":"LED"})]}),(0,m.jsx)(Yt,{label:"\u0644\u0648\u0646 \u0627\u0644\u0640 LED",options:qv.map(p=>({value:p.id,label:p.name})),v
alue:t,onChange:l}),(0,m.jsx)(Yt,{label:"\u0627\u0644\u0645\u0642\u0627\u0648\u0645\u0629 (\u0623\u0648\u0645)",options:rp.map(p=>({value:String(p),label:String
(p)})),value:String(e),onChange:p=>a(Number(p))}),(0,m.jsx)("div",{className:"lab-result",dir:"ltr",children:(0,m.jsxs)("div",{children:["I = (5V \u2212 ",n.vf,
"V) / ",e,"\u03A9 = ",(0,m.jsxs)("b",{children:[jt(c,1)," mA"]})]})}),(0,m.jsxs)("p",{className:"lab-note",children:[(0,m.jsx)("b",{children:v}),". (\u0628\u064
6\u0641\u062A\u0631\u0636 \u0645\u0635\u062F\u0631 \u0665 \u0641\u0648\u0644\u062A \u0648\u062C\u0647\u062F \u0627\u0644\u0640 LED \u0627\u0644\u062A\u0642\u063
1\u064A\u0628\u064A ",n.vf," \u0641\u0648\u0644\u062A\u060C \u0648\u0627\u0644\u0642\u064A\u0645 \u062F\u064A \u062A\u0642\u0631\u064A\u0628\u064A\u0629.)"]})]}
)}function Xv(){let[t,l]=(0,Q.useState)("series"),[e,a]=(0,Q.useState)(100),[n,i]=(0,Q.useState)(220),u=9,c=t==="series"?e+n:e*n/(e+n),o=u/c*1e3;return(0,m.jsxs
)("div",{className:"lab-panel",children:[(0,m.jsx)(Yt,{label:"\u0637\u0631\u064A\u0642\u0629 \u0627\u0644\u062A\u0648\u0635\u064A\u0644",options:[{value:"series
",label:"\u0639\u0644\u0649 \u0627\u0644\u062A\u0648\u0627\u0644\u064A"},{value:"parallel",label:"\u0639\u0644\u0649 \u0627\u0644\u062A\u0648\u0627\u0632\u064A"
}],value:t,onChange:l}),(0,m.jsx)(Bl,{label:"R1",min:10,max:1e3,value:e,onChange:a,describe:f=>`${f} \u0623\u0648\u0645`}),(0,m.jsx)(Bl,{label:"R2",min:10,max:1
e3,value:n,onChange:i,describe:f=>`${f} \u0623\u0648\u0645`}),(0,m.jsx)(Yv,{mA:o}),(0,m.jsxs)("div",{className:"lab-result",dir:"ltr",children:[(0,m.jsxs)("div"
,{children:[t==="series"?`Rt = R1 + R2 = ${e} + ${n}`:`Rt = (R1\xD7R2)/(R1+R2) = (${e}\xD7${n})/(${e+n})`," = ",(0,m.jsxs)("b",{children:[jt(c,1)," \u03A9"]})]}
),(0,m.jsxs)("div",{children:["I (\u0645\u0646 \u0628\u0637\u0627\u0631\u064A\u0629 9V) = 9 / ",jt(c,1)," = ",(0,m.jsxs)("b",{children:[jt(o,1)," mA"]})]})]}),(
0,m.jsx)("p",{className:"lab-note",children:"\u0644\u0627\u062D\u0638: \u0639\u0644\u0649 \u0627\u0644\u062A\u0648\u0627\u0644\u064A \u0627\u0644\u0645\u0642\u0
627\u0648\u0645\u0629 \u0627\u0644\u0643\u0644\u064A\u0629 \u0628\u062A\u0632\u064A\u062F\u060C \u0648\u0639\u0644\u0649 \u0627\u0644\u062A\u0648\u0627\u0632\u0
64A \u0628\u062A\u0642\u0644 \u0648\u062A\u0628\u0642\u0649 \u0623\u0642\u0644 \u0645\u0646 \u0623\u0635\u063A\u0631 \u0645\u0642\u0627\u0648\u0645\u0629."})]})
}function Zv(){let[t,l]=(0,Q.useState)("A"),[e,a]=(0,Q.useState)("9600"),n=Array.from(t.replace(/[^\x20-\x7e]/g,"")).slice(0,3),i=14,u=10,c=[],o=20,f=60;c.push(
`${u},${o}`),u+=i,c.push(`${u},${o}`);let v=[],p=n.map(S=>{let T=S.charCodeAt(0),C=[0,...Array.from({length:8},(s,r)=>T>>r&1),1];return{ch:S,code:T,bits:C}});p.
forEach(S=>{S.bits.forEach((T,C)=>{let s=T?o:f;c.push(`${u},${s}`),u+=i,c.push(`${u},${s}`),v.push({x:u-i/2,t:C===0?"S":C===9?"P":String(T)})}),c.push(`${u},${o
}`),u+=i,c.push(`${u},${o}`)});let d=Math.max(300,u+10),g=1e6/Number(e);return(0,m.jsxs)("div",{className:"lab-panel",children:[(0,m.jsx)(Uv,{label:"\u0627\u064
3\u062A\u0628 \u062D\u0631\u0641 \u0623\u0648 \u0643\u0644\u0645\u0629 \u0642\u0635\u064A\u0631\u0629 (\u0644\u062D\u062F \u0663 \u062D\u0631\u0648\u0641 \u0625
\u0646\u062C\u0644\u064A\u0632\u064A)",value:t,onChange:l}),(0,m.jsx)(Yt,{label:"\u0633\u0631\u0639\u0629 \u0627\u0644\u0625\u0631\u0633\u0627\u0644 (baud)",opt
ions:["9600","57600","115200"].map(S=>({value:S,label:S})),value:e,onChange:a}),(0,m.jsx)("div",{className:"lab-scroll",dir:"ltr",children:(0,m.jsxs)("svg",{vie
wBox:`0 -14 ${d} 90`,width:d,height:"90",role:"img","aria-label":"\u0634\u0643\u0644 \u0625\u0634\u0627\u0631\u0629 UART",children:[(0,m.jsx)("polyline",{points
:c.join(" "),fill:"none",stroke:"#0f766e",strokeWidth:"2"}),v.map((S,T)=>(0,m.jsx)("text",{x:S.x,y:"76",fontSize:"9",textAnchor:"middle",fill:"#585254",children
:S.t},T))]})}),(0,m.jsxs)("div",{className:"lab-result",dir:"ltr",children:[p.length===0&&(0,m.jsx)("div",{children:"\u0627\u0643\u062A\u0628 \u062D\u0631\u0641
"}),p.map((S,T)=>(0,m.jsxs)("div",{children:["'",S.ch,"' = ASCII ",S.code," = ",(0,m.jsx)("b",{children:S.code.toString(2).padStart(8,"0")})," (\u0628\u064A\u06
2A\u0651\u0628\u0639\u062A \u0645\u0646 \u0627\u0644\u064A\u0645\u064A\u0646 \u0644\u0644\u064A\u0633\u0627\u0631: \u0623\u0635\u063A\u0631 \u0628\u062A \u0627\
u0644\u0623\u0648\u0644)"]},T)),(0,m.jsxs)("div",{children:["\u0632\u0645\u0646 \u0627\u0644\u0628\u062A \u0627\u0644\u0648\u0627\u062D\u062F = ",jt(g,1)," \xB5
s \u060C \u0627\u0644\u0625\u0637\u0627\u0631 \u0627\u0644\u0648\u0627\u062D\u062F = 10 \u0628\u062A = ",jt(g*10,0)," \xB5s"]})]}),(0,m.jsx)("p",{className:"lab
-note",children:"S = \u0628\u062A \u0627\u0644\u0628\u062F\u0627\u064A\u0629 (\u0635\u0641\u0631)\u060C \u0628\u0639\u062F\u0647\u0627 \u0668 \u0628\u062A\u0627
\u062A \u0628\u064A\u0627\u0646\u0627\u062A\u060C P = \u0628\u062A \u0627\u0644\u0646\u0647\u0627\u064A\u0629 (\u0648\u0627\u062D\u062F). \u0627\u0644\u062E\u06
37 \u0628\u064A\u0641\u0636\u0644 \u0639\u0644\u0649 \u0648\u0627\u062D\u062F \u0648\u0647\u0648 \u0641\u0627\u0636\u064A. UART \u0645\u0646 \u063A\u064A\u0631 
\u0633\u0627\u0639\u0629 (clock)\u060C \u0641\u0627\u0644\u0637\u0631\u0641\u064A\u0646 \u0644\u0627\u0632\u0645 \u064A\u062A\u0641\u0642\u0648\u0627 \u0639\u06
44\u0649 \u0646\u0641\u0633 \u0627\u0644\u0633\u0631\u0639\u0629."})]})}function kv(){let[t,l]=(0,Q.useState)(39),[e,a]=(0,Q.useState)(165),[n,i]=(0,Q.useState)
(!1),u=(y,x)=>Array.from({length:x},(O,G)=>y>>x-1-G&1),c=[...u(t,7).map(y=>({b:y,t:"A"})),{b:n?1:0,t:n?"R":"W"},{b:0,t:"ACK"},...u(e,8).map(y=>({b:y,t:"D"})),{b
:0,t:"ACK"}],o=15,f=45,v=80,p=110,d=16,g=`10,${v} `,S=`10,${o} `,T=10+d;g+=`${T},${v} ${T},${p} `,S+=`${T},${o} `,T+=d,S+=`${T},${o} ${T},${f} `,g+=`${T},${p} `
;let C=[];c.forEach(y=>{let x=y.b?v:p;g+=`${T},${x} `,T+=d,S+=`${T},${f} ${T},${o} `,g+=`${T},${x} `,T+=d,S+=`${T},${o} ${T},${f} `,g+=`${T},${x} `,C.push({x:T-
d,t:y.t==="ACK"?"ACK":String(y.b)})}),g+=`${T},${p} `,S+=`${T},${f} ${T+d},${f} ${T+d},${o} `,g+=`${T+d},${p} ${T+d},${v} ${T+2*d},${v}`,S+=`${T+2*d},${o}`;let 
s=T+3*d+10,r=y=>"0x"+y.toString(16).toUpperCase().padStart(2,"0");return(0,m.jsxs)("div",{className:"lab-panel",children:[(0,m.jsx)(Yt,{label:"\u0639\u0646\u064
8\u0627\u0646 \u0627\u0644\u062C\u0647\u0627\u0632 (7 \u0628\u062A)",options:[39,60,104].map(y=>({value:String(y),label:r(y)})),value:String(t),onChange:y=>l(Nu
mber(y))}),(0,m.jsx)(Yt,{label:"\u0627\u0644\u0628\u0627\u064A\u062A \u0627\u0644\u0644\u064A \u0647\u064A\u062A\u0628\u0639\u062A",options:[0,85,165,255].map(y
=>({value:String(y),label:r(y)})),value:String(e),onChange:y=>a(Number(y))}),(0,m.jsx)(Yt,{label:"\u0627\u0644\u0639\u0645\u0644\u064A\u0629",options:[{value:"w
",label:"\u0643\u062A\u0627\u0628\u0629 (W)"},{value:"r",label:"\u0642\u0631\u0627\u0621\u0629 (R)"}],value:n?"r":"w",onChange:y=>i(y==="r")}),(0,m.jsx)("div",{
className:"lab-scroll",dir:"ltr",children:(0,m.jsxs)("svg",{viewBox:`0 0 ${s} 130`,width:s,height:"130",role:"img","aria-label":"\u0634\u0643\u0644 \u0625\u0634
\u0627\u0631\u062A\u064A SCL \u0648SDA \u0641\u064A I2C",children:[(0,m.jsx)("text",{x:"2",y:"10",fontSize:"10",fill:"#585254",children:"SCL (\u0627\u0644\u0633
\u0627\u0639\u0629)"}),(0,m.jsx)("polyline",{points:S,fill:"none",stroke:"#585254",strokeWidth:"2"}),(0,m.jsx)("text",{x:"2",y:"75",fontSize:"10",fill:"#585254"
,children:"SDA (\u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A)"}),(0,m.jsx)("polyline",{points:g,fill:"none",stroke:"#0f766e",strokeWidth:"2"}),C.map((y,x)=>
(0,m.jsx)("text",{x:y.x+d/2,y:"128",fontSize:"8",textAnchor:"middle",fill:"#585254",children:y.t},x))]})}),(0,m.jsx)("div",{className:"lab-result",dir:"ltr",chi
ldren:(0,m.jsxs)("div",{children:["START \u2192 ",r(t)," (",u(t,7).join(""),") + ",n?"R(1)":"W(0)"," \u2192 ACK \u2192 ",r(e)," (",u(e,8).join(""),") \u2192 ACK
 \u2192 STOP"]})}),(0,m.jsx)("p",{className:"lab-note",children:"\u0633\u0644\u0643\u064A\u0646 \u0628\u0633: SCL (\u0627\u0644\u0633\u0627\u0639\u0629) \u0648S
DA (\u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A). \u0627\u0644\u0645\u0627\u0633\u062A\u0631 (\u0627\u0644\u0623\u0631\u062F\u0648\u064A\u0646\u0648) \u062
8\u064A\u0628\u062F\u0623\u060C \u064A\u0628\u0639\u062A \u0639\u0646\u0648\u0627\u0646 \u0627\u0644\u062C\u0647\u0627\u0632\u060C \u0648\u0627\u0644\u062C\u064
7\u0627\u0632 \u064A\u0631\u062F ACK (\u0628\u064A\u0634\u062F \u0627\u0644\u062E\u0637 \u0644\u0635\u0641\u0631) \u0644\u0648 \u0645\u0648\u062C\u0648\u062F. \
u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u0628\u062A\u062A\u063A\u064A\u0631 \u0648\u0627\u0644\u0633\u0627\u0639\u0629 \u0648\u0627\u0637\u064A\u0629 \
u0648\u0628\u062A\u062A\u0642\u0631\u0627 \u0648\u0627\u0644\u0633\u0627\u0639\u0629 \u0639\u0627\u0644\u064A\u0629. \u0627\u0644\u0631\u0633\u0645 \u062A\u0639
\u0644\u064A\u0645\u064A \u0645\u0628\u0633\u0651\u0637 \u0648\u0628\u064A\u0633\u064A\u0628 \u062A\u0641\u0627\u0635\u064A\u0644 \u0632\u064A \u0636\u0628\u063
7 \u0627\u0644\u062A\u0648\u0642\u064A\u062A."})]})}function Kv(){let[t,l]=(0,Q.useState)(2e3),[e,a]=(0,Q.useState)(500),[n,i]=(0,Q.useState)("80"),u=t/e/(Numbe
r(n)/100),[c,o]=(0,Q.useState)(9),v=(c-4.2)/(e/1e3);return(0,m.jsxs)("div",{className:"lab-panel",children:[(0,m.jsx)(Bl,{label:"\u0633\u0639\u0629 \u0627\u0644
\u0628\u0637\u0627\u0631\u064A\u0629",min:500,max:5e3,value:t,onChange:l,describe:p=>`${p} \u0645\u0644\u0644\u064A \u0623\u0645\u0628\u064A\u0631 \u0633\u0627\
u0639\u0629`}),(0,m.jsx)(Bl,{label:"\u062A\u064A\u0627\u0631 \u0627\u0644\u0634\u062D\u0646",min:100,max:2e3,value:e,onChange:a,describe:p=>`${p} \u0645\u0644\u
0644\u064A \u0623\u0645\u0628\u064A\u0631`}),(0,m.jsx)(Yt,{label:"\u0643\u0641\u0627\u0621\u0629 \u0627\u0644\u0634\u062D\u0646 \u0627\u0644\u062A\u0642\u0631\u
064A\u0628\u064A\u0629",options:["70","80","90"].map(p=>({value:p,label:p+"\u066A"})),value:n,onChange:i}),(0,m.jsx)("div",{className:"lab-result",dir:"ltr",chi
ldren:(0,m.jsxs)("div",{children:["t \u2248 Capacity / Current / efficiency = ",t," / ",e," / ",Number(n)/100," = ",(0,m.jsxs)("b",{children:[jt(u,1)," h"]})]})
}),(0,m.jsx)("p",{className:"lab-note",children:"\u062F\u0647 \u062D\u0633\u0627\u0628 \u062A\u0642\u0631\u064A\u0628\u064A \u0644\u0644\u0648\u0642\u062A. \u06
2A\u064A\u0627\u0631 \u0627\u0644\u0634\u062D\u0646 \u0627\u0644\u0622\u0645\u0646 \u0644\u0628\u0637\u0627\u0631\u064A\u0629 \u0644\u064A\u062B\u064A\u0648\u06
45 \u0639\u0627\u062F\u0629\u064B \u062D\u0648\u0627\u0644\u064A \u0646\u0635 \u0627\u0644\u0633\u0639\u0629 (\u0660\u066B\u0665C) \u0623\u0648 \u0623\u0642\u06
44\u060C \u0644\u0643\u0646 \u0634\u0648\u0641 \u0648\u0631\u0642\u0629 \u0628\u064A\u0627\u0646\u0627\u062A \u0628\u0637\u0627\u0631\u064A\u062A\u0643. \u0627\
u0644\u0634\u062D\u0646 \u0627\u0644\u062D\u0642\u064A\u0642\u064A \u0644\u0644\u064A\u062B\u064A\u0648\u0645 \u0628\u064A\u062D\u062A\u0627\u062C \u062F\u0627\
u064A\u0631\u0629 \u0634\u062D\u0646 \u0645\u062E\u0635\u0648\u0635\u0629 (\u0632\u064A TP4056) \u0628\u062A\u062A\u062D\u0643\u0645 \u0641\u064A \u0627\u0644\u
062C\u0647\u062F (\u0664\u066B\u0662 \u0641\u0648\u0644\u062A) \u0648\u0627\u0644\u062A\u064A\u0627\u0631\u060C \u0648\u0645\u064A\u0646\u0641\u0639\u0634 \u064
5\u0642\u0627\u0648\u0645\u0629 \u0644\u0648\u062D\u062F\u0647\u0627 \u062A\u0639\u0645\u0644 \u0627\u0644\u0634\u063A\u0644\u0629 \u062F\u064A\u060C \u0648\u06
27\u0644\u062D\u0631\u0627\u0631\u0629 \u0648\u0627\u0644\u0623\u0645\u0627\u0646 \u0645\u0647\u0645\u064A\u0646 \u062C\u062F\u064B\u0627."}),(0,m.jsx)(Bl,{labe
l:"\u062C\u0647\u062F \u0645\u0635\u062F\u0631 \u0627\u0644\u0634\u062D\u0646",min:5,max:12,value:c,onChange:o,describe:p=>`${p} \u0641\u0648\u0644\u062A`}),(0,
m.jsx)("div",{className:"lab-result",dir:"ltr",children:(0,m.jsxs)("div",{children:["\u0644\u0648 \u0628\u0633 \u0628\u0646\u062A\u062E\u064A\u0644 \u0645\u0642
\u0627\u0648\u0645\u0629: R = (Vin \u2212 4.2) / I = ",(0,m.jsxs)("b",{children:[jt(v,1)," \u03A9"]})," (\u0644\u0644\u062A\u0648\u0636\u064A\u062D \u0627\u0644
\u0631\u064A\u0627\u0636\u064A \u0641\u0642\u0637)"]})})]})}var xo=[{n:"\u0627\u0644\u0643\u0628\u0651\u0627\u0633 (Compressor)",t:"\u0628\u064A\u0636\u063A\u06
37 \u063A\u0627\u0632 \u0627\u0644\u062A\u0628\u0631\u064A\u062F \u0641\u064A\u0633\u062E\u0651\u0646 \u0648\u064A\u0628\u0642\u0649 \u0636\u063A\u0637\u0647 \u
0639\u0627\u0644\u064A.",c:"#ef4444"},{n:"\u0627\u0644\u0645\u0643\u062B\u0651\u0641 (Condenser)",t:"\u0627\u0644\u063A\u0627\u0632 \u0627\u0644\u0633\u0627\u06
2E\u0646 \u0628\u064A\u0631\u0645\u064A \u062D\u0631\u0627\u0631\u062A\u0647 \u0644\u0644\u0647\u0648\u0627 \u0628\u0631\u0647\u060C \u0641\u064A\u062A\u062D\u0
648\u0644 \u0644\u0633\u0627\u0626\u0644.",c:"#f59e0b"},{n:"\u0635\u0645\u0627\u0645 \u0627\u0644\u062A\u0645\u062F\u062F / \u0627\u0644\u0643\u0627\u0628\u064A
\u0644\u0627\u0631\u064A",t:"\u0627\u0644\u0633\u0627\u0626\u0644 \u0628\u064A\u0639\u062F\u0651\u064A \u0645\u0646 \u0641\u062A\u062D\u0629 \u0636\u064A\u0642\
u0629\u060C \u0641\u0636\u063A\u0637\u0647 \u0648\u062D\u0631\u0627\u0631\u062A\u0647 \u0628\u064A\u0642\u0644\u0648\u0627 \u0642\u0648\u064A.",c:"#3b82f6"},{n:
"\u0627\u0644\u0645\u0628\u062E\u0651\u0631 (Evaporator)",t:"\u0627\u0644\u0633\u0627\u0626\u0644 \u0627\u0644\u0628\u0627\u0631\u062F \u0628\u064A\u0633\u062D\
u0628 \u062D\u0631\u0627\u0631\u0629 \u0627\u0644\u0623\u0648\u0636\u0629 \u0648\u064A\u062A\u062D\u0648\u0644 \u063A\u0627\u0632\u060C \u0648\u062F\u0647 \u062
7\u0644\u0644\u064A \u0628\u064A\u0628\u0631\u0651\u062F \u0627\u0644\u0647\u0648\u0627. \u0648\u0628\u0639\u062F\u064A\u0646 \u064A\u0631\u062C\u0639 \u0644\u0
644\u0643\u0628\u0651\u0627\u0633.",c:"#22c55e"}];function Jv(){let[t,l]=(0,Q.useState)(0);return(0,m.jsxs)("div",{className:"lab-panel",children:[(0,m.jsxs)("s
vg",{viewBox:"0 0 300 150",className:"lab-svg",role:"img","aria-label":"\u062F\u0648\u0631\u0629 \u0627\u0644\u062A\u0628\u0631\u064A\u062F",children:[xo.map((e
,a)=>{let n=[[150,20],[250,75],[150,130],[50,75]][a],i=[[250,75],[150,130],[50,75],[150,20]][a];return(0,m.jsxs)("g",{onClick:()=>l(a),style:{cursor:"pointer"},
children:[(0,m.jsx)("line",{x1:n[0],y1:n[1],x2:i[0],y2:i[1],stroke:"#585254",strokeWidth:"2",markerEnd:"none"}),(0,m.jsx)("circle",{cx:n[0],cy:n[1],r:t===a?17:1
3,fill:e.c,opacity:t===a?1:.5,stroke:"#251f21"}),(0,m.jsx)("text",{x:n[0],y:n[1]+4,textAnchor:"middle",fontSize:"11",fill:"#fff",children:a+1})]},a)}),(0,m.jsx)
("text",{x:"150",y:"80",textAnchor:"middle",fontSize:"11",fill:"#585254",children:"\u0627\u0636\u063A\u0637 \u0639\u0644\u0649 \u0631\u0642\u0645"})]}),(0,m.jsx
)(Yt,{label:"\u0627\u0644\u0645\u0631\u062D\u0644\u0629",options:xo.map((e,a)=>({value:String(a),label:String(a+1)})),value:String(t),onChange:e=>l(Number(e))})
,(0,m.jsxs)("div",{className:"lab-result",children:[(0,m.jsx)("b",{children:xo[t].n}),(0,m.jsx)("br",{}),xo[t].t]}),(0,m.jsx)("p",{className:"lab-note",children
:"\u062F\u0647 \u0634\u0631\u062D \u0645\u0628\u0633\u0651\u0637 \u0644\u0644\u062F\u0648\u0631\u0629 \u0648\u0644\u064A\u0633 \u0645\u062D\u0627\u0643\u0627\u0
629 \u0641\u064A\u0632\u064A\u0627\u0626\u064A\u0629. \u0634\u063A\u0644 \u0627\u0644\u062A\u0643\u064A\u064A\u0641 \u0627\u0644\u062D\u0642\u064A\u0642\u064A (
\u063A\u0627\u0632\u060C \u0636\u063A\u0648\u0637\u060C \u0643\u0647\u0631\u0628\u0627 \u0642\u0648\u064A\u0629) \u062E\u0637\u0631 \u0648\u0644\u0627\u0632\u06
45 \u062A\u062F\u0631\u064A\u0628 \u0639\u0645\u0644\u064A \u0645\u0639 \u0641\u0646\u064A \u0645\u062A\u0645\u0631\u0633."})]})}function $v({items:t}){let[l,e]
=(0,Q.useState)({});return(0,m.jsx)("div",{className:"lab-quiz",children:t.map((a,n)=>(0,m.jsxs)("div",{className:"lab-q",children:[(0,m.jsxs)("div",{className:
"lab-qt",children:[n+1,". ",a.q]}),(0,m.jsx)("div",{className:"lab-opts",children:a.options.map((i,u)=>{let o=l[n]===u?u===a.answer?"is-right":"is-wrong":"";ret
urn(0,m.jsx)("button",{type:"button",className:"lab-opt "+o,onClick:()=>e(f=>({...f,[n]:u})),children:i},u)})}),l[n]!==void 0&&(0,m.jsxs)("div",{className:"lab-
why",children:[l[n]===a.answer?"\u0635\u062D \u2714 ":"\u0645\u0634 \u062F\u0642\u064A\u0642. ",a.why]})]},n))})}var $l={"B+":{x:40,y:50,label:"+"},"B-":{x:40,y
:150,label:"\u2212"},S1:{x:120,y:30,label:""},S2:{x:200,y:30,label:""},R1:{x:120,y:90,label:""},R2:{x:200,y:90,label:""},A:{x:120,y:160,label:"+"},K:{x:200,y:16
0,label:"\u2212"}},Wv=Object.keys($l),sp=[["B+","S1"],["S2","R1"],["R2","A"],["K","B-"]],dp=470;function mp(t,l,e=!1){let a={};Wv.forEach(r=>{a[r]=r});let n=r=>
a[r]===r?r:a[r]=n(a[r]);t.forEach(([r,y])=>{a[n(r)]=n(y)});let i=r=>n(r),u=[];l&&u.push({from:i("S1"),to:i("S2"),kind:"sw"},{from:i("S2"),to:i("S1"),kind:"sw"})
,u.push({from:i("R1"),to:i("R2"),kind:"res"},{from:i("R2"),to:i("R1"),kind:"res"}),e||u.push({from:i("A"),to:i("K"),kind:"led"},{from:i("K"),to:i("A"),kind:"led
rev"});let c=i("B+"),o=i("B-"),f=e?" (\u0627\u0644\u0640 LED \u0645\u062D\u0631\u0648\u0642\u0629: \u0634\u064A\u0644\u0647\u0627 \u0648\u0631\u0643\u0651\u0628
 \u0648\u0627\u062D\u062F\u0629 \u062C\u062F\u064A\u062F\u0629)":"";if(c===o)return{code:"short",msg:"\u0642\u0635\u0631 \u062F\u0627\u064A\u0631\u0629! \u0627\
u0644\u0633\u0627\u0644\u0628 \u0648\u0627\u0644\u0645\u0648\u062C\u0628 \u0645\u062A\u0648\u0635\u0644\u064A\u0646 \u0645\u0628\u0627\u0634\u0631\u0629 \u0628\
u0633\u0644\u0643. \u0641\u064A \u0627\u0644\u062D\u0642\u064A\u0642\u064A \u062F\u0647 \u0628\u064A\u0633\u062E\u0651\u0646 \u0627\u0644\u0628\u0637\u0627\u063
1\u064A\u0629 \u0648\u064A\u062D\u0631\u0642\u0647\u0627. \u0641\u0643 \u0627\u0644\u0633\u0644\u0643 \u062F\u0647."};let v=[],p=(r,y,x)=>{if(r===o){v.push(x);r
eturn}u.forEach(O=>{O.from===r&&!y.has(O.to)&&p(O.to,new Set([...y,O.to]),[...x,O])})};p(c,new Set([c]),[]);let d=(r,y)=>r.some(x=>x.kind===y);return v.find(r=>
d(r,"led")&&d(r,"res"))?{code:"lit",msg:`\u0627\u0634\u062A\u063A\u0644\u062A! \u0627\u0644\u062A\u064A\u0627\u0631 \u062D\u0648\u0627\u0644\u064A ${jt(7/dp*1e3
,1)} \u0645\u0644\u0644\u064A \u0623\u0645\u0628\u064A\u0631\u060C \u0648\u062F\u0647 \u0622\u0645\u0646 \u0644\u0644\u0640 LED.`}:v.find(r=>d(r,"led")&&!d(r,"r
es"))?{code:"burnt",msg:"\u0627\u0644\u0640 LED \u0627\u062A\u062D\u0631\u0642\u062A! \u0645\u0641\u064A\u0634 \u0645\u0642\u0627\u0648\u0645\u0629 \u062A\u062D
\u062F\u0651 \u0627\u0644\u062A\u064A\u0627\u0631. \u0631\u0643\u0651\u0628 \u0627\u0644\u0645\u0642\u0627\u0648\u0645\u0629 \u0641\u064A \u0627\u0644\u0645\u06
33\u0627\u0631."}:v.find(r=>!d(r,"res")&&!d(r,"led"))?{code:"short",msg:"\u0642\u0635\u0631 \u062F\u0627\u064A\u0631\u0629: \u0627\u0644\u0645\u0633\u0627\u0631
 \u062F\u0647 \u0645\u0641\u064A\u0647\u0648\u0634 \u062D\u0650\u0645\u0644 (\u0645\u0642\u0627\u0648\u0645\u0629 \u0623\u0648 LED) \u062E\u0627\u0644\u0635."}:
v.find(r=>d(r,"res"))?{code:"resonly",msg:"\u0627\u0644\u062A\u064A\u0627\u0631 \u0645\u0627\u0634\u064A \u0641\u064A \u0627\u0644\u0645\u0642\u0627\u0648\u0645
\u0629 \u0628\u0633\u060C \u0648\u0645\u0644\u0648\u0634 LED. \u0648\u0635\u0651\u0644 \u0627\u0644\u0640 LED \u0641\u064A \u0627\u0644\u0645\u0633\u0627\u0631.
"}:v.find(r=>d(r,"ledrev"))?{code:"rev",msg:"\u0627\u0644\u0640 LED \u0645\u062A\u0648\u0635\u0644\u0629 \u0628\u0627\u0644\u0639\u0643\u0633. \u0627\u0644\u063
7\u0631\u0641 + (\u0627\u0644\u0623\u0646\u0648\u062F) \u0644\u0627\u0632\u0645 \u0646\u0627\u062D\u064A\u0629 \u0645\u0648\u062C\u0628 \u0627\u0644\u0628\u0637
\u0627\u0631\u064A\u0629."}:!l&&t.length>=3?{code:"open",msg:"\u0627\u0644\u062F\u0627\u064A\u0631\u0629 \u0645\u0641\u062A\u0648\u062D\u0629\u060C \u0645\u0641
\u064A\u0634 \u062A\u064A\u0627\u0631. \u062C\u0631\u0651\u0628 \u062A\u0642\u0641\u0644 \u0627\u0644\u0645\u0641\u062A\u0627\u062D (ON) \u0644\u0648 \u0627\u06
44\u0623\u0633\u0644\u0627\u0643 \u0643\u0627\u0645\u0644\u0629."}:e?{code:"dead",msg:"\u0627\u0644\u0640 LED \u0645\u062D\u0631\u0648\u0642\u0629 \u0648\u0645\
u0628\u0642\u062A\u0634 \u0628\u062A\u0634\u062A\u063A\u0644. \u0634\u064A\u0644\u0647\u0627 \u0648\u062D\u0637\u0647\u0627 \u0641\u064A \u0627\u0644\u0633\u064
4\u0629\u060C \u0648\u0631\u0643\u0651\u0628 \u0648\u0627\u062D\u062F\u0629 \u062C\u062F\u064A\u062F\u0629 \u0645\u0646 \u0627\u0644\u0645\u062E\u0632\u0646."}:
{code:"open",msg:"\u0627\u0644\u062F\u0627\u064A\u0631\u0629 \u0645\u0641\u062A\u0648\u062D\u0629\u060C \u0645\u0641\u064A\u0634 \u062A\u064A\u0627\u0631. \u064
3\u0645\u0651\u0644 \u0627\u0644\u0623\u0633\u0644\u0627\u0643: \u0627\u0644\u0628\u0637\u0627\u0631\u064A\u0629 + \u2190 \u0645\u0641\u062A\u0627\u062D \u2190 
\u0645\u0642\u0627\u0648\u0645\u0629 \u2190 LED \u2190 \u0627\u0644\u0628\u0637\u0627\u0631\u064A\u0629 \u2212."}}var Gv=[{id:"meter",name:"\u0645\u0644\u062A\u
064A\u0645\u064A\u062A\u0631",live:!0,t:"\u0628\u064A\u0642\u064A\u0633 \u0627\u0644\u0641\u0648\u0644\u062A \u0648\u0627\u0644\u062A\u064A\u0627\u0631 \u0648\u
0627\u0644\u0645\u0642\u0627\u0648\u0645\u0629. \u0641\u064A \u0627\u0644\u0648\u0631\u0634\u0629 \u062F\u064A \u0627\u062E\u062A\u0627\u0631\u0647 \u0648\u0628
\u0639\u062F\u064A\u0646 \u0627\u0642\u064A\u0633 \u0639\u0644\u0649 \u0627\u0644\u0642\u0637\u0639.",s:"\u0642\u0628\u0644 \u0645\u0627 \u062A\u0642\u064A\u063
3 \u062A\u064A\u0627\u0631\u060C \u0627\u062A\u0623\u0643\u062F \u0625\u0646 \u0627\u0644\u062C\u0647\u0627\u0632 \u0639\u0644\u0649 \u0627\u0644\u0648\u0636\u0
639 \u0627\u0644\u0635\u062D."},{id:"screw",name:"\u0645\u0641\u0643",live:!1,t:"\u0644\u0631\u0628\u0637 \u0648\u0641\u0643 \u0645\u0633\u0627\u0645\u064A\u063
1 \u0627\u0644\u0643\u0644\u0645\u0627\u062A (terminals) \u0648\u0623\u063A\u0637\u064A\u0629 \u0627\u0644\u0623\u062C\u0647\u0632\u0629.",s:"\u0627\u0641\u0635
\u0644 \u0627\u0644\u0643\u0647\u0631\u0628\u0627 \u0642\u0628\u0644 \u0645\u0627 \u062A\u0641\u062A\u062D \u0623\u064A \u062C\u0647\u0627\u0632."},{id:"wrench"
,name:"\u0645\u0641\u062A\u0627\u062D \u0631\u0628\u0637",live:!1,t:"\u0644\u0644\u0635\u0648\u0627\u0645\u064A\u0644 \u0648\u0627\u0644\u0648\u0635\u0644\u0627
\u062A \u0627\u0644\u0645\u064A\u0643\u0627\u0646\u064A\u0643\u064A\u0629.",s:"\u0645\u0627 \u062A\u0633\u062A\u062E\u062F\u0645\u0634 \u0639\u0632\u0645 \u0632
\u064A\u0627\u062F\u0629\u060C \u0645\u0645\u0643\u0646 \u062A\u0643\u0633\u0631 \u0627\u0644\u0648\u0635\u0644\u0629."},{id:"cutter",name:"\u0642\u0635\u0651\u
0627\u0635\u0629 \u0623\u0633\u0644\u0627\u0643",live:!1,t:"\u0644\u0642\u0635 \u0648\u062A\u0639\u0631\u064A\u0629 \u0627\u0644\u0623\u0633\u0644\u0627\u0643 \
u0642\u0628\u0644 \u0627\u0644\u062A\u0648\u0635\u064A\u0644.",s:"\u0627\u0642\u0635 \u0627\u0644\u0633\u0644\u0643 \u0648\u0647\u0648 \u0645\u0641\u0635\u0648\
u0644 \u0639\u0646 \u0627\u0644\u0643\u0647\u0631\u0628\u0627."},{id:"solder",name:"\u0643\u0627\u0648\u064A\u0629 \u0644\u062D\u0627\u0645",live:!1,t:"\u0644\u
062A\u062B\u0628\u064A\u062A \u0627\u0644\u0642\u0637\u0639 \u0627\u0644\u0625\u0644\u0643\u062A\u0631\u0648\u0646\u064A\u0629 \u0639\u0644\u0649 \u0627\u0644\u
0644\u0648\u062D\u0629.",s:"\u0633\u062E\u0648\u0646\u062A\u0647\u0627 \u062D\u0648\u0627\u0644\u064A \u0663\u0665\u0660 \u062F\u0631\u062C\u0629\u060C \u062D\u
0637\u0647\u0627 \u0639\u0644\u0649 \u0627\u0644\u062D\u0627\u0645\u0644 \u062F\u0627\u064A\u0645\u064B\u0627."},{id:"tape",name:"\u0634\u0631\u064A\u0637 \u063
9\u0627\u0632\u0644",live:!1,t:"\u0644\u0639\u0632\u0644 \u0627\u0644\u0648\u0635\u0644\u0627\u062A \u0627\u0644\u0645\u0643\u0634\u0648\u0641\u0629.",s:"\u0627
\u0644\u0639\u0632\u0644 \u0645\u0634 \u0628\u062F\u064A\u0644 \u0639\u0646 \u0627\u0644\u0648\u0635\u0644\u0629 \u0627\u0644\u0635\u062D."}],yp=[{n:"\u0628\u06
37\u0627\u0631\u064A\u0629 \u0669 \u0641\u0648\u0644\u062A",on:!0},{n:"\u0645\u0641\u062A\u0627\u062D",on:!0},{n:"\u0645\u0642\u0627\u0648\u0645\u0629 \u0664\u0
667\u0660 \u0623\u0648\u0645",on:!0},{n:"LED \u0623\u062D\u0645\u0631",on:!0},{n:"\u0633\u064A\u0631\u0641\u0648 \u0628\u0646\u0635\u0644 (\u0641\u064A \u0645\u
0639\u0645\u0644 \u0623\u0631\u062F\u0648\u064A\u0646\u0648)",on:!0},{n:"\u0645\u062D\u0631\u0643 DC",on:!1},{n:"\u0631\u064A\u0644\u0627\u064A",on:!1},{n:"\u06
2A\u0631\u0627\u0646\u0632\u0633\u062A\u0648\u0631",on:!1}];function Fv(){let[t,l]=(0,Q.useState)([]),[e,a]=(0,Q.useState)(null),[n,i]=(0,Q.useState)(!0),[u,c]=
(0,Q.useState)("meter"),[o,f]=(0,Q.useState)(""),[v,p]=(0,Q.useState)(!1),[d,g]=(0,Q.useState)(3),[S,T]=(0,Q.useState)(0),[C,s]=(0,Q.useState)(!1),[r,y]=(0,Q.us
eState)(!1),[x,O]=(0,Q.useState)(!1),G=mp(t,n,v||C);G.code==="short"&&!r&&setTimeout(()=>{y(!0),O(!0),gu(),setTimeout(()=>O(!1),3e3)},300);let D=r?{code:"bdead"
,msg:"\u0627\u0644\u0628\u0637\u0627\u0631\u064A\u0629 \u0628\u0627\u0638\u062A \u0628\u0639\u062F \u0627\u0644\u0642\u0635\u0631 (\u0627\u0646\u0641\u062C\u062
7\u0631 \u0643\u0627\u0631\u062A\u0648\u0646\u064A). \u0644\u064A\u0647\u061F \u0627\u0644\u0633\u0644\u0643 \u0648\u0635\u0651\u0644 \u0627\u0644\u0645\u0648\u
062C\u0628 \u0628\u0627\u0644\u0633\u0627\u0644\u0628 \u0645\u0646 \u063A\u064A\u0631 \u0623\u064A \u062D\u0650\u0645\u0644\u060C \u0641\u0627\u0644\u062A\u064A
\u0627\u0631 \u0628\u0642\u0649 \u0636\u062E\u0645 \u0648\u0633\u062E\u0651\u0646 \u0627\u0644\u0628\u0637\u0627\u0631\u064A\u0629 \u0648\u0627\u0646\u0641\u062
C\u0631\u062A. \u0641\u0643 \u0627\u0644\u0623\u0633\u0644\u0627\u0643 \u0648\u0631\u0643\u0651\u0628 \u0628\u0637\u0627\u0631\u064A\u0629 \u062C\u062F\u064A\u0
62F\u0629\u060C \u0648\u0645\u0627 \u062A\u0639\u0645\u0644\u0634 \u0643\u062F\u0647 \u0641\u064A \u0627\u0644\u062D\u0642\u064A\u0642\u064A \u0623\u0628\u062F\
u064B\u0627."}:G;D.code==="burnt"&&!v&&!C&&setTimeout(()=>p(!0),0);let U=D.code==="burnt"?{...D,msg:D.msg+" (\u0637\u0644\u0639 \u062F\u062E\u0627\u0646 \u{1F4A
8})"}:D,Z=w=>{if(e===null){a(w);return}if(e===w){a(null);return}let J=t.findIndex(([$,Tt])=>$===e&&Tt===w||$===w&&Tt===e);l($=>J>=0?$.filter((Tt,Qt)=>Qt!==J):[.
..$,[e,w]]),a(null)},H=Gv.find(w=>w.id===u),R=U.code==="lit"||U.code==="resonly"?9-(U.code==="lit"?2:0):0,B=w=>{f(w==="bat"?"\u0627\u0644\u0628\u0637\u0627\u063
1\u064A\u0629: \u0669\u066B\u0660 \u0641\u0648\u0644\u062A":w==="res"?`\u0639\u0644\u0649 \u0627\u0644\u0645\u0642\u0627\u0648\u0645\u0629: ${jt(R,1)} \u0641\u0
648\u0644\u062A`:`\u0639\u0644\u0649 \u0627\u0644\u0640 LED: ${U.code==="lit"?"\u0662\u066B\u0660 \u0641\u0648\u0644\u062A (\u062A\u0642\u0631\u064A\u0628\u064A
)":U.code==="burnt"?"\u0660 \u0641\u0648\u0644\u062A (\u0645\u062D\u0631\u0648\u0642\u0629)":"\u0660 \u0641\u0648\u0644\u062A"}`)},V=U.code==="lit";return(0,m.j
sxs)("div",{className:"lab-panel"+(x?" lab-shake":""),children:[(0,m.jsx)("div",{className:"lab-label",children:"\u0642\u0637\u0639 \u0627\u0644\u0648\u0631\u06
34\u0629"}),(0,m.jsx)("ul",{className:"lab-chips",children:yp.map(w=>(0,m.jsxs)("li",{className:w.on?"is-live":"",children:[w.n,w.on?"":" (\u0642\u0631\u064A\u0
628\u064B\u0627)"]},w.n))}),(0,m.jsx)("div",{className:"lab-label",children:"\u0639\u0644\u0649 \u0627\u0644\u0637\u0627\u0648\u0644\u0629: \u0648\u0635\u0651\u
0644 \u0627\u0644\u0623\u0633\u0644\u0627\u0643 (\u0627\u0636\u063A\u0637 \u0637\u0631\u0641\u064A\u0646)"}),(0,m.jsxs)("svg",{viewBox:"0 0 260 190",className:"
lab-svg",role:"group","aria-label":"\u0637\u0627\u0648\u0644\u0629 \u0627\u0644\u062A\u0648\u0635\u064A\u0644",children:[(0,m.jsx)("rect",{x:"1",y:"1",width:"25
8",height:"188",rx:"8",fill:"#fafaf9",stroke:"#eae9ea"}),(0,m.jsx)("rect",{x:"20",y:"40",width:"40",height:"120",rx:"4",fill:r?"#44403c":"#f4efec",stroke:"#251f
21"}),x&&(0,m.jsx)(pu,{x:75,y:100,size:48}),r&&!x&&(0,m.jsx)(hu,{x:40,y:34}),(0,m.jsx)("text",{x:"40",y:"104",textAnchor:"middle",fontSize:"10",fill:r?"#fff":"#
251f21",children:"\u0669V"}),(0,m.jsx)("rect",{x:"130",y:"18",width:"60",height:"24",rx:"3",fill:"#f4efec",stroke:"#251f21"}),(0,m.jsxs)("text",{x:"160",y:"34",
textAnchor:"middle",fontSize:"10",children:["\u0645\u0641\u062A\u0627\u062D ",n?"ON":"OFF"]}),(0,m.jsx)("rect",{x:"130",y:"78",width:"60",height:"24",rx:"3",fil
l:"#f4efec",stroke:"#251f21"}),(0,m.jsx)("text",{x:"160",y:"94",textAnchor:"middle",fontSize:"10",children:"\u0664\u0667\u0660\u03A9"}),!C&&(0,m.jsx)("circle",{
cx:"160",cy:"160",r:"20",fill:v?"#251f21":"#ef4444",opacity:V||v?1:.15,stroke:"#251f21"}),C&&(0,m.jsx)("text",{x:"160",y:"164",textAnchor:"middle",fontSize:"10"
,fill:"#585254",children:"(\u0645\u0643\u0627\u0646 \u0627\u0644\u0640 LED \u0641\u0627\u0636\u064A)"}),v&&!C&&(0,m.jsx)(hu,{x:160,y:138}),V&&(0,m.jsx)("circle"
,{cx:"160",cy:"160",r:"30",fill:"#ef4444",opacity:"0.25"}),t.map(([w,J],$)=>{let Tt=$l[w],Qt=$l[J],ai=(Tt.x+Qt.x)/2,we=(Tt.y+Qt.y)/2,wl=Qt.x-Tt.x,Fa=Qt.y-Tt.y,x
t=Math.hypot(wl,Fa)||1,Ia=22,qe=ai-Fa/xt*Ia,xu=we+wl/xt*Ia;return(0,m.jsx)("path",{d:`M${Tt.x},${Tt.y} Q${qe},${xu} ${Qt.x},${Qt.y}`,fill:"none",stroke:"#0f766e
",strokeWidth:"3",strokeLinecap:"round"},$)}),Wv.map(w=>(0,m.jsxs)("g",{role:"button",tabIndex:0,"aria-label":`\u0637\u0631\u0641 ${w}`,style:{cursor:"pointer"}
,onClick:()=>Z(w),onKeyDown:J=>{(J.key==="Enter"||J.key===" ")&&(J.preventDefault(),Z(w))},children:[(0,m.jsx)("circle",{cx:$l[w].x,cy:$l[w].y,r:"16",fill:"tran
sparent"}),(0,m.jsx)("circle",{cx:$l[w].x,cy:$l[w].y,r:"7",fill:e===w?"#0f766e":"#fff",stroke:"#251f21",strokeWidth:"2"}),$l[w].label&&(0,m.jsx)("text",{x:$l[w]
.x,y:$l[w].y-11,textAnchor:"middle",fontSize:"11",fill:"#251f21",children:$l[w].label})]},w))]}),(0,m.jsxs)("div",{className:"lab-btns",children:[(0,m.jsxs)("bu
tton",{type:"button",className:"lab-opt",onClick:()=>i(w=>!w),children:["\u0627\u0644\u0645\u0641\u062A\u0627\u062D: ",n?"\u0634\u063A\u0651\u0627\u0644 (ON)":"
\u0645\u0642\u0641\u0648\u0644 (OFF)"]}),(0,m.jsx)("button",{type:"button",className:"lab-opt",onClick:()=>{l([]),a(null)},children:"\u0627\u0645\u0633\u062D \u
0627\u0644\u0623\u0633\u0644\u0627\u0643"}),(0,m.jsx)("button",{type:"button",className:"lab-opt",onClick:()=>{l(sp),a(null)},children:"\u0648\u0631\u064A\u0646
\u064A \u0627\u0644\u062D\u0644"})]}),r&&(0,m.jsx)("div",{className:"lab-btns",children:(0,m.jsx)("button",{type:"button",className:"lab-opt",onClick:()=>{y(!1)
,l([]),a(null)},children:"\u0631\u0643\u0651\u0628 \u0628\u0637\u0627\u0631\u064A\u0629 \u062C\u062F\u064A\u062F\u0629 (\u0648\u0627\u0645\u0633\u062D \u0627\u0
644\u0623\u0633\u0644\u0627\u0643)"})}),(0,m.jsx)("p",{className:"lab-verdict is-"+(r||v&&!C?"burnt":U.code),role:"status",children:v&&!C&&U.code!=="burnt"?"\u0
627\u0644\u0640 LED \u0645\u062D\u0631\u0648\u0642\u0629 \u0648\u0645\u0628\u0642\u062A\u0634 \u0628\u062A\u0634\u062A\u063A\u0644. \u0634\u064A\u0644\u0647\u06
27 \u0648\u0631\u0643\u0651\u0628 \u0648\u0627\u062D\u062F\u0629 \u062C\u062F\u064A\u062F\u0629.":U.msg}),(0,m.jsxs)("div",{className:"lab-btns",children:[!C&&(
0,m.jsxs)("button",{type:"button",className:"lab-opt",onClick:()=>{s(!0),v?(T(w=>w+1),p(!1)):g(w=>w+1)},children:["\u0634\u064A\u0644 \u0627\u0644\u0640 LED",v?
" (\u0627\u0631\u0645\u064A\u0647\u0627 \u0641\u064A \u0627\u0644\u0633\u0644\u0629)":" (\u0631\u062C\u0651\u0639\u0647\u0627 \u0627\u0644\u0645\u062E\u0632\u06
46)"]}),C&&(0,m.jsx)("button",{type:"button",className:"lab-opt",disabled:d<1,onClick:()=>{g(w=>w-1),s(!1),p(!1)},children:"\u0631\u0643\u0651\u0628 LED \u0645\
u0646 \u0627\u0644\u0645\u062E\u0632\u0646"}),(0,m.jsxs)("span",{className:"lab-stock",children:["\u0627\u0644\u0645\u062E\u0632\u0646: ",(0,m.jsx)("bdi",{child
ren:d})," LED \xB7 \u0627\u0644\u0633\u0644\u0629: ",(0,m.jsx)("bdi",{children:S})," \u0645\u062D\u0631\u0648\u0642\u0629"]})]}),(0,m.jsx)("div",{className:"lab
-label",children:"\u0627\u0644\u0639\u062F\u0651\u0629 (\u0627\u062E\u062A\u0627\u0631 \u0623\u062F\u0627\u0629)"}),(0,m.jsx)("div",{className:"lab-btns",childr
en:Gv.map(w=>(0,m.jsx)("button",{type:"button",className:"lab-opt "+(u===w.id?"is-right":""),onClick:()=>{c(w.id),f("")},children:w.name},w.id))}),(0,m.jsxs)("d
iv",{className:"lab-result",children:[(0,m.jsx)("b",{children:H.name}),": ",H.t,(0,m.jsx)("br",{}),"\u062A\u0646\u0628\u064A\u0647 \u0623\u0645\u0627\u0646: ",H
.s,!H.live&&(0,m.jsxs)(m.Fragment,{children:[(0,m.jsx)("br",{}),(0,m.jsx)("i",{children:"\u0627\u0644\u0623\u062F\u0627\u0629 \u062F\u064A \u0644\u0644\u062A\u0
639\u0631\u064A\u0641 \u0628\u0633 \u0641\u064A \u0627\u0644\u0646\u0633\u062E\u0629 \u062F\u064A\u060C \u0645\u0634 \u0628\u062A\u062A\u0641\u0627\u0639\u0644 
\u0645\u0639 \u0627\u0644\u0637\u0627\u0648\u0644\u0629."})]})]}),u==="meter"&&(0,m.jsxs)("div",{className:"lab-btns",children:[(0,m.jsx)("button",{type:"button
",className:"lab-opt",onClick:()=>B("bat"),children:"\u0642\u064A\u0633 \u0627\u0644\u0628\u0637\u0627\u0631\u064A\u0629"}),(0,m.jsx)("button",{type:"button",cl
assName:"lab-opt",onClick:()=>B("res"),children:"\u0642\u064A\u0633 \u0627\u0644\u0645\u0642\u0627\u0648\u0645\u0629"}),(0,m.jsx)("button",{type:"button",classN
ame:"lab-opt",onClick:()=>B("led"),children:"\u0642\u064A\u0633 \u0627\u0644\u0640 LED"})]}),u==="meter"&&o&&(0,m.jsx)("div",{className:"lab-result",role:"statu
s",children:(0,m.jsx)("b",{children:o})}),(0,m.jsx)("p",{className:"lab-note",children:"\u0627\u0644\u0645\u062D\u0627\u0643\u0627\u0629 \u0647\u0646\u0627 \u06
45\u0646\u0637\u0642\u064A\u0629 (\u0627\u062A\u0635\u0627\u0644 \u0648\u0642\u0637\u0628\u064A\u0629 \u0648\u0642\u0635\u0631)\u060C \u0645\u0634 \u0641\u064A\
u0632\u064A\u0627\u0626\u064A\u0629 \u0643\u0627\u0645\u0644\u0629. \u0627\u0644\u0641\u0643 \u0648\u0627\u0644\u062A\u0631\u0643\u064A\u0628 \u0628\u0627\u0644
\u0645\u0641\u0643 \u0648\u0627\u0644\u0645\u0641\u062A\u0627\u062D \u0641\u064A \u062F\u0631\u0633 \xAB\u0641\u0643 \u0648\u062A\u0631\u0643\u064A\u0628 \u0645
\u0648\u062A\u0648\u0631\xBB."})]})}var yu=[{id:"bulb",name:"\u0644\u0645\u0628\u0629",rated:2,color:"#facc15",stock:3,run:"\u0628\u062A\u0646\u0648\u0631"},{id
:"led",name:"LED",rated:2,color:"#ef4444",stock:3,run:"\u0628\u062A\u0646\u0648\u0631"},{id:"motor",name:"\u0645\u062D\u0631\u0643 DC",rated:6,color:"#60a5fa",s
tock:2,run:"\u0628\u064A\u0644\u0641"},{id:"buzzer",name:"\u062C\u0631\u0633 (Buzzer)",rated:5,color:"#a78bfa",stock:2,run:"\u0628\u064A\u0631\u0646\u0651"},{id
:"fan",name:"\u0645\u0631\u0648\u062D\u0629",rated:12,color:"#34d399",stock:2,run:"\u0628\u062A\u0644\u0641"},{id:"cap",name:"\u0645\u0643\u062B\u0641",rated:16
,color:"#fbbf24",stock:2,run:"\u0628\u064A\u0634\u062D\u0646"}];function Iv(){let[t,l]=(0,Q.useState)("bulb"),[e,a]=(0,Q.useState)("2"),[n,i]=(0,Q.useState)(!1)
,[u,c]=(0,Q.useState)({}),[o,f]=(0,Q.useState)({}),[v,p]=(0,Q.useState)(Object.fromEntries(yu.map(H=>[H.id,H.stock]))),[d,g]=(0,Q.useState)({}),S=yu.find(H=>H.i
d===t),T=!!u[t],C=!!o[t],s=u[t]==="boom",r=Number(e),y=r/S.rated,x=n&&r>S.rated?(r-S.rated)/.02:0,O=n&&r>S.rated,G=!O&&r>S.rated*1.25;G&&!T&&!C&&setTimeout(()=>
{c(H=>({...H,[t]:y>=3?"boom":"smoke"})),y>=3&&gu()},400);let D=!T&&!C&&!G,U=O?1:bu(y,0,1),Z=C?"\u0645\u0643\u0627\u0646 \u0627\u0644\u0642\u0637\u0639\u0629 \u0
641\u0627\u0636\u064A. \u0631\u0643\u0651\u0628 \u0648\u0627\u062D\u062F\u0629 \u0645\u0646 \u0627\u0644\u0645\u062E\u0632\u0646.":s?`${S.name} \u0627\u0646\u06
41\u062C\u0631\u062A \u{1F4A5}\u{1F4A5} (\u0643\u0627\u0631\u062A\u0648\u0646\u060C \u0645\u0634 \u062D\u0642\u064A\u0642\u064A). \u0644\u064A\u0647\u061F \u062
7\u0644\u0641\u0648\u0644\u062A (${r}V) \u0623\u0643\u062A\u0631 \u0645\u0646 \u0663 \u0623\u0636\u0639\u0627\u0641 \u0627\u0644\u0645\u0642\u0631\u0631 (${S.ra
ted}V)\u060C \u0648\u0627\u0644\u062F\u0627\u064A\u0631\u0629 \u0645\u0642\u0641\u0648\u0644\u0629\u060C \u0641\u0627\u0644\u062A\u064A\u0627\u0631 \u0648\u0627
\u0644\u062D\u0631\u0627\u0631\u0629 \u0632\u0627\u062F\u0648\u0627 \u0641\u062C\u0623\u0629 \u0648\u0627\u0644\u0642\u0637\u0639\u0629 \u0627\u062A\u0641\u062C
\u0631\u062A. \u0634\u064A\u0644\u0647\u0627 \u0648\u0627\u0631\u0645\u0647\u0627 \u0641\u064A \u0627\u0644\u0633\u0644\u0629\u060C \u0648\u0631\u0643\u0651\u06
28 \u062C\u062F\u064A\u062F\u0629\u060C \u0648\u0642\u0644\u0651\u0644 \u0627\u0644\u0641\u0648\u0644\u062A \u0623\u0648 \u0636\u064A\u0641 \u0645\u0642\u0627\u
0648\u0645\u0629 \u062D\u0645\u0627\u064A\u0629.`:T?`${S.name} \u0627\u062D\u062A\u0631\u0642\u062A \u{1F4A5} \u0644\u064A\u0647\u061F \u0627\u0644\u0641\u0648\
u0644\u062A (${r}V) \u0623\u0639\u0644\u0649 \u0645\u0646 \u0627\u0644\u0645\u0642\u0631\u0631 \u0644\u064A\u0647\u0627 (${S.rated}V)\u060C \u0648\u0627\u0644\u
062F\u0627\u064A\u0631\u0629 \u0645\u0642\u0641\u0648\u0644\u0629 \u0641\u0627\u0644\u062A\u064A\u0627\u0631 \u0645\u0634\u064A \u0641\u064A\u0647\u0627 \u0632\
u064A\u0627\u062F\u0629 \u0648\u0633\u062E\u0651\u0646\u0647\u0627 \u0648\u0637\u0644\u0639 \u062F\u062E\u0627\u0646. \u0627\u0644\u062D\u0644: \u0634\u064A\u06
44\u0647\u0627 \u0648\u0631\u0645\u064A\u0647\u0627 \u0641\u064A \u0627\u0644\u0633\u0644\u0629\u060C \u0631\u0643\u0651\u0628 \u062C\u062F\u064A\u062F\u0629\u0
60C \u0648\u0642\u0644\u0651\u0644 \u0627\u0644\u0641\u0648\u0644\u062A \u0623\u0648 \u0636\u064A\u0641 \u0645\u0642\u0627\u0648\u0645\u0629 \u062D\u0645\u0627\
u064A\u0629.`:O?`\u0627\u0644\u0645\u0642\u0627\u0648\u0645\u0629 ${Math.round(x)} \u0623\u0648\u0645 \u0628\u062A\u0627\u062E\u062F \u0627\u0644\u0641\u0648\u0
644\u062A \u0627\u0644\u0632\u064A\u0627\u062F\u0629\u060C \u0641\u0627\u0644\u0640${S.name} \u0634\u063A\u0627\u0644\u0629 \u0622\u0645\u0646\u0629.`:G?"\u062E
\u0637\u0631! \u0627\u0644\u0641\u0648\u0644\u062A \u0623\u0639\u0644\u0649 \u0645\u0646 \u0627\u0644\u0645\u0642\u0631\u0631 \u0628\u0643\u062A\u064A\u0631... 
\u0627\u0644\u0642\u0637\u0639\u0629 \u0647\u062A\u062D\u062A\u0631\u0642.":y>1.02?"\u0627\u0644\u0641\u0648\u0644\u062A \u0623\u0639\u0644\u0649 \u0634\u0648\u
064A\u0629 \u0645\u0646 \u0627\u0644\u0645\u0642\u0631\u0631. \u0634\u063A\u0627\u0644\u0629 \u0628\u0633 \u0639\u0645\u0631\u0647\u0627 \u0647\u064A\u0642\u064
4.":y<.5?`\u0627\u0644\u0641\u0648\u0644\u062A \u0642\u0644\u064A\u0644 (\u0623\u0642\u0644 \u0645\u0646 \u0646\u0635 \u0627\u0644\u0645\u0642\u0631\u0631). ${S
.name} \u0645\u0634 \u0647\u062A\u0634\u062A\u063A\u0644 \u0643\u0648\u064A\u0633.`:`\u0627\u0644\u0641\u0648\u0644\u062A \u0645\u0646\u0627\u0633\u0628. ${S.na
me} ${S.run} \u0639\u0627\u062F\u064A.`;return(0,m.jsxs)("div",{className:"lab-panel"+(s&&!C?" lab-shake":""),children:[(0,m.jsx)(Yt,{label:"\u0627\u0644\u0642\
u0637\u0639\u0629 (\u0627\u0644\u0645\u0642\u0631\u0631 \u0644\u064A\u0647\u0627)",options:yu.map(H=>({value:H.id,label:`${H.name} ${H.rated}V`})),value:t,onCha
nge:l}),(0,m.jsxs)("svg",{viewBox:"0 0 260 130",className:"lab-svg",role:"img","aria-label":`${S.name} \u0645\u062A\u0648\u0635\u0644\u0629 \u0628\u0628\u0637\u
0627\u0631\u064A\u0629`,children:[(0,m.jsx)("rect",{x:"20",y:"40",width:"40",height:"60",rx:"4",fill:"#f4efec",stroke:"#251f21"}),(0,m.jsxs)("text",{x:"40",y:"7
5",textAnchor:"middle",fontSize:"12",children:[r,"V"]}),(0,m.jsx)("path",{d:"M60,55 H120 M60,85 H120 M200,70 H230 V110 H40 V100",fill:"none",stroke:"#585254",st
rokeWidth:"2"}),O&&(0,m.jsxs)(m.Fragment,{children:[(0,m.jsx)("rect",{x:"120",y:"45",width:"40",height:"20",fill:"#fff",stroke:"#251f21"}),(0,m.jsxs)("text",{x:
"140",y:"59",textAnchor:"middle",fontSize:"9",children:[Math.round(x),"\u03A9"]})]}),!C&&(0,m.jsx)("circle",{cx:"170",cy:"70",r:"24",fill:T?"#251f21":S.color,op
acity:T?1:.15+.85*U,stroke:"#251f21",strokeWidth:"2"})
