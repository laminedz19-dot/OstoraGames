(function(){
"use strict";
const $=id=>document.getElementById(id);
const r=(a,b)=>Math.floor(Math.random()*(b-a+1))+a;
const activities=[
["صياد الأشكال","تمييز الأشكال المستوية",()=>{let names=["مثلث","مربع","مستطيل","دائرة","معين"];let x=names[r(0,4)];return Q("أيّ مما يلي شكل مستوٍ؟",x, "الشكل المستوي له بعدان: الطول والعرض.",names)}],
["مخبر الزوايا","التعرف على الزاوية القائمة",()=>{let x=r(0,2),angles=[35,90,125],opts=["حادة","قائمة","منفرجة"];return Q("زاوية قياسها "+angles[x]+"° هي زاوية...",opts[x],"القائمة قياسها 90°، والحادة أصغر، والمنفرجة أكبر.",opts)}],
["متاهة التوازي","التعرف على المستقيمين المتوازيين",()=>Q("مستقيمان لا يلتقيان مهما مددناهما وفي نفس المستوى هما...", "متوازيان","المستقيمان المتوازيان لا يتقاطعان.",["متوازيان","متعامدان","متقاطعان","منطبقان"])],
["كاشف التعامد","التعرف على التعامد",()=>Q("إذا شكّل مستقيمان زاوية 90° فهما...", "متعامدان","التعامد يعني أن الزاوية بين المستقيمين قائمة.",["متوازيان","متعامدان","منحنيان","متطابقان"])],
["ميزان الأطوال","تحويل وحدات الطول",()=>{let a=r(2,9);return Q(a+" m تساوي كم cm؟",a*100,"كل متر يساوي 100 سنتيمتر.")}],
["مهمة المنتصف","حساب منتصف قطعة",()=>{let a=r(2,20)*2;return Q("طول قطعة [AB] هو "+a+" cm. ما طول AM إذا كان M منتصفها؟",a/2,"المنتصف يقسم القطعة إلى جزأين متساويين.")}],
["باني المثلث","مجموع زوايا المثلث",()=>{let a=r(25,80),b=r(20,90-a);return Q("زاويتان في مثلث قياسهما "+a+"° و"+b+"°. ما قياس الزاوية الثالثة؟",180-a-b,"مجموع زوايا كل مثلث يساوي 180°.")}],
["خبير الرباعيات","خصائص المستطيل",()=>Q("أي خاصية تميز المستطيل؟","أربع زوايا قائمة","للمستطيل أربع زوايا قائمة، وأضلاعه المتقابلة متساوية ومتوازية.",["أربع زوايا قائمة","ثلاثة أضلاع","لا أضلاع متوازية","كل أضلاعه منحنية"])],
["محيط المربع","حساب محيط المربع",()=>{let a=r(2,15);return Q("مربع طول ضلعه "+a+" cm. احسب محيطه.",4*a,"محيط المربع = 4 × طول الضلع.")}],
["مساحة المربع","حساب مساحة المربع",()=>{let a=r(2,12);return Q("مربع طول ضلعه "+a+" cm. احسب مساحته.",a*a,"مساحة المربع = الضلع × الضلع.")}],
["محيط المستطيل","حساب محيط المستطيل",()=>{let a=r(3,15),b=r(2,a-1);return Q("مستطيل طوله "+a+" cm وعرضه "+b+" cm. محيطه؟",2*(a+b),"محيط المستطيل = 2 × (الطول + العرض).")}],
["مساحة المستطيل","حساب مساحة المستطيل",()=>{let a=r(3,15),b=r(2,10);return Q("مستطيل طوله "+a+" cm وعرضه "+b+" cm. مساحته؟",a*b,"مساحة المستطيل = الطول × العرض.")}],
["شبكة المربعات","قياس المساحة بالرصف",()=>{let a=r(2,8),b=r(2,7);return Q("شكل غطيناه بمربعات وحدة: "+a+" صفوف و"+b+" أعمدة. كم مربعًا نحتاج؟",a*b,"نضرب عدد الصفوف في عدد الأعمدة.")}],
["محيط المثلث","حساب محيط المثلث",()=>{let a=r(3,9),b=r(3,9),c=r(3,9);return Q("أضلاع مثلث أطوالها "+a+" و"+b+" و"+c+" cm. محيطه؟",a+b+c,"محيط المثلث هو مجموع أطوال أضلاعه.")}],
["دائرة وأقطار","العلاقة بين نصف القطر والقطر",()=>{let a=r(2,12);return Q("نصف قطر دائرة "+a+" cm. ما قطرها؟",2*a,"القطر يساوي ضعف نصف القطر.")}],
["حارس الدائرة","تمييز مركز الدائرة",()=>Q("النقطة التي تبعد المسافة نفسها عن كل نقاط الدائرة تسمى...", "المركز","كل نقطة من الدائرة تبعد نصف القطر عن المركز.",["المركز","الرأس","منتصف القوس","المحيط"])],
["طول القطر","حساب نصف القطر",()=>{let a=r(2,15)*2;return Q("قطر دائرة "+a+" cm. نصف قطرها؟",a/2,"نصف القطر يساوي نصف القطر.")}],
["مساحة المثلث القائم","حساب مساحة مثلث قائم",()=>{let a=r(2,10)*2,b=r(2,9);return Q("مثلث قائم ضلعاه القائمان "+a+" cm و"+b+" cm. مساحته؟",a*b/2,"مساحة المثلث القائم = (الضلع القائم الأول × الثاني) ÷ 2.")}],
["محيط الدائرة","تقدير محيط الدائرة",()=>{let d=r(2,10);return Q("قطر دائرة "+d+" cm. قرّب محيطها باستعمال π≈3,14.",Math.round(3.14*d*100)/100,"محيط الدائرة ≈ π × القطر.")}],
["منقلة الأبطال","قياس الزاوية",()=>{let a=[30,45,60,90,120,150][r(0,5)];return Q("زاوية قياسها "+a+"°. صنفها.",a<90?"حادة":a===90?"قائمة":"منفرجة","الحادة أصغر من 90°، القائمة 90°، والمنفرجة بين 90° و180°.",["حادة","قائمة","منفرجة"]) }],
["تحدي المحيط والمساحة","التمييز بين المحيط والمساحة",()=>Q("أي وحدة تناسب قياس مساحة أرضية؟","m²","المساحة تقاس بوحدات مربعة مثل cm² وm².",["m","m²","cm","km"])],
["اختبار المكتسبات الهندسية","تقويم شامل للمقطع",()=>activities[r(0,19)][2]()]
];
function Q(prompt,answer,why,labels){return {prompt,answer,why,labels}}
let game=0,level="easy",score=0,round=1,question=null,locked=false,finished=false;
const list=$("game-list"),play=$("play-area");
activities.forEach((g,i)=>{let b=document.createElement("button");b.className="level-card";b.type="button";let n=document.createElement("span");n.className="num";n.textContent=String(i+1).padStart(2,"0");let h=document.createElement("h3");h.textContent=g[0];let p=document.createElement("p");p.textContent=g[1];b.append(n,h,p);b.addEventListener("click",()=>start(i));list.append(b)});
function best(){try{return Number(localStorage.getItem("ostoragames-s2-best-"+game)||0)}catch(e){return 0}}
function save(){try{if(score>best())localStorage.setItem("ostoragames-s2-best-"+game,String(score))}catch(e){}}
function start(i){game=i;score=0;round=1;finished=false;$("next").textContent="السؤال التالي";$("score").textContent=0;$("best-score").textContent=best();$("active-title").textContent=activities[i][0];$("game-number").textContent="اللعبة "+(i+1)+" من 22";$("mode-label").textContent="هندسة وقياس";$("game-instruction").textContent=activities[i][1];list.classList.add("hidden");play.classList.remove("hidden");nextQuestion();play.scrollIntoView({behavior:"smooth"})}
function options(){if(question.labels)return [...question.labels].sort(()=>Math.random()-.5);let set=new Set([question.answer]);while(set.size<4){let d=r(1,Math.max(4,Math.ceil(Math.abs(question.answer)*.3)));let v=Math.max(0,Math.round((question.answer+(Math.random()>.5?d:-d))*100)/100);if(v!==question.answer)set.add(v)}return [...set].sort(()=>Math.random()-.5)}
function nextQuestion(){locked=false;question=activities[game][2]();$("prompt").textContent=question.prompt;$("round").textContent=round;$("feedback").textContent="";let area=$("answer-area");area.replaceChildren();options().forEach(v=>{let b=document.createElement("button");b.type="button";b.className="answer-option";b.textContent=typeof v==="number"?String(v).replace(".",","):v;b.addEventListener("click",()=>check(v,b));area.append(b)})}
function check(v,b){if(locked)return;locked=true;let ok=typeof question.answer==="number"?Math.abs(v-question.answer)<.001:v===question.answer;if(ok){score+=10;$("score").textContent=score;save();$("best-score").textContent=best();$("feedback").textContent="إجابة صحيحة! "+question.why;b.classList.add("correct")}else{$("feedback").textContent="حاول مرة أخرى في السؤال القادم. "+question.why+" الإجابة الصحيحة: "+question.answer;b.classList.add("wrong")}}
$("next").addEventListener("click",()=>{if(finished){score=0;round=1;finished=false;$("score").textContent=0;$("next").textContent="السؤال التالي";nextQuestion();return;}if(!locked){$("feedback").textContent="أجب عن السؤال الحالي أولًا.";return;}if(round===10){finished=true;$("feedback").textContent="انتهت الجولة! نتيجتك "+score+" من 100. أفضل نتيجة: "+best();$("next").textContent="إعادة الجولة";return;}round++;nextQuestion()});
$("hint").addEventListener("click",()=>{$("feedback").textContent="تلميح: "+question.why});
$("back-list").addEventListener("click",()=>{play.classList.add("hidden");list.classList.remove("hidden");list.scrollIntoView({behavior:"smooth"})});
document.querySelectorAll("[data-level]").forEach(b=>b.addEventListener("click",()=>{level=b.dataset.level;document.querySelectorAll("[data-level]").forEach(x=>x.classList.toggle("selected",x===b));nextQuestion()}));
})();
