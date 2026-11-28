(function () {
  'use strict';
  var started = performance.now();
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var installed = window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  var ready = false;
  if (installed) document.documentElement.classList.add('installed-app');
  function close() {
    var splash = document.getElementById('appStartup');
    if (!splash) return;
    splash.classList.add('startup-done');
    setTimeout(function () { splash.remove(); }, reduced ? 0 : 240);
  }
  window.AppStartup = {
    ready: function () {
      ready = true;
      var warning = document.getElementById('startupWarning');
      if (warning) warning.remove();
      setTimeout(close, installed && !reduced ? Math.max(0, 650 - (performance.now() - started)) : 0);
    }
  };
  // Release the overlay even if app initialization or an optional network request fails.
  setTimeout(close, 3500);
  setTimeout(function () {
    if (ready || !document.body) return;
    var warning = document.createElement('div');
    warning.id = 'startupWarning'; warning.setAttribute('role', 'alert');
    warning.style.cssText = 'padding:16px;background:#fff3cd;color:#664d03;text-align:center;font-family:Tahoma,sans-serif';
    var message = document.createElement('span');
    message.textContent = 'بارگذاری برنامه کامل نشد. اتصال را بررسی کنید و دوباره تلاش کنید. ';
    var retry = document.createElement('button');
    retry.type = 'button'; retry.textContent = 'بارگذاری دوباره';
    retry.addEventListener('click', function () { location.reload(); });
    warning.append(message, retry); document.body.prepend(warning);
  }, 8000);
})();
