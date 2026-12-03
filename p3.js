e=Fa,a=be,n=Yy,i=(a&335544064)===a?10262:10256;if((e.subtreeFlags&i)!==0||(e.flags&i)!==0?Ct=5:(Ct=0,Fa=te=null,Fy(l,l.pendingLanes)),i=l.pendingLanes,i===0&&(h
a=null),Qf(a),e=e.stateNode,Ol&&typeof Ol.onCommitFiberRoot=="function")try{Ol.onCommitFiberRoot(nu,e,void 0,(e.current.flags&128)===128)}catch{}if(n!==null){e=
X.T,i=dt.p,dt.p=2,X.T=null;try{for(var u=l.onRecoverableError,c=0;c<n.length;c++){var o=n[c];u(o.value,{componentStack:o.stack})}}finally{X.T=e,dt.p=i}}if(n=kn,
u=Vn,Vn=null,n!==null&&(kn=null,u===null&&(u=[]),t!==null))for(o=0;o<n.length;o++)e=(0,n[o])(u),e!==void 0&&t.finished.finally(e);(be&3)!==0&&xo(),Se(l),i=l.pen
dingLanes,(a&261930)!==0&&(i&42)!==0?l===Sc?ki++:(ki=0,Sc=l):(ki=0,Sc=null),du(0,!1)}}function Fy(t,l){(t.pooledCacheLanes&=l)===0&&(l=t.pooledCache,l!=null&&(t
.pooledCache=null,ru(l)))}function xo(){return qn!==null&&(qn.skipTransition(),qn=null),Nf(),Mf(),zf(),Af()}function Af(){if(Ct!==5)return!1;var t=te,l=Tf;Tf=0;
var e=Qf(be),a=X.T,n=dt.p;try{dt.p=32>e?32:e,X.T=null,e=Ef,Ef=null;var i=te,u=be;if(Ct=0,Fa=te=null,be=0,(st&6)!==0)throw Error(O(331));var c=st;if(st|=4,qy(i.c
urrent),Ly(i,i.current,u,e),st=c,du(0,!1),Ol&&typeof Ol.onPostCommitFiberRoot=="function")try{Ol.onPostCommitFiberRoot(nu,i)}catch{}return!0}finally{dt.p=n,X.T=
a,Fy(t,l)}}function t1(t,l,e){l=ql(e,l),l=uf(t.stateNode,l,2),t=da(t,l,2),t!==null&&(uu(t,2),Se(t))}function vt(t,l,e){if(t.tag===3)t1(t,t,e);else for(;l!==null
;){if(l.tag===3){t1(l,t,e);break}else if(l.tag===1){var a=l.stateNode;if(typeof l.type.getDerivedStateFromError=="function"||typeof a.componentDidCatch=="functi
on"&&(ha===null||!ha.has(a))){t=ql(e,t),e=dy(2),a=da(l,e,2),a!==null&&(my(e,a,l,t),uu(a,2),Se(a));break}}l=l.return}}function Sr(t,l,e){var a=t.pingCache;if(a==
=null){a=t.pingCache=new n2;var n=new Set;a.set(l,n)}else n=a.get(l),n===void 0&&(n=new Set,a.set(l,n));n.has(e)||(As=!0,n.add(e),t=d2.bind(null,t,l,e),l.then(t
,t))}function d2(t,l,e){var a=t.pingCache;a!==null&&a.delete(l),t.pingedLanes|=t.suspendedLanes&e,t.warmLanes&=~e,xt===t&&(it&e)===e&&((Rt===4||Rt===3&&(it&6291
4560)===it&&300>Al()-go)&&(st&2)===0?Jn(t,0):Jc|=e,Zn===it&&(Zn=0)),Se(t)}function Iy(t,l){l===0&&(l=Y1()),t=ln(t,l),t!==null&&(uu(t,l),Se(t))}function m2(t){va
r l=t.memoizedState,e=0;l!==null&&(e=l.retryLane),Iy(t,e)}function y2(t,l){var e=0;switch(t.tag){case 31:case 13:var a=t.stateNode,n=t.memoizedState;n!==null&&(
e=n.retryLane);break;case 19:a=t.stateNode;break;case 22:a=t.stateNode._retryCache;break;default:throw Error(O(314))}a!==null&&a.delete(l),Iy(t,e)}function h2(t
,l){return Yf(t,l)}var Wn=null,pn=null,Of=!1,Ic=!1,Tr=!1,oa=0;function Se(t){t!==pn&&t.next===null&&(pn===null?Wn=pn=t:pn=pn.next=t),Ic=!0,Of||(Of=!0,g2())}func
tion du(t,l){if(!Tr&&Ic){Tr=!0;do for(var e=!1,a=Wn;a!==null;){if(!l)if(t!==0){var n=a.pendingLanes;if(n===0)var i=0;else{var u=a.suspendedLanes,c=a.pingedLanes
;i=(1<<31-Cl(42|t)+1)-1,i&=n&~(u&~c),i=i&201326741?i&201326741|1:i?i|2:0}i!==0&&(e=!0,l1(a,i))}else i=it,i=eo(a,a===xt?i:0,a.cancelPendingCommit!==null||a.timeo
utHandle!==-1),(i&3)===0||iu(a,i)||(e=!0,l1(a,i));a=a.next}while(e);Tr=!1}}function v2(){Py()}function Py(){Ic=Of=!1;var t=0;oa!==0&&z2()&&(t=oa);for(var l=Al()
,e=null,a=Wn;a!==null;){var n=a.next,i=th(a,l);i===0?(a.next=null,e===null?Wn=n:e.next=n,n===null&&(pn=e)):(e=a,(t!==0||(i&3)!==0)&&(Ic=!0)),a=n}Ct!==0&&Ct!==5|
|du(t,!1),oa!==0&&(oa=0)}function th(t,l){for(var e=t.suspendedLanes,a=t.pingedLanes,n=t.expirationTimes,i=t.pendingLanes&-62914561;0<i;){var u=31-Cl(i),c=1<<u,
o=n[u];o===-1?((c&e)===0||(c&a)!==0)&&(n[u]=wg(c,l)):o<=l&&(t.expiredLanes|=c),i&=~c}if(l=xt,e=it,e=eo(t,t===l?e:0,t.cancelPendingCommit!==null||t.timeoutHandle
!==-1),a=t.callbackNode,e===0||t===l&&(yt===2||yt===9)||t.cancelPendingCommit!==null)return a!==null&&a!==null&&tr(a),t.callbackNode=null,t.callbackPriority=0;i
f((e&3)===0||iu(t,e)){if(l=e&-e,l===t.callbackPriority)return l;switch(a!==null&&tr(a),Qf(e)){case 2:case 8:e=q1;break;case 32:e=Dc;break;case 268435456:e=k1;br
eak;default:e=Dc}return a=lh.bind(null,t),e=Yf(e,a),t.callbackPriority=l,t.callbackNode=e,l}return a!==null&&a!==null&&tr(a),t.callbackPriority=2,t.callbackNode
=null,2}function lh(t,l){if(Ct!==0&&Ct!==5)return t.callbackNode=null,t.callbackPriority=0,null;var e=t.callbackNode;if(xo()&&t.callbackNode!==e)return null;var
 a=it;return a=eo(t,t===xt?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),a===0?null:(Qy(t,a,l),th(t,Al()),t.callbackNode!=null&&t.callbackNode===e?lh.
bind(null,t):null)}function l1(t,l){if(xo())return null;Qy(t,l,!0)}function g2(){O2(function(){(st&6)!==0?Yf(G1,v2):Py()})}function Cs(){if(oa===0){var t=Ka;t==
=0&&(t=Yu,Yu<<=1,(Yu&261888)===0&&(Yu=256)),oa=t}return oa}function e1(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:rc
(t)}function b2(t,l,e,a,n){if(l==="submit"&&e&&e.stateNode===n){var i=e1((n[xl]||null).action),u=a.submitter;u&&(l=(l=u[xl]||null)?e1(l.formAction):u.getAttribu
te("formAction"),l!==null&&(i=l,u=null));var c=new no("action","action",null,a,n);t.push({event:c,listeners:[{instance:null,listener:function(){if(a.defaultPrev
ented){if(oa!==0){var o=new FormData(n,u);af(e,{pending:!0,data:o,method:n.method,action:i},null,o)}}else typeof i=="function"&&(c.preventDefault(),o=new FormDa
ta(n,u),af(e,{pending:!0,data:o,method:n.method,action:i},i,o))},currentTarget:n}]})}}for(ac=0;ac<Zr.length;ac++)nc=Zr[ac],a1=nc.toLowerCase(),n1=nc[0].toUpperC
ase()+nc.slice(1),le(a1,"on"+n1);var nc,a1,n1,ac;le(mm,"onAnimationEnd");le(ym,"onAnimationIteration");le(hm,"onAnimationStart");le("dblclick","onDoubleClick");
le("focusin","onFocus");le("focusout","onBlur");le(Cb,"onTransitionRun");le(Db,"onTransitionStart");le(_b,"onTransitionCancel");le(vm,"onTransitionEnd");jn("onM
ouseEnter",["mouseout","mouseover"]);jn("onMouseLeave",["mouseout","mouseover"]);jn("onPointerEnter",["pointerout","pointerover"]);jn("onPointerLeave",["pointer
out","pointerover"]);Pa("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Pa("onSelect","focusout contextmenu dragend f
ocusin keydown keyup mousedown mouseup selectionchange".split(" "));Pa("onBeforeInput",["compositionend","keypress","textInput","paste"]);Pa("onCompositionEnd",
"compositionend focusout keydown keypress keyup mousedown".split(" "));Pa("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".spli
t(" "));Pa("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var $i="abort canplay canplaythrough durationchange e
mptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumec
hange waiting".split(" "),p2=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat($i));function eh(t,l){l=(l&4)!==0;for(va
r e=0;e<t.length;e++){var a=t[e],n=a.event;a=a.listeners;t:{var i=void 0;if(l)for(var u=a.length-1;0<=u;u--){var c=a[u],o=c.instance,r=c.currentTarget;if(c=c.li
stener,o!==i&&n.isPropagationStopped())break t;i=c,n.currentTarget=r;try{i(n)}catch(h){Rc(h)}n.currentTarget=null,i=o}else for(u=0;u<a.length;u++){if(c=a[u],o=c
.instance,r=c.currentTarget,c=c.listener,o!==i&&n.isPropagationStopped())break t;i=c,n.currentTarget=r;try{i(n)}catch(h){Rc(h)}n.currentTarget=null,i=o}}}}funct
ion lt(t,l){var e=l[I0];e===void 0&&(e=l[I0]=new Set);var a=t+"__bubble";e.has(a)||(ah(l,t,2,!1),e.add(a))}function Er(t,l,e){var a=0;l&&(a|=4),ah(e,t,a,l)}var 
ic="_reactListening"+Math.random().toString(36).slice(2);function Ds(t){if(!t[ic]){t[ic]=!0,J1.forEach(function(e){e!=="selectionchange"&&(p2.has(e)||Er(e,!1,t)
,Er(e,!0,t))});var l=t.nodeType===9?t:t.ownerDocument;l===null||l[ic]||(l[ic]=!0,Er("selectionchange",!1,l))}}function ah(t,l,e,a){switch(Ah(l)){case 2:var n=sp
;break;case 8:n=dp;break;default:n=Bs}e=n.bind(null,l,e,t),n=void 0,!Yr||l!=="touchstart"&&l!=="touchmove"&&l!=="wheel"||(n=!0),a?n!==void 0?t.addEventListener(
l,e,{capture:!0,passive:n}):t.addEventListener(l,e,!0):n!==void 0?t.addEventListener(l,e,{passive:n}):t.addEventListener(l,e,!1)}function Nr(t,l,e,a,n){var i=a;
if((l&1)===0&&(l&2)===0&&a!==null)t:for(;;){if(a===null)return;var u=a.tag;if(u===3||u===4){var c=a.stateNode.containerInfo;if(c===n)break;if(u===4)for(u=a.retu
rn;u!==null;){var o=u.tag;if((o===3||o===4)&&u.stateNode.containerInfo===n)return;u=u.return}for(;c!==null;){if(u=Ba(c),u===null)return;if(o=u.tag,o===5||o===6|
|o===26||o===27){a=i=u;continue t}c=c.parentNode}}a=a.return}em(function(){var r=i,h=Zf(e),p=[];t:{var s=gm.get(t);if(s!==void 0){var b=no,x=t;switch(t){case"ke
ypress":if(sc(e)===0)break t;case"keydown":case"keyup":b=ib;break;case"focusin":x="focus",b=ur;break;case"focusout":x="blur",b=ur;break;case"beforeblur":case"af
terblur":b=ur;break;case"click":if(e.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseove
r":case"contextmenu":b=ud;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":b=Kg;break;cas
e"touchcancel":case"touchend":case"touchmove":case"touchstart":b=fb;break;case mm:case ym:case hm:b=$g;break;case vm:b=db;break;case"scroll":case"scrollend":b=X
g;break;case"wheel":b=yb;break;case"copy":case"cut":case"paste":b=Ig;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown
":case"pointermove":case"pointerout":case"pointerover":case"pointerup":b=od;break;case"submit":b=ob;break;case"toggle":case"beforetoggle":b=vb}var T=(l&4)!==0,R
=!T&&(t==="scroll"||t==="scrollend"),d=T?s!==null?s+"Capture":null:s;T=[];for(var f=r,y;f!==null;){var S=f;if(y=S.stateNode,S=S.tag,S!==5&&S!==26&&S!==27||y===n
ull||d===null||(S=Yi(f,d),S!=null&&T.push(Fi(f,S,y))),R)break;f=f.return}0<T.length&&(s=new b(s,x,null,e,h),p.push({event:s,listeners:T}))}}if((l&7)===0){t:{if(
b=t==="mouseover"||t==="pointerover",s=t==="mouseout"||t==="pointerout",b&&e!==Vr&&(x=e.relatedTarget||e.fromElement)&&(Ba(x)||x[li]))break t;(s||b)&&(x=h.windo
w===h?h:(b=h.ownerDocument)?b.defaultView||b.parentWindow:window,s?(b=e.relatedTarget||e.toElement,s=r,b=b?Ba(b):null,b!==null&&(R=au(b),T=b.tag,b!==R||T!==5&&T
!==27&&T!==6)&&(b=null)):(s=null,b=r),s!==b&&(T=ud,S="onMouseLeave",d="onMouseEnter",f="mouse",(t==="pointerout"||t==="pointerover")&&(T=od,S="onPointerLeave",d
="onPointerEnter",f="pointer"),R=s==null?x:Mi(s),y=b==null?x:Mi(b),x=new T(S,f+"leave",s,e,h),x.target=R,x.relatedTarget=y,S=null,Ba(h)===r&&(T=new T(d,f+"enter
",b,e,h),T.target=y,T.relatedTarget=R,S=T),R=S,T=s&&b?Cr(s,b,x2):null,s!==null&&i1(p,x,s,T,!1),b!==null&&R!==null&&i1(p,R,b,T,!0)))}t:{if(s=r?Mi(r):window,b=s.n
odeName&&s.nodeName.toLowerCase(),b==="select"||b==="input"&&s.type==="file")var A=dd;else if(sd(s))if(om)A=zb;else{A=Nb;var G=Eb}else b=s.nodeName,!b||b.toLowe
rCase()!=="input"||s.type!=="checkbox"&&s.type!=="radio"?r&&Xf(r.elementType)&&(A=dd):A=Mb;if(A&&(A=A(t,r))){cm(p,A,e,h);break t}G&&G(t,s,r)}switch(G=r?Mi(r):wi
ndow,t){case"focusin":(sd(G)||G.contentEditable==="true")&&(Mn=G,Qr=r,Di=null);break;case"focusout":Di=Qr=Mn=null;break;case"mousedown":Xr=!0;break;case"context
menu":case"mouseup":case"dragend":Xr=!1,vd(p,e,h);break;case"selectionchange":if(Ob)break;case"keydown":case"keyup":vd(p,e,h)}var H;if(Wf)t:{switch(t){case"comp
ositionstart":var U="onCompositionStart";break t;case"compositionend":U="onCompositionEnd";break t;case"compositionupdate":U="onCompositionUpdate";break t}U=voi
d 0}else Nn?im(t,e)&&(U="onCompositionEnd"):t==="keydown"&&e.keyCode===229&&(U="onCompositionStart");U&&(nm&&e.locale!=="ko"&&(Nn||U!=="onCompositionStart"?U===
"onCompositionEnd"&&Nn&&(H=am()):(na=h,Kf="value"in na?na.value:na.textContent,Nn=!0)),G=Pc(r,U),0<G.length&&(U=new cd(U,t,null,e,h),p.push({event:U,listeners:G
}),H?U.data=H:(H=um(e),H!==null&&(U.data=H)))),(H=bb?pb(t,e):xb(t,e))&&(U=Pc(r,"onBeforeInput"),0<U.length&&(G=new cd("onBeforeInput","beforeinput",null,e,h),p.
push({event:G,listeners:U}),G.data=H)),b2(p,t,r,e,h)}eh(p,l)})}function Fi(t,l,e){return{instance:t,listener:l,currentTarget:e}}function Pc(t,l){for(var e=l+"Ca
pture",a=[];t!==null;){var n=t,i=n.stateNode;if(n=n.tag,n!==5&&n!==26&&n!==27||i===null||(n=Yi(t,e),n!=null&&a.unshift(Fi(t,n,i)),n=Yi(t,l),n!=null&&a.push(Fi(t
,n,i))),t.tag===3)return a;t=t.return}return[]}function x2(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function i1(t
,l,e,a,n){for(var i=l._reactName,u=[];e!==null&&e!==a;){var c=e,o=c.alternate,r=c.stateNode;if(c=c.tag,o!==null&&o===a)break;c!==5&&c!==26&&c!==27||r===null||(o
=r,n?(r=Yi(e,i),r!=null&&u.unshift(Fi(e,r,o))):n||(r=Yi(e,i),r!=null&&u.push(Fi(e,r,o)))),e=e.return}u.length!==0&&t.push({event:l,listeners:u})}var S2=/\r\n?/g
,T2=/\u0000|\uFFFD/g;function u1(t){return(typeof t=="string"?t:""+t).replace(S2,`@@NL@@`).replace(T2,"")}function nh(t,l){return l=u1(l),u1(t)===l}function ht(
t,l,e,a,n,i){switch(e){case"children":if(typeof a=="string")l==="body"||l==="textarea"&&a===""||Qn(t,a);else if(typeof a=="number"||typeof a=="bigint")l!=="body
"&&Qn(t,""+a);else return;break;case"className":Xu(t,"class",a);break;case"tabIndex":Xu(t,"tabindex",a);break;case"dir":case"role":case"viewBox":case"width":cas
e"height":Xu(t,e,a);break;case"style":lm(t,a,i);return;case"data":if(l!=="object"){Xu(t,"data",a);break}case"src":case"href":if(a===""&&(l!=="a"||e!=="href")){t
.removeAttribute(e);break}if(a==null||typeof a=="function"||typeof a=="symbol"||typeof a=="boolean"){t.removeAttribute(e);break}a=rc(a),t.setAttribute(e,a);brea
k;case"action":case"formAction":if(typeof a=="function"){t.setAttribute(e,"javascript:throw new Error('A React form was unexpectedly submitted. If you called fo
rm.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also ca
lling event.preventDefault().')");break}else typeof i=="function"&&(e==="formAction"?(l!=="input"&&ht(t,l,"name",n.name,n,null),ht(t,l,"formEncType",n.formEncTy
pe,n,null),ht(t,l,"formMethod",n.formMethod,n,null),ht(t,l,"formTarget",n.formTarget,n,null)):(ht(t,l,"encType",n.encType,n,null),ht(t,l,"method",n.method,n,nul
l),ht(t,l,"target",n.target,n,null)));if(a==null||typeof a=="symbol"||typeof a=="boolean"){t.removeAttribute(e);break}a=rc(a),t.setAttribute(e,a);break;case"onC
lick":a!=null&&(t.onclick=ye);return;case"onScroll":a!=null&&lt("scroll",t);return;case"onScrollEnd":a!=null&&lt("scrollend",t);return;case"dangerouslySetInnerH
TML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(O(61));if(e=a.__html,e!=null){if(n.children!=null)throw Error(O(60));i?.__html!==e&&(t.inner
HTML=e)}}break;case"multiple":t.multiple=a&&typeof a!="function"&&typeof a!="symbol";break;case"muted":t.muted=a&&typeof a!="function"&&typeof a!="symbol";break
;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":bre
ak;case"xlinkHref":if(a==null||typeof a=="function"||typeof a=="boolean"||typeof a=="symbol"){t.removeAttribute("xlink:href");break}e=rc(a),t.setAttributeNS("ht
tp://www.w3.org/1999/xlink","xlink:href",e);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesReq
uired":case"focusable":case"preserveAlpha":a!=null&&typeof a!="function"&&typeof a!="symbol"?t.setAttribute(e,a):t.removeAttribute(e);break;case"inert":case"all
owFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disable
RemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"rev
ersed":case"scoped":case"seamless":case"itemScope":a&&typeof a!="function"&&typeof a!="symbol"?t.setAttribute(e,""):t.removeAttribute(e);break;case"capture":cas
e"download":a===!0?t.setAttribute(e,""):a!==!1&&a!=null&&typeof a!="function"&&typeof a!="symbol"?t.setAttribute(e,a):t.removeAttribute(e);break;case"cols":case
"rows":case"size":case"span":a!=null&&typeof a!="function"&&typeof a!="symbol"&&!isNaN(a)&&1<=a?t.setAttribute(e,a):t.removeAttribute(e);break;case"rowSpan":cas
e"start":a==null||typeof a=="function"||typeof a=="symbol"||isNaN(a)?t.removeAttribute(e):t.setAttribute(e,a);break;case"popover":lt("beforetoggle",t),lt("toggl
e",t),oc(t,"popover",a);break;case"xlinkActuate":Ce(t,"http://www.w3.org/1999/xlink","xlink:actuate",a);break;case"xlinkArcrole":Ce(t,"http://www.w3.org/1999/xl
ink","xlink:arcrole",a);break;case"xlinkRole":Ce(t,"http://www.w3.org/1999/xlink","xlink:role",a);break;case"xlinkShow":Ce(t,"http://www.w3.org/1999/xlink","xli
nk:show",a);break;case"xlinkTitle":Ce(t,"http://www.w3.org/1999/xlink","xlink:title",a);break;case"xlinkType":Ce(t,"http://www.w3.org/1999/xlink","xlink:type",a
);break;case"xmlBase":Ce(t,"http://www.w3.org/XML/1998/namespace","xml:base",a);break;case"xmlLang":Ce(t,"http://www.w3.org/XML/1998/namespace","xml:lang",a);br
eak;case"xmlSpace":Ce(t,"http://www.w3.org/XML/1998/namespace","xml:space",a);break;case"is":oc(t,"is",a);break;case"innerText":case"textContent":return;default
:if(!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")e=jg.get(e)||e,oc(t,e,a);else return}rt=!0}function Cf(t,l,e,a,n,i){switch(e){case"style":lm(t
,a,i);return;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(O(61));if(e=a.__html,e!=null){if(n.children!=null)thro
w Error(O(60));i?.__html!==e&&(t.innerHTML=e)}}break;case"children":if(typeof a=="string")Qn(t,a);else if(typeof a=="number"||typeof a=="bigint")Qn(t,""+a);else
 return;break;case"onScroll":a!=null&&lt("scroll",t);return;case"onScrollEnd":a!=null&&lt("scrollend",t);return;case"onClick":a!=null&&(t.onclick=ye);return;cas
e"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!W1.hasOwn
Property(e))t:{if(e[0]==="o"&&e[1]==="n"&&(n=e.endsWith("Capture"),i=e.slice(2,n?e.length-7:void 0),l=t[xl]||null,l=l!=null?l[e]:null,typeof l=="function"&&t.re
moveEventListener(i,l,n),typeof a=="function")){typeof l!="function"&&l!==null&&(e in t?t[e]=null:t.hasAttribute(e)&&t.removeAttribute(e)),t.addEventListener(i,
a,n);break t}rt=!0,e in t?t[e]=a:a===!0?t.setAttribute(e,""):oc(t,e,a)}return}rt=!0}function el(t,l,e){switch(l){case"div":case"span":case"svg":case"path":case"
a":case"g":case"p":case"li":break;case"img":lt("error",t),lt("load",t);var a=!1,n=!1,i;for(i in e)if(e.hasOwnProperty(i)){var u=e[i];if(u!=null)switch(i){case"s
rc":a=!0;break;case"srcSet":n=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(O(137,l));default:ht(t,l,i,u,e,null)}}n&&ht(t,l,"srcSet",e.srcSe
t,e,null),a&&ht(t,l,"src",e.src,e,null);return;case"input":lt("invalid",t);var c=i=u=n=null,o=null,r=null;for(a in e)if(e.hasOwnProperty(a)){var h=e[a];if(h!=nu
ll)switch(a){case"name":n=h;break;case"type":u=h;break;case"checked":o=h;break;case"defaultChecked":r=h;break;case"value":i=h;break;case"defaultValue":c=h;break
;case"children":case"dangerouslySetInnerHTML":if(h!=null)throw Error(O(137,l));break;default:ht(t,l,a,h,e,null)}}I1(t,i,c,o,r,u,n,!1);return;case"select":lt("in
valid",t),a=u=i=null;for(n in e)if(e.hasOwnProperty(n)&&(c=e[n],c!=null))switch(n){case"value":i=c;break;case"defaultValue":u=c;break;case"multiple":a=c;default
:ht(t,l,n,c,e,null)}l=i,e=u,t.multiple=!!a,l!=null?Un(t,!!a,l,!1):e!=null&&Un(t,!!a,e,!0);return;case"textarea":lt("invalid",t),i=n=a=null;for(u in e)if(e.hasOw
nProperty(u)&&(c=e[u],c!=null))switch(u){case"value":a=c;break;case"defaultValue":n=c;break;case"children":i=c;break;case"dangerouslySetInnerHTML":if(c!=null)th
row Error(O(91));break;default:ht(t,l,u,c,e,null)}tm(t,a,n,i);return;case"option":for(o in e)e.hasOwnProperty(o)&&(a=e[o],a!=null)&&(o==="selected"?t.selected=a
&&typeof a!="function"&&typeof a!="symbol":ht(t,l,o,a,e,null));return;case"dialog":lt("beforetoggle",t),lt("toggle",t),lt("cancel",t),lt("close",t);break;case"i
frame":case"object":lt("load",t);break;case"video":case"audio":for(a=0;a<$i.length;a++)lt($i[a],t);break;case"image":lt("error",t),lt("load",t);break;case"detai
ls":lt("toggle",t);break;case"embed":case"source":case"link":lt("error",t),lt("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta
":case"param":case"track":case"wbr":case"menuitem":for(r in e)if(e.hasOwnProperty(r)&&(a=e[r],a!=null))switch(r){case"children":case"dangerouslySetInnerHTML":th
row Error(O(137,l));default:ht(t,l,r,a,e,null)}return;default:if(Xf(l)){for(h in e)e.hasOwnProperty(h)&&(a=e[h],a!==void 0&&Cf(t,l,h,a,e,void 0));return}}for(c 
in e)e.hasOwnProperty(c)&&(a=e[c],a!=null&&ht(t,l,c,a,e,null))}var E2={};function N2(t,l,e,a){switch(l){case"div":case"span":case"svg":case"path":case"a":case"g
":case"p":case"li":break;case"input":var n=null,i=null,u=null,c=null,o=null,r=null,h=null;for(b in e){var p=e[b];if(e.hasOwnProperty(b)&&p!=null)switch(b){case"
checked":break;case"value":break;case"defaultValue":o=p;default:a.hasOwnProperty(b)||ht(t,l,b,null,a,p)}}for(var s in a){var b=a[s];if(p=e[s],a.hasOwnProperty(s
)&&(b!=null||p!=null))switch(s){case"type":b!==p&&(rt=!0),i=b;break;case"name":b!==p&&(rt=!0),n=b;break;case"checked":b!==p&&(rt=!0),r=b;break;case"defaultCheck
ed":b!==p&&(rt=!0),h=b;break;case"value":b!==p&&(rt=!0),u=b;break;case"defaultValue":b!==p&&(rt=!0),c=b;break;case"children":case"dangerouslySetInnerHTML":if(b!
=null)throw Error(O(137,l));break;default:b!==p&&ht(t,l,s,b,a,p)}}kr(t,u,c,o,r,h,i,n);return;case"select":b=u=c=s=null;for(i in e)if(o=e[i],e.hasOwnProperty(i)&
&o!=null)switch(i){case"value":break;case"multiple":b=o;default:a.hasOwnProperty(i)||ht(t,l,i,null,a,o)}for(n in a)if(i=a[n],o=e[n],a.hasOwnProperty(n)&&(i!=nul
l||o!=null))switch(n){case"value":i!==o&&(rt=!0),s=i;break;case"defaultValue":i!==o&&(rt=!0),c=i;break;case"multiple":i!==o&&(rt=!0),u=i;default:i!==o&&ht(t,l,n
,i,a,o)}l=c,e=u,a=b,s!=null?Un(t,!!e,s,!1):!!a!=!!e&&(l!=null?Un(t,!!e,l,!0):Un(t,!!e,e?[]:"",!1));return;case"textarea":b=s=null;for(c in e)if(n=e[c],e.hasOwnP
roperty(c)&&n!=null&&!a.hasOwnProperty(c))switch(c){case"value":break;case"children":break;default:ht(t,l,c,null,a,n)}for(u in a)if(n=a[u],i=e[u],a.hasOwnProper
ty(u)&&(n!=null||i!=null))switch(u){case"value":n!==i&&(rt=!0),s=n;break;case"defaultValue":n!==i&&(rt=!0),b=n;break;case"children":break;case"dangerouslySetInn
erHTML":if(n!=null)throw Error(O(91));break;default:n!==i&&ht(t,l,u,n,a,i)}P1(t,s,b);return;case"option":for(var x in e)s=e[x],e.hasOwnProperty(x)&&s!=null&&!a.
hasOwnProperty(x)&&(x==="selected"?t.selected=!1:ht(t,l,x,null,a,s));for(o in a)s=a[o],b=e[o],a.hasOwnProperty(o)&&s!==b&&(s!=null||b!=null)&&(o==="selected"?(s
!==b&&(rt=!0),t.selected=s&&typeof s!="function"&&typeof s!="symbol"):ht(t,l,o,s,a,b));return;case"img":case"link":case"area":case"base":case"br":case"col":case
"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var T in e)s=e[T],e.hasOwnProperty(T)&&s!=null&&!a.ha
sOwnProperty(T)&&ht(t,l,T,null,a,s);for(r in a)if(s=a[r],b=e[r],a.hasOwnProperty(r)&&s!==b&&(s!=null||b!=null))switch(r){case"children":case"dangerouslySetInner
HTML":if(s!=null)throw Error(O(137,l));break;default:ht(t,l,r,s,a,b)}return;default:if(Xf(l)){for(var R in e)s=e[R],e.hasOwnProperty(R)&&s!==void 0&&!a.hasOwnPr
operty(R)&&Cf(t,l,R,void 0,a,s);for(h in a)s=a[h],b=e[h],!a.hasOwnProperty(h)||s===b||s===void 0&&b===void 0||Cf(t,l,h,s,a,b);return}}for(var d in e)s=e[d],e.ha
sOwnProperty(d)&&s!=null&&!a.hasOwnProperty(d)&&ht(t,l,d,null,a,s);for(p in a)s=a[p],b=e[p],!a.hasOwnProperty(p)||s===b||s==null&&b==null||ht(t,l,p,s,a,b)}funct
ion c1(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function M2(){if(typeof performanc
e.getEntriesByType=="function"){for(var t=0,l=0,e=performance.getEntriesByType("resource"),a=0;a<e.length;a++){var n=e[a],i=n.transferSize,u=n.initiatorType,c=n
.duration;if(i&&c&&c1(u)){for(u=0,c=n.responseEnd,a+=1;a<e.length;a++){var o=e[a],r=o.startTime;if(r>c)break;var h=o.transferSize,p=o.initiatorType;h&&c1(p)&&(o
=o.responseEnd,u+=h*(o<c?1:(c-r)/(o-r)))}if(--a,l+=8*(i+u)/(n.duration/1e3),t++,10<t)break}}if(0<t)return l/t/1e6}return navigator.connection&&(t=navigator.conn
ection.downlink,typeof t=="number")?t:5}var Df=null,_f=null;function Ii(t){return t.nodeType===9?t:t.ownerDocument}function o1(t){switch(t){case"http://www.w3.o
rg/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function ih(t,l){if(t===0)switch(l){case"svg":return 1;case"math":retu
rn 2;default:return 0}return t===1&&l==="foreignObject"?0:t}function uh(t,l,e,a){return e=Ii(e).createElement(t),e[It]=a,e[xl]=l,el(e,t,l),Zt(e),e}function Rf(t
,l){return t==="textarea"||t==="noscript"||typeof l.children=="string"||typeof l.children=="number"||typeof l.children=="bigint"||typeof l.dangerouslySetInnerHT
ML=="object"&&l.dangerouslySetInnerHTML!==null&&l.dangerouslySetInnerHTML.__html!=null}var Mr=null;function z2(){var t=window.event;return t&&t.type==="popstate
"?t===Mr?!1:(Mr=t,!0):(Mr=null,!1)}var _s=typeof setTimeout=="function"?setTimeout:void 0,A2=typeof clearTimeout=="function"?clearTimeout:void 0,r1=typeof Promi
se=="function"?Promise:void 0,f1=typeof requestAnimationFrame=="function"?requestAnimationFrame:_s,O2=typeof queueMicrotask=="function"?queueMicrotask:typeof r1
<"u"?function(t){return r1.resolve(null).then(t).catch(C2)}:_s;function C2(t){setTimeout(function(){throw t})}function Ma(t){return t==="head"}function s1(t,l){
var e=l,a=0;do{var n=e.nextSibling;if(t.removeChild(e),n&&n.nodeType===8)if(e=n.data,e==="/$"||e==="/&"){if(a===0){t.removeChild(n),ti(l);return}a--}else if(e==
="$"||e==="$?"||e==="$~"||e==="$!"||e==="&")a++;else if(e==="html")Ar(t.ownerDocument.documentElement);else if(e==="head"){e=t.ownerDocument.head,Ar(e);for(var 
i=e.firstChild;i;){var u=i.nextSibling,c=i.nodeName;i[cu]||c==="SCRIPT"||c==="STYLE"||c==="LINK"&&i.rel.toLowerCase()==="stylesheet"||e.removeChild(i),i=u}}else
 e==="body"&&Ar(t.ownerDocument.body);e=n}while(e);ti(l)}function d1(t,l){var e=t;t=0;do{var a=e.nextSibling;if(e.nodeType===1?l?(e._stashedDisplay=e.style.disp
lay,e.style.display="none"):(e.style.display=e._stashedDisplay||"",e.getAttribute("style")===""&&e.removeAttribute("style")):e.nodeType===3&&(l?(e._stashedText=
e.nodeValue,e.nodeValue=""):e.nodeValue=e._stashedText||""),a&&a.nodeType===8)if(e=a.data,e==="/$"){if(t===0)break;t--}else e!=="$"&&e!=="$?"&&e!=="$~"&&e!=="$!
"||t++;e=a}while(e)}function ch(t,l,e){if(l=CSS.escape(l)!==l?"r-"+btoa(l).replace(/=/g,""):l,t.style.viewTransitionName=l,e!=null&&(t.style.viewTransitionClass
=e),e=getComputedStyle(t),e.display==="inline"){if(l=t.getClientRects(),l.length===1)var a=1;else for(var n=a=0;n<l.length;n++){var i=l[n];0<i.width&&0<i.height
&&a++}a===1&&(t=t.style,t.display=l.length===1?"inline-block":"block",t.marginTop="-"+e.paddingTop,t.marginBottom="-"+e.paddingBottom)}}function oh(t,l){t=t.sty
le,l=l.style;var e=l!=null?l.hasOwnProperty("viewTransitionName")?l.viewTransitionName:l.hasOwnProperty("view-transition-name")?l["view-transition-name"]:null:n
ull;t.viewTransitionName=e==null||typeof e=="boolean"?"":(""+e).trim(),e=l!=null?l.hasOwnProperty("viewTransitionClass")?l.viewTransitionClass:l.hasOwnProperty(
"view-transition-class")?l["view-transition-class"]:null:null,t.viewTransitionClass=e==null||typeof e=="boolean"?"":(""+e).trim(),t.display==="inline-block"&&(l
==null?t.display=t.margin="":(e=l.display,t.display=e==null||typeof e=="boolean"?"":e,e=l.margin,e!=null?t.margin=e:(e=l.hasOwnProperty("marginTop")?l.marginTop
:l["margin-top"],t.marginTop=e==null||typeof e=="boolean"?"":e,l=l.hasOwnProperty("marginBottom")?l.marginBottom:l["margin-bottom"],t.marginBottom=l==null||type
of l=="boolean"?"":l)))}function rh(t,l,e){return e=e.ownerDocument.defaultView,{rect:t,abs:l.position==="absolute"||l.position==="fixed",clip:l.clipPath!=="non
e"||l.overflow!=="visible"||l.filter!=="none"||l.mask!=="none"||l.mask!=="none"||l.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=e.innerHeight&&t.le
ft<=e.innerWidth}}function Uf(t){var l=t.getBoundingClientRect(),e=getComputedStyle(t);return rh(l,e,t)}function D2(t){var l=t.getBoundingClientRect();l=new DOM
Rect(l.x+2e4,l.y+2e4,l.width,l.height);var e=getComputedStyle(t);return rh(l,e,t)}function _2(t){return t.documentElement.clientHeight}function R2(t){this.addEv
entListener("load",t),this.addEventListener("error",t)}function U2(t,l,e,a,n,i,u,c,o){var r=l.nodeType===9?l:l.ownerDocument;try{var h=r.startViewTransition({up
date:function(){var s=r.defaultView,b=s.navigation&&s.navigation.transition,x=r.fonts.status;a();var T=[];if(x==="loaded"&&(_2(r),r.fonts.status==="loading"&&T.
push(r.fonts.ready)),x=T.length,t!==null)for(var R=t.suspenseyImages,d=0,f=0;f<R.length;f++){var y=R[f];if(!y.complete){var S=y.getBoundingClientRect();if(0<S.b
ottom&&0<S.right&&S.top<s.innerHeight&&S.left<s.innerWidth){if(d+=Sh(y),d>Nc){T.length=x;break}y=new Promise(R2.bind(y)),T.push(y)}}}if(0<T.length)return s=Prom
ise.race([Promise.all(T),new Promise(function(A){return setTimeout(A,500)})]).then(n,n),(b?Promise.allSettled([b.finished,s]):s).then(i,i);if(n(),b)return b.fin
ished.then(i,i);i()},types:e});r.__reactViewTransition=h;var p=[];return h.ready.then(function(){for(var s=r.documentElement.getAnimations({subtree:!0}),b=0;b<s
.length;b++){var x=s[b],T=x.effect,R=T.pseudoElement;if(R!=null&&R.startsWith("::view-transition")){p.push(x),x=T.getKeyframes();for(var d=R=void 0,f=!0,y=0;y<x
.length;y++){var S=x[y],A=S.width;if(R===void 0)R=A;else if(R!==A){f=!1;break}if(A=S.height,d===void 0)d=A;else if(d!==A){f=!1;break}delete S.width,delete S.hei
ght,S.transform==="none"&&delete S.transform}f&&R!==void 0&&d!==void 0&&(T.setKeyframes(x),f=getComputedStyle(T.target,T.pseudoElement),f.width!==R||f.height!==
d)&&(f=x[0],f.width=R,f.height=d,f=x[x.length-1],f.width=R,f.height=d,T.setKeyframes(x))}}u()},function(s){r.__reactViewTransition===h&&(r.__reactViewTransition
=null);try{typeof s=="object"&&s!==null&&s.name==="InvalidStateError"&&(s.message==="View transition was skipped because document visibility state is hidden."||
s.message==="Skipping view transition because document visibility state has become hidden."||s.message==="Skipping view transition because viewport size changed
."||s.message==="Transition was aborted because of invalid state")&&(s=null),s!==null&&o(s)}finally{a(),n(),u()}}),h.finished.finally(function(){for(var s=0;s<p
.length;s++)p[s].cancel();r.__reactViewTransition===h&&(r.__reactViewTransition=null),c()}),h}catch{return a(),n(),u(),null}}function Ga(t,l){this._scope=docume
nt.documentElement,this._selector="::view-transition-"+t+"("+l+")"}Ga.prototype.animate=function(t,l){return l=typeof l=="number"?{duration:l}:St({},l),l.pseudo
Element=this._selector,this._scope.animate(t,l)};Ga.prototype.getAnimations=function(){for(var t=this._scope,l=this._selector,e=t.getAnimations({subtree:!0}),a=
[],n=0;n<e.length;n++){var i=e[n].effect;i!==null&&i.target===t&&i.pseudoElement===l&&a.push(e[n])}return a};Ga.prototype.getComputedStyle=function(){return get
ComputedStyle(this._scope,this._selector)};function fh(t){return{name:t,group:new Ga("group",t),imagePair:new Ga("image-pair",t),old:new Ga("old",t),new:new Ga(
"new",t)}}function Rl(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}Rl.prototype.addEventListener=function(t,l,e){var a=null,n=null;if(!(e!
=null&&typeof e!="boolean"&&(a=e.signal||null,a!==null&&a.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var i=this._eventListeners;if(sh(i,t
,l,e)===-1){var u=this,c=l;e!=null&&typeof e!="boolean"&&e.once===!0&&(c=function(o){u.removeEventListener(t,l,e),typeof l=="function"?l.call(this,o):l.handleEv
ent(o)}),a!==null&&(n=u.removeEventListener.bind(u,t,l,e),a.addEventListener("abort",n,{once:!0}),n=a.removeEventListener.bind(a,"abort",n)),a=$n(e),i.push({typ
e:t,listener:l,optionsOrUseCapture:e,attachedListener:c,cleanup:n}),pl(this._fragmentFiber.child,!1,w2,t,c,a)}this._eventListeners=i}};function w2(t,l,e,a){retu
rn kt(t).addEventListener(l,e,a),!1}Rl.prototype.removeEventListener=function(t,l,e){var a=this._eventListeners;if(a!==null&&(l=sh(a,t,l,e),l!==-1)){var n=a[l];
e=n.attachedListener;var i=n.cleanup;n=$n(n.optionsOrUseCapture),pl(this._fragmentFiber.child,!1,H2,t,e,n),a.splice(l,1),i!==null&&i()}};function H2(t,l,e,a){re
turn kt(t).removeEventListener(l,e,a),!1}function $n(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,p
assive:t.passive}:t}function m1(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function sh(t,l,e,a){if(t.length===0)retur
n-1;a=m1(a);for(var n=0;n<t.length;n++){var i=t[n];if(i.type===l&&i.listener===e&&m1(i.optionsOrUseCapture)===a)return n}return-1}Rl.prototype.dispatchEvent=fun
ction(t){var l=Ia(this._fragmentFiber);if(l===null)return!0;l=kt(l);var e=this._eventListeners;if(e!==null&&0<e.length||!t.bubbles){var a=l.nodeType===9?l.creat
eComment(""):document.createTextNode("");if(e)for(var n=0;n<e.length;n++){var i=e[n];a.addEventListener(i.type,i.attachedListener,$n(i.optionsOrUseCapture))}if(
l.appendChild(a),t=a.dispatchEvent(t),e)for(n=0;n<e.length;n++)i=e[n],a.removeEventListener(i.type,i.attachedListener,$n(i.optionsOrUseCapture));return l.remove
Child(a),t}return l.dispatchEvent(t)};Rl.prototype.focus=function(t){pl(this._fragmentFiber.child,!0,dh,t,void 0,void 0)};function dh(t,l){return t.tag===6?!1:(
t=kt(t),K2(t,l))}Rl.prototype.focusLast=function(t){var l=[];pl(this._fragmentFiber.child,!0,Rs,l,void 0,void 0);for(var e=l.length-1;0<=e&&!dh(l[e],t);e--);};f
unction Rs(t,l){return l.push(t),!1}Rl.prototype.blur=function(){var t=Ia(this._fragmentFiber);t!==null&&(t=kt(t),t=Ii(t).activeElement,t!==null&&pl(this._fragm
entFiber.child,!1,L2,t,void 0,void 0))};function L2(t,l){return t.tag===6?!1:(t=kt(t),t===l||t.contains(l)?(l.blur(),!0):!1)}Rl.prototype.observeUsing=function(
t){this._observers===null&&(this._observers=new Set),this._observers.add(t),pl(this._fragmentFiber.child,!1,B2,t,void 0,void 0)};function B2(t,l){return t.tag==
=6||(t=kt(t),l.observe(t)),!1}Rl.prototype.unobserveUsing=function(t){var l=this._observers;if(l!==null&&l.has(t)){l.delete(t),pl(this._fragmentFiber.child,!1,G
2,t,void 0,void 0);for(var e=l=0;e<Pl.length;e++){var a=Pl[e];a.fragmentInstance===this&&a.observer===t?t.unobserve(a.instance):Pl[l++]=a}Pl.length=l}};function
 G2(t,l){return t.tag===6||(t=kt(t),l.unobserve(t)),!1}var Pl=[],zr=!1;function q2(t,l,e){Pl.push({fragmentInstance:t,observer:l,instance:e}),zr||(zr=!0,J2(func
tion(){zr=!1;var a=Pl;Pl=[];for(var n=0;n<a.length;n++){var i=a[n];i.observer.unobserve(i.instance)}}))}Rl.prototype.getClientRects=function(){var t=[];return p
l(this._fragmentFiber.child,!1,k2,t,void 0,void 0),t};function k2(t,l){if(t.tag===6){t=t.stateNode;var e=t.ownerDocument.createRange();e.selectNodeContents(t),l
.push.apply(l,e.getClientRects())}else t=kt(t),l.push.apply(l,t.getClientRects());return!1}Rl.prototype.getRootNode=function(t){var l=Ia(this._fragmentFiber);re
turn l===null?this:kt(l).getRootNode(t)};Rl.prototype.compareDocumentPosition=function(t){var l=Ia(this._fragmentFiber);if(l===null)return Node.DOCUMENT_POSITIO
N_DISCONNECTED;var e=[];pl(this._fragmentFiber.child,!1,Rs,e,void 0,void 0);var a=kt(l);if(e.length===0){if(e=a,Z0(this._fragmentFiber)){t:{for(l=this._fragment
Fiber.return;l!==null;){if(l.tag===4){l=l.stateNode.containerInfo;break t}if(l.tag===3||l.tag===5||l.tag===27)break;l=l.return}l=null}l!=null&&(e=l)}l=this._fra
gmentFiber;var n=a=e.compareDocumentPosition(t);return e===t?n=Node.DOCUMENT_POSITION_CONTAINS:a&Node.DOCUMENT_POSITION_CONTAINED_BY&&(e=w1(l)[1],e===null?n=Nod
e.DOCUMENT_POSITION_PRECEDING:(t=kt(e).compareDocumentPosition(t),n=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POS
ITION_PRECEDING)),n|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}l=kt(e[0]),n=kt(e[e.length-1]);var i=Z0(this._fragmentFiber)?l.parentElement:a;if(i==null)re
turn Node.DOCUMENT_POSITION_DISCONNECTED;a=i.compareDocumentPosition(l)&Node.DOCUMENT_POSITION_CONTAINED_BY,i=i.compareDocumentPosition(n)&Node.DOCUMENT_POSITIO
N_CONTAINED_BY;var u=l.compareDocumentPosition(t),c=n.compareDocumentPosition(t),o=u&Node.DOCUMENT_POSITION_CONTAINED_BY||c&Node.DOCUMENT_POSITION_CONTAINED_BY;
return c=a&&i&&u&Node.DOCUMENT_POSITION_FOLLOWING&&c&Node.DOCUMENT_POSITION_PRECEDING,l=a&&l===t||i&&n===t||o||c?Node.DOCUMENT_POSITION_CONTAINED_BY:!a&&l===t||
!i&&n===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:u,l&Node.DOCUMENT_POSITION_DISCONNECTED||l&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||V2(l,this._f
ragmentFiber,e[0],e[e.length-1],t)?l:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function V2(t,l,e,a,n){var i=Ba(n);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY
){if(e=!!i)t:{for(;i!==null;){if(i.tag===7&&(i===l||i.alternate===l)){e=!0;break t}i=i.return}e=!1}return e}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(i===null)re
turn i=n.ownerDocument,n===i||n===i.documentElement||n===i.body;t:{for(i=l,l=Ia(l);i!==null;){if(!(i.tag!==5&&i.tag!==3&&i.tag!==27||i!==l&&i.alternate!==l)){i=
!0;break t}i=i.return}i=!1}return i}return t&Node.DOCUMENT_POSITION_PRECEDING?((l=!!i)&&!(l=i===e)&&(l=Cr(e,i,K0),l===null?l=!1:(pl(l,!0,gg,i,e),i=xn,xn=null,l=
i!==null)),l):t&Node.DOCUMENT_POSITION_FOLLOWING?((l=!!i)&&!(l=i===a)&&(l=Cr(a,i,K0),l===null?l=!1:(pl(l,!0,bg,i,a),i=xn,Or=xn=null,l=i!==null)),l):!1}function 
y1(t,l){var e=t.ownerDocument.createRange();e.selectNodeContents(t),t=e.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,l?window.scrollY+t.top:win
dow.scrollY+t.bottom-window.innerHeight)}Rl.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(O(566));var l=[];pl(this._fragmentFiber.child
,!1,Rs,l,void 0,void 0);var e=t!==!1;if(l.length===0){var a=w1(this._fragmentFiber);if(a=e?a[1]||a[0]||Ia(this._fragmentFiber):a[0]||a[1],a===null)return;if(a.t
ag===6){t=kt(a),y1(t,e);return}if(a=kt(a),a.nodeType!==9){if(a.nodeType===11){e="host"in a?a.host:null,e!==null&&e.scrollIntoView(t);return}a.scrollIntoView(t)}
}for(a=e?l.length-1:0;a!==(e?-1:l.length);){var n=l[a];n.tag===6?(n=kt(n),y1(n,e)):kt(n).scrollIntoView(t),a+=e?-1:1}};function Y2(t,l){return t=kt(t),mh(t,l),!
1}function mh(t,l){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(l)}function yh(t,l){var e=l._eventListeners;if(e!==null)for(var a=0;a
<e.length;a++){var n=e[a];t.addEventListener(n.type,n.attachedListener,$n(n.optionsOrUseCapture))}t.nodeType!==3&&(e=l._observers,e!==null&&e.forEach(function(i
){for(var u=0,c=0;c<Pl.length;c++){var o=Pl[c];(o.fragmentInstance!==l||o.observer!==i||o.instance!==t)&&(Pl[u++]=o)}Pl.length=u,i.observe(t)}),mh(t,l))}functio
n j2(t,l){var e=l._eventListeners;if(e!==null)for(var a=0;a<e.length;a++){var n=e[a];t.removeEventListener(n.type,n.attachedListener,$n(n.optionsOrUseCapture))}
t.nodeType!==3&&(e=l._observers,e!==null&&e.forEach(function(i){typeof i.rootMargin=="string"?q2(l,i,t):i.unobserve(t)}),t.reactFragments!=null&&t.reactFragment
s.delete(l))}function wf(t){var l=t.firstChild;for(l&&l.nodeType===10&&(l=l.nextSibling);l;){var e=l;switch(l=l.nextSibling,e.nodeName){case"HTML":case"HEAD":ca
se"BODY":wf(e),ao(e);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(e.rel.toLowerCase()==="stylesheet")continue}t.removeChild(e)}}function Q2(t,l,e,a)
{for(;t.nodeType===1;){var n=e;if(t.nodeName.toLowerCase()!==l.toLowerCase()){if(!a&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(a){if(!t[cu])switch
(l){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(i=t.getAttribute("rel"),i==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(
i!==n.rel||t.getAttribute("href")!==(n.href==null||n.href===""?null:n.href)||t.getAttribute("crossorigin")!==(n.crossOrigin==null?null:n.crossOrigin)||t.getAttr
ibute("title")!==(n.title==null?null:n.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(i=t.getAttribute("s
rc"),(i!==(n.src==null?null:n.src)||t.getAttribute("type")!==(n.type==null?null:n.type)||t.getAttribute("crossorigin")!==(n.crossOrigin==null?null:n.crossOrigin
))&&i&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(l==="input"&&t.type==="hidden"){var i=n.name==null?null:""+
n.name;if(n.type==="hidden"&&t.getAttribute("name")===i)return t}else return t;if(t=Vl(t.nextSibling),t===null)break}return null}function X2(t,l,e){if(l==="")re
turn null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!e||(t=Vl(t.nextSibling),t===null))return null;return t}function hh
(t,l){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!l||(t=Vl(t.nextSibling),t===null))return null;return t}function Hf(t){
return t.data==="$?"||t.data==="$~"}function Us(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function Z2(t,l){var e=t.ownerDoc
ument;if(t.data==="$~")t._reactRetry=l;else if(t.data!=="$?"||e.readyState!=="loading")l();else{var a=function(){l(),e.removeEventListener("DOMContentLoaded",a)
};e.addEventListener("DOMContentLoaded",a),t._reactRetry=a}}function Vl(t){for(;t!=null;t=t.nextSibling){var l=t.nodeType;if(l===1||l===3)break;if(l===8){if(l=t
.data,l==="$"||l==="$!"||l==="$?"||l==="$~"||l==="&"||l==="F!"||l==="F")break;if(l==="/$"||l==="/&")return null}}return t}var Lf=null;function h1(t){t=t.nextSib
ling;for(var l=0;t;){if(t.nodeType===8){var e=t.data;if(e==="/$"||e==="/&"){if(l===0)return Vl(t.nextSibling);l--}else e!=="$"&&e!=="$!"&&e!=="$?"&&e!=="$~"&&e!
=="&"||l++}t=t.nextSibling}return null}function v1(t){t=t.previousSibling;for(var l=0;t;){if(t.nodeType===8){var e=t.data;if(e==="$"||e==="$!"||e==="$?"||e==="$
~"||e==="&"){if(l===0)return t;l--}else e!=="/$"&&e!=="/&"||l++}t=t.previousSibling}return null}function K2(t,l){function e(){a=!0}if(t.ownerDocument.activeElem
ent===t)return!0;var a=!1;try{t.ownerDocument.addEventListener("focus",e,!0),(t.focus||HTMLElement.prototype.focus).call(t,l)}finally{t.ownerDocument.removeEven
tListener("focus",e,!0)}return a}function J2(t){f1(function(){f1(function(l){return t(l)})})}function vh(t,l,e){switch(l=Ii(e),t){case"html":if(t=l.documentElem
ent,!t)throw Error(O(452));return t;case"head":if(t=l.head,!t)throw Error(O(453));return t;case"body":if(t=l.body,!t)throw Error(O(454));return t;default:throw 
Error(O(451))}}function gh(t,l,e){for(var a in e){var n=e[a];e.hasOwnProperty(a)&&n!=null&&ht(t,l,a,null,E2,n)}e.dangerouslySetInnerHTML!=null&&(t.textContent="
"),t.onclick===ye&&(t.onclick=null),ao(t)}function Ar(t){for(var l=t.attributes;l.length;)t.removeAttributeNode(l[0]);ao(t)}var Yl=new Map,g1=new Set;function P
i(t){if(typeof t.getRootNode=="function"){var l=t.getRootNode();if(l.nodeType===9||l.nodeType===11)return l}return t.nodeType===9?t:t.ownerDocument}var je=dt.d;
dt.d={f:W2,r:$2,D:F2,C:I2,L:P2,m:tp,X:ep,S:lp,M:ap};function W2(){var t=je.f(),l=bo();return t||l}function $2(t){var l=ei(t);l!==null&&l.tag===5&&l.type==="form
"?ly(l):je.r(t)}var ui=typeof document>"u"?null:document;function bh(t,l,e){var a=ui;if(a&&typeof l=="string"&&l){var n=Gl(l);n='link[rel="'+t+'"][href="'+n+'"]
',typeof e=="string"&&(n+='[crossorigin="'+e+'"]'),g1.has(n)||(g1.add(n),t={rel:t,crossOrigin:e,href:l},a.querySelector(n)===null&&(l=a.createElement("link"),el
(l,"link",t),Zt(l),a.head.appendChild(l)))}}function F2(t){je.D(t),bh("dns-prefetch",t,null)}function I2(t,l){je.C(t,l),bh("preconnect",t,l)}function P2(t,l,e){
je.L(t,l,e);var a=ui;if(a&&t&&l){var n='link[rel="preload"][as="'+Gl(l)+'"]';l==="image"&&e&&e.imageSrcSet?(n+='[imagesrcset="'+Gl(e.imageSrcSet)+'"]',typeof e.
imageSizes=="string"&&(n+='[imagesizes="'+Gl(e.imageSizes)+'"]')):n+='[href="'+Gl(t)+'"]';var i=n;switch(l){case"style":i=Fn(t);break;case"script":i=ci(t)}if(!(
Yl.has(i)||(t=St({rel:"preload",href:l==="image"&&e&&e.imageSrcSet?void 0:t,as:l},e),Yl.set(i,t),a.querySelector(n)!==null||l==="style"&&a.querySelector(mu(i))|
|l==="script"&&a.querySelector(yu(i))))){var u=a.createElement("link");el(u,"link",t),l==="style"&&(u[_c]=!0,u.onload=u.onerror=function(){K1(u)}),Zt(u),a.head.
appendChild(u)}}}function tp(t,l){je.m(t,l);var e=ui;if(e&&t){var a=l&&typeof l.as=="string"?l.as:"script",n='link[rel="modulepreload"][as="'+Gl(a)+'"][href="'+
Gl(t)+'"]',i=n;switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":i=ci(t)}if(!Yl.has(i)&&(t=St({re
l:"modulepreload",href:t},l),Yl.set(i,t),e.querySelector(n)===null)){switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case
"worker":case"script":if(e.querySelector(yu(i)))return}a=e.createElement("link"),el(a,"link",t),Zt(a),e.head.appendChild(a)}}}function lp(t,l,e){je.S(t,l,e);var
 a=ui;if(a&&t){var n=Rn(a).hoistableStyles,i=Fn(t);l=l||"default";var u=n.get(i);if(!u){var c={loading:0,preload:null};if(u=a.querySelector(mu(i)))c.loading=5;e
lse{t=St({rel:"stylesheet",href:t,"data-precedence":l},e),(e=Yl.get(i))&&ws(t,e);var o=u=a.createElement("link");Zt(o),el(o,"link",t),o._p=new Promise(function(
r,h){o.onload=r,o.onerror=h}),o.addEventListener("load",function(){c.loading|=1}),o.addEventListener("error",function(){c.loading|=2}),c.loading|=4,Tc(u,l,a)}u=
{type:"stylesheet",instance:u,count:1,state:c},n.set(i,u)}}}function ep(t,l){je.X(t,l);var e=ui;if(e&&t){var a=Rn(e).hoistableScripts,n=ci(t),i=a.get(n);i||(i=e
.querySelector(yu(n)),i||(t=St({src:t,async:!0},l),(l=Yl.get(n))&&Hs(t,l),i=e.createElement("script"),Zt(i),el(i,"link",t),e.head.appendChild(i)),i={type:"scrip
t",instance:i,count:1,state:null},a.set(n,i))}}function ap(t,l){je.M(t,l);var e=ui;if(e&&t){var a=Rn(e).hoistableScripts,n=ci(t),i=a.get(n);i||(i=e.querySelecto
r(yu(n)),i||(t=St({src:t,async:!0,type:"module"},l),(l=Yl.get(n))&&Hs(t,l),i=e.createElement("script"),Zt(i),el(i,"link",t),e.head.appendChild(i)),i={type:"scri
pt",instance:i,count:1,state:null},a.set(n,i))}}function b1(t,l,e,a){var n=(n=ra.current)?Pi(n):null;if(!n)throw Error(O(446));switch(t){case"meta":case"title":
return null;case"style":return typeof e.precedence=="string"&&typeof e.href=="string"?(e=Fn(e.href),l=Rn(n).hoistableStyles,a=l.get(e),a||(a={type:"style",insta
nce:null,count:0,state:null},l.set(e,a)),a):{type:"void",instance:null,count:0,state:null};case"link":if(e.rel==="stylesheet"&&typeof e.href=="string"&&typeof e
.precedence=="string"){t=Fn(e.href);var i=Rn(n).hoistableStyles,u=i.get(t);if(u||(n=n.ownerDocument||n,u={type:"stylesheet",instance:null,count:0,state:{loading
:0,preload:null}},i.set(t,u),(i=n.querySelector(mu(t)))?i._p||(u.instance=i,u.state.loading=5):(i=Yl.get(t),i||(i={rel:"preload",as:"style",href:e.href,crossOri
gin:e.crossOrigin,integrity:e.integrity,media:e.media,hrefLang:e.hrefLang,referrerPolicy:e.referrerPolicy},Yl.set(t,i)),np(n,t,i,u.state))),l&&a===null)throw Er
ror(O(528,""));return u}if(l&&a!==null)throw Error(O(529,""));return null;case"script":return l=e.async,e=e.src,typeof e=="string"&&l&&typeof l!="function"&&typ
eof l!="symbol"?(e=ci(e),l=Rn(n).hoistableScripts,a=l.get(e),a||(a={type:"script",instance:null,count:0,state:null},l.set(e,a)),a):{type:"void",instance:null,co
unt:0,state:null};default:throw Error(O(444,t))}}function Fn(t){return'href="'+Gl(t)+'"'}function mu(t){return'link[rel="stylesheet"]['+t+"]"}function ph(t){ret
urn St({},t,{"data-precedence":t.precedence,precedence:null})}function np(t,l,e,a){if(l=t.querySelector('link[rel="preload"][as="style"]['+l+"]")){if(l[_c]!==!0
){a.loading=1;return}}else l=t.createElement("link"),l[_c]=!0,l.onload=l.onerror=K1.bind(null,l),el(l,"link",e),Zt(l),t.head.appendChild(l);a.preload=l,l.addEve
ntListener("load",function(){return a.loading|=1}),l.addEventListener("error",function(){return a.loading|=2})}function ci(t){return'[src="'+Gl(t)+'"]'}function
 yu(t){return"script[async]"+t}function p1(t,l,e){if(l.count++,l.instance===null)switch(l.type){case"style":var a=t.querySelector('style[data-href~="'+Gl(e.href
)+'"]');if(a)return l.instance=a,Zt(a),a;var n=St({},e,{"data-href":e.href,"data-precedence":e.precedence,href:null,precedence:null});return a=(t.ownerDocument|
|t).createElement("style"),Zt(a),el(a,"style",n),Tc(a,e.precedence,t),l.instance=a;case"stylesheet":n=Fn(e.href);var i=t.querySelector(mu(n));if(i)return l.stat
e.loading|=4,l.instance=i,Zt(i),i;a=ph(e),(n=Yl.get(n))&&ws(a,n),i=(t.ownerDocument||t).createElement("link"),Zt(i);var u=i;return u._p=new Promise(function(c,o
){u.onload=c,u.onerror=o}),el(i,"link",a),l.state.loading|=4,Tc(i,e.precedence,t),l.instance=i;case"script":return i=ci(e.src),(n=t.querySelector(yu(i)))?(l.ins
tance=n,Zt(n),n):(a=e,(n=Yl.get(i))&&(a=St({},e),Hs(a,n)),t=t.ownerDocument||t,n=t.createElement("script"),Zt(n),el(n,"link",a),t.head.appendChild(n),l.instance
=n);case"void":return null;default:throw Error(O(443,l.type))}else l.type==="stylesheet"&&(l.state.loading&4)===0&&(a=l.instance,l.state.loading|=4,Tc(a,e.prece
dence,t));return l.instance}function Tc(t,l,e){for(var a=e.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),n=a.length?a[a.len
gth-1]:null,i=n,u=0;u<a.length;u++){var c=a[u];if(c.dataset.precedence===l)i=c;else if(i!==n)break}i?i.parentNode.insertBefore(t,i.nextSibling):(l=e.nodeType===
9?e.head:e,l.insertBefore(t,l.firstChild))}function ws(t,l){t.crossOrigin==null&&(t.crossOrigin=l.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=l.refer
rerPolicy),t.title==null&&(t.title=l.title)}function Hs(t,l){t.crossOrigin==null&&(t.crossOrigin=l.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=l.refe
rrerPolicy),t.integrity==null&&(t.integrity=l.integrity)}var Ec=null;function x1(t,l,e){if(Ec===null){var a=new Map,n=Ec=new Map;n.set(e,a)}else n=Ec,a=n.get(e)
,a||(a=new Map,n.set(e,a));if(a.has(t))return a;for(a.set(t,null),e=e.getElementsByTagName(t),n=0;n<e.length;n++){var i=e[n];if(!(i[cu]||i[It]||t==="link"&&i.ge
tAttribute("rel")==="stylesheet")&&i.namespaceURI!=="http://www.w3.org/2000/svg"){var u=i.getAttribute(l)||"";u=t+u;var c=a.get(u);c?c.push(i):a.set(u,[i])}}ret
urn a}function Bf(t,l,e){t=t.ownerDocument||t,t.head.insertBefore(e,l==="title"?t.querySelector("head > title"):null)}function ip(t,l,e){if(e===1||l.itemProp!=n
ull)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof l.precedence!="string"||typeof l.href!="string"||l.href==="")break;return!0;case"li
nk":if(typeof l.rel!="string"||typeof l.href!="string"||l.href===""||l.onLoad||l.onError)break;return l.rel==="stylesheet"?(t=l.disabled,typeof l.precedence=="s
tring"&&t==null):!0;case"script":if(l.async&&typeof l.async!="function"&&typeof l.async!="symbol"&&!l.onLoad&&!l.onError&&l.src&&typeof l.src=="string")return!0
}return!1}function S1(t,l){return t==="img"&&l.src!=null&&l.src!==""&&l.onLoad==null&&l.loading!=="lazy"}function xh(t){return!(t.type==="stylesheet"&&(t.state.
loading&3)===0)}function Sh(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function T1(t,l){typeof l.decode=
="function"&&(t.imgCount++,l.complete||(t.imgBytes+=Sh(l),t.suspenseyImages.push(l)),t=op.bind(t),l.decode().then(t,t))}function up(t,l,e,a){if(e.type==="styles
heet"&&(typeof a.media!="string"||matchMedia(a.media).matches!==!1)&&(e.state.loading&4)===0){if(e.instance===null){var n=Fn(a.href),i=l.querySelector(mu(n));if
(i){l=i._p,l!==null&&typeof l=="object"&&typeof l.then=="function"&&(t.count++,t=tu.bind(t),l.then(t,t)),e.state.loading|=4,e.instance=i,Zt(i);return}i=l.ownerD
ocument||l,a=ph(a),(n=Yl.get(n))&&ws(a,n),i=i.createElement("link"),Zt(i);var u=i;u._p=new Promise(function(c,o){u.onload=c,u.onerror=o}),el(i,"link",a),e.insta
nce=i}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(e,l),(l=e.state.preload)&&(e.state.loading&3)===0&&(t.count++,e=tu.bind(t),l.addEventListe
ner("load",e),l.addEventListener("error",e))}}var Nc=0;function cp(t,l){return t.stylesheets&&t.count===0&&Mc(t,t.stylesheets),0<t.count||0<t.imgCount?function(
e){var a=setTimeout(function(){if(t.stylesheets&&Mc(t,t.stylesheets),t.unsuspend){var i=t.unsuspend;t.unsuspend=null,i()}},6e4+l);0<t.imgBytes&&Nc===0&&(Nc=6250
0*M2());var n=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&Mc(t,t.stylesheets),t.unsuspend)){var i=t.unsuspend;t.unsuspend=null,i
()}},(t.imgBytes>Nc?50:800)+l);return t.unsuspend=e,function(){t.unsuspend=null,clearTimeout(a),clearTimeout(n)}}:null}function Th(t){if(t.count===0&&(t.imgCoun
t===0||!t.waitingForImages)){if(t.stylesheets)Mc(t,t.stylesheets);else if(t.unsuspend){var l=t.unsuspend;t.unsuspend=null,l()}}}function tu(){this.count--,Th(th
is)}function op(){this.imgCount--,Th(this)}var to=null;function Mc(t,l){t.stylesheets=null,t.unsuspend!==null&&(t.count++,to=new Map,l.forEach(rp,t),to=null,tu.
call(t))}function rp(t,l){if(!(l.state.loading&4)){var e=to.get(t);if(e)var a=e.get(null);else{e=new Map,to.set(t,e);for(var n=t.querySelectorAll("link[data-pre
cedence],style[data-precedence]"),i=0;i<n.length;i++){var u=n[i];(u.nodeName==="LINK"||u.getAttribute("media")!=="not all")&&(e.set(u.dataset.precedence,u),a=u)
}a&&e.set(null,a)}n=l.instance,u=n.getAttribute("data-precedence"),i=e.get(u)||a,i===a&&e.set(null,n),e.set(u,n),this.count++,a=tu.bind(this),n.addEventListener
("load",a),n.addEventListener("error",a),i?i.parentNode.insertBefore(n,i.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(n,t.firstChild)),l.state.loading
|=4}}var In={$$typeof:me,Provider:null,Consumer:null,_currentValue:qa,_currentValue2:qa,_threadCount:0};function fp(t,l,e,a,n,i,u,c,o){this.tag=1,this.container
Info=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendi
ngCommit=null,this.callbackPriority=0,this.expirationTimes=lr(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes
=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=lr(0),this.hiddenUpdates=lr(null),this.identifierPrefix=a,this.onUnc
aughtError=n,this.onCaughtError=i,this.onRecoverableError=u,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=o,this.transitionTypes=null,this.incomp
leteTransitions=new Map}function Eh(t,l,e,a,n,i,u,c,o,r,h,p){return t=new fp(t,l,e,u,o,r,h,p,c),l=1,i===!0&&(l|=24),i=gl(3,null,null,l),t.current=i,i.stateNode=
t,l=ls(),l.refCount++,t.pooledCache=l,l.refCount++,i.memoizedState={element:a,isDehydrated:e,cache:l},ns(i),t}function Nh(t){return t?(t=On,t):On}function Mh(t,
l,e,a,n,i){n=Nh(n),a.context===null?a.context=n:a.pendingContext=n,a=sa(l),a.payload={element:e},i=i===void 0?null:i,i!==null&&(a.callback=i),e=da(t,a,l),e!==nu
ll&&(bl(e,t,l),Ri(e,t,l))}function E1(t,l){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var e=t.retryLane;t.retryLane=e!==0&&e<l?e:l}}function Ls(t,l){E1
(t,l),(t=t.alternate)&&E1(t,l)}function zh(t){if(t.tag===13||t.tag===31){var l=ln(t,67108864);l!==null&&bl(l,t,67108864),Ls(t,67108864)}}function N1(t){if(t.tag
===13||t.tag===31){var l=Dl();l=jf(l);var e=ln(t,l);e!==null&&bl(e,t,l),Ls(t,l)}}var Pn=!0;function sp(t,l,e,a){var n=X.T;X.T=null;var i=dt.p;try{dt.p=2,Bs(t,l,
e,a)}finally{dt.p=i,X.T=n}}function dp(t,l,e,a){var n=X.T;X.T=null;var i=dt.p;try{dt.p=8,Bs(t,l,e,a)}finally{dt.p=i,X.T=n}}function Bs(t,l,e,a){if(Pn){var n=Gf(
a);if(n===null)Nr(t,l,a,lo,e),M1(t,a);else if(yp(n,t,l,e,a))a.stopPropagation();else if(M1(t,a),l&4&&-1<mp.indexOf(t)){for(;n!==null;){var i=ei(n);if(i!==null)s
witch(i.tag){case 3:if(i=i.stateNode,i.current.memoizedState.isDehydrated){var u=wa(i.pendingLanes);if(u!==0){var c=i;for(c.pendingLanes|=2,c.entangledLanes|=2;
u;){var o=1<<31-Cl(u);c.entanglements[1]|=o,u&=~o}Se(i),(st&6)===0&&(Wc=Al()+500,du(0,!1))}}break;case 31:case 13:c=ln(i,2),c!==null&&bl(c,i,2),bo(),Ls(i,2)}if(
i=Gf(a),i===null&&Nr(t,l,a,lo,e),i===n)break;n=i}n!==null&&a.stopPropagation()}else Nr(t,l,a,null,e)}}function Gf(t){return t=Zf(t),Gs(t)}var lo=null;function G
s(t){if(lo=null,t=Ba(t),t!==null){var l=au(t);if(l===null)t=null;else{var e=l.tag;if(e===13){if(t=_1(l),t!==null)return t;t=null}else if(e===31){if(t=R1(l),t!==
null)return t;t=null}else if(e===3){if(l.stateNode.current.memoizedState.isDehydrated)return l.tag===3?l.stateNode.containerInfo:null;t=null}else l!==t&&(t=null
)}}return lo=t,null}function Ah(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"
dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedow
n":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit"
:case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":cas
e"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus"
:case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove
":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":cas
e"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Ag()){case G1:return 2;case q1:return 8;case Dc:case Og:return 32;case k1:retu
rn 268435456;default:return 32}default:return 32}}var qf=!1,va=null,ga=null,ba=null,lu=new Map,eu=new Map,ea=[],mp="mousedown mouseup touchcancel touchend touch
start auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy c
ut paste click change contextmenu reset".split(" ");function M1(t,l){switch(t){case"focusin":case"focusout":va=null;break;case"dragenter":case"dragleave":ga=nul
l;break;case"mouseover":case"mouseout":ba=null;break;case"pointerover":case"pointerout":lu.delete(l.pointerId);break;case"gotpointercapture":case"lostpointercap
ture":eu.delete(l.pointerId)}}function Si(t,l,e,a,n,i){return t===null||t.nativeEvent!==i?(t={blockedOn:l,domEventName:e,eventSystemFlags:a,nativeEvent:i,target
Containers:[n]},l!==null&&(l=ei(l),l!==null&&zh(l)),t):(t.eventSystemFlags|=a,l=t.targetContainers,n!==null&&l.indexOf(n)===-1&&l.push(n),t)}function yp(t,l,e,a
,n){switch(l){case"focusin":return va=Si(va,t,l,e,a,n),!0;case"dragenter":return ga=Si(ga,t,l,e,a,n),!0;case"mouseover":return ba=Si(ba,t,l,e,a,n),!0;case"point
erover":var i=n.pointerId;return lu.set(i,Si(lu.get(i)||null,t,l,e,a,n)),!0;case"gotpointercapture":return i=n.pointerId,eu.set(i,Si(eu.get(i)||null,t,l,e,a,n))
,!0}return!1}function Oh(t){var l=Ba(t.target);if(l!==null){var e=au(l);if(e!==null){if(l=e.tag,l===13){if(l=_1(e),l!==null){t.blockedOn=l,F0(t.priority,functio
n(){N1(e)});return}}else if(l===31){if(l=R1(e),l!==null){t.blockedOn=l,F0(t.priority,function(){N1(e)});return}}else if(l===3&&e.stateNode.current.memoizedState
.isDehydrated){t.blockedOn=e.tag===3?e.stateNode.containerInfo:null;return}}}t.blockedOn=null}function zc(t){if(t.blockedOn!==null)return!1;for(var l=t.targetCo
ntainers;0<l.length;){var e=Gf(t.nativeEvent);if(e===null){e=t.nativeEvent;var a=new e.constructor(e.type,e);Vr=a,e.target.dispatchEvent(a),Vr=null}else return 
l=ei(e),l!==null&&zh(l),t.blockedOn=e,!1;l.shift()}return!0}function z1(t,l,e){zc(t)&&e.delete(l)}function hp(){qf=!1,va!==null&&zc(va)&&(va=null),ga!==null&&zc
(ga)&&(ga=null),ba!==null&&zc(ba)&&(ba=null),lu.forEach(z1),eu.forEach(z1)}function uc(t,l){t.blockedOn===l&&(t.blockedOn=null,qf||(qf=!0,Vt.unstable_scheduleCa
llback(Vt.unstable_NormalPriority,hp)))}var cc=null;function A1(t){cc!==t&&(cc=t,Vt.unstable_scheduleCallback(Vt.unstable_NormalPriority,function(){cc===t&&(cc=
null);for(var l=0;l<t.length;l+=3){var e=t[l],a=t[l+1],n=t[l+2];if(typeof a!="function"){if(Gs(a||e)===null)continue;break}var i=ei(e);i!==null&&(t.splice(l,3),
l-=3,af(i,{pending:!0,data:n,method:e.method,action:a},a,n))}}))}function ti(t){function l(o){return uc(o,t)}va!==null&&uc(va,t),ga!==null&&uc(ga,t),ba!==null&&
uc(ba,t),lu.forEach(l),eu.forEach(l);for(var e=0;e<ea.length;e++){var a=ea[e];a.blockedOn===t&&(a.blockedOn=null)}for(;0<ea.length&&(e=ea[0],e.blockedOn===null)
;)Oh(e),e.blockedOn===null&&ea.shift();if(e=(t.ownerDocument||t).$$reactFormReplay,e!=null)for(a=0;a<e.length;a+=3){var n=e[a],i=e[a+1],u=n[xl]||null;if(typeof 
i=="function")u||A1(e);else if(u){var c=null;if(i&&i.hasAttribute("formAction")){if(n=i,u=i[xl]||null)c=u.formAction;else if(Gs(n)!==null)continue}else c=u.acti
on;typeof c=="function"?e[a+1]=c:(e.splice(a,3),a-=3),A1(e)}}}function Ch(){function t(i){i.canIntercept&&i.info==="react-transition"&&i.intercept({handler:func
tion(){return new Promise(function(u){return n=u})},focusReset:"manual",scroll:"manual"})}function l(){n!==null&&(n(),n=null),a||setTimeout(e,20)}function e(){i
f(!a&&!navigation.transition){var i=navigation.currentEntry;i&&i.url!=null&&navigation.navigate(i.url,{state:i.getState(),info:"react-transition",history:"repla
ce"})}}if(typeof navigation=="object"){var a=!1,n=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",l),navigat
ion.addEventListener("navigateerror",l),setTimeout(e,100),function(){a=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigates
uccess",l),navigation.removeEventListener("navigateerror",l),n!==null&&(n(),n=null)}}}function qs(t){this._internalRoot=t}So.prototype.render=qs.prototype.rende
r=function(t){var l=this._internalRoot;if(l===null)throw Error(O(409));var e=l.current,a=Dl();Mh(e,a,t,l,null,null)};So.prototype.unmount=qs.prototype.unmount=f
unction(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var l=t.containerInfo;Mh(t.current,2,null,t,null,null),bo(),l[li]=null}};function So(t){
this._internalRoot=t}So.prototype.unstable_scheduleHydration=function(t){if(t){var l=Z1();t={blockedOn:null,target:t,priority:l};for(var e=0;e<ea.length&&l!==0&
&l<ea[e].priority;e++);ea.splice(e,0,t),e===0&&Oh(t)}};var O1=C1.version;if(O1!=="19.3.1")throw Error(O(527,O1,"19.3.1"));dt.findDOMNode=function(t){var l=t._re
actInternals;if(l===void 0)throw typeof t.render=="function"?Error(O(188)):(t=Object.keys(t).join(","),Error(O(268,t)));return t=vg(l),t=t!==null?U1(t):null,t=t
===null?null:t.stateNode,t};var vp={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:X,reconcilerVersion:"19.3.1"};if(typeof _
_REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(Ti=__REACT_DEVTOOLS_GLOBAL_HOOK__,!Ti.isDisabled&&Ti.supportsFiber))try{nu=Ti.inject(vp),Ol=Ti}catch{}var Ti;To.createRoot=f
unction(t,l){if(!D1(t))throw Error(O(299));var e=!1,a="",n=ry,i=fy,u=sy;return l!=null&&(l.unstable_strictMode===!0&&(e=!0),l.identifierPrefix!==void 0&&(a=l.id
entifierPrefix),l.onUncaughtError!==void 0&&(n=l.onUncaughtError),l.onCaughtError!==void 0&&(i=l.onCaughtError),l.onRecoverableError!==void 0&&(u=l.onRecoverabl
eError)),l=Eh(t,1,!1,null,null,e,a,null,n,i,u,Ch),t[li]=l.current,Ds(t),new qs(l)};To.hydrateRoot=function(t,l,e){if(!D1(t))throw Error(O(299));var a=!1,n="",i=
ry,u=fy,c=sy,o=null;return e!=null&&(e.unstable_strictMode===!0&&(a=!0),e.identifierPrefix!==void 0&&(n=e.identifierPrefix),e.onUncaughtError!==void 0&&(i=e.onU
ncaughtError),e.onCaughtError!==void 0&&(u=e.onCaughtError),e.onRecoverableError!==void 0&&(c=e.onRecoverableError),e.formState!==void 0&&(o=e.formState)),l=Eh(
t,1,!0,l,e??null,a,n,o,i,u,c,Ch),l.context=Nh(null),e=l.current,a=Dl(),a=jf(a),n=sa(a),n.callback=null,da(e,n,a),e=a,l.current.lanes=e,uu(l,e),Se(l),t[li]=l.cur
rent,Ds(t),new So(l)};To.version="19.3.1"});var Uh=ue((o3,Rh)=>{"use strict";function _h(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOO
LS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(_h)}catch(t){console.error(t)}}_h(),Rh.exports=Dh()});var Hh=ue(Eo=>{"use str
ict";var gp=Symbol.for("react.transitional.element"),bp=Symbol.for("react.fragment");function wh(t,l,e){var a=null;if(e!==void 0&&(a=""+e),l.key!==void 0&&(a=""
+l.key),"key"in l){e={};for(var n in l)n!=="key"&&(e[n]=l[n])}else e=l;return l=e.ref,{$$typeof:gp,type:t,key:a,ref:l!==void 0?l:null,props:e}}Eo.Fragment=bp;Eo
.jsx=wh;Eo.jsxs=wh});var nl=ue((f3,Lh)=>{"use strict";Lh.exports=Hh()});var zv=Dt(Uh());var Yt=Dt(We()),z=Dt(nl()),an=(t,l,e)=>(0,z.jsxs)("linearGradient",{id:t
,x1:"0",y1:"0",x2:"1",y2:"1",children:[(0,z.jsx)("stop",{offset:"0",stopColor:l}),(0,z.jsx)("stop",{offset:"1",stopColor:e})]}),pp=()=>(0,z.jsxs)("defs",{childr
en:[an("gSteel","#e5e7eb","#6b7280"),an("gDark","#4b5563","#111827"),an("gCopper","#fdba74","#b45309"),an("gGreen","#22c55e","#166534"),an("gRed","#f87171","#99
1b1b"),an("gBlue","#60a5fa","#1e3a8a"),an("gBlack","#374151","#030712"),(0,z.jsxs)("radialGradient",{id:"gScrew",cx:".35",cy:".3",children:[(0,z.jsx)("stop",{of
fset:"0",stopColor:"#f9fafb"}),(0,z.jsx)("stop",{offset:"1",stopColor:"#6b7280"})]})]}),ks=(t,l,e="url(#gCopper)")=>Array.from({length:t},(a,n)=>{let i=n/t*Math
.PI*2;return(0,z.jsx)("ellipse",{cx:Math.cos(i)*l,cy:Math.sin(i)*l,rx:l*.55,ry:l*.3,transform:`rotate(${i*180/Math.PI} ${Math.cos(i)*l} ${Math.sin(i)*l})`,fill:
e,stroke:"#7c2d12",strokeWidth:"1.5"},n)}),Vs=[{id:"motor",name:"\u0645\u0648\u062A\u0648\u0631 \u0643\u0647\u0631\u0628\u0627 (DC)",intro:"\u0645\u0648\u062A\u
0648\u0631 \u0635\u063A\u064A\u0631 \u0632\u064A \u0627\u0644\u0644\u064A \u0641\u064A \u0627\u0644\u0623\u0644\u0639\u0627\u0628 \u0648\u0627\u0644\u0645\u0631
\u0627\u0648\u062D. \u0634\u0648\u0641 \u062C\u0648\u0627\u0647 \u0625\u064A\u0647.",layers:[{id:"cap",name:"\u0627\u0644\u063A\u0637\u0627\u0621 \u0627\u0644\u
062E\u0644\u0641\u064A (End cap)",desc:"\u0628\u0644\u0627\u0633\u062A\u064A\u0643 \u0628\u064A\u0642\u0641\u0644 \u0627\u0644\u0645\u0648\u062A\u0648\u0631 \u0
648\u0628\u064A\u0645\u0633\u0643 \u0627\u0644\u0641\u0631\u0634. \u0641\u064A\u0647 \u0641\u062A\u062D\u062A\u064A\u0646 \u0644\u0644\u0623\u0633\u0644\u0627\u
0643.",screws:[{x:-52,y:0,t:"+"},{x:52,y:0,t:"+"}],draw:()=>(0,z.jsxs)("g",{children:[(0,z.jsx)("circle",{r:"80",fill:"url(#gBlack)",stroke:"#000",strokeWidth:"
2"}),(0,z.jsx)("circle",{r:"26",fill:"#1f2937",stroke:"#6b7280"}),(0,z.jsx)("circle",{r:"8",fill:"url(#gSteel)"}),(0,z.jsx)("rect",{x:"-12",y:"-78",width:"9",he
ight:"16",fill:"url(#gCopper)"}),(0,z.jsx)("rect",{x:"3",y:"-78",width:"9",height:"16",fill:"url(#gCopper)"})]})},{id:"brush",name:"\u0627\u0644\u0641\u0631\u06
34 \u0627\u0644\u0643\u0631\u0628\u0648\u0646 (Brushes)",desc:"\u0642\u0637\u0639\u062A\u064A\u0646 \u0643\u0631\u0628\u0648\u0646 \u0628\u062A\u0644\u0645\u063
3 \u0627\u0644\u0643\u0648\u0645\u062A\u064A\u062A\u0648\u0631 \u0648\u0647\u064A \u0628\u062A\u0644\u0641\u060C \u0648\u0628\u064A\u0648\u0635\u0651\u0644\u064
8\u0627 \u0627\u0644\u0643\u0647\u0631\u0628\u0627 \u0644\u0644\u0645\u0644\u0641 \u0627\u0644\u062F\u0648\u0651\u0627\u0631.",screws:[{x:0,y:-50,t:"-"},{x:0,y:
50,t:"-"}],draw:()=>(0,z.jsxs)("g",{children:[(0,z.jsx)("circle",{r:"80",fill:"#9ca3af",stroke:"#374151",strokeWidth:"2"}),(0,z.jsx)("rect",{x:"-18",y:"-40",wid
th:"36",height:"22",rx:"3",fill:"url(#gBlack)"}),(0,z.jsx)("rect",{x:"-18",y:"18",width:"36",height:"22",rx:"3",fill:"url(#gBlack)"}),(0,z.jsx)("circle",{r:"14"
,fill:"url(#gCopper)",stroke:"#7c2d12"})]})},{id:"can",name:"\u0627\u0644\u062C\u0633\u0645 \u0627\u0644\u0645\u0639\u062F\u0646\u064A \u0648\u0627\u0644\u0645\
u063A\u0646\u0627\u0637\u064A\u0633\u0627\u062A",desc:"\u0627\u0644\u0639\u0644\u0628\u0629 \u0627\u0644\u0635\u0644\u0628 \u0641\u064A\u0647\u0627 \u0645\u063A
\u0646\u0627\u0637\u064A\u0633\u064A\u0646 \u0642\u062F\u0627\u0645 \u0628\u0639\u0636. \u0627\u0644\u0645\u062C\u0627\u0644 \u0627\u0644\u0645\u063A\u0646\u062
7\u0637\u064A\u0633\u064A \u0628\u062A\u0627\u0639\u0647\u0645 \u0647\u0648 \u0627\u0644\u0644\u064A \u0628\u064A\u0632\u0642 \u0627\u0644\u0645\u0644\u0641 \u0
641\u064A\u0644\u0641.",screws:[],draw:()=>(0,z.jsxs)("g",{children:[(0,z.jsx)("circle",{r:"82",fill:"url(#gSteel)",stroke:"#374151",strokeWidth:"3"}),(0,z.jsx)
("path",{d:"M-60,-30 A66,66 0 0 1 60,-30 L45,-18 A50,50 0 0 0 -45,-18 Z",fill:"url(#gRed)",stroke:"#7f1d1d"}),(0,z.jsx)("path",{d:"M-60,30 A66,66 0 0 0 60,30 L4
5,18 A50,50 0 0 1 -45,18 Z",fill:"url(#gBlue)",stroke:"#1e3a8a"}),(0,z.jsx)("text",{y:"-32",textAnchor:"middle",fontSize:"12",fill:"#fff",fontWeight:"700",child
ren:"N"}),(0,z.jsx)("text",{y:"42",textAnchor:"middle",fontSize:"12",fill:"#fff",fontWeight:"700",children:"S"})]})},{id:"rotor",name:"\u0627\u0644\u0631\u0648\
u062A\u0648\u0631 (\u0627\u0644\u0645\u0644\u0641 \u0627\u0644\u062F\u0648\u0651\u0627\u0631)",desc:"\u0644\u0641\u0651\u0627\u062A \u0633\u0644\u0643 \u0646\u0
62D\u0627\u0633 \u062D\u0648\u0627\u0644\u064A\u0646 \u0642\u0644\u0628 \u062D\u062F\u064A\u062F. \u0644\u0645\u0627 \u0627\u0644\u0643\u0647\u0631\u0628\u0627 
\u062A\u0639\u062F\u0651\u064A \u0641\u064A\u0647\u0627 \u0628\u062A\u062A\u062D\u0648\u0651\u0644 \u0644\u0645\u063A\u0646\u0627\u0637\u064A\u0633 \u0648\u062A
\u0644\u0641.",screws:[],draw:()=>(0,z.jsxs)("g",{children:[ks(3,30),(0,z.jsx)("circle",{r:"14",fill:"url(#gCopper)",stroke:"#7c2d12",strokeWidth:"2"}),(0,z.jsx
)("circle",{r:"5",fill:"url(#gSteel)"})]})}]},{id:"charger",name:"\u0634\u0627\u062D\u0646 \u0645\u0648\u0628\u0627\u064A\u0644",plug:"\u0627\u0644\u0634\u0627\
u062D\u0646 \u0645\u062A\u0648\u0635\u0651\u0644 \u0628\u0627\u0644\u0643\u0647\u0631\u0628\u0627",intro:"\u0627\u0644\u0634\u0627\u062D\u0646 \u0641\u064A\u064
7 \u0643\u0647\u0631\u0628\u0627 \u0662\u0662\u0660 \u0641\u0648\u0644\u062A \u062C\u0648\u0627\u0647. \u0644\u0627\u0632\u0645 \u062A\u0641\u0635\u0644\u0647 \
u0627\u0644\u0623\u0648\u0644.",layers:[{id:"shell",name:"\u0627\u0644\u063A\u0644\u0627\u0641 \u0627\u0644\u0628\u0644\u0627\u0633\u062A\u064A\u0643",desc:"\u0
628\u064A\u0639\u0632\u0644 \u0627\u0644\u0643\u0647\u0631\u0628\u0627 \u0627\u0644\u0639\u0627\u0644\u064A\u0629 \u0639\u0646 \u0625\u064A\u062F\u0643.",screws
:[{x:-50,y:-70,t:"+"},{x:50,y:70,t:"+"}],draw:()=>(0,z.jsxs)("g",{children:[(0,z.jsx)("rect",{x:"-62",y:"-85",width:"124",height:"170",rx:"14",fill:"#f3f4f6",st
roke:"#9ca3af",strokeWidth:"3"}),(0,z.jsx)("rect",{x:"-16",y:"60",width:"32",height:"14",rx:"3",fill:"url(#gBlack)"}),(0,z.jsx)("rect",{x:"-22",y:"-95",width:"1
4",height:"14",fill:"url(#gSteel)"}),(0,z.jsx)("rect",{x:"8",y:"-95",width:"14",height:"14",fill:"url(#gSteel)"})]})},{id:"pcb",name:"\u0644\u0648\u062D\u0629 \
u0627\u0644\u062F\u0648\u0627\u0626\u0631 (PCB)",desc:"\u0627\u0644\u0644\u0648\u062D\u0629 \u0627\u0644\u062E\u0636\u0631\u0627 \u0639\u0644\u064A\u0647\u0627 
\u0627\u0644\u062F\u0627\u064A\u0648\u062F\u0627\u062A \u0648\u0627\u0644\u0645\u0643\u062B\u0641 \u0627\u0644\u0643\u0628\u064A\u0631. \u0627\u0644\u0645\u0643
\u062B\u0641 \u0628\u064A\u0641\u0636\u0644 \u0634\u0627\u062D\u0646 \u0643\u0647\u0631\u0628\u0627 \u062D\u062A\u0649 \u0628\u0639\u062F \u0627\u0644\u0641\u06
35\u0644\u060C \u0639\u0634\u0627\u0646 \u0643\u062F\u0647 \u0645\u0627 \u062A\u0644\u0645\u0633\u0648\u0634 \u0641\u064A \u062C\u0647\u0627\u0632 \u062D\u0642\
u064A\u0642\u064A.",screws:[{x:-48,y:66,t:"-"},{x:48,y:-66,t:"-"}],draw:()=>(0,z.jsxs)("g",{children:[(0,z.jsx)("rect",{x:"-58",y:"-80",width:"116",height:"160"
,rx:"6",fill:"url(#gGreen)",stroke:"#14532d",strokeWidth:"2"}),(0,z.jsx)("rect",{x:"-44",y:"-62",width:"38",height:"52",rx:"3",fill:"url(#gBlack)"}),(0,z.jsx)("
circle",{cx:"30",cy:"-35",r:"20",fill:"url(#gBlue)",stroke:"#1e3a8a"}),(0,z.jsx)("text",{x:"30",y:"-31",textAnchor:"middle",fontSize:"9",fill:"#fff",children:"4
00V"}),(0,z.jsx)("rect",{x:"-30",y:"20",width:"24",height:"10",fill:"#111827"}),(0,z.jsx)("rect",{x:"6",y:"28",width:"30",height:"8",fill:"#111827"}),(0,z.jsx)(
"path",{d:"M-52,-72 L-10,-72 L-10,-20 M40,10 L40,60",stroke:"#fde68a",strokeWidth:"1.5",fill:"none"})]})},{id:"xfmr",name:"\u0627\u0644\u0645\u062D\u0648\u0651\
u0644 (Transformer)",desc:"\u0644\u0641\u0651\u062A\u064A\u0646 \u0633\u0644\u0643 \u062D\u0648\u0627\u0644\u064A\u0646 \u0642\u0644\u0628 \u062D\u062F\u064A\u0
62F. \u0628\u064A\u0646\u0632\u0651\u0644 \u0627\u0644\u0641\u0648\u0644\u062A \u0627\u0644\u0639\u0627\u0644\u064A (\u0662\u0662\u0660) \u0644\u0640 \u0665 \u0
641\u0648\u0644\u062A \u064A\u0646\u0641\u0639 \u0627\u0644\u0645\u0648\u0628\u0627\u064A\u0644.",screws:[],draw:()=>(0,z.jsxs)("g",{children:[(0,z.jsx)("rect",
{x:"-46",y:"-36",width:"92",height:"72",rx:"6",fill:"url(#gCopper)",stroke:"#7c2d12",strokeWidth:"2"}),(0,z.jsx)("rect",{x:"-30",y:"-24",width:"60",height:"48",
fill:"url(#gDark)"}),(0,z.jsx)("rect",{x:"-4",y:"-36",width:"8",height:"72",fill:"url(#gSteel)"})]})}]},{id:"fan",name:"\u0645\u0631\u0648\u062D\u0629 \u0645\u0
643\u062A\u0628",plug:"\u0627\u0644\u0645\u0631\u0648\u062D\u0629 \u0645\u062A\u0648\u0635\u0651\u0644\u0629 \u0628\u0627\u0644\u0643\u0647\u0631\u0628\u0627",i
ntro:"\u0645\u0631\u0648\u062D\u0629 \u0635\u063A\u064A\u0631\u0629. \u0647\u0646\u0641\u0643 \u0627\u0644\u0634\u0628\u0643\u060C \u0628\u0639\u062F\u064A\u064
6 \u0627\u0644\u0631\u064A\u0634\u0629\u060C \u0648\u0647\u0646\u0634\u0648\u0641 \u0627\u0644\u0645\u0648\u062A\u0648\u0631.",layers:[{id:"grille",name:"\u0627
\u0644\u0634\u0628\u0643 \u0627\u0644\u0623\u0645\u0627\u0645\u064A",desc:"\u0628\u064A\u062D\u0645\u064A \u0625\u064A\u062F\u0643 \u0645\u0646 \u0627\u0644\u06
31\u064A\u0634\u0629 \u0648\u0647\u064A \u0628\u062A\u0644\u0641.",screws:[{x:-62,y:-62,t:"+"},{x:62,y:-62,t:"+"},{x:0,y:70,t:"+"}],draw:()=>(0,z.jsxs)("g",{chi
ldren:[(0,z.jsx)("circle",{r:"88",fill:"rgba(255,255,255,.2)",stroke:"#6b7280",strokeWidth:"3"}),[20,40,60,80].map(t=>(0,z.jsx)("circle",{r:t,fill:"none",stroke
:"#9ca3af",strokeWidth:"2"},t)),[0,45,90,135].map(t=>(0,z.jsx)("line",{x1:"0",y1:"-88",x2:"0",y2:"88",stroke:"#9ca3af",strokeWidth:"2",transform:`rotate(${t})`}
,t))]})},{id:"blade",name:"\u0627\u0644\u0631\u064A\u0634\u0629",desc:"\u0631\u064A\u0634\u0629 \u0628\u0644\u0627\u0633\u062A\u064A\u0643 \u0645\u0627\u064A\u0
644\u0629. \u0648\u0647\u064A \u0628\u062A\u0644\u0641 \u0628\u062A\u0632\u0642 \u0627\u0644\u0647\u0648\u0627 \u0644\u0642\u062F\u0627\u0645.",screws:[{x:0,y:0
,t:"-"}],draw:()=>(0,z.jsxs)("g",{children:[[0,120,240].map(t=>(0,z.jsx)("path",{d:"M0,0 C30,-20 50,-60 20,-78 C-10,-70 -20,-30 0,0",fill:"url(#gBlue)",stroke:"
#1e3a8a",strokeWidth:"2",transform:`rotate(${t})`},t)),(0,z.jsx)("circle",{r:"12",fill:"url(#gSteel)"})]})},{id:"m",name:"\u0645\u0648\u062A\u0648\u0631 \u0627\
u0644\u0645\u0631\u0648\u062D\u0629",desc:"\u0646\u0641\u0633 \u0641\u0643\u0631\u0629 \u0627\u0644\u0645\u0648\u062A\u0648\u0631: \u0645\u063A\u0646\u0627\u063
7\u064A\u0633 \u0648\u0645\u0644\u0641\u0627\u062A. \u0647\u0646\u0627 \u0628\u064A\u0634\u062A\u063A\u0644 \u0639\u0644\u0649 \u0662\u0662\u0660 \u0641\u0648\u
0644\u062A \u0645\u062A\u0631\u062F\u062F.",screws:[],draw:()=>(0,z.jsxs)("g",{children:[(0,z.jsx)("circle",{r:"50",fill:"url(#gSteel)",stroke:"#374151",strokeW
idth:"3"}),ks(4,24),(0,z.jsx)("circle",{r:"9",fill:"url(#gDark)"})]})}]},{id:"relay",name:"\u0631\u064A\u0644\u064A\u0647 (Relay)",intro:"\u0645\u0641\u062A\u06
27\u062D \u0628\u064A\u062A\u0641\u062A\u062D \u0648\u064A\u062A\u0642\u0641\u0644 \u0628\u0645\u063A\u0646\u0627\u0637\u064A\u0633 \u0643\u0647\u0631\u0628\u06
27. \u0628\u064A\u0633\u062A\u062E\u062F\u0645\u0647 \u0627\u0644\u0623\u0631\u062F\u0648\u064A\u0646\u0648 \u064A\u062A\u062D\u0643\u0645 \u0641\u064A \u062D\u
0627\u062C\u0629 \u0642\u0648\u064A\u0629.",layers:[{id:"cover",name:"\u0627\u0644\u063A\u0637\u0627\u0621 \u0627\u0644\u0634\u0641\u0627\u0641",desc:"\u0628\u0
64A\u062D\u0645\u064A \u0627\u0644\u0623\u062C\u0632\u0627\u0621 \u0645\u0646 \u0627\u0644\u062A\u0631\u0627\u0628.",screws:[{x:-60,y:-44,t:"+"},{x:60,y:44,t:"+
"}],draw:()=>(0,z.jsxs)("g",{children:[(0,z.jsx)("rect",{x:"-76",y:"-56",width:"152",height:"112",rx:"8",fill:"rgba(147,197,253,.55)",stroke:"#2563eb",strokeWid
th:"3"}),(0,z.jsx)("text",{y:"6",textAnchor:"middle",fontSize:"14",fill:"#1e3a8a",fontWeight:"700",children:"5V RELAY"})]})},{id:"coil",name:"\u0627\u0644\u0645
\u0644\u0641 (Coil)",desc:"\u0644\u0645\u0627 \u062A\u062F\u0651\u064A\u0647 \u0665 \u0641\u0648\u0644\u062A \u064A\u0628\u0642\u0649 \u0645\u063A\u0646\u0627\u
0637\u064A\u0633 \u0648\u064A\u0634\u062F\u0651 \u0627\u0644\u0630\u0631\u0627\u0639.",screws:[{x:-52,y:0,t:"-"}],draw:()=>(0,z.jsxs)("g",{children:[(0,z.jsx)("
rect",{x:"-60",y:"-36",width:"70",height:"72",rx:"6",fill:"url(#gCopper)",stroke:"#7c2d12",strokeWidth:"2"}),(0,z.jsx)("rect",{x:"-60",y:"-36",width:"70",height
:"72",fill:"none",stroke:"#7c2d12",strokeDasharray:"3 4"})]})},{id:"contact",name:"\u0627\u0644\u0630\u0631\u0627\u0639 \u0648\u0627\u0644\u0645\u0644\u0627\u06
45\u0633\u0627\u062A",desc:"\u0627\u0644\u0630\u0631\u0627\u0639 \u0628\u062A\u062A\u062D\u0631\u0643 \u0641\u062A\u0648\u0635\u0644 \u0623\u0648 \u062A\u0641\u
0635\u0644 \u0627\u0644\u062F\u0627\u064A\u0631\u0629 \u0627\u0644\u0642\u0648\u064A\u0629.",screws:[],draw:()=>(0,z.jsxs)("g",{children:[(0,z.jsx)("rect",{x:"-
10",y:"-8",width:"80",height:"16",rx:"3",fill:"url(#gSteel)",stroke:"#374151"}),(0,z.jsx)("circle",{cx:"64",cy:"-14",r:"8",fill:"url(#gCopper)"}),(0,z.jsx)("cir
cle",{cx:"64",cy:"14",r:"8",fill:"url(#gCopper)"})]})}]},{id:"alt",name:"\u062F\u064A\u0646\u0627\u0645\u0648 \u0639\u0631\u0628\u064A\u0629 (Alternator)",plug:
"\u0627\u0644\u0628\u0637\u0627\u0631\u064A\u0629 \u0645\u062A\u0648\u0635\u0651\u0644\u0629 \u0628\u0627\u0644\u062F\u064A\u0646\u0627\u0645\u0648",intro:"\u06
28\u064A\u0648\u0644\u0651\u062F \u0627\u0644\u0643\u0647\u0631\u0628\u0627 \u0644\u0645\u0627 \u0627\u0644\u0645\u062D\u0631\u0643 \u064A\u0644\u0641. \u0627\u
0641\u0635\u0644 \u0627\u0644\u0628\u0637\u0627\u0631\u064A\u0629 \u0627\u0644\u0623\u0648\u0644.",layers:[{id:"rear",name:"\u0627\u0644\u063A\u0637\u0627\u0621
 \u0627\u0644\u062E\u0644\u0641\u064A",desc:"\u0628\u064A\u062D\u0645\u064A \u0627\u0644\u062F\u0627\u064A\u0648\u062F\u0627\u062A \u0648\u0627\u0644\u0645\u064
6\u0638\u0651\u0645.",screws:[{x:-60,y:-50,t:"+"},{x:60,y:-50,t:"+"},{x:0,y:76,t:"+"}],draw:()=>(0,z.jsxs)("g",{children:[(0,z.jsx)("circle",{r:"88",fill:"url(#
gDark)",stroke:"#000",strokeWidth:"3"}),[0,60,120,180,240,300].map(t=>(0,z.jsx)("rect",{x:"-5",y:"-82",width
