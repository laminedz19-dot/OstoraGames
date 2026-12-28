(function(){
"use strict";
const G=[
{"name":"التناسبية والتمثيل البياني","prompt":"كيف يكون تمثيل وضعية تناسبية في معلم، إذا مثلنا الكمية الثانية بدلالة الأولى؟","answer":"مستقيم يمر بالمبدأ","choices":["مستقيم لا يمر بالمبدأ","مستقيم يمر بالمبدأ","دائرة"],"hint":"تمثيل التناسبية يكون مستقيما يمر بنقطة الأصل."},
{"name":"معامل التناسبية","prompt":"إذا كانت y = 4x، فما معامل التناسبية؟","answer":"4","choices":["x","4","y"],"hint":"المعامل هو العدد المضروب في x."},
{"name":"السرعة المتوسطة","prompt":"قطع جسم 120 km في ساعتين. ما سرعته المتوسطة؟","answer":"60 km/h","choices":["40 km/h","60 km/h","120 km/h"],"hint":"السرعة = المسافة ÷ الزمن."},
{"name":"حساب المسافة","prompt":"سيارة تسير بسرعة ثابتة 70 km/h لمدة 3 ساعات. ما المسافة المقطوعة؟","answer":"210 km","choices":["73 km","140 km","210 km"],"hint":"المسافة = السرعة × الزمن."},
{"name":"حساب الزمن","prompt":"قطع دراج 90 km بسرعة متوسطة 30 km/h. كم استغرق؟","answer":"3 h","choices":["2 h","3 h","4 h"],"hint":"الزمن = المسافة ÷ السرعة."},
{"name":"تحويل km/h إلى m/s","prompt":"حوّل 36 km/h إلى m/s.","answer":"10 m/s","choices":["6 m/s","10 m/s","12 m/s"],"hint":"نقسم القيمة على 3,6."},
{"name":"تحويل m/s إلى km/h","prompt":"حوّل 5 m/s إلى km/h.","answer":"18 km/h","choices":["10 km/h","18 km/h","25 km/h"],"hint":"نضرب القيمة في 3,6."},
{"name":"الحركة المنتظمة","prompt":"في حركة منتظمة، كيف تتغير المسافة المقطوعة مع الزمن؟","answer":"تتناسب طرديا مع الزمن","choices":["تتناسب طرديا مع الزمن","تبقى ثابتة مهما مر الزمن","تتناقص دائما"],"hint":"السرعة ثابتة، لذلك المسافة = السرعة × الزمن."},
{"name":"نسبة مئوية","prompt":"احسب 15% من 200.","answer":"30","choices":["15","30","45"],"hint":"200 × 15/100 = 30."},
{"name":"زيادة بنسبة مئوية","prompt":"زاد ثمن 500 DA بنسبة 10%. ما مقدار الزيادة؟","answer":"50 DA","choices":["10 DA","50 DA","100 DA"],"hint":"احسب 10% من 500."},
{"name":"الثمن بعد الزيادة","prompt":"ثمن سلعة 500 DA وزاد 10%. ما الثمن الجديد؟","answer":"550 DA","choices":["510 DA","550 DA","600 DA"],"hint":"نضيف الزيادة 50 DA إلى الثمن الأصلي."},
{"name":"التكرار النسبي","prompt":"في عينة من 40 شخصا، اختار 10 أشخاص اللون الأزرق. ما التواتر؟","answer":"0,25","choices":["0,1","0,25","0,4"],"hint":"التواتر = 10 ÷ 40."},
{"name":"التكرار المئوي","prompt":"إذا كان تواتر فئة 0,3، فما نسبتها المئوية؟","answer":"30%","choices":["3%","30%","300%"],"hint":"نضرب التواتر في 100."},
{"name":"المتوسط الحسابي","prompt":"احسب متوسط القيم 5 و7 و8 و10.","answer":"7,5","choices":["7","7,5","8"],"hint":"مجموع القيم 30 ونقسمه على 4."},
{"name":"الوسيط","prompt":"ما وسيط السلسلة المرتبة 1، 3، 5، 7، 9؟","answer":"5","choices":["3","5","7"],"hint":"القيمة الوسطى هي الوسيط."},
{"name":"المدى الإحصائي","prompt":"ما مدى السلسلة 12، 15، 18، 20؟","answer":"8","choices":["5","8","20"],"hint":"المدى = 20 − 12."},
{"name":"المنوال","prompt":"في السلسلة 2، 4، 4، 4، 7، 9، ما المنوال؟","answer":"4","choices":["2","4","9"],"hint":"المنوال هو القيمة الأكثر تكرارا."},
{"name":"تجميع المعطيات في فئات","prompt":"لماذا نجمع قيما كثيرة في فئات إحصائية؟","answer":"لتسهيل تنظيمها وقراءتها","choices":["لتغيير القيم الأصلية","لتسهيل تنظيمها وقراءتها","لإلغاء التكرارات"],"hint":"التجميع يساعد على تلخيص سلسلة كبيرة."},
{"name":"التكرار في فئة","prompt":"إذا احتوت فئة عمرية على 8 أفراد، فما تكرارها؟","answer":"8","choices":["4","8","16"],"hint":"التكرار هو عدد العناصر التي تنتمي إلى الفئة."},
{"name":"مجموع التواترات","prompt":"ما مجموع تواترات جميع فئات سلسلة إحصائية؟","answer":"1","choices":["0","1","100"],"hint":"مجموع التواترات يساوي 1 أو 100%."},
{"name":"قراءة مخطط","prompt":"أي تمثيل مناسب لمقارنة سرعات خمس سيارات؟","answer":"مخطط بالأعمدة","choices":["مخطط بالأعمدة","مستقيم مدرج فقط","دائرة هندسية"],"hint":"الأعمدة تسمح بمقارنة قيم منفصلة."},
{"name":"مسألة سرعة","prompt":"قطار يقطع 240 km في 4 ساعات بحركة منتظمة. ما سرعته؟","answer":"60 km/h","choices":["40 km/h","60 km/h","80 km/h"],"hint":"240 ÷ 4 = 60."}
],$=id=>document.getElementById(id);
let game=0,score=0,round=1,current,locked=false,finished=false;
const list=$("game-list"),play=$("play-area");
G.forEach((g,i)=>{const card=document.createElement("article");card.className="activity-card";const n=document.createElement("span");n.className="num";n.textContent=String(i+1).padStart(2,"0");const h=document.createElement("h3");h.textContent=g.name;const p=document.createElement("p");p.className="activity-explanation";p.textContent=g.explanation||g.hint||g.prompt;const q=document.createElement("p");q.className="activity-question";q.textContent=g.prompt;const b=document.createElement("button");b.type="button";b.className="primary-button activity-enter";b.textContent="الدخول للعبة";b.addEventListener("click",()=>start(i));card.append(n,h,p,q,b);list.append(card)});
function best(){try{return Number(localStorage.getItem("ostoragames-g3s7-"+game)||0)}catch(e){return 0}}
function start(i){game=i;score=0;round=1;finished=false;$("next").textContent="السؤال التالي";$("score").textContent=0;$("best-score").textContent=best();$("active-title").textContent=G[i].name;$("game-number").textContent="النشاط "+(i+1)+" من 22";$("game-instruction").textContent=G[i].prompt;list.classList.add("hidden");play.classList.remove("hidden");nextQ();play.scrollIntoView({behavior:"smooth"})}
function nextQ(){locked=false;const index=(game+round-1)%G.length;current=G[index];$("active-title").textContent=current.name;$("game-number").textContent="النشاط "+(index+1)+" من 22";$("game-instruction").textContent="نشاط الجولة: "+current.name+" · جولة متنوعة تبدأ من النشاط المختار";$("round").textContent=round;$("prompt").textContent=current.prompt;$("feedback").textContent="";const area=$("answer-area");area.replaceChildren();current.choices.slice().sort(()=>Math.random()-.5).forEach(value=>{const b=document.createElement("button");b.type="button";b.className="answer-option";b.textContent=value;b.onclick=()=>check(value,b);area.append(b)});$("best-score").textContent=best()}
function check(value,button){if(locked)return;locked=true;document.querySelectorAll("#answer-area button").forEach(option=>{option.disabled=true;});if(value===current.answer){score+=10;$("score").textContent=score;if(score>best())try{localStorage.setItem("ostoragames-g3s7-"+game,String(score))}catch(e){}$("feedback").textContent="إجابة صحيحة! "+current.hint;button.classList.add("correct")}else{$("feedback").textContent="الإجابة الصحيحة: "+current.answer+". "+current.hint;button.classList.add("wrong")}}
$("next").onclick=()=>{if(finished){score=0;round=1;finished=false;$("score").textContent=0;$("next").textContent="السؤال التالي";nextQ();return}if(!locked){$("feedback").textContent="أجب عن السؤال الحالي أولا.";return}if(round===10){finished=true;$("feedback").textContent="انتهت الجولة! نتيجتك "+score+" من 100. أفضل نتيجة: "+best();$("next").textContent="إعادة الجولة";return}round++;nextQ()};
$("hint").onclick=()=>$("feedback").textContent="تلميح: "+current.hint;
$("back-list").onclick=()=>{play.classList.add("hidden");list.classList.remove("hidden");list.scrollIntoView({behavior:"smooth"})};
})();