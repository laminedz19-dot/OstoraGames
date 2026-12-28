(function(){
 "use strict";
 const levels=document.getElementById("level-grid");
 const resources=document.getElementById("resources");
 const resourceGrid=document.getElementById("resource-grid");
 const title=document.getElementById("resource-title");
 const eyebrow=document.getElementById("resource-eyebrow");
 let selectedLevel=1;
 function showLevels(){resources.classList.add("hidden");levels.classList.remove("hidden");document.getElementById("levels").scrollIntoView({behavior:"smooth"});}
 function showLevel(id){
   const catalog=window.OSTORA_CATALOG_BY_LEVEL[id]||[];
   if(!catalog.length){return;}
   selectedLevel=id;
   levels.classList.add("hidden");resources.classList.remove("hidden");
   const levelName=window.OSTORA_LEVELS.find(x=>x.id===id)?.title||"المستوى";
   eyebrow.textContent=levelName;
   title.textContent="المقاطع التعليمية";
   resourceGrid.replaceChildren();
   catalog.forEach(item=>{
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
   const levelName=window.OSTORA_LEVELS.find(x=>x.id===selectedLevel)?.title||"المستوى";
   eyebrow.textContent=levelName+" · المقطع "+item.id;
   title.textContent=item.title;
   if(selectedLevel===1 && item.id>=1 && item.id<=7){
     const launch=document.createElement("a");launch.className="primary-link";
     launch.href="games/segment-"+item.id+".html";
     launch.textContent="ابدأ الأنشطة الـ22 ←";resourceGrid.append(launch);
   } else if(selectedLevel===2 && item.id>=1 && item.id<=7){
     const launch=document.createElement("a");launch.className="primary-link";
     launch.href="games/grade2-segment-"+item.id+".html";
     launch.textContent="ابدأ الأنشطة الـ22 ←";resourceGrid.append(launch);
   } else if(selectedLevel===3 && item.id===1){
     const launch=document.createElement("a");launch.className="primary-link";
     launch.href="games/grade3-segment-1.html";
     launch.textContent="ابدأ الأنشطة الـ22 ←";resourceGrid.append(launch);
   } else if(selectedLevel===3 && item.id>=1 && item.id<=7){
     const launch=document.createElement("a");launch.className="primary-link";
     launch.href="games/grade3-segment-2.html";
     launch.textContent="ابدأ الأنشطة الـ22 ←";resourceGrid.append(launch);
   } else if(selectedLevel===4 && item.id===1){
     const launch=document.createElement("a");launch.className="primary-link";
     launch.href="games/grade4-segment-1.html";
     launch.textContent="ابدأ الأنشطة الـ22 ←";resourceGrid.append(launch);
   } else if(selectedLevel===4 && item.id===2){
     const launch=document.createElement("a");launch.className="primary-link";
     launch.href="games/grade4-segment-2.html";
     launch.textContent="ابدأ الأنشطة الـ22 ←";resourceGrid.append(launch);
   } else if(selectedLevel===4 && item.id===3){
     const launch=document.createElement("a");launch.className="primary-link";
     launch.href="games/grade4-segment-3.html";
     launch.textContent="ابدأ الأنشطة الـ22 ←";resourceGrid.append(launch);
   } else {
     const note=document.createElement("p");note.className="muted";
     note.textContent="خريطة الموارد حسب التدرج السنوي 2025-2026؛ يجري إعداد الألعاب والتحقق من مطابقتها قبل إتاحتها.";
     resourceGrid.append(note);
   }
   item.topics.forEach((topic,index)=>{
     const card=document.createElement("article");card.className="resource-card";
     const num=document.createElement("span");num.className="num";num.textContent=String(index+1).padStart(2,"0");
     const wrap=document.createElement("span");const h=document.createElement("h3");h.textContent=topic;
     const p=document.createElement("p");p.textContent=(selectedLevel===1||selectedLevel===2||(selectedLevel===3&&item.id>=1&&item.id<=7)||(selectedLevel===4&&item.id>=1&&item.id<=6))?"تدريبات وألعاب تفاعلية مرتبطة بموارد هذا المقطع.":"مورد تعليمي ضمن المقطع؛ لم تُنشر له لعبة بعد.";
     wrap.append(h,p);card.append(num,wrap);resourceGrid.append(card);
   });
   const back=document.createElement("button");back.className="text-button";back.type="button";back.textContent="← العودة إلى المقاطع";back.addEventListener("click",()=>showLevel(selectedLevel));resourceGrid.append(back);
 }
 window.OSTORA_APP={showLevel,showLevels};
 window.OSTORA_LEVELS.forEach(level=>{
   const button=document.createElement("button");button.type="button";button.className="level-card";
   const num=document.createElement("span");num.className="num";num.textContent=level.id;
   const h=document.createElement("h3");h.textContent=level.title;
   const p=document.createElement("p");p.textContent=level.id===1||level.id===2?"7 مقاطع تعليمية":level.id===3?"7 مقاطع تعليمية":level.id===4?"6 مقاطع متاحة · المقطع الأخير قيد الإعداد":"فهرس المقاطع متاح · الألعاب قيد الإعداد";
   button.append(num,h,p);button.addEventListener("click",()=>showLevel(level.id));levels.append(button);
 });
 document.getElementById("back-levels").addEventListener("click",showLevels);
})();
