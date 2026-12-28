(function(){
"use strict";
const G=[
{"name":"جداء عددين نسبيين","prompt":"احسب: (−7) × (+3).","answer":"−21","choices":["−21","+21","−10"],"hint":"جداء عددين مختلفي الإشارة سالب."},
{"name":"جداء عددين سالبين","prompt":"احسب: (−6) × (−4).","answer":"+24","choices":["−24","+24","−10"],"hint":"جداء عددين سالبين موجب."},
{"name":"جداء ثلاثة أعداد","prompt":"ما إشارة الجداء (−2) × (−3) × (+5)؟","answer":"موجب","choices":["موجب","سالب","منعدم"],"hint":"جداء سالبين موجب، ثم موجب في موجب."},
{"name":"حاصل قسمة عددين نسبيين","prompt":"احسب: (−42) ÷ (+6).","answer":"−7","choices":["−7","+7","−36"],"hint":"القسمة بين عددين مختلفي الإشارة تعطي عددا سالبا."},
{"name":"قسمة عددين سالبين","prompt":"احسب: (−56) ÷ (−8).","answer":"+7","choices":["−7","+7","−48"],"hint":"حاصل قسمة عددين لهما نفس الإشارة موجب."},
{"name":"إشارة حاصل القسمة","prompt":"ما إشارة حاصل قسمة عددين نسبيين غير معدومين لهما إشارتان مختلفتان؟","answer":"سالبة","choices":["موجبة","سالبة","منعدمة"],"hint":"إشارتان مختلفتان تعطيان حاصل قسمة سالبا."},
{"name":"تبسيط جداء","prompt":"احسب: 2 × (−3) × (−4).","answer":"+24","choices":["−24","+24","−9"],"hint":"احسب جداء العددين السالبين أولا ثم اضرب في 2."},
{"name":"مقلوب عدد","prompt":"ما مقلوب العدد 5؟","answer":"1/5","choices":["−5","1/5","5"],"hint":"مقلوب a غير المنعدم هو 1/a."},
{"name":"مقلوب كسر","prompt":"ما مقلوب الكسر 3/7؟","answer":"7/3","choices":["3/7","−7/3","7/3"],"hint":"نبدل البسط والمقام."},
{"name":"مقلوب عدد سالب","prompt":"ما مقلوب العدد −4؟","answer":"−1/4","choices":["1/4","−1/4","−4"],"hint":"المقلوب يحافظ على الإشارة ويقلب العدد."},
{"name":"اختزال كسر","prompt":"اختزل الكسر 18/24 إلى أبسط صورة.","answer":"3/4","choices":["2/3","3/4","6/8"],"hint":"نقسم البسط والمقام على القاسم المشترك الأكبر 6."},
{"name":"مقارنة كسرين","prompt":"أي الكسرين أكبر: 3/5 أم 4/5؟","answer":"4/5","choices":["3/5","4/5","متساويان"],"hint":"عند تساوي المقامين نقارن البسطين."},
{"name":"جمع كسرين لهما نفس المقام","prompt":"احسب: 2/7 + 3/7.","answer":"5/7","choices":["5/14","5/7","6/7"],"hint":"نجمع البسطين ونحتفظ بالمقام نفسه."},
{"name":"طرح كسرين لهما نفس المقام","prompt":"احسب: 6/9 − 2/9.","answer":"4/9","choices":["4/9","4/18","8/9"],"hint":"نطرح البسطين ونحتفظ بالمقام."},
{"name":"جمع كسرين بمقامين مختلفين","prompt":"احسب: 1/2 + 1/4.","answer":"3/4","choices":["2/6","3/4","1/4"],"hint":"نوحد المقامين: 1/2 = 2/4."},
{"name":"طرح كسرين بمقامين مختلفين","prompt":"احسب: 3/4 − 1/2.","answer":"1/4","choices":["1/4","2/2","2/4"],"hint":"1/2 = 2/4، ثم نطرح."},
{"name":"ضرب كسرين","prompt":"احسب: 2/3 × 3/5.","answer":"2/5","choices":["5/8","2/5","6/8"],"hint":"نضرب البسط في البسط والمقام في المقام ثم نختزل."},
{"name":"قسمة كسرين","prompt":"احسب: 2/3 ÷ 4/5.","answer":"5/6","choices":["8/15","5/6","6/5"],"hint":"نضرب الكسر الأول في مقلوب الكسر الثاني."},
{"name":"أخذ كسر من عدد","prompt":"احسب 3/4 من 20.","answer":"15","choices":["12","15","16"],"hint":"نحسب 20 × 3/4."},
{"name":"كتابة كسر على شكل عدد عشري","prompt":"ما الكتابة العشرية للكسر 3/4؟","answer":"0,75","choices":["0,25","0,5","0,75"],"hint":"نقسم 3 على 4."},
{"name":"العمليات على الأعداد الناطقة","prompt":"احسب: (−1/2) + (+3/2).","answer":"1","choices":["−2","1","2"],"hint":"نجمع البسطين لأن المقامين متساويان."},
{"name":"مسألة توظيفية في الكسور","prompt":"شربت سلمى 2/5 من قارورة ماء صباحا و1/5 مساء. ما الكسر الذي شربته؟","answer":"3/5","choices":["1/5","2/5","3/5"],"hint":"نجمع الكسرين لأن لهما المقام نفسه."}
],$=id=>document.getElementById(id);
let game=0,score=0,round=1,current,locked=false,finished=false;
const list=$("game-list"),play=$("play-area");
G.forEach((g,i)=>{const card=document.createElement("article");card.className="activity-card";const n=document.createElement("span");n.className="num";n.textContent=String(i+1).padStart(2,"0");const h=document.createElement("h3");h.textContent=g.name;const p=document.createElement("p");p.className="activity-explanation";p.textContent=g.explanation||g.hint||g.prompt;const q=document.createElement("p");q.className="activity-question";q.textContent=g.prompt;const b=document.createElement("button");b.type="button";b.className="primary-button activity-enter";b.textContent="الدخول للعبة";b.addEventListener("click",()=>start(i));card.append(n,h,p,q,b);list.append(card)});
function best(){try{return Number(localStorage.getItem("ostoragames-g3s1-"+game)||0)}catch(e){return 0}}
function start(i){game=i;score=0;round=1;finished=false;$("next").textContent="السؤال التالي";$("score").textContent=0;$("best-score").textContent=best();$("active-title").textContent=G[i].name;$("game-number").textContent="النشاط "+(i+1)+" من 22";$("game-instruction").textContent=G[i].prompt;list.classList.add("hidden");play.classList.remove("hidden");nextQ();play.scrollIntoView({behavior:"smooth"})}
function nextQ(){locked=false;const index=(game+round-1)%G.length;current=G[index];$("active-title").textContent=current.name;$("game-number").textContent="النشاط "+(index+1)+" من 22";$("game-instruction").textContent="نشاط الجولة: "+current.name+" · جولة متنوعة تبدأ من النشاط المختار";$("round").textContent=round;$("prompt").textContent=current.prompt;$("feedback").textContent="";const area=$("answer-area");area.replaceChildren();current.choices.slice().sort(()=>Math.random()-.5).forEach(value=>{const b=document.createElement("button");b.type="button";b.className="answer-option";b.textContent=value;b.onclick=()=>check(value,b);area.append(b)});$("best-score").textContent=best()}
function check(value,button){if(locked)return;locked=true;document.querySelectorAll("#answer-area button").forEach(option=>{option.disabled=true;});if(value===current.answer){score+=10;$("score").textContent=score;if(score>best())try{localStorage.setItem("ostoragames-g3s1-"+game,String(score))}catch(e){}$("feedback").textContent="إجابة صحيحة! "+current.hint;button.classList.add("correct")}else{$("feedback").textContent="الإجابة الصحيحة: "+current.answer+". "+current.hint;button.classList.add("wrong")}}
$("next").onclick=()=>{if(finished){score=0;round=1;finished=false;$("score").textContent=0;$("next").textContent="السؤال التالي";nextQ();return}if(!locked){$("feedback").textContent="أجب عن السؤال الحالي أولا.";return}if(round===10){finished=true;$("feedback").textContent="انتهت الجولة! نتيجتك "+score+" من 100. أفضل نتيجة: "+best();$("next").textContent="إعادة الجولة";return}round++;nextQ()};
$("hint").onclick=()=>$("feedback").textContent="تلميح: "+current.hint;
$("back-list").onclick=()=>{play.classList.add("hidden");list.classList.remove("hidden");list.scrollIntoView({behavior:"smooth"})};
})();