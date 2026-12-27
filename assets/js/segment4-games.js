(function(){
"use strict";
const N=["مخبر الزوايا","ميزان المنقلة","زاوية حادة أم منفرجة","صائد الزاوية القائمة","تركيب الزوايا","متممة أم مكملة","الزاوية المستقيمة","الزاوية الكاملة","منصف الزاوية","محور القطعة","مرآة التناظر","نظير نقطة","نظير قطعة","نظير مثلث","محاور المستطيل","محاور المربع","محور الدائرة","تناظر أم لا","أكمل الشكل","اكتشف الخطأ","اختبار المكتسبات","التحدي الكبير"],Q=[["قياس الزاوية القائمة؟","90°",["45°","90°","180°","360°"],"الزاوية القائمة قياسها 90°."],["ما قياس الزاوية الممثلة على المنقلة؟","90°",["30°","60°","90°","120°"],"نبدأ القراءة من الصفر عند الضلع الأفقي."],["زاوية 35° تصنف؟","حادة",["حادة","قائمة","منفرجة"],"الحادة أصغر من 90°."],["أي قياس يمثل زاوية قائمة؟","90°",["45°","90°","125°","180°"],"الزاوية القائمة قياسها 90°."],["زاويتان متجاورتان قياساهما 30° و60°، ما مجموعهما؟","90°",["60°","90°","120°","180°"],"نجمع قياسي الزاويتين: 30° + 60° = 90°."],["زاويتان مجموعهما 90° تسميان؟","متتامتين",["متتامتين","متكاملتين","متقابلتين بالرأس"],"الزاويتان المتتامتان مجموعهما 90°."],["قياس الزاوية المستقيمة؟","180°",["90°","120°","180°","360°"],"الزاوية المستقيمة قياسها 180°."],["قياس الزاوية الكاملة؟","360°",["90°","180°","270°","360°"],"الزاوية الكاملة دورة كاملة قياسها 360°."],["منصف الزاوية يقسمها إلى؟","زاويتين متساويتين",["زاويتين متساويتين","زاويتين مختلفتين","ثلاث زوايا"],"منصف الزاوية يقسمها إلى زاويتين لهما القياس نفسه."],["كل نقطة على محور قطعة تبعد عن طرفيها؟","المسافة نفسها",["المسافة نفسها","مسافتين مختلفتين","صفرًا"],"محور القطعة هو مجموعة النقط المتساوية البعد عن طرفيها."],["التناظر المحوري يشبه الانعكاس في؟","مرآة",["مرآة","عدسة","ساعة"],"محور التناظر يعمل كمرآة."],["نقطة تقع على محور التناظر، نظيرها؟","النقطة نفسها",["النقطة نفسها","نقطة أخرى","غير موجود"],"كل نقطة على محور التناظر ثابتة."],["التناظر المحوري يحافظ على الأطوال؟","نعم",["نعم","لا"],"التناظر المحوري يحافظ على الأطوال."],["المثلث ونظيره بالتناظر المحوري لهما؟","الأطوال والزوايا نفسها",["الأطوال والزوايا نفسها","أطوال مختلفة","عدد أضلاع مختلف"],"التناظر يحافظ على الأطوال وقياسات الزوايا."],["عدد محاور تناظر المستطيل غير المربع؟","2",["1","2","4"],"للمستطيل غير المربع محوران."],["عدد محاور تناظر المربع؟","4",["1","2","4"],"للمربع أربعة محاور تناظر."],["عدد محاور تناظر الدائرة؟","عدد لا نهائي",["1","2","عدد لا نهائي"],"كل قطر محور تناظر للدائرة."],["هل كل قطر في الدائرة محور تناظر؟","نعم",["نعم","لا"],"كل قطر يقسم الدائرة إلى نصفين متناظرين."],["المسافة من نقطة إلى محور التناظر تساوي المسافة من نظيرها إلى؟","المحور نفسه",["المحور نفسه","مركز الدائرة","رأس الشكل"],"النقطة ونظيرها متساويتا البعد عن المحور."],["هل يحافظ التناظر المحوري على قياس الزوايا؟","نعم",["نعم","لا"],"التناظر المحوري يحافظ على قياسات الزوايا."],["زاويتان متجاورتان 40° و50°، مجموعهما؟","90°",["90°","100°","180°"],"نجمع قياسي الزاويتين: 40° + 50° = 90°."],["زاوية 90° لها نظير بالتناظر قياسه؟","90°",["45°","90°","180°"],"التناظر يحافظ على قياسات الزوايا."]]
const $=id=>document.getElementById(id);
let game=0,score=0,round=1,current,locked=false,finished=false;
const list=$("game-list"),play=$("play-area");
N.forEach((name,i)=>{const b=document.createElement("button");b.type="button";b.className="level-card";const no=document.createElement("span");no.className="num";no.textContent=String(i+1).padStart(2,"0");const h=document.createElement("h3");h.textContent=name;const p=document.createElement("p");p.textContent="نشاط تفاعلي في الزوايا والتناظر المحوري";b.append(no,h,p);b.onclick=()=>start(i);list.append(b)});
function best(){try{return Number(localStorage.getItem("ostoragames-s4-"+game)||0)}catch(e){return 0}}
function start(i){game=i;score=0;round=1;finished=false;$("next").textContent="السؤال التالي";$("score").textContent="0";$("best-score").textContent=best();$("active-title").textContent=N[i];$("game-number").textContent="اللعبة "+(i+1)+" من 22";$("game-instruction").textContent="اختر الإجابة الصحيحة، واستفد من التلميح عند الحاجة.";list.classList.add("hidden");play.classList.remove("hidden");nextQ();play.scrollIntoView({behavior:"smooth"})}
function drawProtractor(angle,area){
const ns="http://www.w3.org/2000/svg",svg=document.createElementNS(ns,"svg");
svg.setAttribute("viewBox","0 0 320 190");svg.setAttribute("role","img");svg.setAttribute("aria-label","منقلة نصف دائرية تعرض زاوية قياسها غير مكتوب");
svg.classList.add("protractor-visual");
const add=(tag,attrs,parent=svg)=>{const el=document.createElementNS(ns,tag);Object.entries(attrs).forEach(([k,v])=>el.setAttribute(k,String(v)));parent.append(el);return el};
const cx=160,cy=158;
add("path",{d:"M50 158 A110 110 0 0 1 270 158",fill:"none",stroke:"currentColor","stroke-width":2});
add("line",{x1:35,y1:158,x2:285,y2:158,stroke:"currentColor","stroke-width":2});
for(let a=0;a<=180;a+=10){const rad=a*Math.PI/180,r1=a%30===0?91:100,r2=110,x1=cx+r1*Math.cos(rad),y1=cy-r1*Math.sin(rad),x2=cx+r2*Math.cos(rad),y2=cy-r2*Math.sin(rad);add("line",{x1,y1,x2,y2,stroke:"currentColor","stroke-width":a%30===0?1.8:1,opacity:a%30===0?1:.65});if(a%30===0){const tx=cx+78*Math.cos(rad),ty=cy-78*Math.sin(rad);add("text",{x:tx,y:ty+4,"text-anchor":"middle","font-size":11,fill:"currentColor"},svg).textContent=String(a)}}
const rad=angle*Math.PI/180;add("line",{x1:cx,y1:cy,x2:cx+108*Math.cos(rad),y2:cy-108*Math.sin(rad),stroke:"#d97706","stroke-width":4,"stroke-linecap":"round"});
add("circle",{cx,cy,r:4,fill:"#d97706"});
area.append(svg);
}
function drawReflection(area,segmentMode){
const ns="http://www.w3.org/2000/svg",svg=document.createElementNS(ns,"svg");
svg.setAttribute("viewBox","0 0 320 190");svg.setAttribute("role","img");svg.setAttribute("aria-label","رسم توضيحي للتناظر المحوري: النقطة P ومحور رأسي وأربع نقاط مرشحة");
svg.classList.add("reflection-visual");
const add=(tag,attrs)=>{const el=document.createElementNS(ns,tag);Object.entries(attrs).forEach(([k,v])=>el.setAttribute(k,String(v)));svg.append(el);return el};
for(let x=30;x<=290;x+=20)add("line",{x1:x,y1:12,x2:x,y2:178,stroke:"currentColor",opacity:.12});
for(let y=20;y<=180;y+=20)add("line",{x1:20,y1:y,x2:300,y2:y,stroke:"currentColor",opacity:.12});
add("line",{x1:160,y1:8,x2:160,y2:180,stroke:"#69e0bd","stroke-width":3,"stroke-dasharray":"6 5"});
add("text",{x:170,y:18,fill:"#69e0bd","font-size":11}).textContent="محور التناظر";
if(segmentMode){
add("line",{x1:100,y1:65,x2:100,y2:115,stroke:"#86b9ff","stroke-width":4,"stroke-linecap":"round"});
add("text",{x:82,y:62,fill:"currentColor","font-size":12,"font-weight":"bold"}).textContent="P";
add("text",{x:82,y:127,fill:"currentColor","font-size":12,"font-weight":"bold"}).textContent="Q";
const candidates=[["A",220,65,220,115],["B",220,65,250,115],["C",200,65,200,115],["D",220,115,220,165]];
candidates.forEach(([label,x1,y1,x2,y2])=>{add("line",{x1,y1,x2,y2,stroke:"#f59e0b","stroke-width":4,"stroke-linecap":"round"});add("text",{x:x1+9,y:y1-8,fill:"currentColor","font-size":13,"font-weight":"bold"}).textContent=label});
}else{
add("line",{x1:100,y1:90,x2:220,y2:90,stroke:"#86b9ff","stroke-width":2,"stroke-dasharray":"4 4"});
add("circle",{cx:100,cy:90,r:6,fill:"#86b9ff"});
add("text",{x:88,y:78,fill:"currentColor","font-size":14,"font-weight":"bold"}).textContent="P";
const points=[["A",220,90],["B",220,120],["C",200,60],["D",190,90]];
points.forEach(([label,x,y])=>{add("circle",{cx:x,cy:y,r:5,fill:"#f59e0b"});add("text",{x:x+9,y:y-8,fill:"currentColor","font-size":13,"font-weight":"bold"}).textContent=label});
}
area.append(svg);
}
function nextQ(){locked=false;current=Q[(game+round-1)%Q.length];if(game===10||game===11){current=["ما النقطة التي تمثل نظير P بالنسبة إلى محور التناظر؟","A",["A","B","C","D"],"النظير يقع في الجهة المقابلة للمحور وعلى البعد نفسه منه، وعلى الاستقامة العمودية عليه."];}if(game===12){current=["أي قطعة تمثل نظير القطعة [PQ] بالنسبة إلى محور التناظر؟","A",["A","B","C","D"],"نظير القطعة له الطول نفسه، ويقع طرفاها على الجهة المقابلة وعلى البعد نفسه من المحور."];}if(game===1){const angle=[30,45,60,90,120,135,150][Math.floor(Math.random()*7)];const pool=[30,45,60,90,120,135,150].filter(x=>x!==angle).sort(()=>Math.random()-.5).slice(0,3);current=["ما قياس الزاوية الممثلة على المنقلة؟",angle+"°",[angle+"°",...pool.map(x=>x+"°")],"اقرأ التدريج الذي يمر به الضلع المائل، انطلاقًا من الصفر عند الضلع الأفقي."];}
$("round").textContent=round;$("prompt").textContent=current[0];$("feedback").textContent="";const area=$("answer-area");area.replaceChildren();if(game===1)drawProtractor(Number(current[1].replace("°","")),area);if(game===10||game===11||game===12)drawReflection(area,game===12);current[2].slice().sort(()=>Math.random()-.5).forEach(v=>{const b=document.createElement("button");b.type="button";b.className="answer-option";b.textContent=v;b.onclick=()=>check(v,b);area.append(b)})}
function check(v,b){if(locked)return;locked=true;if(v===current[1]){score+=10;$("score").textContent=score;if(score>best())try{localStorage.setItem("ostoragames-s4-"+game,String(score))}catch(e){}$("best-score").textContent=best();$("feedback").textContent="إجابة صحيحة! "+current[3];b.classList.add("correct")}else{$("feedback").textContent="الإجابة الصحيحة: "+current[1]+". "+current[3];b.classList.add("wrong")}}
$("next").onclick=()=>{if(finished){score=0;round=1;finished=false;$("score").textContent=0;$("next").textContent="السؤال التالي";nextQ();return;}if(!locked){$("feedback").textContent="أجب عن السؤال الحالي أولًا.";return;}if(round===10){finished=true;$("feedback").textContent="انتهت الجولة! نتيجتك "+score+" من 100. أفضل نتيجة: "+best();$("next").textContent="إعادة الجولة";return;}round++;nextQ()};
$("hint").onclick=()=>{$("feedback").textContent="تلميح: "+current[3]};
$("back-list").onclick=()=>{play.classList.add("hidden");list.classList.remove("hidden");list.scrollIntoView({behavior:"smooth"})};
})();