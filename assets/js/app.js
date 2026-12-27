(function(){
 "use strict";
 const levels=document.getElementById("level-grid");
 const resources=document.getElementById("resources");
 const resourceGrid=document.getElementById("resource-grid");
 const title=document.getElementById("resource-title");
 const eyebrow=document.getElementById("resource-eyebrow");
 function showLevels(){resources.classList.add("hidden");levels.classList.remove("hidden");document.getElementById("levels").scrollIntoView({behavior:"smooth"});}
 function showLevel(id){
   if(id!==1){alert("سيُضاف محتوى هذا المستوى في مرحلة لاحقة.");return;}
   levels.classList.add("hidden");resources.classList.remove("hidden");
   eyebrow.textContent="السنة الأولى متوسط";title.textContent="المقاطع التعليمية";
   resourceGrid.replaceChildren();
   window.OSTORA_CATALOG.forEach(item=>{
     const button=document.createElement("button");button.type="button";button.className="resource-card";
     const num=document.createElement("span");num.className="num";num.textContent=String(item.id).padStart(2,"0");
     const wrap=document.createElement("span");const h=document.createElement("h3");h.textContent=item.title;
     const p=document.createElement("p");p.textContent=item.topics.length+" موارد تعلمية مصنفة";
     wrap.append(h,p);button.append(num,wrap);button.addEventListener("click",()=>showTopics(item));resourceGrid.append(button);
   });
   resources.scrollIntoView({behavior:"smooth"});
 }
 function showTopics(item){
   resourceGrid.replaceChildren();
   eyebrow.textContent="السنة الأولى متوسط · المقطع "+item.id;
   title.textContent=item.title;
   if(item.id===1 || item.id===2){
     const launch=document.createElement("a");launch.className="primary-link";
     launch.href="games/segment-"+item.id+".html";
     launch.textContent="ابدأ الأنشطة الـ22 ←";resourceGrid.append(launch);
   }
   item.topics.forEach((topic,index)=>{
     const card=document.createElement("article");card.className="resource-card";
     const num=document.createElement("span");num.className="num";num.textContent=String(index+1).padStart(2,"0");
     const wrap=document.createElement("span");const h=document.createElement("h3");h.textContent=topic;
     const p=document.createElement("p");p.textContent=item.id<=2?"تدريبات وألعاب تفاعلية مرتبطة بموارد هذا المقطع.":"سيضاف محتوى هذا المورد في مرحلة لاحقة.";
     wrap.append(h,p);card.append(num,wrap);resourceGrid.append(card);
   });
   const back=document.createElement("button");back.className="text-button";back.type="button";back.textContent="← العودة إلى المقاطع";back.addEventListener("click",()=>showLevel(1));resourceGrid.append(back);
 }
 window.OSTORA_APP={showLevel,showLevels};
 window.OSTORA_LEVELS.forEach(level=>{
   const button=document.createElement("button");button.type="button";button.className="level-card";
   const num=document.createElement("span");num.className="num";num.textContent=level.id;
   const h=document.createElement("h3");h.textContent=level.title;
   const p=document.createElement("p");p.textContent=level.status==="متاح"?"7 مقاطع تعليمية":"سيُتاح لاحقًا";
   button.append(num,h,p);button.addEventListener("click",()=>showLevel(level.id));levels.append(button);
 });
 document.getElementById("back-levels").addEventListener("click",showLevels);
})();