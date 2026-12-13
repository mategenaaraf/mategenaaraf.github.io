/* المرحلة ٢: شخصيات SVG بدل الإيموجي — الثعلب (الشخصية المرافقة) والولد (شخصية الترحيب) */
(function () {
  var FOX = '/mozakra-belaaba/assets/char-fox.svg';
  var BOY = '/mozakra-belaaba/assets/char-boy.svg';

  function fixMascot() {
    var nodes = document.querySelectorAll('.mascot .fox, .fox');
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      if (el.getAttribute('data-ch') === '1') continue;
      var t = (el.textContent || '').trim();
      if (t !== '' && t !== '🦊') continue;      // لو الطالب اختار حيوان تاني، منلمسش اختياره
      el.setAttribute('data-ch', '1');
      el.innerHTML = '<img class="ch-av" src="' + FOX + '" alt="ثعلب" width="64" height="64">';
    }
  }

  function hero() {
    if (document.querySelector('.ch-hero')) return;
    var back = document.querySelector('.w > .back') || document.querySelector('.back');
    if (!back) return;
    var d = document.createElement('div');
    d.className = 'ch-hero';
    d.innerHTML = '<img src="' + BOY + '" alt="ولد" width="132" height="170">';
    back.insertAdjacentElement('afterend', d);
  }

  function run() { fixMascot(); hero(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
  try { new MutationObserver(run).observe(document.body, { childList: true, subtree: true }); } catch (e) {}
})();
