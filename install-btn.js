/* ═══ زر تثبيت التطبيق الذكي ═══ */
(function() {
  var btn = document.createElement('button');
  btn.id = 'pwa-install-btn';
  btn.innerHTML = '<span>📲</span> <b>ثبت طريقي</b>';
  
  Object.assign(btn.style, {
    position: 'fixed', bottom: '20px', left: '20px', zIndex: '9999',
    background: 'linear-gradient(135deg, #0d3b2e, #1a5c48)', color: '#fff',
    border: 'none', borderRadius: '50px', padding: '12px 24px',
    fontSize: '14px', cursor: 'pointer', boxShadow: '0 4px 15px rgba(13,59,46,0.4)',
    display: 'flex', alignItems: 'center', gap: '8px'
  });

  function isIOS() {
    return /iPad|iPhone|iPod/.test(navigator.userAgent) || 
           (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  }

  var deferredPrompt;
  window.addEventListener('load', function() { document.body.appendChild(btn); });
  window.addEventListener('beforeinstallprompt', function(e) { e.preventDefault(); deferredPrompt = e; });

  btn.onclick = function() {
    if (isIOS()) {
      alert('لتثبيت طريقي على الآيفون:\n\n1️⃣ اضغطي مشاركة ⬆️\n2️⃣ اختاري "إضافة للشاشة الرئيسية"\n3️⃣ اضغطي "إضافة"');
    } else if (deferredPrompt) {
      deferredPrompt.prompt();
      deferredPrompt.userChoice.then(function(r) {
        if (r.outcome === 'accepted') alert('تم التثبيت بنجاح! 🌙');
        deferredPrompt = null; btn.style.display = 'none';
      });
    } else {
      alert('لتثبيت طريقي:\nاضغطي النقاط الثلاث ⋮ ثم "تثبيت التطبيق"');
    }
  };

  window.addEventListener('appinstalled', function() { btn.style.display = 'none'; deferredPrompt = null; });
})();
