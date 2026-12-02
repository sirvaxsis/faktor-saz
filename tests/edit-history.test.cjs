const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const context = {window:{},Intl,Date};
vm.createContext(context);
vm.runInContext(fs.readFileSync(path.join(__dirname,'../site/edit-history.js'),'utf8'),context);
const history = context.window.InvoiceHistory;
const first = {id:'invoice-a',custName:'Customer',items:[{description:'Service',qty:1,unitPrice:1000}],total:1000,paidStatus:'',savedAt:1700000000000};

test('initial issue starts at zero; only successful changed content increases the count', () => {
  const record={...first}; record.editMeta=history.next(null,record,1700000000000);
  assert.equal(record.editMeta.count,0);
  const changed={...record,note:'Updated'}; changed.editMeta=history.next(record,changed,1700000010000);
  assert.equal(changed.editMeta.count,1);
  assert.equal(changed.editMeta.lastEditedAt,new Date(1700000010000).toISOString());
  assert.equal(history.next(changed,{...changed,updatedAt:12345},1700000020000).count,1);
});

test('payment changes and reminders do not count as content edits', () => {
  const record={...first,editMeta:history.next(null,first,1700000000000)};
  const paid={...record,paidStatus:'paid',paidAt:123,nextServiceTs:456};
  const meta=history.next(record,paid,1700000010000);
  assert.equal(meta.count,0); assert.equal(meta.paymentChangeCount,1);
  assert.equal(history.next({...paid,editMeta:meta},{...paid,paidAt:789},1700000020000).paymentChangeCount,1);
});

test('legacy history is marked as a partial baseline without guessing rev minus one', () => {
  const legacy={...first,_rev:90};
  const meta=history.next(legacy,{...legacy,note:'First tracked edit'},1700000010000);
  assert.equal(meta.baseline,'existing'); assert.equal(meta.count,1);
  assert.match(history.render({...legacy,editMeta:meta},{en:true}),/Counting since/);
  assert.equal(history.read(legacy,false,false),null);
});

test('online UI never treats client-only history as server-authoritative', () => {
  const local={...first,editMeta:history.next(null,first,1700000000000)};
  assert.equal(history.read(local,true,true),null);
  const server={...local,editMeta:{...local.editMeta,source:'server'}};
  assert.ok(history.read(server,true,true));
  assert.equal(history.read(server,true,false),null);
  assert.equal(history.printed(server,{online:true,available:false}), '');
});

test('field ordering and technical schema/revision changes are not edits', () => {
  assert.equal(history.content({a:1,items:[{qty:1,description:'x'}],schemaVersion:1}),history.content({items:[{description:'x',qty:1}],a:1,schemaVersion:2,_rev:4}));
});
