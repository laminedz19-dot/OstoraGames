(function(){
"use strict";
const $=id=>document.getElementById(id);
const games=[
["سباق العمليات","إنجاز عمليات الجمع والطرح", "سباق", (d)=>{let a=n(d),b=n(d);return q(a+" + "+b,a+b,"نجمع العددين.")}],
["صائد النتائج","اختر نتيجة العملية بسرعة","تصويب",(d)=>{let a=n(d),b=n(d);return q(a+" − "+b,a-b,"نطرح العدد الثاني من الأول.")}],
["جدول الضرب الذكي","تدرب على الضرب في الأعداد الطبيعية","تحدي",(d)=>{let a=n(d,2),b=n(d,2);return q(a+" × "+b,a*b,"الضرب هو جمع متكرر.")}],
["متجر الدينار","احسب مجموع أثمان المشتريات","متجر",(d)=>{let a=dec(d),b=dec(d);return q(fmt(a)+" دج + "+fmt(b)+" دج",round(a+b,2),"نجمع الأجزاء الصحيحة والعشرية مع محاذاة الفاصلة.")}],
["قطار الكسور","اربط الكسر بكتابته العشرية","مطابقة",(d)=>{let den=[2,4,5,10,20][n(d,0,4)],num=n(d,1,den-1),v=num/den;return q(num+"/"+den+" = ؟",v,"نقسم البسط على المقام.")}],
["المستقيم المدرج","حدد العدد الأقرب إلى الموضع المطلوب","مستقيم",(d)=>{let a=n(d,1,9),v=a/10;return q("ما العدد الذي يمثله "+a+" أعشار؟",v,"العُشر يكتب على شكل رقم واحد بعد الفاصلة.")}],
["برج المقارنة","اختر العدد الأكبر","مقارنة",(d)=>{let a=dec(d),b=dec(d);let ans=Math.max(a,b);return q(fmt(a)+"  أم  "+fmt(b)+"؟ الأكبر هو",ans,"قارن الجزء الصحيح أولًا، ثم الأجزاء العشرية.")}],
["سباق الترتيب","اكتشف العدد الأصغر بين القيم","ترتيب",(d)=>{let a=[dec(d),dec(d),dec(d)];return q("الأصغر بين: "+a.map(fmt).join(" ، "),Math.min(...a),"قارن الأجزاء الصحيحة ثم الأرقام بعد الفاصلة.")}],
["لغز الفاصلة","اكتشف أثر تغيير موضع الفاصلة","ألغاز",(d)=>{let a=n(d,12,85),v=a/10;return q("اكتب "+a+" أعشارًا على شكل عدد عشري",v,"عند القسمة على 10 نزيح الفاصلة منزلة إلى اليسار.")}],
["آلة الضرب","اضرب في 10 أو 100 أو 1000","آلة",(d)=>{let a=dec(d),m=[10,100,1000][n(d,0,2)];return q(fmt(a)+" × "+m,round(a*m,3),"الضرب في 10 أو 100 أو 1000 ينقل الفاصلة إلى اليمين.")}],
["آلة القسمة","اقسم على 10 أو 100 أو 1000","آلة",(d)=>{let a=n(d,10,999),m=[10,100,1000][n(d,0,2)];return q(a+" ÷ "+m,round(a/m,3),"القسمة على 10 أو 100 أو 1000 تنقل الفاصلة إلى اليسار.")}],
["تحدي الأعشار","اضرب عددًا عشريًا في 0.1","تحدي",(d)=>{let a=n(d,12,95)/10;return q(fmt(a)+" × 0.1",round(a*.1,3),"الضرب في 0.1 يعادل القسمة على 10.")}],
["صائد الأجزاء","احسب الضرب في 0.01 أو 0.001","تصويب",(d)=>{let a=n(d,2,90),m=n(d,0,1)===0?.01:.001;return q(a+" × "+m,round(a*m,4),"الضرب في 0.01 أو 0.001 ينقل الفاصلة يسارًا.")}],
["المحقق الحسابي","تحقق من صحة العملية","تحقيق",(d)=>{let a=n(d),b=n(d),good=Math.random()>.5,shown=good?a+b:a+b+1;return q(a+" + "+b+" = "+shown+" ؛ هل المساواة صحيحة؟",good?1:0,"أعد حساب الجمع: "+a+" + "+b+" = "+(a+b)+".",["صحيحة","خاطئة"])}],
["دومينو الأعداد","اختر الكتابة المكافئة","دومينو",(d)=>{let a=n(d,1,9),v=a/10;return q("أي كتابة تساوي "+a+"/10؟",v,"الكسر الذي مقامه 10 يكتب بالأعشار.")}],
["البينغو العشري","تعرف على القيمة العشرية","بينغو",(d)=>{let a=n(d,1,99),v=a/100;return q(a+" جزءًا من مئة يساوي",v,"نقسم العدد على 100.")}],
["الهرم العددي","أكمل العدد الناقص","هرم",(d)=>{let a=n(d),b=n(d),c=a+b;return q(a+" + ؟ = "+c,b,"نجد العدد الناقص بطرح "+a+" من "+c+".")}],
["عجلة العمليات","حل عملية مختلطة بسيطة","عجلة",(d)=>{let a=n(d,2),b=n(d,2),c=n(d,2);return q(a+" + "+b+" × "+c,a+b*c,"ننجز الضرب قبل الجمع حسب أولوية العمليات.")}],
["كنز رتبة المقدار","قدّر النتيجة إلى أقرب عشرة","تقدير",(d)=>{let a=n(d,10,99),v=Math.round(a/10)*10;return q("قرّب "+a+" إلى أقرب عشرة",v,"إذا كان رقم الوحدات 5 أو أكثر نزيد العشرات بواحد.")}],
["المسألة اليومية","اختر العملية المناسبة للموقف","مسألة",(d)=>{let a=n(d,3,30),b=n(d,2,a-1);return q("مع ليلى "+a+" كراسًا، اشترت "+b+" أخرى. كم أصبح لديها؟",a+b,"كلمة «اشترت أخرى» تعني إضافة العددين.")}],
["فحص المكتسبات","تشخيص متنوع لمعارف المقطع","تشخيص",(d)=>{let types=[0,1,2,3,4,5,6,7,8,9,10,11,12,14,15,16,17,18];let index=types[n(d,0,types.length-1)];return games[index][3](d)}],
["التحدي الكبير للأعداد","وظّف عدة موارد في مسألة واحدة","إدماج",(d)=>{let a=n(d,2,20),b=n(d,2,9),c=n(d,1,Math.min(10,a*b-1));return q("اشترى قسم "+a+" علب، في كل علبة "+b+" أقلام. ووزع "+c+" أقلام. كم قلمًا بقي؟",a*b-c,"نحسب أولًا عدد الأقلام بضرب "+a+" في "+b+"، ثم نطرح "+c+".") }]
];
function n(level,min,max){const cap=level==="easy"?10:level==="medium"?50:200;if(max===undefined){max=cap;if(min===undefined)min=1}return Math.floor(Math.random()*(max-min+1))+min}
function dec(level){let max=level==="easy"?9:level==="medium"?30:90;return round(n(level,1,max*10)/10,1)}
function round(x,p){return Number(x.toFixed(p))}
function fmt(x){return String(x).replace(".",",")}
function q(prompt,answer,why,labels){return {prompt,answer,why,labels}}
let current=0,level="easy",score=0,roundNo=1,question=null,locked=false; 
function bestKey(i){return "ostoragames-s1-best-"+i} 
function getBest(i){try{return Number(localStorage.getItem(bestKey(i))||0)}catch(e){return 0}} 
function saveBest(i,value){try{if(value>getBest(i))localStorage.setItem(bestKey(i),String(value))}catch(e){}}
const list=$("game-list"),play=$("play-area");
games.forEach((g,i)=>{const b=document.createElement("button");b.className="level-card";b.type="button";const no=document.createElement("span");no.className="num";no.textContent=String(i+1).padStart(2,"0");const h=document.createElement("h3");h.textContent=g[0];const p=document.createElement("p");p.textContent=g[2]+" · "+g[1];b.append(no,h,p);b.addEventListener("click",()=>start(i));list.append(b)});
function start(i){current=i;score=0;roundNo=1;$("score").textContent=score;$("best-score").textContent=getBest(i);$("next").textContent="السؤال التالي";$("active-title").textContent=games[i][0];$("game-number").textContent="اللعبة "+(i+1)+" من 22";$("mode-label").textContent=games[i][2];$("game-instruction").textContent=games[i][1];list.classList.add("hidden");play.classList.remove("hidden");newQuestion();play.scrollIntoView({behavior:"smooth"})}
function choices(qn){if(qn.labels)return qn.labels.map((v,i)=>({label:v,value:i===0?1:0}));let vals=new Set([qn.answer]);while(vals.size<4){let delta=(Math.floor(Math.random()*9)+1)*(Math.random()>.5?1:-1);let v=round(Number(qn.answer)+delta,4);if(v!==qn.answer)vals.add(v)}return [...vals].sort(()=>Math.random()-.5).map(v=>({label:fmt(v),value:v}))}
function newQuestion(){locked=false;question=games[current][3](level);$("prompt").textContent=question.prompt;$("feedback").textContent="";$("round").textContent=roundNo;const area=$("answer-area");area.replaceChildren();if(question.labels){choices(question).sort(()=>Math.random()-.5).forEach(c=>{const b=document.createElement("button");b.type="button";b.className="answer-option";b.textContent=c.label;b.addEventListener("click",()=>answer(c.value,b));area.append(b)})}else{const input=document.createElement("input");input.type="text";input.inputMode="decimal";input.autocomplete="off";input.id="numeric-answer";input.className="numeric-answer";input.placeholder="اكتب النتيجة هنا";input.setAttribute("aria-label","الإجابة العددية");input.dir="ltr";const submit=document.createElement("button");submit.type="button";submit.className="primary-button";submit.textContent="تحقق من الإجابة";submit.addEventListener("click",()=>{const raw=input.value.trim().replace(",",".");if(!raw||!Number.isFinite(Number(raw))){$("feedback").textContent="أدخل عددًا صحيحًا أو عشريًا أولًا.";input.focus();return}answer(Number(raw),null)});input.addEventListener("keydown",e=>{if(e.key==="Enter")submit.click()});area.append(input,submit);input.focus()}}
function answer(value,button){if(locked)return;locked=true;const correct=typeof question.answer==="number"?Math.abs(Number(value)-question.answer)<.00001:value===question.answer;if(correct){score+=10;$("score").textContent=score;saveBest(current,score);$("best-score").textContent=getBest(current);$("feedback").textContent="إجابة صحيحة! "+question.why;if(button)button.classList.add("correct")}else{$("feedback").textContent="ليست الإجابة الصحيحة. "+question.why+" النتيجة الصحيحة: "+(question.labels?question.labels[question.answer===1?0:1]:fmt(question.answer));if(button)button.classList.add("wrong");[...$("answer-area").children].forEach(b=>{if(b.textContent===fmt(question.answer))b.classList.add("correct")})}}
$("next").addEventListener("click",()=>{let ended=roundNo>=10;if(ended){roundNo=0;$("next").textContent="جولة جديدة"}else $("next").textContent="السؤال التالي";roundNo++;newQuestion();if(ended)$("feedback").textContent="انتهت الجولة! نتيجتك "+score+" من 100. أفضل نتيجة لهذه اللعبة: "+getBest(current)+"."});
$("hint").addEventListener("click",()=>{$("feedback").textContent="تلميح: "+question.why});
$("back-list").addEventListener("click",()=>{play.classList.add("hidden");list.classList.remove("hidden");list.scrollIntoView({behavior:"smooth"})});
document.querySelectorAll("[data-level]").forEach(b=>b.addEventListener("click",()=>{level=b.dataset.level;document.querySelectorAll("[data-level]").forEach(x=>x.classList.toggle("selected",x===b));roundNo=1;newQuestion()}));
})();