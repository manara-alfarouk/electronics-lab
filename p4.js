Promise(function(o,g){r.onload=o,r.onerror=g}),r.addEventListener("load",function(){c.loading|=1}),r.addEventListener("error",function(){c.loading|=2}),c.loadin
g|=4,zc(u,e,a)}u={type:"stylesheet",instance:u,count:1,state:c},n.set(i,u)}}}function hp(t,e){Jl.X(t,e);var l=mi;if(l&&t){var a=Gn(l).hoistableScripts,n=yi(t),i
=a.get(n);i||(i=l.querySelector(Tu(n)),i||(t=Mt({src:t,async:!0},e),(e=Qe.get(n))&&js(t,e),i=l.createElement("script"),$t(i),ue(i,"link",t),l.head.appendChild(i
)),i={type:"script",instance:i,count:1,state:null},a.set(n,i))}}function gp(t,e){Jl.M(t,e);var l=mi;if(l&&t){var a=Gn(l).hoistableScripts,n=yi(t),i=a.get(n);i||
(i=l.querySelector(Tu(n)),i||(t=Mt({src:t,async:!0,type:"module"},e),(e=Qe.get(n))&&js(t,e),i=l.createElement("script"),$t(i),ue(i,"link",t),l.head.appendChild(
i)),i={type:"script",instance:i,count:1,state:null},a.set(n,i))}}function C1(t,e,l,a){var n=(n=pa.current)?ru(n):null;if(!n)throw Error(D(446));switch(t){case"m
eta":case"title":return null;case"style":return typeof l.precedence=="string"&&typeof l.href=="string"?(l=ni(l.href),e=Gn(n).hoistableStyles,a=e.get(l),a||(a={t
ype:"style",instance:null,count:0,state:null},e.set(l,a)),a):{type:"void",instance:null,count:0,state:null};case"link":if(l.rel==="stylesheet"&&typeof l.href=="
string"&&typeof l.precedence=="string"){t=ni(l.href);var i=Gn(n).hoistableStyles,u=i.get(t);if(u||(n=n.ownerDocument||n,u={type:"stylesheet",instance:null,count
:0,state:{loading:0,preload:null}},i.set(t,u),(i=n.querySelector(Nu(t)))?i._p||(u.instance=i,u.state.loading=5):(i=Qe.get(t),i||(i={rel:"preload",as:"style",hre
f:l.href,crossOrigin:l.crossOrigin,integrity:l.integrity,media:l.media,hrefLang:l.hrefLang,referrerPolicy:l.referrerPolicy},Qe.set(t,i)),vp(n,t,i,u.state))),e&&
a===null)throw Error(D(528,""));return u}if(e&&a!==null)throw Error(D(529,""));return null;case"script":return e=l.async,l=l.src,typeof l=="string"&&e&&typeof e
!="function"&&typeof e!="symbol"?(l=yi(l),e=Gn(n).hoistableScripts,a=e.get(l),a||(a={type:"script",instance:null,count:0,state:null},e.set(l,a)),a):{type:"void"
,instance:null,count:0,state:null};default:throw Error(D(444,t))}}function ni(t){return'href="'+qe(t)+'"'}function Nu(t){return'link[rel="stylesheet"]['+t+"]"}f
unction Dh(t){return Mt({},t,{"data-precedence":t.precedence,precedence:null})}function vp(t,e,l,a){if(e=t.querySelector('link[rel="preload"][as="style"]['+e+"]
")){if(e[Bc]!==!0){a.loading=1;return}}else e=t.createElement("link"),e[Bc]=!0,e.onload=e.onerror=lm.bind(null,e),ue(e,"link",l),$t(e),t.head.appendChild(e);a.p
reload=e,e.addEventListener("load",function(){return a.loading|=1}),e.addEventListener("error",function(){return a.loading|=2})}function yi(t){return'[src="'+qe
(t)+'"]'}function Tu(t){return"script[async]"+t}function D1(t,e,l){if(e.count++,e.instance===null)switch(e.type){case"style":var a=t.querySelector('style[data-h
ref~="'+qe(l.href)+'"]');if(a)return e.instance=a,$t(a),a;var n=Mt({},l,{"data-href":l.href,"data-precedence":l.precedence,href:null,precedence:null});return a=
(t.ownerDocument||t).createElement("style"),$t(a),ue(a,"style",n),zc(a,l.precedence,t),e.instance=a;case"stylesheet":n=ni(l.href);var i=t.querySelector(Nu(n));i
f(i)return e.state.loading|=4,e.instance=i,$t(i),i;a=Dh(l),(n=Qe.get(n))&&Ys(a,n),i=(t.ownerDocument||t).createElement("link"),$t(i);var u=i;return u._p=new Pro
mise(function(c,r){u.onload=c,u.onerror=r}),ue(i,"link",a),e.state.loading|=4,zc(i,l.precedence,t),e.instance=i;case"script":return i=yi(l.src),(n=t.querySelect
or(Tu(i)))?(e.instance=n,$t(n),n):(a=l,(n=Qe.get(i))&&(a=Mt({},l),js(a,n)),t=t.ownerDocument||t,n=t.createElement("script"),$t(n),ue(n,"link",a),t.head.appendCh
ild(n),e.instance=n);case"void":return null;default:throw Error(D(443,e.type))}else e.type==="stylesheet"&&(e.state.loading&4)===0&&(a=e.instance,e.state.loadin
g|=4,zc(a,l.precedence,t));return e.instance}function zc(t,e,l){for(var a=l.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),n
=a.length?a[a.length-1]:null,i=n,u=0;u<a.length;u++){var c=a[u];if(c.dataset.precedence===e)i=c;else if(i!==n)break}i?i.parentNode.insertBefore(t,i.nextSibling)
:(e=l.nodeType===9?l.head:l,e.insertBefore(t,e.firstChild))}function Ys(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.refer
rerPolicy=e.referrerPolicy),t.title==null&&(t.title=e.title)}function js(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.refe
rrerPolicy=e.referrerPolicy),t.integrity==null&&(t.integrity=e.integrity)}var Oc=null;function z1(t,e,l){if(Oc===null){var a=new Map,n=Oc=new Map;n.set(l,a)}els
e n=Oc,a=n.get(l),a||(a=new Map,n.set(l,a));if(a.has(t))return a;for(a.set(t,null),l=l.getElementsByTagName(t),n=0;n<l.length;n++){var i=l[n];if(!(i[gu]||i[le]|
|t==="link"&&i.getAttribute("rel")==="stylesheet")&&i.namespaceURI!=="http://www.w3.org/2000/svg"){var u=i.getAttribute(e)||"";u=t+u;var c=a.get(u);c?c.push(i):
a.set(u,[i])}}return a}function Qf(t,e,l){t=t.ownerDocument||t,t.head.insertBefore(l,e==="title"?t.querySelector("head > title"):null)}function bp(t,e,l){if(l==
=1||e.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof e.precedence!="string"||typeof e.href!="string"||e.href==="")break
;return!0;case"link":if(typeof e.rel!="string"||typeof e.href!="string"||e.href===""||e.onLoad||e.onError)break;return e.rel==="stylesheet"?(t=e.disabled,typeof
 e.precedence=="string"&&t==null):!0;case"script":if(e.async&&typeof e.async!="function"&&typeof e.async!="symbol"&&!e.onLoad&&!e.onError&&e.src&&typeof e.src==
"string")return!0}return!1}function O1(t,e){return t==="img"&&e.src!=null&&e.src!==""&&e.onLoad==null&&e.loading!=="lazy"}function zh(t){return!(t.type==="style
sheet"&&(t.state.loading&3)===0)}function Oh(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function R1(t,e)
{typeof e.decode=="function"&&(t.imgCount++,e.complete||(t.imgBytes+=Oh(e),t.suspenseyImages.push(e)),t=Sp.bind(t),e.decode().then(t,t))}function pp(t,e,l,a){if
(l.type==="stylesheet"&&(typeof a.media!="string"||matchMedia(a.media).matches!==!1)&&(l.state.loading&4)===0){if(l.instance===null){var n=ni(a.href),i=e.queryS
elector(Nu(n));if(i){e=i._p,e!==null&&typeof e=="object"&&typeof e.then=="function"&&(t.count++,t=ou.bind(t),e.then(t,t)),l.state.loading|=4,l.instance=i,$t(i);
return}i=e.ownerDocument||e,a=Dh(a),(n=Qe.get(n))&&Ys(a,n),i=i.createElement("link"),$t(i);var u=i;u._p=new Promise(function(c,r){u.onload=c,u.onerror=r}),ue(i,
"link",a),l.instance=i}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(l,e),(e=l.state.preload)&&(l.state.loading&3)===0&&(t.count++,l=ou.bind(t
),e.addEventListener("load",l),e.addEventListener("error",l))}}var Rc=0;function xp(t,e){return t.stylesheets&&t.count===0&&wc(t,t.stylesheets),0<t.count||0<t.i
mgCount?function(l){var a=setTimeout(function(){if(t.stylesheets&&wc(t,t.stylesheets),t.unsuspend){var i=t.unsuspend;t.unsuspend=null,i()}},6e4+e);0<t.imgBytes&
&Rc===0&&(Rc=62500*B2());var n=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&wc(t,t.stylesheets),t.unsuspend)){var i=t.unsuspend;t
.unsuspend=null,i()}},(t.imgBytes>Rc?50:800)+e);return t.unsuspend=l,function(){t.unsuspend=null,clearTimeout(a),clearTimeout(n)}}:null}function Rh(t){if(t.coun
t===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)wc(t,t.stylesheets);else if(t.unsuspend){var e=t.unsuspend;t.unsuspend=null,e()}}}function ou(){t
his.count--,Rh(this)}function Sp(){this.imgCount--,Rh(this)}var cr=null;function wc(t,e){t.stylesheets=null,t.unsuspend!==null&&(t.count++,cr=new Map,e.forEach(
Np,t),cr=null,ou.call(t))}function Np(t,e){if(!(e.state.loading&4)){var l=cr.get(t);if(l)var a=l.get(null);else{l=new Map,cr.set(t,l);for(var n=t.querySelectorA
ll("link[data-precedence],style[data-precedence]"),i=0;i<n.length;i++){var u=n[i];(u.nodeName==="LINK"||u.getAttribute("media")!=="not all")&&(l.set(u.dataset.p
recedence,u),a=u)}a&&l.set(null,a)}n=e.instance,u=n.getAttribute("data-precedence"),i=l.get(u)||a,i===a&&l.set(null,n),l.set(u,n),this.count++,a=ou.bind(this),n
.addEventListener("load",a),n.addEventListener("error",a),i?i.parentNode.insertBefore(n,i.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(n,t.firstChild)
),e.state.loading|=4}}var ii={$$typeof:bl,Provider:null,Consumer:null,_currentValue:Qa,_currentValue2:Qa,_threadCount:0};function Tp(t,e,l,a,n,i,u,c,r){this.tag
=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context
=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=ro(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=
this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=ro(0),this.hiddenUpdates=ro(null),this.identifierPr
efix=a,this.onUncaughtError=n,this.onCaughtError=i,this.onRecoverableError=u,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=r,this.transitionTypes
=null,this.incompleteTransitions=new Map}function wh(t,e,l,a,n,i,u,c,r,o,g,h){return t=new Tp(t,e,l,u,r,o,g,h,c),e=1,i===!0&&(e|=24),i=pe(3,null,null,e),t.curre
nt=i,i.stateNode=t,e=os(),e.refCount++,t.pooledCache=e,e.refCount++,i.memoizedState={element:a,isDehydrated:l,cache:e},ds(i),t}function _h(t){return t?(t=Ln,t):
Ln}function Uh(t,e,l,a,n,i){n=_h(n),a.context===null?a.context=n:a.pendingContext=n,a=Sa(e),a.payload={element:l},i=i===void 0?null:i,i!==null&&(a.callback=i),l
=Na(t,a,e),l!==null&&(xe(l,t,e),qi(l,t,e))}function w1(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var l=t.retryLane;t.retryLane=l!==0&&l<e?l:e}}fu
nction Xs(t,e){w1(t,e),(t=t.alternate)&&w1(t,e)}function Lh(t){if(t.tag===13||t.tag===31){var e=rn(t,67108864);e!==null&&xe(e,t,67108864),Xs(t,67108864)}}functi
on _1(t){if(t.tag===13||t.tag===31){var e=we();e=If(e);var l=rn(t,e);l!==null&&xe(l,t,e),Xs(t,e)}}var ui=!0;function Ep(t,e,l,a){var n=Z.T;Z.T=null;var i=ht.p;t
ry{ht.p=2,Qs(t,e,l,a)}finally{ht.p=i,Z.T=n}}function Mp(t,e,l,a){var n=Z.T;Z.T=null;var i=ht.p;try{ht.p=8,Qs(t,e,l,a)}finally{ht.p=i,Z.T=n}}function Qs(t,e,l,a)
{if(ui){var n=Zf(a);if(n===null)wo(t,e,a,rr,l),U1(t,a);else if(Cp(n,t,e,l,a))a.stopPropagation();else if(U1(t,a),e&4&&-1<Ap.indexOf(t)){for(;n!==null;){var i=oi
(n);if(i!==null)switch(i.tag){case 3:if(i=i.stateNode,i.current.memoizedState.isDehydrated){var u=Va(i.pendingLanes);if(u!==0){var c=i;for(c.pendingLanes|=2,c.e
ntangledLanes|=2;u;){var r=1<<31-Re(u);c.entanglements[1]|=r,u&=~r}Al(i),(yt&6)===0&&(lr=ze()+500,Su(0,!1))}}break;case 31:case 13:c=rn(i,2),c!==null&&xe(c,i,2)
,Er(),Xs(i,2)}if(i=Zf(a),i===null&&wo(t,e,a,rr,l),i===n)break;n=i}n!==null&&a.stopPropagation()}else wo(t,e,a,null,l)}}function Zf(t){return t=ts(t),Zs(t)}var r
r=null;function Zs(t){if(rr=null,t=ja(t),t!==null){var e=du(t);if(e===null)t=null;else{var l=e.tag;if(l===13){if(t=V1(e),t!==null)return t;t=null}else if(l===31
){if(t=q1(e),t!==null)return t;t=null}else if(l===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}el
se e!==t&&(t=null)}}return rr=t,null}function Hh(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":cas
e"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"key
up":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"see
ked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"comp
ositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreene
rror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragove
r":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":cas
e"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Vv()){case K1:return 2;case J1:return 8;case kc:case qv:retur
n 32;case W1:return 268435456;default:return 32}default:return 32}}var Kf=!1,Aa=null,Ca=null,Da=null,fu=new Map,su=new Map,da=[],Ap="mousedown mouseup touchcanc
el touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input
 textInput copy cut paste click change contextmenu reset".split(" ");function U1(t,e){switch(t){case"focusin":case"focusout":Aa=null;break;case"dragenter":case"
dragleave":Ca=null;break;case"mouseover":case"mouseout":Da=null;break;case"pointerover":case"pointerout":fu.delete(e.pointerId);break;case"gotpointercapture":ca
se"lostpointercapture":su.delete(e.pointerId)}}function Oi(t,e,l,a,n,i){return t===null||t.nativeEvent!==i?(t={blockedOn:e,domEventName:l,eventSystemFlags:a,nat
iveEvent:i,targetContainers:[n]},e!==null&&(e=oi(e),e!==null&&Lh(e)),t):(t.eventSystemFlags|=a,e=t.targetContainers,n!==null&&e.indexOf(n)===-1&&e.push(n),t)}fu
nction Cp(t,e,l,a,n){switch(e){case"focusin":return Aa=Oi(Aa,t,e,l,a,n),!0;case"dragenter":return Ca=Oi(Ca,t,e,l,a,n),!0;case"mouseover":return Da=Oi(Da,t,e,l,a
,n),!0;case"pointerover":var i=n.pointerId;return fu.set(i,Oi(fu.get(i)||null,t,e,l,a,n)),!0;case"gotpointercapture":return i=n.pointerId,su.set(i,Oi(su.get(i)|
|null,t,e,l,a,n)),!0}return!1}function kh(t){var e=ja(t.target);if(e!==null){var l=du(e);if(l!==null){if(e=l.tag,e===13){if(e=V1(l),e!==null){t.blockedOn=e,ud(t
.priority,function(){_1(l)});return}}else if(e===31){if(e=q1(l),e!==null){t.blockedOn=e,ud(t.priority,function(){_1(l)});return}}else if(e===3&&l.stateNode.curr
ent.memoizedState.isDehydrated){t.blockedOn=l.tag===3?l.stateNode.containerInfo:null;return}}}t.blockedOn=null}function _c(t){if(t.blockedOn!==null)return!1;for
(var e=t.targetContainers;0<e.length;){var l=Zf(t.nativeEvent);if(l===null){l=t.nativeEvent;var a=new l.constructor(l.type,l);Wo=a,l.target.dispatchEvent(a),Wo=
null}else return e=oi(l),e!==null&&Lh(e),t.blockedOn=l,!1;e.shift()}return!0}function L1(t,e,l){_c(t)&&l.delete(e)}function Dp(){Kf=!1,Aa!==null&&_c(Aa)&&(Aa=nu
ll),Ca!==null&&_c(Ca)&&(Ca=null),Da!==null&&_c(Da)&&(Da=null),fu.forEach(L1),su.forEach(L1)}function mc(t,e){t.blockedOn===e&&(t.blockedOn=null,Kf||(Kf=!0,Zt.un
stable_scheduleCallback(Zt.unstable_NormalPriority,Dp)))}var yc=null;function H1(t){yc!==t&&(yc=t,Zt.unstable_scheduleCallback(Zt.unstable_NormalPriority,functi
on(){yc===t&&(yc=null);for(var e=0;e<t.length;e+=3){var l=t[e],a=t[e+1],n=t[e+2];if(typeof a!="function"){if(Zs(a||l)===null)continue;break}var i=oi(l);i!==null
&&(t.splice(e,3),e-=3,df(i,{pending:!0,data:n,method:l.method,action:a},a,n))}}))}function ci(t){function e(r){return mc(r,t)}Aa!==null&&mc(Aa,t),Ca!==null&&mc(
Ca,t),Da!==null&&mc(Da,t),fu.forEach(e),su.forEach(e);for(var l=0;l<da.length;l++){var a=da[l];a.blockedOn===t&&(a.blockedOn=null)}for(;0<da.length&&(l=da[0],l.
blockedOn===null);)kh(l),l.blockedOn===null&&da.shift();if(l=(t.ownerDocument||t).$$reactFormReplay,l!=null)for(a=0;a<l.length;a+=3){var n=l[a],i=l[a+1],u=n[Ne]
||null;if(typeof i=="function")u||H1(l);else if(u){var c=null;if(i&&i.hasAttribute("formAction")){if(n=i,u=i[Ne]||null)c=u.formAction;else if(Zs(n)!==null)conti
nue}else c=u.action;typeof c=="function"?l[a+1]=c:(l.splice(a,3),a-=3),H1(l)}}}function Bh(){function t(i){i.canIntercept&&i.info==="react-transition"&&i.interc
ept({handler:function(){return new Promise(function(u){return n=u})},focusReset:"manual",scroll:"manual"})}function e(){n!==null&&(n(),n=null),a||setTimeout(l,2
0)}function l(){if(!a&&!navigation.transition){var i=navigation.currentEntry;i&&i.url!=null&&navigation.navigate(i.url,{state:i.getState(),info:"react-transitio
n",history:"replace"})}}if(typeof navigation=="object"){var a=!1,n=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesu
ccess",e),navigation.addEventListener("navigateerror",e),setTimeout(l,100),function(){a=!0,navigation.removeEventListener("navigate",t),navigation.removeEventLi
stener("navigatesuccess",e),navigation.removeEventListener("navigateerror",e),n!==null&&(n(),n=null)}}}function Ks(t){this._internalRoot=t}Cr.prototype.render=K
s.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(D(409));var l=e.current,a=we();Uh(l,a,t,e,null,null)};Cr.prototype.unmount=Ks.pr
ototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;Uh(t.current,2,null,t,null,null),Er(),e[ri]=null}
};function Cr(t){this._internalRoot=t}Cr.prototype.unstable_scheduleHydration=function(t){if(t){var e=em();t={blockedOn:null,target:t,priority:e};for(var l=0;l<
da.length&&e!==0&&e<da[l].priority;l++);da.splice(l,0,t),l===0&&kh(t)}};var k1=B1.version;if(k1!=="19.3.1")throw Error(D(527,k1,"19.3.1"));ht.findDOMNode=functi
on(t){var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(D(188)):(t=Object.keys(t).join(","),Error(D(268,t)));return t=zv(e),t=t!==nu
ll?Y1(t):null,t=t===null?null:t.stateNode,t};var zp={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:Z,reconcilerVersion:"19.
3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(Ri=__REACT_DEVTOOLS_GLOBAL_HOOK__,!Ri.isDisabled&&Ri.supportsFiber))try{mu=Ri.inject(zp),Oe=Ri}catch{}var R
i;Dr.createRoot=function(t,e){if(!G1(t))throw Error(D(299));var l=!1,a="",n=by,i=py,u=xy;return e!=null&&(e.unstable_strictMode===!0&&(l=!0),e.identifierPrefix!
==void 0&&(a=e.identifierPrefix),e.onUncaughtError!==void 0&&(n=e.onUncaughtError),e.onCaughtError!==void 0&&(i=e.onCaughtError),e.onRecoverableError!==void 0&&
(u=e.onRecoverableError)),e=wh(t,1,!1,null,null,l,a,null,n,i,u,Bh),t[ri]=e.current,Bs(t),new Ks(e)};Dr.hydrateRoot=function(t,e,l){if(!G1(t))throw Error(D(299))
;var a=!1,n="",i=by,u=py,c=xy,r=null;return l!=null&&(l.unstable_strictMode===!0&&(a=!0),l.identifierPrefix!==void 0&&(n=l.identifierPrefix),l.onUncaughtError!=
=void 0&&(i=l.onUncaughtError),l.onCaughtError!==void 0&&(u=l.onCaughtError),l.onRecoverableError!==void 0&&(c=l.onRecoverableError),l.formState!==void 0&&(r=l.
formState)),e=wh(t,1,!0,e,l??null,a,n,r,i,u,c,Bh),e.context=_h(null),l=e.current,a=we(),a=If(a),n=Sa(a),n.callback=null,Na(l,n,a),l=a,e.current.lanes=l,hu(e,l),
Al(e),t[ri]=e.current,Bs(t),new Cr(e)};Dr.version="19.3.1"});var Yh=sl((z3,qh)=>{"use strict";function Vh(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||type
of __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Vh)}catch(t){console.error(t)}}Vh(),qh.exports=Gh()});var Xh
=sl(zr=>{"use strict";var Op=Symbol.for("react.transitional.element"),Rp=Symbol.for("react.fragment");function jh(t,e,l){var a=null;if(l!==void 0&&(a=""+l),e.ke
y!==void 0&&(a=""+e.key),"key"in e){l={};for(var n in e)n!=="key"&&(l[n]=e[n])}else l=e;return e=l.ref,{$$typeof:Op,type:t,key:a,ref:e!==void 0?e:null,props:l}}
zr.Fragment=Rp;zr.jsx=jh;zr.jsxs=jh});var kt=sl((R3,Qh)=>{"use strict";Qh.exports=Xh()});var Gg=Tt(Yh());var qt=Tt(_l());var q=Tt(kt()),wp=(t,e)=>Array.from({le
ngth:t},(l,a)=>{let n=a/t*Math.PI*2;return(0,q.jsx)("ellipse",{cx:Math.cos(n)*e,cy:Math.sin(n)*e,rx:e*.55,ry:e*.3,transform:`rotate(${n*180/Math.PI} ${Math.cos(
n)*e} ${Math.sin(n)*e})`,fill:"url(#gCopper)",stroke:"#7c2d12",strokeWidth:"1.5"},a)}),_p={gray:"url(#gSteel)",dark:"url(#gDark)",black:"url(#gBlack)",green:"ur
l(#gGreen)",red:"url(#gRed)",blue:"url(#gBlue)",copper:"url(#gCopper)",white:"#f3f4f6",yellow:"#facc15",orange:"#fb923c",clear:"rgba(147,197,253,.5)"},Cl=t=>_p[
t]||t,Up=(t,e,l)=>()=>{switch(t){case"round":return(0,q.jsxs)("g",{children:[(0,q.jsx)("circle",{r:"84",fill:Cl(e),stroke:"#111827",strokeWidth:"3"}),(0,q.jsx)(
"circle",{r:"26",fill:"#1f2937",stroke:"#6b7280"}),(0,q.jsx)("text",{y:"4",textAnchor:"middle",fontSize:"10",fill:"#e5e7eb",children:l})]});case"box":return(0,q
.jsxs)("g",{children:[(0,q.jsx)("rect",{x:"-70",y:"-90",width:"140",height:"180",rx:"14",fill:Cl(e),stroke:"#111827",strokeWidth:"3"}),(0,q.jsx)("text",{y:"4",t
extAnchor:"middle",fontSize:"12",fill:"#111827",fontWeight:"700",children:l})]});case"wide":return(0,q.jsxs)("g",{children:[(0,q.jsx)("rect",{x:"-86",y:"-60",wi
dth:"172",height:"120",rx:"14",fill:Cl(e),stroke:"#111827",strokeWidth:"3"}),(0,q.jsx)("text",{y:"4",textAnchor:"middle",fontSize:"12",fill:"#111827",fontWeight
:"700",children:l})]});case"pcb":return(0,q.jsxs)("g",{children:[(0,q.jsx)("rect",{x:"-76",y:"-76",width:"152",height:"152",rx:"6",fill:Cl(e==="x"?"green":e),st
roke:"#14532d",strokeWidth:"2"}),(0,q.jsx)("rect",{x:"-50",y:"-50",width:"44",height:"30",fill:"url(#gBlack)"}),(0,q.jsx)("rect",{x:"10",y:"-52",width:"14",heig
ht:"14",fill:"#111827"}),(0,q.jsx)("circle",{cx:"46",cy:"-30",r:"14",fill:"url(#gBlue)"}),(0,q.jsx)("rect",{x:"-40",y:"10",width:"26",height:"10",fill:"#111827"
}),(0,q.jsx)("rect",{x:"0",y:"20",width:"40",height:"8",fill:"#111827"}),(0,q.jsx)("circle",{cx:"-30",cy:"50",r:"7",fill:"url(#gCopper)"}),(0,q.jsx)("circle",{c
x:"0",cy:"50",r:"7",fill:"url(#gCopper)"}),(0,q.jsx)("circle",{cx:"30",cy:"50",r:"7",fill:"url(#gCopper)"}),(0,q.jsx)("path",{d:"M-70,-66 L-20,-66 L-20,0 M50,0 
L50,60",stroke:"#fde68a",strokeWidth:"1.5",fill:"none"})]});case"coil":return(0,q.jsxs)("g",{children:[(0,q.jsx)("circle",{r:"70",fill:"#d1d5db",stroke:"#374151
",strokeWidth:"2"}),wp(6,42),(0,q.jsx)("circle",{r:"16",fill:"url(#gSteel)"})]});case"gear":return(0,q.jsxs)("g",{children:[(0,q.jsx)("circle",{r:"64",fill:Cl(e
),stroke:"#111827",strokeWidth:"2"}),Array.from({length:14},(a,n)=>(0,q.jsx)("rect",{x:"-6",y:"-78",width:"12",height:"16",fill:Cl(e),stroke:"#111827",transform
:`rotate(${n*360/14})`},n)),(0,q.jsx)("circle",{r:"14",fill:"#111827"}),(0,q.jsx)("circle",{r:"5",fill:"url(#gSteel)"})]});case"magnet":return(0,q.jsxs)("g",{ch
ildren:[(0,q.jsx)("circle",{r:"82",fill:"url(#gSteel)",stroke:"#374151",strokeWidth:"3"}),(0,q.jsx)("path",{d:"M-60,-30 A66,66 0 0 1 60,-30 L45,-18 A50,50 0 0 0
 -45,-18 Z",fill:"url(#gRed)"}),(0,q.jsx)("path",{d:"M-60,30 A66,66 0 0 0 60,30 L45,18 A50,50 0 0 1 -45,18 Z",fill:"url(#gBlue)"})]});case"chip":return(0,q.jsxs
)("g",{children:[(0,q.jsx)("rect",{x:"-50",y:"-50",width:"100",height:"100",rx:"6",fill:"url(#gBlack)",stroke:"#000",strokeWidth:"2"}),[-36,-18,0,18,36].map(a=>
(0,q.jsxs)("g",{children:[(0,q.jsx)("rect",{x:"-62",y:a-4,width:"12",height:"8",fill:"url(#gSteel)"}),(0,q.jsx)("rect",{x:"50",y:a-4,width:"12",height:"8",fill:
"url(#gSteel)"})]},a)),(0,q.jsx)("circle",{cx:"-34",cy:"-34",r:"5",fill:"#9ca3af"}),(0,q.jsx)("text",{y:"5",textAnchor:"middle",fontSize:"11",fill:"#e5e7eb",chi
ldren:l})]});case"cell":return(0,q.jsxs)("g",{children:[(0,q.jsx)("rect",{x:"-34",y:"-84",width:"68",height:"168",rx:"12",fill:Cl(e),stroke:"#111827",strokeWidt
h:"3"}),(0,q.jsx)("rect",{x:"-12",y:"-96",width:"24",height:"14",rx:"3",fill:"url(#gSteel)"}),(0,q.jsx)("text",{y:"6",textAnchor:"middle",fontSize:"12",fill:"#f
ff",fontWeight:"700",children:l})]});case"blade":return(0,q.jsxs)("g",{children:[[0,72,144,216,288].map(a=>(0,q.jsx)("path",{d:"M0,0 C26,-18 44,-52 16,-80 C-14,
-70 -18,-26 0,0",fill:Cl(e),stroke:"#111827",strokeWidth:"2",transform:`rotate(${a})`},a)),(0,q.jsx)("circle",{r:"12",fill:"url(#gSteel)"})]});case"spring":retu
rn(0,q.jsxs)("g",{children:[(0,q.jsx)("circle",{r:"70",fill:"#e5e7eb",stroke:"#374151",strokeWidth:"2"}),(0,q.jsx)("path",{d:"M0,0 m-8,0 a8,8 0 1 1 16,0 a16,16 
0 1 1 -32,0 a24,24 0 1 1 48,0 a32,32 0 1 1 -64,0 a40,40 0 1 1 80,0",fill:"none",stroke:"#6b7280",strokeWidth:"3"})]});case"disk":return(0,q.jsxs)("g",{children:
[(0,q.jsx)("circle",{r:"84",fill:"url(#gDark)",stroke:"#000",strokeWidth:"3"}),(0,q.jsx)("circle",{r:"60",fill:"#9ca3af",opacity:".6"}),(0,q.jsx)("circle",{r:"1
4",fill:"url(#gSteel)"}),(0,q.jsx)("path",{d:"M0,0 L70,40",stroke:"#e5e7eb",strokeWidth:"6"})]});case"lens":return(0,q.jsxs)("g",{children:[(0,q.jsx)("circle",{
r:"70",fill:"#1f2937",stroke:"#6b7280",strokeWidth:"6"}),(0,q.jsx)("circle",{r:"48",fill:"#1e3a8a"}),(0,q.jsx)("circle",{r:"22",fill:"#60a5fa",opacity:".8"}),(0
,q.jsx)("circle",{cx:"-12",cy:"-14",r:"6",fill:"#fff",opacity:".7"})]});case"plate":return(0,q.jsxs)("g",{children:[(0,q.jsx)("rect",{x:"-70",y:"-70",width:"140
",height:"140",rx:"6",fill:"#1f2937",stroke:"#000",strokeWidth:"2"}),[0,1,2,3].map(a=>[0,1,2,3].map(n=>(0,q.jsx)("rect",{x:-66+a*34,y:-66+n*34,width:"30",height
:"30",fill:Cl(e),stroke:"#111827"},a+"-"+n)))]});default:return(0,q.jsx)("g",{children:(0,q.jsx)("circle",{r:"70",fill:Cl(e)})})}},Lp=t=>{let e=[],l=/([+-])(\d)
/g,a,n=[];for(;a=l.exec(t);)for(let u=0;u<Number(a[2]);u++)n.push(a[1]);let i=n.length;return n.forEach((u,c)=>{let r=c/i*Math.PI*2+Math.PI/4+(i===2?Math.PI/4:0
);e.push({x:Math.round(Math.cos(r)*62),y:Math.round(Math.sin(r)*62),t:u})}),e},dt=(t,e,l,a,n,i)=>({id:t,group:e,name:l,intro:a,plug:i,layers:n.map((u,c)=>({id:t
+c,name:u[0],desc:u[1],screws:Lp(u[2]),draw:Up(u[3],u[4],u[5]||"")}))}),fn="الجهاز متوصّل بكهربا الحيط",Or="البطارية متوصّلة",Zh=[dt("stepper","موتورات","موتور 
خطوة (Stepper)","بيلف خطوة خطوة بزاوية معروفة. بيستخدموه في طابعات 3D والـ CNC.",[["الغطاء الأمامي","بيمسك البلية (bearing) والعمود.","+4","round","dark","STEP"
],["الملفات (Stator)","ملفات كتير بتتشغّل بالدور. كل نبضة بتحرّك الروتور خطوة صغيرة.","","coil","copper"],["الروتور المسنّن","مغناطيس بأسنان كتير. الأسنان هي ال
لي بتخلّي الخطوة صغيرة (مثلاً ١.٨ درجة).","","gear","gray"]]),dt("gearmotor","موتورات","موتور بجير (TT الأصفر)","الموتور اللي في عربيات الأردوينو. موتور صغير مع
 علبة تروس.",[["غطاء علبة التروس","بلاستيك أصفر بيقفل التروس.","+3","wide","yellow","GEAR"],["التروس","تروس بتقلّل السرعة وتزوّد العزم، عشان العربية تتحرك بقوة.
","","gear","orange"],["موتور DC","موتور عادي صغير سرعته عالية. التروس بتبطّأه.","-2","round","gray","DC"]]),dt("servo","موتورات","سيرفو (SG90)","موتور بيروح لز
اوية معينة ويثبت. بيتحكم فيه الأردوينو بنبضات.",[["الغطاء العلوي","بيحمي التروس.","+4","wide","blue","SERVO"],["التروس البلاستيك","تروس بتقلّل سرعة الموتور وتزو
ّد العزم.","","gear","white"],["لوحة التحكم والبوتنشيومتر","بتقارن الزاوية الحالية (من البوتنشيومتر) بالمطلوبة وتحرّك الموتور لحد ما يتساووا.","+2","pcb","x"]])
,dt("bldc","موتورات","موتور بدون فرش (Drone BLDC)","موتور الدرون. مفيش فرش كربون، وبيتحكم فيه ESC.",[["الجرس الخارجي والمغناطيسات","الجزء اللي بيلف بالمغناطيسات
 حوالين الملفات.","+2","magnet","x"],["الملفات الثابتة","اتنا عشر ملف بيتشغّلوا بالتتابع من ESC عشان يلفّوا الجرس.","","coil","copper"]]),dt("vib","موتورات","مو
تور الاهتزاز (موبايل)","موتور صغير بوزن غير متوازن بيعمل الرجّة.",[["الغلاف المعدني","علبة صغيرة.","-1","round","gray","VIB"],["الوزن غير المتوازن","نص دايرة تق
يلة على العمود. لما يلف بتهزّ الجهاز.","","spring","gray"]]),dt("univ","موتورات","موتور غسالة/خلاط (Universal)","موتور بيشتغل على كهربا الحيط وبيلف بسرعة عالية.
",[["الغطاء","بيمسك الفرش.","+3","round","dark","UNIV"],["الفرش والكومتيتور","فرش كربون بتوصّل الكهربا للروتور.","-2","spring","gray"],["الروتور والستاتور","ملف
ات كتير على الروتور والستاتور.","","coil","copper"]],fn),dt("starter","عربية","مارش عربية (Starter)","موتور قوي بيلف محرك العربية أول ما تلف المفتاح. بياخد تيار
 كبير جدًا.",[["الغطاء الأمامي","بيمسك العمود والترس الصغير (Pinion).","+3","round","dark","STARTER"],["السولونويد","مغناطيس كهربا بيزق الترس لقدام وبيقفل مفتاح
 التيار الكبير.","+2","box","gray","SOL"],["الروتور والفرش","ملفات سميكة ومغناطيسات قوية.","","coil","copper"]],Or),dt("wiper","عربية","موتور مساحات العربية","م
وتور صغير بعلبة ترس دودة.",[["الغطاء","بيقفل علبة الترس.","+3","wide","dark","WIPER"],["الترس الدودة","بيحوّل لفّة الموتور السريعة لحركة بطيئة قوية.","","gear",
"gray"],["الموتور","موتور DC بمغناطيس.","-2","round","gray","DC"]],Or),dt("horn","عربية","كلاكس العربية","بيعمل صوت بحديدة بتتهز بسرعة.",[["الغطاء","بيحمي الغشا
ء.","+2","round","dark","HORN"],["الغشاء والذراع","ذراع بتتحرك بمغناطيس كهربا وبتزعق.","","spring","gray"]],Or),dt("fuelpump","عربية","طلمبة بنزين كهربا","موتور
 جوه علبة بيزق البنزين.",[["الغطاء","بيقفل العلبة.","+3","round","dark","PUMP"],["المروحة والموتور","مروحة صغيرة على موتور DC.","","blade","blue"]],Or),dt("dril
l","أدوات","شنيور (دريل) كهربا","أداة فيها موتور وتروس وزرار سرعة.",[["الغلاف الجانبي","نصّين بلاستيك مثبّتين بمسامير.","+4","wide","orange","DRILL"],["الزرار و
كنترول السرعة","لوحة صغيرة بتغيّر الفولت للموتور حسب ضغطك.","+2","pcb","x"],["علبة التروس","بتقلّل السرعة وتزوّد العزم.","","gear","gray"],["الموتور","ملفات ومغ
ناطيس.","","coil","copper"]],fn),dt("blender","أدوات","خلاط","موتور قوي وسكاكين.",[["القاعدة السفلية","بتغطي الموتور.","+4","box","white","BASE"],["لوحة التحكم 
والريشة","مفتاح ومقاومة.","","pcb","x"],["الموتور","موتور عمومي (Universal).","","coil","copper"]],fn),dt("hairdryer","أدوات","سشوار","مروحة وسلك سخّان.",[["الغ
لاف","نصّين بلاستيك.","+3","wide","red","DRYER"],["سلك السخّان","سلك بيسخّن لما التيار يعدّي فيه.","","spring","orange"],["المروحة","بتزق الهوا على السلك.","","
blade","blue"]],fn),dt("toothbrush","أدوات","فرشة أسنان كهربا","بطارية وموتور صغير.",[["الغطاء","بيقفل الجهاز.","-2","cell","white","BRUSH"],["البطارية","بطارية
 قابلة للشحن.","","cell","green","3.7V"],["الموتور","موتور اهتزاز.","","round","gray","DC"]]),dt("razor","أدوات","ماكينة حلاقة","موتور ونصل.",[["رأس النصل","شبك
ة ونصل.","+3","round","gray","BLADE"],["اللوحة والبطارية","شحن وحماية.","+2","pcb","x"],["الموتور","موتور DC.","","round","gray","DC"]]),dt("flash","أجهزة","كشّ
اف (ليد)","بطاريات ودايرة LED.",[["الغطاء الخلفي","بيتفك بالدوران.","-2","round","dark","BACK"],["البطاريات","ثلاث بطاريات.","","cell","copper","1.5V"],["دايرة 
الـ LED","مقاومة وLED وزرار.","+2","pcb","x"]]),dt("powerbank","أجهزة","باور بانك","بطارية ليثيوم ودايرة حماية.",[["الغطاء البلاستيك","بيحمي الجزء الداخلي.","+4
","wide","white","POWER"],["دايرة الحماية والرفع","بتحمي من القصر وبترفّع من 3.7 لـ 5 فولت.","+2","pcb","x"],["خلية الليثيوم","بطارية ليثيوم أيون. في الحقيقة لو
 اتثقبت ممكن تولّع، فما تفكهاش في الحقيقة.","","cell","blue","3.7V"]]),dt("mouse","أجهزة","ماوس","حساس ضوئي وزراير.",[["الغطاء العلوي","الزراير والعجلة.","+2","
wide","gray","MOUSE"],["لوحة الدوائر","بتقرأ الزراير والحساس.","+2","pcb","x"],["الحساس الضوئي","كاميرا صغيرة بتصوّر السطح آلاف المرات في الثانية.","","lens","d
ark"]]),dt("keyboard","أجهزة","كيبورد","مفاتيح وأغشية ولوحة.",[["الغطاء العلوي والمفاتيح","مفاتيح بلاستيك.","+4","wide","gray","KEYS"],["الأغشية","طبقتين رقيقتي
ن بيقفلوا لما تضغط.","","spring","white"],["لوحة المتحكم","بتحوّل الضغطة لكود.","+2","pcb","x"]]),dt("speaker","أجهزة","سماعة","مغناطيس وملف وغشاء.",[["الغطاء",
"بيحمي الغشاء.","+4","round","dark","SPK"],["الغشاء والملف","الملف بيتحرك بين المغناطيس وبيحرّك الهوا.","","coil","copper"],["المغناطيس","مغناطيس دايري قوي.",""
,"magnet","x"]]),dt("buzzer","أجهزة","بازر (جرس صغير)","بيعمل صوت لما تديه نبضات.",[["الغلاف","بلاستيك أسود.","-1","round","black","BUZ"],["الغشاء","قرص معدني ب
يتهز.","","disk","gray"]]),dt("doorbell","أجهزة","جرس باب","ملف ومطرقة.",[["الغطاء","بيقفل الجرس.","+2","wide","white","BELL"],["الملف والمطرقة","الملف بيشدّ ال
مطرقة على الجرس.","","coil","copper"]],fn),dt("solenoid","أجهزة","سولونويد (مغناطيس كهربا)","ملف بيشدّ عمود حديد.",[["الغلاف","علبة معدن.","+2","box","gray","SO
L"],["الملف والعمود","لما الكهربا بتعدّي يشدّ العمود.","","coil","copper"]]),dt("hdd","أجهزة","هارد ديسك (HDD)","أقراص بتلف وذراع بتقرا.",[["الغطاء المعدني","بي
حمي الأقراص من التراب.","+6","wide","gray","HDD"],["الذراع والمغناطيس","ملف بيحرّك الذراع بسرعة بين المغناطيسات.","","magnet","x"],["الأقراص","أقراص ألومنيوم بت
تسجّل عليها بياناتك مغناطيسيًا.","","disk","gray"],["لوحة الدوائر","بتتحكم في الموتور والذراع.","+4","pcb","x"]]),dt("dvd","أجهزة","مشغّل CD/DVD","ليزر وموتور و
ترس.",[["الغطاء","معدن.","+4","wide","gray","DVD"],["وحدة الليزر","بتقرا الحفر على القرص بضوء ليزر.","","lens","dark"],["موتور القرص","بيلف القرص.","","round","
gray","DC"]]),dt("phone","أجهزة","موبايل قديم","شاشة وبطارية ولوحة.",[["الغطاء الخلفي","مثبّت بمسامير صغيرة.","+4","box","dark","PHONE"],["البطارية","ليثيوم. في
 الحقيقة خطر لو اتكسرت.","","cell","blue","3.7V"],["اللوحة الأم","فيها المعالج والذاكرة وكل شيء.","+3","pcb","x"],["الكاميرا","عدسة وحساس.","","lens","dark"]]),
dt("remote","أجهزة","ريموت تلفزيون","LED أشعة تحت الحمراء.",[["الغطاء الخلفي","بيتفك بمسمارين.","+2","box","dark","REMOTE"],["اللوحة","مصفوفة مفاتيح ورقاقة.",""
,"pcb","x"],["ليد الأشعة","بيبعت نبضات مش بتتشاف.","","chip","black","IR"]]),dt("rccar","أجهزة","عربية ريموت","موتورين ولوحة استقبال.",[["الهيكل العلوي","جسم ال
عربية.","+4","wide","red","RC CAR"],["لوحة الاستقبال","بتستقبل أوامر الريموت وبتشغّل الموتورين.","+2","pcb","x"],["موتور وتروس","موتور صغير بجير.","","gear","ye
llow"]]),dt("hcsr04","حساسات","حساس مسافة HC-SR04","بيبعت موجات صوتية ويقيس زمن رجوعها.",[["الغطاء المعدني","بيحمي المرسل والمستقبل.","+2","wide","blue","HC-SR0
4"],["المرسل والمستقبل","عينين بيبعتوا ويستقبلوا الصوت.","","lens","gray"],["اللوحة","رقاقة بتحسب الزمن.","","chip","black","IC"]]),dt("xfmr","أجهزة","محوّل كهر
با كبير","بينزّل الفولت.",[["العلبة","بتحمي اللفّات.","+4","box","dark","XFMR"],["اللفّات","لفّتين من النحاس على قلب حديد.","","coil","copper"],["قلب الحديد","ش
رائح حديد بتقوّي المجال.","","plate","gray"]],fn),dt("breaker","أجهزة","قاطع كهربا (Breaker)","بيفصل لو التيار زاد.",[["الغطاء","بلاستيك.","+2","box","white","B
RK"],["الشريحة الحرارية والمغناطيس","الحرارة بتفصل لو الحمل طويل، والمغناطيس بيفصل لو قصر.","","spring","gray"]],fn),dt("solar","أجهزة","لمبة حديقة بالطاقة الشم
سية","خلية شمسية وبطارية وLED.",[["الغطاء","بلاستيك شفاف.","+3","round","clear","SOLAR"],["اللوحة","مفتاح ضوء ودايرة شحن.","+2","pcb","x"],["الخلية الشمسية","سي
ليكون بيحوّل الضوء لكهربا.","","plate","blue"]])];var M=Tt(kt()),sn=(t,e,l)=>(0,M.jsxs)("linearGradient",{id:t,x1:"0",y1:"0",x2:"1",y2:"1",children:[(0,M.jsx)("
stop",{offset:"0",stopColor:e}),(0,M.jsx)("stop",{offset:"1",stopColor:l})]}),Hp=()=>(0,M.jsxs)("defs",{children:[sn("gSteel","#e5e7eb","#6b7280"),sn("gDark","#
4b5563","#111827"),sn("gCopper","#fdba74","#b45309"),sn("gGreen","#22c55e","#166534"),sn("gRed","#f87171","#991b1b"),sn("gBlue","#60a5fa","#1e3a8a"),sn("gBlack"
,"#374151","#030712"),(0,M.jsxs)("radialGradient",{id:"gScrew",cx:".35",cy:".3",children:[(0,M.jsx)("stop",{offset:"0",stopColor:"#f9fafb"}),(0,M.jsx)("stop",{o
ffset:"1",stopColor:"#6b7280"})]})]}),Js=(t,e,l="url(#gCopper)")=>Array.from({length:t},(a,n)=>{let i=n/t*Math.PI*2;return(0,M.jsx)("ellipse",{cx:Math.cos(i)*e,
cy:Math.sin(i)*e,rx:e*.55,ry:e*.3,transform:`rotate(${i*180/Math.PI} ${Math.cos(i)*e} ${Math.sin(i)*e})`,fill:l,stroke:"#7c2d12",strokeWidth:"1.5"},n)}),kp=[{id
:"motor",name:"موتور كهربا (DC)",intro:"موتور صغير زي اللي في الألعاب والمراوح. شوف جواه إيه.",layers:[{id:"cap",name:"الغطاء الخلفي (End cap)",desc:"بلاستيك بي
قفل الموتور وبيمسك الفرش. فيه فتحتين للأسلاك.",screws:[{x:-52,y:0,t:"+"},{x:52,y:0,t:"+"}],draw:()=>(0,M.jsxs)("g",{children:[(0,M.jsx)("circle",{r:"80",fill:"u
rl(#gBlack)",stroke:"#000",strokeWidth:"2"}),(0,M.jsx)("circle",{r:"26",fill:"#1f2937",stroke:"#6b7280"}),(0,M.jsx)("circle",{r:"8",fill:"url(#gSteel)"}),(0,M.j
sx)("rect",{x:"-12",y:"-78",width:"9",height:"16",fill:"url(#gCopper)"}),(0,M.jsx)("rect",{x:"3",y:"-78",width:"9",height:"16",fill:"url(#gCopper)"})]})},{id:"b
rush",name:"الفرش الكربون (Brushes)",desc:"قطعتين كربون بتلمس الكومتيتور وهي بتلف، وبيوصّلوا الكهربا للملف الدوّار.",screws:[{x:0,y:-50,t:"-"},{x:0,y:50,t:"-"}]
,draw:()=>(0,M.jsxs)("g",{children:[(0,M.jsx)("circle",{r:"80",fill:"#9ca3af",stroke:"#374151",strokeWidth:"2"}),(0,M.jsx)("rect",{x:"-18",y:"-40",width:"36",he
ight:"22",rx:"3",fill:"url(#gBlack)"}),(0,M.jsx)("rect",{x:"-18",y:"18",width:"36",height:"22",rx:"3",fill:"url(#gBlack)"}),(0,M.jsx)("circle",{r:"14",fill:"url
(#gCopper)",stroke:"#7c2d12"})]})},{id:"can",name:"الجسم المعدني والمغناطيسات",desc:"العلبة الصلب فيها مغناطيسين قدام بعض. المجال المغناطيسي بتاعهم هو اللي بيزق
 الملف فيلف.",screws:[],draw:()=>(0,M.jsxs)("g",{children:[(0,M.jsx)("circle",{r:"82",fill:"url(#gSteel)",stroke:"#374151",strokeWidth:"3"}),(0,M.jsx)("path",{d
:"M-60,-30 A66,66 0 0 1 60,-30 L45,-18 A50,50 0 0 0 -45,-18 Z",fill:"url(#gRed)",stroke:"#7f1d1d"}),(0,M.jsx)("path",{d:"M-60,30 A66,66 0 0 0 60,30 L45,18 A50,5
0 0 0 1 -45,18 Z",fill:"url(#gBlue)",stroke:"#1e3a8a"}),(0,M.jsx)("text",{y:"-32",textAnchor:"middle",fontSize:"12",fill:"#fff",fontWeight:"700",children:"N"}),
(0,M.jsx)("text",{y:"42",textAnchor:"middle",fontSize:"12",fill:"#fff",fontWeight:"700",children:"S"})]})},{id:"rotor",name:"الروتور (الملف الدوّار)",desc:"لفّا
ت سلك نحاس حوالين قلب حديد. لما الكهربا تعدّي فيها بتتحوّل لمغناطيس وتلف.",screws:[],draw:()=>(0,M.jsxs)("g",{children:[Js(3,30),(0,M.jsx)("circle",{r:"14",fill
:"url(#gCopper)",stroke:"#7c2d12",strokeWidth:"2"}),(0,M.jsx)("circle",{r:"5",fill:"url(#gSteel)"})]})}]},{id:"charger",name:"شاحن موبايل",plug:"الشاحن متوصّل ب
الكهربا",intro:"الشاحن فيه كهربا ٢٢٠ فولت جواه. لازم تفصله الأول.",layers:[{id:"shell",name:"الغلاف البلاستيك",desc:"بيعزل الكهربا العالية عن إيدك.",screws:[{x:
-50,y:-70,t:"+"},{x:50,y:70,t:"+"}],draw:()=>(0,M.jsxs)("g",{children:[(0,M.jsx)("rect",{x:"-62",y:"-85",width:"124",height:"170",rx:"14",fill:"#f3f4f6",stroke:
"#9ca3af",strokeWidth:"3"}),(0,M.jsx)("rect",{x:"-16",y:"60",width:"32",height:"14",rx:"3",fill:"url(#gBlack)"}),(0,M.jsx)("rect",{x:"-22",y:"-95",width:"14",he
ight:"14",fill:"url(#gSteel)"}),(0,M.jsx)("rect",{x:"8",y:"-95",width:"14",height:"14",fill:"url(#gSteel)"})]})},{id:"pcb",name:"لوحة الدوائر (PCB)",desc:"اللوح
ة الخضرا عليها الدايودات والمكثف الكبير. المكثف بيفضل شاحن كهربا حتى بعد الفصل، عشان كده ما تلمسوش في جهاز حقيقي.",screws:[{x:-48,y:66,t:"-"},{x:48,y:-66,t:"-"}
],draw:()=>(0,M.jsxs)("g",{children:[(0,M.jsx)("rect",{x:"-58",y:"-80",width:"116",height:"160",rx:"6",fill:"url(#gGreen)",stroke:"#14532d",strokeWidth:"2"}),(0
,M.jsx)("rect",{x:"-44",y:"-62",width:"38",height:"52",rx:"3",fill:"url(#gBlack)"}),(0,M.jsx)("circle",{cx:"30",cy:"-35",r:"20",fill:"url(#gBlue)",stroke:"#1e3a
8a"}),(0,M.jsx)("text",{x:"30",y:"-31",textAnchor:"middle",fontSize:"9",fill:"#fff",children:"400V"}),(0,M.jsx)("rect",{x:"-30",y:"20",width:"24",height:"10",fi
ll:"#111827"}),(0,M.jsx)("rect",{x:"6",y:"28",width:"30",height:"8",fill:"#111827"}),(0,M.jsx)("path",{d:"M-52,-72 L-10,-72 L-10,-20 M40,10 L40,60",stroke:"#fde
68a",strokeWidth:"1.5",fill:"none"})]})},{id:"xfmr",name:"المحوّل (Transformer)",desc:"لفّتين سلك حوالين قلب حديد. بينزّل الفولت العالي (٢٢٠) لـ ٥ فولت ينفع الم
وبايل.",screws:[],draw:()=>(0,M.jsxs)("g",{children:[(0,M.jsx)("rect",{x:"-46",y:"-36",width:"92",height:"72",rx:"6",fill:"url(#gCopper)",stroke:"#7c2d12",strok
eWidth:"2"}),(0,M.jsx)("rect",{x:"-30",y:"-24",width:"60",height:"48",fill:"url(#gDark)"}),(0,M.jsx)("rect",{x:"-4",y:"-36",width:"8",height:"72",fill:"url(#gSt
eel)"})]})}]},{id:"fan",name:"مروحة مكتب",plug:"المروحة متوصّلة بالكهربا",intro:"مروحة صغيرة. هنفك الشبك، بعدين الريشة، وهنشوف الموتور.",layers:[{id:"grille",na
me:"الشبك الأمامي",desc:"بيحمي إيدك من الريشة وهي بتلف.",screws:[{x:-62,y:-62,t:"+"},{x:62,y:-62,t:"+"},{x:0,y:70,t:"+"}],draw:()=>(0,M.jsxs)("g",{children:[(0,
M.jsx)("circle",{r:"88",fill:"rgba(255,255,255,.2)",stroke:"#6b7280",strokeWidth:"3"}),[20,40,60,80].map(t=>(0,M.jsx)("circle",{r:t,fill:"none",stroke:"#9ca3af"
,strokeWidth:"2"},t)),[0,45,90,135].map(t=>(0,M.jsx)("line",{x1:"0",y1:"-88",x2:"0",y2:"88",stroke:"#9ca3af",strokeWidth:"2",transform:`rotate(${t})`},t))]})},{
id:"blade",name:"الريشة",desc:"ريشة بلاستيك مايلة. وهي بتلف بتزق الهوا لقدام.",screws:[{x:0,y:0,t:"-"}],draw:()=>(0,M.jsxs)("g",{children:[[0,120,240].map(t=>(0
,M.jsx)("path",{d:"M0,0 C30,-20 50,-60 20,-78 C-10,-70 -20,-30 0,0",fill:"url(#gBlue)",stroke:"#1e3a8a",strokeWidth:"2",transform:`rotate(${t})`},t)),(0,M.jsx)(
"circle",{r:"12",fill:"url(#gSteel)"})]})},{id:"m",name:"موتور المروحة",desc:"نفس فكرة الموتور: مغناطيس وملفات. هنا بيشتغل على ٢٢٠ فولت متردد.",screws:[],draw:(
)=>(0,M.jsxs)("g",{children:[(0,M.jsx)("circle",{r:"50",fill:"url(#gSteel)",stroke:"#374151",strokeWidth:"3"}),Js(4,24),(0,M.jsx)("circle",{r:"9",fill:"url(#gDa
rk)"})]})}]},{id:"relay",name:"ريليه (Relay)",intro:"مفتاح بيتفتح ويتقفل بمغناطيس كهربا. بيستخدمه الأردوينو يتحكم في حاجة قوية.",layers:[{id:"cover",name:"الغطا
ء الشفاف",desc:"بيحمي الأجزاء من التراب.",screws:[{x:-60,y:-44,t:"+"},{x:60,y:44,t:"+"}],draw:()=>(0,M.jsxs)("g",{children:[(0,M.jsx)("rect",{x:"-76",y:"-56",wi
dth:"152",height:"112",rx:"8",fill:"rgba(147,197,253,.55)",stroke:"#2563eb",strokeWidth:"3"}),(0,M.jsx)("text",{y:"6",textAnchor:"middle",fontSize:"14",fill:"#1
e3a8a",fontWeight:"700",children:"5V RELAY"})]})},{id:"coil",name:"الملف (Coil)",desc:"لما تدّيه ٥ فولت يبقى مغناطيس ويشدّ الذراع.",screws:[{x:-52,y:0,t:"-"}],d
raw:()=>(0,M.jsxs)("g",{children:[(0,M.jsx)("rect",{x:"-60",y:"-36",width:"70",height:"72",rx:"6",fill:"url(#gCopper)",stroke:"#7c2d12",strokeWidth:"2"}),(0,M.j
sx)("rect",{x:"-60",y:"-36",width:"70",height:"72",fill:"none",stroke:"#7c2d12",strokeDasharray:"3 4"})]})},{id:"contact",name:"الذراع والملامسات",desc:"الذراع 
بتتحرك فتوصل أو تفصل الدايرة القوية.",screws:[],draw:()=>(0,M.jsxs)("g",{children:[(0,M.jsx)("rect",{x:"-10",y:"-8",width:"80",height:"16",rx:"3",fill:"url(#gSt
eel)",stroke:"#374151"}),(0,M.jsx)("circle",{cx:"64",cy:"-14",r:"8",fill:"url(#gCopper)"}),(0,M.jsx)("circle",{cx:"64",cy:"14",r:"8",fill:"url(#gCopper)"})]})}]
},{id:"alt",name:"دينامو عربية (Alternator)",plug:"البطارية متوصّلة بالدينامو",intro:"بيولّد الكهربا لما المحرك يلف. افصل البطارية الأول.",layers:[{id:"rear",na
me:"الغطاء الخلفي",desc:"بيحمي الدايودات والمنظّم.",screws:[{x:-60,y:-50,t:"+"},{x:60,y:-50,t:"+"},{x:0,y:76,t:"+"}],draw:()=>(0,M.jsxs)("g",{children:[(0,M.jsx
)("circle",{r:"88",fill:"url(#gDark)",stroke:"#000",strokeWidth:"3"}),[0,60,120,180,240,300].map(t=>(0,M.jsx)("rect",{x:"-5",y:"-82",width:"10",height:"26",fill
:"#111827",transform:`rotate(${t})`},t)),(0,M.jsx)("circle",{r:"22",fill:"url(#gSteel)"})]})},{id:"reg",name:"المنظّم والدايودات",desc:"الدايودات بتحوّل المتردد
 لمستمر عشان البطارية. والمنظّم بيثبّت الفولت على ١٤ فولت تقريبًا.",screws:[{x:-40,y:56,t:"-"},{x:40,y:56,t:"-"}],draw:()=>(0,M.jsxs)("g",{children:[(0,M.jsx)("
circle",{r:"86",fill:"#9ca3af",stroke:"#374151",strokeWidth:"2"}),(0,M.jsx)("rect",{x:"-40",y:"-60",width:"80",height:"26",rx:"4",fill:"url(#gGreen)"}),(0,M.jsx
)("rect",{x:"-30",y:"-20",width:"60",height:"18",rx:"4",fill:"url(#gBlack)"}),[-30,-10,10,30].map(t=>(0,M.jsx)("circle",{cx:t,cy:"20",r:"7",fill:"url(#gCopper)"
},t))]})},{id:"stator",name:"الاستاتور (الملفات الثابتة)",desc:"ثلاث مجموعات ملفات ثابتة. المجال المغناطيسي الدوّار بيولّد فيها كهربا.",screws:[],draw:()=>(0,M.
jsxs)("g",{children:[(0,M.jsx)("circle",{r:"84",fill:"url(#gSteel)",stroke:"#374151",strokeWidth:"3"}),Js(6,56),(0,M.jsx)("circle",{r:"30",fill:"#e5e7eb"})]})},
{id:"rot",name:"الروتور (المجال المتحرك)",desc:"قلب حديد بمخالب ملفوف عليه سلك. بياخد كهربا قليلة من البطارية فيبقى مغناطيس قوي وهو بيلف.",screws:[],draw:()=>(0
,M.jsxs)("g",{children:[[0,45,90,135,180,225,270,315].map(t=>(0,M.jsx)("path",{d:"M-7,-28 L-14,-62 L14,-62 L7,-28 Z",fill:"url(#gSteel)",stroke:"#374151",transf
orm:`rotate(${t})`},t)),(0,M.jsx)("circle",{r:"22",fill:"url(#gCopper)",stroke:"#7c2d12",strokeWidth:"2"}),(0,M.jsx)("circle",{r:"8",fill:"url(#gDark)"})]})}]}]
,Rr=[...kp.map(t=>({...t,group:t.id==="alt"?"عربية":t.id==="motor"?"موتورات":"أجهزة"})),...Zh],Kh=180,Jh=185,Ws={x:292,y:392},Bp=.9;function Wh(){let[t,e]=(0,qt
.useState)(0),[l,a]=(0,qt.useState)(""),n=Rr[t],[i,u]=(0,qt.useState)("+"),[c,r]=(0,qt.useState)({}),[o,g]=(0,qt.useState)({}),[h,s]=(0,qt.useState)(!!n.plug),[
p,x]=(0,qt.useState)("اسحب المفك (تحت على اليمين) وحطّه على مسمار وسيبه ماسك لحد ما يتفك."),[T,w]=(0,qt.useState)(null),[d,f]=(0,qt.useState)(0),[,y]=(0,qt.useS
tate)(0),S=(0,qt.useRef)(null),C=(0,qt.useRef)({...Ws}),G=(0,qt.useRef)(!1),U=(0,qt.useRef)({}),_=(0,qt.useRef)(null),X=(0,qt.useRef)(0),L=(j=t)=>{e(j),r({}),g(
{}),f(0),w(null),U.current={},s(!!Rr[j].plug),x("اسحب المفك وحطّه على مسمار وسيبه ماسك لحد ما يتفك."),C.current={...Ws}},z=n.layers.find(j=>!o[j.id]),k=j=>j.scr
ews.filter((ot,At)=>!c[n.id+":"+j.id+":"+At]).length,Y=j=>{let ot=S.current,At=ot.createSVGPoint();At.x=j.clientX,At.y=j.clientY;let ft=At.matrixTransform(ot.ge
tScreenCTM().inverse());return{x:ft.x,y:ft.y}},B=j=>({x:j.x,y:j.y-30});(0,qt.useEffect)(()=>{let j=0,ot=performance.now(),At=ft=>{let cl=Math.min(.05,(ft-ot)/1e
3);if(ot=ft,G.current&&z&&k(z)>0){let te=C.current,aa=!1;z.screws.forEach((Le,Yt)=>{let rl=n.id+":"+z.id+":"+Yt;if(!c[rl]&&Math.hypot(Kh+Le.x-te.x,Jh+Le.y-te.y)
<16){if(aa=!0,h){ft-X.current>2500&&(X.current=ft,x('⚡ الجهاز متوصّل بالكهربا! في الحقيقة ده خطر. اضغط "افصل الكهربا" الأول.'));return}if(Le.t!==i){u(Le.t),x("غ
يّرت البِت لوحده للنوع الصح ("+(Le.t==="+"?"صليبة +":"سلوت −")+"). كمّل.");return}U.current[rl]=(U.current[rl]||0)+cl/Bp,U.current[rl]>=1&&(r(na=>({...na,[rl]:!
0})),f(na=>na+1),x("اتفك مسمار! كمّل."))}})}y(te=>(te+1)%1e6),j=requestAnimationFrame(At)};return j=requestAnimationFrame(At),()=>cancelAnimationFrame(j)},[t,c,
h,i,o]);let P=j=>{try{S.current.setPointerCapture(j.pointerId)}catch{}let ot=Y(j);G.current=!0,C.current=B(ot)},$=j=>{j.preventDefault(),j.stopPropagation(),P(j
)},Nt=j=>{let ot=Y(j);if(_.current){_.current.dx=ot.x-_.current.sx,_.current.dy=ot.y-_.current.sy;return}G.current&&(C.current=B(ot))},Kt=()=>{if(_.current){let
 j=_.current;if(_.current=null,Math.hypot(j.dx,j.dy)>60){let ot=n.layers.find(At=>At.id===j.id);g(At=>({...At,[j.id]:!0})),w(ot.name+": "+ot.desc),x("طلّعت القط
عة. "+(n.layers.filter(At=>!o[At.id]).length>1?"كمّل للي تحتها.":"خلّصت الجهاز كله!"))}return}G.current=!1,C.current={...Ws}},la=(j,ot)=>{if(j.preventDefault(),
k(ot)>0)return;j.stopPropagation();try{S.current.setPointerCapture(j.pointerId)}catch{}let At=Y(j);_.current={id:ot.id,sx:At.x,sy:At.y,dx:0,dy:0}},Ke=n.layers.e
very(j=>o[j.id]),ul=C.current;return(0,M.jsxs)("div",{className:"lab-panel",children:[(0,M.jsx)("div",{className:"lab-label",children:"اختار جهاز تفكه"}),(0,M.j
sx)("input",{className:"file-input",placeholder:`دوّر على جهاز (${Rr.length} جهاز)`,value:l,onChange:j=>a(j.target.value)}),(0,M.jsx)("div",{className:"lab-btns
",style:{maxHeight:150,overflowY:"auto"},children:Rr.map((j,ot)=>!l.trim()||(j.name+" "+j.group).toLowerCase().includes(l.trim().toLowerCase())?(0,M.jsx)("butto
n",{type:"button",className:"lab-opt "+(ot===t?"is-right":""),onClick:()=>L(ot),children:j.name},j.id):null)}),(0,M.jsx)("p",{className:"lab-hint",children:n.in
tro}),n.plug&&(0,M.jsx)("div",{className:"lab-btns",children:(0,M.jsx)("button",{type:"button",className:"lab-opt "+(h?"":"is-right"),onClick:()=>{s(j=>!j),x(h?
"فصلت الكهربا. دلوقتي آمن تفك.":"رجّعت التوصيل (خطر).")},children:h?"🔌 افصل الكهربا":"✔ الكهربا مفصولة"})}),(0,M.jsxs)("div",{className:"lab-btns",children:[(0,
M.jsx)("span",{className:"lab-hint",children:"بِت المفك:"}),(0,M.jsx)("button",{type:"button",className:"lab-opt "+(i==="+"?"is-right":""),onClick:()=>u("+"),ch
ildren:"صليبة +"}),(0,M.jsx)("button",{type:"button",className:"lab-opt "+(i==="-"?"is-right":""),onClick:()=>u("-"),children:"سلوت −"}),(0,M.jsxs)("span",{clas
sName:"lab-hint",children:["مسامير في الجيب: ",d]})]}),(0,M.jsxs)("svg",{ref:S,viewBox:"0 0 360 440",className:"lab-svg",onDragStart:j=>j.preventDefault(),onCon
textMenu:j=>j.preventDefault(),style:{userSelect:"none",WebkitUserSelect:"none",direction:"ltr",touchAction:"none",background:"radial-gradient(circle at 50% 40%
,#fff,#e5efee)",maxWidth:520},onPointerMove:Nt,onPointerUp:Kt,onPointerCancel:Kt,role:"group","aria-label":"طاولة الفك",children:[(0,M.jsx)(Hp,{}),(0,M.jsx)("re
ct",{x:"0",y:"0",width:"360",height:"440",fill:"none"}),Ke&&(0,M.jsx)("text",{x:"180",y:"190",textAnchor:"middle",fontSize:"16",fill:"#0f766e",fontWeight:"700",
children:"فكّيت الجهاز كله! 🎉"}),[...n.layers].reverse().map(j=>{if(o[j.id])return null;let ot=_.current&&_.current.id===j.id,At=ot?_.current.dx:0,ft=ot?_.curre
nt.dy:0,cl=j===z&&k(j)===0;return(0,M.jsxs)("g",{transform:`translate(${Kh+At},${Jh+ft})`,onPointerDown:te=>la(te,j),style:{cursor:cl?"grab":"default"},opacity:
ot?.85:1,children:[j.draw(),cl&&(0,M.jsx)("text",{y:-102,textAnchor:"middle",fontSize:"11",fill:"#0f766e",fontWeight:"700",children:"اسحب القطعة بعيد"}),j.screw
s.map((te,aa)=>{let Le=n.id+":"+j.id+":"+aa;if(c[Le])return null;let Yt=Math.min(1,U.current[Le]||0);return(0,M.jsxs)("g",{transform:`translate(${te.x},${te.y})
 scale(${1+Yt*.3}) rotate(${Yt*720})`,children:[(0,M.jsx)("circle",{r:"9",fill:"url(#gScrew)",stroke:"#374151",strokeWidth:"1.5"}),te.t==="+"?(0,M.jsxs)("g",{st
roke:"#374151",strokeWidth:"2.2",children:[(0,M.jsx)("line",{x1:"-5",y1:"0",x2:"5",y2:"0"}),(0,M.jsx)("line",{x1:"0",y1:"-5",x2:"0",y2:"5"})]}):(0,M.jsx)("line"
,{x1:"-6",y1:"0",x2:"6",y2:"0",stroke:"#374151",strokeWidth:"2.6"})]},aa)})]},j.id)}),(0,M.jsx)("rect",{x:"236",y:"380",width:"112",height:"50",rx:"10",fill:"#f
3f4f6",stroke:"#9ca3af",strokeDasharray:"4 4"}),(0,M.jsx)("text",{x:"292",y:"425",textAnchor:"middle",fontSize:"10",fill:"#6b7280",children:"صندوق العدّة"}),(0,
M.jsxs)("g",{transform:`translate(${ul.x},${ul.y}) rotate(0)`,onPointerDown:$,style:{cursor:"grab",touchAction:"none"},children:[(0,M.jsx)("circle",{cx:"0",cy:"
30",r:"26",fill:"transparent"}),(0,M.jsx)("rect",{x:"-3",y:"0",width:"6",height:"30",fill:"url(#gSteel)",stroke:"#374151"}),i==="+"?(0,M.jsx)("path",{d:"M-4,0 L
0,-8 L4,0 Z",fill:"#374151"}):(0,M.jsx)("rect",{x:"-5",y:"-6",width:"10",height:"6",fill:"#374151"}),(0,M.jsx)("rect",{x:"-8",y:"30",width:"16",height:"34",rx:"
6",fill:"#f97316",stroke:"#9a3412",strokeWidth:"1.5"}),(0,M.jsx)("rect",{x:"-8",y:"36",width:"16",height:"4",fill:"#fed7aa"}),(0,M.jsx)("rect",{x:"-8",y:"46",wi
dth:"16",height:"4",fill:"#fed7aa"}),G.current&&(0,M.jsx)("circle",{r:"16",fill:"none",stroke:"#0f766e",strokeWidth:"2",strokeDasharray:"3 3"})]})]}),(0,M.jsxs)
("div",{className:"lab-result",role:"status",children:[(0,M.jsx)("b",{children:p}),T&&(0,M.jsx)("div",{className:"lab-hint",children:T})]}),(0,M.jsx)("div",{cla
ssName:"lab-btns",children:(0,M.jsx)("button",{type:"button",className:"lab-opt",onClick:()=>L(),children:"ركّب الجهاز تاني"})}),(0,M.jsx)("p",{className:"lab-h
int",children:"ده محاكاة على الشاشة. في جهاز حقيقي الشواحن والأجهزة اللي متوصّلة بالكهربا فيها خطر، فافصلها دايمًا واتعلم مع حد كبير."})]})}var hi=Tt(_l()),J=Tt
(kt()),$s=["ENA ← D5 (PWM)","IN1 ← D7","IN2 ← D8","IN3 ← D9","IN4 ← D10","ENB ← D6 (PWM)","OUT1 و OUT2 ← الموتور الشمال","OUT3 و OUT4 ← الموتور اليمين","طرف +12
V (أو VS) ← موجب البطارية","GND ← سالب البطارية، وكمان ← GND بتاع الأردوينو (ده مهم جدًا)"],Is=`void drive(int l, int r) {  // من -255 لـ 255@@NL@@  digitalWrit
e(7, l > 0); digitalWrite(8, l < 0);@@NL@@  digitalWrite(9, r > 0); digitalWrite(10, r < 0);@@NL@@  analogWrite(5, abs(l)); analogWrite(6, abs(r));@@NL@@}@@NL@@
void setupMotors() { for (int p = 5; p <= 10; p++) pinMode(p, OUTPUT); }@@NL@@`,$h=[{id:"car",title:"عربية بموتورين وبلوتوث (بتتحكم فيها من الموبايل)",goal:"عرب
ية بعجلتين تتحرك قدام وورا ويمين وشمال بأوامر من الموبايل.",parts:["Arduino Uno","درايفر موتور L298N","موتورين TT بجير + عجلتين","عجلة حرة (caster) أو كرة","شاس
يه (كرتونة أو بلاستيك أو طقم جاهز)","بطارية: ٢ بطارية ليثيوم 18650 (٧.٤ فولت) مع حامل، أو ٦ بطاريات AA","موديول بلوتوث HC-05","مقاومتين ١ك و ٢ك (مقسّم جهد لـ RX
)","سلوك توصيل (jumper) ومفتاح تشغيل"],wiring:[...$s,"HC-05: VCC ← 5V، GND ← GND","HC-05 TX ← D2 (مباشر)","HC-05 RX ← D3 عن طريق مقسّم: D3 ← مقاومة ١ك ← RX، ومن
 RX ← مقاومة ٢ك ← GND (عشان RX بتاعه ٣.٣ فولت)","الأردوينو بتتغذّى من باور بانك على USB (أبسط وأأمن)"],steps:["ركّب الموتورين على الشاسيه والعجلات عليهم، والعجل
ة الحرة في الآخر.","وصّل أسلاك الموتورين على OUT1..OUT4 في الـ L298N. لو العربية مشيت ورا بدل قدام، بدّل سلكين الموتور.","وصّل أسلاك التحكم من L298N للأردوينو ز
ي الجدول.","وصّل البطارية على الـ L298N، وفيه مفتاح في سلك الموجب.","وصّل HC-05 زي الجدول. ارفع الكود الأول وإنت فاصل HC-05 من D2 وD3 لو الرفع فشل.","إقتران الم
وبايل: اتزاوج مع HC-05 (كلمة السر 1234 أو 0000) وافتح تطبيق Bluetooth terminal وابعت F أو B أو L أو R أو S."],code:`#include <SoftwareSerial.h>@@NL@@SoftwareSer
ial bt(2, 3);  // RX=D2, TX=D3@@NL@@${Is}@@NL@@void setup() { setupMotors(); bt.begin(9600); Serial.begin(9600); }@@NL@@void loop() {@@NL@@  if (bt.available())
 {@@NL@@    char c = bt.read();@@NL@@    int v = 180;                 // السرعة (من 0 لـ 255)@@NL@@    if (c == 'F') drive(v, v);   // قدام@@NL@@    else if (c 
== 'B') drive(-v, -v);  // ورا@@NL@@    else if (c == 'L') drive(-v, v);   // لف شمال@@NL@@    else if (c == 'R') drive(v, -v);   // لف يمين@@NL@@    else if (c
 == 'S') drive(0, 0);    // وقف@@NL@@  }@@NL@@}`,test:["اختبر بدون عجل على الهوا الأول.","ابعت F: الموتورين يلفوا لقدام. لو واحد بس بيلف، اتأكد من IN وENA.","لو
 ولا واحد بيلف: اتأكد إن GND مشترك وإن البطارية مشحونة."],safety:["اتأكد من القطبية (+ و −) قبل ما توصّل البطارية. العكس ممكن يحرق الدرايفر.","ما تقفّلش سلكين ا
لبطارية في بعض (قصر).","بطاريات الليثيوم: بالشاحن الصح وبالراحة، وما تتثقبش."]},{id:"avoid",title:"روبوت بيتفادى العوائق",goal:"روبوت بيمشي قدام، ولما يلاقي حاج
ة قدامه بيقف ويلف ويكمّل.",parts:["Arduino Uno","L298N","موتورين بجير + عجلتين + عجلة حرة","حساس مسافة HC-SR04","سيرفو SG90 (يلف الحساس يمين وشمال)","بطارية ٧.٤
 فولت","باور بانك للأردوينو"],wiring:[...$s,"HC-SR04: VCC ← 5V، GND ← GND، TRIG ← D11، ECHO ← D12","السيرفو: الأحمر ← 5V، البني/الأسود ← GND، الأصفر/البرتقالي ←
 D3","لو السيرفو بيسحب كتير والأردوينو بتفصل: خليه على 5V لوحده من الباور بانك مع GND مشترك"],steps:["ركّب الحساس على السيرفو وبعدين السيرفو قدام الشاسيه.","وصّ
ل الموتورات والدرايفر زي العربية.","وصّل HC-SR04 والسيرفو زي الجدول.","ارفع الكود. اضبط المسافة (20 سم) حسب سرعة الروبوت.","جرّب قدام جدار. لو بيخبط: زوّد المسا
فة أو قلّل السرعة."],code:`#include <Servo.h>@@NL@@Servo eye;@@NL@@${Is}@@NL@@long dist() {                     // المسافة بالسنتي@@NL@@  digitalWrite(11, LOW);
 delayMicroseconds(2);@@NL@@  digitalWrite(11, HIGH); delayMicroseconds(10); digitalWrite(11, LOW);@@NL@@  long t = pulseIn(12, HIGH, 30000);@@NL@@  return t ==
 0 ? 999 : t * 0.034 / 2;@@NL@@}@@NL@@void setup() { setupMotors(); pinMode(11, OUTPUT); pinMode(12, INPUT); eye.attach(3); eye.write(90); delay(500); }@@NL@@vo
id loop() {@@NL@@  long d = dist();@@NL@@  if (d > 25) { drive(150, 150); }@@NL@@  else {@@NL@@    drive(0, 0); delay(200);@@NL@@    eye.write(160); delay(400);
 long left = dist();@@NL@@    eye.write(20);  delay(400); long right = dist();@@NL@@    eye.write(90);  delay(300);@@NL@@    drive(-150, -150); delay(300);@@NL@
@    if (left > right) drive(-150, 150); else drive(150, -150);@@NL@@    delay(450); drive(0, 0);@@NL@@  }@@NL@@  delay(50);@@NL@@}`,test:["افتح Serial Monitor 
وطبع dist() عشان تتأكد إن القراءة صح قبل ما تشغّل الموتور.","الحساس بيغلط على الأسطح الناعمة أو المايلة (مش بيرجّع الصدى)."],safety:["عجلات بتلف: ابعد إيدك وشعر
ك وسلاسلك.","اختبر الأول والعجلات مرفوعة عن الأرض."]},{id:"line",title:"روبوت بيمشي ورا خط أسود",goal:"روبوت بيتبع خط أسود على أرضية فاتحة بحساسين IR.",parts:["
Arduino Uno","L298N","موتورين + عجلتين + عجلة حرة","حساسين IR للخط (TCRT5000 أو موديول جاهز)","بطارية ٧.٤ فولت","شريط لاصق أسود على أرضية بيضا"],wiring:[...$s,"
حساس IR الشمال: VCC ← 5V، GND ← GND، OUT ← D2","حساس IR اليمين: VCC ← 5V، GND ← GND، OUT ← D4","ركّب الحساسين قدام الروبوت، قريبين من الأرض (٢ سم) وعلى جنب الخط
، كل واحد على ناحية."],steps:["اضبط حساسية كل حساس بالبوتنشيومتر الصغير: على الخط الأسود يطلع HIGH وعلى الأبيض LOW (أو العكس حسب موديولك).","ارفع الكود وجرّب عل
ى خط مستقيم الأول وبعدين على منحنى.","لو الروبوت بيروح ويرجع بسرعة (بيتذبذب): قلّل السرعة."],code:`${Is}@@NL@@void setup() { setupMotors(); pinMode(2, INPUT); p
inMode(4, INPUT); }@@NL@@void loop() {@@NL@@  bool L = digitalRead(2);   // HIGH = شايف خط أسود (عدّل حسب موديولك)@@NL@@  bool R = digitalRead(4);@@NL@@  if (!L
 && !R) drive(140, 140);      // الخط في النص: قدام@@NL@@  else if (L && !R) drive(-60, 150);  // الخط ناحية الشمال: لف شمال@@NL@@  else if (!L && R) drive(150,
 -60);  // الخط ناحية اليمين: لف يمين@@NL@@  else drive(0, 0);                   // الاتنين شايفين أسود: وقف@@NL@@}`,test:["وطّي الحساسات فوق الخط وشوف LED بتاع
هم بيولّع.","الضوء الشديد (شمس) بيبوّظ الحساس."],safety:["اتأكد إن البطارية متثبتة كويس والأسلاك مش مدلّدة في العجلات."]},{id:"arm",title:"ذراع روبوت بـ ٣ سيرفو
",goal:"ذراع صغير بتحركه ببوتنشيومترات.",parts:["Arduino Uno","٣ سيرفو SG90 أو MG90","٣ بوتنشيومتر ١٠ك","مصدر ٥ فولت ٢ أمبير (شاحن موبايل أو باور بانك) للسيرفوا
ت","هيكل ذراع (طقم جاهز أو مطبوع أو كرتون)"],wiring:["سيرفو القاعدة ← D9، سيرفو الكتف ← D10، سيرفو المقبض ← D11 (الإشارة)","أحمر السيرفوات كلها ← +5V من المصدر 
الخارجي، والأسود ← GND","GND المصدر الخارجي ← GND الأردوينو (مشترك)","كل بوتنشيومتر: طرف ← 5V، طرف ← GND، والنص ← A0 وA1 وA2"],steps:["ثبّت السيرفوات في الهيكل 
وكل واحد على زاوية 90 قبل التركيب.","ما توصّلش السيرفوات على 5V بتاع الأردوينو: ممكن يفصل.","ارفع الكود وحرّك البوتنشيومترات."],code:`#include <Servo.h>@@NL@@Se
rvo s[3]; int pins[3] = {9, 10, 11};@@NL@@void setup() { for (int i = 0; i < 3; i++) s[i].attach(pins[i]); }@@NL@@void loop() {@@NL@@  for (int i = 0; i < 3; i+
+) {@@NL@@    int a = map(analogRead(A0 + i), 0, 1023, 0, 180);@@NL@@    s[i].write(a);@@NL@@  }@@NL@@  delay(15);@@NL@@}`,test:["لو السيرفو بيرتعش: المصدر ضعيف
 أو GND مش مشترك."],safety:["الذراع ممكن يقرص إصبعك بين المفاصل. ابعد إيدك أثناء الحركة."]}],Ih=[{n:"موتور DC",k:"motor dc محرك",what:"بيلف لما تدّيه فولت. اتجا
ه اللف حسب القطبية.",wire:"ما توصّلوش في بن الأردوينو مباشرة (بيسحب تيار كبير). استخدم L298N أو ترانزستور ودايود حماية."},{n:"موتور بجير (TT)",k:"gear motor tt 
جير",what:"موتور DC مع تروس. أبطأ وأقوى، مناسب للعربيات.",wire:"من 3 لـ 6 فولت. وصّله بالـ L298N."},{n:"سيرفو",k:"servo",what:"بيروح لزاوية من 0 لـ 180 ويثبت.",
wire:"أحمر 5V، بني GND، أصفر إشارة. الكود: Servo.attach(pin); write(angle)."},{n:"موتور خطوة (Stepper)",k:"stepper nema28byj",what:"بيلف خطوات بزاوية معروفة. دق
يق.",wire:"28BYJ-48 مع ULN2003: IN1..IN4 ← D8..D11. مكتبة Stepper."},{n:"موتور بدون فرش (BLDC) + ESC",k:"bldc esc brushless درون",what:"موتور الدرون. محتاج ESC.
",wire:"إشارة ESC ← D9 بـ Servo.writeMicroseconds(1000..2000). بطارية LiPo. خطر: المروحة بتقطع."},{n:"درايفر L298N",k:"l298n driver درايفر h-bridge",what:"بيشغّ
ل موتورين DC باتجاهين وسرعة متغيرة. بيسخن.",wire:"IN1..IN4 اتجاه، ENA/ENB سرعة (PWM). +12V بطارية. GND مشترك."},{n:"درايفر TB6612",k:"tb6612 driver",what:"درايف
ر أصغر وأكفأ من L298N.",wire:"PWMA/PWMB سرعة، AIN1/AIN2 اتجاه، STBY ← 5V، VM بطارية."},{n:"ريليه (Relay)",k:"relay ريلية",what:"مفتاح كهربا بيتحكم في حمل قوي.",
wire:"IN ← بن، VCC ← 5V، GND. الحمل على COM وNO. ما تلمسش الجهد العالي."},{n:"ترانزستور (2N2222 / MOSFET)",k:"transistor mosfet ترانزستور",what:"مفتاح إلكتروني 
بيتحكم في حمل صغير.",wire:"القاعدة ← مقاومة ← بن، الباعث GND، الحمل بين + والمجمّع، ودايود حماية جنب الموتور."},{n:"دايود حماية (1N4007)",k:"diode flyback دايود
",what:"بيحمي من الجهد العكسي لما الموتور يتفصل.",wire:"بالعكس على الموتور: الكاثود (الخط) ناحية +."},{n:"LED",k:"led ليد",what:"بيضوي. لازم مقاومة.",wire:"الرج
ل الطويلة (+) عن طريق مقاومة ٢٢٠ لـ ٣٣٠ أوم."},{n:"مقاومة",k:"resistor مقاومة",what:"بتحدّد التيار.",wire:"ما ليهاش اتجاه. القيمة من ألوانها."},{n:"بوتنشيومتر",
k:"potentiometer pot بوت",what:"مقاومة متغيرة بتدوّرها.",wire:"الطرفين 5V وGND والنص A0."},{n:"زرار (Push button)",k:"button push زرار",what:"بيقفل الدايرة وانت
 ضاغط.",wire:"بن ← زرار ← GND، وفي الكود INPUT_PULLUP."},{n:"بازر",k:"buzzer بازر جرس",what:"بيعمل صوت.",wire:"نشط: + ← بن. سلبي: tone(pin, freq)."},{n:"حساس مس
افة HC-SR04",k:"ultrasonic hcsr04 مسافة",what:"بيقيس المسافة بالصوت.",wire:"VCC 5V، GND، TRIG وECHO بنّين."},{n:"حساس IR للعوائق",k:"ir obstacle عائق",what:"بيح
س بجسم قدامه قريب.",wire:"VCC، GND، OUT ← بن."},{n:"حساس خط (TCRT5000)",k:"line tcrt خط",what:"بيفرّق بين أسود وأبيض.",wire:"VCC، GND، OUT ← بن رقمي."},{n:"حساس
 حرارة DHT11 / DS18B20",k:"dht11 temperature حرارة",what:"بيقيس الحرارة والرطوبة.",wire:"VCC، GND، DATA ← بن ومقاومة ١٠ك لـ VCC (DS18B20)."},{n:"حساس ضوء LDR",k
:"ldr light ضوء",what:"مقاومة بتقل مع الضوء.",wire:"مقسّم جهد: LDR و١٠ك، النص ← A0."},{n:"حساس حركة PIR",k:"pir motion حركة",what:"بيحس بحركة الجسم.",wire:"VCC،
 GND، OUT ← بن."},{n:"حساس تسارع MPU6050",k:"mpu6050 gyro تسارع جيرو",what:"بيقيس الميل والحركة. للروبوت المتوازن.",wire:"I2C: SDA ← A4، SCL ← A5، VCC 3.3 أو 5V
."},{n:"ESP32",k:"esp32 wifi",what:"متحكم بواي فاي وبلوتوث. أسرع من Uno.",wire:"يشتغل على 3.3 فولت. مش متوافق مباشر مع أحمال 5V."},{n:"Arduino Nano / Mega",k:"n
ano mega arduino",what:"نانو صغير، ميجا فيه بنّات كتير.",wire:"نفس الكود تقريبًا مع اختلاف أرقام الدبابيس."},{n:"موديول HC-05 / HC-06",k:"bluetooth hc05 بلوتوث"
,what:"بلوتوث للتحكم من الموبايل.",wire:"TX ← RX الأردوينو، RX ← TX عبر مقسّم جهد."},{n:"شاشة LCD 16x2 (I2C)",k:"lcd screen شاشة",what:"بتكتب نص.",wire:"SDA ← A
4، SCL ← A5، VCC، GND."},{n:"OLED SSD1306",k:"oled شاشة",what:"شاشة صغيرة حادة.",wire:"I2C زي LCD."},{n:"بطارية 9V / AA",k:"battery 9v aa بطارية",what:"مصدر كهر
با.",wire:"الأردوينو من VIN 7-12V أو USB. ما توصّلش موتورات قوية على 9V."},{n:"بطارية ليثيوم 18650",k:"18650 lithium ليثيوم",what:"بطارية قابلة للشحن قوية 3.7V.
",wire:"محتاجة حماية وحامل ومنظم. خطر لو اتقصّرت أو اتثقبت."},{n:"منظّم جهد (LM7805 / Buck)",k:"regulator buck 7805 منظم",what:"بينزّل الفولت لقيمة ثابتة.",wire
:"LM7805: دخل، GND، خرج. Buck: اضبط الخرج بالبوتنشيومتر قبل التوصيل."},{n:"مكثف",k:"capacitor مكثف",what:"بيخزّن شحنة ويصفّي الضوضاء.",wire:"الكهرولايتي ليه قطب
ية: الرجل القصيرة (−) على GND."},{n:"مفتاح تشغيل",k:"switch مفتاح",what:"بيفصل ويوصل البطارية.",wire:"في سلك الموجب بس."},{n:"فيوز",k:"fuse فيوز",what:"بيفصل لو
 التيار زاد.",wire:"في سلك الموجب بعد البطارية."},{n:"عجلات وشاسيه",k:"wheel chassis عجل شاسيه",what:"الجسم الميكانيكي.",wire:"ركّب العجلات على عمود الجير بقوة.
"},{n:"إنكودر (Encoder)",k:"encoder",what:"بيقيس لفّات العجلة.",wire:"OUT ← بن مقاطعة D2/D3."},{n:"كاميرا ESP32-CAM",k:"esp32 cam camera كاميرا",what:"كاميرا بو
اي فاي.",wire:"محتاجة 5V ثابت و FTDI للرفع."},{n:"مايك / ميكروفون",k:"microphone sound صوت",what:"بيحس بالصوت.",wire:"OUT ← A0."},{n:"ماجنيتو (Hall)",k:"hall ma
gnet",what:"بيحس بمغناطيس.",wire:"VCC، GND، OUT."},{n:"GPS NEO-6M",k:"gps",what:"مكان وسرعة.",wire:"TX ← RX سوفتوير سيريال."}],Gp=t=>{let e=t.toLowerCase(),l=(.
..a)=>a.some(n=>e.includes(n));return l("بلوتوث","موبايل","bluetooth")?{text:"عربية بلوتوث: L298N + موتورين + HC-05. فتحت لك الدليل بالتوصيل والكود.",guide:"car
"}:l("عوائق","تفادي","avoid","ultrasonic","مسافة")?{text:"روبوت يتفادى العوائق: HC-SR04 على سيرفو + L298N. الدليل كامل تحت.",guide:"avoid"}:l("خط","line")?{text
:"روبوت ماشي ورا خط: حساسين IR. الدليل تحت.",guide:"line"}:l("ذراع","arm")?{text:"ذراع روبوت بـ ٣ سيرفو. الدليل تحت.",guide:"arm"}:l("عربية","car","سيارة")?{tex
t:"أبسط عربية: موتورين + L298N + أردوينو. وعشان تتحكم فيها من الموبايل زوّد HC-05.",guide:"car"}:l("روبوت","robot")?{text:"ابدأ بحاجة صغيرة: عربية بموتورين. بعد
ين تضيف حساس مسافة تبقى روبوت بيتفادى العوائق. بعدها خط وذراع. اختار واحد من الأدلة تحت.",guide:"avoid"}:l("مبيلفش","مش بيلف","ما بيلفش","مش شغال","مش بتشتغل")?
{text:"لو الموتور مش بيلف: ١) GND مشترك بين البطارية والأردوينو؟ ٢) ENA وENB موصلين على بن PWM؟ ٣) البطارية مشحونة وفولتها كفاية (٦ لـ ٩ فولت)؟ ٤) جرّب تدّي الم
وتور بطارية مباشرة. ٥) الدرايفر بيسخن؟ يبقى فيه قصر أو حمل زيادة."}:l("بيسخن","سخن","حرارة")?{text:"L298N بيسخن لأنه بيضيّع حوالي ٢ فولت. حط له مبرّد، أو استخدم
 TB6612 اللي أبرد."}:l("سيرفو","servo")?{text:"السيرفو: أحمر 5V، بني GND، أصفر إشارة (مثلاً D9). في الكود: #include <Servo.h> ثم Servo s; s.attach(9); s.write(9
0);. لو بيرتعش: مصدر 5V خارجي مع GND مشترك."}:l("بطارية","battery")?{text:"للعربية: بطاريتين 18650 (٧.٤ فولت) على L298N، والأردوينو من باور بانك. اتأكد من القطب
ية وحط مفتاح في الموجب. ما توصّلش أكتر من ١٢ فولت على L298N."}:l("كود","code","برمجة","برمج")?{text:"الأكواد جاهزة في كل دليل، بتنسخها بزرار وبترفعها على الأردو
ينو من Arduino IDE. قولّي إنت عايز إيه: عربية، تفادي عوائق، ولا خط؟"}:{text:'جرّب تسألني: "عايز أبني عربية"، "روبوت يتفادى العوائق"، "ذراع روبوت"، "الموتور مبيل
فش"، "كود السيرفو"، أو "بطارية". أنا مساعد بقواعد جاهزة مش ذكاء اصطناعي حي.'}},Vp=({text:t})=>{let[e,l]=(0,hi.useState)(!1);return(0,J.jsx)("button",{type:"butt
on",className:"lab-opt",onClick:()=>{try{navigator.clipboard.writeText(t),l(!0),setTimeout(()=>l(!1),1500)}catch{}},children:e?"اتنسخ ✓":"انسخ الكود"})};functio
n Fh(){let[t,e]=(0,hi.useState)("car"),[l,a]=(0,hi.useState)(""),[n,i]=(0,hi.useState)(null),[u,c]=(0,hi.useState)(""),r=$h.find(h=>h.id===t),o=Ih.filter(h=>!u.
trim()||(h.n+" "+h.k).toLowerCase().includes(u.trim().toLowerCase())),g=()=>{let h=Gp(l);i(h),h.guide&&e(h.guide)};return(0,J.jsxs)("div",{className:"lab-panel"
,children:[(0,J.jsxs)("details",{className:"lab-assist",open:!0,children:[(0,J.jsx)("summary",{children:"مساعد الدايرة: اسأله عن بناء روبوت أو عربية"}),(0,J.jsx
)("div",{className:"lab-hint",children:"مساعد بقواعد جاهزة، مش ذكاء اصطناعي حي. بيفهم أسئلة البناء الشائعة بس."}),(0,J.jsx)("input",{className:"file-input",plac
eholder:"مثلاً: عايز أبني عربية بتتحكم فيها بالموبايل",value:l,onChange:h=>a(h.target.value),onKeyDown:h=>{h.key==="Enter"&&g()}}),(0,J.jsx)("div",{className:"l
ab-btns",children:(0,J.jsx)("button",{type:"button",className:"file-button","data-variant":"primary",onClick:g,children:"اسأل"})}),n&&(0,J.jsx)("div",{className
:"lab-result",role:"status",children:n.text})]}),(0,J.jsx)("div",{className:"lab-label",children:"اختار مشروع"}),(0,J.jsx)("div",{className:"lab-btns",children:
$h.map(h=>(0,J.jsx)("button",{type:"button",className:"lab-opt "+(h.id===t?"is-right":""),onClick:()=>e(h.id),children:h.title.split(" (")[0]},h.id))}),(0,J.jsx
)("h3",{children:r.title}),(0,J.jsx)("p",{className:"lab-hint",children:r.goal}),(0,J.jsx)("div",{className:"lab-label",children:"القطع"}),(0,J.jsx)("ul",{child
ren:r.parts.map((h,s)=>(0,J.jsx)("li",{children:h},s))}),(0,J.jsx)("div",{className:"lab-label",children:"التوصيل (سلك بسلك)"}),(0,J.jsx)("ul",{dir:"rtl",childr
en:r.wiring.map((h,s)=>(0,J.jsx)("li",{children:h},s))}),(0,J.jsx)("div",{className:"lab-label",children:"خطوات التركيب"}),(0,J.jsx)("ol",{children:r.steps.map(
(h,s)=>(0,J.jsx)("li",{children:h},s))}),(0,J.jsx)("div",{className:"lab-label",children:"الكود (Arduino C)"}),(0,J.jsx)("pre",{dir:"ltr",style:{textAlign:"left
",overflowX:"auto",background:"#0f172a",color:"#e2e8f0",padding:12,borderRadius:10,fontSize:12,lineHeight:1.5},children:r.code}),(0,J.jsx)("div",{className:"lab
-btns",children:(0,J.jsx)(Vp,{text:r.code})}),(0,J.jsx)("div",{className:"lab-label",children:"اختبار ومشاكل"}),(0,J.jsx)("ul",{children:r.test.map((h,s)=>(0,J.
jsx)("li",{children:h},s))}),(0,J.jsxs)("div",{className:"lab-verdict is-burnt",children:[(0,J.jsx)("b",{children:"أمان:"}),(0,J.jsx)("ul",{children:r.safety.ma
p((h,s)=>(0,J.jsx)("li",{children:h},s))})]}),(0,J.jsx)("p",{className:"lab-hint",children:"ملاحظة صريحة: ده دليل بناء بالخطوات والكود، مش محاكاة. الكود ما اتجر
ّبش على قطع حقيقية هنا، فاختبره بالراحة والعجل مرفوع، وصحّح أرقام الدبابيس حسب قطعك."}),(0,J.jsxs)("h3",{children:["موسوعة القطع (",Ih.length," قطعة)"]}),(0,J.j
sx)("p",{className:"lab-hint",children:"معلومات وتوصيل لكل قطعة. دي قطع للقراية، مش كلها موجودة في ملعب الدوائر."}),(0,J.jsx)("input",{className:"file-input",pl
aceholder:"دوّر على قطعة (موتور، سيرفو، حساس...)",value:u,onChange:h=>c(h.target.value)}),o.length===0&&(0,J.jsx)("p",{className:"lab-hint",children:"مفيش قطعة 
بالاسم ده."}),o.map(h=>(0,J.jsxs)("div",{className:"lab-result",children:[(0,J.jsx)("b",{children:h.n}),(0,J.jsx)("br",{}),h.what,(0,J.jsx)("br",{}),(0,J.jsxs)(
"span",{class
