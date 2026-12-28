(function(){
"use strict";
const G=[
{"name":"تعريف جملة معادلتين","prompt":"ما حل جملة معادلتين بمجهولين؟","answer":"زوج مرتب يحقق المعادلتين معا","choices":["حل المعادلة الأولى فقط","زوج مرتب يحقق المعادلتين معا","أي عددين كيفما كانا"],"hint":"يجب أن يحقق الزوج كلا المعادلتين في الوقت نفسه."},
{"name":"التحقق من حل جملة","prompt":"هل (2 ؛ 1) حل للجملة x + y = 3 و x − y = 1؟","answer":"نعم","choices":["نعم","لا","لا يمكن التحقق"],"hint":"2+1=3 و2−1=1."},
{"name":"حل جملة بالتعويض","prompt":"حل الجملة: y = 2 و x + y = 5.","answer":"(3 ؛ 2)","choices":["(2 ؛ 3)","(3 ؛ 2)","(5 ؛ 2)"],"hint":"نعوض y=2 فنجد x=3."},
{"name":"حل جملة بالحذف","prompt":"حل: x + y = 7 و x − y = 1.","answer":"(4 ؛ 3)","choices":["(3 ؛ 4)","(4 ؛ 3)","(5 ؛ 2)"],"hint":"بجمع المعادلتين نجد 2x=8."},
{"name":"مسألة عددين","prompt":"مجموع عددين 18 والفرق بينهما 4. ما العددان؟","answer":"11 و7","choices":["10 و8","11 و7","12 و6"],"hint":"x+y=18 وx−y=4."},
{"name":"الدالة الخطية","prompt":"ما الشكل العام للدالة الخطية؟","answer":"f(x)=ax","choices":["f(x)=ax+b","f(x)=ax","f(x)=a/x"],"hint":"الدالة الخطية معاملها a ولا تحتوي على حد ثابت."},
{"name":"صورة عدد بدالة خطية","prompt":"إذا كانت f(x)=3x، فما f(4)؟","answer":"12","choices":["7","12","16"],"hint":"نعوض x=4: 3×4."},
{"name":"معامل الدالة الخطية","prompt":"إذا كانت f(2)=10 والدالة f خطية، فما معاملها؟","answer":"5","choices":["2","5","10"],"hint":"f(x)=ax، ومنه 2a=10."},
{"name":"صفر الدالة الخطية","prompt":"ما صورة العدد 0 بالدالة f(x)=−4x؟","answer":"0","choices":["−4","0","4"],"hint":"كل دالة خطية تحقق f(0)=0."},
{"name":"تمثيل الدالة الخطية","prompt":"ما النقطة التي تنتمي دائما إلى التمثيل البياني لدالة خطية؟","answer":"(0 ؛ 0)","choices":["(0 ؛ 1)","(1 ؛ 0)","(0 ؛ 0)"],"hint":"التمثيل البياني يمر بمبدأ المعلم."},
{"name":"قراءة معامل من تمثيل","prompt":"يمر مستقيم دالة خطية بالنقطتين O(0؛0) وA(2؛6). ما معاملها؟","answer":"3","choices":["2","3","6"],"hint":"a = 6 ÷ 2."},
{"name":"الدالة التآلفية","prompt":"ما الشكل العام للدالة التآلفية؟","answer":"f(x)=ax+b","choices":["f(x)=ax","f(x)=ax+b","f(x)=a+x²"],"hint":"الدالة التآلفية مجموع دالة خطية وثابت."},
{"name":"صورة عدد بدالة تآلفية","prompt":"إذا كانت f(x)=2x+3، فما f(4)؟","answer":"11","choices":["8","10","11"],"hint":"2×4+3=11."},
{"name":"تعيين معامل ثابت","prompt":"إذا كانت f(x)=3x−2، فما f(0)؟","answer":"−2","choices":["0","−2","3"],"hint":"نعوض x=0 في العبارة."},
{"name":"سابقة عدد","prompt":"إذا كانت f(x)=2x+1، فما سابقة العدد 9؟","answer":"4","choices":["3","4","5"],"hint":"نحل 2x+1=9."},
{"name":"تقاطع التمثيل مع محور التراتيب","prompt":"للدالة f(x)=2x+5، عند أي نقطة يقطع تمثيلها محور التراتيب؟","answer":"(0 ؛ 5)","choices":["(5 ؛ 0)","(0 ؛ 5)","(0 ؛ 2)"],"hint":"نضع x=0."},
{"name":"التعرف على دالة خطية","prompt":"أي عبارة تمثل دالة خطية؟","answer":"f(x)=−7x","choices":["f(x)=−7x","f(x)=−7x+2","f(x)=x²"],"hint":"الدالة الخطية تكتب على الشكل ax."},
{"name":"التعرف على دالة تآلفية","prompt":"أي عبارة تمثل دالة تآلفية غير خطية؟","answer":"f(x)=4x+3","choices":["f(x)=4x","f(x)=4x+3","f(x)=x²"],"hint":"تحتوي على حد ثابت غير منعدم."},
{"name":"معامل التوجيه","prompt":"في الدالة f(x)=−2x+6، ما معامل التوجيه؟","answer":"−2","choices":["6","−2","2"],"hint":"معامل التوجيه هو معامل x."},
{"name":"حل جملة من وضعية","prompt":"ثمن قلمين ودفتر 11 DA، وثمن قلم ودفتر 7 DA. إذا كان ثمن القلم p والدفتر c، فما ثمن القلم؟","answer":"4 DA","choices":["2 DA","3 DA","4 DA"],"hint":"نطرح المعادلة الثانية من الأولى فنجد p=4."},
{"name":"تمثيل بياني لدالة","prompt":"إذا كان التمثيل البياني لدالة مستقيمًا لا يمر بالمبدأ، فهل الدالة خطية؟","answer":"لا، تآلفية غير خطية","choices":["نعم، خطية","لا، تآلفية غير خطية","ليست دالة"],"hint":"الدالة الخطية يمر تمثيلها بمبدأ المعلم."},
{"name":"تفسير وضعية بدالة تآلفية","prompt":"اشتراك يتكون من 200 DA ثابتة و50 DA عن كل حصة x. ما عبارة الثمن؟","answer":"f(x)=50x+200","choices":["f(x)=200x+50","f(x)=50x+200","f(x)=250x"],"hint":"الثمن = ثمن الحصص + الاشتراك الثابت."}
],$=id=>document.getElementById(id);
let game=0,score=0,round=1,current,locked=false,finished=false;
const list=$("game-list"),play=$("play-area");
G.forEach((g,i)=>{const card=document.createElement("article");card.className="activity-card";const n=document.createElement("span");n.className="num";n.textContent=String(i+1).padStart(2,"0");const h=document.createElement("h3");h.textContent=g.name;const p=document.createElement("p");p.className="activity-explanation";p.textContent=g.explanation||g.hint||g.prompt;const q=document.createElement("p");q.className="activity-question";q.textContent=g.prompt;const b=document.createElement("button");b.type="button";b.className="primary-button activity-enter";b.textContent="الدخول للعبة";b.addEventListener("click",()=>start(i));card.append(n,h,p,q,b);list.append(card)});
function best(){try{return Number(localStorage.getItem("ostoragames-g4s5-"+game)||0)}catch(e){return 0}}
function start(i){game=i;score=0;round=1;finished=false;$("next").textContent="السؤال التالي";$("score").textContent=0;$("best-score").textContent=best();$("active-title").textContent=G[i].name;$("game-number").textContent="النشاط "+(i+1)+" من 22";$("game-instruction").textContent=G[i].prompt;list.classList.add("hidden");play.classList.remove("hidden");nextQ();play.scrollIntoView({behavior:"smooth"})}
function nextQ(){locked=false;const index=(game+round-1)%G.length;current=G[index];$("active-title").textContent=current.name;$("game-number").textContent="النشاط "+(index+1)+" من 22";$("game-instruction").textContent="نشاط الجولة: "+current.name+" · جولة متنوعة تبدأ من النشاط المختار";$("round").textContent=round;$("prompt").textContent=current.prompt;$("feedback").textContent="";const area=$("answer-area");area.replaceChildren();current.choices.slice().sort(()=>Math.random()-.5).forEach(value=>{const b=document.createElement("button");b.type="button";b.className="answer-option";b.textContent=value;b.onclick=()=>check(value,b);area.append(b)});$("best-score").textContent=best()}
function check(value,button){if(locked)return;locked=true;document.querySelectorAll("#answer-area button").forEach(option=>{option.disabled=true;});if(value===current.answer){score+=10;$("score").textContent=score;if(score>best())try{localStorage.setItem("ostoragames-g4s5-"+game,String(score))}catch(e){}$("feedback").textContent="إجابة صحيحة! "+current.hint;button.classList.add("correct")}else{$("feedback").textContent="الإجابة الصحيحة: "+current.answer+". "+current.hint;button.classList.add("wrong")}}
$("next").onclick=()=>{if(finished){score=0;round=1;finished=false;$("score").textContent=0;$("next").textContent="السؤال التالي";nextQ();return}if(!locked){$("feedback").textContent="أجب عن السؤال الحالي أولا.";return}if(round===10){finished=true;$("feedback").textContent="انتهت الجولة! نتيجتك "+score+" من 100. أفضل نتيجة: "+best();$("next").textContent="إعادة الجولة";return}round++;nextQ()};
$("hint").onclick=()=>$("feedback").textContent="تلميح: "+current.hint;
$("back-list").onclick=()=>{play.classList.add("hidden");list.classList.remove("hidden");list.scrollIntoView({behavior:"smooth"})};
})();