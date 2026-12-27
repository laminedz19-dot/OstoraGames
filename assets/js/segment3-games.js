(function(){
"use strict";
const $=id=>document.getElementById(id),r=(a,b)=>Math.floor(Math.random()*(b-a+1))+a;
const A=[
["قسمة إقليدية","تحديد خارج القسمة والباقي",()=>{let d=r(2,12),q=r(2,15),rem=r(0,d-1),n=d*q+rem;return Q(n+" ÷ "+d+" : ما الباقي؟",rem,"في القسمة الإقليدية: المقسوم = القاسم × الخارج + الباقي، والباقي أصغر من القاسم.")}],
["مخبر القواسم","اختبار قابلية القسمة على 2",()=>{let n=r(10,999);n=n-n%10+r(0,9);return Q("هل العدد "+n+" يقبل القسمة على 2؟",n%2===0?"نعم":"لا","العدد يقبل القسمة على 2 إذا كان رقم آحاده زوجيًا.",["نعم","لا"])}],
["مفتاح الثلاثة","اختبار قابلية القسمة على 3",()=>{let n=r(100,999);return Q("هل العدد "+n+" يقبل القسمة على 3؟",n%3===0?"نعم":"لا","نجمع أرقام العدد؛ إذا كان المجموع يقبل القسمة على 3 فالعدد كذلك.",["نعم","لا"])}],
["حارس الأربعة","اختبار قابلية القسمة على 4",()=>{let n=r(100,999);return Q("هل العدد "+n+" يقبل القسمة على 4؟",n%4===0?"نعم":"لا","ننظر إلى العدد المكوّن من رقمي العشرات والآحاد.",["نعم","لا"])}],
["خماسية الأعداد","اختبار قابلية القسمة على 5",()=>{let n=r(100,999);return Q("هل العدد "+n+" يقبل القسمة على 5؟",n%5===0?"نعم":"لا","رقم الآحاد يكون 0 أو 5.",["نعم","لا"])}],
["تسعة الأبطال","اختبار قابلية القسمة على 9",()=>{let n=r(100,999);return Q("هل العدد "+n+" يقبل القسمة على 9؟",n%9===0?"نعم":"لا","مجموع أرقام العدد يجب أن يكون من مضاعفات 9.",["نعم","لا"])}],
["القاسم المشترك","تمييز القاسم",()=>{let n=r(3,12)*6;return Q("أي عدد مما يلي قاسم للعدد "+n+"؟","6","القاسم يقسم العدد دون باقٍ.",[2,3,4,6].map(String))}],
["خارج القسمة","حساب خارج قسمة بسيطة",()=>{let d=r(2,12),q=r(2,20);return Q((d*q)+" ÷ "+d+" = ؟",q,"نبحث عن العدد الذي إذا ضربناه في القاسم أعطى المقسوم.")}],
["قسمة عشرية","إنجاز قسمة عشرية",()=>{let d=r(2,9),q=r(2,15);return Q((d*q/10).toFixed(1).replace(".",",")+" ÷ "+d+" = ؟",q/10,"نستعمل العلاقة بين الضرب والقسمة.")}],
["قسمة على 10","القسمة على 10",()=>{let n=r(12,999);return Q(n+" ÷ 10 = ؟",n/10,"عند القسمة على 10 نزيح الفاصلة منزلة واحدة إلى اليسار.")}],
["قسمة على 100","القسمة على 100",()=>{let n=r(12,999);return Q(n+" ÷ 100 = ؟",n/100,"عند القسمة على 100 نزيح الفاصلة منزلتين إلى اليسار.")}],
["قسمة على 1000","القسمة على 1000",()=>{let n=r(100,999);return Q(n+" ÷ 1000 = ؟",n/1000,"عند القسمة على 1000 نزيح الفاصلة ثلاث منازل إلى اليسار.")}],
["مضاعفات العشرة","الضرب في 10",()=>{let n=r(11,99)/10;return Q(n+" × 10 = ؟",n*10,"الضرب في 10 ينقل الفاصلة منزلة إلى اليمين.")}],
["مضاعفات المئة","الضرب في 100",()=>{let n=r(11,99)/10;return Q(n+" × 100 = ؟",n*100,"الضرب في 100 ينقل الفاصلة منزلتين إلى اليمين.")}],
["القيمة المقربة","التقريب إلى الوحدة",()=>{let n=r(10,99)/10;return Q("قرّب "+n+" إلى الوحدة.",Math.round(n),"إذا كان رقم الأعشار 5 أو أكثر نزيد الوحدة بواحد.")}],
["تقريب الأعشار","التقريب إلى العشر",()=>{let n=r(100,999)/100;return Q("قرّب "+n+" إلى العشر.",Math.round(n*10)/10,"ننظر إلى رقم الجزء من مئة لتحديد التقريب.")}],
["التدوير الذكي","تدوير عدد عشري",()=>{let n=r(1000,9999)/1000;return Q("دوّر "+n+" إلى جزء من مئة.",Math.round(n*100)/100,"نحتفظ برقمين بعد الفاصلة وننظر إلى الرقم الثالث.")}],
["رتبة المقدار","تقدير ناتج قسمة",()=>{let a=r(20,99),b=r(2,9);return Q("أفضل تقدير لـ "+a+" ÷ "+b+" هو؟",Math.round(a/b),"نقارن الناتج بالقيم القريبة لتقديره ذهنيًا.")}],
["صحيح أم خطأ","فهم القسمة الإقليدية",()=>Q("في القسمة الإقليدية يجب أن يكون الباقي أصغر من القاسم.", "صحيح","هذه من شروط القسمة الإقليدية.",["صحيح","خطأ"])],
["سلسلة العمليات","عمليات متعددة",()=>{let a=r(2,15),b=r(2,10);return Q(a+" × "+b+" ÷ "+b+" = ؟",a,"ننجز الضرب والقسمة من اليسار إلى اليمين؛ هنا الناتج يساوي العدد الأول.") }],
["المحقق الحسابي","كشف الخطأ في القسمة",()=>{let d=r(2,9),q=r(2,12),n=d*q;return Q("قال تلميذ إن "+n+" ÷ "+d+" = "+(q+1)+". هل إجابته صحيحة؟","لا","نختبر النتيجة بضرب الخارج في القاسم.",["نعم","لا"]) }],
["اختبار المكتسبات","تقويم شامل للمقطع",()=>A[r(0,20)][2]()]
];
function Q(prompt,answer,why,labels){return {prompt,answer,why,labels}}
let game=0,score=0,round=1,question,locked=false,finished=false;
const list=$("game-list"),play=$("play-area");
A.forEach((g,i)=>{let b=document.createElement("button");b.className="level-card";b.type="button";let n=document.createElement("span");n.className="num";n.textContent=String(i+1).padStart(2,"0");let h=document.createElement("h3");h.textContent=g[0];let p=document.createElement("p");p.textContent=g[1];b.append(n,h,p);b.onclick=()=>start(i);list.append(b)});
function best(){try{return Number(localStorage.getItem("ostoragames-s3-best-"+game)||0)}catch(e){return 0}}
function start(i){game=i;score=0;round=1;finished=false;$("next").textContent="السؤال التالي";$("score").textContent=0;$("best-score").textContent=best();$("active-title").textContent=A[i][0];$("game-number").textContent="اللعبة "+(i+1)+" من 22";$("game-instruction").textContent=A[i][1];$("mode-label").textContent="الأعداد الطبيعية والعشرية";list.classList.add("hidden");play.classList.remove("hidden");nextQ();play.scrollIntoView({behavior:"smooth"})}
function opts(){if(question.labels)return [...question.labels].sort(()=>Math.random()-.5);let s=new Set([question.answer]);while(s.size<4){let d=r(1,Math.max(3,Math.ceil(Math.abs(question.answer)*.2)));s.add(Math.round((question.answer+(Math.random()>.5?d:-d))*1000)/1000)}return [...s].sort(()=>Math.random()-.5)}
function nextQ(){locked=false;question=A[game][2]();$("round").textContent=round;$("prompt").textContent=question.prompt;$("feedback").textContent="";let area=$("answer-area");area.replaceChildren();opts().forEach(v=>{let b=document.createElement("button");b.className="answer-option";b.type="button";b.textContent=String(v).replace(".",",");b.onclick=()=>check(v,b);area.append(b)})}
function check(v,b){if(locked)return;locked=true;let ok=typeof question.answer==="number"?Math.abs(Number(v)-question.answer)<.001:v===question.answer;if(ok){score+=10;$("score").textContent=score;if(score>best())try{localStorage.setItem("ostoragames-s3-best-"+game,score)}catch(e){}$("best-score").textContent=best();$("feedback").textContent="إجابة صحيحة! "+question.why;b.classList.add("correct")}else{$("feedback").textContent="ليست صحيحة. "+question.why+" الإجابة: "+question.answer;b.classList.add("wrong")}}
$("next").onclick=()=>{if(finished){score=0;round=1;finished=false;$("score").textContent=0;$("next").textContent="السؤال التالي";nextQ();return;}if(!locked){$("feedback").textContent="أجب عن السؤال الحالي أولًا.";return;}if(round===10){finished=true;$("feedback").textContent="انتهت الجولة! نتيجتك "+score+" من 100. أفضل نتيجة: "+best();$("next").textContent="إعادة الجولة";return;}round++;nextQ()};
$("hint").onclick=()=>{$("feedback").textContent="تلميح: "+question.why};
$("back-list").onclick=()=>{play.classList.add("hidden");list.classList.remove("hidden");list.scrollIntoView({behavior:"smooth"})};
})();
