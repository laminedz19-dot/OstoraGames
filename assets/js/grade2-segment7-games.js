(function(){
"use strict";
const G=[
{"name":"التعرف على الموشور القائم","prompt":"ما الشكلان المتطابقان والمتوازيان اللذان يحددان الموشور القائم؟","answer":"قاعدتاه","choices":["قاعدتاه","وجهان جانبيان فقط","رأسان"],"hint":"للموشور القائم قاعدتان متطابقتان ومتوازيتان."},
{"name":"قاعدة الموشور","prompt":"إذا كانت قاعدة موشور قائم مثلثا، فما اسم الموشور؟","answer":"موشور ثلاثي","choices":["موشور رباعي","موشور ثلاثي","أسطوانة"],"hint":"يسمى الموشور بحسب شكل قاعدته."},
{"name":"الأوجه الجانبية للموشور","prompt":"ما شكل الأوجه الجانبية لموشور قائم؟","answer":"مستطيلات","choices":["مثلثات دائما","دوائر","مستطيلات"],"hint":"الأحرف الجانبية عمودية على القاعدتين، فتكون الأوجه الجانبية مستطيلات."},
{"name":"عدد أوجه موشور ثلاثي","prompt":"كم وجها لموشور قائم قاعدته مثلث؟","answer":"5 أوجه","choices":["4 أوجه","5 أوجه","6 أوجه"],"hint":"قاعدتان مثلثيتان وثلاثة أوجه جانبية."},
{"name":"عدد أحرف موشور ثلاثي","prompt":"كم حرفا لموشور ثلاثي؟","answer":"9 أحرف","choices":["6 أحرف","8 أحرف","9 أحرف"],"hint":"ثلاثة أحرف في كل قاعدة وثلاثة أحرف جانبية."},
{"name":"عدد رؤوس موشور رباعي","prompt":"كم رأسا لموشور قائم قاعدته رباعية؟","answer":"8 رؤوس","choices":["6 رؤوس","8 رؤوس","10 رؤوس"],"hint":"لكل قاعدة أربعة رؤوس، ولدينا قاعدتان."},
{"name":"شبكة الموشور","prompt":"مم تتكون شبكة موشور ثلاثي قائم؟","answer":"مثلثان وثلاثة مستطيلات","choices":["مثلثان وثلاثة مستطيلات","دائرتان ومستطيل","خمسة مثلثات"],"hint":"تتكون الشبكة من القاعدتين والأوجه الجانبية."},
{"name":"حجم الموشور القائم","prompt":"ما القاعدة العامة لحساب حجم موشور قائم؟","answer":"مساحة القاعدة × الارتفاع","choices":["محيط القاعدة × الارتفاع","مساحة القاعدة × الارتفاع","مساحة القاعدة + الارتفاع"],"hint":"الحجم يساوي مساحة القاعدة مضروبة في ارتفاع الموشور."},
{"name":"حساب حجم موشور","prompt":"مساحة قاعدة موشور 12 cm² وارتفاعه 5 cm. ما حجمه؟","answer":"60 cm³","choices":["17 cm³","34 cm³","60 cm³"],"hint":"12 × 5 = 60."},
{"name":"وحدات الحجم","prompt":"ما الوحدة المناسبة لقياس حجم مجسم صغير؟","answer":"cm³","choices":["cm","cm²","cm³"],"hint":"الحجم يقاس بوحدات مكعبة."},
{"name":"التعرف على أسطوانة الدوران","prompt":"ما شكل قاعدتي أسطوانة الدوران؟","answer":"قرصان دائريان متقايسان ومتوازيان","choices":["مربعان","قرصان دائريان متقايسان ومتوازيان","مثلثان"],"hint":"للأسطوانة قاعدتان دائريتان متطابقتان."},
{"name":"السطح الجانبي للأسطوانة","prompt":"ما شكل السطح الجانبي لأسطوانة عند نشره؟","answer":"مستطيل","choices":["مثلث","مستطيل","مربع دائما"],"hint":"عند نشر السطح الجانبي للأسطوانة نحصل على مستطيل."},
{"name":"شبكة الأسطوانة","prompt":"مم تتكون شبكة أسطوانة دوران؟","answer":"قرصان ومستطيل","choices":["قرصان ومستطيل","دائرتان ومثلث","ثلاثة مستطيلات"],"hint":"قاعدتان دائريتان وسطح جانبي مستطيل."},
{"name":"نصف قطر الأسطوانة","prompt":"أسطوانة قطر قاعدتها 10 cm. ما نصف قطر القاعدة؟","answer":"5 cm","choices":["2 cm","5 cm","20 cm"],"hint":"نصف القطر يساوي نصف القطر؟ احسب نصف القطر بقسمة القطر على 2."},
{"name":"حجم الأسطوانة","prompt":"ما صيغة حجم أسطوانة نصف قطر قاعدتها r وارتفاعها h؟","answer":"π × r² × h","choices":["2 × π × r × h","π × r² × h","π × r × h"],"hint":"الحجم = مساحة القرص القاعدي × الارتفاع."},
{"name":"حساب حجم أسطوانة","prompt":"أسطوانة مساحة قاعدتها 20 cm² وارتفاعها 6 cm. ما حجمها؟","answer":"120 cm³","choices":["26 cm³","60 cm³","120 cm³"],"hint":"نضرب مساحة القاعدة في الارتفاع."},
{"name":"مساحة القرص القاعدي","prompt":"ما مساحة قاعدة أسطوانة نصف قطرها 3 cm؟ (استعمل π)","answer":"9π cm²","choices":["3π cm²","6π cm²","9π cm²"],"hint":"مساحة القرص = π × r² = 9π."},
{"name":"المساحة الجانبية للأسطوانة","prompt":"ما صيغة المساحة الجانبية لأسطوانة نصف قطرها r وارتفاعها h؟","answer":"2 × π × r × h","choices":["π × r²","2 × π × r × h","π × r² × h"],"hint":"المساحة الجانبية تساوي محيط القاعدة مضروبا في الارتفاع."},
{"name":"تحويل وحدات الحجم","prompt":"كم يساوي 1 dm³ باللتر؟","answer":"1 L","choices":["0,1 L","1 L","10 L"],"hint":"1 dm³ يساوي 1 L."},
{"name":"تحويل اللتر إلى المليلتر","prompt":"حوّل 2,5 L إلى mL.","answer":"2500 mL","choices":["250 mL","2500 mL","25000 mL"],"hint":"كل لتر يساوي 1000 mL."},
{"name":"اختيار المجسم المناسب","prompt":"أي مجسم يشبه علبة مشروب أسطوانية؟","answer":"أسطوانة دوران","choices":["موشور ثلاثي","هرم","أسطوانة دوران"],"hint":"لها قاعدتان دائريتان وسطح جانبي منحني."},
{"name":"مقارنة حجمين","prompt":"موشوران لهما مساحة القاعدة نفسها. الأول ارتفاعه 4 cm والثاني 7 cm. أيهما أكبر حجما؟","answer":"الثاني","choices":["الأول","الثاني","حجمهما متساو"],"hint":"عند تساوي مساحة القاعدة، الحجم يتناسب مع الارتفاع."}
],$=id=>document.getElementById(id);
let game=0,score=0,round=1,current,locked=false,finished=false;
const list=$("game-list"),play=$("play-area");
G.forEach((g,i)=>{const b=document.createElement("button");b.type="button";b.className="level-card";const n=document.createElement("span");n.className="num";n.textContent=String(i+1).padStart(2,"0");const h=document.createElement("h3");h.textContent=g.name;const p=document.createElement("p");p.textContent=g.prompt;b.append(n,h,p);b.onclick=()=>start(i);list.append(b)});
function best(){try{return Number(localStorage.getItem("ostoragames-g2s7-"+game)||0)}catch(e){return 0}}
function start(i){game=i;score=0;round=1;finished=false;$("next").textContent="السؤال التالي";$("score").textContent=0;$("best-score").textContent=best();$("active-title").textContent=G[i].name;$("game-number").textContent="النشاط "+(i+1)+" من 22";$("game-instruction").textContent=G[i].prompt;list.classList.add("hidden");play.classList.remove("hidden");nextQ();play.scrollIntoView({behavior:"smooth"})}
function nextQ(){locked=false;const index=(game+round-1)%G.length;current=G[index];$("active-title").textContent=current.name;$("game-number").textContent="النشاط "+(index+1)+" من 22";$("game-instruction").textContent="تدرّب على: "+current.name;$("round").textContent=round;$("prompt").textContent=current.prompt;$("feedback").textContent="";const area=$("answer-area");area.replaceChildren();current.choices.slice().sort(()=>Math.random()-.5).forEach(value=>{const b=document.createElement("button");b.type="button";b.className="answer-option";b.textContent=value;b.onclick=()=>check(value,b);area.append(b)});$("best-score").textContent=best()}
function check(value,button){if(locked)return;locked=true;if(value===current.answer){score+=10;$("score").textContent=score;if(score>best())try{localStorage.setItem("ostoragames-g2s7-"+game,String(score))}catch(e){}$("feedback").textContent="إجابة صحيحة! "+current.hint;button.classList.add("correct")}else{$("feedback").textContent="الإجابة الصحيحة: "+current.answer+". "+current.hint;button.classList.add("wrong")}}
$("next").onclick=()=>{if(finished){score=0;round=1;finished=false;$("score").textContent=0;$("next").textContent="السؤال التالي";nextQ();return}if(!locked){$("feedback").textContent="أجب عن السؤال الحالي أولا.";return}if(round===10){finished=true;$("feedback").textContent="انتهت الجولة! نتيجتك "+score+" من 100. أفضل نتيجة: "+best();$("next").textContent="إعادة الجولة";return}round++;nextQ()};
$("hint").onclick=()=>$("feedback").textContent="تلميح: "+current.hint;
$("back-list").onclick=()=>{play.classList.add("hidden");list.classList.remove("hidden");list.scrollIntoView({behavior:"smooth"})};
})();