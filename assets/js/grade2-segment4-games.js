(function(){
"use strict";
const G=[
{"name":"التعرف على العدد النسبي","prompt":"أي من الأعداد التالية عدد نسبي سالب؟","answer":"−3,5","choices":["4","0","−3,5"],"hint":"العدد النسبي السالب أصغر من الصفر."},
{"name":"الأعداد المتقابلة","prompt":"ما العدد المقابل للعدد −7؟","answer":"+7","choices":["−7","+7","0"],"hint":"العددان المتقابلان لهما نفس البعد عن الصفر وإشارتان مختلفتان."},
{"name":"القيمة المطلقة","prompt":"ما القيمة المطلقة للعدد −12؟","answer":"12","choices":["−12","0","12"],"hint":"القيمة المطلقة هي المسافة عن الصفر."},
{"name":"مقارنة عددين نسبيين","prompt":"أي العلاقتين صحيحة؟","answer":"−5 < −2","choices":["−5 > −2","−5 < −2","−5 = −2"],"hint":"على مستقيم الأعداد، العدد الأكثر يسارا هو الأصغر."},
{"name":"ترتيب أعداد نسبية","prompt":"رتب الأعداد −3 و+2 و−1 تصاعديا. ما الترتيب الصحيح؟","answer":"−3 ، −1 ، +2","choices":["+2 ، −1 ، −3","−1 ، −3 ، +2","−3 ، −1 ، +2"],"hint":"نبدأ بالأصغر، أي الأبعد يسارا على المستقيم."},
{"name":"فاصلة نقطة على مستقيم","prompt":"نقطة A فاصلتها −4 ونقطة B فاصلتها +2. ما طول القطعة [AB]؟","answer":"6","choices":["2","4","6"],"hint":"المسافة بينهما تساوي |2 − (−4)|."},
{"name":"جمع عددين لهما نفس الإشارة","prompt":"احسب: (−6) + (−3).","answer":"−9","choices":["−9","+9","−3"],"hint":"نجمع القيمتين المطلقـتين ونحتفظ بالإشارة السالبة."},
{"name":"جمع عددين مختلفي الإشارة","prompt":"احسب: (−8) + (+5).","answer":"−3","choices":["−13","−3","+3"],"hint":"نطرح القيمتين المطلقـتين ونأخذ إشارة العدد الأكبر قيمة مطلقة."},
{"name":"طرح عددين نسبيين","prompt":"احسب: (+4) − (+9).","answer":"−5","choices":["+5","−5","−13"],"hint":"الطرح يعادل جمع مقابل العدد المطروح."},
{"name":"طرح عدد سالب","prompt":"احسب: (−3) − (−7).","answer":"+4","choices":["−10","−4","+4"],"hint":"طرح عدد سالب يعادل إضافة مقابله."},
{"name":"جداء عددين نسبيين","prompt":"ما إشارة جداء عددين سالبين غير معدومين؟","answer":"موجب","choices":["سالب","موجب","منعدم"],"hint":"جداء عددين لهما نفس الإشارة موجب."},
{"name":"جداء عددين مختلفي الإشارة","prompt":"احسب: (−4) × (+3).","answer":"−12","choices":["+12","−12","−7"],"hint":"جداء عددين مختلفي الإشارة سالب."},
{"name":"حاصل قسمة عددين نسبيين","prompt":"احسب: (−24) ÷ (−6).","answer":"+4","choices":["−4","+4","+18"],"hint":"حاصل قسمة عددين لهما نفس الإشارة موجب."},
{"name":"إحداثيا نقطة في معلم","prompt":"في معلم متعامد، النقطة A إحداثياها (3 ؛ −2). ما فاصلتها؟","answer":"3","choices":["−2","3","5"],"hint":"الفاصلة هي الإحداثي الأول."},
{"name":"قراءة الترتيب في معلم","prompt":"في الزوج المرتب (−4 ؛ 5)، ما الترتيبة؟","answer":"5","choices":["−4","5","−9"],"hint":"الترتيبة هي الإحداثي الثاني."},
{"name":"حساب قيمة عبارة حرفية","prompt":"إذا كانت A = 3x + 2 و x = 4، فما قيمة A؟","answer":"14","choices":["10","12","14"],"hint":"نعوض x بالعدد 4 ثم نحسب 3×4+2."},
{"name":"تبسيط مجموع حدود متشابهة","prompt":"بسط العبارة: 3x + 5x.","answer":"8x","choices":["8x","15x","8"],"hint":"نجمع المعاملين لأن الحدين متشابهان."},
{"name":"تبسيط عبارة حرفية","prompt":"بسط: 7a − 2a + 3.","answer":"5a + 3","choices":["5a + 3","9a + 3","5a − 3"],"hint":"نجمع الحدود التي تحتوي على a فقط."},
{"name":"نشر حاصل ضرب","prompt":"انشر: 3(x + 4).","answer":"3x + 12","choices":["3x + 4","3x + 12","x + 12"],"hint":"نضرب 3 في كل حد داخل القوس."},
{"name":"اختزال عبارة باستعمال التوزيع","prompt":"بسط: 2(x + 3) + x.","answer":"3x + 6","choices":["2x + 6","3x + 6","3x + 3"],"hint":"انشر أولا ثم اجمع الحدود المتشابهة."},
{"name":"التحقق من مساواة","prompt":"هل العدد x = 3 يحقق المساواة 2x + 1 = 7؟","answer":"نعم","choices":["نعم","لا","لا يمكن التحديد"],"hint":"عوض x بالعدد 3 في طرفي المساواة."},
{"name":"إتمام مساواة","prompt":"إذا كان 4x = 20، فما قيمة x؟","answer":"5","choices":["4","5","16"],"hint":"نقسم طرفي المساواة على 4."}
],$=id=>document.getElementById(id);
let game=0,score=0,round=1,current,locked=false,finished=false;
const list=$("game-list"),play=$("play-area");
G.forEach((g,i)=>{const card=document.createElement("article");card.className="activity-card";const n=document.createElement("span");n.className="num";n.textContent=String(i+1).padStart(2,"0");const h=document.createElement("h3");h.textContent=g.name;const p=document.createElement("p");p.className="activity-explanation";p.textContent=g.explanation||g.hint||g.prompt;const q=document.createElement("p");q.className="activity-question";q.textContent=g.prompt;const b=document.createElement("button");b.type="button";b.className="primary-button activity-enter";b.textContent="الدخول للعبة";b.addEventListener("click",()=>start(i));card.append(n,h,p,q,b);list.append(card)});
function best(){try{return Number(localStorage.getItem("ostoragames-g2s4-"+game)||0)}catch(e){return 0}}
function start(i){game=i;score=0;round=1;finished=false;$("next").textContent="السؤال التالي";$("score").textContent=0;$("best-score").textContent=best();$("active-title").textContent=G[i].name;$("game-number").textContent="النشاط "+(i+1)+" من 22";$("game-instruction").textContent=G[i].prompt;list.classList.add("hidden");play.classList.remove("hidden");nextQ();play.scrollIntoView({behavior:"smooth"})}
function nextQ(){locked=false;const index=(game+round-1)%G.length;current=G[index];$("active-title").textContent=current.name;$("game-number").textContent="النشاط "+(index+1)+" من 22";$("game-instruction").textContent="نشاط الجولة: "+current.name+" · جولة متنوعة تبدأ من النشاط المختار";$("round").textContent=round;$("prompt").textContent=current.prompt;$("feedback").textContent="";const area=$("answer-area");area.replaceChildren();current.choices.slice().sort(()=>Math.random()-.5).forEach(value=>{const b=document.createElement("button");b.type="button";b.className="answer-option";b.textContent=value;b.onclick=()=>check(value,b);area.append(b)});$("best-score").textContent=best()}
function check(value,button){if(locked)return;locked=true;document.querySelectorAll("#answer-area button").forEach(option=>{option.disabled=true;});if(value===current.answer){score+=10;$("score").textContent=score;if(score>best())try{localStorage.setItem("ostoragames-g2s4-"+game,String(score))}catch(e){}$("feedback").textContent="إجابة صحيحة! "+current.hint;button.classList.add("correct")}else{$("feedback").textContent="الإجابة الصحيحة: "+current.answer+". "+current.hint;button.classList.add("wrong")}}
$("next").onclick=()=>{if(finished){score=0;round=1;finished=false;$("score").textContent=0;$("next").textContent="السؤال التالي";nextQ();return}if(!locked){$("feedback").textContent="أجب عن السؤال الحالي أولا.";return}if(round===10){finished=true;$("feedback").textContent="انتهت الجولة! نتيجتك "+score+" من 100. أفضل نتيجة: "+best();$("next").textContent="إعادة الجولة";return}round++;nextQ()};
$("hint").onclick=()=>$("feedback").textContent="تلميح: "+current.hint;
$("back-list").onclick=()=>{play.classList.add("hidden");list.classList.remove("hidden");list.scrollIntoView({behavior:"smooth"})};
})();