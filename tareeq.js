/* ═══ طريقي إلى الجنة ═══ */
(function(){
"use strict";
if(window.__tareeq)return; window.__tareeq=true;
var $=function(s){return document.querySelector(s);};
var $$=function(s){return document.querySelectorAll(s);};
var AR=function(n){return String(n).replace(/\d/g,function(d){return "٠١٢٣٤٥٦٧٨٩"[d];});};
var QAPI="https://api.alquran.cloud/v1";

function toast(m){var t=$("#toast");if(!t)return;t.textContent=m;t.classList.add("show");clearTimeout(window.__tt);window.__tt=setTimeout(function(){t.classList.remove("show");},2500);}
function buzz(v){try{navigator.vibrate&&navigator.vibrate(v);}catch(e){}}

/* ── الأذكار الموسّعة ── */
var dhikrData={
 morning:[
  {text:"أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ.",count:1},
  {text:"اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ... فَاغْفِرْ لِي فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ.",count:1},
  {text:"بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ.",count:3},
  {text:"رَضِيتُ بِاللَّهِ رَبًّا، وَبِالْإِسْلَامِ دِينًا، وَبِمُحَمَّدٍ ﷺ نَبِيًّا.",count:3},
  {text:"يَا حَيُّ يَا قَيُّومُ بِرَحْمَتِكَ أَسْتَغِيثُ، أَصْلِحْ لِي شَأْنِي كُلَّهُ.",count:1},
  {text:"سُبْحَانَ اللَّهِ وَبِحَمْدِهِ.",count:100},
  {text:"اللَّهُمَّ عَافِنِي فِي بَدَنِي، اللَّهُمَّ عَافِنِي فِي سَمْعِي، اللَّهُمَّ عَافِنِي فِي بَصَرِي.",count:3},
  {text:"حَسْبِيَ اللَّهُ لَا إِلَهَ إِلَّا هُوَ عَلَيْهِ تَوَكَّلْتُ وَهُوَ رَبُّ الْعَرْشِ الْعَظِيمِ.",count:7}
 ],
 evening:[
  {text:"أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ.",count:1},
  {text:"أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ.",count:3},
  {text:"اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَمِّ وَالْحَزَنِ، وَالْعَجْزِ وَالْكَسَلِ.",count:1},
  {text:"حَسْبِيَ اللَّهُ لَا إِلَهَ إِلَّا هُوَ عَلَيْهِ تَوَكَّلْتُ.",count:7},
  {text:"سُبْحَانَ اللَّهِ وَبِحَمْدِهِ عَدَدَ خَلْقِهِ، وَرِضَا نَفْسِهِ، وَزِنَةَ عَرْشِهِ.",count:3},
  {text:"أَسْتَغْفِرُ اللَّهَ وَأَتُوبُ إِلَيْهِ.",count:100}
 ],
 study:[
  {text:"رَبِّ اشْرَحْ لِي صَدْرِي وَيَسِّرْ لِي أَمْرِي وَاحْلُلْ عُقْدَةً مِنْ لِسَانِي.",count:1},
  {text:"اللَّهُمَّ انْفَعْنِي بِمَا عَلَّمْتَنِي، وَعَلِّمْنِي مَا يَنْفَعُنِي، وَزِدْنِي عِلْمًا.",count:1},
  {text:"اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا، وَرِزْقًا طَيِّبًا، وَعَمَلًا مُتَقَبَّلًا.",count:1}
 ],
 sleep:[
  {text:"بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا.",count:1},
  {text:"اللَّهُمَّ قِنِي عَذَابَكَ يَوْمَ تَبْعَثُ عِبَادَكَ.",count:3},
  {text:"آيَةُ الْكُرْسِيِّ.",count:1},
  {text:"سُبْحَانَ اللَّهِ (33) الْحَمْدُ لِلَّهِ (33) اللَّهُ أَكْبَرُ (34).",count:1}
 ],
 mosque:[
  {text:"بِسْمِ اللَّهِ وَلَجْنَا، وَبِسْمِ اللَّهِ خَرَجْنَا، وَعَلَى اللَّهِ تَوَكَّلْنَا.",count:1},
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
 "للهمّ":[
  ["دعاء الكرب","لَا إِلَٰهَ إِلَّا أَنتَ سُبْحَانَكَ إِنِّي كُنتُ مِنَ الظَّالِمِينَ","يونس 88"],
  ["دعاء الهمّ","اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَمِّ وَالْحَزَنِ","رواه البخاري"],
  ["دعاء الحفظ","حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ","آل عمران 173"]
 ],
 "للرزق":[
  ["دعاء الرزق","اللَّهُمَّ اكْفِنِي بِحَلَالِكَ عَنْ حَرَامِكَ، وَأَغْنِنِي بِفَضْلِكَ عَمَّنْ سِوَاكَ","رواه الترمذي"],
  ["دعاء البركة","اللَّهُمَّ بَارِكْ لَنَا فِيمَا رَزَقْتَنَا، وَقِنَا عَذَابَ النَّار","دعاء مأثور"]
 ],
 "للولدين":[
  ["دعاء للوالدين","رَّبِّ ارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا","الإسراء 24"],
  ["دعاء للوالد المتوفى","اللَّهُمَّ اغْفِرْ لَهُ وَارْحَمْهُ، وَعَافِهِ وَاعْفُ عَنْهُ","رواه مسلم"]
 ],
 "للفرج":[
  ["دعاء الفرج","لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ","متفق عليه"],
  ["دعاء الاستخارة","اللَّهُمَّ إِنِّي أَسْتَخِيرُكَ بِعِلْمِكَ، وَأَسْتَقْدِرُكَ بِقُدْرَتِكَ","رواه البخاري"]
 ],
 "للشفاء":[
  ["دعاء الشفاء","أَذْهِبِ الْبَأْسَ رَبَّ النَّاسِ، اشْفِ أَنْتَ الشَّافِي، لَا شِفَاءَ إِلَّا شِفَاؤُكَ","متفق عليه"]
 ]
};

/* ── الأسئلة التأملية (بدل رسالة إلى قلبك) ── */
var REFLECTIONS=[
 "لو كان يومك الأخير، شن تسوي؟",
 "شن الشيء اللي لو عملته اليوم، راح يفرّحك يوم القيامة؟",
 "لو ملاك كتب اسمك في قائمة أهل الجنة، شن أول شي تسوي؟",
 "شن الذنب اللي تستحي تلتقي الله فيه؟ اتركه اليوم.",
 "لو صلاتك آخر صلاة، كيف راح تصلّيها؟",
 "شن النعمة اللي نسيتها اليوم؟ قل: الحمد لله.",
 "لو قدر ترجّع يوم، شن تصلح؟ ابدأ من الحين.",
 "شن اللي يخلي قلبك حيّ؟ داوم عليه.",
 "لو كل ذكر = شجرة في جنتك، كم شجرة زرعت اليوم؟",
 "شن الشيء اللي يؤخّرك عن الله؟ اقطعه اليوم.",
 "لو دعوت دعوة واحدة مستجابة، شن تطلب؟",
 "هل سامحت اللي أذاك؟ الراحة في العفو.",
 "شن وِردك اللي ما تقدر تفوّته؟ داوم عليه.",
 "لو الدنيا ساعة، كيف تبي تقضيها؟",
 "شن العمل اللي لو ماتّ عليه، يشفع لك؟"
];

/* ── تدبّر آية (آية + 3 أسئلة) ── */
var TADABBUR=[
 {ayah:"أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ",ref:"الرعد · ٢٨",q:["ما الشيء اللي يطمئن قلبك غير ذكر الله؟","هل جرّبت تذكر الله وقت الضيق؟","كيف تجعل الذكر عادة يومية؟"]},
 {ayah:"وَمَن يَتَّقِ اللَّهَ يَجْعَل لَّهُ مَخْرَجًا",ref:"الطلاق · ٢",q:["ما معنى التقوى في حياتك اليومية؟","هل مرّ عليك موقف خرجت منه بالتقوى؟","كيف تزيد تقواك هذا الأسبوع؟"]},
 {ayah:"إِنَّ مَعَ الْعُسْرِ يُسْرًا",ref:"الشرح · ٦",q:["ما العسر اللي تمرّ فيه الآن؟","كيف تستحضر اليقين بالفرج؟","ما نعمة مخفية في وسط العسر؟"]},
 {ayah:"وَقُل رَّبِّ زِدْنِي عِلْمًا",ref:"طه · ١١٤",q:["ما العلم اللي تحتاجه اليوم؟","كيف تطلب العلم بإخلاص؟","من علّمك شيئاً فاشكره."]},
 {ayah:"لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا",ref:"البقرة · ٢٨٦",q:["ما الشيء اللي تحسّه فوق طاقتك؟","كيف تستعين بالله على التكليف؟","هل تعرف أن الله رحيم بك؟"]},
 {ayah:"فَإِنَّ مَعَ الْعُسْرِ يُسْرًا",ref:"الشرح · ٥",q:["ما الهمّ اللي حملته اليوم؟","كيف تسلّمه لله؟","تذكّر: وعد الله حق."]},
 {ayah:"وَعَدَ اللَّهُ الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ",ref:"النور · ٥٥",q:["ما العمل الصالح اللي وعدك الله عليه؟","كيف تثبت على الإيمان؟","هل واثق بوعد الله؟"]},
 {ayah:"إِنَّ اللَّهَ مَعَ الصَّابِرِينَ",ref:"البقرة · ١٥٣",q:["على ماذا تصبر الآن؟","كيف تجعل صبرك جميلاً؟","تذكّر: الله معك."]}
];

/* ── التنقل ── */
function setView(name){
  var sec=document.getElementById(name);if(!sec)return;
  $$(".view").forEach(function(v){v.classList.toggle("active",v.id===name);});
  $$("[data-view]").forEach(function(b){b.classList.toggle("active",b.dataset.view===name);});
  window.scrollTo({top:0,behavior:"instant"});
  if(name==="quran"&&!surahs.length)loadSurahs();
  if(name==="dua")renderDua();
}
document.addEventListener("click",function(e){var b=e.target.closest("[data-view]");if(b){e.preventDefault();setView(b.dataset.view);}});

/* ── الأذكار ── */
function initAdhkar(){
  var tabsEl=$("#adhkarTabs");
  if(tabsEl){
    tabsEl.innerHTML=[["morning","☀️ الصباح"],["evening","🌙 المساء"],["study","📚 الدراسة"],["sleep","😴 النوم"],["mosque","🕌 المسجد"],["jumua","🕌 الجمعة"],["daily","✨ يومية"]].map(function(t,i){
      return '<button class="adhkar-tab '+(i===0?"active":"")+'" data-kind="'+t[0]+'">'+t[1]+'</button>';
    }).join("");
    tabsEl.querySelectorAll(".adhkar-tab").forEach(function(tab){
      tab.onclick=function(){tabsEl.querySelectorAll(".adhkar-tab").forEach(function(t){t.classList.remove("active");});tab.classList.add("active");kind=tab.dataset.kind;renderAdhkar();};
    });
  }
  renderAdhkar();
}
function renderAdhkar(){
  var list=$("#dhikrList");if(!list)return;
  list.className="dhikr-list";
  list.innerHTML=(dhikrData[kind]||[]).map(function(d){
    return '<article class="adhkar-card"><div class="adhkar-text">'+d.text+'</div><div class="adhkar-actions"><button class="count-btn" data-max="'+d.count+'"><span class="count-display">٠</span> / '+AR(d.count)+'</button></div></article>';
  }).join("");
  list.querySelectorAll(".count-btn").forEach(function(btn){
    var c=0,mx=parseInt(btn.dataset.max),dp=btn.querySelector(".count-display");
    btn.onclick=function(){if(c>=mx)return;c++;dp.textContent=AR(c);buzz(15);if(c===mx){btn.style.background="var(--green)";btn.style.color="#fff";toast("✓ أتممت");}};
  });
}

/* ── المسبحة ── */
function initTasbih(){
  var cb=$("#countBtn");
  if(cb)cb.onclick=function(){count++;buzz(18);var c=$("#counter");if(c)c.textContent=AR(String(count).padStart(2,"0"));localStorage.setItem("tq-count",count);if(count%33===0)toast("تقبّل الله 🌿");};
  var rc=$("#resetCount");if(rc)rc.onclick=function(){count=0;var c=$("#counter");if(c)c.textContent="٠٠";toast("تمت إعادة العدّ");};
  var np=$("#nextPhrase");if(np)np.onclick=function(){pi=(pi+1)%phrases.length;var p=$("#tasbihPhrase");if(p)p.textContent=phrases[pi];};
  var c=$("#counter");if(c)c.textContent=AR(String(count).padStart(2,"0"));
  var p=$("#tasbihPhrase");if(p)p.textContent=phrases[pi];
}

/* ── القرآن ── */
function loadSurahs(){
  if(surahs.length){drawSurahList(surahs);return;}
  var el=$("#surahList");if(!el)return;
  el.innerHTML='<div class="empty-state">جاري التحميل...</div>';
  fetch(QAPI+"/surah?t="+Date.now()).then(function(r){return r.json();}).then(function(j){surahs=j.data;drawSurahList(surahs);}).catch(function(){el.innerHTML='<div class="empty-state">تعذّر التحميل.</div>';});
}
function drawSurahList(list){
  var el=$("#surahList");if(!el)return;
  el.className="surah-grid";
  el.innerHTML=list.map(function(s){return '<button class="surah-chip" data-n="'+s.number+'"><span class="sc-num">'+AR(s.number)+'</span><span class="sc-name">'+s.name.replace("سُورَةُ ","")+'</span></button>';}).join("");
  el.querySelectorAll(".surah-chip").forEach(function(b){b.onclick=function(){openSurah(+b.dataset.n);};});
}
function initQuran(){
  var sb=$("#surahSearch");
  if(sb)sb.addEventListener("input",function(e){var q=e.target.value.trim();drawSurahList(!q?surahs:surahs.filter(function(s){return s.name.indexOf(q)!==-1;}));});
  var bb=$("#backToSurahs");if(bb)bb.onclick=function(){$("#surahReader").hidden=true;$("#quranMainView").hidden=false;checkBookmark();};
  var cm=$("#closeAyahModal");if(cm)cm.onclick=function(){$("#ayahModal").hidden=true;};
  checkBookmark();
}
function openSurah(n,hl){
  if(!surahs.length)return;
  var s=surahs.find(function(x){return x.number===n;});if(!s)return;
  $("#quranMainView").hidden=true;$("#surahReader").hidden=false;
  $("#surahTitle").textContent=s.name;
  $("#surahText").innerHTML='<div class="empty-state">جاري التحميل...</div>';
  fetch(QAPI+"/surah/"+n+"/editions/quran-uthmani,ar.muyassar?t="+Date.now()).then(function(r){return r.json();}).then(function(j){
    var td=j.data[0].ayahs,tf=j.data[1].ayahs;
    $("#surahText").innerHTML=td.map(function(a,i){
      return '<span class="ayah" data-surah="'+n+'" data-ayah="'+a.numberInSurah+'" data-text="'+a.text.replace(/"/g,'&quot;')+'" data-tafsir="'+tf[i].text.replace(/"/g,'&quot;')+'" onclick="showAyahModal(this)">'+a.text+' </span>';
    }).join("");
    localStorage.setItem("tq-read","1");
  }).catch(function(){$("#surahText").innerHTML='<div class="empty-state">فشل التحميل.</div>';});
}
window.showAyahModal=function(el){
  window.__lastAyah=el;
  $("#modalAyahTitle").textContent="الآية "+AR(el.dataset.ayah);
  $("#modalTafsirText").textContent=el.dataset.tafsir;
  $("#ayahModal").hidden=false;
  $("#modalBookmarkBtn").onclick=function(){
    localStorage.setItem("tq-bookmark",JSON.stringify({surah:el.dataset.surah,ayah:el.dataset.ayah}));
    toast("🔖 تم الحفظ");$("#ayahModal").hidden=true;checkBookmark();
  };
};
window.setAyahColor=function(color){
  var el=window.__lastAyah;if(!el){toast("افتح آية أولاً");return;}
  el.style.background=color||"";el.style.padding="2px 4px";el.style.borderRadius="4px";
  $("#ayahModal").hidden=true;toast(color?"🎨 تم التلوين":"أُزيل اللون");
};
function checkBookmark(){
  var bm=JSON.parse(localStorage.getItem("tq-bookmark")||"null");
  var banner=$("#bookmarkBanner");if(!banner)return;
  if(bm){banner.hidden=false;$("#bookmarkText").textContent="🔖 توقفت عند السورة "+bm.surah+" · الآية "+AR(bm.ayah);$("#resumeBookmarkBtn").onclick=function(){openSurah(+bm.surah,bm.ayah);};}
  else{banner.hidden=true;}
}

/* ── مكتبة الأدعية ── */
function renderDua(){
  var tabs=$("#duaTabs"),list=$("#duaList");if(!tabs||!list)return;
  var keys=Object.keys(DUA_LIB);
  if(!tabs.innerHTML){
    tabs.innerHTML=keys.map(function(k,i){return '<button class="sunan-tab '+(i===0?"active":"")+'" data-d="'+k+'">'+k+'</button>';}).join("");
    tabs.querySelectorAll(".sunan-tab").forEach(function(t){t.onclick=function(){tabs.querySelectorAll(".sunan-tab").forEach(function(x){x.classList.remove("active");});t.classList.add("active");showDua(t.dataset.d);};});
  }
  showDua(keys[0]);
}
function showDua(k){
  var list=$("#duaList");
  list.innerHTML=(DUA_LIB[k]||[]).map(function(x){return '<article class="duaa-card"><h3>'+x[0]+'</h3><p class="duaa-text">'+x[1]+'</p><div class="duaa-source">'+x[2]+'</div></article>';}).join("");
}

/* ── بطاقة السؤال التأملي ── */
function buildReflectionCard(){
  var dayNum=Math.floor(Date.now()/86400000);
  var q=REFLECTIONS[dayNum%REFLECTIONS.length];
  var card=document.createElement("div");
  card.className="zad-card";card.id="reflectionCard";
  card.innerHTML='<h2>💭 سؤال يفكّر</h2><div class="reflection-box"><p>'+q+'</p></div>';
  return card;
}

/* ── بطاقة تدبّر آية ── */
function buildTadabburCard(){
  var dayNum=Math.floor(Date.now()/86400000);
  var t=TADABBUR[dayNum%TADABBUR.length];
  var card=document.createElement("div");
  card.className="zad-card";card.id="tadabburCard";
  var qs=t.q.map(function(x,i){return '<div class="tadabbur-q"><b>'+(i+1)+'. </b>'+x+'</div>';}).join("");
  card.innerHTML='<h2>📖 تدبّر آية</h2><div class="tadabbur-ayah">﴿ '+t.ayah+' ﴾ <span class="ma-ref">['+t.ref+']</span></div><div class="tadabbur-questions">'+qs+'</div>';
  return card;
}

/* ── تنبيه المناسبات ── */
function checkEvent(){
  var d=new Date(),dd=String(d.getDate()).padStart(2,"0"),mm=String(d.getMonth()+1).padStart(2,"0"),yy=d.getFullYear();
  fetch("https://api.aladhan.com/v1/gToH?date="+dd+"-"+mm+"-"+yy+"&_t="+Date.now()).then(function(r){return r.json();}).then(function(j){
    var h=j.data.hijri,day=+h.day,month=h.month.number,msg="";
    if(day>=13&&day<=15)msg="🌕 اليوم من الأيام البيض — صيامه كصيام الدهر";
    else if(month===1&&day===10)msg="🕌 اليوم عاشوراء — صيامه يكفّر السنة الماضية";
    else if(month===12&&day===9)msg="🕋 اليوم يوم عرفة — صيامه يكفّر سنتين";
    else if(month===12&&day===10)msg="🎉 اليوم عيد الأضحى";
    else if(month===10&&day===1)msg="🎉 اليوم عيد الفطر";
    if(msg){
      var b=document.createElement("div");b.className="event-banner";b.innerHTML="🔔 "+msg;
      var home=$("#home");if(home)home.insertBefore(b,home.firstChild.nextSibling);
    }
  }).catch(function(){});
}

/* ── الرئيسية ── */
function buildHome(){
  var home=$("#home");if(!home)return;
  var anchor=home.querySelector(".daily-quote");
  if(!$("#reflectionCard")){
    var rc=buildReflectionCard();
    if(anchor)anchor.insertAdjacentElement("beforebegin",rc);else home.appendChild(rc);
  }
  if(!$("#tadabburCard")){
    var tc=buildTadabburCard();
    var rc2=$("#reflectionCard");if(rc2)rc2.insertAdjacentElement("afterend",tc);else home.appendChild(tc);
  }
  checkEvent();
}

/* ── التهيئة ── */
function init(){
  initAdhkar();initTasbih();initQuran();buildHome();
  var tt=$("#themeToggle"),ttop=$("#themeTop");
  if(tt)tt.onclick=function(){document.body.classList.toggle("light");localStorage.setItem("tq-light",document.body.classList.contains("light"));};
  if(ttop)ttop.onclick=function(){document.body.classList.toggle("light");localStorage.setItem("tq-light",document.body.classList.contains("light"));};
  if(localStorage.getItem("tq-light")==="true")document.body.classList.add("light");
  var td=$("#todayDate");if(td)td.textContent=new Intl.DateTimeFormat("ar",{weekday:"long",day:"numeric",month:"long"}).format(new Date());
  console.log("✅ طريقي إلى الجنة شغال");
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();