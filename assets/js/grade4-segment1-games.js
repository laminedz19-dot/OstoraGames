(function(){
"use strict";
const G=[
{"name":"قواسم عدد طبيعي","prompt":"أي عدد من الأعداد التالية قاسم للعدد 36؟","answer":"9","choices":["5","9","10"],"hint":"36 ÷ 9 = 4 دون باق."},
{"name":"القاسم المشترك الأكبر","prompt":"ما القاسم المشترك الأكبر للعددين 18 و24؟","answer":"6","choices":["3","6","12"],"hint":"قواسمهما المشتركة: 1 و2 و3 و6."},
{"name":"قواسم مشتركة","prompt":"ما أكبر عدد يقسم 30 و45 معا؟","answer":"15","choices":["5","10","15"],"hint":"15 يقسم 30 و45، ولا يوجد قاسم مشترك أكبر."},
{"name":"خوارزمية الطرح","prompt":"باستعمال الطرح المتتالي، ما القاسم المشترك الأكبر للعددين 20 و12؟","answer":"4","choices":["2","4","6"],"hint":"20−12=8، ثم 12−8=4، و8−4=4."},
{"name":"القسمة الإقليدية","prompt":"في القسمة الإقليدية لـ 37 على 5، ما الباقي؟","answer":"2","choices":["1","2","3"],"hint":"37 = 5×7 + 2."},
{"name":"عددان أوليان فيما بينهما","prompt":"أي زوج من العددين أوليان فيما بينهما؟","answer":"8 و15","choices":["8 و12","8 و15","9 و15"],"hint":"القاسم المشترك الأكبر للعددين 8 و15 هو 1."},
{"name":"اختزال كسر بالقاسم الأكبر","prompt":"اختزل الكسر 24/36 إلى أبسط صورة.","answer":"2/3","choices":["2/3","3/4","4/6"],"hint":"نقسم البسط والمقام على 12."},
{"name":"العدد الأولي","prompt":"أي عدد مما يلي أولي؟","answer":"17","choices":["15","17","21"],"hint":"العدد الأولي له قاسمان موجبان فقط: 1 ونفسه."},
{"name":"الجذر التربيعي","prompt":"ما الجذر التربيعي الرئيسي للعدد 81؟","answer":"9","choices":["8","9","10"],"hint":"9 × 9 = 81."},
{"name":"مربع عدد","prompt":"ما مربع العدد 12؟","answer":"144","choices":["24","124","144"],"hint":"12² = 12 × 12."},
{"name":"تبسيط جذر تربيعي","prompt":"بسّط: √49.","answer":"7","choices":["6","7","8"],"hint":"7² = 49 والجذر التربيعي الرئيسي غير سالب."},
{"name":"جذر عدد غير مربع كامل","prompt":"بين أي عددين صحيحين يقع √20؟","answer":"بين 4 و5","choices":["بين 3 و4","بين 4 و5","بين 5 و6"],"hint":"16 < 20 < 25."},
{"name":"مقارنة جذور","prompt":"أي العددين أكبر: √25 أم √36؟","answer":"√36","choices":["√25","√36","متساويان"],"hint":"√25 = 5 و√36 = 6."},
{"name":"معادلة من الشكل x² = b","prompt":"حل المعادلة x² = 49 في الأعداد الحقيقية.","answer":"x = −7 أو x = 7","choices":["x = 7 فقط","x = −7 أو x = 7","x = −49 أو x = 49"],"hint":"مربعا كل من 7 و−7 يساوي 49."},
{"name":"معادلة جذرية بسيطة","prompt":"إذا كان x² = 0، فما قيمة x؟","answer":"0","choices":["−1","0","1"],"hint":"العدد الوحيد الذي مربعه صفر هو صفر."},
{"name":"جداء جذرين","prompt":"احسب: √4 × √9.","answer":"6","choices":["5","6","13"],"hint":"√4 = 2 و√9 = 3."},
{"name":"جذر جداء","prompt":"احسب √(25 × 4).","answer":"10","choices":["5","10","20"],"hint":"25 × 4 = 100 و√100 = 10."},
{"name":"تبسيط جذر","prompt":"بسّط: √72.","answer":"6√2","choices":["3√2","6√2","8√2"],"hint":"72 = 36 × 2، إذن √72 = 6√2."},
{"name":"جمع جذور متشابهة","prompt":"بسط: 3√5 + 2√5.","answer":"5√5","choices":["5√10","5√5","6√5"],"hint":"نجمع المعاملين لأن الجذرين متشابهان."},
{"name":"طرح جذور متشابهة","prompt":"بسط: 7√3 − 4√3.","answer":"3√3","choices":["3√3","3√0","11√3"],"hint":"نطرح المعاملين ونحتفظ بالجذر نفسه."},
{"name":"جعل المقام ناطقا","prompt":"اكتب 1/√2 بمقام ناطق.","answer":"√2/2","choices":["1/2","√2/2","2/√2"],"hint":"نضرب البسط والمقام في √2."},
{"name":"تطبيق على الجذور","prompt":"مربع مساحته 64 cm². ما طول ضلعه؟","answer":"8 cm","choices":["6 cm","8 cm","16 cm"],"hint":"طول الضلع هو الجذر التربيعي للمساحة."}
],$=id=>document.getElementById(id);
let game=0,score=0,round=1,current,locked=false,finished=false;
const list=$("game-list"),play=$("play-area");
G.forEach((g,i)=>{const card=document.createElement("article");card.className="activity-card";const n=document.createElement("span");n.className="num";n.textContent=String(i+1).padStart(2,"0");const h=document.createElement("h3");h.textContent=g.name;const p=document.createElement("p");p.className="activity-explanation";p.textContent=g.explanation||g.hint||g.prompt;const q=document.createElement("p");q.className="activity-question";q.textContent=g.prompt;const b=document.createElement("button");b.type="button";b.className="primary-button activity-enter";b.textContent="الدخول للعبة";b.addEventListener("click",()=>start(i));card.append(n,h,p,q,b);list.append(card)});
function best(){try{return Number(localStorage.getItem("ostoragames-g4s1-"+game)||0)}catch(e){return 0}}
function start(i){game=i;score=0;round=1;finished=false;$("next").textContent="السؤال التالي";$("score").textContent=0;$("best-score").textContent=best();$("active-title").textContent=G[i].name;$("game-number").textContent="النشاط "+(i+1)+" من 22";$("game-instruction").textContent=G[i].prompt;list.classList.add("hidden");play.classList.remove("hidden");nextQ();play.scrollIntoView({behavior:"smooth"})}
function nextQ(){locked=false;const index=(game+round-1)%G.length;current=G[index];$("active-title").textContent=current.name;$("game-number").textContent="النشاط "+(index+1)+" من 22";$("game-instruction").textContent="نشاط الجولة: "+current.name+" · جولة متنوعة تبدأ من النشاط المختار";$("round").textContent=round;$("prompt").textContent=current.prompt;$("feedback").textContent="";const area=$("answer-area");area.replaceChildren();current.choices.slice().sort(()=>Math.random()-.5).forEach(value=>{const b=document.createElement("button");b.type="button";b.className="answer-option";b.textContent=value;b.onclick=()=>check(value,b);area.append(b)});$("best-score").textContent=best()}
function check(value,button){if(locked)return;locked=true;document.querySelectorAll("#answer-area button").forEach(option=>{option.disabled=true;});if(value===current.answer){score+=10;$("score").textContent=score;if(score>best())try{localStorage.setItem("ostoragames-g4s1-"+game,String(score))}catch(e){}$("feedback").textContent="إجابة صحيحة! "+current.hint;button.classList.add("correct")}else{$("feedback").textContent="الإجابة الصحيحة: "+current.answer+". "+current.hint;button.classList.add("wrong")}}
$("next").onclick=()=>{if(finished){score=0;round=1;finished=false;$("score").textContent=0;$("next").textContent="السؤال التالي";nextQ();return}if(!locked){$("feedback").textContent="أجب عن السؤال الحالي أولا.";return}if(round===10){finished=true;$("feedback").textContent="انتهت الجولة! نتيجتك "+score+" من 100. أفضل نتيجة: "+best();$("next").textContent="إعادة الجولة";return}round++;nextQ()};
$("hint").onclick=()=>$("feedback").textContent="تلميح: "+current.hint;
$("back-list").onclick=()=>{play.classList.add("hidden");list.classList.remove("hidden");list.scrollIntoView({behavior:"smooth"})};
})();