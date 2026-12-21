(function () {
  'use strict';
  function create(options) {
    var timer = null;
    var suspended = false;
    function owner() { return options.owner(); }
    function read() {
      try {
        var draft = JSON.parse(InvoiceStorage.get('inv_draft') || 'null');
        var form = draft && draft.editor && draft.editor.form;
        var valid = form && typeof form.custName === 'string' && Array.isArray(form.items) &&
          form.items.every(function (item) { return item && typeof item === 'object'; }) &&
          (!form.extra || (Array.isArray(form.extra) && form.extra.every(function (item) { return item && typeof item === 'object'; })));
        return draft && owner() && draft.owner === owner() && draft.version === 1 && valid ? draft : null;
      } catch (e) { return null; }
    }
    function save() {
      clearTimeout(timer);
      if (suspended || !owner()) return false;
      var editor = options.capture();
      if (!editor || !(options.meaningful ? options.meaningful(editor) : editor.form.custName.trim() || editor.form.items.some(function (it) { return it.description; }))) {
        if (read()) InvoiceStorage.del('inv_draft');
        return false;
      }
      var persisted = InvoiceStorage.set('inv_draft', JSON.stringify({ version: 1, owner: owner(), savedAt: Date.now(), editor: editor }));
      options.status(persisted ? 'saved' : 'temporary');
      return persisted;
    }
    return {
      read: read, save: save,
      schedule: function () {
        if (suspended) return;
        save();
      },
      restore: function () {
        var draft = read();
        if (!draft) return false;
        suspended = true;
        try { options.restore(draft.editor); options.status('restored'); }
        finally { suspended = false; }
        return true;
      },
      clear: function () { clearTimeout(timer); InvoiceStorage.del('inv_draft'); },
      suspend: function (value) { suspended = value; if (value) clearTimeout(timer); }
    };
  }
  window.InvoiceDrafts = { create: create };
})();
