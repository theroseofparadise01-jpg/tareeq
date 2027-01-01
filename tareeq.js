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

/* ═══ نظام الإشعارات (Notifications) ═══ */
function requestNotifPermission(){
  if('Notification' in window && Notification.permission==='default'){
    Notification.requestPermission().then(function(p){
      if(p==='granted'){toast("✅ تم تفعيل التنبيهات");scheduleNotifs();}
      else{toast("تم رفض التنبيهات");}
    });
  }else if('Notification' in window && Notification.permission==='granted'){
    toast("✅ التنبيهات مفعّلة");scheduleNotifs();
  }else{
    toast("⚠️ التنبيهات مرفوضة من إعدادات المتصفح");
  }
}

function msUntil(h,m){
  var now=new Date(),target=new Date();
  target.setHours(h,m,0,0);
  if(target<now)target.setDate(target.getDate()+1);
  return target-now;
}

function scheduleNotifs(){
  if(!('Notification' in window)||Notification.permission!=='granted')return;
  setTimeout(function(){new Notification("☀️ أذكار الصباح",{body:"ابدأ يومك بذكر الله",icon:"icon-192.png",badge:"icon-192.png"});},msUntil(6,0));
  setTimeout(function(){new Notification("🌙 أذكار المساء",{body:"حصّن نفسك بذكر الله",icon:"icon-192.png",badge:"icon-192.png"});},msUntil(18,0));
  setTimeout(function(){new Notification("📖 آية اليوم",{body:"تدبّر آية من كتاب الله",icon:"icon-192.png",badge:"icon-192.png"});},msUntil(8,0));
  setTimeout(function(){new Notification("💌 رسالة لقلبك",{body:"كلمة تلامس قلبك",icon:"icon-192.png",badge:"icon-192.png"});},msUntil(12,0));
  setTimeout(function(){new Notification("📿 وردك اليومي",{body:"لا تنسَ وِردك من الذكر",icon:"icon-192.png",badge:"icon-192.png"});},msUntil(21,0));
  var now=new Date(),day=now.getDate();
  if(day>=13&&day<=15){
    setTimeout(function(){new Notification("🌕 الأيام البيض",{body:"اليوم من الأيام البيض — صيامه كصيام الدهر",icon:"icon-192.png",badge:"icon-192.png"});},msUntil(7,0));
  }
}

/* ── التهيئة ── */
function init(){
  initAdhkar();initTasbih();initQuran();initListen();buildHome();setDailyQuote();
  loadSurahs();
  
  // تفعيل زر الإشعارات إذا وجد
  var nb=$("#notifyBtn");
  if(nb)nb.onclick=requestNotifPermission;

  var tt=$("#themeToggle"),ttop=$("#themeTop");
  if(tt)tt.onclick=function(){document.body.classList.toggle("light");localStorage.setItem("tq-light",document.body.classList.contains("light"));};
  if(ttop)ttop.onclick=function(){document.body.classList.toggle("light");localStorage.setItem("tq-light",document.body.classList.contains("light"));};
  if(localStorage.getItem("tq-light")==="true")document.body.classList.add("light");
  var td=$("#todayDate");if(td)td.textContent=new Intl.DateTimeFormat("ar",{weekday:"long",day:"numeric",month:"long"}).format(new Date());
  console.log("✅ طريقي إلى الجنة شغال");
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();
/* ═══ مواقيت الصلاة + عداد الصلاة (مضاف جديد - معزول) ═══ */
(function(){
"use strict";

var $=function(s){return document.querySelector(s);};
var $$=function(s){return document.querySelectorAll(s);};
var AR=function(n){return String(n).replace(/\d/g,function(d){return "٠١٢٣٤٥٦٧٨٩"[d];});};
var ADHAN="https://api.aladhan.com/v1";

/* ── قائمة المدن الليبية فقط ── */
var CITIES={
  "طرابلس":[32.8872,13.1913],
  "بنغازي":[32.1167,20.0667],
  "مصراتة":[32.3754,15.0925],
  "الزاوية":[32.7522,12.7278],
  "سرت":[31.2089,16.5887],
  "سبها":[27.0377,14.4283],
  "البيضاء":[32.7617,21.7556],
  "الخمس":[32.6486,14.2619],
  "غريان":[32.1722,13.0194],
  "زليتن":[32.4672,14.5667],
  "طبرق":[32.0833,23.9833],
  "درنة":[32.7667,22.6333],
  "أجدابيا":[30.7553,20.2263],
  "المرج":[32.4922,20.8306],
  "نالوت":[31.8667,10.9833],
  "غات":[24.9667,10.1833],
  "الكفرة":[24.1833,23.3000],
  "مرزق":[25.9167,13.9000],
  "الجفرة":[27.5000,16.5000],
  "وادي الشاطئ":[27.6333,13.1833]
};

var currentCity=localStorage.getItem("tq-city")||"طرابلس";
var prayerTimes=null;
var prayerNames={Fajr:"الفجر",Dhuhr:"الظهر",Asr:"العصر",Maghrib:"المغرب",Isha:"العشاء"};

/* ── عداد الصلاة اليومي ── */
function getTodayPrayers(){
  var today=new Date().toISOString().slice(0,10);
  var data=JSON.parse(localStorage.getItem("tq-prayers")||"{}");
  if(!data[today]){
    data[today]={Fajr:false,Dhuhr:false,Asr:false,Maghrib:false,Isha:false};
    localStorage.setItem("tq-prayers",JSON.stringify(data));
  }
  return {data:data,today:today};
}

function renderPrayerCounter(){
  var container=$("#prayerCounterCard");
  if(!container)return;
  var p=getTodayPrayers();
  var prayers=p.data[p.today];
  var total=Object.keys(prayers).length;
  var done=Object.values(prayers).filter(function(v){return v;}).length;
  
  container.innerHTML='<h2>🕌 صلوات اليوم</h2>'+
    '<div style="display:grid;grid-template-columns:repeat(5,1fr);gap:8px;margin-bottom:14px;">'+
    Object.keys(prayers).map(function(k){
      return '<button class="prayer-check-btn '+(prayers[k]?"done":"")+'" data-p="'+k+'" style="padding:14px 6px;border-radius:12px;border:2px solid '+(prayers[k]?"var(--green)":"var(--line)")+';background:'+(prayers[k]?"var(--green-d)":"var(--paper)")+';color:'+(prayers[k]?"#fff":"var(--ink)")+';cursor:pointer;font-family:inherit;font-size:12px;font-weight:700;transition:.2s;text-align:center;">'+
        (prayers[k]?"✓<br>":"")+prayerNames[k]+
      '</button>';
    }).join("")+
    '</div>'+
    '<div style="text-align:center;color:var(--muted);font-size:13px;">'+AR(done)+' من '+AR(total)+' صلوات</div>'+
    (prayerTimes?'<div style="margin-top:12px;padding:10px;background:var(--cream);border-radius:10px;text-align:center;font-size:13px;color:var(--gold);">⏰ الصلاة القادمة: <b>'+getNextPrayer()+'</b></div>':'');
  
  container.querySelectorAll(".prayer-check-btn").forEach(function(btn){
    btn.onclick=function(){
      var p2=getTodayPrayers();
      p2.data[p2.today][btn.dataset.p]=!p2.data[p2.today][btn.dataset.p];
      localStorage.setItem("tq-prayers",JSON.stringify(p2.data));
      renderPrayerCounter();
      updateHomePrayerPreview();
      if(p2.data[p2.today][btn.dataset.p]){
        if(window.toast)window.toast("✓ تقبّل الله صلاتك");
      }
    };
  });
}

function getNextPrayer(){
  if(!prayerTimes)return"جاري التحميل...";
  var now=new Date();
  var cur=now.getHours()*60+now.getMinutes();
  var toM=function(t){var p=t.split(":");return +p[0]*60+ +p[1];};
  var nx=null,md=Infinity;
  Object.keys(prayerNames).forEach(function(k){
    var df=toM(prayerTimes[k])-cur;
    if(df>0&&df<md){md=df;nx=prayerNames[k];}
  });
  if(!nx){nx="الفجر (غداً)";md=(24*60-cur)+toM(prayerTimes.Fajr);}
  var h=Math.floor(md/60),m=md%60;
  return nx+" (بعد "+AR(h)+"س "+AR(m)+"د)";
}

/* ── جلب المواقيت ── */
function loadPrayerTimes(){
  var d=new Date();
  var dd=String(d.getDate()).padStart(2,"0"),mm=String(d.getMonth()+1).padStart(2,"0"),yy=d.getFullYear();
  var c=CITIES[currentCity];
  if(!c)return;
  fetch(ADHAN+"/timings/"+dd+"-"+mm+"-"+yy+"?latitude="+c[0]+"&longitude="+c[1]+"&method=5").then(function(r){return r.json();}).then(function(j){
    prayerTimes=j.data.timings;
    renderPrayerCounter();
    renderPrayerTimesList();
    updateHomePrayerPreview();
    schedulePrayerNotifs();
  }).catch(function(){});
}

/* ── إشعارات الصلاة ── */
function schedulePrayerNotifs(){
  if(!prayerTimes)return;
  if(!('Notification' in window)||Notification.permission!=='granted')return;
  var toM=function(t){var p=t.split(":");return +p[0]*60+ +p[1];};
  Object.keys(prayerNames).forEach(function(k){
    var t=toM(prayerTimes[k])-15;
    if(t<0)return;
    var now=new Date();
    var cur=now.getHours()*60+now.getMinutes();
    var diff=(t-cur)*60000;
    if(diff>0){
      setTimeout(function(){
        new Notification("🕌 حان وقت "+prayerNames[k],{
          body:"تجهّز للصلاة - "+currentCity,
          icon:"icon-192.png"
        });
      },diff);
    }
  });
}

/* ── إنشاء قسم المواقيت (قبل الفوتر) ── */
function buildPrayerSection(){
  var main=$(".main");if(!main)return;
  if($("#prayer-section"))return;
  var sec=document.createElement("section");
  sec.className="view";
  sec.id="prayer-section";
  sec.innerHTML='<div class="page-intro"><span class="eyebrow">مواقيت الصلاة</span><h1>🕌 صلواتك اليومية</h1><p>حافظ على صلاتك في وقتها</p></div>'+
    '<div style="margin-bottom:16px;">'+
    '<label style="display:block;color:var(--muted);font-size:13px;margin-bottom:6px;">اختر مدينتك:</label>'+
    '<select id="citySelect" style="width:100%;padding:12px;border-radius:12px;border:1px solid var(--line);background:var(--paper);color:var(--ink);font-family:inherit;font-size:14px;">'+
    Object.keys(CITIES).map(function(c){return '<option value="'+c+'"'+(c===currentCity?" selected":"")+'>'+c+'</option>';}).join("")+
    '</select>'+
    '</div>'+
    '<div id="prayerCounterCard" class="zad-card"></div>'+
    '<div id="prayerTimesList" class="zad-card" style="margin-top:14px;"></div>';
  
  var footer=main.querySelector(".footer");
  if(footer){main.insertBefore(sec,footer);}
  else{main.appendChild(sec);}
  
  var sel=$("#citySelect");
  if(sel){
    sel.onchange=function(){
      currentCity=sel.value;
      localStorage.setItem("tq-city",currentCity);
      loadPrayerTimes();
    };
  }
}

function renderPrayerTimesList(){
  var el=$("#prayerTimesList");
  if(!el)return;
  if(!prayerTimes){el.innerHTML='<div style="text-align:center;color:var(--muted);">جاري تحميل المواقيت...</div>';return;}
  el.innerHTML='<h2 style="font-family:Amiri,serif;color:var(--gold);margin-bottom:12px;">📍 مواقيت '+currentCity+'</h2>'+
    Object.keys(prayerNames).map(function(k){
      return '<div style="display:flex;justify-content:space-between;padding:12px 16px;background:var(--paper);border-radius:10px;margin-bottom:8px;border:1px solid var(--line);">'+
        '<span style="font-weight:700;">'+prayerNames[k]+'</span>'+
        '<span style="color:var(--gold);font-weight:700;">'+AR(prayerTimes[k].slice(0,5))+'</span>'+
      '</div>';
    }).join("");
}

/* ── بطاقة في الرئيسية (تفتح القسم بالضغط) ── */
function addPrayerCardToHome(){
  var home=$("#home");if(!home)return;
  if($("#homePrayerCard"))return;
  var card=document.createElement("div");
  card.id="homePrayerCard";
  card.className="zad-card";
  card.dataset.view="prayer-section";
  card.style.cssText="cursor:pointer;";
  card.innerHTML='<h2>🕌 صلوات اليوم</h2><div id="homePrayerPreview" style="text-align:center;color:var(--muted);">جاري التحميل...</div>';
  var anchor=home.querySelector(".daily-quote");
  if(anchor)anchor.insertAdjacentElement("afterend",card);
  else home.appendChild(card);
  updateHomePrayerPreview();
}

function updateHomePrayerPreview(){
  var el=$("#homePrayerPreview");
  if(!el)return;
  var p=getTodayPrayers();
  var prayers=p.data[p.today];
  var done=Object.values(prayers).filter(function(v){return v;}).length;
  el.innerHTML='<div style="font-size:15px;color:var(--ink);">'+AR(done)+' من ٥ صلوات</div>'+
    '<div style="font-size:12px;color:var(--muted);margin-top:4px;">اضغطي للتفاصيل ←</div>';
}

/* ── زر في الشريط الجانبي والسفلي (data-view فقط) ── */
function addPrayerNavButton(){
  var side=$(".side-nav"),mob=$(".mobile-nav");
  if(side&&!side.querySelector('[data-view="prayer-section"]')){
    var b=document.createElement("button");
    b.className="nav-item";
    b.dataset.view="prayer-section";
    b.innerHTML='<span>🕌</span> الصلاة';
    side.appendChild(b);
  }
  if(mob&&!mob.querySelector('[data-view="prayer-section"]')){
    var m=document.createElement("button");
    m.dataset.view="prayer-section";
    m.innerHTML='<span>🕌</span>الصلاة';
    mob.appendChild(m);
  }
}

/* ── التشغيل ── */
function initPrayerFeature(){
  buildPrayerSection();
  addPrayerNavButton();
  addPrayerCardToHome();
  loadPrayerTimes();
  setInterval(function(){
    renderPrayerCounter();
    updateHomePrayerPreview();
  },60000);
}

if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",initPrayerFeature);
else initPrayerFeature();

})();

/* ═══ قسم الأدعية الشامل (مصادر موثوقة) ═══ */
(function(){
"use strict";

var $=function(s){return document.querySelector(s);};
var AR=function(n){return String(n).replace(/\d/g,function(d){return "٠١٢٣٤٥٦٧٨٩"[d];});};

var DUA_CATEGORIES={
  "study":[
    {text:"رَبِّ اشْرَحْ لِي صَدْرِي وَيَسِّرْ لِي أَمْرِي وَاحْلُلْ عُقْدَةً مِّن لِّسَانِي يَفْقَهُوا قَوْلِي",source:"القرآن الكريم - طه: 25-28"},
    {text:"اللَّهُمَّ انْفَعْنِي بِمَا عَلَّمْتَنِي، وَعَلِّمْنِي مَا يَنْفَعُنِي، وَزِدْنِي عِلْمًا",source:"رواه الترمذي وصححه الألباني"},
    {text:"اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا، وَرِزْقًا طَيِّبًا، وَعَمَلًا مُتَقَبَّلًا",source:"رواه ابن ماجه وصححه الألباني"},
    {text:"رَبِّ زِدْنِي عِلْمًا",source:"القرآن الكريم - طه: 114"},
    {text:"اللَّهُمَّ اجْعَلْ فِي قَلْبِي نُورًا، وَفِي لِسَانِي نُورًا، وَفِي سَمْعِي نُورًا، وَفِي بَصَرِي نُورًا",source:"رواه البخاري ومسلم"}
  ],
  "parents":[
    {text:"رَّبِّ ارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا",source:"القرآن الكريم - الإسراء: 24"},
    {text:"اللَّهُمَّ اغْفِرْ لِي وَلِوَالِدَيَّ وَارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا",source:"رواه الحاكم وصححه"},
    {text:"رَبَّنَا اغْفِرْ لِي وَلِوَالِدَيَّ وَلِلْمُؤْمِنِينَ يَوْمَ يَقُومُ الْحِسَابُ",source:"القرآن الكريم - إبراهيم: 41"},
    {text:"اللَّهُمَّ أَطِلْ عُمُرَهُمَا فِي طَاعَتِكَ، وَاحْفَظْهُمَا مِنْ كُلِّ سُوءٍ",source:"دعاء مأثور"}
  ],
  "rain":[
    {text:"اللَّهُمَّ صَيِّبًا نَافِعًا",source:"رواه البخاري"},
    {text:"مُطِرْنَا بِفَضْلِ اللَّهِ وَرَحْمَتِهِ",source:"رواه البخاري ومسلم"},
    {text:"اللَّهُمَّ حَوَالَيْنَا وَلَا عَلَيْنَا، اللَّهُمَّ عَلَى الْآكَامِ وَالظِّرَابِ وَبُطُونِ الْأَوْدِيَةِ وَمَنَابِتِ الشَّجَرِ",source:"رواه البخاري ومسلم"},
    {text:"اللَّهُمَّ اسْقِنَا غَيْثًا مُغِيثًا مَرِيئًا مَرِيعًا، نَافِعًا غَيْرَ ضَارٍّ",source:"رواه أبو داود"}
  ],
  "leaving_home":[
    {text:"بِسْمِ اللَّهِ، تَوَكَّلْتُ عَلَى اللَّهِ، وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ",source:"رواه أبو داود والترمذي"},
    {text:"اللَّهُمَّ إِنِّي أَعُوذُ بِكَ أَنْ أَضِلَّ أَوْ أُضَلَّ، أَوْ أَزِلَّ أَوْ أُزَلَّ، أَوْ أَظْلِمَ أَوْ أُظْلَمَ، أَوْ أَجْهَلَ أَوْ يُجْهَلَ عَلَيَّ",source:"رواه أبو داود"},
    {text:"اللَّهُمَّ أَنْتَ صَاحِبِي فِي السَّفَرِ، وَخَلِيفَتِي فِي أَهْلِي",source:"رواه مسلم"}
  ],
  "entering_home":[
    {text:"بِسْمِ اللَّهِ وَلَجْنَا، وَبِسْمِ اللَّهِ خَرَجْنَا، وَعَلَى اللَّهِ رَبِّنَا تَوَكَّلْنَا",source:"رواه أبو داود"},
    {text:"اللَّهُمَّ إِنِّي أَسْأَلُكَ خَيْرَ الْمَوْلِجِ وَخَيْرَ الْمَخْرَجِ",source:"رواه أبو داود"}
  ],
  "travel":[
    {text:"سُبْحَانَ الَّذِي سَخَّرَ لَنَا هَذَا وَمَا كُنَّا لَهُ مُقْرِنِينَ وَإِنَّا إِلَى رَبِّنَا لَمُنقَلِبُونَ",source:"القرآن الكريم - الزخرف: 13-14"},
    {text:"اللَّهُمَّ إِنَّا نَسْأَلُكَ فِي سَفَرِنَا هَذَا الْبِرَّ وَالتَّقْوَى، وَمِنَ الْعَمَلِ مَا تَرْضَى",source:"رواه مسلم"},
    {text:"اللَّهُمَّ هَوِّنْ عَلَيْنَا سَفَرَنَا هَذَا، وَاطْوِ عَنَّا بُعْدَهُ",source:"رواه مسلم"},
    {text:"آيِبُونَ تَائِبُونَ عَابِدُونَ، لِرَبِّنَا حَامِدُونَ",source:"رواه مسلم"}
  ],
  "sickness":[
    {text:"أَذْهِبِ الْبَأْسَ رَبَّ النَّاسِ، اشْفِ أَنْتَ الشَّافِي، لَا شِفَاءَ إِلَّا شِفَاؤُكَ، شِفَاءً لَا يُغَادِرُ سَقَمًا",source:"رواه البخاري ومسلم"},
    {text:"بِسْمِ اللَّهِ أَرْقِيكَ، مِنْ كُلِّ شَيْءٍ يُؤْذِيكَ، مِنْ شَرِّ كُلِّ نَفْسٍ أَوْ عَيْنِ حَاسِدٍ، اللَّهُ يَشْفِيكَ",source:"رواه مسلم"},
    {text:"أَعُوذُ بِاللَّهِ وَقُدْرَتِهِ مِنْ شَرِّ مَا أَجِدُ وَأُحَاذِرُ",source:"رواه مسلم"}
  ],
  "provision":[
    {text:"اللَّهُمَّ اكْفِنِي بِحَلَالِكَ عَنْ حَرَامِكَ، وَأَغْنِنِي بِفَضْلِكَ عَمَّنْ سِوَاكَ",source:"رواه الترمذي"},
    {text:"اللَّهُمَّ بَارِكْ لَنَا فِيمَا رَزَقْتَنَا، وَقِنَا عَذَابَ النَّارِ",source:"دعاء مأثور"},
    {text:"اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا، وَرِزْقًا طَيِّبًا، وَعَمَلًا مُتَقَبَّلًا",source:"رواه ابن ماجه"}
  ],
  "worry":[
    {text:"لَا إِلَهَ إِلَّا أَنْتَ سُبْحَانَكَ إِنِّي كُنْتُ مِنَ الظَّالِمِينَ",source:"القرآن الكريم - الأنبياء: 87"},
    {text:"اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَمِّ وَالْحَزَنِ، وَالْعَجْزِ وَالْكَسَلِ، وَالْبُخْلِ وَالْجُبْنِ، وَضَلَعِ الدَّيْنِ وَغَلَبَةِ الرِّجَالِ",source:"رواه البخاري"},
    {text:"حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ",source:"القرآن الكريم - آل عمران: 173"}
  ],
  "sleep":[
    {text:"بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا",source:"رواه البخاري"},
    {text:"اللَّهُمَّ قِنِي عَذَابَكَ يَوْمَ تَبْعَثُ عِبَادَكَ",source:"رواه أبو داود والترمذي"},
    {text:"سُبْحَانَ اللَّهِ (33)، الْحَمْدُ لِلَّهِ (33)، اللَّهُ أَكْبَرُ (34)",source:"رواه البخاري ومسلم"}
  ],
  "waking":[
    {text:"الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ",source:"رواه البخاري"},
    {text:"الْحَمْدُ لِلَّهِ الَّذِي عَافَانِي فِي جَسَدِي، وَرَدَّ عَلَيَّ رُوحِي، وَأَذِنَ لِي بِذِكْرِهِ",source:"رواه الترمذي"}
  ],
  "general":[
    {text:"سُبْحَانَ اللَّهِ وَبِحَمْدِهِ، سُبْحَانَ اللَّهِ الْعَظِيمِ",source:"رواه البخاري ومسلم"},
    {text:"لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ",source:"رواه البخاري ومسلم"},
    {text:"أَسْتَغْفِرُ اللَّهَ وَأَتُوبُ إِلَيْهِ",source:"رواه البخاري ومسلم"},
    {text:"لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ، وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ",source:"رواه البخاري"}
  ]
};

var categoryNames={
  "study":"📚 للدراسة",
  "parents":"👨‍👩‍👧 للوالدين",
  "rain":"🌧️ عند المطر",
  "leaving_home":"🚪 عند الخروج",
  "entering_home":"🏠 عند الدخول",
  "travel":"✈️ للسفر",
  "sickness":"🏥 عند المرض",
  "provision":"💰 للرزق",
  "worry":"💚 للهم والحزن",
  "sleep":"😴 قبل النوم",
  "waking":"☀️ عند الاستيقاظ",
  "general":"✨ أذكار متنوعة"
};

function buildDuaSection(){
  var main=$(".main");
  if(!main)return;
  if($("#dua-section"))return;
  var sec=document.createElement("section");
  sec.className="view";
  sec.id="dua-section";
  sec.innerHTML='<div class="page-intro"><span class="eyebrow">أدعية مأثورة</span><h1>🤲 مكتبة الأدعية</h1><p>أدعية صحيحة من الكتاب والسنة</p></div>'+
    '<div class="dua-tabs" id="duaTabs"></div>'+
    '<div class="dua-list" id="duaList"></div>';
  var footer=main.querySelector(".footer");
  if(footer){main.insertBefore(sec,footer);}
  else{main.appendChild(sec);}
  renderDuaTabs();
  renderDuaList("study");
}

function renderDuaTabs(){
  var tabs=$("#duaTabs");
  if(!tabs)return;
  tabs.innerHTML=Object.keys(categoryNames).map(function(key,i){
    return '<button class="dua-tab '+(i===0?"active":"")+'" data-cat="'+key+'">'+categoryNames[key]+'</button>';
  }).join("");
  tabs.querySelectorAll(".dua-tab").forEach(function(tab){
    tab.onclick=function(){
      tabs.querySelectorAll(".dua-tab").forEach(function(t){t.classList.remove("active");});
      tab.classList.add("active");
      renderDuaList(tab.dataset.cat);
    };
  });
}

function renderDuaList(category){
  var list=$("#duaList");
  if(!list)return;
  var duas=DUA_CATEGORIES[category]||[];
  list.innerHTML=duas.map(function(d,i){
    return '<article class="dua-card"><div class="dua-head"><span class="dua-num">'+AR(i+1)+'</span><button class="copy-dua-btn" data-text="'+d.text.replace(/"/g,'&quot;')+'">📋 نسخ</button></div><p class="dua-text">'+d.text+'</p><small class="dua-source">📖 '+d.source+'</small></article>';
  }).join("");
  list.querySelectorAll(".copy-dua-btn").forEach(function(btn){
    btn.onclick=function(e){
      e.stopPropagation();
      var text=btn.dataset.text;
      if(navigator.clipboard){
        navigator.clipboard.writeText(text).then(function(){
          btn.textContent="✓ تم النسخ";
          setTimeout(function(){btn.textContent="📋 نسخ";},2000);
        });
      }
    };
  });
}

function addDuaNavButton(){
  var side=$(".side-nav"),mob=$(".mobile-nav");
  if(side&&!side.querySelector('[data-view="dua-section"]')){
    var b=document.createElement("button");
    b.className="nav-item";
    b.dataset.view="dua-section";
    b.innerHTML='<span>🤲</span> الأدعية';
    side.appendChild(b);
  }
  if(mob&&!mob.querySelector('[data-view="dua-section"]')){
    var m=document.createElement("button");
    m.dataset.view="dua-section";
    m.innerHTML='<span>🤲</span>الأدعية';
    mob.appendChild(m);
  }
}

function initDuaFeature(){
  buildDuaSection();
  addDuaNavButton();
}

if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",initDuaFeature);
else initDuaFeature();

})();

function buildDuaSection(){
  var main=$(".main");if(!main)return;
  if($("#dua-section"))return;
  var sec=document.createElement("section");
  sec.className="view";
  sec.id="dua-section";
  sec.innerHTML='<div class="page-intro"><span class="eyebrow">أدعية مأثورة</span><h1>🤲 مكتبة الأدعية</h1><p>أدعية صحيحة من الكتاب والسنة</p></div>'+
    '<div class="dua-tabs" id="duaTabs"></div>'+
    '<div class="dua-list" id="duaList"></div>';
  var footer=main.querySelector(".footer");
  if(footer){main.insertBefore(sec,footer);}
  else{main.appendChild(sec);}
  renderDuaTabs();
  renderDuaList("study");
}

function renderDuaTabs(){
  var tabs=$("#duaTabs");if(!tabs)return;
  tabs.innerHTML=Object.keys(categoryNames).map(function(key,i){
    return '<button class="dua-tab '+(i===0?"active":"")+'" data-cat="'+key+'">'+categoryNames[key]+'</button>';
  }).join("");
  tabs.querySelectorAll(".dua-tab").forEach(function(tab){
    tab.onclick=function(){
      tabs.querySelectorAll(".dua-tab").forEach(function(t){t.classList.remove("active");});
      tab.classList.add("active");
      renderDuaList(tab.dataset.cat);
    };
  });
}

function renderDuaList(category){
  var list=$("#duaList");if(!list)return;
  var duas=DUA_CATEGORIES[category]||[];
  list.innerHTML=duas.map(function(d,i){
    return '<article class="dua-card"><div class="dua-head"><span class="dua-num">'+AR(i+1)+'</span><button class="copy-dua-btn" data-text="'+d.text.replace(/"/g,'&quot;')+'">📋 نسخ</button></div><p class="dua-text">'+d.text+'</p><small class="dua-source">📖 '+d.source+'</small></article>';
  }).join("");
  list.querySelectorAll(".copy-dua-btn").forEach(function(btn){
    btn.onclick=function(e){
      e.stopPropagation();
      var text=btn.dataset.text;
      if(navigator.clipboard){
        navigator.clipboard.writeText(text).then(function(){
          btn.textContent="✓ تم النسخ";
          setTimeout(function(){btn.textContent="📋 نسخ";},2000);
        });
      }
    };
  });
}

function addDuaNavButton(){
  var side=$(".side-nav"),mob=$(".mobile-nav");
  if(side&&!side.querySelector('[data-view="dua-section"]')){
    var b=document.createElement("button");
    b.className="nav-item";
    b.dataset.view="dua-section";
    b.innerHTML='<span>🤲</span> الأدعية';
    side.appendChild(b);
  }
  if(mob&&!mob.querySelector('[data-view="dua-section"]')){
    var m=document.createElement("button");
    m.dataset.view="dua-section";
    m.innerHTML='<span>🤲</span>الأدعية';
    mob.appendChild(m);
  }
}

function initDuaFeature(){
  buildDuaSection();
  addDuaNavButton();
}

if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",initDuaFeature);
else initDuaFeature();

})();
