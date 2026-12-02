/* Photos. The website build can keep these as files; the preview file inlines them. */
const IMG={
 face:"/site/sourcing/14664bf4d3e62939.jpeg","cut-claire":"/site/sourcing/2aefd08feb6ce6f2.webp",
 "ag-port":"/site/sourcing/df83bc75eb21808c.jpeg","ag-collect":"/site/sourcing/d7ab09fcff6c1229.jpeg","ag-farm":"/site/sourcing/d7ab09fcff6c1229.jpeg","ag-lab":"/site/sourcing/d0417debcb3f5410.jpeg",
 "cut-ag-port":"/site/sourcing/0bb40014ad044ecd.webp","cut-ag-collect":"/site/sourcing/25f1bf493e2a6dcc.png","cut-ag-farm":"/site/sourcing/e03a5e11d0cf85cf.png","cut-ag-lab":"/site/sourcing/a5909e02eb272287.png",
 "ph-cargo":"/site/sourcing/40314e1bd934e4b7.jpeg","ph-plant":"/site/sourcing/4c99db54f4e45000.jpeg","ph-supplier":"/site/sourcing/3e38d378f6ccbc5a.jpeg","ph-lab":"/site/sourcing/756ea0e58b64436c.jpeg",
 "cut-ph-cargo":"/site/sourcing/00b84706a397631e.webp","cut-ph-plant":"/site/sourcing/0e208644f35e6adb.webp","cut-ph-supplier":"/site/sourcing/ca95e3ce542af9cb.webp","cut-ph-lab":"/site/sourcing/489a8a62acf7d1db.webp"
};

/* The whole story lives here. Every figure and name is a sample and can be changed in place. */
const STORY={
 ag:{
  other:"pharma",otherLabel:"Pharmaceuticals example",
  title:"Sourcing from a Kenyan grower group",
  asker:"Production planning",askerShort:"PP",
  request:"We need 8 tonnes of a dried agricultural ingredient in Chicago in 58 days. It has to be traceable to the grower group, with a lot-specific certificate of analysis. Can you commit?",
  need:d=>"8 tonnes of a dried agricultural ingredient, needed in "+(58-d)+" days",
  due:58,scale:80,
  thought0:"I’ll check which supplier can deliver on time and has the records we need.",
  question:"Can we count on this supply for our next production run?",
  sources:[["Procurement system","Purchase specification, quantity and required arrival date"],["Supplier records","Supplier offers and grower-group origin records"],["Logistics and quality","Carrier schedule and sample log. The lot certificate is still missing."]],
  answer:"The grower group can likely deliver on time, but its signed lab report is still missing.",
  offers:[
   {name:"Export trader",sub:"Stock on a later vessel",arrive:71,tone:"bad",verdict:"Too late",marks:[["bad","13 days too late"],["ok","Grower origin on file"],["ok","Certificate of analysis on file"]]},
   {name:"Spot-market broker",sub:"Stock already in the U.S.",arrive:10,tone:"bad",verdict:"Source unknown",marks:[["ok","In time"],["bad","Grower origin missing"],["ok","Certificate of analysis on file"]]},
   {name:"Grower group, Kenya",sub:"One lot, scheduled to sail",arrive:49,tone:"warn",verdict:"Awaiting lab report",pick:true,marks:[["ok","Estimated nine days before the deadline"],["ok","Grower origin on file"],["warn","Certificate of analysis missing"]]}
  ],
  meet:"Review the supplier’s records",
  stops:[
   {id:"port",name:"Port agent",where:"Mombasa, Kenya",holds:"Holds the shipment record",cut:"cut-ag-port",k:1,
    place:"Mombasa, Kenya · Export terminal",img:"ag-port",record:"Shipment record",status:["ok","Booked"],
    rows:[["Cargo","8 tonnes of a dried agricultural ingredient"],["Sails","In 6 days"],["Estimated arrival in Chicago","In 49 days"],["Carries","One lot from the grower group"]],
    thought:"The shipment is booked. Now I want to see the lot inside it.",next:"Open the processor record"},
   {id:"collect",name:"Processor",where:"Processing facility, Kenya",holds:"Holds the intake and processing record",cut:"cut-ag-collect",k:1.1,
    place:"Kenya · Packing facility",img:"ag-collect",record:"Intake and processing record",status:["ok","Complete"],
    rows:[["Received","Dried crop from the grower group"],["Processed","Cleaned, graded and packed for export"],["Packed net weight","320 bags of 25 kg"],["Went into","This shipment"]],
    thought:"So I know who handled it and what went in. Where was it grown?",next:"See who grew it"},
   {id:"farm",name:"Grower",where:"Grower group, Kenya",holds:"Holds the collection record",cut:"cut-ag-farm",k:.98,dx:2,
    place:"Kenya · Farm",img:"ag-farm",record:"Harvest record",status:["ok","Complete"],
    rows:[["Grown by","A grower in the group"],["Source","Farm and grower group on file"],["Collected","5 weeks ago"],["Delivered to","The processor"]],
    thought:"The processor’s intake record takes me back to the grower who supplied the lot.",next:"Open the quality record"},
   {id:"lab",name:"Lab analyst",where:"Quality laboratory, Kenya",holds:"Holds the certificate of analysis",cut:"cut-ag-lab",k:.9,dx:3,gap:true,
    place:"Kenya · Quality laboratory",img:"ag-lab",record:"Certificate of analysis for this lot",status:["warn","Not signed yet"],
    rows:[["Sample","Received and logged"],["Result","Pending"],["Signed report","Not on file","missing"]],
    thought:"The sample is logged, but there is no signed result. I can’t commit on this yet."}
  ],
  decideLead:"The lot is traced to the grower group. The only thing missing is the signed certificate of analysis, and the ship sails in 6 days.",
  choices:[
   {id:"ask",suggested:true,title:"Approve and send the certificate request",sub:"The lot stays on hold until it arrives.",tone:"ok",arrive:49,
    effect:"Claire requests the certificate.",more:"If the certificate is accepted before the vessel cutoff, the current schedule leaves nine days of margin."},
   {id:"hold",title:"Leave it on hold",sub:"Ask nobody and wait.",tone:"warn",arrive:49,
    effect:"Nobody is asked for the report.",more:"The lot stays on hold, and the ship sails in 6 days without it. Planning still has no answer."},
   {id:"switch",title:"Switch to the export trader",sub:"Paperwork complete, later vessel.",tone:"bad",arrive:71,
    effect:"The export trader has the paperwork, but its shipment arrives too late.",more:"It arrives 13 days after production needs it."}
  ],
  ask:{to:"Quality laboratory, Kenya",toShort:"QL",body:"Please send the signed certificate for this lot. The ship sails in 6 days.",
   note:"The lot stays on hold. Nothing moves until the report is in.",
   record:"Certificate of analysis for this lot",status:["ok","Signed"],
   rows:[["Signed report","On file","good"],["Covers","This lot"],["Result","Meets the buyer’s requirement"],["Accepted by","Claire’s quality team"]],
   thought:"It covers the right lot, and my quality team has accepted it. Now I can answer."},
  done:{title:"Claire commits the order.",reply:"Yes. 8 tonnes, estimated nine days before the deadline. Grower origin and the accepted certificate are on file.",
   checks:["In time","Grower origin on file","Certificate of analysis on file"],
   seen:"Claire can trace the shipment back to the grower and see which lab report cleared the lot."}
 },
 pharma:{
  other:"ag",otherLabel:"Agriculture example",
  title:"Checking a batch for U.S. distribution",
  asker:"U.S. distribution",askerShort:"US",
  request:"We need 40,000 packs of these tablets at the distribution centre in 21 days. The ingredient source has to be on record, and the batch needs its authorized release. Can the order move?",
  need:d=>"40,000 packs of tablets, needed in "+(21-d)+" days",
  due:21,scale:34,
  thought0:"I have three offers on the table. I need to know which batch our quality team can accept.",
  question:"Can we count on this supply for our next production run?",
  sources:[["Procurement system","Purchase specification and distribution deadline"],["Manufacturer records","Batch dossier and active-ingredient supplier records"],["Cargo and quality","Cargo schedule and certificate of analysis. Authorized release is still missing."]],
  answer:"One supplier can likely deliver on time, but its batch release is still missing.",
  offers:[
   {name:"Second-source manufacturer",sub:"Next production slot",arrive:31,tone:"bad",verdict:"Too late",marks:[["bad","10 days too late"],["ok","Ingredient traced to its source"],["ok","Authorized release on file"]]},
   {name:"Wholesale broker",sub:"Stock in a bonded warehouse",arrive:5,tone:"bad",verdict:"Source unknown",marks:[["ok","In time"],["bad","Cannot show the ingredient source"],["ok","Authorized release on file"]]},
   {name:"Contract manufacturer",sub:"One batch, scheduled for air cargo",arrive:12,tone:"warn",verdict:"Awaiting batch release",pick:true,marks:[["ok","Estimated nine days before the deadline"],["ok","Ingredient traced to its source"],["warn","Authorized release not on file yet"]]}
  ],
  meet:"Review the supplier’s records",
  stops:[
   {id:"cargo",name:"Cargo handlers",where:"Air-cargo terminal",holds:"Hold the cargo record",cut:"cut-ph-cargo",k:.96,
    place:"Air-cargo terminal · Export handoff",img:"ph-cargo",record:"Cargo record",status:["ok","Booked"],
    rows:[["Cargo","40,000 packs of finished tablets"],["Flight","Leaves in 4 days"],["Estimated arrival at the centre","In 12 days"],["Carries","One finished batch"]],
    thought:"Our distribution team needs to know if this can move. I’ll look at the batch on the cargo record.",next:"See who made the batch"},
   {id:"plant",name:"Line operator",where:"Finished-product facility",holds:"Holds the batch record",cut:"cut-ph-plant",k:1.04,
    place:"Finished-product facility · Packaging line",img:"ph-plant",record:"Batch record",status:["ok","Complete"],
    rows:[["Made and packed at","This facility"],["Manufacturing record","On file"],["Packaging record","On file"],["Quality dossier","Attached"]],
    thought:"I can see which facility made it and what evidence is attached. Where did the active ingredient come from?",next:"See who supplied the ingredient"},
   {id:"supplier",name:"Ingredient supplier",where:"Production site",holds:"Holds the input record",cut:"cut-ph-supplier",k:1.06,
    place:"Ingredient supplier · Production site",img:"ph-supplier",record:"Input record",status:["ok","Complete"],
    rows:[["Active ingredient","One source lot"],["Supplier","Qualified"],["Production site","Declared and on file"],["Received by","The manufacturer"]],
    thought:"The input receipt names the source lot, the supplier and the site. That part holds up.",next:"Now see the batch release"},
   {id:"lab",name:"Quality analyst",where:"Manufacturer’s quality laboratory",holds:"Holds the batch release",cut:"cut-ph-lab",k:.9,dx:3,gap:true,
    place:"Manufacturer · Quality laboratory",img:"ph-lab",record:"Release for this batch",status:["warn","Not on file yet"],
    rows:[["Certificate of analysis","On file"],["Authorized release","Not on file","missing"]],
    thought:"The testing record is there, but the manufacturer’s quality team has not signed the release. This batch can’t move yet."}
  ],
  decideLead:"The batch is traced to its ingredient source. The only thing missing is the authorized release, and the flight leaves in 4 days.",
  choices:[
   {id:"ask",suggested:true,title:"Approve and send the release request",sub:"The batch stays on hold until it arrives.",tone:"ok",arrive:12,
    effect:"Claire requests the authorized release.",more:"If the release is on file before the cargo cutoff, the current schedule leaves nine days of margin."},
   {id:"hold",title:"Leave it on hold",sub:"Ask nobody and wait.",tone:"warn",arrive:12,
    effect:"Nobody is asked for the release.",more:"The batch stays on hold, and the flight leaves in 4 days without it. Distribution still has no answer."},
   {id:"switch",title:"Switch to the second-source manufacturer",sub:"Release on file, later production slot.",tone:"bad",arrive:31,
    effect:"The release is on file, but the tablets are late.",more:"They arrive 10 days after distribution needs them."}
  ],
  ask:{to:"Manufacturer’s quality team",toShort:"QT",body:"Please send the authorized release for this batch. The flight leaves in 4 days.",
   note:"The batch stays on hold. Nothing moves until the release is in.",
   record:"Release for this batch",status:["ok","On file"],
   rows:[["Authorized release","On file","good"],["Covers","This batch"],["Signed by","The approving quality role"],["Next","Our purchasing checks"]],
   thought:"The release covers this batch and names who approved it. I can move the order forward."},
  done:{title:"Claire moves the order forward.",reply:"Yes. The authorized release is on file, so the batch goes to our next purchasing check. The current estimate is nine days before the deadline.",
   checks:["In time","Ingredient traced to its source","Authorized release on file"],
   seen:"She saw the cargo terminal, the manufacturer, the ingredient supplier and the quality lab without leaving her desk."}
 }
};
const CLAIRE={id:"claire",name:"Claire Bennett",where:"Sourcing manager, Chicago",cut:"cut-claire",k:1};

const ICON={
 ok:'<svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="10" fill="currentColor"/><path d="M5.6 10.4l3 3 5.8-6.4" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
 bad:'<svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="10" fill="currentColor"/><path d="M6.6 6.6l6.8 6.8M13.4 6.6l-6.8 6.8" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"/></svg>',
 warn:'<svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="10" fill="currentColor"/><path d="M10 5v6" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/><circle cx="10" cy="14.5" r="1.3" fill="#fff"/></svg>',
 arrow:'<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10h11M11 5.5l4.5 4.5-4.5 4.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>'
};
const SAID={ok:"Yes: ",bad:"No: ",warn:"Missing: "};

const calm=matchMedia("(prefers-reduced-motion: reduce)").matches;
const $=id=>document.getElementById(id);
const stage=$("stage"),line=$("line"),panel=$("panel");
const inlineGuide=location.pathname==="/walkthrough/embed"&&window.parent!==window;
if(inlineGuide)document.body.classList.add("inline-guide");
function closeInlineGuide(){parent.postMessage("moedim-guide-close",location.origin);}
function h(tag,attrs,...kids){
 const el=document.createElement(tag);
 for(const [k,v] of Object.entries(attrs||{})){
  if(v==null||v===false)continue;
  if(k==="class")el.className=v;
  else if(k.startsWith("on"))el.addEventListener(k.slice(2),v);
  else if(k==="style")el.style.cssText=v;
  else el.setAttribute(k,v===true?"":v);
 }
 for(const kid of kids.flat(Infinity)){if(kid==null||kid===false)continue;el.append(kid.nodeType?kid:document.createTextNode(kid));}
 return el;
}
function icon(name,cls){const s=h("span",{class:"ico "+(cls||name)});s.innerHTML=ICON[name];return s;}
const pill=(tone,text,pop)=>h("span",{class:"pill "+tone+(pop?" pop":"")},text);
const button=(label,cls,fn)=>h("button",{type:"button",class:"btn "+cls,onclick:fn},label,icon("arrow","arrow"));
const thought=(text,delay)=>h("div",{class:"thought rise",style:delay?"--d:"+delay:null},h("img",{src:IMG.face,alt:""}),h("p",null,h("span",{class:"who-says"},"Claire"),text));
const rows=list=>h("dl",{class:"rows"},list.map(([k,v,cls])=>[h("dt",null,k),h("dd",{class:cls||null},v)]));
const message=(badge,from,when,...kids)=>h("div",{class:"msg rise"},h("div",{class:"msg-head"},h("span",{class:"badge"},badge),h("strong",null,from),h("span",{class:"when"},when)),kids);
const shot=c=>h("div",{class:"pshot"},h("img",{src:IMG[c.img],alt:c.place}),h("span",{class:"place"},c.place));
function timeline(tone,arrive){
 const pct=n=>Math.min(100,n/S.scale*100)+"%";
 return h("div",{class:"tl tone-"+tone,"aria-hidden":"true"},h("span",{class:"tl-track"}),h("span",{class:"tl-fill",style:"width:"+pct(arrive)}),
  h("span",{class:"tl-due",style:"left:"+pct(S.due)}),h("span",{class:"tl-dot",style:"left:"+pct(arrive)}));
}

let sector="ag",S,cast=[],people=[],front=0,busy=false,st,timers=[];
let steps=[],stepIndex=-1;
const later=(fn,ms)=>{const t=setTimeout(fn,calm?0:ms);timers.push(t);return t;};
function type(el,text,speed,done){
 el.setAttribute("aria-label",text);
 if(calm){el.textContent=text;done?.();return;}
 let i=0;el.textContent="";el.classList.add("typing");
 (function tick(){
  i++;el.textContent=text.slice(0,i);
  if(i<text.length)timers.push(setTimeout(tick,speed));
  else{el.classList.remove("typing");done?.();}
 })();
}

/* The line of people. Slot 0 is the person in front. */
function buildLine(){
 people=cast.map((c,i)=>h("div",{class:"person arriving","data-slot":i,style:"--k:"+c.k+(c.dx?";--dx:"+c.dx+"%":"")},
  h("img",{src:IMG[c.cut],alt:"",draggable:"false"}),h("span",{class:"flag"})));
 line.replaceChildren(...people);
 stage.classList.add("walking");
 people.forEach((el,i)=>later(()=>el.classList.remove("arriving"),90+i*120));
 later(()=>stage.classList.remove("walking"),1400);
}
function walkTo(to,then){
 if(busy)return;
 if(to===front){then?.();return;}
 const n=cast.length,from=front,ahead=(to-from+n)%n,forward=ahead<=n/2;
 busy=true;front=to;stage.classList.add("walking");
 people.forEach((el,i)=>{
  const was=(i-from+n)%n,now=(i-to+n)%n;
  const wraps=forward?now>was:now<was;
  if(!wraps){el.dataset.slot=now;return;}
  /* Someone leaving the front walks off and rejoins the back; going backwards is the reverse. */
  const [out,back]=forward?["gone","arriving"]:["arriving","gone"];
  el.classList.add(out);
  later(()=>{
   el.classList.add("jump");el.dataset.slot=now;el.classList.add(back);el.classList.remove(out);
   void el.offsetWidth;
   el.classList.remove("jump");el.classList.remove(back);
  },480);
 });
 renderWho();
 later(()=>{stage.classList.remove("walking");busy=false;renderLine();then?.();},1020);
}
function renderLine(){
 cast.forEach((c,i)=>{
  const el=people[i],flag=el.lastChild;
  const mark=c.id==="claire"?(st.done?"ok":null):c.gap?(st.lab==="arrived"?"ok":st.asked||st.opened.has(c.id)?"warn":null):st.opened.has(c.id)?"ok":null;
  if(flag.dataset.mark!==String(mark)){flag.dataset.mark=String(mark);flag.replaceChildren(...(mark?[icon(mark)]:[]));flag.classList.toggle("on",!!mark);}
 });
}
function renderWho(){
 const c=cast[front],who=$("who"),isClaire=c.id==="claire";
 const label=stepIndex>=0&&steps[stepIndex].front===front?"Resume walkthrough":isClaire?"Start walkthrough":"See the record";
 who.replaceChildren(
  h("p",{class:"identity"},h("strong",null,c.name),h("span",null,c.where)),
  ...(!st.touched?[h("p",{class:"start-guide"},"Follow Claire from the first question through the delivery record.")]:[]),
  h("button",{type:"button",class:"btn dark",id:"open",onclick:()=>{if(stepIndex>=0&&steps[stepIndex].front===front)restoreStep(stepIndex);else openPanel();}},label));
 $("title").textContent=st.done?S.done.title:S.title;
 $("day").textContent=st.day?"Wednesday morning":"Tuesday morning";
 $("need").textContent=S.need(st.day);
 $("restart").hidden=!st.touched;
}

/* The panel: what the person in front holds. */
function copyStepState(state){
 return {...state,opened:new Set(state.opened),tried:new Set(state.tried)};
}

function showStep(view,wide=false){
 steps.splice(stepIndex+1);
 steps.push({view,wide,front,state:copyStepState(st)});
 stepIndex=steps.length-1;
 renderWho();
 renderStep(view,wide);
}

function restoreStep(index){
 if(index<0||index>=steps.length)return;
 timers.forEach(clearTimeout);timers=[];busy=false;
 const step=steps[index];
 stepIndex=index;front=step.front;st=copyStepState(step.state);
 $("skip").classList.remove("on");
 buildLine();
 people.forEach((el,i)=>{el.dataset.slot=(i-front+people.length)%people.length;el.classList.remove("arriving");});
 stage.classList.remove("walking");
 renderLine();renderWho();
 stage.dataset.panel="open";
 renderStep(step.view,step.wide);
}

const stageForward=$("stage-forward");

function advanceExample(){
 const action=panel.querySelector(".guided-action");
 if(action&&!action.disabled&&!stageForward.disabled)action.click();
}
stageForward.addEventListener("click",advanceExample);

let playingExample=false, playbackTimer;
function stopPlayback(){
 playingExample=false;
 clearTimeout(playbackTimer);
 const toggle=panel.querySelector(".play-example");
 if(toggle)toggle.textContent="Play the full example";
}
function queuePlayback(){
 clearTimeout(playbackTimer);
 const action=panel.querySelector(".guided-action");
 if(playingExample&&action&&!action.disabled){
  playbackTimer=setTimeout(advanceExample,4500);
 }
}
function togglePlayback(event){
 if(playingExample){stopPlayback();return;}
 playingExample=true;
 event.currentTarget.textContent="Pause example";
 queuePlayback();
}
panel.addEventListener("click",event=>{
 const control=event.target.closest("button,a");
 if(event.isTrusted&&control&&!control.matches(".play-example,.mobile-forward"))stopPlayback();
},{capture:true});

function renderStep(view,wide){
 const nodes=view();
 panel.classList.toggle("wide",!!wide);
 panel.replaceChildren(h("button",{type:"button",class:"close","aria-label":"Close",onclick:()=>{closePanel();const o=$("open");o?.focus();}},"×"),h("div",{class:"body"},nodes));
 panel.scrollTop=0;
 setPanelMode();
 const person=cast[front];
 const identity=h("div",{class:"panel-person"},
  h("img",{src:IMG[person.cut],alt:""}),h("div",null,h("strong",null,person.name),h("div",null,person.where)));
 panel.querySelector(".body").prepend(identity);
 const dismiss=panel.querySelector(".close");
 if(inlineGuide)dismiss.remove();
 const nextAction=view===deliveryView?null:panel.querySelector("button.ask, .cta button.primary, .row button.primary, [data-continue]");
 const stepNav=h("nav",{class:"step-nav","aria-label":"Walkthrough steps"},
  h("button",{type:"button",class:"btn",disabled:stepIndex===0,onclick:()=>restoreStep(stepIndex-1)},"← Back"),
  inlineGuide?h("button",{type:"button",class:"link step-home",onclick:closeInlineGuide},"Close example"):h("a",{class:"step-home",href:"/","aria-label":"MoedimAI home"},"Home"),
  inlineGuide?null:dismiss);
 if(!nextAction)stopPlayback();
 stageForward.hidden=!nextAction;
 stageForward.disabled=false;
 const mobileForward=nextAction?h("button",{type:"button",class:"btn mobile-forward",onclick:advanceExample},"Forward →"):null;
 if(mobileForward)stepNav.append(mobileForward);
 const controls=h("div",{class:"guided-controls"},stepNav);
 if(nextAction)stepNav.append(h("button",{type:"button",class:"play-example",onclick:togglePlayback},playingExample?"Pause example":"Play the full example"));
 panel.prepend(controls);
 if(nextAction){
  const previousGroup=nextAction.parentElement;
  nextAction.classList.add("guided-action");
  nextAction.addEventListener("click",event=>{
   clearTimeout(playbackTimer);
   stageForward.disabled=true;
   mobileForward.disabled=true;
   if(stepIndex===steps.length-1)return;
   event.stopImmediatePropagation();
   restoreStep(stepIndex+1);
  },{capture:true});
  controls.append(h("div",{class:"guided-next"},nextAction));
  if(!previousGroup.childElementCount)previousGroup.remove();
 }
 queuePlayback();
 const title=panel.querySelector("h2");
 if(title){title.tabIndex=-1;title.focus({preventScroll:true});}
}
function openPanel(){
 if(busy)return;
 const c=cast[front];
 st.touched=true;
 if(c.id!=="claire")st.opened.add(c.id);
 stage.dataset.panel="open";
 if(c.id!=="claire")showStep(()=>c.gap?labView(c):stopView(c,cast.indexOf(c)));
 else if(st.done)showStep(doneView);
 else if(st.asked)showStep(()=>answerView(false),true);
 else showStep(requestView);
 renderLine();renderWho();
}
function closePanel(){stopPlayback();stageForward.hidden=true;stage.dataset.panel="closed";panel.removeAttribute("aria-modal");panel.removeAttribute("role");}
function setPanelMode(){if(matchMedia("(max-width:760px)").matches){panel.setAttribute("role","dialog");panel.setAttribute("aria-modal","true");}}

function requestView(){
 const text=h("span",{class:"ask-text"},"Ask MoedimAI");
 const ask=h("button",{type:"button",class:"ask","aria-label":"Ask MoedimAI: "+S.question,onclick(){
  ask.disabled=true;text.classList.add("typed");
  type(text,S.question,15,()=>later(()=>{st.asked=true;renderLine();renderWho();if(cast[front]===CLAIRE&&stage.dataset.panel==="open")showStep(()=>answerView(true),true);},520));
 }},text,h("span",{class:"ask-go"},icon("arrow")));
 return [h("p",{class:"eyebrow"},"The request"),h("h2",null,"A request lands on Claire’s desk."),
  message(S.askerShort,S.asker,"8:47 am",h("p",null,S.request)),thought(S.thought0,".3s"),
  h("p",{class:"lead"},"Claire’s approved assistant can request relevant records from MoedimAI through MCP. This example uses sample connections."),
  h("div",{class:"rise",style:"--d:.6s"},ask)];
}
function answerView(play){
 const d=n=>play?"--d:"+n+"s":null;
 const reading=h("details",{class:"mcp-sources"},
  h("summary",null,"Sample MCP retrieval · 3 sources"),
  h("p",{class:"lead"},"The assistant asked MoedimAI for the evidence Claire is permitted to see."),
  h("dl",null,S.sources.map(([source,record])=>h("div",null,h("dt",null,source),h("dd",null,record)))));
 return [h("p",{class:"eyebrow"},"MoedimAI’s answer"),h("p",{class:"bubble"},S.question),
  h("h2",{class:play?"rise":null,style:d(1.4)},S.answer),
  reading,
  h("div",{class:"offers"},[...S.offers].sort((a,b)=>Number(Boolean(b.pick))-Number(Boolean(a.pick))).map((o,i)=>h("article",{class:"offer"+(play?" rise":"")+(o.pick?" pick":""),style:d(1.65+i*.2)},
   h("h3",null,o.name,h("span",{class:"sub"},o.sub)),pill(o.tone,o.verdict),
   timeline(o.arrive>S.due?"bad":"ok",o.arrive),
   h("ul",{class:"marks"},o.marks.map(([tone,label])=>h("li",null,icon(tone),h("span",null,h("span",{class:"sr"},SAID[tone]),label))))))),
  h("div",{class:"cta"+(play?" rise":""),style:d(2.4)},button(S.meet,"primary wide",()=>walkTo(1,openPanel)))];
}
function stopView(c,i){
 return [shot(c),h("div",{class:"record-head"},h("h2",null,c.record),pill(c.status[0],c.status[1])),rows(c.rows),thought(c.thought,".15s"),
  h("div",{class:"cta"},button(c.next,"primary wide",()=>walkTo(i+1,openPanel)))];
}
function labView(c){
 const a=S.ask;
 if(st.lab==="arrived")return [shot(c),h("div",{class:"record-head"},h("h2",null,a.record),pill(a.status[0],a.status[1],true)),rows(a.rows),thought(a.thought,".15s"),
  h("div",{class:"cta"},button("Back to Claire","primary wide",()=>walkTo(0,()=>{stage.dataset.panel="open";showStep(confirmationView);})))];
 if(st.lab==="sent"){
  const sent=h("p",{class:"sent"},"Sending");
  later(()=>sent.replaceChildren(icon("ok"),"Sent Tuesday, 9:12 am"),850);
  return [shot(c),h("p",{class:"eyebrow"},"The request"),h("h2",null,"Claire sends the request."),
   message(a.toShort,"To: "+a.to,"9:12 am",h("p",null,a.body),sent),h("p",{class:"lead"},a.note),
   h("div",{class:"cta"},button("Go to Wednesday morning","primary wide",()=>{
    const land=()=>{st.lab="arrived";st.day=1;renderLine();renderWho();if(cast[front]===c&&stage.dataset.panel==="open")showStep(()=>labView(c));};
    if(calm){land();return;}
    $("skip").classList.add("on");later(land,520);later(()=>$("skip").classList.remove("on"),1350);
   }))];
 }
 if(st.lab==="decide"){
  const pct=n=>n/S.scale*100+"%";
  const tl=timeline("warn",S.choices[0].arrive),effect=h("p",{class:"effect",role:"status"});
  let kept=null;
  const show=ch=>{
   const tone=ch?ch.tone:"warn",at=ch?ch.arrive:S.choices[0].arrive;
   tl.className="tl tone-"+tone;effect.className="effect tone-"+tone;
   tl.children[1].style.width=pct(at);tl.children[3].style.left=pct(at);
   effect.replaceChildren(...(ch?[ch.effect,h("span",null,ch.more)]:["Choose one to see what it does to the date."]));
  };
  show(null);
  return [h("p",{class:"eyebrow"},"Her call"),h("h2",null,"What should Claire do?"),h("p",{class:"lead"},S.decideLead),
   h("p",{class:"choice-guide"},"Request the missing record to continue, or try the other options below to see what would happen."),
   h("div",{class:"choices"},S.choices.map(ch=>{
    const b=h("button",{type:"button","data-continue":ch.id==="ask"?true:null,class:"choice"+(st.tried.has(ch.id)?" tried":""),
     onmouseenter:()=>show(ch),onfocus:()=>show(ch),onmouseleave:()=>show(kept),onblur:()=>show(kept),
     onclick(){
      if(ch.id==="ask"){st.lab="sent";showStep(()=>labView(c));return;}
      st.tried.add(ch.id);b.classList.add("tried");kept=ch;show(ch);
     }},h("strong",null,ch.title),h("span",{class:"sub"},ch.sub));
    return b;
   })),
   h("div",null,tl,h("p",{class:"tl-key"},h("span",null,"Today"),h("span",null,"Line: the day it is needed"))),effect];
 }
 return [shot(c),h("div",{class:"record-head"},h("h2",null,c.record),pill(c.status[0],c.status[1])),rows(c.rows),thought(c.thought,".15s"),
  h("div",{class:"cta"},button("Decide what to do","primary wide",()=>{st.lab="decide";showStep(()=>labView(c));}))];
}
function confirmationView(){
 const action=sector==="ag"?"Confirm the sourcing decision":"Advance to purchasing checks";
 return [h("p",{class:"eyebrow"},"Claire decides"),h("h2",null,"The missing evidence is on file."),
  h("p",{class:"lead"},sector==="ag"?"Claire’s quality team accepted the certificate for this lot. She can now confirm her sourcing decision.":"The batch release covers this order. Claire can now advance it to the distributor’s next purchasing check."),
  h("div",{class:"cta"},button(action,"primary wide",()=>{st.done=true;renderWho();showStep(doneView);}))];
}
function doneView(){
 const d=S.done,reply=h("p"),checks=h("ul",{class:"checks"});
 const tick=(text,pop)=>h("li",{class:pop?"pop":null},icon("ok"),text);
 if(st.replied){reply.textContent=d.reply;d.checks.forEach(text=>checks.append(tick(text)));}
 else{st.replied=true;later(()=>type(reply,d.reply,14,()=>d.checks.forEach((text,i)=>later(()=>checks.append(tick(text,true)),150+i*260))),450);}
 return [h("p",{class:"eyebrow"},"Her answer"),h("h2",null,d.title),message(S.askerShort,"To: "+S.asker,"8:52 am",reply),checks,h("p",{class:"lead"},d.seen),
  h("div",{class:"row"},button("See the delivery outcome","primary",()=>showStep(deliveryView)),button(S.otherLabel,"",()=>start(S.other)),h("button",{type:"button",class:"btn",onclick:()=>start(sector)},"Start again"))];
}

function deliveryView(){
 const agriculture=sector==="ag";
 return [h("p",{class:"eyebrow"},"After the award"),h("h2",null,"Delivery record"),
  h("p",{class:"lead"},agriculture?"The receiving team matched the delivery to Claire’s approved lot and the accepted certificate.":"After the distributor completed its purchasing checks, receiving matched the delivery to the batch and the authorized release."),
  rows([["Quantity accepted",agriculture?"8 tonnes":"40,000 packs"],["Delivery timing","Received before the required date"],["Evidence on file",agriculture?"Goods receipt, lot record and accepted certificate of analysis":"Goods receipt, batch record and authorized release"]]),
  h("div",{class:"cta"},button(S.otherLabel,"primary wide",()=>start(S.other)))];
}
function start(which){
 steps=[];stepIndex=-1;
 timers.forEach(clearTimeout);timers=[];busy=false;
 sector=which;
 const url=new URL(location.href);
 url.searchParams.set("sector",sector);
 history.replaceState(history.state,"",url);
 $("return-to-examples").href=sector==="pharma"?"/?example=pharma#see-an-example":"/#see-an-example";
 S=STORY[sector];cast=[CLAIRE,...S.stops];front=0;
 st={asked:false,opened:new Set(),tried:new Set(),lab:"open",done:false,replied:false,day:0,touched:false};
 $("skip").classList.remove("on");closePanel();
 document.querySelectorAll("[data-sector]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.sector===sector)));
 $("title").textContent=S.title;
 $("opening-question").textContent=S.question;
 buildLine();renderLine();renderWho();
 if(inlineGuide)openPanel();
}
$("restart").onclick=()=>start(sector);
document.querySelectorAll("[data-sector]").forEach(b=>b.onclick=()=>start(b.dataset.sector));
document.addEventListener("keydown",e=>{
 if(stage.dataset.panel!=="open")return;
 if(e.key==="Escape"){
  if(inlineGuide)closeInlineGuide();
  else{closePanel();$("open")?.focus();}
  return;
 }
 if(e.key!=="Tab"||!matchMedia("(max-width:760px)").matches)return;
 const controls=[...panel.querySelectorAll("button:not([disabled]),a[href]")].filter(el=>el.getClientRects().length);
 if(!controls.length)return;
 const first=controls[0],last=controls[controls.length-1],active=document.activeElement;
 if(!panel.contains(active)||(e.shiftKey&&active===first)||(!e.shiftKey&&active===last)){
  e.preventDefault();(e.shiftKey?last:first).focus();
 }
});
start(new URLSearchParams(location.search).get("sector")==="pharma"?"pharma":"ag");
