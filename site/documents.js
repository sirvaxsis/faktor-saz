(function () {
  'use strict';
  function clone(value) { return JSON.parse(JSON.stringify(value)); }
  function seller(snapshot) {
    snapshot = snapshot || {};
    var fields = {};
    ['companyName','companyPhone','companyAddress','companyEconomicId','companyNationalId','companyPostalCode',
      'companyCardNumber','companySheba','companyBankName','companyAccountHolder'].forEach(function (key) {
      fields[key] = String(snapshot.fields && snapshot.fields[key] || '').slice(0, 2000);
    });
    var landline = String(snapshot.fields && snapshot.fields.companyLandline || '').trim().slice(0,32);
    if(landline) fields.companyLandline = landline;
    return { fields: fields, logo: InvoiceCore.safeLogo(snapshot.logo), showIds: !!snapshot.showIds };
  }
  function compactLogo(url) {
    if (!url || url.length < 90000) return Promise.resolve(url);
    return new Promise(function (resolve, reject) {
      var image = new Image();
      var timer = setTimeout(function () { reject(new Error('logo_decode')); }, 8000);
      image.onerror = function () { clearTimeout(timer); reject(new Error('logo_decode')); };
      image.onload = function () {
        clearTimeout(timer);
        try {
          var canvas = document.createElement('canvas');
          var ratio = Math.min(1, 320 / Math.max(image.naturalWidth, image.naturalHeight));
          canvas.width = Math.max(1, Math.round(image.naturalWidth * ratio));
          canvas.height = Math.max(1, Math.round(image.naturalHeight * ratio));
          canvas.getContext('2d').drawImage(image, 0, 0, canvas.width, canvas.height);
          var data = canvas.toDataURL('image/webp', .8);
          if (data.length > 120000) throw new Error('logo_too_large');
          resolve(data);
        } catch (e) { reject(e); }
      };
      image.src = url;
    });
  }
  function prepare(record) {
    var copy = clone(record);
    copy.schemaVersion = 2;
    copy.sellerSnapshot = seller(copy.sellerSnapshot);
    return compactLogo(copy.sellerSnapshot.logo).then(function (logo) {
      copy.sellerSnapshot.logo = logo;
      // Match the deployed RPC's 300 KB default without requiring a database migration.
      if (new Blob([JSON.stringify(copy)]).size > 290000) throw new Error('invoice_too_large');
      return copy;
    });
  }
  window.InvoiceDocuments = { clone: clone, seller: seller, prepare: prepare };
})();
