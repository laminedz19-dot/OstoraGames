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

/* Persistent arcade progression: XP, answer streaks, and local trophies. */
if(panel&&feedback&&!panel.querySelector(".arcade-progress")){
 const style=document.createElement("style");
 style.textContent=`
 .arcade-progress{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:9px;margin:14px 0;padding:12px;border:1px solid #8dbaff55;border-radius:14px;background:linear-gradient(110deg,#15294a,#174354);text-align:center}
 .arcade-progress-item{display:grid;gap:2px;min-width:0}.arcade-progress-item strong{color:#ffcf70;font-size:clamp(17px,4vw,23px);font-variant-numeric:tabular-nums}.arcade-progress-item span{color:#d4e1f2;font-size:11px}
 .arcade-progress-track{grid-column:1/-1;height:7px;overflow:hidden;border-radius:99px;background:#ffffff20}.arcade-progress-fill{height:100%;width:0;border-radius:99px;background:linear-gradient(90deg,#65e6c2,#ffcf70);transition:width .25s ease}
 .arcade-trophy-toast{position:relative;display:none;margin:8px 0;padding:10px 14px;border:1px solid #ffcf70;border-radius:12px;background:#574522;color:#fff1c4;font-weight:700;text-align:center;animation:arcade-pop .35s ease-out}
 .arcade-trophy-toast.show{display:block}@keyframes arcade-pop{0%{transform:scale(.85);opacity:0}100%{transform:scale(1);opacity:1}}
 @media(max-width:420px){.arcade-progress{gap:5px;padding:9px}.arcade-progress-item span{font-size:10px}}
 `;
 document.head.append(style);
 const hud=document.createElement("section");hud.className="arcade-progress";hud.setAttribute("aria-label","تقدم اللاعب والإنجازات");
 hud.innerHTML='<div class="arcade-progress-item"><strong data-xp>0</strong><span>نقاط الخبرة ⭐</span></div><div class="arcade-progress-item"><strong data-streak>0</strong><span>سلسلة الإجابات 🔥</span></div><div class="arcade-progress-item"><strong data-trophies>0</strong><span>الأوسمة 🏆</span></div><div class="arcade-progress-track" role="progressbar" aria-label="التقدم نحو الوسام التالي" aria-valuemin="0" aria-valuemax="10" aria-valuenow="0"><div class="arcade-progress-fill" data-progress></div></div>';
 const toast=document.createElement("p");toast.className="arcade-trophy-toast";toast.setAttribute("role","status");toast.setAttribute("aria-live","polite");
 const toolbar=panel.querySelector(".game-toolbar");if(toolbar){toolbar.insertAdjacentElement("afterend",hud);hud.insertAdjacentElement("afterend",toast)}else{panel.prepend(hud);hud.insertAdjacentElement("afterend",toast)}
 const xpNode=hud.querySelector("[data-xp]"),streakNode=hud.querySelector("[data-streak]"),trophyNode=hud.querySelector("[data-trophies]"),fill=hud.querySelector("[data-progress]"),track=hud.querySelector('[role="progressbar"]');
 const key="ostoragames-arcade-profile-v1";let profile={xp:0,bestStreak:0,trophies:[]};
 try{const saved=JSON.parse(localStorage.getItem(key)||"null");if(saved&&typeof saved==="object"){profile.xp=Math.max(0,Number(saved.xp)||0);profile.bestStreak=Math.max(0,Number(saved.bestStreak)||0);profile.trophies=Array.isArray(saved.trophies)?saved.trophies.filter(x=>[3,5,10].includes(x)):[]}}catch(e){}
 let streak=0,lastMessage="";
 const save=()=>{try{localStorage.setItem(key,JSON.stringify(profile))}catch(e){}};
 const render=()=>{xpNode.textContent=profile.xp;streakNode.textContent=streak;trophyNode.textContent=profile.trophies.length;const progress=streak%3;fill.style.width=(streak>=10?100:progress/3*100)+"%";track.setAttribute("aria-valuenow",String(streak>=10?10:progress));};
 const unlock=(target)=>{if(profile.trophies.includes(target))return;profile.trophies.push(target);profile.trophies.sort((a,b)=>a-b);toast.textContent="🏆 وسام جديد! "+(target===3?"ثلاث إجابات متتالية":target===5?"خمس إجابات متتالية":"عشر إجابات متتالية");toast.classList.remove("show");void toast.offsetWidth;toast.classList.add("show");save();};
 const observe=()=>{const message=(feedback.textContent||"").trim();if(!message||message===lastMessage)return;lastMessage=message;
  if(/إجابة صحيحة|أحسنت!/.test(message)&&!/غير صحيحة/.test(message)){streak++;profile.xp+=5+Math.min(streak,5);profile.bestStreak=Math.max(profile.bestStreak,streak);if([3,5,10].includes(streak))unlock(streak);save();render()}
  else if(/^(?:الإجابة الصحيحة|ليست صحيحة|إجابة خاطئة)/.test(message)){streak=0;render()}
 };
 new MutationObserver(observe).observe(feedback,{childList:true,characterData:true,subtree:true});
 render();
}


/* Playable arcade missions: the maths answer unlocks a skill action. */
if(panel&&feedback&&!panel.querySelector(".arcade-mission")){
 const css=document.createElement("style");css.textContent=`
 .arcade-mission{margin:18px 0;padding:15px;border:1px solid #5b83ad66;border-radius:18px;background:linear-gradient(145deg,#142f4b,#102238);color:#f4f8ff}
 .arcade-mission h3{margin:0 0 5px;font-size:18px}.arcade-mission p{margin:0;color:#c1d3e5;font-size:13px}
 .arcade-mode-row,.arcade-action-row{display:flex;flex-wrap:wrap;gap:8px;margin:12px 0}
 .arcade-mode{flex:1;min-width:90px;padding:9px 7px;border:1px solid #6384a7;border-radius:12px;background:#1b3c5b;color:#fff;font:inherit;font-weight:bold;cursor:pointer}
 .arcade-mode.active{background:#65e6c2;color:#092033;border-color:#65e6c2}
 .arcade-scene{position:relative;min-height:142px;display:grid;place-items:center;overflow:hidden;border-radius:14px;background:linear-gradient(#77c9ed 0 54%,#287b53 54%);border:2px solid #ffffff22}
 .arcade-scene svg{width:min(100%,340px);height:142px}
 .arcade-action{flex:1;min-width:76px;padding:11px 8px;border:1px solid #85a8c8;border-radius:11px;background:#234765;color:white;font:inherit;font-weight:bold;cursor:pointer}
 .arcade-action:disabled{opacity:.4;cursor:not-allowed}
 .arcade-mission-status{min-height:28px;margin-top:8px!important;font-weight:bold;color:#ffdb83!important;text-align:center}
 .arcade-scene .arcade-ball{transform-origin:center;transition:transform .35s cubic-bezier(.2,.8,.2,1)}
 .arcade-scene.goal .arcade-ball{transform:translate(0,-46px) scale(.72) rotate(220deg)}
 .arcade-scene.save .arcade-ball{transform:translate(48px,15px) rotate(300deg)}
 .arcade-scene .arcade-car{transition:transform .3s}.arcade-scene.drive .arcade-car{transform:translateX(70px)}
 .arcade-scene .arcade-alien{transition:transform .3s}.arcade-scene.hit .arcade-alien{transform:translateY(45px) scale(.2);opacity:.1}
 @media(max-width:420px){.arcade-mission{padding:11px}.arcade-mode{font-size:12px}.arcade-action{font-size:12px}}
 `;document.head.append(css);
 const mission=document.createElement("section");mission.className="arcade-mission";mission.innerHTML=`
 <h3>🎮 ساحة التحدي — العب بعد كل إجابة صحيحة!</h3><p>حلّ السؤال الرياضي أولًا، ثم استعمل مهارتك للفوز بالمهمة.</p>
 <div class="arcade-mode-row" role="group" aria-label="اختر نمط التحدي">
 <button class="arcade-mode active" data-mode="football">⚽ ركلات الجزاء</button><button class="arcade-mode" data-mode="race">🏎️ سباق السرعة</button><button class="arcade-mode" data-mode="space">👾 صائد الفضائيين</button></div>
 <div class="arcade-scene" aria-label="ساحة اللعب"><svg viewBox="0 0 320 145" role="img" aria-label="ملعب كرة قدم ومرمى وحارس">
 <path d="M12 130H308M45 130V115H275V130M95 130V95H225V130" stroke="#fff" stroke-width="2" fill="none" opacity=".8"/>
 <rect x="106" y="12" width="108" height="51" rx="4" fill="none" stroke="#fff" stroke-width="5"/><path d="M142 12V63M178 12V63M106 29H214M106 46H214" stroke="#fff" opacity=".3"/>
 <circle cx="160" cy="47" r="12" fill="#ffcf70" stroke="#17264a" stroke-width="3"/><path d="M150 43L170 43M160 35V54" stroke="#17264a" stroke-width="3"/>
 <circle class="arcade-ball" cx="160" cy="112" r="10" fill="#fff" stroke="#17264a" stroke-width="3"/><path d="M154 108L160 105L166 109L164 116H156Z" fill="#17264a"/></svg></div>
 <div class="arcade-action-row"><button class="arcade-action" data-action="left">⬅️ يسار</button><button class="arcade-action" data-action="center">⬆️ الوسط</button><button class="arcade-action" data-action="right">➡️ يمين</button></div>
 <p class="arcade-mission-status" role="status" aria-live="polite">أجب عن السؤال أعلاه لفتح الحركة الأولى.</p>
 <p>انتصارات الساحة: <b data-wins>0</b> · المحاولات: <b data-tries>0</b></p>`;
 const prompt=document.getElementById("prompt");(document.getElementById("answer-area")||prompt).insertAdjacentElement("beforebegin",mission);
 const scene=mission.querySelector(".arcade-scene"),status=mission.querySelector(".arcade-mission-status"),actions=[...mission.querySelectorAll(".arcade-action")],modeButtons=[...mission.querySelectorAll(".arcade-mode")],winsNode=mission.querySelector("[data-wins]"),triesNode=mission.querySelector("[data-tries]");
 let mode="football",unlocked=false,wins=0,tries=0,doneMessage="";
 const draw=()=>{
  if(mode==="football"){scene.style.background="linear-gradient(#77c9ed 0 54%,#287b53 54%)";scene.innerHTML='<svg viewBox="0 0 320 145" role="img" aria-label="مرمى كرة القدم"><path d="M12 130H308M45 130V115H275V130M95 130V95H225V130" stroke="#fff" stroke-width="2" fill="none"/><rect x="106" y="12" width="108" height="51" rx="4" fill="none" stroke="#fff" stroke-width="5"/><path d="M142 12V63M178 12V63M106 29H214M106 46H214" stroke="#fff" opacity=".35"/><circle cx="160" cy="47" r="12" fill="#ffcf70" stroke="#17264a" stroke-width="3"/><circle class="arcade-ball" cx="160" cy="112" r="10" fill="#fff" stroke="#17264a" stroke-width="3"/><path d="M154 108L160 105L166 109L164 116H156Z" fill="#17264a"/></svg>';actions[0].textContent="⬅️ الزاوية اليسرى";actions[1].textContent="⬆️ الوسط";actions[2].textContent="➡️ الزاوية اليمنى"}
  if(mode==="race"){scene.style.background="linear-gradient(#8bd5f4 0 48%,#38475a 48%)";scene.innerHTML='<svg viewBox="0 0 320 145" role="img" aria-label="حلبة سباق بثلاثة مسارات"><path d="M55 0V145M160 0V145M265 0V145" stroke="#fff" stroke-width="3" stroke-dasharray="12 10"/><path d="M0 125H320" stroke="#ffcf70" stroke-width="5"/><g class="arcade-car" transform="translate(0 0)"><rect x="126" y="83" width="68" height="31" rx="9" fill="#ffcf70" stroke="#17264a" stroke-width="4"/><path d="M139 83L149 68H177L188 83" fill="#65e6c2" stroke="#17264a" stroke-width="3"/><circle cx="141" cy="115" r="8" fill="#17264a"/><circle cx="180" cy="115" r="8" fill="#17264a"/></g></svg>';actions[0].textContent="⬅️ المسار 1";actions[1].textContent="⬆️ المسار 2";actions[2].textContent="➡️ المسار 3";scene.style.background="linear-gradient(#8bd5f4 0 48%,#38475a 48%)"}
  if(mode==="space"){scene.style.background="radial-gradient(ellipse,#233f70,#090f2b)";scene.innerHTML='<svg viewBox="0 0 320 145" role="img" aria-label="مركبة فضائية وثلاثة أهداف"><g fill="#fff"><circle cx="35" cy="20" r="2"/><circle cx="90" cy="42" r="2"/><circle cx="270" cy="24" r="2"/><circle cx="230" cy="70" r="2"/></g><g class="arcade-alien"><path d="M130 25H190V42H205V72H190V88H130V72H115V42H130Z" fill="#65e6c2" stroke="#fff" stroke-width="3"/><circle cx="145" cy="51" r="6" fill="#17264a"/><circle cx="175" cy="51" r="6" fill="#17264a"/><path d="M145 71H175" stroke="#17264a" stroke-width="4"/></g><path d="M160 112L144 137H176Z" fill="#ffcf70" stroke="#fff" stroke-width="2"/></svg>';actions[0].textContent="🎯 الهدف الأيسر";actions[1].textContent="🎯 الهدف الأوسط";actions[2].textContent="🎯 الهدف الأيمن"}
  actions.forEach(b=>b.disabled=!unlocked);scene.classList.remove("goal","save","drive","hit");
 };
 modeButtons.forEach(b=>b.addEventListener("click",()=>{mode=b.dataset.mode;try{const saved=JSON.parse(localStorage.getItem("ostoragames-mission-"+mode)||"null");wins=saved?Number(saved.wins)||0:0;tries=saved?Number(saved.tries)||0:0;winsNode.textContent=wins;triesNode.textContent=tries}catch(e){}modeButtons.forEach(x=>x.classList.toggle("active",x===b));draw();status.textContent="النمط تغيّر! أجب عن سؤال الرياضيات لفتح الحركة."}));
 const observer=new MutationObserver(()=>{const m=(feedback.textContent||"").trim();if(m&&m!==doneMessage){doneMessage=m;if(/إجابة صحيحة|أحسنت!/.test(m)&&!/غير صحيحة/.test(m)){unlocked=true;actions.forEach(b=>b.disabled=false);status.textContent="أحسنت! اختر حركة لتنفيذ المهمة 🎯"}else if(/الإجابة الصحيحة|ليست صحيحة|إجابة خاطئة/.test(m)){unlocked=false;actions.forEach(b=>b.disabled=true);status.textContent="حاول مجددًا في السؤال القادم لفتح الحركة."}}});
 observer.observe(feedback,{childList:true,characterData:true,subtree:true});
 actions.forEach((b,i)=>b.addEventListener("click",()=>{if(!unlocked)return;unlocked=false;actions.forEach(x=>x.disabled=true);tries++;let success=true;
 if(mode==="football"){const goalie=Math.floor(Math.random()*3);success=i!==goalie;scene.classList.add(success?"goal":"save");status.textContent=success?"⚽ هدف رائع! خدعت الحارس!":"🧤 تصدى الحارس للكرة! حاول في السؤال القادم."}
 else if(mode==="race"){const obstacle=Math.floor(Math.random()*3);success=i!==obstacle;scene.classList.add("drive");status.textContent=success?"🏁 تجاوزت الحاجز وتقدمت في السباق!":"💥 اصطدمت بالعائق! اختر مسارًا آخر لاحقًا."}
 else{success=Math.random()>.28;scene.classList.add("hit");status.textContent=success?"👾 إصابة مباشرة! أنقذت المجرة!":"🛸 الهدف أفلت منك! أعد المحاولة بعد الإجابة القادمة."}
 if(success)wins++;winsNode.textContent=wins;triesNode.textContent=tries;try{localStorage.setItem("ostoragames-mission-"+mode,JSON.stringify({wins,tries}))}catch(e){}
 }));
 try{const saved=JSON.parse(localStorage.getItem("ostoragames-mission-"+mode)||"null");if(saved){wins=Number(saved.wins)||0;tries=Number(saved.tries)||0;winsNode.textContent=wins;triesNode.textContent=tries}}catch(e){}
 draw();
}

const list=document.getElementById("game-list");
if(list){
 const decorate=()=>list.querySelectorAll(".activity-card").forEach((card,i)=>decorateCard(card,i));
 decorate();
 new MutationObserver(decorate).observe(list,{childList:true});
}
})();