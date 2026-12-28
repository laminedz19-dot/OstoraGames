(function(){
"use strict";
const G=[
{"name":"قوة العدد 10","prompt":"ما قيمة 10³؟","answer":"1000","choices":["100","1000","10000"],"hint":"10³ = 10 × 10 × 10."},
{"name":"أس موجب","prompt":"اكتب 10⁴ على شكل عدد عشري.","answer":"10000","choices":["1000","10000","100000"],"hint":"نضع 1 متبوعا بأربعة أصفار."},
{"name":"أس سالب","prompt":"ما قيمة 10⁻²؟","answer":"0,01","choices":["0,1","0,01","0,001"],"hint":"10⁻² = 1/10²."},
{"name":"قوة سالبة أخرى","prompt":"ما قيمة 10⁻³؟","answer":"0,001","choices":["0,01","0,001","0,0001"],"hint":"10⁻³ = 1/1000."},
{"name":"ضرب قوتين لهما نفس الأساس","prompt":"بسّط: 10² × 10³.","answer":"10⁵","choices":["10⁶","10⁵","10"],"hint":"عند ضرب قوتين لهما نفس الأساس نجمع الأسين."},
{"name":"قسمة قوتين لهما نفس الأساس","prompt":"بسّط: 10⁶ ÷ 10².","answer":"10⁴","choices":["10³","10⁴","10⁸"],"hint":"عند قسمة قوتين لهما نفس الأساس نطرح الأسين."},
{"name":"قوة قوة","prompt":"بسّط: (10²)³.","answer":"10⁶","choices":["10⁵","10⁶","10⁸"],"hint":"قوة قوة: نضرب الأسين."},
{"name":"قوة جداء","prompt":"أي مساواة صحيحة؟","answer":"(2 × 5)³ = 2³ × 5³","choices":["(2 × 5)³ = 2³ + 5³","(2 × 5)³ = 2³ × 5³","(2 × 5)³ = 2 × 5³"],"hint":"قوة جداء تساوي جداء القوتين."},
{"name":"قوة كسر","prompt":"ما قيمة (1/10)²؟","answer":"1/100","choices":["1/20","1/100","1/1000"],"hint":"نربع البسط والمقام."},
{"name":"الكتابة باستعمال قوة 10","prompt":"اكتب 50000 باستعمال قوة للعدد 10.","answer":"5 × 10⁴","choices":["5 × 10³","5 × 10⁴","50 × 10⁴"],"hint":"50000 = 5 × 10000."},
{"name":"الكتابة العلمية","prompt":"أي كتابة علمية صحيحة للعدد 345000؟","answer":"3,45 × 10⁵","choices":["34,5 × 10⁴","3,45 × 10⁵","0,345 × 10⁶"],"hint":"العدد الأول يجب أن يكون أكبر أو يساوي 1 وأصغر من 10."},
{"name":"كتابة عدد صغير","prompt":"اكتب 0,00072 بالكتابة العلمية.","answer":"7,2 × 10⁻⁴","choices":["7,2 × 10⁻³","7,2 × 10⁻⁴","72 × 10⁻⁴"],"hint":"نحرك الفاصلة أربع مراتب إلى اليمين، لذلك الأس −4."},
{"name":"الانتقال من الكتابة العلمية","prompt":"ما العدد الذي تمثله 4,6 × 10³؟","answer":"4600","choices":["460","4600","46000"],"hint":"نحرك الفاصلة ثلاث مراتب إلى اليمين."},
{"name":"عدد بالأس السالب","prompt":"ما العدد الذي تمثله 8 × 10⁻²؟","answer":"0,08","choices":["0,8","0,08","0,008"],"hint":"نحرك الفاصلة مرتبتين إلى اليسار."},
{"name":"رتبة مقدار","prompt":"أي رتبة مقدار مناسبة للعدد 78000؟","answer":"10⁵","choices":["10³","10⁴","10⁵"],"hint":"78000 أقرب إلى 100000 من 10000."},
{"name":"مقارنة قوتين","prompt":"أي العددين أكبر: 10⁵ أم 10³؟","answer":"10⁵","choices":["10⁵","10³","متساويان"],"hint":"لأن الأساس 10 أكبر من 1، تكبر القوة بزيادة الأس."},
{"name":"كتابة جداء على شكل قوة","prompt":"اكتب 10 × 10 × 10 × 10 × 10 على شكل قوة.","answer":"10⁵","choices":["10⁴","10⁵","10¹⁰"],"hint":"عدد العوامل المتساوية هو الأس."},
{"name":"تبسيط جداء قوى","prompt":"بسّط: 10⁻² × 10⁵.","answer":"10³","choices":["10⁻¹⁰","10³","10⁷"],"hint":"نجمع الأسين: −2 + 5 = 3."},
{"name":"تبسيط قسمة قوى","prompt":"بسّط: 10³ ÷ 10⁵.","answer":"10⁻²","choices":["10²","10⁻²","10⁸"],"hint":"نطرح الأسين: 3 − 5 = −2."},
{"name":"تقدير عدد","prompt":"العدد 0,000009 يكتب باستعمال قوة 10 على شكل…","answer":"9 × 10⁻⁶","choices":["9 × 10⁻⁵","9 × 10⁻⁶","9 × 10⁶"],"hint":"نحرك الفاصلة ست مراتب إلى اليمين."},
{"name":"تطبيق في المسافات","prompt":"سرعة الضوء تقريبا 300000 km/s. ما كتابتها العلمية؟","answer":"3 × 10⁵ km/s","choices":["3 × 10⁴ km/s","3 × 10⁵ km/s","30 × 10⁵ km/s"],"hint":"300000 = 3 × 100000."},
{"name":"التقريب باستعمال رتبة المقدار","prompt":"إذا كان عدد سكان مدينة 498000 نسمة، فما رتبة المقدار الأقرب؟","answer":"500000","choices":["50000","500000","5000000"],"hint":"نقرب إلى أقرب مئة ألف."}
],$=id=>document.getElementById(id);
let game=0,score=0,round=1,current,locked=false,finished=false;
const list=$("game-list"),play=$("play-area");
G.forEach((g,i)=>{const card=document.createElement("article");card.className="activity-card";const n=document.createElement("span");n.className="num";n.textContent=String(i+1).padStart(2,"0");const h=document.createElement("h3");h.textContent=g.name;const p=document.createElement("p");p.className="activity-explanation";p.textContent=g.explanation||g.hint||g.prompt;const q=document.createElement("p");q.className="activity-question";q.textContent=g.prompt;const b=document.createElement("button");b.type="button";b.className="primary-button activity-enter";b.textContent="الدخول للعبة";b.addEventListener("click",()=>start(i));card.append(n,h,p,q,b);list.append(card)});
function best(){try{return Number(localStorage.getItem("ostoragames-g3s3-"+game)||0)}catch(e){return 0}}
function start(i){game=i;score=0;round=1;finished=false;$("next").textContent="السؤال التالي";$("score").textContent=0;$("best-score").textContent=best();$("active-title").textContent=G[i].name;$("game-number").textContent="النشاط "+(i+1)+" من 22";$("game-instruction").textContent=G[i].prompt;list.classList.add("hidden");play.classList.remove("hidden");nextQ();play.scrollIntoView({behavior:"smooth"})}
function nextQ(){locked=false;const index=(game+round-1)%G.length;current=G[index];$("active-title").textContent=current.name;$("game-number").textContent="النشاط "+(index+1)+" من 22";$("game-instruction").textContent="نشاط الجولة: "+current.name+" · جولة متنوعة تبدأ من النشاط المختار";$("round").textContent=round;$("prompt").textContent=current.prompt;$("feedback").textContent="";const area=$("answer-area");area.replaceChildren();current.choices.slice().sort(()=>Math.random()-.5).forEach(value=>{const b=document.createElement("button");b.type="button";b.className="answer-option";b.textContent=value;b.onclick=()=>check(value,b);area.append(b)});$("best-score").textContent=best()}
function check(value,button){if(locked)return;locked=true;document.querySelectorAll("#answer-area button").forEach(option=>{option.disabled=true;});if(value===current.answer){score+=10;$("score").textContent=score;if(score>best())try{localStorage.setItem("ostoragames-g3s3-"+game,String(score))}catch(e){}$("feedback").textContent="إجابة صحيحة! "+current.hint;button.classList.add("correct")}else{$("feedback").textContent="الإجابة الصحيحة: "+current.answer+". "+current.hint;button.classList.add("wrong")}}
$("next").onclick=()=>{if(finished){score=0;round=1;finished=false;$("score").textContent=0;$("next").textContent="السؤال التالي";nextQ();return}if(!locked){$("feedback").textContent="أجب عن السؤال الحالي أولا.";return}if(round===10){finished=true;$("feedback").textContent="انتهت الجولة! نتيجتك "+score+" من 100. أفضل نتيجة: "+best();$("next").textContent="إعادة الجولة";return}round++;nextQ()};
$("hint").onclick=()=>$("feedback").textContent="تلميح: "+current.hint;
$("back-list").onclick=()=>{play.classList.add("hidden");list.classList.remove("hidden");list.scrollIntoView({behavior:"smooth"})};
})();