const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {PGlite} = require('@electric-sql/pglite');
const {randomUUID} = require('node:crypto');
const read = file => fs.readFileSync(path.join(__dirname, file), 'utf8');

test('edit history migration on isolated PostgreSQL', async t => {
  const db = new PGlite();
  const uid = '11111111-1111-4111-8111-111111111111';
  const other = '22222222-2222-4222-8222-222222222222';
  try {
    await db.exec(`create role anon; create role authenticated;
      create schema auth;
      create table auth.users(id uuid primary key,email text,email_confirmed_at timestamptz,created_at timestamptz default now(),last_sign_in_at timestamptz);
      create function auth.uid() returns uuid language sql stable as $$ select nullif(current_setting('request.jwt.claim.sub',true),'')::uuid $$;
      grant usage on schema public,auth to authenticated,anon;`);
    for (const file of ['base-schema.sql','base-functions.sql','base-security.sql']) await db.exec(read('fixtures/'+file));
    await db.query('insert into auth.users(id,email,email_confirmed_at) values ($1,$2,now()),($3,$4,now())', [uid,'history@test.local',other,'other@test.local']);
    await db.query("insert into public.invoices(user_id,id,data,rev) values($1,'existing-invoice',$2,11)",[uid,{id:'existing-invoice',items:[],custName:'Existing'}]);
    const migration = read('../supabase/006_invoice_edit_tracking.sql');
    await db.exec(migration);
    const rpc = async (id,data,request=randomUUID(),rev=null) => {
      await db.exec('reset role');
      await db.query("select set_config('request.jwt.claim.sub',$1,false)",[uid]);
      await db.exec('set role authenticated');
      return (await db.query('select public.save_invoice($1,$2,$3,$4,null) as result',[id,data,request,rev])).rows[0].result;
    };
    const record = {id:'tracked-invoice',invNumber:'10',custName:'Customer',items:[{description:'Service',qty:1,unitPrice:1000}],total:1000,paidStatus:'',updatedAt:1};
    let response, firstEditRequest, firstEditRevision;
    await t.test('legacy records start at zero without inventing their earlier edit count',async () => {
      const meta=(await db.query("select data->'editMeta' as meta from public.invoices where id='existing-invoice'")).rows[0].meta;
      assert.equal(meta.count,0); assert.equal(meta.baseline,'existing'); assert.equal(meta.lastEditedAt,null);
    });
    await t.test('creation is not counted as an edit and forged counters are overwritten',async () => {
      response=await rpc(record.id,{...record,editMeta:{count:800,source:'server'}});
      assert.equal(response.ok,true); assert.equal(response.editMeta.count,0); assert.equal(response.editMeta.baseline,'new');
      assert.equal(response.record.editMeta.count,0);
    });
    await t.test('a content edit increments once and a retry is idempotent',async () => {
      const req=firstEditRequest=randomUUID(), data={...record,note:'Changed'};
      response=await rpc(record.id,data,req,response.rev);
      firstEditRevision=response.rev;
      assert.equal(response.editMeta.count,1); assert.ok(response.editMeta.lastEditedAt);
      const repeated=await rpc(record.id,data,req,1);
      assert.equal(repeated.ok,true); assert.equal(repeated.editMeta.count,1); assert.equal(repeated.rev,response.rev);
    });
    await t.test('identical content with a new request and timestamp does not count again',async () => {
      response=await rpc(record.id,{...record,note:'Changed',updatedAt:99999},randomUUID(),response.rev);
      assert.equal(response.ok,true); assert.equal(response.editMeta.count,1);
    });
    await t.test('payment changes have a separate counter',async () => {
      response=await rpc(record.id,{...record,note:'Changed',paidStatus:'paid',paidAt:123},randomUUID(),response.rev);
      assert.equal(response.editMeta.count,1); assert.equal(response.editMeta.paymentChangeCount,1);
      assert.ok(response.editMeta.lastPaymentChangedAt);
    });
    await t.test('late retry returns current canonical content with its matching revision',async () => {
      const repeated=await rpc(record.id,{...record,note:'Changed'},firstEditRequest,1);
      assert.equal(repeated.request_rev,firstEditRevision);
      assert.equal(repeated.rev,response.rev);
      assert.equal(repeated.record.paidStatus,'paid');
      assert.equal(repeated.editMeta.count,1);
    });
    await t.test('request reuse and rejected stale edits cannot alter counters',async () => {
      const reused=await rpc(record.id,{...record,note:'Forged'},firstEditRequest,1);
      assert.equal(reused.ok,false); assert.equal(reused.error,'request_reuse');
      const stale=await rpc(record.id,{...record,note:'Stale'},randomUUID(),1);
      assert.equal(stale.ok,false); assert.equal(stale.error,'stale_revision');
      const meta=(await db.query('select data from public.invoices where id=$1',[record.id])).rows[0].data.editMeta;
      assert.equal(meta.count,1); assert.equal(meta.paymentChangeCount,1);
    });
    await t.test('trash and restore revisions do not increase content edits',async () => {
      await db.query("select public.delete_invoice($1)",[record.id]);
      await db.query("select public.restore_invoice($1)",[record.id]);
      const row=(await db.query("select data from public.invoices where id=$1",[record.id])).rows[0];
      assert.equal(row.data.editMeta.count,1);
    });
    await t.test('other users cannot read tracking data and internal RPCs remain forbidden',async () => {
      await db.exec('reset role');
      await db.query("select set_config('request.jwt.claim.sub',$1,false)",[other]);
      await db.exec('set role authenticated');
      assert.equal((await db.query('select data from public.invoices')).rows.length,0);
      await assert.rejects(db.query('select * from public.invoice_edit_requests'),/permission denied/);
      await assert.rejects(db.query('select public._save_invoice_before_edit_tracking($1,$2,$3,null,null)',[record.id,record,randomUUID()]),/permission denied/);
    });
    await t.test('reapplying the migration preserves counters',async () => {
      await db.exec('reset role');
      await db.exec(migration);
      const row=(await db.query("select data from public.invoices where id=$1",[record.id])).rows[0];
      assert.equal(row.data.editMeta.count,1); assert.equal(row.data.editMeta.paymentChangeCount,1);
    });
  } finally { await db.close(); }
});
