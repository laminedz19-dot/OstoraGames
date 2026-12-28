(function(){
"use strict";
const G=[
{"name":"المتطابقة الشهيرة الأولى","prompt":"ما النشر الصحيح لـ (a + b)²؟","answer":"a² + 2ab + b²","choices":["a² + b²","a² + 2ab + b²","a² − 2ab + b²"],"hint":"مربع مجموع حدين يساوي مربع الأول زائد ضعف الجداء زائد مربع الثاني."},
{"name":"المتطابقة الشهيرة الثانية","prompt":"ما النشر الصحيح لـ (a − b)²؟","answer":"a² − 2ab + b²","choices":["a² + 2ab + b²","a² − 2ab + b²","a² − b²"],"hint":"مربع الفرق يساوي مربع الأول ناقص ضعف الجداء زائد مربع الثاني."},
{"name":"فرق مربعين","prompt":"انشر: (x + 3)(x − 3).","answer":"x² − 9","choices":["x² + 9","x² − 9","x² − 6x + 9"],"hint":"(a+b)(a−b) = a² − b²."},
{"name":"نشر عبارة","prompt":"انشر: (x + 4)².","answer":"x² + 8x + 16","choices":["x² + 16","x² + 8x + 16","x² + 4x + 16"],"hint":"x² + 2×x×4 + 4²."},
{"name":"نشر مربع فرق","prompt":"انشر: (2x − 3)².","answer":"4x² − 12x + 9","choices":["4x² − 6x + 9","4x² − 12x + 9","4x² + 12x + 9"],"hint":"(2x)² − 2×2x×3 + 3²."},
{"name":"تحليل عامل مشترك","prompt":"حلل العبارة: 3x + 6.","answer":"3(x + 2)","choices":["3(x + 6)","3(x + 2)","x(3 + 6)"],"hint":"نستخرج العامل المشترك 3."},
{"name":"تحليل فرق مربعين","prompt":"حلل: x² − 25.","answer":"(x − 5)(x + 5)","choices":["(x − 5)²","(x − 5)(x + 5)","(x + 25)(x − 1)"],"hint":"فرق مربعين: a² − b² = (a−b)(a+b)."},
{"name":"تحليل ثلاثي الحدود","prompt":"حلل: x² + 6x + 9.","answer":"(x + 3)²","choices":["(x + 9)²","(x + 3)²","(x − 3)²"],"hint":"هذه متطابقة مربع مجموع: x² + 2×3×x + 3²."},
{"name":"حساب قيمة عبارة منشورة","prompt":"احسب (x + 2)² عندما x = 3.","answer":"25","choices":["15","20","25"],"hint":"(3 + 2)² = 5²."},
{"name":"المعادلة والجداء المعدوم","prompt":"إذا كان (x − 4)(x + 2) = 0، فما حلولا المعادلة؟","answer":"x = 4 أو x = −2","choices":["x = 4 فقط","x = −2 فقط","x = 4 أو x = −2"],"hint":"الجداء معدوم إذا كان أحد العاملين معدوما."},
{"name":"حل معادلة جداء","prompt":"حل: (2x − 6)(x + 1) = 0.","answer":"x = 3 أو x = −1","choices":["x = 3 فقط","x = −1 فقط","x = 3 أو x = −1"],"hint":"نحل 2x−6=0 أو x+1=0."},
{"name":"حل معادلة خطية","prompt":"حل: 5x + 2 = 17.","answer":"x = 3","choices":["x = 2","x = 3","x = 5"],"hint":"نطرح 2 ثم نقسم على 5."},
{"name":"معادلة بأقواس","prompt":"حل: 3(x − 2) = 12.","answer":"x = 6","choices":["x = 4","x = 6","x = 8"],"hint":"نقسم على 3 ثم نضيف 2."},
{"name":"معادلة بحدين","prompt":"حل: 4x − 7 = 2x + 5.","answer":"x = 6","choices":["x = 4","x = 6","x = 12"],"hint":"نجمع حدود x في طرف والأعداد في الطرف الآخر."},
{"name":"التحقق من حل معادلة","prompt":"هل x = 2 حل للمعادلة 3x + 1 = 7؟","answer":"نعم","choices":["نعم","لا","كل الأعداد حلول"],"hint":"3×2 + 1 = 7."},
{"name":"حل متراجحة","prompt":"حل: x + 4 > 9.","answer":"x > 5","choices":["x > 5","x < 5","x > 13"],"hint":"نطرح 4 من الطرفين."},
{"name":"متراجحة بمعامل موجب","prompt":"حل: 3x ≤ 12.","answer":"x ≤ 4","choices":["x ≤ 4","x ≥ 4","x ≤ 9"],"hint":"نقسم على 3 دون تغيير اتجاه المتراجحة."},
{"name":"متراجحة بمعامل سالب","prompt":"حل: −2x < 8.","answer":"x > −4","choices":["x < −4","x > −4","x > 4"],"hint":"عند القسمة على عدد سالب نعكس اتجاه المتراجحة."},
{"name":"تمثيل حلول متراجحة","prompt":"أي وصف يمثل حلول x ≥ 2؟","answer":"كل الأعداد الأكبر من أو تساوي 2","choices":["كل الأعداد الأصغر من 2","كل الأعداد الأكبر من أو تساوي 2","العدد 2 فقط"],"hint":"الرمز ≥ يعني أكبر من أو يساوي."},
{"name":"وضعية بمعادلة","prompt":"مجموع عدد ومثليه يساوي 21. ما العدد؟","answer":"7","choices":["6","7","9"],"hint":"x + 2x = 21، أي 3x = 21."},
{"name":"تحليل ثم حل","prompt":"حل المعادلة x² − 16 = 0.","answer":"x = −4 أو x = 4","choices":["x = 4 فقط","x = −4 أو x = 4","x = −16 أو x = 16"],"hint":"نحلل فرق مربعين: (x−4)(x+4)=0."},
{"name":"مساواة ومتطابقة","prompt":"هل المساواة (x + 1)² = x² + 2x + 1 صحيحة لكل x؟","answer":"نعم، متطابقة","choices":["نعم، متطابقة","صحيحة عند x=0 فقط","خاطئة دائما"],"hint":"هذه إحدى المتطابقات الشهيرة."}
],$=id=>document.getElementById(id);
let game=0,score=0,round=1,current,locked=false,finished=false;
const list=$("game-list"),play=$("play-area");
G.forEach((g,i)=>{const card=document.createElement("article");card.className="activity-card";const n=document.createElement("span");n.className="num";n.textContent=String(i+1).padStart(2,"0");const h=document.createElement("h3");h.textContent=g.name;const p=document.createElement("p");p.className="activity-explanation";p.textContent=g.explanation||g.hint||g.prompt;const q=document.createElement("p");q.className="activity-question";q.textContent=g.prompt;const b=document.createElement("button");b.type="button";b.className="primary-button activity-enter";b.textContent="الدخول للعبة";b.addEventListener("click",()=>start(i));card.append(n,h,p,q,b);list.append(card)});
function best(){try{return Number(localStorage.getItem("ostoragames-g4s3-"+game)||0)}catch(e){return 0}}
function start(i){game=i;score=0;round=1;finished=false;$("next").textContent="السؤال التالي";$("score").textContent=0;$("best-score").textContent=best();$("active-title").textContent=G[i].name;$("game-number").textContent="النشاط "+(i+1)+" من 22";$("game-instruction").textContent=G[i].prompt;list.classList.add("hidden");play.classList.remove("hidden");nextQ();play.scrollIntoView({behavior:"smooth"})}
function nextQ(){locked=false;const index=(game+round-1)%G.length;current=G[index];$("active-title").textContent=current.name;$("game-number").textContent="النشاط "+(index+1)+" من 22";$("game-instruction").textContent="نشاط الجولة: "+current.name+" · جولة متنوعة تبدأ من النشاط المختار";$("round").textContent=round;$("prompt").textContent=current.prompt;$("feedback").textContent="";const area=$("answer-area");area.replaceChildren();current.choices.slice().sort(()=>Math.random()-.5).forEach(value=>{const b=document.createElement("button");b.type="button";b.className="answer-option";b.textContent=value;b.onclick=()=>check(value,b);area.append(b)});$("best-score").textContent=best()}
function check(value,button){if(locked)return;locked=true;document.querySelectorAll("#answer-area button").forEach(option=>{option.disabled=true;});if(value===current.answer){score+=10;$("score").textContent=score;if(score>best())try{localStorage.setItem("ostoragames-g4s3-"+game,String(score))}catch(e){}$("feedback").textContent="إجابة صحيحة! "+current.hint;button.classList.add("correct")}else{$("feedback").textContent="الإجابة الصحيحة: "+current.answer+". "+current.hint;button.classList.add("wrong")}}
$("next").onclick=()=>{if(finished){score=0;round=1;finished=false;$("score").textContent=0;$("next").textContent="السؤال التالي";nextQ();return}if(!locked){$("feedback").textContent="أجب عن السؤال الحالي أولا.";return}if(round===10){finished=true;$("feedback").textContent="انتهت الجولة! نتيجتك "+score+" من 100. أفضل نتيجة: "+best();$("next").textContent="إعادة الجولة";return}round++;nextQ()};
$("hint").onclick=()=>$("feedback").textContent="تلميح: "+current.hint;
$("back-list").onclick=()=>{play.classList.add("hidden");list.classList.remove("hidden");list.scrollIntoView({behavior:"smooth"})};
})();