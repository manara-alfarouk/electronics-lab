0645\u0641\u0643 \u0648\u0627\u0644\u0645\u0641\u062A\u0627\u062D \u0641\u064A \u062F\u0631\u0633 \xAB\u0641\u0643 \u0648\u062A\u0631\u0643\u064A\u0628 \u0645\u
0648\u062A\u0648\u0631\xBB."})]})}var Tu=[{id:"bulb",name:"\u0644\u0645\u0628\u0629",rated:2,color:"#facc15",stock:3,run:"\u0628\u062A\u0646\u0648\u0631"},{id:"
led",name:"LED",rated:2,color:"#ef4444",stock:3,run:"\u0628\u062A\u0646\u0648\u0631"},{id:"motor",name:"\u0645\u062D\u0631\u0643 DC",rated:6,color:"#60a5fa",sto
ck:2,run:"\u0628\u064A\u0644\u0641"},{id:"buzzer",name:"\u062C\u0631\u0633 (Buzzer)",rated:5,color:"#a78bfa",stock:2,run:"\u0628\u064A\u0631\u0646\u0651"},{id:"
fan",name:"\u0645\u0631\u0648\u062D\u0629",rated:12,color:"#34d399",stock:2,run:"\u0628\u062A\u0644\u0641"},{id:"cap",name:"\u0645\u0643\u062B\u0641",rated:16,c
olor:"#fbbf24",stock:2,run:"\u0628\u064A\u0634\u062D\u0646"}];function fv(){let[t,l]=(0,Z.useState)("bulb"),[e,a]=(0,Z.useState)("2"),[n,i]=(0,Z.useState)(!1),[
u,c]=(0,Z.useState)({}),[o,r]=(0,Z.useState)({}),[h,p]=(0,Z.useState)(Object.fromEntries(Tu.map(w=>[w.id,w.stock]))),[s,b]=(0,Z.useState)({}),x=Tu.find(w=>w.id=
==t),T=!!u[t],R=!!o[t],d=u[t]==="boom",f=Number(e),y=f/x.rated,S=n&&f>x.rated?(f-x.rated)/.02:0,A=n&&f>x.rated,G=!A&&f>x.rated*1.25;G&&!T&&!R&&setTimeout(()=>{c
(w=>({...w,[t]:y>=3?"boom":"smoke"})),y>=3&&zu()},400);let H=!T&&!R&&!G,U=A?1:Mu(y,0,1),Y=R?"\u0645\u0643\u0627\u0646 \u0627\u0644\u0642\u0637\u0639\u0629 \u064
1\u0627\u0636\u064A. \u0631\u0643\u0651\u0628 \u0648\u0627\u062D\u062F\u0629 \u0645\u0646 \u0627\u0644\u0645\u062E\u0632\u0646.":d?`${x.name} \u0627\u0646\u0641
\u062C\u0631\u062A \u{1F4A5}\u{1F4A5} (\u0643\u0627\u0631\u062A\u0648\u0646\u060C \u0645\u0634 \u062D\u0642\u064A\u0642\u064A). \u0644\u064A\u0647\u061F \u0627\
u0644\u0641\u0648\u0644\u062A (${f}V) \u0623\u0643\u062A\u0631 \u0645\u0646 \u0663 \u0623\u0636\u0639\u0627\u0641 \u0627\u0644\u0645\u0642\u0631\u0631 (${x.rate
d}V)\u060C \u0648\u0627\u0644\u062F\u0627\u064A\u0631\u0629 \u0645\u0642\u0641\u0648\u0644\u0629\u060C \u0641\u0627\u0644\u062A\u064A\u0627\u0631 \u0648\u0627\u
0644\u062D\u0631\u0627\u0631\u0629 \u0632\u0627\u062F\u0648\u0627 \u0641\u062C\u0623\u0629 \u0648\u0627\u0644\u0642\u0637\u0639\u0629 \u0627\u062A\u0641\u062C\u
0631\u062A. \u0634\u064A\u0644\u0647\u0627 \u0648\u0627\u0631\u0645\u0647\u0627 \u0641\u064A \u0627\u0644\u0633\u0644\u0629\u060C \u0648\u0631\u0643\u0651\u0628
 \u062C\u062F\u064A\u062F\u0629\u060C \u0648\u0642\u0644\u0651\u0644 \u0627\u0644\u0641\u0648\u0644\u062A \u0623\u0648 \u0636\u064A\u0641 \u0645\u0642\u0627\u06
48\u0645\u0629 \u062D\u0645\u0627\u064A\u0629.`:T?`${x.name} \u0627\u062D\u062A\u0631\u0642\u062A \u{1F4A5} \u0644\u064A\u0647\u061F \u0627\u0644\u0641\u0648\u0
644\u062A (${f}V) \u0623\u0639\u0644\u0649 \u0645\u0646 \u0627\u0644\u0645\u0642\u0631\u0631 \u0644\u064A\u0647\u0627 (${x.rated}V)\u060C \u0648\u0627\u0644\u06
2F\u0627\u064A\u0631\u0629 \u0645\u0642\u0641\u0648\u0644\u0629 \u0641\u0627\u0644\u062A\u064A\u0627\u0631 \u0645\u0634\u064A \u0641\u064A\u0647\u0627 \u0632\u0
64A\u0627\u062F\u0629 \u0648\u0633\u062E\u0651\u0646\u0647\u0627 \u0648\u0637\u0644\u0639 \u062F\u062E\u0627\u0646. \u0627\u0644\u062D\u0644: \u0634\u064A\u0644
\u0647\u0627 \u0648\u0631\u0645\u064A\u0647\u0627 \u0641\u064A \u0627\u0644\u0633\u0644\u0629\u060C \u0631\u0643\u0651\u0628 \u062C\u062F\u064A\u062F\u0629\u060
C \u0648\u0642\u0644\u0651\u0644 \u0627\u0644\u0641\u0648\u0644\u062A \u0623\u0648 \u0636\u064A\u0641 \u0645\u0642\u0627\u0648\u0645\u0629 \u062D\u0645\u0627\u0
64A\u0629.`:A?`\u0627\u0644\u0645\u0642\u0627\u0648\u0645\u0629 ${Math.round(S)} \u0623\u0648\u0645 \u0628\u062A\u0627\u062E\u062F \u0627\u0644\u0641\u0648\u064
4\u062A \u0627\u0644\u0632\u064A\u0627\u062F\u0629\u060C \u0641\u0627\u0644\u0640${x.name} \u0634\u063A\u0627\u0644\u0629 \u0622\u0645\u0646\u0629.`:G?"\u062E\u
0637\u0631! \u0627\u0644\u0641\u0648\u0644\u062A \u0623\u0639\u0644\u0649 \u0645\u0646 \u0627\u0644\u0645\u0642\u0631\u0631 \u0628\u0643\u062A\u064A\u0631... \u
0627\u0644\u0642\u0637\u0639\u0629 \u0647\u062A\u062D\u062A\u0631\u0642.":y>1.02?"\u0627\u0644\u0641\u0648\u0644\u062A \u0623\u0639\u0644\u0649 \u0634\u0648\u06
4A\u0629 \u0645\u0646 \u0627\u0644\u0645\u0642\u0631\u0631. \u0634\u063A\u0627\u0644\u0629 \u0628\u0633 \u0639\u0645\u0631\u0647\u0627 \u0647\u064A\u0642\u0644.
":y<.5?`\u0627\u0644\u0641\u0648\u0644\u062A \u0642\u0644\u064A\u0644 (\u0623\u0642\u0644 \u0645\u0646 \u0646\u0635 \u0627\u0644\u0645\u0642\u0631\u0631). ${x.n
ame} \u0645\u0634 \u0647\u062A\u0634\u062A\u063A\u0644 \u0643\u0648\u064A\u0633.`:`\u0627\u0644\u0641\u0648\u0644\u062A \u0645\u0646\u0627\u0633\u0628. ${x.name
} ${x.run} \u0639\u0627\u062F\u064A.`;return(0,m.jsxs)("div",{className:"lab-panel"+(d&&!R?" lab-shake":""),children:[(0,m.jsx)(Jt,{label:"\u0627\u0644\u0642\u0
637\u0639\u0629 (\u0627\u0644\u0645\u0642\u0631\u0631 \u0644\u064A\u0647\u0627)",options:Tu.map(w=>({value:w.id,label:`${w.name} ${w.rated}V`})),value:t,onChang
e:l}),(0,m.jsxs)("svg",{viewBox:"0 0 260 130",className:"lab-svg",role:"img","aria-label":`${x.name} \u0645\u062A\u0648\u0635\u0644\u0629 \u0628\u0628\u0637\u06
27\u0631\u064A\u0629`,children:[(0,m.jsx)("rect",{x:"20",y:"40",width:"40",height:"60",rx:"4",fill:"#f4efec",stroke:"#251f21"}),(0,m.jsxs)("text",{x:"40",y:"75"
,textAnchor:"middle",fontSize:"12",children:[f,"V"]}),(0,m.jsx)("path",{d:"M60,55 H120 M60,85 H120 M200,70 H230 V110 H40 V100",fill:"none",stroke:"#585254",stro
keWidth:"2"}),A&&(0,m.jsxs)(m.Fragment,{children:[(0,m.jsx)("rect",{x:"120",y:"45",width:"40",height:"20",fill:"#fff",stroke:"#251f21"}),(0,m.jsxs)("text",{x:"1
40",y:"59",textAnchor:"middle",fontSize:"9",children:[Math.round(S),"\u03A9"]})]}),!R&&(0,m.jsx)("circle",{cx:"170",cy:"70",r:"24",fill:T?"#251f21":x.color,opac
ity:T?1:.15+.85*U,stroke:"#251f21",strokeWidth:"2"}),!R&&!T&&U>.3&&(0,m.jsx)("circle",{cx:"170",cy:"70",r:"36",fill:x.color,opacity:.25*U}),R&&(0,m.jsx)("text",
{x:"170",y:"74",textAnchor:"middle",fontSize:"10",fill:"#585254",children:"\u0641\u0627\u0636\u064A"}),T&&!R&&!d&&(0,m.jsx)(Nu,{x:170,y:42}),d&&!R&&(0,m.jsx)(Au
,{x:170,y:70,size:50})]}),(0,m.jsx)(Jt,{label:"\u062C\u0647\u062F \u0627\u0644\u0628\u0637\u0627\u0631\u064A\u0629",options:["1.5","2","5","9","12","24","48"].m
ap(w=>({value:w,label:w+" \u0641\u0648\u0644\u062A"})),value:e,onChange:a}),(0,m.jsxs)("div",{className:"lab-btns",children:[(0,m.jsxs)("button",{type:"button",
className:"lab-opt "+(n?"is-right":""),onClick:()=>i(w=>!w),children:["\u0645\u0642\u0627\u0648\u0645\u0629 \u062D\u0645\u0627\u064A\u0629: ",n?"\u0645\u0648\u0
62C\u0648\u062F\u0629":"\u0645\u0641\u064A\u0634"]}),!R&&(0,m.jsxs)("button",{type:"button",className:"lab-opt",onClick:()=>{r(w=>({...w,[t]:!0})),T?(b(w=>({...
w,[t]:(w[t]||0)+1})),c(w=>({...w,[t]:!1}))):p(w=>({...w,[t]:w[t]+1}))},children:["\u0634\u064A\u0644 ",x.name,T?" (\u0644\u0644\u0633\u0644\u0629)":" (\u0644\u0
644\u0645\u062E\u0632\u0646)"]}),R&&(0,m.jsxs)("button",{type:"button",className:"lab-opt",disabled:h[t]<1,onClick:()=>{p(w=>({...w,[t]:w[t]-1})),r(w=>({...w,[t
]:!1})),c(w=>({...w,[t]:!1}))},children:["\u0631\u0643\u0651\u0628 ",x.name," \u062C\u062F\u064A\u062F\u0629"]})]}),(0,m.jsx)("p",{className:"lab-verdict "+(T?"
is-burnt":G?"is-short":H&&y>=.5?"is-lit":""),role:"status",children:Y}),(0,m.jsx)("div",{className:"lab-result",children:(0,m.jsxs)("span",{className:"lab-stock
",children:["\u0627\u0644\u0645\u062E\u0632\u0646: ",Tu.map(w=>`${w.name} ${h[w.id]}`).join(" \xB7 "),(0,m.jsx)("br",{}),"\u0627\u0644\u0633\u0644\u0629 (\u0645
\u062D\u0631\u0648\u0642): ",Tu.filter(w=>s[w.id]).map(w=>`${w.name} ${s[w.id]}`).join(" \xB7 ")||"\u0641\u0627\u0636\u064A\u0629"]})}),(0,m.jsx)("p",{className
:"lab-note",children:"\u0627\u0644\u0642\u0627\u0639\u062F\u0629 \u0627\u0644\u0645\u0628\u0633\u0651\u0637\u0629 \u0647\u0646\u0627: \u0623\u064A \u0642\u0637\
u0639\u0629 \u0628\u062A\u062D\u062A\u0631\u0642 (\u062F\u062E\u0627\u0646) \u0644\u0648 \u0627\u0644\u0641\u0648\u0644\u062A \u0639\u0644\u064A\u0647\u0627 \u0
623\u0639\u0644\u0649 \u0645\u0646 \u0661\u066B\u0662\u0665 \u0636\u0639\u0641 \u0627\u0644\u0645\u0642\u0631\u0631 \u0645\u0646 \u063A\u064A\u0631 \u0645\u0642
\u0627\u0648\u0645\u0629 \u062D\u0645\u0627\u064A\u0629\u060C \u0648\u0644\u0648 \u0632\u0627\u062F \u0639\u0646 \u0663 \u0623\u0636\u0639\u0627\u0641 \u0628\u0
62A\u0646\u0641\u062C\u0631 \u0628\u062A\u0623\u062B\u064A\u0631 \u0643\u0627\u0631\u062A\u0648\u0646\u064A. \u0627\u0644\u0645\u0642\u0627\u0648\u0645\u0629 \u
0628\u062A\u062A\u062D\u0633\u0628 \u0644\u062A\u064A\u0627\u0631 \u0662\u0660 \u0645\u0644\u0644\u064A \u0623\u0645\u0628\u064A\u0631 (\u0645\u0646\u0627\u0633
\u0628\u0629 \u0644\u0644\u0645\u0628\u0629/LED\u060C \u0645\u0634 \u0644\u0645\u062D\u0631\u0643 \u0623\u0648 \u0645\u0631\u0648\u062D\u0629 \u0628\u062A\u062D
\u062A\u0627\u062C \u062A\u064A\u0627\u0631 \u0623\u0643\u0628\u0631). \u0627\u0644\u0642\u0637\u0639 \u0627\u0644\u062D\u0642\u064A\u0642\u064A\u0629 \u0628\u0
62A\u062E\u062A\u0644\u0641\u060C \u0648\u062F\u0647 \u062A\u0642\u0631\u064A\u0628 \u062A\u0639\u0644\u064A\u0645\u064A."})]})}var Zs=[{n:"\u0627\u0644\u0633\u
062D\u0628 (Intake)",t:"\u0627\u0644\u0645\u0643\u0628\u0633 \u0628\u064A\u0646\u0632\u0644 \u0648\u0635\u0645\u0627\u0645 \u0627\u0644\u0633\u062D\u0628 \u0645
\u0641\u062A\u0648\u062D\u060C \u0641\u0628\u064A\u062F\u062E\u0644 \u062E\u0644\u064A\u0637 \u0647\u0648\u0627 \u0648\u0628\u0646\u0632\u064A\u0646."},{n:"\u06
27\u0644\u0636\u063A\u0637 (Compression)",t:"\u0627\u0644\u0635\u0645\u0627\u0645\u0627\u062A \u0645\u0642\u0641\u0648\u0644\u0629 \u0648\u0627\u0644\u0645\u064
3\u0628\u0633 \u0628\u064A\u0637\u0644\u0639 \u0648\u064A\u0636\u063A\u0637 \u0627\u0644\u062E\u0644\u064A\u0637."},{n:"\u0627\u0644\u0627\u062D\u062A\u0631\u06
27\u0642 / \u0627\u0644\u0642\u062F\u0631\u0629 (Power)",t:"\u0634\u0645\u0639\u0629 \u0627\u0644\u0625\u0634\u0639\u0627\u0644 \u0628\u062A\u0648\u0644\u0651\u
0639 \u0627\u0644\u062E\u0644\u064A\u0637 \u0641\u064A\u0646\u0641\u062C\u0631 \u0648\u064A\u062F\u0641\u0639 \u0627\u0644\u0645\u0643\u0628\u0633 \u0644\u062A\
u062D\u062A. \u062F\u0647 \u0627\u0644\u0634\u0648\u0637 \u0627\u0644\u0644\u064A \u0628\u064A\u062F\u0651\u064A \u0642\u0648\u0629."},{n:"\u0627\u0644\u0639\u0
627\u062F\u0645 (Exhaust)",t:"\u0627\u0644\u0645\u0643\u0628\u0633 \u0628\u064A\u0637\u0644\u0639 \u0648\u0635\u0645\u0627\u0645 \u0627\u0644\u0639\u0627\u062F\
u0645 \u0645\u0641\u062A\u0648\u062D \u0641\u0628\u064A\u0637\u0631\u062F \u0627\u0644\u063A\u0627\u0632\u0627\u062A."}];function sv(){let[t,l]=(0,Z.useState)(0
),e=[95,35,95,35];return(0,m.jsxs)("div",{className:"lab-panel",children:[(0,m.jsxs)("svg",{viewBox:"0 0 200 140",className:"lab-svg",role:"img","aria-label":"\
u0645\u0643\u0628\u0633 \u0641\u064A \u0627\u0633\u0637\u0648\u0627\u0646\u0629 \u0645\u0648\u062A\u0648\u0631",children:[(0,m.jsx)("rect",{x:"70",y:"20",width:
"60",height:"105",fill:"#f4efec",stroke:"#251f21",strokeWidth:"2"}),t===2&&(0,m.jsx)("rect",{x:"72",y:"22",width:"56",height:"30",fill:"#f59e0b",opacity:"0.7"})
,(0,m.jsx)("rect",{x:"72",y:e[t]-10+20,width:"56",height:"14",fill:"#a8a29e",stroke:"#251f21",style:{transition:"all .4s"}}),(0,m.jsx)("line",{x1:"100",y1:e[t]+
24,x2:"100",y2:"135",stroke:"#251f21",strokeWidth:"3"}),(0,m.jsx)("text",{x:"100",y:"14",textAnchor:"middle",fontSize:"10",fill:"#585254",children:"\u0634\u0645
\u0639\u0629"})]}),(0,m.jsx)(Jt,{label:"\u0627\u0644\u0634\u0648\u0637",options:Zs.map((n,i)=>({value:String(i),label:String(i+1)})),value:String(t),onChange:n=
>l(Number(n))}),(0,m.jsxs)("div",{className:"lab-result",children:[(0,m.jsx)("b",{children:Zs[t].n}),(0,m.jsx)("br",{}),Zs[t].t]}),(0,m.jsx)("p",{className:"lab
-note",children:"\u062F\u0647 \u0631\u0633\u0645 \u062A\u0648\u0636\u064A\u062D\u064A \u0644\u0645\u0648\u062A\u0648\u0631 \u0628\u0646\u0632\u064A\u0646 \u0631
\u0628\u0627\u0639\u064A \u0627\u0644\u0623\u0634\u0648\u0627\u0637\u060C \u0645\u0634 \u0645\u062D\u0627\u0643\u0627\u0629 \u062D\u0642\u064A\u0642\u064A\u0629
 \u0644\u0639\u0631\u0628\u064A\u0629. \u0648\u0641\u0643 \u0648\u062A\u0631\u0643\u064A\u0628 \u0627\u0644\u0645\u0648\u062A\u0648\u0631 \u0627\u0644\u062D\u06
42\u064A\u0642\u064A \u0645\u062D\u062A\u0627\u062C \u0639\u062F\u0651\u0629 \u0648\u062A\u062F\u0631\u064A\u0628 \u0639\u0645\u0644\u064A."})]})}var Eu=[{id:"p
ower",name:"\u0627\u0641\u0635\u0644 \u0627\u0644\u0643\u0647\u0631\u0628\u0627 (\u0627\u0644\u0641\u064A\u0634\u0629)",tool:"hand",detail:"\u0623\u0648\u0644 \
u062E\u0637\u0648\u0629 \u062F\u0627\u064A\u0645\u064B\u0627."},{id:"screws",name:"\u0645\u0633\u0627\u0645\u064A\u0631 \u0627\u0644\u063A\u0637\u0627\u0621",to
ol:"screw",detail:"\u0664 \u0645\u0633\u0627\u0645\u064A\u0631 \u0628\u062A\u062A\u0641\u0643 \u0628\u0645\u0641\u0643."},{id:"cover",name:"\u0627\u0644\u063A\u
0637\u0627\u0621",tool:"hand",detail:"\u0628\u064A\u062A\u0634\u0627\u0644 \u0628\u0627\u0644\u064A\u062F \u0628\u0639\u062F \u0627\u0644\u0645\u0633\u0627\u064
5\u064A\u0631."},{id:"nut",name:"\u0635\u0627\u0645\u0648\u0644\u0629 \u0627\u0644\u0645\u062D\u0648\u0631",tool:"wrench",detail:"\u0628\u062A\u062A\u0641\u0643
 \u0628\u0645\u0641\u062A\u0627\u062D \u0631\u0628\u0637."},{id:"rotor",name:"\u0627\u0644\u062F\u0648\u0651\u0627\u0631 (Rotor)",tool:"hand",detail:"\u0628\u06
4A\u062A\u0634\u0627\u0644 \u0628\u0627\u0644\u064A\u062F \u0628\u0639\u062F \u0627\u0644\u0635\u0627\u0645\u0648\u0644\u0629."}],Oo=[{id:"hand",name:"\u0625\u0
64A\u062F"},{id:"screw",name:"\u0645\u0641\u0643"},{id:"wrench",name:"\u0645\u0641\u062A\u0627\u062D \u0631\u0628\u0637"},{id:"cutter",name:"\u0642\u0635\u0651\
u0627\u0635\u0629"}];function dv(){let[t,l]=(0,Z.useState)([]),[e,a]=(0,Z.useState)("hand"),[n,i]=(0,Z.useState)("\u0627\u0628\u062F\u0623: \u0627\u062E\u062A\u
0627\u0631 \u0623\u062F\u0627\u0629\u060C \u0648\u0628\u0639\u062F\u064A\u0646 \u0627\u0636\u063A\u0637 \u0639\u0644\u0649 \u0627\u0644\u062C\u0632\u0621 \u0627
\u0644\u0644\u064A \u0639\u0627\u064A\u0632 \u062A\u0641\u0643\u0651\u0647."),[u,c]=(0,Z.useState)(!1),o=Eu.filter(x=>!t.includes(x.id)),r=o[0],h=x=>{if(x.id!==
"power"&&!t.includes("power")){c(!0),zu(),i("\u26A1 \u0635\u062F\u0645\u0629 (\u0643\u0627\u0631\u062A\u0648\u0646)! \u062D\u0627\u0648\u0644\u062A \u062A\u0641
\u0643 \u0648\u0627\u0644\u0643\u0647\u0631\u0628\u0627 \u0644\u0633\u0647 \u0645\u0648\u0635\u0651\u0644\u0629. \u0641\u064A \u0627\u0644\u062D\u0642\u064A\u06
42\u064A \u062F\u0647 \u062E\u0637\u0631 \u0639\u0644\u0649 \u062D\u064A\u0627\u062A\u0643. \u0627\u0641\u0635\u0644 \u0627\u0644\u0643\u0647\u0631\u0628\u0627 
\u0627\u0644\u0623\u0648\u0644.");return}if(x.id!==r.id){i(`\u0645\u064A\u0646\u0641\u0639\u0634 \u062A\u0641\u0643 "${x.name}" \u062F\u0644\u0648\u0642\u062A\u
064A. \u0644\u0627\u0632\u0645 \u062A\u0641\u0643 "${r.name}" \u0627\u0644\u0623\u0648\u0644 (\u0627\u0644\u062A\u0631\u062A\u064A\u0628 \u0645\u0647\u0645).`);
return}if(e!==x.tool){let T=Oo.find(R=>R.id===x.tool).name;i(`\u0627\u0644\u0623\u062F\u0627\u0629 \u063A\u0644\u0637. "${x.name}" \u0645\u062D\u062A\u0627\u062
C\u0629: ${T}. \u0627\u0644\u0623\u062F\u0627\u0629 \u0627\u0644\u0645\u062E\u062A\u0627\u0631\u0629: ${Oo.find(R=>R.id===e).name}.`);return}l(T=>[...T,x.id]),c
(!1),i(`\u062A\u0645\u0627\u0645\u060C \u0641\u0643\u0651\u064A\u062A "${x.name}".`)},p=x=>{let T=t[t.length-1];if(x!==T){i("\u0627\u0644\u062A\u0631\u0643\u064
A\u0628 \u0628\u0627\u0644\u0639\u0643\u0633: \u0631\u0643\u0651\u0628 \u0622\u062E\u0631 \u062C\u0632\u0621 \u0627\u062A\u0641\u0643 \u0627\u0644\u0623\u0648\u
0644.");return}let R=Eu.find(d=>d.id===x);if(e!==R.tool){i(`\u0644\u062A\u0631\u0643\u064A\u0628 "${R.name}" \u0645\u062D\u062A\u0627\u062C: ${Oo.find(d=>d.id==
=R.tool).name}.`);return}l(d=>d.slice(0,-1)),i(`\u0631\u0643\u0651\u0628\u062A "${R.name}".`)},s=x=>!t.includes(x),b=t.length===Eu.length;return(0,m.jsxs)("div"
,{className:"lab-panel"+(u?" lab-shake":""),children:[(0,m.jsxs)("svg",{viewBox:"0 0 300 170",className:"lab-svg",role:"img","aria-label":"\u0645\u0648\u062A\u0
648\u0631 \u0635\u063A\u064A\u0631 \u0628\u063A\u0637\u0627\u0621 \u0648\u0645\u0633\u0627\u0645\u064A\u0631 \u0648\u0635\u0627\u0645\u0648\u0644\u0629",childre
n:[(0,m.jsx)("rect",{x:"40",y:"110",width:"220",height:"40",rx:"6",fill:"#d6d3d1",stroke:"#251f21",strokeWidth:"2"}),s("rotor")&&(0,m.jsx)("circle",{cx:"150",cy
:"80",r:"32",fill:"#93c5fd",stroke:"#251f21",strokeWidth:"2"}),s("nut")&&(0,m.jsx)("polygon",{points:"150,66 162,73 162,87 150,94 138,87 138,73",fill:"#9ca3af",
stroke:"#251f21",strokeWidth:"2"}),s("cover")&&(0,m.jsx)("rect",{x:"85",y:"40",width:"130",height:"70",rx:"10",fill:"#fca5a5",stroke:"#251f21",strokeWidth:"2"})
,s("screws")&&[[95,50],[205,50],[95,100],[205,100]].map((x,T)=>s("cover")&&(0,m.jsx)("circle",{cx:x[0],cy:x[1],r:"5",fill:"#6b7280",stroke:"#251f21"},T)),(0,m.j
sx)("text",{x:"150",y:"165",textAnchor:"middle",fontSize:"10",fill:"#585254",children:s("power")?"\u0627\u0644\u0643\u0647\u0631\u0628\u0627: \u0645\u0648\u0635
\u0651\u0644\u0629 \u26A1":"\u0627\u0644\u0643\u0647\u0631\u0628\u0627: \u0645\u0641\u0635\u0648\u0644\u0629 \u2714"}),u&&(0,m.jsx)(Au,{x:150,y:80,size:46})]}),
(0,m.jsx)("div",{className:"lab-label",children:"\u0627\u062E\u062A\u0627\u0631 \u0627\u0644\u0623\u062F\u0627\u0629"}),(0,m.jsx)("div",{className:"lab-btns",ch
ildren:Oo.map(x=>(0,m.jsx)("button",{type:"button",className:"lab-opt "+(e===x.id?"is-right":""),onClick:()=>a(x.id),children:x.name},x.id))}),(0,m.jsx)("div",{
className:"lab-label",children:"\u0639\u0644\u0649 \u0627\u0644\u062C\u0647\u0627\u0632 (\u0627\u0636\u063A\u0637 \u0644\u0644\u0641\u0643)"}),(0,m.jsxs)("div",
{className:"lab-btns",children:[o.slice().reverse().map(x=>(0,m.jsx)("button",{type:"button",className:"lab-opt",onClick:()=>h(x),children:x.name},x.id)),o.leng
th===0&&(0,m.jsx)("span",{className:"lab-stock",children:"\u0643\u0644\u0647 \u0627\u062A\u0641\u0643"})]}),(0,m.jsx)("div",{className:"lab-label",children:"\u0
641\u064A \u0627\u0644\u0635\u064A\u0646\u064A\u0629 (\u0627\u0636\u063A\u0637 \u0644\u0644\u062A\u0631\u0643\u064A\u0628 \u0628\u0627\u0644\u0639\u0643\u0633)"
}),(0,m.jsxs)("div",{className:"lab-btns",children:[t.slice().reverse().map(x=>(0,m.jsx)("button",{type:"button",className:"lab-opt",onClick:()=>p(x),children:E
u.find(T=>T.id===x).name},x)),t.length===0&&(0,m.jsx)("span",{className:"lab-stock",children:"\u0641\u0627\u0636\u064A\u0629"})]}),(0,m.jsxs)("p",{className:"la
b-verdict "+(u?"is-burnt":b?"is-lit":""),role:"status",children:[n,b&&t.length===Eu.length?" \u0643\u062F\u0647 \u0641\u0643\u0651\u064A\u062A\u0647 \u0643\u064
4\u0647. \u062F\u0644\u0648\u0642\u062A\u064A \u0631\u0643\u0651\u0628\u0647 \u0628\u0627\u0644\u0639\u0643\u0633.":"",t.length===0&&!u&&n.startsWith("\u062A\u0
645\u0627\u0645\u060C \u0631\u0643\u0651\u0628\u062A")?" \u0631\u062C\u0639 \u0627\u0644\u062C\u0647\u0627\u0632 \u0643\u0627\u0645\u0644 \u2714":""]}),(0,m.jsx
)("p",{className:"lab-note",children:"\u062F\u064A \u0644\u0639\u0628\u0629 \u062A\u0631\u062A\u064A\u0628 \u0648\u0623\u062F\u0648\u0627\u062A: \u0628\u062A\u0
62A\u0639\u0644\u0645 \u062A\u0641\u0635\u0644 \u0627\u0644\u0643\u0647\u0631\u0628\u0627 \u0627\u0644\u0623\u0648\u0644\u060C \u0648\u062A\u062E\u062A\u0627\u0
631 \u0627\u0644\u0623\u062F\u0627\u0629 \u0627\u0644\u0635\u062D\u060C \u0648\u062A\u0641\u0643 \u0648\u062A\u0631\u0643\u0651\u0628 \u0628\u0627\u0644\u062A\u
0631\u062A\u064A\u0628. \u062C\u0647\u0627\u0632 \u062A\u0639\u0644\u064A\u0645\u064A \u0645\u0628\u0633\u0651\u0637\u060C \u0645\u0634 \u0645\u0648\u062F\u064A
\u0644 \u0644\u062C\u0647\u0627\u0632 \u062D\u0642\u064A\u0642\u064A."})]})}var Ih=[{id:"lamp",name:"\u0644\u0645\u0628\u0629 LED",w:10},{id:"fan",name:"\u0645\
u0631\u0648\u062D\u0629",w:60},{id:"fridge",name:"\u062A\u0644\u0627\u062C\u0629",w:150},{id:"wash",name:"\u063A\u0633\u0627\u0644\u0629",w:500},{id:"iron",name
:"\u0645\u0643\u0648\u0627\u0629",w:1200},{id:"heater",name:"\u0633\u062E\u0627\u0646",w:2e3}];function mv(){let[t,l]=(0,Z.useState)({lamp:!0}),[e,a]=(0,Z.useSt
ate)("16"),n=220,i=Ih.filter(o=>t[o.id]).reduce((o,r)=>o+r.w,0),u=i/n,c=u>Number(e);return(0,m.jsxs)("div",{className:"lab-panel",children:[(0,m.jsx)("div",{cla
ssName:"lab-label",children:"\u0634\u063A\u0651\u0644 \u0627\u0644\u0623\u062C\u0647\u0632\u0629 (\u0639\u0644\u0649 \u062F\u0627\u064A\u0631\u0629 \u0648\u0627
\u062D\u062F\u0629 220 \u0641\u0648\u0644\u062A)"}),(0,m.jsx)("div",{className:"lab-btns",children:Ih.map(o=>(0,m.jsxs)("button",{type:"button",className:"lab-o
pt "+(t[o.id]?"is-right":""),onClick:()=>l(r=>({...r,[o.id]:!r[o.id]})),children:[o.name," ",(0,m.jsxs)("bdi",{children:[o.w,"W"]})]},o.id))}),(0,m.jsx)(Jt,{lab
el:"\u0642\u0627\u0637\u0639 \u0627\u0644\u062D\u0645\u0627\u064A\u0629 (\u0623\u0645\u0628\u064A\u0631)",options:["6","10","16","20","32"].map(o=>({value:o,lab
el:o+"A"})),value:e,onChange:a}),(0,m.jsxs)("svg",{viewBox:"0 0 260 90",className:"lab-svg",role:"img","aria-label":"\u0642\u0627\u0637\u0639 \u062D\u0645\u0627
\u064A\u0629",children:[(0,m.jsx)("rect",{x:"90",y:"10",width:"80",height:"70",rx:"8",fill:"#f4efec",stroke:"#251f21",strokeWidth:"2"}),(0,m.jsx)("rect",{x:"120
",y:c?50:20,width:"20",height:"25",rx:"3",fill:c?"#ef4444":"#16a34a",stroke:"#251f21"}),(0,m.jsxs)("text",{x:"130",y:"74",textAnchor:"middle",fontSize:"10",chil
dren:[c?"\u0641\u0635\u0644":"\u0634\u063A\u0651\u0627\u0644"," ",e,"A"]})]}),(0,m.jsx)("div",{className:"lab-result",dir:"ltr",children:(0,m.jsxs)("div",{child
ren:["P = ",(0,m.jsxs)("b",{children:[i," W"]})," \xB7 I = P / V = ",i," / ",n," = ",(0,m.jsxs)("b",{children:[Wt(u,1)," A"]})]})}),(0,m.jsx)("p",{className:"la
b-verdict "+(c?"is-burnt":"is-lit"),role:"status",children:c?`\u0627\u0644\u0642\u0627\u0637\u0639 \u0641\u0635\u0644! \u0627\u0644\u062A\u064A\u0627\u0631 (${W
t(u,1)}A) \u0623\u0639\u0644\u0649 \u0645\u0646 \u0642\u062F\u0631\u0629 \u0627\u0644\u0642\u0627\u0637\u0639 (${e}A). \u062F\u0647 \u0634\u063A\u0644\u0647: \u
0628\u064A\u0641\u0635\u0644 \u0642\u0628\u0644 \u0645\u0627 \u0627\u0644\u0623\u0633\u0644\u0627\u0643 \u062A\u0633\u062E\u0646 \u0648\u062A\u0648\u0644\u0651\
u0639. \u0642\u0644\u0651\u0644 \u0627\u0644\u0623\u062D\u0645\u0627\u0644.`:`\u0627\u0644\u062A\u064A\u0627\u0631 ${Wt(u,1)}A \u062A\u062D\u062A \u062D\u062F \
u0627\u0644\u0642\u0627\u0637\u0639 ${e}A. \u062A\u0645\u0627\u0645.`}),(0,m.jsx)("p",{className:"lab-note",children:'\u0645\u0644\u062D\u0648\u0638\u0629 \u062
3\u0645\u0627\u0646: \u0645\u0627 \u062A\u0643\u0628\u0651\u0631\u0634 \u0627\u0644\u0642\u0627\u0637\u0639 \u0639\u0634\u0627\u0646 "\u0645\u0627 \u064A\u0641\
u0635\u0644\u0634". \u0627\u0644\u0642\u0627\u0637\u0639 \u0644\u0627\u0632\u0645 \u064A\u062A\u0646\u0627\u0633\u0628 \u0645\u0639 \u0633\u0645\u0643 \u0627\u0
644\u0633\u0644\u0643. \u062A\u0631\u0643\u064A\u0628 \u0627\u0644\u0643\u0647\u0631\u0628\u0627 \u0627\u0644\u062D\u0642\u064A\u0642\u064A\u0629 \u0628\u064A\u
062A\u0639\u0645\u0644 \u0628\u0645\u0639\u0631\u0641\u0629 \u0643\u0647\u0631\u0628\u0627\u0626\u064A \u0645\u0624\u0647\u0644. \u0627\u0644\u0642\u064A\u0645 
\u0647\u0646\u0627 \u0644\u0644\u062A\u0639\u0644\u064A\u0645.'})]})}function yv(){let[t,l]=(0,Z.useState)(12),[e,a]=(0,Z.useState)(36),[n,i]=(0,Z.useState)(300
),[u,c]=(0,Z.useState)(2),o=n*t/e,r=u*e/t,h=8+t*1.2,p=8+e*1.2,s=Mu(8e3/n,.2,8),b=Mu(8e3/o,.2,40),x=20+h,T=x+h+p+2,R=T+p+20;return(0,m.jsxs)("div",{className:"la
b-panel",children:[(0,m.jsxs)("svg",{viewBox:`0 0 ${R} 150`,className:"lab-svg",role:"img","aria-label":"\u062A\u0631\u0633\u064A\u0646 \u0645\u062A\u0639\u0634
\u0642\u064A\u0646",children:[(0,m.jsxs)("g",{children:[(0,m.jsx)("circle",{cx:x,cy:"75",r:h,fill:"#bfdbfe",stroke:"#251f21",strokeWidth:"4",strokeDasharray:"4 
3"}),(0,m.jsx)("line",{x1:x,y1:75-h+6,x2:x,y2:"75",stroke:"#251f21",strokeWidth:"3",children:(0,m.jsx)("animateTransform",{attributeName:"transform",type:"rotat
e",from:`0 ${x} 75`,to:`360 ${x} 75`,dur:s+"s",repeatCount:"indefinite"})})]}),(0,m.jsxs)("g",{children:[(0,m.jsx)("circle",{cx:T,cy:"75",r:p,fill:"#fecaca",str
oke:"#251f21",strokeWidth:"4",strokeDasharray:"4 3"}),(0,m.jsx)("line",{x1:T,y1:75-p+6,x2:T,y2:"75",stroke:"#251f21",strokeWidth:"3",children:(0,m.jsx)("animate
Transform",{attributeName:"transform",type:"rotate",from:`360 ${T} 75`,to:`0 ${T} 75`,dur:b+"s",repeatCount:"indefinite"})})]})]}),(0,m.jsx)(jl,{label:"\u0623\u
0633\u0646\u0627\u0646 \u062A\u0631\u0633 \u0627\u0644\u062F\u062E\u0644 (\u0627\u0644\u0623\u0632\u0631\u0642)",min:8,max:40,value:t,onChange:l,describe:d=>`${
d} \u0633\u0646`}),(0,m.jsx)(jl,{label:"\u0623\u0633\u0646\u0627\u0646 \u062A\u0631\u0633 \u0627\u0644\u062E\u0631\u062C (\u0627\u0644\u0623\u062D\u0645\u0631)"
,min:8,max:60,value:e,onChange:a,describe:d=>`${d} \u0633\u0646`}),(0,m.jsx)(jl,{label:"\u0633\u0631\u0639\u0629 \u0627\u0644\u062F\u062E\u0644",min:60,max:1200
,value:n,onChange:i,describe:d=>`${d} \u0644\u0641\u0629 \u0641\u064A \u0627\u0644\u062F\u0642\u064A\u0642\u0629`}),(0,m.jsx)(jl,{label:"\u0639\u0632\u0645 \u06
27\u0644\u062F\u062E\u0644",min:1,max:10,value:u,onChange:c,describe:d=>`${d} \u0646\u064A\u0648\u062A\u0646.\u0645\u062A\u0631`}),(0,m.jsxs)("div",{className:"
lab-result",dir:"ltr",children:[(0,m.jsxs)("div",{children:["ratio = N2 / N1 = ",e," / ",t," = ",(0,m.jsx)("b",{children:Wt(e/t,2)})]}),(0,m.jsxs)("div",{childr
en:["speed out = ",n," \xD7 ",t,"/",e," = ",(0,m.jsxs)("b",{children:[Wt(o,0)," rpm"]})]}),(0,m.jsxs)("div",{children:["torque out = ",u," \xD7 ",e,"/",t," = ",
(0,m.jsxs)("b",{children:[Wt(r,1)," N\xB7m"]})," (\u0645\u0646 \u063A\u064A\u0631 \u0641\u0642\u062F)"]})]}),(0,m.jsx)("p",{className:"lab-note",children:"\u062
7\u0644\u062A\u0631\u0633 \u0627\u0644\u0623\u0643\u0628\u0631 \u0628\u064A\u0628\u0637\u0651\u0623 \u0627\u0644\u0633\u0631\u0639\u0629 \u0648\u064A\u0632\u064
8\u0651\u062F \u0627\u0644\u0639\u0632\u0645\u060C \u0648\u0627\u0644\u0639\u0643\u0633 \u0635\u062D\u064A\u062D. \u0627\u0644\u062D\u0633\u0627\u0628 \u0645\u0
62B\u0627\u0644\u064A \u0648\u0645\u0646 \u063A\u064A\u0631 \u0627\u062D\u062A\u0643\u0627\u0643 \u0623\u0648 \u0641\u0642\u062F."})]})}var g=Dt(nl()),Ks=["#111
111","#7c3f00","#dc2626","#f97316","#facc15","#16a34a","#2563eb","#7c3aed","#9ca3af","#ffffff"];function _p(t){let l=Math.max(0,Math.floor(Math.log10(Math.max(1
,t)))-1),e=Math.round(t/10**l);return[Ks[Math.floor(e/10)%10],Ks[e%10],Ks[Math.min(9,l)],"#d4a017"]}function Js(){return(0,g.jsxs)("defs",{children:[(0,g.jsxs)(
"linearGradient",{id:"gMetal",x1:"0",y1:"0",x2:"0",y2:"1",children:[(0,g.jsx)("stop",{offset:"0",stopColor:"#f5f5f4"}),(0,g.jsx)("stop",{offset:"0.45",stopColor
:"#a8a29e"}),(0,g.jsx)("stop",{offset:"1",stopColor:"#57534e"})]}),(0,g.jsxs)("linearGradient",{id:"gCopper",x1:"0",y1:"0",x2:"0",y2:"1",children:[(0,g.jsx)("st
op",{offset:"0",stopColor:"#fcd9a8"}),(0,g.jsx)("stop",{offset:"0.5",stopColor:"#d08a3c"}),(0,g.jsx)("stop",{offset:"1",stopColor:"#7c4a14"})]}),(0,g.jsxs)("lin
earGradient",{id:"gBlack",x1:"0",y1:"0",x2:"0",y2:"1",children:[(0,g.jsx)("stop",{offset:"0",stopColor:"#57534e"}),(0,g.jsx)("stop",{offset:"0.5",stopColor:"#1c
1917"}),(0,g.jsx)("stop",{offset:"1",stopColor:"#0c0a09"})]}),(0,g.jsxs)("linearGradient",{id:"gBeige",x1:"0",y1:"0",x2:"0",y2:"1",children:[(0,g.jsx)("stop",{o
ffset:"0",stopColor:"#f7e6c4"}),(0,g.jsx)("stop",{offset:"0.5",stopColor:"#e2c58f"}),(0,g.jsx)("stop",{offset:"1",stopColor:"#b8935a"})]}),(0,g.jsxs)("linearGra
dient",{id:"gBlue",x1:"0",y1:"0",x2:"0",y2:"1",children:[(0,g.jsx)("stop",{offset:"0",stopColor:"#60a5fa"}),(0,g.jsx)("stop",{offset:"1",stopColor:"#1d4ed8"})]}
),(0,g.jsxs)("linearGradient",{id:"gPcb",x1:"0",y1:"0",x2:"1",y2:"1",children:[(0,g.jsx)("stop",{offset:"0",stopColor:"#0e7490"}),(0,g.jsx)("stop",{offset:"1",s
topColor:"#0a4f66"})]}),(0,g.jsxs)("linearGradient",{id:"gGreen",x1:"0",y1:"0",x2:"1",y2:"1",children:[(0,g.jsx)("stop",{offset:"0",stopColor:"#15803d"}),(0,g.j
sx)("stop",{offset:"1",stopColor:"#14532d"})]}),(0,g.jsxs)("radialGradient",{id:"gGlass",cx:"0.35",cy:"0.3",r:"0.8",children:[(0,g.jsx)("stop",{offset:"0",stopC
olor:"#ffffff",stopOpacity:"0.95"}),(0,g.jsx)("stop",{offset:"0.5",stopColor:"#e5f3ff",stopOpacity:"0.55"}),(0,g.jsx)("stop",{offset:"1",stopColor:"#bcd7ea",sto
pOpacity:"0.55"})]}),(0,g.jsxs)("radialGradient",{id:"gRedLed",cx:"0.35",cy:"0.3",r:"0.9",children:[(0,g.jsx)("stop",{offset:"0",stopColor:"#fecaca"}),(0,g.jsx)
("stop",{offset:"0.6",stopColor:"#ef4444"}),(0,g.jsx)("stop",{offset:"1",stopColor:"#991b1b"})]}),(0,g.jsxs)("radialGradient",{id:"gDome",cx:"0.4",cy:"0.3",r:"0
.85",children:[(0,g.jsx)("stop",{offset:"0",stopColor:"#ffffff"}),(0,g.jsx)("stop",{offset:"1",stopColor:"#d6d3d1"})]})]})}var Sl={stroke:"#cbd5e1",strokeWidth:
2.4,strokeLinecap:"round"},P={stroke:"#1c1917",strokeWidth:1.2};function Ws({p:t,v:l,i:e,on:a,dead:n,angle:i}){let u=t.type,c=!!n;switch(u){case"battery":return
(0,g.jsxs)("g",{children:[(0,g.jsx)("path",{d:"M-30 0 H-24 M20 0 H30",...Sl}),(0,g.jsx)("rect",{x:"-22",y:"-12",width:"42",height:"24",rx:"4",fill:"url(#gBlack)
",...P}),(0,g.jsx)("rect",{x:"-22",y:"-12",width:"14",height:"24",rx:"4",fill:"url(#gCopper)",...P}),(0,g.jsx)("rect",{x:"-26",y:"-5",width:"5",height:"10",rx:"
1.5",fill:"url(#gMetal)",...P}),(0,g.jsx)("rect",{x:"-8",y:"-12",width:"3",height:"24",fill:"#facc15"}),(0,g.jsxs)("text",{x:"6",y:"-1",textAnchor:"middle",font
Size:"8",fontWeight:"bold",fill:"#facc15",style:{direction:"ltr"},children:[t.v??5,"V"]}),(0,g.jsx)("text",{x:"-15",y:"4",textAnchor:"middle",fontSize:"11",font
Weight:"bold",fill:"#3b1d06",children:"+"}),(0,g.jsx)("rect",{x:"-22",y:"-12",width:"42",height:"7",rx:"3",fill:"#fff",opacity:"0.12"}),c&&(0,g.jsx)("rect",{x:"
-22",y:"-12",width:"42",height:"24",rx:"4",fill:"#000",opacity:"0.55"})]});case"resistor":{let o=_p(t.r??220);return(0,g.jsxs)("g",{children:[(0,g.jsx)("path",{
d:"M-30 0 H-20 M20 0 H30",...Sl}),(0,g.jsx)("path",{d:"M-17 -6 Q-21 -6 -21 -9 Q-21 -10 -18 -10 H18 Q21 -10 21 -9 Q21 -6 17 -6 V6 Q21 6 21 9 Q21 10 18 10 H-18 Q-
21 10 -21 9 Q-21 6 -17 6 Z",fill:c?"#44403c":"url(#gBeige)",...P}),!c&&o.map((r,h)=>(0,g.jsx)("rect",{x:-13+h*7.5+(h===3?3:0),y:"-8.2",width:"3.4",height:"16.4"
,fill:r},h)),(0,g.jsx)("rect",{x:"-18",y:"-8",width:"36",height:"4",rx:"2",fill:"#fff",opacity:"0.25"})]})}case"led":{let o=a?Math.min(1,Math.abs(e)/.02):0;retu
rn(0,g.jsxs)("g",{children:[a&&(0,g.jsx)("circle",{cx:"0",cy:"-10",r:"26",fill:"#ef4444",opacity:.18+.3*o}),(0,g.jsx)("path",{d:"M-30 0 H-5 V-4 M30 0 H5 V-4",..
.Sl}),(0,g.jsx)("path",{d:"M-5 -4 V1",...Sl}),(0,g.jsx)("path",{d:"M-10 -2 V-10 A10 10 0 0 1 10 -10 V-2 Z",fill:c?"#292524":"url(#gRedLed)",fillOpacity:c||a?1:.
75,...P}),(0,g.jsx)("rect",{x:"-12",y:"-3",width:"24",height:"4",rx:"1.5",fill:c?"#44403c":"#fca5a5",...P}),!c&&(0,g.jsx)("ellipse",{cx:"-4",cy:"-15",rx:"3",ry:
"4.5",fill:"#fff",opacity:a?.8:.5}),a&&!c&&(0,g.jsx)("circle",{cx:"0",cy:"-10",r:"7",fill:"#fff",opacity:.5*o}),(0,g.jsx)("path",{d:"M-9 -2 V-9",stroke:"#7f1d1d
",strokeWidth:"0.8",opacity:"0.5"})]})}case"bulb":{let o=t.v??3,r=c?0:Math.min(1.3,Math.abs(l)/o);return(0,g.jsxs)("g",{children:[r>.25&&(0,g.jsx)("circle",{cx:
"0",cy:"-6",r:"30",fill:"#facc15",opacity:Math.min(.45,.3*r)}),(0,g.jsx)("path",{d:"M-30 0 H-6 M30 0 H6",...Sl}),(0,g.jsx)("path",{d:"M-10 -2 L-10 3 H10 V-2 Z",
fill:"url(#gMetal)",...P}),(0,g.jsx)("rect",{x:"-10",y:"3",width:"20",height:"9",rx:"1",fill:"url(#gMetal)",...P}),[5,8].map(h=>(0,g.jsx)("line",{x1:"-10",x2:"1
0",y1:h,y2:h,stroke:"#44403c",strokeWidth:"0.8"},h)),(0,g.jsx)("rect",{x:"-3",y:"12",width:"6",height:"3",rx:"1",fill:"#44403c"}),(0,g.jsx)("path",{d:"M-10 -2 C
-18 -8 -15 -22 0 -22 C15 -22 18 -8 10 -2 Z",fill:r>.1?"#fde68a":"url(#gGlass)",fillOpacity:r>.1?.35+.5*Math.min(1,r):1,...P}),(0,g.jsx)("path",{d:"M-4 -3 V-11 M
4 -3 V-11",stroke:"#78716c",strokeWidth:"0.9"}),(0,g.jsx)("path",{d:"M-4 -11 Q-2 -15 0 -11 Q2 -15 4 -11",fill:"none",stroke:c?"#1c1917":r>.1?"#f97316":"#57534e"
,strokeWidth:r>.1?1.8:1}),c&&(0,g.jsx)("path",{d:"M-14 -8 C-8 -20 8 -20 14 -8",fill:"#000",opacity:"0.5"})]})}case"motor":{let o=c?0:Math.min(1.5,Math.abs(l)/6)
;return(0,g.jsxs)("g",{children:[(0,g.jsx)("path",{d:"M-30 -4 H-22 M-30 4 H-22",...Sl}),(0,g.jsx)("rect",{x:"-22",y:"-12",width:"34",height:"24",rx:"3",fill:c?"
#44403c":"url(#gMetal)",...P}),(0,g.jsx)("rect",{x:"-22",y:"-12",width:"6",height:"24",rx:"2",fill:"url(#gBlack)",...P}),(0,g.jsx)("rect",{x:"12",y:"-8",width:"
5",height:"16",rx:"1.5",fill:"url(#gBlack)",...P}),(0,g.jsx)("rect",{x:"17",y:"-1.6",width:"9",height:"3.2",fill:"url(#gMetal)",...P}),(0,g.jsxs)("g",{transform
:"translate(26 0)",children:[o>.1?(0,g.jsxs)("g",{children:[(0,g.jsx)("animateTransform",{attributeName:"transform",type:"rotate",from:"0",to:"360",dur:(.5/o).t
oFixed(2)+"s",repeatCount:"indefinite"}),(0,g.jsx)("ellipse",{cx:"0",cy:"-5",rx:"2.5",ry:"6",fill:"#ef4444",opacity:"0.85"}),(0,g.jsx)("ellipse",{cx:"0",cy:"5",
rx:"2.5",ry:"6",fill:"#ef4444",opacity:"0.85"})]}):(0,g.jsxs)("g",{children:[(0,g.jsx)("ellipse",{cx:"0",cy:"-5",rx:"2.5",ry:"6",fill:"#ef4444"}),(0,g.jsx)("ell
ipse",{cx:"0",cy:"5",rx:"2.5",ry:"6",fill:"#ef4444"})]}),(0,g.jsx)("circle",{r:"2",fill:"#1c1917"})]}),(0,g.jsx)("text",{x:"-3",y:"4",textAnchor:"middle",fontSi
ze:"9",fontWeight:"bold",fill:"#292524",opacity:"0.7",children:"M"}),(0,g.jsx)("rect",{x:"-16",y:"-12",width:"26",height:"5",rx:"2",fill:"#fff",opacity:"0.35"})
]})}case"buzzer":{let o=!c&&Math.abs(l)>=2;return(0,g.jsxs)("g",{children:[(0,g.jsx)("path",{d:"M-30 0 H-12 M30 0 H12",...Sl}),(0,g.jsx)("circle",{cx:"0",cy:"0"
,r:"15",fill:c?"#44403c":"url(#gBlack)",...P}),(0,g.jsx)("circle",{cx:"0",cy:"0",r:"3",fill:"#0c0a09",stroke:"#57534e"}),(0,g.jsx)("circle",{cx:"0",cy:"0",r:"9"
,fill:"none",stroke:"#44403c",strokeWidth:"0.8"}),(0,g.jsx)("text",{x:"-9",y:"-6",fontSize:"8",fontWeight:"bold",fill:"#e7e5e4",children:"+"}),(0,g.jsx)("path",
{d:"M-9 -9 A12 12 0 0 1 4 -12",stroke:"#fff",opacity:"0.18",strokeWidth:"3",fill:"none"}),o&&[0,1].map(r=>(0,g.jsx)("path",{d:`M${18+r*6} ${-8-r*3} Q${24+r*6} 0
 ${18+r*6} ${8+r*3}`,fill:"none",stroke:"#7c3aed",strokeWidth:"2",strokeLinecap:"round",children:(0,g.jsx)("animate",{attributeName:"opacity",values:"1;0.15;1",
dur:"0.4s",repeatCount:"indefinite"})},r))]})}case"switch":return(0,g.jsxs)("g",{children:[(0,g.jsx)("path",{d:"M-30 0 H-16 M30 0 H16",...Sl}),(0,g.jsx)("rect",
{x:"-18",y:"-9",width:"36",height:"18",rx:"3",fill:"url(#gBlack)",...P}),(0,g.jsx)("rect",{x:"-14",y:"-6",width:"28",height:"12",rx:"2",fill:"#292524"}),(0,g.js
x)("circle",{cx:"-11",cy:"0",r:"2.6",fill:"url(#gCopper)"}),(0,g.jsx)("circle",{cx:"11",cy:"0",r:"2.6",fill:"url(#gCopper)"}),(0,g.jsxs)("g",{style:{transition:
"all 0.12s"},children:[(0,g.jsx)("line",{x1:"-11",y1:"0",x2:"11",y2:t.closed?0:-13,stroke:"url(#gMetal)",strokeWidth:"3.4",strokeLinecap:"round"}),(0,g.jsx)("li
ne",{x1:"-11",y1:"0",x2:"11",y2:t.closed?0:-13,stroke:"#78716c",strokeWidth:"0.8"})]}),(0,g.jsx)("circle",{cx:"13",cy:"-13",r:"0"}),(0,g.jsx)("circle",{cx:"0",c
y:"7.5",r:"1.8",fill:t.closed?"#22c55e":"#ef4444"})]});case"cap":return(0,g.jsxs)("g",{children:[(0,g.jsx)("path",{d:"M-30 0 H-8 M30 0 H8",...Sl}),(0,g.jsx)("re
ct",{x:"-10",y:"-20",width:"20",height:"26",rx:"3",fill:c?"#44403c":"url(#gBlue)",...P}),(0,g.jsx)("rect",{x:"-10",y:"-20",width:"20",height:"5",rx:"2",fill:"ur
l(#gMetal)",...P}),(0,g.jsx)("rect",{x:"-10",y:"-15",width:"7",height:"21",fill:"#e5e7eb",opacity:"0.9"}),[-12,-6,0].map(o=>(0,g.jsx)("text",{x:"-6.5",y:o+3,tex
tAnchor:"middle",fontSize:"7",fontWeight:"bold",fill:"#111",children:"\u2212"},o)),(0,g.jsx)("text",{x:"4",y:"-4",textAnchor:"middle",fontSize:"6",fill:"#fff",c
hildren:"16V"}),(0,g.jsx)("text",{x:"4",y:"3",textAnchor:"middle",fontSize:"6",fill:"#fff",children:"100\xB5"})]});case"pot":{let o=((t.s??.5)-.5)*270;return(0,
g.jsxs)("g",{children:[(0,g.jsx)("path",{d:"M-30 0 H-18 M30 0 H18 M0 32 V20",...Sl}),(0,g.jsx)("rect",{x:"-20",y:"-16",width:"40",height:"38",rx:"4",fill:c?"#44
403c":"url(#gBlue)",...P}),(0,g.jsx)("circle",{cx:"0",cy:"3",r:"12",fill:"url(#gCopper)",...P}),(0,g.jsx)("g",{transform:`rotate(${o.toFixed(0)} 0 3)`,children:
(0,g.jsx)("rect",{x:"-9",y:"1.5",width:"18",height:"3",rx:"1",fill:"#3b1d06"})}),(0,g.jsx)("circle",{cx:"0",cy:"3",r:"2",fill:"#78350f"}),(0,g.jsx)("rect",{x:"-
17",y:"-14",width:"34",height:"4",rx:"2",fill:"#fff",opacity:"0.2"})]})}case"arduino":{let o=c;return(0,g.jsxs)("g",{children:[(0,g.jsx)("rect",{x:"-46",y:"-86"
,width:"92",height:"172",rx:"7",fill:o?"#292524":"url(#gPcb)",stroke:"#0c3a4a",strokeWidth:"1.5"}),(0,g.jsx)("rect",{x:"-38",y:"-90",width:"30",height:"34",rx:"
2",fill:"url(#gMetal)",...P}),(0,g.jsx)("rect",{x:"-33",y:"-84",width:"20",height:"20",fill:"#d6d3d1"}),(0,g.jsx)("rect",{x:"10",y:"-90",width:"28",height:"30",
rx:"2",fill:"url(#gBlack)",...P}),(0,g.jsx)("circle",{cx:"24",cy:"-72",r:"5",fill:"#0c0a09",stroke:"#57534e"}),(0,g.jsx)("rect",{x:"-16",y:"-10",width:"32",heig
ht:"64",rx:"2",fill:"url(#gBlack)",...P}),Array.from({length:14}).map((r,h)=>(0,g.jsxs)("g",{children:[(0,g.jsx)("rect",{x:"-20",y:-7+h*4.4,width:"4",height:"1.
8",fill:"#d6d3d1"}),(0,g.jsx)("rect",{x:"16",y:-7+h*4.4,width:"4",height:"1.8",fill:"#d6d3d1"})]},h)),(0,g.jsx)("text",{x:"0",y:"22",textAnchor:"middle",fontSiz
e:"6",fill:"#d6d3d1",transform:"rotate(-90 0 22)",style:{direction:"ltr"},children:"ATMEGA328P"}),(0,g.jsx)("circle",{cx:"-26",cy:"-46",r:"5",fill:"#dc2626",str
oke:"#7f1d1d"}),(0,g.jsx)("rect",{x:"14",y:"-50",width:"14",height:"6",rx:"3",fill:"url(#gMetal)",...P}),(0,g.jsx)("rect",{x:"-36",y:"-36",width:"10",height:"10
",fill:"url(#gBlack)"}),(0,g.jsx)("rect",{x:"-35",y:"60",width:"14",height:"7",fill:"url(#gBlack)"}),(0,g.jsx)("circle",{cx:"30",cy:"-30",r:"2.4",fill:o?"#444":
"#22c55e"}),(0,g.jsx)("text",{x:"30",y:"-24",textAnchor:"middle",fontSize:"4",fill:"#fff",children:"ON"}),(0,g.jsx)("circle",{cx:"30",cy:"-14",r:"2.4",fill:o?"#
444":"#facc15"}),(0,g.jsx)("text",{x:"30",y:"-8",textAnchor:"middle",fontSize:"4",fill:"#fff",children:"L"}),(0,g.jsx)("rect",{x:"-52",y:"-78",width:"9",height:
"86",rx:"1",fill:"url(#gBlack)"}),(0,g.jsx)("rect",{x:"43",y:"-78",width:"9",height:"158",rx:"1",fill:"url(#gBlack)"}),(0,g.jsx)("text",{x:"0",y:"74",textAnchor
:"middle",fontSize:"11",fontWeight:"bold",fill:"#fff",opacity:o?.4:.95,style:{direction:"ltr"},children:"ARDUINO"}),(0,g.jsx)("text",{x:"0",y:"83",textAnchor:"m
iddle",fontSize:"6",fill:"#fff",opacity:"0.8",style:{direction:"ltr"},children:"UNO R3"}),o&&(0,g.jsx)("rect",{x:"-46",y:"-86",width:"92",height:"172",rx:"7",fi
ll:"#000",opacity:"0.35"})]})}case"servo":{let o=i??0,r=o*Math.PI/180,h=12,p=-4;return(0,g.jsxs)("g",{children:[[[-26,"#dc2626"],[0,"#78350f"],[26,"#f97316"]].m
ap(([s,b],x)=>(0,g.jsxs)("g",{children:[(0,g.jsx)("path",{d:`M${s*.5} 16 C${s*.5} 26 ${s} 26 ${s} 34`,stroke:b,strokeWidth:"3",fill:"none",strokeLinecap:"round"
}),(0,g.jsx)("rect",{x:s-3.5,y:"31",width:"7",height:"7",rx:"1",fill:"#1c1917"})]},x)),(0,g.jsx)("rect",{x:"-34",y:"-3",width:"68",height:"5",rx:"1.5",fill:c?"#
292524":"#1e40af",...P}),(0,g.jsx)("circle",{cx:"-30",cy:"-0.5",r:"1.4",fill:"#e5e7eb"}),(0,g.jsx)("circle",{cx:"30",cy:"-0.5",r:"1.4",fill:"#e5e7eb"}),(0,g.jsx
)("rect",{x:"-24",y:"-14",width:"48",height:"30",rx:"3",fill:c?"#44403c":"url(#gBlue)",...P}),(0,g.jsx)("rect",{x:"-24",y:"-14",width:"48",height:"8",rx:"3",fil
l:"#fff",opacity:"0.18"}),(0,g.jsx)("circle",{cx:h,cy:p-10,r:"7.5",fill:c?"#44403c":"#1d4ed8",...P}),(0,g.jsx)("text",{x:"-8",y:"8",textAnchor:"middle",fontSize
:"7",fontWeight:"bold",fill:"#dbeafe",style:{direction:"ltr"},children:"SG90"}),(0,g.jsxs)("g",{transform:`translate(${h} ${p-10})`,style:{transition:"all 0.12s
 linear"},children:[(0,g.jsxs)("g",{transform:`rotate(${180-o})`,children:[(0,g.jsx)("rect",{x:"-3",y:"-2.6",width:"30",height:"5.2",rx:"2.6",fill:"#f5f5f4",...
P}),(0,g.jsx)("circle",{cx:"22",cy:"0",r:"1",fill:"#a8a29e"}),(0,g.jsx)("circle",{cx:"16",cy:"0",r:"1",fill:"#a8a29e"})]}),(0,g.jsx)("circle",{r:"3.6",fill:"#e7
e5e4",...P})]}),void 0]})}case"temp":return(0,g.jsxs)("g",{children:[[-26,0,26].map((o,r)=>(0,g.jsx)("path",{d:`M${o*.45} 8 L${o} 34`,...Sl},r)),(0,g.jsx)("path
",{d:"M-15 8 V-4 A15 15 0 0 1 15 -4 V8 Z",fill:c?"#44403c":"url(#gBlack)",...P}),(0,g.jsx)("text",{x:"0",y:"1",textAnchor:"middle",fontSize:"6.5",fontWeight:"bo
ld",fill:"#e7e5e4",style:{direction:"ltr"},children:"TMP36"}),(0,g.jsx)("path",{d:"M-12 -10 A11 11 0 0 1 -2 -16",stroke:"#fff",opacity:"0.2",strokeWidth:"3",fil
l:"none"}),(0,g.jsxs)("text",{x:"0",y:"-24",textAnchor:"middle",fontSize:"11",fill:"#9a3412",fontWeight:"bold",style:{direction:"ltr"},children:[t.s??25,"\xB0C"
]})]});case"dist":{let o=!!a;return(0,g.jsxs)("g",{children:[[-33,-11,11,33].map((r,h)=>(0,g.jsxs)("g",{children:[(0,g.jsx)("path",{d:`M${r} 24 V34`,...Sl}),(0,
g.jsx)("rect",{x:r-3,y:"22",width:"6",height:"5",fill:"#1c1917"})]},h)),(0,g.jsx)("rect",{x:"-42",y:"-24",width:"84",height:"48",rx:"3",fill:c?"#44403c":"url(#g
Blue)",...P}),[-20,20].map((r,h)=>(0,g.jsxs)("g",{children:[(0,g.jsx)("circle",{cx:r,cy:"-3",r:"14",fill:"url(#gMetal)",...P}),(0,g.jsx)("circle",{cx:r,cy:"-3",
r:"10",fill:"#292524"}),(0,g.jsx)("circle",{cx:r,cy:"-3",r:"7",fill:"none",stroke:"#78716c",strokeWidth:"0.8"}),(0,g.jsx)("circle",{cx:r,cy:"-3",r:"3.5",fill:"n
one",stroke:"#78716c",strokeWidth:"0.8"})]},h)),(0,g.jsx)("rect",{x:"-7",y:"-9",width:"14",height:"6",rx:"3",fill:"url(#gMetal)",...P}),(0,g.jsx)("text",{x:"0",
y:"16",textAnchor:"middle",fontSize:"7",fontWeight:"bold",fill:"#e0f2fe",style:{direction:"ltr"},children:"HC-SR04"}),(0,g.jsx)("circle",{cx:"-36",cy:"-18",r:"1
.6",fill:o?"#22c55e":"#365314"}),(0,g.jsxs)("text",{x:"0",y:"-30",textAnchor:"middle",fontSize:"9",fill:"#075985",fontWeight:"bold",style:{direction:"ltr"},chil
dren:[t.s??100," cm"]})]})}case"pir":{let o=!!t.s;return(0,g.jsxs)("g",{children:[[-26,0,26].map((r,h)=>(0,g.jsxs)("g",{children:[(0,g.jsx)("path",{d:`M${r} 24 
V34`,...Sl}),(0,g.jsx)("rect",{x:r-3,y:"22",width:"6",height:"5",fill:"#1c1917"})]},h)),(0,g.jsx)("rect",{x:"-32",y:"-24",width:"64",height:"48",rx:"3",fill:c?"
#44403c":"url(#gGreen)",...P}),(0,g.jsx)("circle",{cx:"0",cy:"-4",r:"17",fill:"url(#gDome)",...P}),[0,1,2,3,4,5].map(r=>(0,g.jsx)("path",{d:`M${-14+r*5.6} -17 Q
${-14+r*5.6+1} -4 ${-14+r*5.6} 8`,fill:"none",stroke:"#a8a29e",strokeWidth:"0.7"},r)),o&&(0,g.jsx)("circle",{cx:"0",cy:"-4",r:"17",fill:"#ef4444",opacity:"0.4",
children:(0,g.jsx)("animate",{attributeName:"opacity",values:"0.15;0.5;0.15",dur:"0.6s",repeatCount:"indefinite"})}),(0,g.jsx)("circle",{cx:"-24",cy:"16",r:"3.4
",fill:"#f97316",...P}),(0,g.jsx)("circle",{cx:"24",cy:"16",r:"3.4",fill:"#f97316",...P}),(0,g.jsx)("text",{x:"0",y:"19",textAnchor:"middle",fontSize:"6",fill:"
#dcfce7",style:{direction:"ltr"},children:"HC-SR501"})]})}case"ir":{let o=!!t.s;return(0,g.jsxs)("g",{children:[[-26,0,26].map((r,h)=>(0,g.jsxs)("g",{children:[
(0,g.jsx)("path",{d:`M${r} 24 V34`,...Sl}),(0,g.jsx)("rect",{x:r-3,y:"22",width:"6",height:"5",fill:"#1c1917"})]},h)),(0,g.jsx)("rect",{x:"-32",y:"-24",width:"6
4",height:"48",rx:"3",fill:c?"#44403c":"url(#gBlue)",...P}),(0,g.jsx)("ellipse",{cx:"-14",cy:"-8",rx:"6",ry:"8",fill:"#f1f5f9",fillOpacity:"0.85",...P}),(0,g.js
x)("ellipse",{cx:"14",cy:"-8",rx:"6",ry:"8",fill:"#1c1917",...P}),(0,g.jsx)("ellipse",{cx:"14",cy:"-10",rx:"2",ry:"3",fill:"#fff",opacity:"0.3"}),(0,g.jsx)("rec
t",{x:"-8",y:"6",width:"16",height:"12",rx:"1.5",fill:"#0ea5e9",...P}),(0,g.jsx)("circle",{cx:"0",cy:"12",r:"3.6",fill:"#fcd34d"}),(0,g.jsx)("circle",{cx:"-24",
cy:"18",r:"2",fill:o?"#22c55e":"#365314"}),o&&(0,g.jsx)("path",{d:"M-14 -22 V-30 M14 -22 V-30",stroke:"#ef4444",strokeWidth:"2",strokeDasharray:"3 2"})]})}}}var
 Rp={battery:"-32 -18 64 36",resistor:"-32 -14 64 28",led:"-32 -32 64 38",bulb:"-32 -28 64 48",motor:"-32 -16 64 32",buzzer:"-32 -20 64 40",switch:"-32 -18 64 3
6",cap:"-32 -24 64 36",pot:"-32 -18 64 52",arduino:"-60 -94 120 190",servo:"-40 -22 80 66",temp:"-34 -36 68 72",dist:"-46 -42 92 84",pir:"-36 -28 72 68",ir:"-36
 -34 72 74"};function $s({t}){let l={id:"icon",type:t,x:0,y:0,rot:0,v:t==="battery"?5:t==="bulb"?3:void 0,r:t==="resistor"?220:void 0,s:t==="temp"?25:t==="dist"
?100:t==="pot"?.5:0,closed:!1},e=t==="led"||t==="bulb"||t==="dist";return(0,g.jsxs)("svg",{viewBox:Rp[t],width:t==="arduino"?40:62,height:t==="arduino"?62:44,"a
ria-hidden":"true",style:{direction:"ltr"},children:[(0,g.jsx)(Js,{}),(0,g.jsx)(Ws,{p:l,v:0,i:0,on:e?!1:void 0})]})}var M=Dt(nl()),Ee={battery:"\u0628\u0637\u06
27\u0631\u064A\u0629",resistor:"\u0645\u0642\u0627\u0648\u0645\u0629",led:"LED",bulb:"\u0644\u0645\u0628\u0629",motor:"\u0645\u062D\u0631\u0643",buzzer:"\u062C\
u0631\u0633",switch:"\u0645\u0641\u062A\u0627\u062D",cap:"\u0645\u0643\u062B\u0641",pot:"\u0628\u0648\u062A\u0646\u0634\u064A\u0648\u0645\u062A\u0631",arduino:"
\u0623\u0631\u062F\u0648\u064A\u0646\u0648",servo:"\u0633\u064A\u0631\u0641\u0648",temp:"\u062D\u0633\u0627\u0633 \u062D\u0631\u0627\u0631\u0629",dist:"\u062D\u
0633\u0627\u0633 \u0645\u0633\u0627\u0641\u0629",pir:"\u062D\u0633\u0627\u0633 \u062D\u0631\u0643\u0629",ir:"\u062D\u0633\u0627\u0633 \u0639\u0627\u0626\u0642"}
,hv=["battery","resistor","led","bulb","motor","buzzer","switch","cap","pot"],Fs={battery:"\u0628\u0637\u0627\u0631\u064A\u0629 battery cell \u0641\u0648\u0644\
u062A \u0645\u0635\u062F\u0631",resistor:"\u0645\u0642\u0627\u0648\u0645\u0629 resistor \u0627\u0648\u0645 ohm",led:"\u0644\u064A\u062F led \u062F\u0627\u064A\u
0648\u062F diode \u0636\u0648\u0621",bulb:"\u0644\u0645\u0628\u0629 bulb lamp \u0636\u0648\u0621",motor:"\u0645\u0648\u062A\u0648\u0631 \u0645\u062D\u0631\u0643
 motor",buzzer:"\u062C\u0631\u0633 \u0628\u0627\u0632\u0631 buzzer \u0635\u0648\u062A",switch:"\u0645\u0641\u062A\u0627\u062D switch \u0632\u0631\u0627\u0631",c
ap:"\u0645\u0643\u062B\u0641 capacitor condenser",pot:"\u0628\u0648\u062A\u0646\u0634\u064A\u0648\u0645\u062A\u0631 potentiometer \u0645\u0642\u0627\u0648\u0645
\u0629 \u0645\u062A\u063A\u064A\u0631\u0629",arduino:"\u0627\u0631\u062F\u0648\u064A\u0646\u0648 arduino \u0627\u0648\u062A\u0648 board \u0644\u0648\u062D\u0629
",servo:"\u0633\u064A\u0631\u0641\u0648 servo",temp:"\u062D\u0631\u0627\u0631\u0629 temperature tmp36 \u062D\u0633\u0627\u0633",dist:"\u0645\u0633\u0627\u0641\u
0629 distance ultrasonic hc-sr04 \u062D\u0633\u0627\u0633",pir:"\u062D\u0631\u0643\u0629 motion pir \u062D\u0633\u0627\u0633",ir:"\u0639\u0627\u0626\u0642 ir in
frared \u062D\u0633\u0627\u0633"},vv=["arduino","servo","temp","dist","pir","ir"],un=(t,l=2)=>(Math.round(t*10**l)/10**l).toString(),xv=t=>(t>=1e3?t/1e3+"k":Str
ing(t))+"\u03A9",Co={parts:[],wires:[],n:1};function nt(t,l,e,a,n=0){let i={id:l,type:t,x:e,y:a,rot:n};return t==="battery"&&(i.v=5),t==="bulb"&&(i.v=3),t==="re
sistor"&&(i.r=220),t==="switch"&&(i.closed=!1),t==="temp"&&(i.s=25),t==="dist"&&(i.s=100),(t==="pir"||t==="ir")&&(i.s=0),t==="pot"&&(i.s=.5),i}var fi=(t,l,e,a)=
>({...nt("battery",t,l,e,1),v:a}),Ro=`// \u0628\u0646 13 \u0648\u0635\u0651\u0644\u062A\u0647 \u0639\u0644\u0649 \u0645\u0642\u0627\u0648\u0645\u0629 \u0648LED@
@NL@@void setup() {@@NL@@  pinMode(13, OUTPUT);@@NL@@}@@NL@@void loop() {@@NL@@  digitalWrite(13, HIGH);@@NL@@  delay(500);@@NL@@  digitalWrite(13, LOW);@@NL@@ 
 delay(500);@@NL@@}`,gv=[{id:"led",name:"LED \u0628\u0645\u0642\u0627\u0648\u0645\u0629 (\u0622\u0645\u0646\u0629)",note:"",parts:[fi("p1",50,230,5),nt("resisto
r","p2",180,100),nt("led","p3",310,230,1)],wires:[["p1:0","p2:0"],["p2:1","p3:0"],["p3:1","p1:1"]]},{id:"noR",name:"LED \u0645\u0646 \u063A\u064A\u0631 \u0645\u
0642\u0627\u0648\u0645\u0629 (\u0628\u0648\u0648\u0645)",note:"",parts:[fi("p1",70,230,9),nt("led","p2",290,230,1)],wires:[["p1:0","p2:0"],["p2:1","p1:1"]]},{id
:"short",name:"\u0642\u0635\u0631 \u0639\u0644\u0649 \u0627\u0644\u0628\u0637\u0627\u0631\u064A\u0629 (\u0628\u0648\u0648\u0645)",note:"",parts:[fi("p1",90,230,
5)],wires:[["p1:0","p1:1"]]},{id:"bulb",name:"\u0644\u0645\u0628\u0629 \u0628\u0645\u0641\u062A\u0627\u062D",note:"",parts:[fi("p1",50,230,3),nt("switch","p2",1
80,100),nt("bulb","p3",310,230,1)],wires:[["p1:0","p2:0"],["p2:1","p3:0"],["p3:1","p1:1"]]},{id:"motor",name:"\u0645\u062D\u0631\u0643 \u0628\u0645\u0641\u062A\
u0627\u062D",note:"",parts:[fi("p1",50,230,5),nt("switch","p2",180,100),nt("motor","p3",310,230,1)],wires:[["p1:0","p2:0"],["p2:1","p3:0"],["p3:1","p1:1"]]},{id
:"two",name:"\u0644\u0645\u0628\u062A\u064A\u0646 \u0639\u0644\u0649 \u0627\u0644\u062A\u0648\u0627\u0632\u064A (\u0665 \u0641\u0648\u0644\u062A: \u0627\u062D\u
062A\u0631\u0642\u0648\u0627)",note:"",parts:[fi("p1",40,240,5),nt("bulb","p2",180,140,1),nt("bulb","p3",300,140,1)],wires:[["p1:0","p2:0"],["p2:0","p3:0"],["p2
:1","p3:1"],["p3:1","p1:1"]]},{id:"a-blink",name:"\u0623\u0631\u062F\u0648\u064A\u0646\u0648: \u0648\u0645\u064A\u0636 LED",note:"",code:Ro,parts:[nt("arduino",
"p1",100,250),nt("resistor","p2",230,320),nt("led","p3",300,380,1)],wires:[["p1:11","p2:0"],["p2:1","p3:0"],["p3:1","p1:1"]]},{id:"a-burn",name:"\u0623\u0631\u0
62F\u0648\u064A\u0646\u0648: LED \u0645\u0646 \u063A\u064A\u0631 \u0645\u0642\u0627\u0648\u0645\u0629 (\u0627\u0644\u0628\u0646 \u0628\u064A\u062D\u062A\u0631\u
0642)",note:"",code:Ro,parts:[nt("arduino","p1",100,250),nt("led","p3",260,380,1)],wires:[["p1:11","p3:0"],["p3:1","p1:1"]]},{id:"a-servo",name:"\u0623\u0631\u0
62F\u0648\u064A\u0646\u0648: \u0633\u064A\u0631\u0641\u0648 \u0628\u064A\u0645\u0633\u062D",note:"",code:`#include <Servo.h>@@NL@@Servo s;@@NL@@void setup() {@@
NL@@  s.attach(9);@@NL@@}@@NL@@void loop() {@@NL@@  for (int a = 0; a <= 180; a += 10) {@@NL@@    s.write(a);@@NL@@    delay(60);@@NL@@  }@@NL@@  for (int a = 1
80; a >= 0; a -= 10) {@@NL@@    s.write(a);@@NL@@    delay(60);@@NL@@  }@@NL@@}`,parts:[nt("arduino","p1",100,250),nt("servo","p2",270,330)],wires:[["p1:0","p2:
0"],["p1:1","p2:1"],["p1:8","p2:2"]]},{id:"a-dist",name:"\u0623\u0631\u062F\u0648\u064A\u0646\u0648: \u062D\u0633\u0627\u0633 \u0645\u0633\u0627\u0641\u0629 \u0
628\u064A\u0646\u0648\u0651\u0631 LED",note:"",code:`// \u062D\u0633\u0627\u0633 \u0645\u0633\u0627\u0641\u0629: TRIG \u0639\u0644\u0649 10 \u0648ECHO \u0639\u0
644\u0649 11@@NL@@void setup() {@@NL@@  pinMode(10, OUTPUT);@@NL@@  pinMode(11, INPUT);@@NL@@  pinMode(13, OUTPUT);@@NL@@  Serial.begin(9600);@@NL@@}@@NL@@void 
loop() {@@NL@@  digitalWrite(10, HIGH);@@NL@@  delayMicroseconds(10);@@NL@@  digitalWrite(10, LOW);@@NL@@  long t = pulseIn(11, HIGH);@@NL@@  long cm = t / 58;@
@NL@@  Serial.print("\u0627\u0644\u0645\u0633\u0627\u0641\u0629 \u0633\u0645: ");@@NL@@  Serial.println(cm);@@NL@@  if (cm > 0 && cm < 20) {@@NL@@    digitalWri
te(13, HIGH);@@NL@@  } else {@@NL@@    digitalWrite(13, LOW);@@NL@@  }@@NL@@  delay(200);@@NL@@}`,parts:[nt("arduino","p1",100,250),nt("dist","p2",270,330),nt("
resistor","p3",250,440),nt("led","p4",320,440,1)],wires:[["p1:0","p2:0"],["p1:9","p2:1"],["p1:10","p2:2"],["p1:1","p2:3"],["p1:11","p3:0"],["p3:1","p4:0"],["p4:
1","p1:1"]]},{id:"a-temp",name:"\u0623\u0631\u062F\u0648\u064A\u0646\u0648: \u062D\u0633\u0627\u0633 \u062D\u0631\u0627\u0631\u0629",note:"",code:`// \u062D\u06
33\u0627\u0633 \u062D\u0631\u0627\u0631\u0629 \u0639\u0644\u0649 A0 (\u0660\u066B\u0665 \u0641\u0648\u0644\u062A + \u0660\u066B\u0660\u0661 \u0641\u0648\u0644\u
062A \u0644\u0643\u0644 \u062F\u0631\u062C\u0629)@@NL@@void setup() {@@NL@@  pinMode(13, OUTPUT);@@NL@@  Serial.begin(9600);@@NL@@}@@NL@@void loop() {@@NL@@  in
t raw = analogRead(A0);@@NL@@  float volts = raw * 5.0 / 1023.0;@@NL@@  float c = (volts - 0.5) * 100.0;@@NL@@  Serial.print("\u0627\u0644\u062D\u0631\u0627\u06
31\u0629: ");@@NL@@  Serial.println(c);@@NL@@  if (c > 35) {@@NL@@    digitalWrite(13, HIGH);@@NL@@  } else {@@NL@@    digitalWrite(13, LOW);@@NL@@  }@@NL@@  de
lay(300);@@NL@@}`,parts:[nt("arduino","p1",100,250),nt("temp","p2",270,330),nt("resistor","p3",250,440),nt("led","p4",320,440,1)],wires:[["p1:0","p2:0"],["p1:2"
,"p2:1"],["p1:1","p2:2"],["p1:11","p3:0"],["p3:1","p4:0"],["p4:1","p1:1"]]},{id:"a-pir",name:"\u0623\u0631\u062F\u0648\u064A\u0646\u0648: \u062D\u0633\u0627\u06
33 \u062D\u0631\u0643\u0629 \u0628\u064A\u0634\u063A\u0651\u0644 \u0627\u0644\u062C\u0631\u0633",note:"",code:`// \u062D\u0633\u0627\u0633 \u0627\u0644\u062D\u0
631\u0643\u0629 \u0639\u0644\u0649 \u0628\u0646 2\u060C \u0648\u0627\u0644\u062C\u0631\u0633 \u0639\u0644\u0649 \u0628\u0646 13@@NL@@void setup() {@@NL@@  pinMo
de(2, INPUT);@@NL@@  pinMode(13, OUTPUT);@@NL@@}@@NL@@void loop() {@@NL@@  if (digitalRead(2) == HIGH) {@@NL@@    digitalWrite(13, HIGH);@@NL@@  } else {@@NL@@ 
   digitalWrite(13, LOW);@@NL@@  }@@NL@@  delay(50);@@NL@@}`,parts:[nt("arduino","p1",100,250),nt("pir","p2",270,330),nt("buzzer","p3",270,440)],wires:[["p1:0",
"p2:0"],["p1:4","p2:1"],["p1:1","p2:2"],["p1:11","p3:0"],["p3:1","p1:1"]]},{id:"a-ir",name:"\u0623\u0631\u062F\u0648\u064A\u0646\u0648: \u062D\u0633\u0627\u0633
 \u0639\u0627\u0626\u0642",note:"",code:`// \u062D\u0633\u0627\u0633 \u0627\u0644\u0639\u0627\u0626\u0642 \u0628\u064A\u062F\u0651\u064A LOW \u0644\u0645\u0627 
\u064A\u0634\u0648\u0641 \u062D\u0627\u062C\u0629 \u0642\u062F\u0627\u0645\u0647@@NL@@void setup() {@@NL@@  pinMode(3, INPUT);@@NL@@  pinMode(13, OUTPUT);@@NL@@
}@@NL@@void loop() {@@NL@@  if (digitalRead(3) == LOW) {@@NL@@    digitalWrite(13, HIGH);@@NL@@  } else {@@NL@@    digitalWrite(13, LOW);@@NL@@  }@@NL@@  delay(
50);@@NL@@}`,parts:[nt("arduino","p1",100,250),nt("ir","p2",270,330),nt("resistor","p3",250,440),nt("led","p4",320,440,1)],wires:[["p1:0","p2:0"],["p1:5","p2:1"
],["p1:1","p2:2"],["p1:11","p3:0"],["p3:1","p4:0"],["p4:1","p1:1"]]},{id:"a-btn",name:"\u0623\u0631\u062F\u0648\u064A\u0646\u0648: \u0632\u0631\u0627\u0631 \u06
28\u064A\u0634\u063A\u0651\u0644 LED",note:"",code:`// \u0627\u0644\u0632\u0631\u0627\u0631 \u0628\u064A\u0646 \u0628\u0646 2 \u0648\u0627\u0644\u0623\u0631\u06
36\u064A\u060C INPUT_PULLUP \u0628\u064A\u0631\u0641\u0639 \u0627\u0644\u0628\u0646 \u0644\u0640 5 \u0641\u0648\u0644\u062A \u0644\u0648\u062D\u062F\u0647@@NL@@
void setup() {@@NL@@  pinMode(2, INPUT_PULLUP);@@NL@@  pinMode(13, OUTPUT);@@NL@@}@@NL@@void loop() {@@NL@@  if (digitalRead(2) == LOW) {@@NL@@    digitalWrite(
13, HIGH);@@NL@@  } else {@@NL@@    digitalWrite(13, LOW);@@NL@@  }@@NL@@  delay(20);@@NL@@}`,parts:[nt("arduino","p1",100,250),nt("switch","p2",260,250),nt("re
sistor","p3",230,440),nt("led","p4",310,440,1)],wires:[["p1:4","p2:0"],["p2:1","p1:1"],["p1:11","p3:0"],["p3:1","p4:0"],["p4:1","p1:1"]]}],Ne=(t,l)=>t.parts.fil
ter(e=>e.type===l&&!t.dead[e.id]),bv=(t,l)=>Ne(t,"switch").some(e=>Math.abs(t.res[e.id].i)>1e-4&&Math.abs(t.res[e.id].i-t.res[l].i)<1e-4),Is=t=>Ne(t,"led").find
(l=>Math.abs(t.res[l.id].i)>.002),pv=[{id:"m1",name:"\u0645\u0647\u0645\u0629 \u0661: \u0646\u0648\u0651\u0631 LED \u0628\u0623\u0645\u0627\u0646",goal:"\u0648\
u0635\u0651\u0644 \u0628\u0637\u0627\u0631\u064A\u0629 \u0648\u0645\u0642\u0627\u0648\u0645\u0629 \u0648LED \u0628\u062D\u064A\u062B \u062A\u0646\u0648\u0631 \u
0645\u0646 \u063A\u064A\u0631 \u0645\u0627 \u062A\u062D\u062A\u0631\u0642.",crit:["LED \u0645\u0646\u0648\u0651\u0631\u0629","\u062A\u064A\u0627\u0631 \u0622\u0
645\u0646 (\u0665 \u0644\u0640 \u0662\u0665 \u0645\u0644\u0644\u064A \u0623\u0645\u0628\u064A\u0631) \u0648\u0645\u0646 \u063A\u064A\u0631 \u0623\u064A \u0642\u
0637\u0639\u0629 \u062A\u062D\u062A\u0631\u0642","\u0648\u0627\u0644\u0645\u0641\u062A\u0627\u062D \u0645\u062A\u062D\u0643\u0645 \u0641\u064A\u0647\u0627"],che
ck:t=>{let l=Ne(t,"led")[0],e=l?Math.abs(t.res[l.id].i)*1e3:0,a=e>=2,n=a&&e>=5&&e<=25&&t.burned===0;return[a,n,n&&bv(t,l.id)]}},{id:"m2",name:"\u0645\u0647\u064
5\u0629 \u0662: \u0644\u0641\u0651 \u0627\u0644\u0645\u062D\u0631\u0643",goal:"\u062E\u0644\u0651\u064A \u0627\u0644\u0645\u062D\u0631\u0643 \u064A\u0644\u0641 
\u0639\u0644\u0649 \u0641\u0648\u0644\u062A \u0645\u0646\u0627\u0633\u0628.",crit:["\u0627\u0644\u0645\u062D\u0631\u0643 \u0648\u0627\u062E\u062F \u0663 \u0641\
u0648\u0644\u062A \u0623\u0648 \u0623\u0643\u062A\u0631","\u0645\u0646 \u0664\u066B\u0665 \u0644\u0640 \u0667\u066B\u0665 \u0641\u0648\u0644\u062A \u0648\u0645\
u0646 \u063A\u064A\u0631 \u062D\u0631\u0642","\u0648\u0645\u0639\u0627\u0647 LED \u0645\u0646\u0648\u0651\u0631\u0629 \u0628\u0623\u0645\u0627\u0646"],check:t=>
{let l=Ne(t,"motor")[0],e=l?Math.abs(t.res[l.id].vd):0,a=e>=3,n=a&&e>=4.5&&e<=7.5&&t.burned===0,i=Ne(t,"led")[0],u=i?Math.abs(t.res[i.id].i)*1e3:0;return[a,n,n&
&u>=5&&u<=25]}},{id:"m3",name:"\u0645\u0647\u0645\u0629 \u0663: \u062C\u0631\u0633 \u0625\u0646\u0630\u0627\u0631",goal:"\u062E\u0644\u0651\u064A \u0627\u0644\u
062C\u0631\u0633 \u064A\u0631\u0646\u0651.",crit:["\u0627\u0644\u062C\u0631\u0633 \u0628\u064A\u0631\u0646\u0651 (\u0662 \u0641\u0648\u0644\u062A \u0623\u0648 \
u0623\u0643\u062A\u0631)","\u0645\u0646 \u0663\u066B\u0665 \u0644\u0640 \u0666 \u0641\u0648\u0644\u062A \u0648\u0645\u0646 \u063A\u064A\u0631 \u062D\u0631\u0642
","\u0648\u0627\u0644\u0645\u0641\u062A\u0627\u062D \u0628\u064A\u0634\u063A\u0651\u0644\u0647"],check:t=>{let l=Ne(t,"buzzer")[0],e=l?Math.abs(t.res[l.id].vd):
0,a=e>=2,n=a&&e>=3.5&&e<=6&&t.burned===0;return[a,n,n&&bv(t,l.id)]}},{id:"m4",name:"\u0645\u0647\u0645\u0629 \u0664: \u0644\u0645\u0628\u062A\u064A\u0646",goal:
"\u0646\u0648\u0651\u0631 \u0644\u0645\u0628\u062A\u064A\u0646 \u0663 \u0641\u0648\u0644\u062A \u0628\u0627\u0644\u0628\u0637\u0627\u0631\u064A\u0629 (\u0645\u0
645\u0643\u0646 \u062A\u063A\u064A\u0651\u0631 \u0641\u0648\u0644\u062A \u0627\u0644\u0628\u0637\u0627\u0631\u064A\u0629).",crit:["\u0644\u0645\u0628\u062A\u064
A\u0646 \u0645\u0646\u0648\u0651\u0631\u064A\u0646","\u0645\u0646 \u063A\u064A\u0631 \u062D\u0631\u0642","\u0643\u0644 \u0644\u0645\u0628\u0629 \u0648\u0627\u06
2E\u062F\u0629 \u0645\u0646 \u0668\u0660\u066A \u0644\u0640 \u0661\u0662\u0660\u066A \u0645\u0646 \u0641\u0648\u0644\u062A\u0647\u0627 \u0627\u0644\u0645\u0642\
u0631\u0631"],check:t=>{let l=Ne(t,"bulb"),e=l.length>=2&&l.filter(n=>Math.abs(t.res[n.id].vd)>1).length>=2,a=e&&t.burned===0;return[e,a,a&&l.every(n=>{let i=Ma
th.abs(t.res[n.id].vd)/(n.v??ri.v);return i>=.8&&i<=1.2})]}},{id:"m5",name:"\u0645\u0647\u0645\u0629 \u0665: \u0648\u0645\u064A\u0636 LED \u0628\u0627\u0644\u06
23\u0631\u062F\u0648\u064A\u0646\u0648",goal:"\u0631\u0643\u0651\u0628 \u0623\u0631\u062F\u0648\u064A\u0646\u0648 \u0648LED \u0648\u0645\u0642\u0627\u0648\u0645
\u0629 \u0648\u0627\u0643\u062A\u0628 \u0643\u0648\u062F \u064A\u062E\u0644\u0651\u064A \u0627\u0644\u0640 LED \u062A\u0646\u0648\u0651\u0631 \u0648\u062A\u0637
\u0641\u064A.",crit:["LED \u0645\u0646\u0648\u0651\u0631\u0629 \u0645\u0646 \u0628\u0646 \u0641\u064A \u0627\u0644\u0623\u0631\u062F\u0648\u064A\u0646\u0648","\
u062A\u064A\u0627\u0631 \u0622\u0645\u0646 (\u0665 \u0644\u0640 \u0662\u0665 \u0645\u0644\u0644\u064A \u0623\u0645\u0628\u064A\u0631) \u0648\u0645\u0646 \u063A\
u064A\u0631 \u062D\u0631\u0642","\u0627\u0644\u0643\u0648\u062F \u0628\u064A\u062E\u0644\u0651\u064A\u0647\u0627 \u062A\u0646\u0648\u0651\u0631 \u0648\u062A\u06
37\u0641\u064A \u0663 \u0645\u0631\u0627\u062A"],check:t=>{let l=Is(t),e=Ne(t,"arduino")[0],a=l?Math.abs(t.res[l.id].i)*1e3:0,n=!!l&&!!e,i=n&&a>=5&&a<=25&&t.bur
ned===0;return[n,i,i&&t.ex.blinks>=3]}},{id:"m6",name:"\u0645\u0647\u0645\u0629 \u0666: \u062D\u0631\u0651\u0643 \u0627\u0644\u0633\u064A\u0631\u0641\u0648",goa
l:"\u0634\u063A\u0651\u0644 \u0633\u064A\u0631\u0641\u0648 \u0645\u0646 \u0627\u0644\u0623\u0631\u062F\u0648\u064A\u0646\u0648 \u0648\u0627\u0643\u062A\u0628 \u
0643\u0648\u062F \u064A\u062D\u0631\u0651\u0643\u0647.",crit:["\u0627\u0644\u0633\u064A\u0631\u0641\u0648 \u0648\u0627\u062E\u062F \u0643\u0647\u0631\u0628\u062
7 (\u0663\u066B\u0665 \u0641\u0648\u0644\u062A \u0623\u0648 \u0623\u0643\u062A\u0631)","\u0627\u0644\u0633\u064A\u0631\u0641\u0648 \u0645\u062A\u0648\u0635\u065
1\u0644 \u0639\u0644\u0649 \u0628\u0646 \u0625\u0634\u0627\u0631\u0629 \u0648\u0632\u0627\u0648\u064A\u062A\u0647 \u0628\u062A\u062A\u063A\u064A\u0651\u0631","\
u0648\u0635\u0644 \u0644\u0640 \u0661\u0665\u0660 \u062F\u0631\u062C\u0629 \u0623\u0648 \u0623\u0643\u062A\u0631 \u0645\u0646 \u063A\u064A\u0631 \u062D\u0631\u0
642"],check:t=>{let l=Ne(t,"servo")[0],e=!!l&&!!t.res[l.id].on,a=e&&t.ex.maxAngle>0&&t.burned===0;return[e,a,a&&t.ex.maxAngle>=150]}},{id:"m7",name:"\u0645\u064
7\u0645\u0629 \u0667: \u062D\u0633\u0627\u0633 \u0627\u0644\u0645\u0633\u0627\u0641\u0629",goal:"\u0648\u0635\u0651\u0644 \u062D\u0633\u0627\u0633 \u0627\u0644\
u0645\u0633\u0627\u0641\u0629 \u0628\u0627\u0644\u0623\u0631\u062F\u0648\u064A\u0646\u0648\u060C \u0648\u0627\u0642\u0631\u0623 \u0627\u0644\u0645\u0633\u0627\u
0641\u0629 \u0628\u0627\u0644\u0643\u0648\u062F\u060C \u0648\u0646\u0648\u0651\u0631 LED \u0644\u0645\u0627 \u062D\u0627\u062C\u0629 \u062A\u0642\u0631\u0628.",
crit:["\u0627\u0644\u062D\u0633\u0627\u0633 \u0648\u0627\u062E\u062F \u0643\u0647\u0631\u0628\u0627 (\u0664\u066B\u0665 \u0641\u0648\u0644\u062A \u0623\u0648 \u
0623\u0643\u062A\u0631)","TRIG \u0648ECHO \u0645\u062A\u0648\u0635\u0651\u0644\u064A\u0646 \u0648\u0627\u0644\u0643\u0648\u062F \u0642\u0631\u0623 \u0627\u0644\
u0645\u0633\u0627\u0641\u0629","LED \u0628\u062A\u0646\u0648\u0631 \u0644\u0645\u0627 \u0627\u0644\u0645\u0633\u0627\u0641\u0629 \u0623\u0642\u0644 \u0645\u0646
 \u0662\u0660 \u0633\u0645\u060C \u0645\u0646 \u063A\u064A\u0631 \u062D\u0631\u0642"],check:t=>{let l=Ne(t,"dist")[0],e=!!l&&!!t.res[l.id].on,a=e&&t.ex.pulseOk,
n=Is(t);return[e,a,a&&!!n&&(l.s??100)<20&&t.burned===0]}}],Do=520;function _o(t,l){let e=new Set([l]),a=!0;for(;a;){a=!1;for(let[n,i]of t)e.has(n)!==e.has(i)&&(
e.add(n),e.add(i),a=!0)}return e}function Ou(t){let l={},e=i=>{for(l[i]===void 0&&(l[i]=i);l[i]!==i;)i=l[i];return i};t.wires.forEach(([i,u])=>{l[e(i)]=e(u)});l
et a={};Object.keys(l).forEach(i=>{i[0]!=="j"&&(a[e(i)]||=[]).push(i)});let n=[];return Object.values(a).forEach(i=>{for(let u=1;u<i.length;u++)n.push([i[0],i[u
]])}),n}function Sv(){let[t,l,e]=vu("circuit.v1",Co),[a,n,i]=vu("stars.v1",{}),[u,c]=(0,ut.useState)(Ro),[o,r]=(0,ut.useState)(Co),h=(0,ut.useRef)(!1);(0,ut.use
Effect)(()=>{e.ready&&!h.current&&(h.current=!0,r(t&&t.parts?t:Co))},[e.ready]),(0,ut.useEffect)(()=>{h.current&&l(o)},[o]);let[p,s]=(0,ut.useState)("move"),[b,
x]=(0,ut.useState)(null),[T,R]=(0,ut.useState)(null),[d,f]=(0,ut.useState)(null),[y,S]=(0,ut.useState)(!1),[A,G]=(0,ut.useState)(""),[H,U]=(0,ut.useState)(null)
,[Y,w]=(0,ut.useState)(null),[C,B]=(0,ut.useState)({}),[V,q]=(0,ut.useState)({}),[F,J]=(0,ut.useState)(0),[pt,$t]=(0,ut.useState)(null),[Me,j]=(0,ut.useState)([
]),[,ot]=(0,ut.useReducer)(v=>v+1,0),zt=(0,ut.useRef)(null),wt=(0,ut.useRef)(null),Ql=(0,ut.useRef)(null);Ql.current||(Ql.current=new gu);let ct=Ql.current,Xl=(
0,ut.useRef)(0);ct.notify=()=>{Xl.current||(Xl.current=requestAnimationFrame(()=>{Xl.current=0,ot()}))},(0,ut.useEffect)(()=>()=>{ct.stop()},[]);let ml=(0,ut.us
eRef)({blinks:0,maxAngle:0,pulseOk:!1,trigOk:!1}),_a=(0,ut.useRef)({}),ze=(0,ut.useRef)(!1),jt=Jh(o.parts,Ou(o),C,{mode:ct.mode,out:ct.out}),Cu=(0,ut.useRef)(jt
);Cu.current=jt;let Du=(0,ut.useRef)(o);Du.current=o;let si=(0,ut.useRef)(C);si.current=C;let l0=o.parts.find(v=>v.type==="arduino"&&!C[v.id]);ct.env={dread:v=>
{let N=Du.current.parts.find(L=>L.type==="arduino"&&!si.current[L.id]),_=Mo(v);if(!N||_<0)return 0;let D=Cu.current.nets;return(D[N.id+":"+_]??0)-(D[N.id+":1"]?
?0)>2.5?1:0},aread:v=>{let N=Du.current.parts.find(k=>k.type==="arduino"&&!si.current[k.id]),_=Mo(v);if(!N||_<0)return 0;let D=Cu.current.nets,L=(D[N.id+":"+_]?
?0)-(D[N.id+":1"]??0);return Math.max(0,Math.min(1023,Math.round(L/5*1023)))},pulse:v=>{let N=Du.current,_=N.parts.find(k=>k.type==="arduino"&&!si.current[k.id]
),D=Mo(v);if(!_||D<0)return 0;let L=_o(Ou(N),_.id+":"+D);for(let k of N.parts){if(k.type!=="dist"||si.current[k.id]||!Cu.current.res[k.id]?.on||!L.has(k.id+":2"
))continue;let I=_o(Ou(N),k.id+":1");if(Da.some((Gt,ie)=>Gt.pin!==void 0&&ct.mode[Gt.pin]==="OUTPUT"&&I.has(_.id+":"+ie)))return ml.current.pulseOk=!0,Math.roun
d(Math.max(2,Math.min(400,k.s??100))*58)}return 0}};let _u=o.parts.filter(v=>!C[v.id]&&zo(v,jt.res[v.id])!=="ok"),Ov=_u.map(v=>v.id+zo(v,jt.res[v.id])).join(","
);(0,ut.useEffect)(()=>{if(!_u.length)return;let v=setTimeout(()=>{let N={},_={},D=[];_u.forEach(L=>{let k=zo(L,jt.res[L.id]);N[L.id]=k,k==="boom"&&(_[L.id]=!0)
,D.push(`${Ee[L.type]}: ${Wh(L,jt.res[L.id],k)}`),L.type==="arduino"&&ct.stop()}),B(L=>({...L,...N})),J(L=>L+_u.length),j(L=>[...D,...L].slice(0,4)),Object.keys
(_).length&&(q(L=>({...L,..._})),zu(),setTimeout(()=>q(L=>{let k={...L};return Object.keys(_).forEach(I=>delete k[I]),k}),3e3))},450);return()=>clearTimeout(v)}
,[Ov]);let Ru={};o.parts.forEach(v=>{if(v.type!=="servo"||C[v.id])return;let N=l0;if(!N)return;let _=_o(Ou(o),v.id+":2"),D=Da.findIndex((L,k)=>L.pin!==void 0&&_
.has(N.id+":"+k));Ru[v.id]=D>=0?ct.servos[Da[D].pin]??0:0,jt.res[v.id]?.on&&Ru[v.id]>ml.current.maxAngle&&(ml.current.maxAngle=Ru[v.id])});let e0={parts:o.parts
,res:jt.res,burned:F,dead:C,ex:ml.current},wo=!!Is(e0);wo!==ze.current&&(wo||ml.current.blinks++,ze.current=wo);let ne=pv.find(v=>v.id===pt),Cv=ne?ne.check(e0):
[!1,!1,!1],on=[!1,!1,!1];if(ne){let v=_a.current[ne.id]||=[!1,!1,!1];Cv.forEach((N,_)=>{N&&(v[_]=!0)}),on=[...v]}let Ho=on[0]?on[1]?on[2]?3:2:1:0;(0,ut.useEffec
t)(()=>{ne&&Ho>(a[ne.id]||0)&&i.ready&&n({...a,[ne.id]:Ho})},[Ho,pt]);let a0=()=>{ml.current={blinks:0,maxAngle:0,pulseOk:!1,trigOk:!1},_a.current={},ze.current
=!1},rn=v=>{let N=zt.current,_=N.getScreenCTM().inverse(),D=N.createSVGPoint();D.x=v.clientX,D.y=v.clientY;let L=D.matrixTransform(_);return{x:L.x,y:L.y}},n0=v=
>r(N=>{let _="p"+N.n,D=N.parts.length,L=v==="arduino";return{...N,n:N.n+1,parts:[...N.parts,nt(v,_,L?100:140+D%3*60,L?250:80+Math.floor(D/3)*60+D%3*8,0)]}}),i0=
v=>{r(N=>({...N,parts:N.parts.filter(_=>_.id!==v),wires:N.wires.filter(_=>!_[0].startsWith(v+":")&&!_[1].startsWith(v+":"))})),B(N=>{let _={...N};return delete 
_[v],_}),b===v&&x(null)},Zl=(v,N)=>r(_=>({..._,parts:_.parts.map(D=>D.id===v?{...D,...N}:D)})),u0=()=>{ct.stop(),B({}),q({}),J(0),x(null),R(null),j([]),a0()},Dv
=v=>{u0(),r({parts:v.parts.map(N=>({...N})),wires:v.wires.map(N=>[...N]),n:20}),s("move"),v.code&&(c(v.code),setTimeout(()=>{ct.run(v.code)},350))},c0=()=>{u0()
,r({...Co,n:1})},o0=v=>{if(p!=="wire")return;if(!T){R(v);return}if(T===v||T.split(":")[0]===v.split(":")[0]){R(null);return}let N=o.wires.findIndex(_=>_[0]===T&
&_[1]===v||_[0]===v&&_[1]===T);r(_=>({..._,wires:N>=0?_.wires.filter((D,L)=>L!==N):[..._.wires,[T,v]]})),R(null)},_v=(v,N)=>{if(p==="delete"){i0(N.id);return}if
(p!=="move")return;try{v.currentTarget.setPointerCapture?.(v.pointerId)}catch{}let _=rn(v);wt.current={id:N.id,sx:_.x,sy:_.y,px:N.x,py:N.y,moved:!1}},di=o.joint
s||{},Uu=v=>{let[N,_]=v.split(":");if(N[0]==="j")return di[N]||null;let D=o.parts.find(L=>L.id===N);return D?Ze(D,Number(_)):null},Ip=v=>{let N="j"+o.n;return r
(_=>({..._,n:_.n+1,joints:{..._.joints||{},[N]:{x:Math.round(v.x),y:Math.round(v.y)}}})),N+":0"},Rv=(v,N)=>{let _=rn(v);if(p==="delete"){r(D=>({...D,wires:D.wir
es.filter((L,k)=>k!==N)})),f(null);return}if(p==="wire"){let D=o.wires[N],L="j"+o.n,k=L+":0";r(I=>{let ft=I.wires.filter((Gt,ie)=>ie!==N);return ft.push([D[0],k
],[k,D[1]]),T&&ft.push([T,k]),{...I,n:I.n+1,wires:ft,joints:{...I.joints||{},[L]:{x:Math.round(_.x),y:Math.round(_.y)}}}}),R(T?null:k);return}f(N),x(null),U({x:
Math.round(_.x),y:Math.round(_.y)})},Uv=()=>{if(d===null||!H)return;let v=d,N=o.wires[v];if(!N)return;let _="j"+o.n,D="j"+(o.n+1);r(L=>({...L,n:L.n+2,wires:[...
L.wires.filter((k,I)=>I!==v),[N[0],_+":0"],[D+":0",N[1]]],joints:{...L.joints||{},[_]:{x:H.x-10,y:H.y-8},[D]:{x:H.x+10,y:H.y+8}}})),f(null),U(null)},wv=(v,N,_)=
>{let D=null,L=18;return Object.entries(di).forEach(([k,I])=>{let ft=Math.hypot(I.x-v,I.y-N);ft<L&&(L=ft,D=k+":0")}),o.parts.forEach(k=>{k.id!==_&&ee[k.type].fo
rEach((I,ft)=>{let Gt=Ze(k,ft),ie=Math.hypot(Gt.x-v,Gt.y-N);ie<L&&(L=ie,D=k.id+":"+ft)})}),D},Hv=v=>{if(Y){let k=rn(v);w({...Y,x:k.x,y:k.y});return}let N=wt.cur
rent;if(!N)return;let _=rn(v),D=_.x-N.sx,L=_.y-N.sy;if(!(!N.moved&&Math.hypot(D,L)<4)){if(N.moved=!0,N.id[0]==="j"){let k=N.id;r(I=>({...I,joints:{...I.joints||
{},[k]:{x:Math.round(N.px+D),y:Math.round(N.py+L)}}}));return}Zl(N.id,{x:Math.max(30,Math.min(330,Math.round((N.px+D)/4)*4)),y:Math.max(35,Math.min(Do-35,Math.r
ound((N.py+L)/4)*4))})}},r0=()=>{if(Y){let N=o.wires[Y.i];if(N){let _=N[Y.end===0?1:0],D=wv(Y.x,Y.y,_.split(":")[0]);if(D)D!==_&&r(L=>({...L,wires:L.wires.map((
k,I)=>I===Y.i?Y.end===0?[D,k[1]]:[k[0],D]:k).filter((k,I,ft)=>k[0]!==k[1]&&ft.findIndex(Gt=>Gt[0]===k[0]&&Gt[1]===k[1]||Gt[0]===k[1]&&Gt[1]===k[0])===I)}));else
{let L="j"+o.n;r(k=>({...k,n:k.n+1,joints:{...k.joints||{},[L]:{x:Math.round(Y.x),y:Math.round(Y.y)}},wires:k.wires.map((I,ft)=>ft===Y.i?Y.end===0?[L+":0",I[1]]
:[I[0],L+":0"]:I)}))}}w(null);return}let v=wt.current;if(wt.current=null,!!v&&!(!v.moved&&v.id[0]==="j")&&!v.moved){x(v.id);let N=o.parts.find(_=>_.id===v.id);N
.type==="switch"&&Zl(N.id,{closed:!N.closed})}},Lv=v=>{if(v[0][0]==="j"||v[1][0]==="j"){let ft=Uu(v[0]),Gt=Uu(v[1]);if(!ft||!Gt)return null;let ie=Kl=>[..._o(Ou
(o),Kl)].find(Jl=>Jl[0]!=="j")??Kl;return{d:`M${ft.x},${ft.y} L${Gt.x},${Gt.y}`,cur:Math.abs(jt.nets[ie(v[0])]??0)>.05}}let N=v.map(ft=>{let[Gt,ie]=ft.split(":"
),Kl=Number(ie),Jl=o.parts.find(Hu=>Hu.id===Gt);if(!Jl)return null;let Wl=Ze(Jl,Kl),kv=ee[Jl.type].length>2,wu={x:Wl.x,y:Wl.y},f0=!1;if(kv){let Hu=Wl.x-Jl.x,s0=
Wl.y-Jl.y;Jl.type==="arduino"?wu={x:Wl.x+(Kl<4?-1:1)*(12+(Kl<4?6*Kl:4*(Kl-4))),y:Wl.y}:Math.abs(s0)>=Math.abs(Hu)?(f0=!0,wu={x:Wl.x,y:Wl.y+Math.sign(s0||1)*(14+
7*Kl)}):wu={x:Wl.x+Math.sign(Hu||1)*(14+7*Kl),y:Wl.y}}return{pos:Wl,o:wu,vert:f0,ard:Jl.type==="arduino",cx:Jl.x,cy:Jl.y,k:Kl}}),[_,D]=N;if(!_||!D)return null;D
.ard&&!_.ard&&([_,D]=[D,_]);let L=_.vert&&D.vert?{x:D.o.x,y:_.o.y}:{x:_.o.x,y:D.o.y},k=[_.pos,_.o,L,D.o,D.pos];if(_.ard&&_.k<4&&D.pos.x>_.cx){let ft=Math.max(D.
o.y,_.cy+100+6*_.k);k=[_.pos,_.o,{x:_.o.x,y:ft},{x:D.o.x,y:ft},D.o,D.pos]}return{d:k.map((ft,Gt)=>(Gt?"L":"M")+ft.x+","+ft.y).join(" "),cur:Math.abs(jt.nets[v[0
]]??0)>.05}},Bv=(()=>{let v=[],N=o.parts;if(!N.length)return['\u0627\u0644\u0637\u0627\u0648\u0644\u0629 \u0641\u0627\u0636\u064A\u0629. \u062F\u0648\u0633 \u06
39\u0644\u0649 "\uFF0B \u0636\u064A\u0641 \u0642\u0637\u0639\u0629" \u0648\u0627\u0628\u062F\u0623 \u0628\u0628\u0637\u0627\u0631\u064A\u0629 \u0648\u0645\u0642
\u0627\u0648\u0645\u0629 \u0648 LED\u060C \u0623\u0648 \u062C\u0631\u0651\u0628 \u0645\u062B\u0627\u0644 \u062C\u0627\u0647\u0632.'];N.some(D=>D.type==="battery
"||D.type==="arduino")||v.push("\u0645\u0641\u064A\u0634 \u0645\u0635\u062F\u0631 \u0643\u0647\u0631\u0628\u0627. \u0636\u064A\u0641 \u0628\u0637\u0627\u0631\u0
64A\u0629 (\u0623\u0648 \u0623\u0631\u062F\u0648\u064A\u0646\u0648) \u0648\u0625\u0644\u0627 \u0645\u0641\u064A\u0634 \u062D\u0627\u062C\u0629 \u0647\u062A\u063
4\u062A\u063A\u0644.");let _=new Set;if(o.wires.forEach(D=>{_.add(D[0]),_.add(D[1])}),N.forEach(D=>{if(D.type==="arduino")return;let L=ee[D.type].length,k=ee[D.
type].map((I,ft)=>_.has(D.id+":"+ft));k.some(Boolean)?k.some(I=>!I)&&L===2&&v.push("\u0637\u0631\u0641 \u0645\u0646 "+Ee[D.type]+" \u0633\u0627\u064A\u0628 \u06
45\u0646 \u063A\u064A\u0631 \u0633\u0644\u0643\u060C \u0641\u0627\u0644\u062F\u0627\u064A\u0631\u0629 \u0645\u0641\u062A\u0648\u062D\u0629 \u0648\u0645\u0641\u0
64A\u0634 \u062A\u064A\u0627\u0631 \u0647\u064A\u0639\u062F\u0651\u064A."):v.push(Ee[D.type]+' \u0645\u0634 \u0645\u0648\u0635\u0651\u0644\u0629 \u0628\u0623\u0
64A \u062D\u0627\u062C\u0629. \u0648\u0635\u0651\u0644\u0647\u0627 \u0628\u0633\u0644\u0643 \u0645\u0646 \u0648\u0636\u0639 "\u0648\u0635\u0651\u0644 \u0623\u06
33\u0644\u0627\u0643".')}),Object.keys(di).length){let D=Object.keys(di).filter(L=>o.wires.filter(k=>k[0]===L+":0"||k[1]===L+":0").length===1);D.length&&v.push(
"\u0641\u064A\u0647 "+D.length+" \u0637\u0631\u0641 \u0633\u0644\u0643 \u0633\u0627\u064A\u0628 (\u0627\u0644\u0646\u0642\u0637 \u0627\u0644\u062E\u0636\u0631\u
0627). \u0648\u0635\u0651\u0644\u0647 \u0628\u062D\u0627\u062C\u0629 \u0644\u0648 \u0639\u0627\u064A\u0632 \u0627\u0644\u062F\u0627\u064A\u0631\u0629 \u062A\u06
43\u0645\u0644.")}return N.forEach(D=>{let L=jt.res[D.id];if(!L)return;if(C[D.id]){v.push(Ee[D.type]+" \u0628\u0627\u0638\u062A. \u0627\u0645\u0633\u062D\u0647\
u0627 \u0648\u0631\u0643\u0651\u0628 \u0648\u0627\u062D\u062F\u0629 \u062C\u062F\u064A\u062F\u0629\u060C \u0628\u0639\u062F \u0645\u0627 \u062A\u0635\u0644\u065
1\u062D \u0627\u0644\u0633\u0628\u0628.");return}let I=Math.abs(L.i)*1e3;if(D.type==="switch"&&!D.closed&&v.push("\u0627\u0644\u0645\u0641\u062A\u0627\u062D \u0
645\u0641\u062A\u0648\u062D. \u062F\u0648\u0633 \u0639\u0644\u064A\u0647 \u0639\u0634\u0627\u0646 \u064A\u0642\u0641\u0644 \u0648\u0627\u0644\u062A\u064A\u0627\
u0631 \u064A\u0639\u062F\u0651\u064A."),D.type==="led"&&(I>25?v.push("\u0627\u0644\u0640 LED \u0628\u064A\u0627\u062E\u062F "+Math.round(I)+" \u0645\u0644\u0644
\u064A \u0623\u0645\u0628\u064A\u0631 \u0648\u062F\u0647 \u0643\u062A\u064A\u0631. \u062D\u0637 \u0645\u0642\u0627\u0648\u0645\u0629 220 \u0623\u0648 330 \u0623
\u0648\u0645 \u0639\u0644\u0649 \u0627\u0644\u062A\u0648\u0627\u0644\u064A \u0645\u0639\u0627\u0647."):I>3?v.push("\u0627\u0644\u0640 LED \u0634\u063A\u0651\u06
27\u0644\u0629 \u0648\u0628\u062A\u0627\u062E\u062F "+Math.round(I)+" \u0645\u0644\u0644\u064A \u0623\u0645\u0628\u064A\u0631. \u062F\u0647 \u062A\u0645\u0627\u
0645 \u0648\u0622\u0645\u0646."):_.has(D.id+":0")&&_.has(D.id+":1")&&v.push("\u0627\u0644\u0640 LED \u0645\u0634 \u0645\u0646\u0648\u0651\u0631\u0629. \u0634\u0
648\u0641: \u0627\u0644\u0628\u0637\u0627\u0631\u064A\u0629 \u0645\u0648\u0635\u0651\u0644\u0629\u061F \u0627\u0644\u0645\u0641\u062A\u0627\u062D \u0645\u0642\u
0641\u0648\u0644\u061F \u0648\u0643\u0645\u0627\u0646 \u0627\u062A\u062C\u0627\u0647 \u0627\u0644\u0640 LED (\u0627\u0644\u0637\u0631\u0641 A \u0644\u0627\u0632
\u0645 \u064A\u0648\u0635\u0644 \u0644\u0644\u0645\u0648\u062C\u0628).")),D.type==="bulb"&&Math.abs(L.vd)>.2){let ft=D.v??3;Math.abs(L.vd)<ft*.6&&v.push("\u0627
\u0644\u0644\u0645\u0628\u0629 \u062C\u0627\u064A\u0627\u0647\u0627 "+Math.abs(L.vd).toFixed(1)+" \u0641\u0648\u0644\u062A \u0628\u0633 \u0645\u0646 "+ft+" \u06
41\u0648\u0644\u062A \u0627\u0644\u0645\u0642\u0631\u0631\u064A\u0646\u060C \u0641\u0647\u062A\u0628\u0642\u0649 \u0636\u0639\u064A\u0641\u0629. \u0632\u0648\u0
651\u062F \u0641\u0648\u0644\u062A \u0627\u0644\u0628\u0637\u0627\u0631\u064A\u0629 \u0623\u0648 \u0634\u064A\u0644 \u0645\u0642\u0627\u0648\u0645\u0629.")}D.ty
pe==="resistor"&&L.p>.2&&v.push("\u0627\u0644\u0645\u0642\u0627\u0648\u0645\u0629 \u0628\u062A\u0633\u062E\u0646 ("+L.p.toFixed(2)+" \u0648\u0627\u062A\u060C \u
062D\u062F\u0647\u0627 \u0631\u0628\u0639 \u0648\u0627\u062A). \u0643\u0628\u0651\u0631 \u0642\u064A\u0645\u062A\u0647\u0627 \u0623\u0648 \u0642\u0644\u0644 \u0
627\u0644\u0641\u0648\u0644\u062A."),D.type==="battery"&&Math.abs(L.i)>1&&v.push("\u0627\u0644\u0628\u0637\u0627\u0631\u064A\u0629 \u0628\u062A\u062F\u0651\u064
A "+Math.abs(L.i).toFixed(1)+" \u0623\u0645\u0628\u064A\u0631 \u0648\u062F\u0647 \u062A\u0642\u064A\u0644. \u0634\u0648\u0641 \u0644\u0648 \u0641\u064A\u0647 \u
0642\u0635\u0631 (\u0633\u0644\u0643 \u0628\u064A\u0646 \u0627\u0644\u0645\u0648\u062C\u0628 \u0648\u0627\u0644\u0633\u0627\u0644\u0628)."),D.type==="arduino"&&
!ct.running&&v.push('\u0627\u0644\u0623\u0631\u062F\u0648\u064A\u0646\u0648 \u0645\u0648\u062C\u0648\u062F \u0628\u0633 \u0627\u0644\u0643\u0648\u062F \u0645\u0
634 \u0634\u063A\u0651\u0627\u0644. \u0646\u0632\u0651\u0644 \u0644\u062A\u062D\u062A \u0648\u0627\u0636\u063A\u0637 "\u062A\u0634\u063A\u064A\u0644 \u0627\u064
4\u0643\u0648\u062F".')}),v.length||v.push("\u0627\u0644\u062F\u0627\u064A\u0631\u0629 \u0633\u0644\u064A\u0645\u0629 \u0648\u0645\u0641\u064A\u0634 \u0645\u063
4\u0643\u0644\u0629 \u0638\u0627\u0647\u0631\u0629. \u062C\u0631\u0651\u0628 \u062A\u063A\u064A\u0651\u0631 \u0642\u064A\u0645\u0629 (\u0641\u0648\u0644\u062A \
u0623\u0648 \u0645\u0642\u0627\u0648\u0645\u0629) \u0648\u0634\u0648\u0641 \u0627\u0644\u062A\u064A\u0627\u0631 \u0628\u064A\u062A\u063A\u064A\u0651\u0631 \u062
5\u0632\u0627\u064A."),v.slice(0,6)})(),W=o.parts.find(v=>v.id===b),Ae=W?jt.res[W.id]:null,Gv=ct.lines.slice(-14).join(`@@NL@@`)+(ct.partial?(ct.lines.length?`@
@NL@@`:"")+ct.partial:""),qv=o.parts.some(v=>v.type==="arduino");return(0,M.jsxs)("div",{className:"lab-panel",children:[(0,M.jsx)("button",{type:"button",class
Name:"lab-menu-btn","aria-expanded":y,onClick:()=>S(v=>!v),children:y?"\u2715 \u0627\u0642\u0641\u0644 \u0627\u0644\u0642\u0627\u064A\u0645\u0629":"\uFF0B \u063
6\u064A\u0641 \u0642\u0637\u0639\u0629"}),y&&(0,M.jsxs)("div",{className:"lab-menu",children:[(0,M.jsx)("input",{className:"file-input",type:"search",placeholde
r:"\u062F\u0648\u0651\u0631 \u0639\u0644\u0649 \u0642\u0637\u0639\u0629 (\u0645\u062B\u0644\u0627\u064B: \u0645\u0642\u0627\u0648\u0645\u0629\u060C led\u060C \u
0645\u0648\u062A\u0648\u0631)",value:A,onChange:v=>G(v.target.value),"aria-label":"\u0628\u062D\u062B \u0639\u0646 \u0642\u0637\u0639\u0629"}),(()=>{let v=_=>!A
.trim()||(Ee[_]+" "+Fs[_]).toLowerCase().includes(A.trim().toLowerCase());return[...hv,...vv].every(_=>!v(_))?(0,M.jsx)("p",{className:"lab-hint",children:"\u06
45\u0641\u064A\u0634 \u0642\u0637\u0639\u0629 \u0628\u0627\u0644\u0627\u0633\u0645 \u062F\u0647 \u0644\u0633\u0647. \u0627\u0644\u0642\u0637\u0639 \u0627\u0644\
u0645\u0648\u062C\u0648\u062F\u0629: \u0628\u0637\u0627\u0631\u064A\u0629\u060C \u0645\u0642\u0627\u0648\u0645\u0629\u060C LED\u060C \u0644\u0645\u0628\u0629\u0
60C \u0645\u0648\u062A\u0648\u0631\u060C \u062C\u0631\u0633\u060C \u0645\u0641\u062A\u0627\u062D\u060C \u0645\u0643\u062B\u0641\u060C \u0628\u0648\u062A\u0646\u
0634\u064A\u0648\u0645\u062A\u0631\u060C \u0623\u0631\u062F\u0648\u064A\u0646\u0648\u060C \u0633\u064A\u0631\u0641\u0648\u060C \u0648\u062D\u0633\u0627\u0633\u0
627\u062A."}):null})(),(0,M.jsx)("div",{className:"lab-label",children:"\u0642\u0637\u0639 \u0643\u0647\u0631\u0628\u0627 (\u0627\u0636\u063A\u0637 \u0639\u0644
\u0649 \u0627\u0644\u0643\u0627\u0631\u062A \u0639\u0634\u0627\u0646 \u062A\u0636\u064A\u0641\u0647\u0627)"}),(0,M.jsx)("div",{className:"lab-cards",children:hv
.filter(v=>!A.trim()||(Ee[v]+" "+Fs[v]).toLowerCase().includes(A.trim().toLowerCase())).map(v=>(0,M.jsxs)("button",{type:"button",className:"lab-card",onClick:(
)=>{n0(v),S(!1)},children:[(0,M.jsx)($s,{t:v}),(0,M.jsx)("span",{children:Ee[v]})]},v))}),(0,M.jsx)("div",{className:"lab-label",children:"\u0623\u0631\u062F\u0
648\u064A\u0646\u0648 \u0648\u062D\u0633\u0627\u0633\u0627\u062A"}),(0,M.jsx)("div",{className:"lab-cards",children:vv.filter(v=>!A.trim()||(Ee[v]+" "+Fs[v]).to
LowerCase().includes(A.trim().toLowerCase())).map(v=>(0,M.jsxs)("button",{type:"button",className:"lab-card",onClick:()=>{n0(v),S(!1)},children:[(0,M.jsx)($s,{t
:v}),(0,M.jsx)("span",{children:Ee[v]})]},v))})]}),(0,M.jsxs)("div",{className:"lab-btns",children:[[["move","\u062D\u0631\u0651\u0643 / \u0627\u062E\u062A\u062
7\u0631"],["wire","\u0648\u0635\u0651\u0644 \u0623\u0633\u0644\u0627\u0643"],["delete","\u0627\u0645\u0633\u
