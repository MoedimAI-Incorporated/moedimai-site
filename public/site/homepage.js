const IMG={
 "cut-claire":"/site/sourcing/2aefd08feb6ce6f2.webp",
 "cut-ag-port":"/site/sourcing/0bb40014ad044ecd.webp","cut-ag-collect":"/site/sourcing/6713e378033f5a0f.webp","cut-ag-farm":"/site/sourcing/d2a07a3ebf1115a1.webp","cut-ag-lab":"/site/sourcing/5d51ddc7c6f367f8.webp",
 "cut-ph-cargo":"/site/sourcing/00b84706a397631e.webp","cut-ph-plant":"/site/sourcing/0e208644f35e6adb.webp","cut-ph-supplier":"/site/sourcing/ca95e3ce542af9cb.webp","cut-ph-lab":"/site/sourcing/489a8a62acf7d1db.webp"
};
/* All example wording lives here. Figures match the walkthrough's sample records. */
const CAST={
 ag:{
  go:"/walkthrough?sector=ag",
  people:[
   {name:"Claire Bennett",where:"Sourcing manager, Chicago",cut:"cut-claire",k:1,
    record:"Buyer’s specification",tone:"ok",state:"On file",detail:"8 tonnes of a dried agricultural ingredient, needed in 58 days."},
   {name:"Processor",where:"Processing facility, Kenya",cut:"cut-ag-collect",k:1,full:true,
    record:"Processor’s lot record",tone:"ok",state:"Complete",detail:"One lot from the grower group: 320 bags of 25 kg, cleaned, graded and packed."},
   {name:"Grower",where:"Grower group, Kenya",cut:"cut-ag-farm",k:1,full:true,
    record:"Field record",tone:"ok",state:"Complete",detail:"Harvested five weeks ago. Farm and grower records are on file."},
   {name:"Port agent",where:"Mombasa, Kenya",cut:"cut-ag-port",k:1,
    record:"Shipment status",tone:"ok",state:"Booked",detail:"Sails in 6 days. Estimated arrival in Chicago in 49 days."},
   {name:"Lab analyst",where:"Quality laboratory, Kenya",cut:"cut-ag-lab",k:1,full:true,
    record:"Lab evidence",tone:"warn",state:"Not signed yet",detail:"Sample received and logged. The signed certificate of analysis is not on file."}
  ],
  answer:{head:"Claire needs the signed quality record before she can commit.",
   supports:"The lot is traced to the grower group and is estimated to arrive nine days before the deadline.",
   missing:"The signed certificate of analysis for this lot.",
   acts:"The quality laboratory. Claire decides whether to send the request."}
 },
 pharma:{
  go:"/walkthrough?sector=pharma",
  people:[
   {name:"Claire Bennett",where:"Sourcing manager, Chicago",cut:"cut-claire",k:1,
    record:"Buyer’s specification",tone:"ok",state:"On file",detail:"40,000 packs of tablets, needed at the distribution centre in 21 days."},
   {name:"Line operator",where:"Finished-product facility",cut:"cut-ph-plant",k:1.04,
    record:"Manufacturer’s batch record",tone:"ok",state:"Complete",detail:"One finished batch. Manufacturing and packaging records on file."},
   {name:"Ingredient supplier",where:"Production site",cut:"cut-ph-supplier",k:1.06,
    record:"Source record",tone:"ok",state:"Complete",detail:"Active ingredient from one source lot. Qualification record and declared site on file."},
   {name:"Cargo handlers",where:"Air-cargo terminal",cut:"cut-ph-cargo",k:.96,
    record:"Shipment status",tone:"ok",state:"Booked",detail:"Flight leaves in 4 days. Estimated arrival at the centre in 12 days."},
   {name:"Quality analyst",where:"Manufacturer’s quality laboratory",cut:"cut-ph-lab",k:.9,dx:3,
    record:"Lab evidence",tone:"warn",state:"Release missing",detail:"Certificate of analysis on file. The authorized release is not on file."}
  ],
  answer:{head:"Claire needs the authorized batch release before she can move the order forward.",
   supports:"The batch is traced to its ingredient source and is estimated to arrive nine days before the deadline.",
   missing:"The manufacturer’s authorized release for this batch.",
   acts:"The manufacturer’s quality team. Claire decides whether to send the request."}
 }
};
const SVG={
 doc:'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" aria-hidden="true"><path d="M4 1.8h5.2L12.4 5v9.2H4z"/><path d="M9 1.8V5h3.2M6 8.2h4.4M6 10.8h4.4" stroke-linecap="round"/></svg>',
 ok:'<svg class="i-ok" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.5 8.4l3 3 6-6.4"/></svg>',
 warn:'<svg class="i-warn" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M8 3.6v5.2M8 12.2v.2"/></svg>'
};
const $=id=>document.getElementById(id);
function h(tag,attrs,...kids){
 const el=document.createElement(tag);
 for(const k in attrs||{}){const v=attrs[k];if(k==="html")el.innerHTML=v;else if(k.startsWith("on"))el[k]=v;else el.setAttribute(k,v);}
 kids.flat(Infinity).forEach(c=>c!=null&&el.append(c));
 return el;
}
const stage=$("stage"),line=$("line"),who=$("who"),rowsEl=$("rows"),answer=$("answer");
const calm=matchMedia("(prefers-reduced-motion: reduce)").matches;
let sector="ag",S,people=[],rows=[],front=0,busy=false,want=null,seen,flying,answered,timers=[],nextT=0;
const later=(fn,ms)=>{const t=setTimeout(fn,calm?0:ms);timers.push(t);return t;};

function buildLine(){
 people=S.people.map((c,i)=>h("button",{type:"button",class:"person arriving"+(c.full?" full":""),"data-slot":i,style:"--k:"+c.k+(c.dx?";--dx:"+c.dx+"%":""),
  "aria-label":c.name+", "+c.where+". Brings the "+c.record.toLowerCase()+".",onclick:e=>tap(i,e)},
  h("span",{class:"crop"},h("img",{src:IMG[c.cut],alt:"",draggable:"false"}))));
 line.replaceChildren(...people);
 stage.classList.add("walking");
 people.forEach((el,i)=>later(()=>el.classList.remove("arriving"),90+i*120));
 later(()=>stage.classList.remove("walking"),1400);
}
function buildRows(){
 rows=S.people.map((c,i)=>h("button",{type:"button",class:"row","data-state":"waiting",onclick:()=>goTo(i)},
  h("span",{class:"dot",html:SVG.ok+SVG.warn}),h("strong",null,c.record),h("span",{class:"state"},"Waiting"),
  h("span",{class:"from"},"From "+c.name+", "+c.where),h("span",{class:"detail"},c.detail)));
 rowsEl.replaceChildren(...rows.map(r=>h("li",null,r)));
}
function renderWho(){const c=S.people[front];who.replaceChildren(h("strong",null,c.name),h("span",null,c.where));}
function markRows(){rows.forEach((r,i)=>r.classList.toggle("on",i===front&&seen.has(i)));}
function fill(i){
 const c=S.people[i],r=rows[i];
 seen.add(i);r.dataset.state=c.tone;r.querySelector(".state").textContent=c.state;
 r.classList.remove("flash");void r.offsetWidth;r.classList.add("flash");
}
/* The record leaves the person's hands and lands in the shared record. */
function fly(i,done){
 flying.add(i);
 const c=S.people[i],card=h("div",{class:"fly",html:SVG.doc},h("span",null,c.record));
 stage.append(card);
 const sr=stage.getBoundingClientRect(),pr=people[i].getBoundingClientRect(),rr=rows[i].getBoundingClientRect();
 const x0=pr.left+pr.width/2-sr.left-card.offsetWidth/2,y0=pr.top+pr.height*.44-sr.top-card.offsetHeight/2;
 card.style.left=x0+"px";card.style.top=y0+"px";
 void card.offsetWidth;card.classList.add("show");
 later(()=>{card.classList.add("go");card.style.transform="translate("+(rr.left-sr.left+30-x0)+"px,"+(rr.top-sr.top+4-y0)+"px) scale(.86)";},700);
 later(()=>{card.remove();flying.delete(i);done();},1480);
}
function deliver(i){
 if(flying.has(i))return;
 const done=()=>{fill(i);markRows();next();};
 if(seen.has(i)){markRows();next();return;}
 if(calm){done();return;}
 fly(i,done);
}
function next(){
 clearTimeout(nextT);
 if(seen.size===S.people.length){if(!answered){answered=true;later(showAnswer,500);}return;}
 nextT=later(()=>{const n=S.people.findIndex((_,j)=>!seen.has(j));if(n===front)deliver(n);else walkTo(n);},1300);
}
function showAnswer(){
 const a=S.answer;
 $("a-head").textContent=a.head;$("a-supports").textContent=a.supports;$("a-missing").textContent=a.missing;$("a-acts").textContent=a.acts;
 $("a-go").href=S.go;answer.hidden=false;
}
function walkTo(to){
 if(busy){want=to;return;}
 if(to===front){deliver(front);return;}
 const n=S.people.length,from=front,ahead=(to-from+n)%n,forward=ahead<=n/2;
 busy=true;front=to;stage.classList.add("walking");
 people.forEach((el,i)=>{
  const was=(i-from+n)%n,now=(i-to+n)%n,wraps=forward?now>was:now<was;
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
 renderWho();markRows();
 later(()=>{
  stage.classList.remove("walking");busy=false;
  if(want!=null&&want!==front){const w=want;want=null;walkTo(w);return;}
  want=null;deliver(front);
 },1020);
}
function goTo(i){clearTimeout(nextT);walkTo(i);}
/* The cut-outs overlap, so a click goes to whoever's middle is nearest. The person in front hands over to the next. */
function tap(i,e){
 if(e&&e.detail){
  let best=Infinity;
  document.elementsFromPoint(e.clientX,e.clientY).forEach(el=>{
   const at=people.indexOf(el.closest(".person"));
   if(at<0)return;
   const r=people[at].getBoundingClientRect(),off=Math.abs(e.clientX-(r.left+r.width/2))/(r.width/2);
   if(off<best){best=off;i=at;}
  });
 }
 goTo(i===front?(front+1)%S.people.length:i);
}
function start(which,hold){
 timers.forEach(clearTimeout);timers=[];busy=false;want=null;
 sector=which;S=CAST[sector];$("open-walkthrough").href=S.go;front=0;seen=new Set();flying=new Set();answered=false;
 stage.querySelectorAll(".fly").forEach(el=>el.remove());
 document.querySelectorAll("[data-sector]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.sector===sector)));
 answer.hidden=true;
 buildLine();buildRows();renderWho();
 if(calm){S.people.forEach((_,i)=>fill(i));markRows();answered=true;showAnswer();return;}
 if(!hold)later(()=>deliver(0),1500);
}
document.querySelectorAll("[data-sector]").forEach(b=>b.onclick=()=>{
 started=true;
 const selected=b.dataset.sector;
 const url=new URL(location.href);
 if(selected==="pharma")url.searchParams.set("example","pharma");
 else url.searchParams.delete("example");
 history.replaceState(history.state,"",url);
 start(selected);
});
$("replay").onclick=()=>start(sector);

/* Stand still until the stage is on screen, then begin. */
let started=false;
start(new URLSearchParams(location.search).get("example")==="pharma"?"pharma":"ag",true);
if(!calm){
 const io=new IntersectionObserver(es=>{if(es.some(e=>e.isIntersecting)&&!started){started=true;io.disconnect();later(()=>deliver(0),900);}},{threshold:.4});
 io.observe(line.parentElement);
}

const guide = $("guided-example");
const guideContent = $("guide-content");
const closeGuide = $("close-guide");
let guideTrigger, guideFrame;

function dismissGuide(){
 guide.hidden=true;
 guideContent.replaceChildren();
 guideFrame=null;
 guideTrigger?.focus();
}

document.querySelectorAll("[data-open-guide]").forEach(link=>link.addEventListener("click",event=>{
 if(event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
 event.preventDefault();
 const sector=new URL(link.href).searchParams.get("sector")==="pharma"?"pharma":"ag";
 guideTrigger=link;
 guideFrame=document.createElement("iframe");
 guideFrame.title=sector==="pharma"?"Pharmaceuticals walkthrough":"Agriculture walkthrough";
 guideFrame.src="/walkthrough/embed?sector="+sector;
 guideContent.replaceChildren(guideFrame);
 guide.hidden=false;
 closeGuide.focus({preventScroll:true});
 guide.scrollIntoView({block:"start"});
}));
closeGuide.addEventListener("click",dismissGuide);
window.addEventListener("message",event=>{
 if(event.origin!==location.origin||!guideFrame||event.source!==guideFrame.contentWindow)return;
 if(event.data==="moedim-guide-close")dismissGuide();
});
