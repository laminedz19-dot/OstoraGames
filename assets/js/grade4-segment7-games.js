(function(){
"use strict";
const G=[
{"name":"تعريف الدوران","prompt":"ما العناصر التي تحدد دورانا في المستوى؟","answer":"المركز والزاوية والمنحى","choices":["المركز والزاوية والمنحى","المركز والطول فقط","الاتجاه فقط"],"hint":"نحدد مركز الدوران وقياس زاويته ومنحى الدوران."},
{"name":"صورة مركز الدوران","prompt":"ما صورة مركز الدوران نفسه؟","answer":"يبقى ثابتا","choices":["ينتقل إلى نقطة أخرى","يبقى ثابتا","يتحول إلى مستقيم"],"hint":"مركز الدوران نقطة ثابتة."},
{"name":"حفظ المسافة بالدوران","prompt":"إذا كانت A′ صورة A بدوران مركزه O، فما العلاقة؟","answer":"OA = OA′","choices":["OA = 2OA′","OA = OA′","OA عمودي على OA′ دائما"],"hint":"الدوران يحافظ على المسافات إلى المركز."},
{"name":"زاوية نصف دورة","prompt":"ما قياس زاوية دوران نصف دورة؟","answer":"180°","choices":["90°","180°","360°"],"hint":"نصف الدورة يساوي نصف 360 درجة."},
{"name":"زاوية ربع دورة","prompt":"ما قياس زاوية دوران ربع دورة؟","answer":"90°","choices":["45°","90°","180°"],"hint":"ربع 360 درجة هو 90."},
{"name":"الدوران حول مركز","prompt":"إذا كان O مركز دوران وA′ صورة A، فما نوع المثلث OAA′؟","answer":"متساوي الساقين","choices":["قائم دائما","متساوي الساقين","متساوي الأضلاع دائما"],"hint":"OA = OA′."},
{"name":"الزاوية المركزية","prompt":"ما رأس الزاوية المركزية في الدائرة؟","answer":"مركز الدائرة","choices":["نقطة على المحيط","مركز الدائرة","أي نقطة خارج الدائرة"],"hint":"رأسها يقع في مركز الدائرة."},
{"name":"الزاوية المحيطية","prompt":"أين يقع رأس الزاوية المحيطية؟","answer":"على محيط الدائرة","choices":["في مركز الدائرة","على محيط الدائرة","خارج الدائرة دائما"],"hint":"ضلعاها وتران ورأسها نقطة من المحيط."},
{"name":"علاقة الزاويتين","prompt":"ما العلاقة بين قياس زاوية محيطية وزاوية مركزية تحصران القوس نفسه؟","answer":"المحيطية نصف المركزية","choices":["المحيطية ضعف المركزية","المحيطية نصف المركزية","متساويتان دائما"],"hint":"قياس الزاوية المحيطية يساوي نصف قياس المركزية."},
{"name":"زاوية محيطية","prompt":"إذا كانت الزاوية المركزية 80° والزاوية المحيطية تحصران القوس نفسه، فما قياس المحيطية؟","answer":"40°","choices":["20°","40°","80°"],"hint":"80 ÷ 2 = 40."},
{"name":"مضلع منتظم","prompt":"ما خصائص المضلع المنتظم؟","answer":"أضلاعه وزواياه متقايسة","choices":["أضلاعه فقط متقايسة","أضلاعه وزواياه متقايسة","زواياه فقط متقايسة"],"hint":"الانتظام يجمع تساوي الأضلاع والزوايا."},
{"name":"زاوية سداسي منتظم","prompt":"ما قياس الزاوية المركزية لمضلع منتظم سداسي؟","answer":"60°","choices":["45°","60°","90°"],"hint":"360° ÷ 6 = 60°."},
{"name":"زاوية خماسي منتظم","prompt":"ما قياس الزاوية المركزية لمضلع منتظم خماسي؟","answer":"72°","choices":["60°","72°","90°"],"hint":"360° ÷ 5 = 72°."},
{"name":"عدد أضلاع مضلع","prompt":"إذا كانت الزاوية المركزية لمضلع منتظم 45°، فكم عدد أضلاعه؟","answer":"8","choices":["6","8","10"],"hint":"360 ÷ 45 = 8."},
{"name":"تعريف الكرة","prompt":"ما مجموعة نقاط الفضاء التي تبعد عن مركز O بمسافة أصغر من أو تساوي r؟","answer":"كرة","choices":["دائرة","كرة","أسطوانة"],"hint":"الكرة جسم فضائي، أما سطحها فيسمى سطح الكرة."},
{"name":"سطح الكرة","prompt":"ما مجموعة نقاط الفضاء التي تبعد عن المركز O مسافة ثابتة r؟","answer":"سطح الكرة","choices":["قرص","سطح الكرة","مخروط"],"hint":"كل نقاط سطح الكرة تبعد المسافة نفسها عن المركز."},
{"name":"حجم الكرة","prompt":"ما صيغة حجم كرة نصف قطرها r؟","answer":"(4/3)πr³","choices":["4πr²","(4/3)πr³","πr²"],"hint":"حجم الكرة يساوي أربعة أثلاث π مضروبا في مكعب نصف القطر."},
{"name":"مساحة سطح الكرة","prompt":"ما صيغة مساحة سطح كرة نصف قطرها r؟","answer":"4πr²","choices":["4πr²","(4/3)πr³","2πr"],"hint":"مساحة سطح الكرة تساوي 4πr²."},
{"name":"تأثير مضاعفة نصف القطر على المساحة","prompt":"إذا ضاعفنا نصف قطر كرة، بماذا تضرب مساحة سطحها؟","answer":"4","choices":["2","4","8"],"hint":"المساحة تتناسب مع مربع نصف القطر."},
{"name":"تأثير مضاعفة نصف القطر على الحجم","prompt":"إذا ضاعفنا نصف قطر كرة، بماذا يضرب حجمها؟","answer":"8","choices":["4","6","8"],"hint":"الحجم يتناسب مع مكعب نصف القطر."},
{"name":"مقطع مستو للكرة","prompt":"ما شكل المقطع المستوي لكرة بمستوى؟","answer":"قرص دائري","choices":["مربع دائما","قرص دائري","مثلث دائما"],"hint":"تقاطع الكرة الصلبة بمستوى يعطي قرصا."},
{"name":"مقطع يمر بالمركز","prompt":"إذا مر المستوى بمركز الكرة، فما نصف قطر القرص المقطوع؟","answer":"نصف قطر الكرة","choices":["نصف قطر الكرة","ضعف نصف قطر الكرة","نصف نصف قطر الكرة"],"hint":"المقطع المركزي أكبر قرص دائري ممكن."}
],$=id=>document.getElementById(id);
let game=0,score=0,round=1,current,locked=false,finished=false;
const list=$("game-list"),play=$("play-area");
G.forEach((g,i)=>{const b=document.createElement("button");b.type="button";b.className="level-card";const n=document.createElement("span");n.className="num";n.textContent=String(i+1).padStart(2,"0");const h=document.createElement("h3");h.textContent=g.name;const p=document.createElement("p");p.textContent=g.prompt;b.append(n,h,p);b.onclick=()=>start(i);list.append(b)});
function best(){try{return Number(localStorage.getItem("ostoragames-g4s7-"+game)||0)}catch(e){return 0}}
function start(i){game=i;score=0;round=1;finished=false;$("next").textContent="السؤال التالي";$("score").textContent=0;$("best-score").textContent=best();$("active-title").textContent=G[i].name;$("game-number").textContent="النشاط "+(i+1)+" من 22";$("game-instruction").textContent=G[i].prompt;list.classList.add("hidden");play.classList.remove("hidden");nextQ();play.scrollIntoView({behavior:"smooth"})}
function nextQ(){locked=false;const index=(game+round-1)%G.length;current=G[index];$("active-title").textContent=current.name;$("game-number").textContent="النشاط "+(index+1)+" من 22";$("game-instruction").textContent="نشاط الجولة: "+current.name+" · جولة متنوعة تبدأ من النشاط المختار";$("round").textContent=round;$("prompt").textContent=current.prompt;$("feedback").textContent="";const area=$("answer-area");area.replaceChildren();current.choices.slice().sort(()=>Math.random()-.5).forEach(value=>{const b=document.createElement("button");b.type="button";b.className="answer-option";b.textContent=value;b.onclick=()=>check(value,b);area.append(b)});$("best-score").textContent=best()}
function check(value,button){if(locked)return;locked=true;document.querySelectorAll("#answer-area button").forEach(option=>{option.disabled=true;});if(value===current.answer){score+=10;$("score").textContent=score;if(score>best())try{localStorage.setItem("ostoragames-g4s7-"+game,String(score))}catch(e){}$("feedback").textContent="إجابة صحيحة! "+current.hint;button.classList.add("correct")}else{$("feedback").textContent="الإجابة الصحيحة: "+current.answer+". "+current.hint;button.classList.add("wrong")}}
$("next").onclick=()=>{if(finished){score=0;round=1;finished=false;$("score").textContent=0;$("next").textContent="السؤال التالي";nextQ();return}if(!locked){$("feedback").textContent="أجب عن السؤال الحالي أولا.";return}if(round===10){finished=true;$("feedback").textContent="انتهت الجولة! نتيجتك "+score+" من 100. أفضل نتيجة: "+best();$("next").textContent="إعادة الجولة";return}round++;nextQ()};
$("hint").onclick=()=>$("feedback").textContent="تلميح: "+current.hint;
$("back-list").onclick=()=>{play.classList.add("hidden");list.classList.remove("hidden");list.scrollIntoView({behavior:"smooth"})};
})();