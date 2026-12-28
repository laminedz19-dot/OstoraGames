(function(){
"use strict";
const G=[
{"name":"تعريف الشعاع","prompt":"ما المعطيات التي تحدد شعاعا؟","answer":"الاتجاه والمنحى والطول","choices":["الاتجاه فقط","الاتجاه والمنحى والطول","الطول فقط"],"hint":"الشعاع يتميز باتجاه ومنحى وطول."},
{"name":"شعاع مرتبط بانسحاب","prompt":"إذا كانت A′ صورة A بالانسحاب ذي الشعاع u، فما الشعاع المرتبط؟","answer":"AA′ = u","choices":["AA′ = u","A′A = u","AA′ = 0"],"hint":"شعاع الانسحاب ينطلق من النقطة الأصلية نحو صورتها."},
{"name":"تساوي شعاعين","prompt":"متى يكون شعاعان متساويين؟","answer":"لهما نفس الاتجاه والمنحى والطول","choices":["لهما نفس المبدأ فقط","لهما نفس الاتجاه والمنحى والطول","لهما نفس الطول فقط"],"hint":"تساوي الأشعة يتطلب العناصر الثلاثة."},
{"name":"الشعاع المعاكس","prompt":"ما خصائص الشعاع المعاكس للشعاع AB؟","answer":"نفس الاتجاه والطول ومنحى معاكس","choices":["اتجاه عمودي وطول نفسه","نفس الاتجاه والطول ومنحى معاكس","نفس المنحى وطول مضاعف"],"hint":"الشعاع المعاكس يبدل المنحى فقط."},
{"name":"مجموع شعاعين","prompt":"حسب علاقة شال، ما مجموع الشعاعين AB وBC؟","answer":"AC","choices":["AC","CA","AB"],"hint":"نهاية الشعاع الأول هي مبدأ الثاني."},
{"name":"علاقة شال","prompt":"أكمل: AB + BC + CD = ؟","answer":"AD","choices":["AD","DA","AC"],"hint":"نصل المبدأ A بالنهاية D."},
{"name":"فرق شعاعين","prompt":"ما الشعاع المكافئ لـ AB − AC؟","answer":"CB","choices":["BC","CB","AB"],"hint":"AB − AC = AB + CA، وبحسب شال يساوي CB."},
{"name":"شعاع من منتصف","prompt":"إذا كان I منتصف [AB]، فما العلاقة بين الشعاعين IA وIB؟","answer":"IA = −IB","choices":["IA = IB","IA = −IB","IA = 2IB"],"hint":"الشعاعان من المنتصف إلى الطرفين متساويان في الطول ومتعاكسان."},
{"name":"منتصف قطعة بإحداثيات","prompt":"ما إحداثيا منتصف A(2 ؛ 4) وB(6 ؛ 8)؟","answer":"(4 ؛ 6)","choices":["(3 ؛ 6)","(4 ؛ 6)","(8 ؛ 12)"],"hint":"نحسب متوسط الإحداثيين: (2+6)/2 و(4+8)/2."},
{"name":"إحداثيا شعاع","prompt":"إذا كانت A(1 ؛ 2) وB(5 ؛ 7)، فما إحداثيا الشعاع AB؟","answer":"(4 ؛ 5)","choices":["(6 ؛ 9)","(4 ؛ 5)","(−4 ؛ −5)"],"hint":"نطرح إحداثيي A من إحداثيي B."},
{"name":"إحداثيا صورة نقطة","prompt":"A(2 ؛ 3) وصورتها بالانسحاب ذي الشعاع (−1 ؛ 4). ما إحداثيا A′؟","answer":"(1 ؛ 7)","choices":["(3 ؛ −1)","(1 ؛ 7)","(−2 ؛ 12)"],"hint":"نجمع إحداثيي الشعاع مع إحداثيي A."},
{"name":"حساب طول شعاع","prompt":"ما طول الشعاع ذي الإحداثيين (3 ؛ 4)؟","answer":"5","choices":["4","5","7"],"hint":"طوله √(3²+4²) = 5."},
{"name":"المسافة بين نقطتين","prompt":"احسب المسافة بين A(0 ؛ 0) وB(6 ؛ 8).","answer":"10","choices":["8","10","14"],"hint":"√(6²+8²) = √100."},
{"name":"منتصف قطعة على محور","prompt":"ما فاصلة منتصف النقطتين A(−2 ؛ 0) وB(6 ؛ 0)؟","answer":"2","choices":["−2","2","4"],"hint":"(−2+6)/2 = 2."},
{"name":"شعاعان متساويان بالإحداثيات","prompt":"متى يكون الشعاعان (a ؛ b) و(c ؛ d) متساويين؟","answer":"a = c و b = d","choices":["a = d و b = c","a = c و b = d","a+b = c+d فقط"],"hint":"يجب تساوي المركبتين كل على حدة."},
{"name":"مجموع شعاعين بالإحداثيات","prompt":"احسب (2 ؛ 3) + (4 ؛ −1).","answer":"(6 ؛ 2)","choices":["(6 ؛ 2)","(−2 ؛ 4)","(8 ؛ 3)"],"hint":"نجمع الفواصل معا والترتيبات معا."},
{"name":"الشعاع المضاعف","prompt":"إذا كان u = (2 ؛ −3)، فما 2u؟","answer":"(4 ؛ −6)","choices":["(2 ؛ −6)","(4 ؛ −6)","(4 ؛ 6)"],"hint":"نضرب كل مركبة في 2."},
{"name":"التحقق من التوازي","prompt":"إذا كان AB = (2 ؛ 4) وCD = (1 ؛ 2)، فما العلاقة بين المستقيمين (AB) و(CD)؟","answer":"متوازيان","choices":["متعامدان","متوازيان","متطابقان بالضرورة"],"hint":"المتجهتان متناسبتان: AB = 2 CD."},
{"name":"منتصف في معلم","prompt":"A(−4 ؛ 2) وB(2 ؛ 6). ما إحداثيا منتصف [AB]؟","answer":"(−1 ؛ 4)","choices":["(−1 ؛ 4)","(1 ؛ 4)","(−2 ؛ 8)"],"hint":"متوسط الفواصل −1 ومتوسط التراتيب 4."},
{"name":"علاقة متوازي الأضلاع","prompt":"إذا كان ABCD متوازي أضلاع، فما العلاقة الشعاعية الصحيحة؟","answer":"AB = DC","choices":["AB = DC","AB = CD","AB = AD"],"hint":"الأضلاع المتقابلة متساوية ومتوازية وبنفس المنحى عند كتابة DC."},
{"name":"قطرا متوازي الأضلاع","prompt":"ماذا نستنتج عن قطري متوازي الأضلاع؟","answer":"ينصف كل منهما الآخر","choices":["متعامدان دائما","ينصف كل منهما الآخر","متساويان دائما"],"hint":"نقطة تقاطعهما منتصف كل قطر."},
{"name":"تعيين نقطة بالانسحاب","prompt":"إذا كان D بحيث AD = BC، فما الرباعي ABCD؟","answer":"متوازي أضلاع","choices":["مربع دائما","متوازي أضلاع","مثلث متساوي الأضلاع"],"hint":"تساوي شعاعين متقابلين يثبت توازيهما وتساويهما، وهي خاصية متوازي الأضلاع."}
],$=id=>document.getElementById(id);
let game=0,score=0,round=1,current,locked=false,finished=false;
const list=$("game-list"),play=$("play-area");
G.forEach((g,i)=>{const b=document.createElement("button");b.type="button";b.className="level-card";const n=document.createElement("span");n.className="num";n.textContent=String(i+1).padStart(2,"0");const h=document.createElement("h3");h.textContent=g.name;const p=document.createElement("p");p.textContent=g.prompt;b.append(n,h,p);b.onclick=()=>start(i);list.append(b)});
function best(){try{return Number(localStorage.getItem("ostoragames-g4s4-"+game)||0)}catch(e){return 0}}
function start(i){game=i;score=0;round=1;finished=false;$("next").textContent="السؤال التالي";$("score").textContent=0;$("best-score").textContent=best();$("active-title").textContent=G[i].name;$("game-number").textContent="النشاط "+(i+1)+" من 22";$("game-instruction").textContent=G[i].prompt;list.classList.add("hidden");play.classList.remove("hidden");nextQ();play.scrollIntoView({behavior:"smooth"})}
function nextQ(){locked=false;const index=(game+round-1)%G.length;current=G[index];$("active-title").textContent=current.name;$("game-number").textContent="النشاط "+(index+1)+" من 22";$("game-instruction").textContent="نشاط الجولة: "+current.name+" · جولة متنوعة تبدأ من النشاط المختار";$("round").textContent=round;$("prompt").textContent=current.prompt;$("feedback").textContent="";const area=$("answer-area");area.replaceChildren();current.choices.slice().sort(()=>Math.random()-.5).forEach(value=>{const b=document.createElement("button");b.type="button";b.className="answer-option";b.textContent=value;b.onclick=()=>check(value,b);area.append(b)});$("best-score").textContent=best()}
function check(value,button){if(locked)return;locked=true;document.querySelectorAll("#answer-area button").forEach(option=>{option.disabled=true;});if(value===current.answer){score+=10;$("score").textContent=score;if(score>best())try{localStorage.setItem("ostoragames-g4s4-"+game,String(score))}catch(e){}$("feedback").textContent="إجابة صحيحة! "+current.hint;button.classList.add("correct")}else{$("feedback").textContent="الإجابة الصحيحة: "+current.answer+". "+current.hint;button.classList.add("wrong")}}
$("next").onclick=()=>{if(finished){score=0;round=1;finished=false;$("score").textContent=0;$("next").textContent="السؤال التالي";nextQ();return}if(!locked){$("feedback").textContent="أجب عن السؤال الحالي أولا.";return}if(round===10){finished=true;$("feedback").textContent="انتهت الجولة! نتيجتك "+score+" من 100. أفضل نتيجة: "+best();$("next").textContent="إعادة الجولة";return}round++;nextQ()};
$("hint").onclick=()=>$("feedback").textContent="تلميح: "+current.hint;
$("back-list").onclick=()=>{play.classList.add("hidden");list.classList.remove("hidden");list.scrollIntoView({behavior:"smooth"})};
})();