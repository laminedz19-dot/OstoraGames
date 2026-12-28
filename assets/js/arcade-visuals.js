(function(){
"use strict";
const ns="http://www.w3.org/2000/svg";
function svg(kind,label){
 const s=document.createElementNS(ns,"svg");s.setAttribute("viewBox","0 0 120 100");s.setAttribute("role","img");s.setAttribute("aria-label",label);s.classList.add("arcade-svg");
 const add=(tag,attrs)=>{const n=document.createElementNS(ns,tag);Object.keys(attrs).forEach(k=>n.setAttribute(k,attrs[k]));s.append(n);return n};
 if(kind==="ball"){
  add("circle",{cx:60,cy:50,r:39,fill:"#fff",stroke:"#17264a","stroke-width":5});
  add("path",{d:"M60 30 75 41 69 59 51 59 45 41Z",fill:"#202b52"});
  add("path",{d:"M60 11 60 30 M97 39 75 41 M83 82 69 59 M37 82 51 59 M23 39 45 41",stroke:"#202b52","stroke-width":4,"stroke-linecap":"round",fill:"none"});
  add("path",{d:"M30 20 Q60 -2 90 20",stroke:"#65e6c2","stroke-width":5,fill:"none","stroke-linecap":"round"});
 }else if(kind==="pad"){
  add("path",{d:"M25 33 Q18 33 14 48 L8 70 Q5 87 20 87 Q29 87 39 73 L81 73 Q91 87 101 87 Q115 87 111 70 L106 48 Q102 33 94 33Z",fill:"#7b72ef",stroke:"#202b52","stroke-width":5});
  add("path",{d:"M32 45 V65 M21 55 H43",stroke:"#fff","stroke-width":7,"stroke-linecap":"round"});
  add("circle",{cx:83,cy:49,r:6,fill:"#ffcf70"});add("circle",{cx:96,cy:62,r:6,fill:"#65e6c2"});
  add("path",{d:"M57 40 Q70 20 83 39",stroke:"#ff8b9d","stroke-width":6,fill:"none","stroke-linecap":"round"});
 }else{
  add("rect",{x:24,y:19,width:72,height:68,rx:19,fill:"#65e6c2",stroke:"#202b52","stroke-width":5});
  add("rect",{x:34,y:31,width:52,height:29,rx:10,fill:"#17264a"});
  add("circle",{cx:48,cy:45,r:5,fill:"#ffcf70"});add("circle",{cx:72,cy:45,r:5,fill:"#ffcf70"});
  add("path",{d:"M45 70 Q60 82 75 70",stroke:"#17264a","stroke-width":5,fill:"none","stroke-linecap":"round"});
  add("path",{d:"M24 42 10 30 M96 42 110 30",stroke:"#ff8b9d","stroke-width":6,fill:"none","stroke-linecap":"round"});
 }
 return s;
}
const kinds=["robot","ball","pad"],labels=["رفيق الرياضيات الكرتوني","كرة قدم","وحدة تحكم ألعاب إلكترونية"];
function decorateCard(card,i){
 if(card.querySelector(".activity-sticker"))return;
 const sticker=document.createElement("span");sticker.className="activity-sticker";sticker.append(svg(kinds[i%3],labels[i%3]));card.append(sticker);
}
const hero=document.querySelector(".hero-art");
if(hero&&!hero.querySelector(".arcade-heroes")){
 const group=document.createElement("div");group.className="arcade-heroes";
 ["robot","ball","pad"].forEach((kind,i)=>{const item=document.createElement("span");item.className="arcade-hero arcade-hero-"+i;item.append(svg(kind,labels[i]));group.append(item)});
 hero.append(group);
}
const panel=document.querySelector(".game-panel");
if(panel&&!panel.querySelector(".arcade-banner")){
 const banner=document.createElement("div");banner.className="arcade-banner";
 const copy=document.createElement("div");copy.innerHTML="<strong>مغامرة الأبطال!</strong><span>فكّر، سجّل النقاط، وتقدّم نحو الفوز.</span>";
 const mascot=document.createElement("span");mascot.className="arcade-banner-mascot";mascot.append(svg("robot","شخصية كرتونية تشجع اللاعب"));
 const ball=document.createElement("span");ball.className="arcade-banner-ball";ball.append(svg("ball","كرة قدم"));
 const pad=document.createElement("span");pad.className="arcade-banner-pad";pad.append(svg("pad","وحدة تحكم إلكترونية"));
 banner.append(copy,mascot,ball,pad);panel.prepend(banner);
}
const feedback=document.getElementById("feedback"),gamePanel=document.querySelector(".game-panel");
if(feedback&&gamePanel){
 const celebrate=()=>{
  const message=feedback.textContent||"";
  if(/إجابة صحيحة|أحسنت|انتهت الجولة/.test(message)){
   gamePanel.classList.remove("goal-scored");void gamePanel.offsetWidth;gamePanel.classList.add("goal-scored");
  }
 };
 new MutationObserver(celebrate).observe(feedback,{childList:true,characterData:true,subtree:true});
}
const list=document.getElementById("game-list");
if(list){
 const decorate=()=>list.querySelectorAll(".activity-card").forEach((card,i)=>decorateCard(card,i));
 decorate();
 new MutationObserver(decorate).observe(list,{childList:true});
}
})();