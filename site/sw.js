// سرویس‌ورکر: برنامه را برای کار آفلاین کش می‌کند.
// هر بار نسخهٔ جدید فایل‌ها را منتشر کردید، عدد VERSION را یکی بالا ببرید.
//
// نکات امنیتی نسخهٔ حساب‌محور:
//  - فقط فایل‌های «همین سایت» و فونت‌ها کش می‌شوند. درخواست‌های Supabase (احراز هویت، فاکتورها، RPC)
//    از مبدأ دیگری هستند، اصلاً از این سرویس‌ورکر عبور نمی‌کنند و هرگز کش نمی‌شوند؛ پس داده‌ی خصوصی
//    یک کاربر برای کاربر دیگر نمایش داده نمی‌شود.
//  - هر صفحه با آدرس خودش کش می‌شود (قبلاً همهٔ ناوبری‌ها روی index.html نوشته می‌شد؛ با admin.html این اشتباه می‌شد).
//  - لینک تأیید ایمیل / بازیابی رمز با #hash برمی‌گردد؛ hash در درخواست شبکه نمی‌آید و مشکلی ایجاد نمی‌کند.
const VERSION = 'v31-conflicts-filters-local-fonts';
const CACHE = 'factor-' + VERSION;
const CORE = ['./', './index.html', './manifest.webmanifest', './icon-v18-192.png', './icon-v18-512.png', './icon-v18-maskable-192.png', './icon-v18-maskable-512.png', './apple-touch-icon-v18.png', './favicon-v18-16.png', './favicon-v18-32.png', './favicon-v18.ico', './favicon.ico', './apple-touch-icon.png', './app.css', './app.js', './documents.js', './edit-history.js', './drafts.js', './startup.js', './startup.css', './responsive.js', './workspace.js', './dashboard.js', './fonts/fonts.css', './fonts/Dxxo8j6PP2D_kU2muijlE8WWMmk.woff2', './fonts/Dxxo8j6PP2D_kU2muijlGMWWMmk.woff2', './fonts/Dxxo8j6PP2D_kU2muijlHcWW.woff2', './fonts/J7acnpd8CGxBHp2VkaY6zp5yGw.woff2', './fonts/J7acnpd8CGxBHp2VkaY_zp4.woff2', './fonts/J7acnpd8CGxBHp2VkaYxzp5yGw.woff2', './fonts/J7aRnpd8CGxBHpUgtLMA7w.woff2', './fonts/J7aRnpd8CGxBHpUrtLMA7w.woff2', './fonts/J7aRnpd8CGxBHpUutLM.woff2', './fonts/LhW4MUPbN-oZdNFcBy1-DJYsEoTq5pu3QfoMC9Y.woff2', './fonts/LhW4MUPbN-oZdNFcBy1-DJYsEoTq5pu3SvoMC9Y.woff2', './fonts/LhW4MUPbN-oZdNFcBy1-DJYsEoTq5pu3T_oM.woff2', './fonts/WwkbxPW1E165rajQKDulIIcoVQ.woff2', './fonts/WwkbxPW1E165rajQKDulIIIoVeo5.woff2', './fonts/WwkbxPW1E165rajQKDulIIkoVeo5.woff2', './fonts/WwkYxPW1E165rajQKDulKDwNQNAY2e_7.woff2', './fonts/WwkYxPW1E165rajQKDulKDwNQNsY2e_7.woff2', './fonts/WwkYxPW1E165rajQKDulKDwNQNUY2Q.woff2', './fonts/zrfl0HLVx-HwTP82Yaf4Iw.woff2', './fonts/zrfl0HLVx-HwTP82Yaj4IxL0.woff2', './fonts/zrfl0HLVx-HwTP82YaL4IxL0.woff2', './fonts/zrfl0HLVx-HwTP82Yan4IxL0.woff2', './storage.js', './invoice-core.js', './cloud.js', './cloud-config.js', './license-config.js'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(CORE.map(path => new Request(new URL(path, self.registration.scope), {cache:'reload'})))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('factor-') && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // صفحه‌ها: اول شبکه، اگر آفلاین بود از کش (هر صفحه با آدرس خودش)
  if (req.mode === 'navigate') {
    if (url.origin !== location.origin) return;
    const scope = new URL(self.registration.scope);
    const main = url.pathname === scope.pathname || url.pathname === new URL('index.html', scope).pathname;
    const canonical = main ? new URL('index.html', scope).href : url.origin + url.pathname;
    e.respondWith(
      caches.open(CACHE).then(async cache => {
        try {
          const response = await fetch(req, {cache:'no-cache'});
          if (!response.ok) return await cache.match(canonical) || response;
          await cache.put(canonical, response.clone());
          return response;
        } catch (error) {
          return await cache.match(canonical) || Response.error();
        }
      })
    );
    return;
  }

  // فونت‌های گوگل: از کش نشان بده و در پس‌زمینه تازه کن
  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    e.respondWith(
      caches.open(CACHE).then((c) =>
        c.match(req).then((hit) => {
          const net = fetch(req).then((res) => { c.put(req, res.clone()); return res; }).catch(() => hit);
          return hit || net;
        })
      )
    );
    return;
  }

  // بقیهٔ فایل‌های همین سایت: اول شبکه، آفلاین از کش. (هر مبدأ دیگری، از جمله Supabase، دست‌نخورده می‌ماند.)
  if (url.origin === location.origin) {
    e.respondWith(
      caches.open(CACHE).then(async cache => {
        try {
          const response = await fetch(req, {cache:'no-cache'});
          if (!response.ok) return await cache.match(req) || response;
          await cache.put(req, response.clone());
          return response;
        } catch (error) {
          return await cache.match(req) || Response.error();
        }
      })
    );
  }
});
