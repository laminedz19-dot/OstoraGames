(function(){
"use strict";
const G=[
{"name":"تبسيط عبارة حرفية","prompt":"بسط: 4x + 3x.","answer":"7x","choices":["7x","12x","7"],"hint":"نجمع معاملات الحدود المتشابهة."},
{"name":"جمع حدود متشابهة","prompt":"بسط: 5a − 2a + a.","answer":"4a","choices":["2a","4a","8a"],"hint":"5 − 2 + 1 = 4."},
{"name":"نشر عبارة","prompt":"انشر: 2(x + 5).","answer":"2x + 10","choices":["2x + 5","2x + 10","x + 10"],"hint":"نضرب 2 في كل حد داخل القوس."},
{"name":"نشر فرق","prompt":"انشر: 3(2x − 4).","answer":"6x − 12","choices":["6x − 4","6x − 12","5x − 12"],"hint":"3×2x = 6x و3×(−4) = −12."},
{"name":"إزالة الأقواس","prompt":"بسط: x + (3x − 2).","answer":"4x − 2","choices":["4x − 2","4x + 2","3x − 2"],"hint":"نجمع x مع 3x ونحتفظ بالعدد −2."},
{"name":"حساب قيمة عبارة","prompt":"إذا كانت A = 2x + 7، احسب A عندما x = 3.","answer":"13","choices":["10","13","17"],"hint":"A = 2×3 + 7."},
{"name":"حساب قيمة عبارة ثانية","prompt":"إذا كانت B = 5 − 3y، احسب B عندما y = 2.","answer":"−1","choices":["−1","1","11"],"hint":"B = 5 − 3×2."},
{"name":"خاصية المساواة","prompt":"إذا أضفنا العدد نفسه إلى طرفي مساواة صحيحة، فإننا نحصل على…","answer":"مساواة صحيحة","choices":["مساواة صحيحة","متباينة دائما","مساواة خاطئة دائما"],"hint":"إضافة المقدار نفسه إلى طرفي المساواة تحافظ على صحتها."},
{"name":"ضرب طرفي مساواة","prompt":"إذا ضربنا طرفي مساواة في العدد نفسه، فإن المساواة…","answer":"تبقى صحيحة","choices":["تبقى صحيحة","تصبح خاطئة دائما","تنقلب إلى متباينة"],"hint":"الضرب في المقدار نفسه يحافظ على تساوي الطرفين."},
{"name":"حل معادلة بسيطة","prompt":"حل المعادلة: x + 5 = 12.","answer":"x = 7","choices":["x = 5","x = 7","x = 17"],"hint":"نطرح 5 من الطرفين."},
{"name":"حل معادلة بالضرب","prompt":"حل: 3x = 21.","answer":"x = 7","choices":["x = 6","x = 7","x = 18"],"hint":"نقسم الطرفين على 3."},
{"name":"حل معادلة من خطوتين","prompt":"حل: 2x + 3 = 11.","answer":"x = 4","choices":["x = 3","x = 4","x = 7"],"hint":"نطرح 3 ثم نقسم على 2."},
{"name":"حل معادلة مع طرح","prompt":"حل: 5x − 2 = 13.","answer":"x = 3","choices":["x = 2","x = 3","x = 5"],"hint":"نضيف 2 للطرفين ثم نقسم على 5."},
{"name":"حل معادلة بأقواس","prompt":"حل: 4(x + 2) = 20.","answer":"x = 3","choices":["x = 2","x = 3","x = 5"],"hint":"نقسم على 4 ثم نطرح 2."},
{"name":"التحقق من حل","prompt":"هل x = 4 حل للمعادلة 2x + 1 = 9؟","answer":"نعم","choices":["نعم","لا","كل الأعداد حلول"],"hint":"نعوض x = 4 فنجد 2×4 + 1 = 9."},
{"name":"ترجمة وضعية إلى معادلة","prompt":"عدد إذا أضفنا إليه 8 نحصل على 15. أي معادلة تمثله؟","answer":"x + 8 = 15","choices":["x − 8 = 15","x + 8 = 15","8x = 15"],"hint":"نرمز للعدد بـ x ثم نترجم العبارة."},
{"name":"حل معادلة وضعية","prompt":"عدد إذا ضربناه في 6 نحصل على 42. ما العدد؟","answer":"7","choices":["6","7","8"],"hint":"نقسم 42 على 6."},
{"name":"متباينة وإضافة عدد","prompt":"إذا كان x < 5، فما النتيجة عند إضافة 2 إلى الطرفين؟","answer":"x + 2 < 7","choices":["x + 2 > 7","x + 2 < 7","x + 2 = 7"],"hint":"إضافة العدد نفسه لا تغير اتجاه المتباينة."},
{"name":"ضرب متباينة في عدد موجب","prompt":"إذا كان x < 4، فما النتيجة عند ضرب الطرفين في 3؟","answer":"3x < 12","choices":["3x < 12","3x > 12","3x = 12"],"hint":"الضرب في عدد موجب يحافظ على اتجاه المتباينة."},
{"name":"ضرب متباينة في عدد سالب","prompt":"إذا كان x < 3، فما النتيجة عند ضرب الطرفين في −2؟","answer":"−2x > −6","choices":["−2x < −6","−2x > −6","−2x = −6"],"hint":"عند الضرب في عدد سالب نعكس اتجاه المتباينة."},
{"name":"حل متباينة بسيطة","prompt":"حل المتباينة x + 3 < 8.","answer":"x < 5","choices":["x < 5","x > 5","x < 11"],"hint":"نطرح 3 من الطرفين."},
{"name":"حل متباينة بالضرب","prompt":"حل المتباينة 2x > 10.","answer":"x > 5","choices":["x > 5","x < 5","x > 12"],"hint":"نقسم الطرفين على 2 وهو عدد موجب."}
],$=id=>document.getElementById(id);
let game=0,score=0,round=1,current,locked=false,finished=false;
const list=$("game-list"),play=$("play-area");
G.forEach((g,i)=>{const card=document.createElement("article");card.className="activity-card";const n=document.createElement("span");n.className="num";n.textContent=String(i+1).padStart(2,"0");const h=document.createElement("h3");h.textContent=g.name;const p=document.createElement("p");p.className="activity-explanation";p.textContent=g.explanation||g.hint||g.prompt;const q=document.createElement("p");q.className="activity-question";q.textContent=g.prompt;const b=document.createElement("button");b.type="button";b.className="primary-button activity-enter";b.textContent="الدخول للعبة";b.addEventListener("click",()=>start(i));card.append(n,h,p,q,b);list.append(card)});
function best(){try{return Number(localStorage.getItem("ostoragames-g3s5-"+game)||0)}catch(e){return 0}}
function start(i){game=i;score=0;round=1;finished=false;$("next").textContent="السؤال التالي";$("score").textContent=0;$("best-score").textContent=best();$("active-title").textContent=G[i].name;$("game-number").textContent="النشاط "+(i+1)+" من 22";$("game-instruction").textContent=G[i].prompt;list.classList.add("hidden");play.classList.remove("hidden");nextQ();play.scrollIntoView({behavior:"smooth"})}
function nextQ(){locked=false;const index=(game+round-1)%G.length;current=G[index];$("active-title").textContent=current.name;$("game-number").textContent="النشاط "+(index+1)+" من 22";$("game-instruction").textContent="نشاط الجولة: "+current.name+" · جولة متنوعة تبدأ من النشاط المختار";$("round").textContent=round;$("prompt").textContent=current.prompt;$("feedback").textContent="";const area=$("answer-area");area.replaceChildren();current.choices.slice().sort(()=>Math.random()-.5).forEach(value=>{const b=document.createElement("button");b.type="button";b.className="answer-option";b.textContent=value;b.onclick=()=>check(value,b);area.append(b)});$("best-score").textContent=best()}
function check(value,button){if(locked)return;locked=true;document.querySelectorAll("#answer-area button").forEach(option=>{option.disabled=true;});if(value===current.answer){score+=10;$("score").textContent=score;if(score>best())try{localStorage.setItem("ostoragames-g3s5-"+game,String(score))}catch(e){}$("feedback").textContent="إجابة صحيحة! "+current.hint;button.classList.add("correct")}else{$("feedback").textContent="الإجابة الصحيحة: "+current.answer+". "+current.hint;button.classList.add("wrong")}}
$("next").onclick=()=>{if(finished){score=0;round=1;finished=false;$("score").textContent=0;$("next").textContent="السؤال التالي";nextQ();return}if(!locked){$("feedback").textContent="أجب عن السؤال الحالي أولا.";return}if(round===10){finished=true;$("feedback").textContent="انتهت الجولة! نتيجتك "+score+" من 100. أفضل نتيجة: "+best();$("next").textContent="إعادة الجولة";return}round++;nextQ()};
$("hint").onclick=()=>$("feedback").textContent="تلميح: "+current.hint;
$("back-list").onclick=()=>{play.classList.add("hidden");list.classList.remove("hidden");list.scrollIntoView({behavior:"smooth"})};
})();