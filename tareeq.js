/* ═══ طريقي إلى الجنة ═══ */
(function(){
"use strict";
if(window.__tareeq)return; window.__tareeq=true;
var $=function(s){return document.querySelector(s);};
var $$=function(s){return document.querySelectorAll(s);};
var AR=function(n){return String(n).replace(/\d/g,function(d){return "٠١٢٣٤٥٦٧٨٩"[d];});};
var QAPI="https://api.alquran.cloud/v1";
var TWO_DAYS=2*86400000;
var currentSurah=0;

function toast(m){var t=$("#toast");if(!t)return;t.textContent=m;t.classList.add("show");clearTimeout(window.__tt);window.__tt=setTimeout(function(){t.classList.remove("show");},2500);}
function buzz(v){try{navigator.vibrate&&navigator.vibrate(v);}catch(e){}}
function fmtTime(s){s=Math.floor(s||0);var m=Math.floor(s/60),sec=s%60;return AR(m)+":"+AR(String(sec).padStart(2,"0"));}

/* ── تخزين الصوت offline ── */
function cacheAudio(url,key){
  fetch(url).then(function(r){return r.blob();}).then(function(blob){
    var req=indexedDB.open("tq-audio",1);
    req.onupgradeneeded=function(e){e.target.result.createObjectStore("audio");};
    req.onsuccess=function(e){var db=e.target.result;var tx=db.transaction("audio","readwrite");tx.objectStore("audio").put(blob,key);};
  }).catch(function(){});
}
function getCachedAudio(key){
  return new Promise(function(resolve,reject){
    var req=indexedDB.open("tq-audio",1);
    req.onupgradeneeded=function(e){e.target.result.createObjectStore("audio");};
    req.onsuccess=function(e){var db=e.target.result;var tx=db.transaction("audio","readonly");var rq=tx.objectStore("audio").get(key);rq.onsuccess=function(){resolve(rq.result);};rq.onerror=function(){reject();};};
    req.onerror=function(){reject();};
  });
}

/* ── وقفة اليوم ── */
var QUOTES=["القليل الدائم خيرٌ من الكثير المنقطع.","اجعل لسانك رطباً بذكر الله.","من قرأ حرفاً من كتاب الله فله حسنة، والحسنة بعشر أمثالها.","الذكر حياة القلوب، وغفلة القلب موتها.","اقترب من الله خطوة، يأتك هرولة.","لا تحقرن من المعروف شيئاً ولو كلمة طيبة.","الطمأنينة الحقيقية في القرب من الله.","اصبر على طاعة الله، وداوم على الذكر ولو قليلاً.","القرآن شافع لأهله يوم القيامة.","اللهم أعنّا على ذكرك وشكرك وحسن عبادتك.","من لزِم الذكرَ وجدَ اللهَ قريباً.","اجعل خاتمة يومك استغفاراً، وبدايته بسملة."];
var SUBS=["خذ من يومك لحظةً للذكر.","داوم، ولو على القليل.","الذكر نور القلب.","لا تفوّت وِردك اليوم.","اجعل لله نصيباً من وقتك."];
function setDailyQuote(){var pair=Math.floor(Date.now()/TWO_DAYS);var m=$("#dqMain"),sb=$("#dqSub");if(m)m.textContent=QUOTES[pair%QUOTES.length];if(sb)sb.textContent=SUBS[pair%SUBS.length];}

/* ── الأذكار ── */
var dhikrData={
 morning:[
  {text:"أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ.",count:1},
  {text:"اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ بِذَنْبِي، فَاغْفِرْ لِي فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ.",count:1},
  {text:"بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ.",count:3},
  {text:"رَضِيتُ بِاللَّهِ رَبًّا، وَبِالْإِسْلَامِ دِينًا، وَبِمُحَمَّدٍ ﷺ نَبِيًّا.",count:3},
  {text:"يَا حَيُّ يَا قَيُّومُ بِرَحْمَتِكَ أَسْتَغِيثُ، أَصْلِحْ لِي شَأْنِي كُلَّهُ وَلَا تَكِلْنِي إِلَى نَفْسِي طَرْفَةَ عَيْنٍ.",count:1},
  {text:"سُبْحَانَ اللَّهِ وَبِحَمْدِهِ.",count:100},
  {text:"اللَّهُمَّ عَافِنِي فِي بَدَنِي، اللَّهُمَّ عَافِنِي فِي سَمْعِي، اللَّهُمَّ عَافِنِي فِي بَصَرِي، لَا إِلَهَ إِلَّا أَنْتَ.",count:3},
  {text:"حَسْبِيَ اللَّهُ لَا إِلَهَ إِلَّا هُوَ عَلَيْهِ تَوَكَّلْتُ وَهُوَ رَبُّ الْعَرْشِ الْعَظِيمِ.",count:7},
  {text:"اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي الدُّنْيَا وَالْآخِرَةِ.",count:1}
 ],
 evening:[
  {text:"أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ.",count:1},
  {text:"أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ.",count:3},
  {text:"اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَمِّ وَالْحَزَنِ، وَالْعَجْزِ وَالْكَسَلِ، وَالْبُخْلِ وَالْجُبْنِ، وَضَلَعِ الدَّيْنِ وَغَلَبَةِ الرِّجَالِ.",count:1},
  {text:"حَسْبِيَ اللَّهُ لَا إِلَهَ إِلَّا هُوَ عَلَيْهِ تَوَكَّلْتُ وَهُوَ رَبُّ الْعَرْشِ الْعَظِيمِ.",count:7},
  {text:"سُبْحَانَ اللَّهِ وَبِحَمْدِهِ عَدَدَ خَلْقِهِ، وَرِضَا نَفْسِهِ، وَزِنَةَ عَرْشِهِ، وَمِدَادَ كَلِمَاتِهِ.",count:3},
  {text:"أَسْتَغْفِرُ اللَّهَ وَأَتُوبُ إِلَيْهِ.",count:100},
  {text:"اللَّهُمَّ مَا أَمْسَى بِي مِنْ نِعْمَةٍ أَوْ بِأَحَدٍ مِنْ خَلْقِكَ فَمِنْكَ وَحْدَكَ لَا شَرِيكَ لَكَ.",count:1}
 ],
 study:[
  {text:"رَبِّ اشْرَحْ لِي صَدْرِي وَيَسِّرْ لِي أَمْرِي وَاحْلُلْ عُقْدَةً مِنْ لِسَانِي يَفْقَهُوا قَوْلِي.",count:1},
  {text:"اللَّهُمَّ انْفَعْنِي بِمَا عَلَّمْتَنِي، وَعَلِّمْنِي مَا يَنْفَعُنِي، وَزِدْنِي عِلْمًا.",count:1},
  {text:"اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا، وَرِزْقًا طَيِّبًا، وَعَمَلًا مُتَقَبَّلًا.",count:1}
 ],
 sleep:[
  {text:"بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا.",count:1},
  {text:"اللَّهُمَّ قِنِي عَذَابَكَ يَوْمَ تَبْعَثُ عِبَادَكَ.",count:3},
  {text:"آيَةُ الْكُرْسِيِّ.",count:1},
  {text:"سُبْحَانَ اللَّهِ (٣٣) الْحَمْدُ لِلَّهِ (٣٣) اللَّهُ أَكْبَرُ (٣٤).",count:1}
 ],
 mosque:[
  {text:"بِسْمِ اللَّهِ وَلَجْنَا، وَبِسْمِ اللَّهِ خَرَجْنَا، وَعَلَى اللَّهِ رَبِّنَا تَوَكَّلْنَا.",count:1},
  {text:"اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ.",count:1}
 ],
 jumua:[
  {text:"اللَّهُمَّ صَلِّ وَسَلِّمْ عَلَى نَبِيِّنَا مُحَمَّدٍ.",count:100},
  {text:"قراءة سورة الكهف — نورٌ ما بين الجمعتين.",count:1}
 ],
 daily:[
  {text:"لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ.",count:100},
  {text:"أَسْتَغْفِرُ اللَّهَ.",count:100},
  {text:"لَا إِلَهَ إِلَّا اللَّهُ.",count:100}
 ]
};
var phrases=["سُبْحَانَ اللَّهِ","الْحَمْدُ لِلَّهِ","اللَّهُ أَكْبَرُ","أَسْتَغْفِرُ اللَّهَ","لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ","لَا إِلَهَ إِلَّا اللَّهُ"];
var count=Number(localStorage.getItem("tq-count")||0),pi=0,kind="morning";

/* ── السور ── */
var SURAHS=["الفاتحة","البقرة","آل عمران","النساء","المائدة","الأنعام","الأعراف","الأنفال","التوبة","يونس","هود","يوسف","الرعد","إبراهيم","الحجر","النحل","الإسراء","الكهف","مريم","طه","الأنبياء","الحج","المؤمنون","النور","الفرقان","الشعراء","النمل","القصص","العنكبوت","الروم","لقمان","السجدة","الأحزاب","سبأ","فاطر","يس","الصافات","ص","الزمر","غافر","فصلت","الشورى","الزخرف","الدخان","الجاثية","الأحقاف","محمد","الفتح","الحجرات","ق","الذاريات","الطور","النجم","القمر","الرحمن","الواقعة","الحديد","المجادلة","الحشر","الممتحنة","الصف","الجمعة","المنافقون","التغابن","الطلاق","التحريم","الملك","القلم","الحاقة","المعارج","نوح","الجن","المزمل","المدثر","القيامة","الإنسان","المرسلات","النبأ","النازعات","عبس","التكوير","الانفطار","المطففين","الانشقاق","البروج","الطارق","الأعلى","الغاشية","الفجر","البلد","الشمس","الليل","الضحى","الشرح","التين","العلق","القدر","البينة","الزلزلة","العاديات","القارعة","التكاثر","العصر","الهمزة","الفيل","قريش","الماعون","الكوثر","الكافرون","النصر","المسد","الإخلاص","الفلق","الناس"];
var surahs=[];

/* ── مكتبة الأدعية ── */
var DUA_LIB={
 "للهمّ":[["دعاء الكرب","لَا إِلَٰهَ إِلَّا أَنتَ سُبْحَانَكَ إِنِّي كُنتُ مِنَ الظَّالِمِينَ","يونس 88"],["دعاء الهمّ","اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَمِّ وَالْحَزَنِ","رواه البخاري"],["دعاء الحفظ","حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ","آل عمران 173"]],
 "للرزق":[["دعاء الرزق","اللَّهُمَّ اكْفِنِي بِحَلَالِكَ عَنْ حَرَامِكَ، وَأَغْنِنِي بِفَضْلِكَ عَمَّنْ سِوَاكَ","رواه الترمذي"],["دعاء البركة","اللَّهُمَّ بَارِكْ لَنَا فِيمَا رَزَقْتَنَا، وَقِنَا عَذَابَ النَّار","دعاء مأثور"]],
 "للولدين":[["دعاء للوالدين","رَّبِّ ارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا","الإسراء 24"],["دعاء للوالد المتوفى","اللَّهُمَّ اغْفِرْ لَهُ وَارْحَمْهُ، وَعَافِهِ وَاعْفُ عَنْهُ","رواه مسلم"]],
 "للفرج":[["دعاء الفرج","لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ","متفق عليه"],["دعاء الاستخارة","اللَّهُمَّ إِنِّي أَسْتَخِيرُكَ بِعِلْمِكَ، وَأَسْتَقْدِرُكَ بِقُدْرَتِكَ","رواه البخاري"]],
 "للشفاء":[["دعاء الشفاء","أَذْهِبِ الْبَأْسَ رَبَّ النَّاسِ، اشْفِ أَنْتَ الشَّافِي، لَا شِفَاءَ إِلَّا شِفَاؤُكَ","متفق عليه"]]
};

/* ── أذكار اليوم (كل يومين) ── */
var ZIKR_SETS=[
 [["أَسْتَغْفِرُ اللَّهَ",100],["سُبْحَانَ اللَّهِ",100],["الْحَمْدُ لِلَّهِ",100],["لَا إِلَهَ إِلَّا اللَّهُ",100]],
 [["سُبْحَانَ اللَّهِ وَبِحَمْدِهِ",100],["سُبْحَانَ اللَّهِ الْعَظِيمِ",100],["لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ",100],["أَسْتَغْفِرُ اللَّهَ",100]],
 [["الْحَمْدُ لِلَّهِ",33],["سُبْحَانَ اللَّهِ",33],["اللَّهُ أَكْبَرُ",34],["لَا إِلَهَ إِلَّا اللَّهُ",100]],
 [["أَسْتَغْفِرُ اللَّهَ وَأَتُوبُ إِلَيْهِ",100],["اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ",100],["لَا إِلَهَ إِلَّا اللَّهُ",100],["سُبْحَانَ اللَّهِ وَبِحَمْدِهِ",100]],
 [["سُبْحَانَ اللَّهِ",100],["الْحَمْدُ لِلَّهِ",100],["اللَّهُ أَكْبَرُ",100],["لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ",100]],
 [["أَسْتَغْفِرُ اللَّهَ",33],["سُبْحَانَ اللَّهِ",33],["الْحَمْدُ لِلَّهِ",33],["لَا إِلَهَ إِلَّا اللَّهُ",33]]
];

/* ── الأسئلة التأملية (كل يومين) ── */
var REFLECTIONS=["لو كان يومك الأخير، شن تسوي؟","شن الشيء اللي لو عملته اليوم، راح يفرّحك يوم القيامة؟","لو ملاك كتب اسمك في قائمة أهل الجنة، شن أول شي تسوي؟","شن الذنب اللي تستحي تلتقي الله فيه؟ اتركه اليوم.","لو صلاتك آخر صلاة، كيف راح تصلّيها؟","شن النعمة اللي نسيتها اليوم؟ قل: الحمد لله.","لو قدر ترجّع يوم، شن تصلح؟ ابدأ من الحين.","شن اللي يخلي قلبك حيّ؟ داوم عليه.","لو كل ذكر = شجرة في جنتك، كم شجرة زرعت اليوم؟","شن الشيء اللي يؤخّرك عن الله؟ اقطعه اليوم.","لو دعوت دعوة واحدة مستجابة، شن تطلب؟","هل سامحت اللي أذاك؟ الراحة في العفو.","شن وِردك اللي ما تقدر تفوّته؟ داوم عليه.","لو الدنيا ساعة، كيف تبي تقضيها؟","شن العمل اللي لو ماتّ عليه، يشفع لك؟"];

/* ── تدبّر آية (كل يومين) ── */
var TADABBUR=[
 {ayah:"أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ",ref:"الرعد · ٢٨",q:["ما الشيء اللي يطمئن قلبك غير ذكر الله؟","هل جرّبت تذكر الله وقت الضيق؟","كيف تجعل الذكر عادة يومية؟"]},
 {ayah:"وَمَن يَتَّقِ اللَّهَ يَجْعَل لَّهُ مَخْرَجًا",ref:"الطلاق · ٢",q:["ما معنى التقوى في حياتك اليومية؟","هل مرّ عليك موقف خرجت منه بالتقوى؟","كيف تزيد تقواك هذا الأسبوع؟"]},
 {ayah:"إِنَّ مَعَ الْعُسْرِ يُسْرًا",ref:"الشرح · ٦",q:["ما العسر اللي تمرّ فيه الآن؟","كيف تستحضر اليقين بالفرج؟","ما نعمة مخفية في وسط العسر؟"]},
 {ayah:"وَقُل رَّبِّ زِدْنِي عِلْمًا",ref:"طه · ١١٤",q:["ما العلم اللي تحتاجه اليوم؟","كيف تطلب العلم بإخلاص؟","من علّمك شيئاً فاشكره."]},
 {ayah:"لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا",ref:"البقرة · ٢٨٦",q:["ما الشيء اللي تحسّه فوق طاقتك؟","كيف تستعين بالله على التكليف؟","هل تعرف أن الله رحيم بك؟"]},
 {ayah:"إِنَّ اللَّهَ مَعَ الصَّابِرِينَ",ref:"البقرة · ١٥٣",q:["على ماذا تصبر الآن؟","كيف تجعل صبرك جميلاً؟","تذكّر: الله معك."]},
 {ayah:"وَعَسَىٰ أَن تَكْرَهُوا شَيْئًا وَهُوَ خَيْرٌ لَّكُمْ",ref:"البقرة · ٢١٦",q:["هل مرّ عليك أمر كرهته ثم رأيت خيره؟","كيف ترضى بقضاء الله؟","سل الله حسن الظن به."]},
 {ayah:"إِنَّ رَحْمَتَ اللَّهِ قَرِيبٌ مِّنَ الْمُحْسِنِينَ",ref:"الأعراف · ٥٦",q:["من أحسنت إليه اليوم؟","كيف تجعل إحسانك لله؟","تذكّر: رحمة الله قريبة."]}
];

/* ── التنقل ── */
function setView(name){
  var sec=document.getElementById(name);if(!sec)return;
  $$(".view").forEach(function(v){v.style.display=(v.id===name)?"block":"none";});
  $$("[data-view]").forEach(function(b){b.classList.toggle("active",b.dataset.view===name);});
  window.scrollTo({top:0,behavior:"instant"});
  if(name==="quran"&&!surahs.length)loadSurahs();
  if(name==="listen"){if(!surahs.length)loadSurahs();else drawListenList(surahs);}
  if(name==="dua")renderDua();
}
document.addEventListener("click",function(e){var b=e.target.closest("[data-view]");if(b){e.preventDefault();setView(b.dataset.view);}});

/* ── الأذكار ── */
function initAdhkar(){
  var tabsEl=$("#adhkarTabs");if(!tabsEl)return;
  tabsEl.innerHTML=[["morning","☀️ الصباح"],["evening","🌙 المساء"],["study","📚 الدراسة"],["sleep","😴 النوم"],["mosque","🕌 المسجد"],["jumua","🕌 الجمعة"],["daily","✨ يومية"]].map(function(t,i){return '<button class="adhkar-tab '+(i===0?"active":"")+'" data-kind="'+t[0]+'">'+t[1]+'</button>';}).join("");
  tabsEl.querySelectorAll(".adhkar-tab").forEach(function(tab){tab.onclick=function(){tabsEl.querySelectorAll(".adhkar-tab").forEach(function(t){t.classList.remove("active");});tab.classList.add("active");kind=tab.dataset.kind;renderAdhkar();};});
  renderAdhkar();
}
function renderAdhkar(){
  var list=$("#dhikrList");if(!list)return;
  list.className="dhikr-list";
  list.innerHTML=(dhikrData[kind]||[]).map(function(d){return '<article class="adhkar-card"><div class="adhkar-text">'+d.text+'</div><div class="adhkar-actions"><button class="count-btn" data-max="'+d.count+'"><span class="count-display">٠</span> / '+AR(d.count)+'</button></div></article>';}).join("");
  list.querySelectorAll(".count-btn").forEach(function(btn){var c=0,mx=parseInt(btn.dataset.max),dp=btn.querySelector(".count-display");btn.onclick=function(){if(c>=mx)return;c++;dp.textContent=AR(c);buzz(15);if(c===mx){btn.style.background="var(--green)";btn.style.color="#fff";toast("✓ أتممت");}};});
}

/* ── المسبحة ── */
function initTasbih(){
  var cb=$("#countBtn");if(cb)cb.onclick=function(){count++;buzz(18);var c=$("#counter");if(c)c.textContent=AR(String(count).padStart(2,"0"));localStorage.setItem("tq-count",count);if(count%33===0)toast("تقبّل الله 🌿");};
  var rc=$("#resetCount");if(rc)rc.onclick=function(){count=0;var c=$("#counter");if(c)c.textContent="٠٠";toast("تمت إعادة العدّ");};
  var np=$("#nextPhrase");if(np)np.onclick=function(){pi=(pi+1)%phrases.length;var p=$("#tasbihPhrase");if(p)p.textContent=phrases[pi];};
  var c=$("#counter");if(c)c.textContent=AR(String(count).padStart(2,"0"));
  var p=$("#tasbihPhrase");if(p)p.textContent=phrases[pi];
}

/* ── القرآن (قراءة + تفسير + أرقام) ── */
function loadSurahs(){
  if(surahs.length){drawSurahList(surahs);if($("#listenList"))drawListenList(surahs);return;}
  var el=$("#surahList");if(!el)return;
  el.innerHTML='<div class="empty-state">جاري تحميل السور...</div>';
  fetch(QAPI+"/surah?t="+Date.now()).then(function(r){return r.json();}).then(function(j){if(j&&j.data&&j.data.length){surahs=j.data;drawSurahList(surahs);if($("#listenList"))drawListenList(surahs);}else fallbackSurahs();}).catch(function(){fallbackSurahs();});
}
function fallbackSurahs(){surahs=SURAHS.map(function(n,i){return {number:i+1,name:"سُورَةُ "+n};});drawSurahList(surahs);if($("#listenList"))drawListenList(surahs);}
function drawSurahList(list){
  var el=$("#surahList");if(!el)return;
  el.className="surah-grid";
  el.innerHTML=list.map(function(s){return '<button class="surah-chip" data-n="'+s.number+'"><span class="sc-num">'+AR(s.number)+'</span><span class="sc-name">'+s.name.replace("سُورَةُ ","")+'</span></button>';}).join("");
  el.querySelectorAll(".surah-chip").forEach(function(b){b.onclick=function(){openSurah(+b.dataset.n);};});
}
function initQuran(){
  var sb=$("#surahSearch");if(sb)sb.addEventListener("input",function(e){var q=e.target.value.trim();drawSurahList(!q?surahs:surahs.filter(function(s){return s.name.indexOf(q)!==-1;}));});
  var bb=$("#backToSurahs");if(bb)bb.onclick=function(){$("#surahReader").style.display="none";$("#quranMainView").style.display="block";checkBookmark();};
  var cm=$("#closeAyahModal");if(cm)cm.onclick=closeAyahModal;
  var pb=$("#playAyahBtn");if(pb)pb.onclick=playAyah;
  var st=$("#stopAyahBtn");if(st)st.onclick=function(){if(window.__audio){window.__audio.pause();window.__audio=null;}toast("⏹ متوقف");};
  checkBookmark();
}
function closeAyahModal(){$("#ayahModal").style.display="none";if(window.__audio){window.__audio.pause();window.__audio=null;}}
function openSurah(n){
  currentSurah=n;
  var s=surahs.find(function(x){return x.number===n;});if(!s)return;
  $("#quranMainView").style.display="none";$("#surahReader").style.display="block";
  $("#surahTitle").textContent=s.name;
  $("#surahText").innerHTML='<div class="empty-state">جاري التحميل...</div>';
  var cached=localStorage.getItem("tq-surah-"+n);
  if(cached){try{renderSurah(n,JSON.parse(cached));return;}catch(e){}}
  fetch(QAPI+"/surah/"+n+"/editions/quran-uthmani,ar.muyassar?t="+Date.now()).then(function(r){return r.json();}).then(function(j){
    if(!j||!j.data||j.data.length<2){$("#surahText").innerHTML='<div class="empty-state">تعذّر تحميل التفسير.</div>';return;}
    var data={text:j.data[0].ayahs,tafsir:j.data[1].ayahs};
    try{localStorage.setItem("tq-surah-"+n,JSON.stringify(data));}catch(e){}
    renderSurah(n,data);
  }).catch(function(){$("#surahText").innerHTML='<div class="empty-state">تعذّر التحميل، تأكد من الإنترنت.</div>';});
}
function renderSurah(n,data){
  var td=data.text,tf=data.tafsir;
  $("#surahText").innerHTML=td.map(function(a,i){
    var cleanText=a.text.replace(/\s*[\(（]?\s*[۝٠-٩\d]+\s*[\)）]?\s*$/,'').trim();
    if(i===0&&n!==1&&n!==9){cleanText=cleanText.replace(/^بِسْمِ[^ب]*الرَّحِيمِ\s*/,'').trim();}
    var tafsir=tf[i]?tf[i].text:"التفسير غير متوفر.";
    return '<span class="ayah" data-global="'+a.number+'" data-ayah="'+a.numberInSurah+'" data-text="'+cleanText.replace(/"/g,'&quot;')+'" data-tafsir="'+tafsir.replace(/"/g,'&quot;')+'" onclick="showAyahModal(this)">'+cleanText+' <span class="ayah-num">'+AR(a.numberInSurah)+'</span></span>';
  }).join("");
  localStorage.setItem("tq-read","1");
}
window.showAyahModal=function(el){
  window.__lastAyah=el;
  $("#modalAyahTitle").textContent="الآية "+AR(el.dataset.ayah);
  $("#modalTafsirText").textContent=el.dataset.tafsir||"التفسير غير متوفر.";
  $("#ayahModal").style.display="flex";
  $("#modalBookmarkBtn").onclick=function(){localStorage.setItem("tq-bookmark",JSON.stringify({surah:currentSurah,ayah:el.dataset.ayah}));toast("🔖 تم الحفظ");closeAyahModal();};
};
window.setAyahColor=function(color){var el=window.__lastAyah;if(!el){toast("افتح آية أولاً");return;}el.style.background=color||"";el.style.color=color?"#0a0f0d":"";el.style.padding="2px 6px";el.style.borderRadius="6px";closeAyahModal();toast(color?"🎨 تم التلوين":"أُزيل اللون");};
function playAyah(){
  var el=window.__lastAyah;if(!el){toast("افتح آية أولاً");return;}
  if(window.__audio){window.__audio.pause();window.__audio=null;}
  var rec=$("#reciterSelect").value;
  var globalNum=el.dataset.global;if(!globalNum){toast("خطأ في الآية");return;}
  var edition=rec==="yasser"?"ar.yasser":"ar.mahermuaiqly";
  var key="ayah-"+edition+"-"+globalNum;
  var url="https://cdn.islamic.network/quran/audio/128/"+edition+"/"+globalNum+".mp3";
  toast("🎙️ جاري التحميل...");
  getCachedAudio(key).then(function(blob){if(blob){window.__audio=new Audio(URL.createObjectURL(blob));window.__audio.play().then(function(){toast("🎙️ يعمل بدون إنترنت ✅");}).catch(function(){toast("اضغط مرة ثانية");});}else{window.__audio=new Audio(url);window.__audio.oncanplay=function(){window.__audio.play().then(function(){toast("🎙️ جاري الاستماع");cacheAudio(url,key);});};window.__audio.onerror=function(){toast("تعذّر التحميل - تحقق من الإنترنت");};}}).catch(function(){window.__audio=new Audio(url);window.__audio.oncanplay=function(){window.__audio.play();};});
}
function checkBookmark(){
  var bm=JSON.parse(localStorage.getItem("tq-bookmark")||"null");
  var banner=$("#bookmarkBanner");if(!banner)return;
  if(bm){banner.style.display="flex";$("#bookmarkText").textContent="🔖 توقفت عند الآية "+AR(bm.ayah);$("#resumeBookmarkBtn").onclick=function(){openSurah(+bm.surah);};}
  else{banner.style.display="none";}
}

/* ═══ القرآن بالاستماع: سورة كاملة + offline ═══ */
var listenState={surah:0,reciter:"maher",playing:false};
function initListen(){
  var tabs=$$(".reciter-btn");
  tabs.forEach(function(b){b.onclick=function(){tabs.forEach(function(x){x.classList.remove("active");});b.classList.add("active");listenState.reciter=b.dataset.r;if(listenState.surah){var t=window.__listenAudio?window.__listenAudio.currentTime:0;listenOpenSurah(listenState.surah,t);}};});
  var lp=$("#listenPrev"),lpp=$("#listenPlayPause"),ln=$("#listenNext"),ls=$("#listenStop");
  if(lp)lp.onclick=function(){if(window.__listenAudio)window.__listenAudio.currentTime=Math.max(0,window.__listenAudio.currentTime-15);};
  if(ln)ln.onclick=function(){if(window.__listenAudio)window.__listenAudio.currentTime=Math.min(window.__listenAudio.duration||0,window.__listenAudio.currentTime+15);};
  if(lpp)lpp.onclick=function(){if(!window.__listenAudio)return;if(window.__listenAudio.paused){window.__listenAudio.play().then(function(){listenState.playing=true;lpp.textContent="⏸ إيقاف مؤقت";}).catch(function(){toast("اضغط مرة ثانية");});}else{window.__listenAudio.pause();listenState.playing=false;lpp.textContent="▶ استئناف";}};
  if(ls)ls.onclick=function(){stopListen();toast("⏹ تم الإيقاف");};
  var lsch=$("#listenSearch");if(lsch)lsch.addEventListener("input",function(e){var q=e.target.value.trim();drawListenList(!q?surahs:surahs.filter(function(s){return s.name.indexOf(q)!==-1;}));});
}
function drawListenList(list){
  var el=$("#listenList");if(!el)return;
  el.className="surah-grid";
  el.innerHTML=list.map(function(s){return '<button class="surah-chip" data-n="'+s.number+'"><span class="sc-num">'+AR(s.number)+'</span><span class="sc-name">'+s.name.replace("سُورَةُ ","")+'</span></button>';}).join("");
  el.querySelectorAll(".surah-chip").forEach(function(b){b.onclick=function(){listenOpenSurah(+b.dataset.n);};});
}
function listenOpenSurah(n,fromTime){
  var s=surahs.find(function(x){return x.number===n;});if(!s)return;
  if(window.__listenAudio){window.__listenAudio.pause();window.__listenAudio=null;}
  listenState.surah=n;listenState.playing=false;
  $("#listenControls").hidden=false;
  $("#nowPlaying").textContent="سُورَة "+s.name.replace("سُورَةُ ","");
  $("#listenProgress").textContent="جاري التحميل...";
  var edition=listenState.reciter==="yasser"?"yasser":"maher";
  var surahNum=String(n).padStart(3,"0");
  var url="https://server"+(edition==="yasser"?"11":"8")+".mp3quran.net/"+edition+"/"+surahNum+".mp3";
  var key="surah-"+edition+"-"+n;
  getCachedAudio(key).then(function(blob){
    if(blob){window.__listenAudio=new Audio(URL.createObjectURL(blob));wireListenAudio(fromTime);}
    else{window.__listenAudio=new Audio(url);window.__listenAudio.oncanplay=function(){wireListenAudio(fromTime);cacheAudio(url,key);};window.__listenAudio.onerror=function(){$("#listenProgress").textContent="تعذّر التحميل - تحقق من الإنترنت";};}
  }).catch(function(){window.__listenAudio=new Audio(url);window.__listenAudio.oncanplay=function(){wireListenAudio(fromTime);};});
}
function wireListenAudio(fromTime){
  var au=window.__listenAudio;au.preload="auto";
  au.ontimeupdate=function(){$("#listenProgress").textContent=fmtTime(au.currentTime)+" / "+fmtTime(au.duration);};
  au.onended=function(){stopListen();toast("✓ انتهت السورة، تقبّل الله");};
  if(fromTime){try{au.currentTime=fromTime;}catch(e){}}
  au.play().then(function(){listenState.playing=true;$("#listenPlayPause").textContent="⏸ إيقاف مؤقت";toast("🎙️ يعمل بدون إنترنت ✅");}).catch(function(){listenState.playing=false;$("#listenPlayPause").textContent="▶ تشغيل";});
}
function stopListen(){if(window.__listenAudio){window.__listenAudio.pause();}listenState.playing=false;var pp=$("#listenPlayPause");if(pp)pp.textContent="▶ تشغيل";}

/* ── مكتبة الأدعية ── */
function renderDua(){
  var tabs=$("#duaTabs"),list=$("#duaList");if(!tabs||!list)return;
  var keys=Object.keys(DUA_LIB);
  if(!tabs.innerHTML){tabs.innerHTML=keys.map(function(k,i){return '<button class="sunan-tab '+(i===0?"active":"")+'" data-d="'+k+'">'+k+'</button>';}).join("");tabs.querySelectorAll(".sunan-tab").forEach(function(t){t.onclick=function(){tabs.querySelectorAll(".sunan-tab").forEach(function(x){x.classList.remove("active");});t.classList.add("active");showDua(t.dataset.d);};});}
  showDua(keys[0]);
}
function showDua(k){var list=$("#duaList");list.innerHTML=(DUA_LIB[k]||[]).map(function(x){return '<article class="duaa-card"><h3>'+x[0]+'</h3><p class="duaa-text">'+x[1]+'</p><div class="duaa-source">'+x[2]+'</div></article>';}).join("");}

/* ── بطاقات الرئيسية (كل يومين) ── */
function buildReflectionCard(){var pair=Math.floor(Date.now()/TWO_DAYS);var q=REFLECTIONS[pair%REFLECTIONS.length];var card=document.createElement("div");card.className="zad-card";card.id="reflectionCard";card.innerHTML='<h2>💭 سؤال يفكّر</h2><div class="reflection-box"><p>'+q+'</p></div>';return card;}
function buildZikrCard(){
  var pair=Math.floor(Date.now()/TWO_DAYS);
  var set=ZIKR_SETS[pair%ZIKR_SETS.length];
  var card=document.createElement("div");
  card.className="zad-card";card.id="zikrCard";
  card.innerHTML='<h2>📿 أذكار اليوم</h2><div class="zikr-grid">'+
    set.map(function(z,i){
      return '<button class="zikr-btn" data-i="'+i+'" data-max="'+z[1]+'"><span class="zikr-text">'+z[0]+'</span><span class="zikr-count">٠ / '+AR(z[1])+'</span></button>';
    }).join("")+'</div>';
  setTimeout(function(){
    card.querySelectorAll(".zikr-btn").forEach(function(btn){
      var c=0,mx=parseInt(btn.dataset.max),dc=btn.querySelector(".zikr-count");
      btn.onclick=function(){if(c>=mx)return;c++;dc.textContent=AR(c)+" / "+AR(mx);buzz(15);if(c===mx){btn.classList.add("done");toast("✓ أتممت");}};
    });
  },50);
  return card;
}
function buildTadabburCard(){var pair=Math.floor(Date.now()/TWO_DAYS);var t=TADABBUR[pair%TADABBUR.length];var card=document.createElement("div");card.className="zad-card";card.id="tadabburCard";var qs=t.q.map(function(x,i){return '<div class="tadabbur-q"><b>'+(i+1)+'. </b>'+x+'</div>';}).join("");card.innerHTML='<h2>📖 تدبّر آية</h2><div class="tadabbur-ayah">﴿ '+t.ayah+' ﴾ <span class="ma-ref">['+t.ref+']</span></div><div class="tadabbur-questions">'+qs+'</div>';return card;}
function checkEvent(){
  var d=new Date(),dd=String(d.getDate()).padStart(2,"0"),mm=String(d.getMonth()+1).padStart(2,"0"),yy=d.getFullYear();
  fetch("https://api.aladhan.com/v1/gToH?date="+dd+"-"+mm+"-"+yy+"&_t="+Date.now()).then(function(r){return r.json();}).then(function(j){
    var h=j.data.hijri,day=+h.day,month=h.month.number,msg="";
    if(day>=13&&day<=15)msg="🌕 اليوم من الأيام البيض — صيامه كصيام الدهر";
    else if(month===1&&day===10)msg="🕌 اليوم عاشوراء — صيامه يكفّر السنة الماضية";
    else if(month===12&&day===9)msg="🕋 اليوم يوم عرفة — صيامه يكفّر سنتين";
    else if(month===12&&day===10)msg="🎉 اليوم عيد الأضحى";
    else if(month===10&&day===1)msg="🎉 اليوم عيد الفطر";
    if(msg){var b=document.createElement("div");b.className="event-banner";b.innerHTML="🔔 "+msg;var home=$("#home");if(home)home.insertBefore(b,home.firstChild.nextSibling);}
  }).catch(function(){});
}
function buildHome(){
  var home=$("#home");if(!home)return;
  var anchor=home.querySelector(".daily-quote");
  if(!$("#reflectionCard")){var rc=buildReflectionCard();if(anchor)anchor.insertAdjacentElement("beforebegin",rc);else home.appendChild(rc);}
  if(!$("#zikrCard")){var zc=buildZikrCard();var rc3=$("#reflectionCard");if(rc3)rc3.insertAdjacentElement("afterend",zc);else home.appendChild(zc);}
  if(!$("#tadabburCard")){var tc=buildTadabburCard();var rc2=$("#zikrCard")||$("#reflectionCard");if(rc2)rc2.insertAdjacentElement("afterend",tc);else home.appendChild(tc);}
  checkEvent();
}

/* ── التهيئة ── */
function init(){
  initAdhkar();initTasbih();initQuran();initListen();buildHome();setDailyQuote();
  loadSurahs();
  var tt=$("#themeToggle"),ttop=$("#themeTop");
  if(tt)tt.onclick=function(){document.body.classList.toggle("light");localStorage.setItem("tq-light",document.body.classList.contains("light"));};
  if(ttop)ttop.onclick=function(){document.body.classList.toggle("light");localStorage.setItem("tq-light",document.body.classList.contains("light"));};
  if(localStorage.getItem("tq-light")==="true")document.body.classList.add("light");
  var td=$("#todayDate");if(td)td.textContent=new Intl.DateTimeFormat("ar",{weekday:"long",day:"numeric",month:"long"}).format(new Date());
  console.log("✅ طريقي إلى الجنة شغال");
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
/* ═══ زر تثبيت التطبيق الذكي لـ طريقي إلى الجنة ═══ */
(function() {
  // إنشاء الزر
  var installBtn = document.createElement('button');
  installBtn.id = 'pwa-install-btn';
  installBtn.innerHTML = '<span>📲</span> <b>ثبت طريقي كتطبيق</b>';
  
  // تنسيق الزر
  Object.assign(installBtn.style, {
    position: 'fixed', bottom: '20px', left: '20px', zIndex: '9999',
    background: 'linear-gradient(135deg, #0d3b2e, #1a5c48)', color: '#fff',
    border: 'none', borderRadius: '50px', padding: '12px 24px',
    fontSize: '14px', fontFamily: 'inherit', cursor: 'pointer',
    boxShadow: '0 4px 15px rgba(13, 59, 46, 0.4)', display: 'flex',
    alignItems: 'center', gap: '8px', transition: 'transform 0.2s'
  });

  // تأثيرات بصرية
  installBtn.onmouseover = function() { this.style.transform = 'translateY(-2px)'; };
  installBtn.onmouseout = function() { this.style.transform = 'translateY(0)'; };

  // دالة لاكتشاف نوع الجهاز
  function isIOS() {
    return /iPad|iPhone|iPod/.test(navigator.userAgent) || 
           (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  }

  var deferredPrompt;
  
  // إظهار الزر دائماً عند تحميل الصفحة
  window.addEventListener('load', function() {
    document.body.appendChild(installBtn);
  });

  // الاستماع لحدث التثبيت (للأندرويد والكمبيوتر)
  window.addEventListener('beforeinstallprompt', function(e) {
    e.preventDefault();
    deferredPrompt = e;
  });

  // عند الضغط على الزر
  installBtn.onclick = function() {
    if (isIOS()) {
      // 🔴 لو آيفون: تظهر التعليمات اليدوية
      alert('لتثبيت طريقي على الآيفون:\n\n1️⃣ اضغطي على زر المشاركة ⬆️ في الأسفل\n2️⃣ اختاري "إضافة إلى الشاشة الرئيسية"\n3️⃣ اضغطي "إضافة" في الأعلى');
    } else if (deferredPrompt) {
      // 🟢 لو أندرويد/كمبيوتر: يفتح نافذة التثبيت الرسمية
      deferredPrompt.prompt();
      deferredPrompt.userChoice.then(function(choiceResult) {
        if (choiceResult.outcome === 'accepted') {
          alert('تم تثبيت طريقي بنجاح! ستجدينه الآن بين تطبيقاتك 🌙');
        }
        deferredPrompt = null;
        installBtn.style.display = 'none';
      });
    } else {
      // 🟡 لو أندرويد لكن المتصفح لا يدعم التثبيت المباشر
      alert('لتثبيت طريقي:\nاضغطي على النقاط الثلاث ⋮ في المتصفح ثم اختاري "تثبيت التطبيق" أو "إضافة إلى الشاشة الرئيسية"');
    }
  };

  // إخفاء الزر بعد التثبيت الناجح
  window.addEventListener('appinstalled', function() {
    installBtn.style.display = 'none';
    deferredPrompt = null;
  });
})();
})();
