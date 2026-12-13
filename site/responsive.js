(function () {
  'use strict';
  var root = document.documentElement;
  var frame = 0;
  function update() {
    frame = 0;
    var viewport = window.visualViewport;
    // Let native pinch zoom and panning work without repositioning the interface.
    var zoomed = viewport && Math.abs(viewport.scale - 1) > 0.02;
    var height = viewport && !zoomed ? viewport.height : window.innerHeight;
    var top = viewport && !zoomed ? viewport.offsetTop : 0;
    root.style.setProperty('--visible-height', Math.max(1, height) + 'px');
    root.style.setProperty('--visible-top', Math.max(0, top) + 'px');
    var active = document.activeElement;
    var editing = active && /^(INPUT|TEXTAREA|SELECT)$/.test(active.tagName);
    root.classList.toggle('keyboard-open', !!(editing && !zoomed && window.innerHeight - height > 120));
  }
  function schedule() { if (!frame) frame = requestAnimationFrame(update); }
  window.addEventListener('resize', schedule, {passive:true});
  document.addEventListener('focusin', schedule);
  document.addEventListener('focusout', schedule);
  if (window.visualViewport) {
    window.visualViewport.addEventListener('resize', schedule, {passive:true});
    window.visualViewport.addEventListener('scroll', schedule, {passive:true});
  }
  update();
})();
