(function(){
"use strict";
const G=[
{"name":"التعرف على جدول تناسبية","prompt":"في جدول، كلما تضاعفت الكمية الأولى تضاعفت الكمية الثانية بنفس المعامل. ما طبيعة الجدول؟","answer":"جدول تناسبية","choices":["جدول تناسبية","جدول غير منتظم بالضرورة","جدول تكرارات فقط"],"hint":"في جدول التناسبية نضرب القيم في معامل ثابت."},
{"name":"معامل التناسبية","prompt":"إذا كان 3 kg من التفاح ثمنها 450 DA، فما ثمن 1 kg؟","answer":"150 DA","choices":["100 DA","150 DA","200 DA"],"hint":"نقسم الثمن على الكتلة: 450 ÷ 3."},
{"name":"الرابع المتناسب","prompt":"إذا كان 4 دفاتر ثمنها 320 DA، فما ثمن 7 دفاتر بنفس السعر؟","answer":"560 DA","choices":["480 DA","560 DA","640 DA"],"hint":"ثمن الدفتر 80 DA، ثم نضرب في 7."},
{"name":"التناسبية في وصفة","prompt":"تحتاج وصفة إلى 200 g دقيق لأربعة أشخاص. كم نحتاج لثمانية أشخاص؟","answer":"400 g","choices":["300 g","400 g","800 g"],"hint":"عدد الأشخاص تضاعف، فنضاعف كمية الدقيق."},
{"name":"حساب نسبة مئوية","prompt":"احسب 20% من 150.","answer":"30","choices":["20","30","35"],"hint":"20% = 20/100، إذن 150 × 0,2."},
{"name":"تخفيض بنسبة مئوية","prompt":"ثمن محفظة 2000 DA، خُفّض بنسبة 10%. ما قيمة التخفيض؟","answer":"200 DA","choices":["100 DA","200 DA","300 DA"],"hint":"احسب 10% من 2000."},
{"name":"الثمن بعد التخفيض","prompt":"ثمن سلعة 800 DA والتخفيض 25%. ما الثمن الجديد؟","answer":"600 DA","choices":["200 DA","575 DA","600 DA"],"hint":"التخفيض 200 DA، نطرحه من الثمن الأصلي."},
{"name":"حساب نسبة من عدد","prompt":"في قسم يضم 30 تلميذا، 40% منهم إناث. كم عدد الإناث؟","answer":"12","choices":["10","12","14"],"hint":"30 × 40/100 = 12."},
{"name":"المقياس","prompt":"على خريطة مقياسها 1/100000، يمثل 1 cm في الخريطة كم في الواقع؟","answer":"1 km","choices":["100 m","1 km","10 km"],"hint":"100000 cm تساوي 1 km."},
{"name":"المسافة على الخريطة","prompt":"المسافة بين مدينتين على خريطة مقياسها 1/100000 هي 3 cm. ما المسافة الحقيقية؟","answer":"3 km","choices":["300 m","3 km","30 km"],"hint":"كل 1 cm يمثل 1 km."},
{"name":"تحويل وحدات الطول","prompt":"حوّل 2,5 km إلى m.","answer":"2500 m","choices":["250 m","2500 m","25000 m"],"hint":"1 km = 1000 m."},
{"name":"تحويل وحدات المساحة","prompt":"حوّل 3 m² إلى cm².","answer":"30000 cm²","choices":["300 cm²","3000 cm²","30000 cm²"],"hint":"1 m² = 10000 cm²."},
{"name":"تحويل وحدات الحجم","prompt":"حوّل 1,5 L إلى mL.","answer":"1500 mL","choices":["150 mL","1500 mL","15000 mL"],"hint":"1 L = 1000 mL."},
{"name":"قراءة جدول معطيات","prompt":"سجل متجر مبيعات 12 و15 و9 وحدات في ثلاثة أيام. كم مجموع المبيعات؟","answer":"36","choices":["34","36","38"],"hint":"نجمع القيم الثلاث."},
{"name":"المتوسط الحسابي","prompt":"احسب المتوسط الحسابي للأعداد 6 و8 و10.","answer":"8","choices":["7","8","9"],"hint":"المتوسط = مجموع القيم ÷ عددها."},
{"name":"الوسيط","prompt":"ما وسيط السلسلة المرتبة 2، 4، 7، 9، 12؟","answer":"7","choices":["4","7","9"],"hint":"الوسيط هو القيمة الوسطى بعد ترتيب القيم."},
{"name":"المنوال","prompt":"في السلسلة 3، 5، 5، 6، 8، ما المنوال؟","answer":"5","choices":["3","5","8"],"hint":"المنوال هو القيمة الأكثر تكرارا."},
{"name":"المدى","prompt":"ما مدى السلسلة 4، 7، 9، 12؟","answer":"8","choices":["5","8","12"],"hint":"المدى = أكبر قيمة − أصغر قيمة."},
{"name":"التكرار","prompt":"في مجموعة من 20 تلميذا، اختار 6 تلاميذ اللون الأزرق. ما تكرار اختيار الأزرق؟","answer":"6","choices":["6","14","20"],"hint":"التكرار هو عدد مرات ظهور القيمة."},
{"name":"التواتر","prompt":"إذا اختار 5 تلاميذ من أصل 20 اللون الأحمر، فما تواتر هذا الاختيار؟","answer":"0,25","choices":["0,2","0,25","0,5"],"hint":"التواتر = التكرار ÷ العدد الإجمالي."},
{"name":"تمثيل بالأعمدة","prompt":"أي نوع من التمثيل يناسب مقارنة عدد الكتب المقروءة لدى أربعة تلاميذ؟","answer":"مخطط بالأعمدة","choices":["مخطط بالأعمدة","مخطط دائري للزوايا فقط","مستقيم مدرج فقط"],"hint":"الأعمدة تسهل مقارنة قيم فئات مختلفة."},
{"name":"تنظيم البيانات","prompt":"ما الخطوة الأولى قبل حساب المتوسط أو الوسيط لسلسلة إحصائية؟","answer":"جمع القيم وتنظيمها","choices":["حذف القيم الكبيرة","جمع القيم وتنظيمها","ضرب القيم كلها"],"hint":"نحتاج إلى بيانات واضحة ومرتبة لإجراء الحسابات."}
],$=id=>document.getElementById(id);
let game=0,score=0,round=1,current,locked=false,finished=false;
const list=$("game-list"),play=$("play-area");
G.forEach((g,i)=>{const card=document.createElement("article");card.className="activity-card";const n=document.createElement("span");n.className="num";n.textContent=String(i+1).padStart(2,"0");const h=document.createElement("h3");h.textContent=g.name;const p=document.createElement("p");p.className="activity-explanation";p.textContent=g.explanation||g.hint||g.prompt;const q=document.createElement("p");q.className="activity-question";q.textContent=g.prompt;const b=document.createElement("button");b.type="button";b.className="primary-button activity-enter";b.textContent="الدخول للعبة";b.addEventListener("click",()=>start(i));card.append(n,h,p,q,b);list.append(card)});
function best(){try{return Number(localStorage.getItem("ostoragames-g2s6-"+game)||0)}catch(e){return 0}}
function start(i){game=i;score=0;round=1;finished=false;$("next").textContent="السؤال التالي";$("score").textContent=0;$("best-score").textContent=best();$("active-title").textContent=G[i].name;$("game-number").textContent="النشاط "+(i+1)+" من 22";$("game-instruction").textContent=G[i].prompt;list.classList.add("hidden");play.classList.remove("hidden");nextQ();play.scrollIntoView({behavior:"smooth"})}
function nextQ(){locked=false;const index=(game+round-1)%G.length;current=G[index];$("active-title").textContent=current.name;$("game-number").textContent="النشاط "+(index+1)+" من 22";$("game-instruction").textContent="نشاط الجولة: "+current.name+" · جولة متنوعة تبدأ من النشاط المختار";$("round").textContent=round;$("prompt").textContent=current.prompt;$("feedback").textContent="";const area=$("answer-area");area.replaceChildren();current.choices.slice().sort(()=>Math.random()-.5).forEach(value=>{const b=document.createElement("button");b.type="button";b.className="answer-option";b.textContent=value;b.onclick=()=>check(value,b);area.append(b)});$("best-score").textContent=best()}
function check(value,button){if(locked)return;locked=true;document.querySelectorAll("#answer-area button").forEach(option=>{option.disabled=true;});if(value===current.answer){score+=10;$("score").textContent=score;if(score>best())try{localStorage.setItem("ostoragames-g2s6-"+game,String(score))}catch(e){}$("feedback").textContent="إجابة صحيحة! "+current.hint;button.classList.add("correct")}else{$("feedback").textContent="الإجابة الصحيحة: "+current.answer+". "+current.hint;button.classList.add("wrong")}}
$("next").onclick=()=>{if(finished){score=0;round=1;finished=false;$("score").textContent=0;$("next").textContent="السؤال التالي";nextQ();return}if(!locked){$("feedback").textContent="أجب عن السؤال الحالي أولا.";return}if(round===10){finished=true;$("feedback").textContent="انتهت الجولة! نتيجتك "+score+" من 100. أفضل نتيجة: "+best();$("next").textContent="إعادة الجولة";return}round++;nextQ()};
$("hint").onclick=()=>$("feedback").textContent="تلميح: "+current.hint;
$("back-list").onclick=()=>{play.classList.add("hidden");list.classList.remove("hidden");list.scrollIntoView({behavior:"smooth"})};
})();