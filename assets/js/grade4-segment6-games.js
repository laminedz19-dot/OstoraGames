(function(){
"use strict";
const G=[
{"name":"السلسلة الإحصائية","prompt":"ما المقصود بالسلسلة الإحصائية؟","answer":"مجموعة القيم المدروسة لمتغير إحصائي","choices":["مجموعة القيم المدروسة لمتغير إحصائي","عدد أفراد المجتمع فقط","قيمة واحدة عشوائية"],"hint":"السلسلة تجمع بيانات الظاهرة المدروسة."},
{"name":"المتغير الكمي","prompt":"أي مما يلي متغير كمي؟","answer":"عدد الإخوة","choices":["لون العينين","عدد الإخوة","نوع الرياضة المفضلة"],"hint":"المتغير الكمي يأخذ قيما عددية."},
{"name":"التكرار","prompt":"في عينة من 30 تلميذا، اختار 12 تلميذا كرة القدم. ما تكرار هذه الفئة؟","answer":"12","choices":["12","18","30"],"hint":"التكرار هو عدد الأفراد المنتمين إلى الفئة."},
{"name":"التواتر","prompt":"في عينة من 40 شخصا، تكرار فئة هو 10. ما تواترها؟","answer":"0,25","choices":["0,1","0,25","0,4"],"hint":"التواتر = التكرار ÷ العدد الإجمالي."},
{"name":"التواتر المئوي","prompt":"حوّل التواتر 0,35 إلى نسبة مئوية.","answer":"35%","choices":["3,5%","35%","350%"],"hint":"نضرب التواتر في 100."},
{"name":"مجموع التواترات","prompt":"ما مجموع تواترات جميع فئات سلسلة إحصائية؟","answer":"1","choices":["0","1","10"],"hint":"مجموع التواترات يساوي 1، أي 100%."},
{"name":"التواتر المتجمع الصاعد","prompt":"ما التواتر المتجمع الصاعد لفئة ما؟","answer":"مجموع تواترات الفئة وكل الفئات السابقة","choices":["تواتر الفئة وحدها","مجموع تواترات الفئة وكل الفئات السابقة","مجموع تواترات الفئات اللاحقة فقط"],"hint":"نجمع تدريجيا من أول فئة إلى الفئة المعنية."},
{"name":"المتوسط الحسابي البسيط","prompt":"احسب متوسط القيم 4، 6، 8.","answer":"6","choices":["5","6","7"],"hint":"(4+6+8) ÷ 3 = 6."},
{"name":"متوسط سلسلة بتكرارات","prompt":"القيم 1 و2 و3 تكراراتها 2 و1 و1 على الترتيب. ما المتوسط؟","answer":"1,75","choices":["1,5","1,75","2"],"hint":"(1×2 + 2×1 + 3×1) ÷ 4."},
{"name":"الوسيط","prompt":"ما وسيط السلسلة المرتبة 2، 4، 6، 8، 10؟","answer":"6","choices":["4","6","8"],"hint":"الوسيط هو القيمة الواقعة في الوسط."},
{"name":"وسيط عدد زوجي من القيم","prompt":"ما وسيط السلسلة 2، 4، 6، 8؟","answer":"5","choices":["4","5","6"],"hint":"نحسب متوسط القيمتين الوسطيتين: (4+6)/2."},
{"name":"المدى","prompt":"احسب مدى السلسلة 7، 9، 12، 15، 18.","answer":"11","choices":["9","11","18"],"hint":"المدى = أكبر قيمة − أصغر قيمة."},
{"name":"المنوال","prompt":"ما منوال السلسلة 3، 4، 4، 5، 6، 4، 7؟","answer":"4","choices":["3","4","6"],"hint":"المنوال هو القيمة الأكثر تكرارا."},
{"name":"الفئة الأكثر تكرارا","prompt":"إذا كانت تكرارات الفئات 5 و12 و8، فأي فئة هي الأكثر تكرارا؟","answer":"الفئة الثانية","choices":["الفئة الأولى","الفئة الثانية","الفئة الثالثة"],"hint":"أكبر تكرار هو 12."},
{"name":"قراءة جدول إحصائي","prompt":"مجموع التكرارات في جدول يساوي 50. ماذا يمثل هذا العدد؟","answer":"حجم العينة","choices":["المتوسط الحسابي","حجم العينة","المدى"],"hint":"مجموع التكرارات يساوي عدد البيانات."},
{"name":"اختيار التمثيل البياني","prompt":"أي تمثيل مناسب لمقارنة أعداد التلاميذ في أربعة أقسام؟","answer":"مخطط بالأعمدة","choices":["مخطط بالأعمدة","مستقيم مدرج","رسم هندسي للمثلث"],"hint":"الأعمدة مناسبة لمقارنة فئات منفصلة."},
{"name":"المدرج التكراري","prompt":"متى نستعمل المدرج التكراري غالبا؟","answer":"لتمثيل متغير كمي مجمع في فئات","choices":["لتمثيل متغير اسمي فقط","لتمثيل متغير كمي مجمع في فئات","لرسم شكل هندسي"],"hint":"الفئات العددية المتتابعة تمثل بمستطيلات متجاورة."},
{"name":"التواتر المتجمع","prompt":"تواترات ثلاث فئات متتالية هي 0,2 و0,3 و0,1. ما التواتر المتجمع الصاعد للفئة الثالثة؟","answer":"0,6","choices":["0,3","0,5","0,6"],"hint":"0,2 + 0,3 + 0,1 = 0,6."},
{"name":"المتوسط المرجح","prompt":"علامتان 10 و14 بمعاملي 1 و3. ما المتوسط المرجح؟","answer":"13","choices":["12","13","14"],"hint":"(10×1 + 14×3) ÷ 4."},
{"name":"تأثير قيمة متطرفة","prompt":"أي مقياس يتأثر عادة بقيمة متطرفة كبيرة أكثر؟","answer":"المتوسط الحسابي","choices":["الوسيط","المتوسط الحسابي","المنوال دائما"],"hint":"المتوسط يستعمل كل القيم ويتأثر بالقيم البعيدة."},
{"name":"تنظيم البيانات","prompt":"ما فائدة ترتيب القيم تصاعديا قبل تحديد الوسيط؟","answer":"تحديد القيمة أو القيم الوسطى","choices":["حساب المدى فقط","تحديد القيمة أو القيم الوسطى","تغيير التكرارات"],"hint":"الوسيط يعتمد على ترتيب القيم."},
{"name":"استعمال جدول إلكتروني","prompt":"ما فائدة الجدول الإلكتروني في دراسة سلسلة إحصائية كبيرة؟","answer":"تنظيم البيانات وإجراء الحسابات بسرعة","choices":["حذف البيانات","تنظيم البيانات وإجراء الحسابات بسرعة","تغيير النتائج تلقائيا دون قاعدة"],"hint":"يساعد على الفرز والحساب وتمثيل المعطيات."}
],$=id=>document.getElementById(id);
let game=0,score=0,round=1,current,locked=false,finished=false;
const list=$("game-list"),play=$("play-area");
G.forEach((g,i)=>{const b=document.createElement("button");b.type="button";b.className="level-card";const n=document.createElement("span");n.className="num";n.textContent=String(i+1).padStart(2,"0");const h=document.createElement("h3");h.textContent=g.name;const p=document.createElement("p");p.textContent=g.prompt;b.append(n,h,p);b.onclick=()=>start(i);list.append(b)});
function best(){try{return Number(localStorage.getItem("ostoragames-g4s6-"+game)||0)}catch(e){return 0}}
function start(i){game=i;score=0;round=1;finished=false;$("next").textContent="السؤال التالي";$("score").textContent=0;$("best-score").textContent=best();$("active-title").textContent=G[i].name;$("game-number").textContent="النشاط "+(i+1)+" من 22";$("game-instruction").textContent=G[i].prompt;list.classList.add("hidden");play.classList.remove("hidden");nextQ();play.scrollIntoView({behavior:"smooth"})}
function nextQ(){locked=false;const index=(game+round-1)%G.length;current=G[index];$("active-title").textContent=current.name;$("game-number").textContent="النشاط "+(index+1)+" من 22";$("game-instruction").textContent="تدرّب على: "+current.name;$("round").textContent=round;$("prompt").textContent=current.prompt;$("feedback").textContent="";const area=$("answer-area");area.replaceChildren();current.choices.slice().sort(()=>Math.random()-.5).forEach(value=>{const b=document.createElement("button");b.type="button";b.className="answer-option";b.textContent=value;b.onclick=()=>check(value,b);area.append(b)});$("best-score").textContent=best()}
function check(value,button){if(locked)return;locked=true;if(value===current.answer){score+=10;$("score").textContent=score;if(score>best())try{localStorage.setItem("ostoragames-g4s6-"+game,String(score))}catch(e){}$("feedback").textContent="إجابة صحيحة! "+current.hint;button.classList.add("correct")}else{$("feedback").textContent="الإجابة الصحيحة: "+current.answer+". "+current.hint;button.classList.add("wrong")}}
$("next").onclick=()=>{if(finished){score=0;round=1;finished=false;$("score").textContent=0;$("next").textContent="السؤال التالي";nextQ();return}if(!locked){$("feedback").textContent="أجب عن السؤال الحالي أولا.";return}if(round===10){finished=true;$("feedback").textContent="انتهت الجولة! نتيجتك "+score+" من 100. أفضل نتيجة: "+best();$("next").textContent="إعادة الجولة";return}round++;nextQ()};
$("hint").onclick=()=>$("feedback").textContent="تلميح: "+current.hint;
$("back-list").onclick=()=>{play.classList.add("hidden");list.classList.remove("hidden");list.scrollIntoView({behavior:"smooth"})};
})();