(function () {
  'use strict';
  var ignored = ['id','savedAt','updatedAt','_rev','deletedAt','editMeta','paidStatus','paidAt',
    'nextServiceDate','nextServiceTs','serviceReminderEnabled','serviceReminderMonths','brandFree',
    'schemaVersion','taxCalculationVersion'];
  function stable(value) {
    if (Array.isArray(value)) return value.map(stable);
    if (value && typeof value === 'object') {
      var result = {};
      Object.keys(value).sort().forEach(function (key) { result[key] = stable(value[key]); });
      return result;
    }
    return value;
  }
  function content(record) {
    var copy = Object.assign({}, record || {});
    ignored.forEach(function (key) { delete copy[key]; });
    return JSON.stringify(stable(copy));
  }
  function valid(meta) {
    return !!(meta && meta.version === 1 && Number.isSafeInteger(meta.count) && meta.count >= 0 &&
      ['local','server'].indexOf(meta.source) !== -1 && ['new','existing','import'].indexOf(meta.baseline) !== -1 &&
      meta.trackingStartedAt && Number.isFinite(new Date(meta.trackingStartedAt).getTime()));
  }
  function next(previous, record, now) {
    var at = new Date(now === undefined ? Date.now() : now).toISOString();
    var meta = previous && valid(previous.editMeta) ? Object.assign({}, previous.editMeta) : {
      version:1, source:'local', baseline:previous ? 'existing' : 'new', count:0,
      issuedAt:new Date(record.savedAt || now || Date.now()).toISOString(), trackingStartedAt:at,
      lastEditedAt:null, paymentChangeCount:0, lastPaymentChangedAt:null
    };
    meta.source = 'local';
    if (previous && content(previous) !== content(record)) { meta.count++; meta.lastEditedAt = at; }
    if (previous && String(previous.paidStatus || '') !== String(record.paidStatus || '')) {
      meta.paymentChangeCount = (Number(meta.paymentChangeCount) || 0) + 1;
      meta.lastPaymentChangedAt = at;
    }
    return meta;
  }
  function read(record, online, available) {
    var meta = record && record.editMeta;
    if (!valid(meta)) return null;
    if (online && (!available || meta.source !== 'server')) return null;
    return meta;
  }
  function esc(value) {
    return String(value == null ? '' : value).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
  }
  function date(value, en) {
    if (!value) return '—';
    try { return new Intl.DateTimeFormat(en ? 'en-GB' : 'fa-IR', {dateStyle:'short',timeStyle:'short'}).format(new Date(value)); }
    catch (error) { return '—'; }
  }
  function render(record, options) {
    options = options || {};
    var en = !!options.en, meta = read(record, options.online, options.available);
    var label = function (fa, english) { return en ? english : fa; };
    var issued = meta ? meta.issuedAt : record && record.savedAt;
    var count = meta ? new Intl.NumberFormat(en ? 'en-GB' : 'fa-IR').format(meta.count) : '—';
    var last = meta ? date(meta.lastEditedAt, en) : '—';
    var history = '<span>' + label('ثبت اولیه: ', 'Created: ') + esc(date(issued, en)) + '</span>' +
      '<span>' + label('آخرین ویرایش: ', 'Last edit: ') + esc(last) + '</span>' +
      '<span>' + label('تعداد ویرایش: ', 'Edits: ') + esc(count) + '</span>';
    if (!meta) history += '<span class="edit-history-note">' + label('سابقه ویرایش هنوز در دسترس نیست.', 'Edit tracking is not available yet.') + '</span>';
    else if (meta.baseline !== 'new') history += '<span class="edit-history-note">' + label('شمارش از ', 'Counting since ') + esc(date(meta.trackingStartedAt, en)) + '</span>';
    if (meta && options.details && meta.paymentChangeCount) history += '<span class="edit-history-note">' +
      label('تغییر وضعیت پرداخت: ', 'Payment status changes: ') + esc(meta.paymentChangeCount) + ' · ' + esc(date(meta.lastPaymentChangedAt, en)) + '</span>';
    return history;
  }
  function printed(record, options) {
    if (!record || !read(record, options.online, options.available)) return '';
    return '<div class="inv-edit-history">' + render(record, options) + '</div>';
  }
  window.InvoiceHistory = { content:content, valid:valid, next:next, read:read, render:render, printed:printed };
})();
