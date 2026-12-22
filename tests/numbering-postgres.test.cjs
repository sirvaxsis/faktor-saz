// Real PostgreSQL with separate connections: includes actual lock contention.
// Set TEST_DATABASE_URL to a disposable local/CI Postgres superuser connection.
const {test}=require('node:test');
const assert=require('node:assert/strict');
const {Client}=require('pg');
const {randomUUID}=require('node:crypto');
const fs=require('node:fs');
const path=require('node:path');
const read=p=>fs.readFileSync(path.join(__dirname,p),'utf8');

test('server numbering and concurrent devices on real PostgreSQL',{skip:!process.env.TEST_DATABASE_URL},async t=>{
  const url=process.env.TEST_DATABASE_URL;
  const admin=new Client({connectionString:url}); await admin.connect();
  const database='invoice_number_test_'+process.pid;
  const clients=[];
  try{
    await admin.query(`create database ${database}`);
    const testURL=new URL(url);testURL.pathname='/'+database;
    const connect=async()=>{const c=new Client({connectionString:testURL.toString()});await c.connect();clients.push(c);return c;};
    const db=await connect();
    await db.query(`do $$ begin if not exists(select 1 from pg_roles where rolname='anon') then create role anon; end if;
      if not exists(select 1 from pg_roles where rolname='authenticated') then create role authenticated; end if; end $$;
      create schema auth;
      create table auth.users(id uuid primary key,email text,email_confirmed_at timestamptz,created_at timestamptz default now(),last_sign_in_at timestamptz);
      create function auth.uid() returns uuid language sql stable as $$ select nullif(current_setting('request.jwt.claim.sub',true),'')::uuid $$;
      grant usage on schema public,auth to authenticated,anon;`);
    for(const f of ['base-schema.sql','base-functions.sql','base-security.sql']) await db.query(read('fixtures/'+f));
    const uid=randomUUID(),other=randomUUID();
    await db.query('insert into auth.users(id,email,email_confirmed_at) values($1,$2,now()),($3,$4,now())',[uid,'number@test.local',other,'other@test.local']);
    await db.query(`update public.app_settings set value='1000'::jsonb where key in ('free_invoice_limit','rate_save_10min','rate_import_hour')`);
    await db.query(`insert into public.invoices(user_id,id,inv_number,data,rev,deleted_at) values
      ($1,'legacy-number-a','1007','{"invNumber":"1007"}',8,null),
      ($1,'legacy-number-b','۱۰۰۷','{"invNumber":"۱۰۰۷"}',3,null),
      ($1,'legacy-number-trash','1010','{"invNumber":"1010"}',2,now())`,[uid]);
    await db.query(read('../supabase/006_invoice_edit_tracking.sql'));
    const filename=fs.readdirSync(path.join(__dirname,'../supabase/migrations')).find(f=>f.endsWith('_invoice_numbering.sql'));
    const migration=read('../supabase/migrations/'+filename);await db.query(migration);
    const hardeningFile=fs.readdirSync(path.join(__dirname,'../supabase/migrations')).find(f=>f.endsWith('_security_resource_limits.sql'));
    await db.query(read('../supabase/migrations/'+hardeningFile));
    const session=async(owner=uid)=>{const c=await connect();await c.query("select set_config('request.jwt.claim.sub',$1,false)",[owner]);await c.query('set role authenticated');return c;};
    const a=await session(),b=await session(),c=await session();
    const body={invNumber:'1001',custName:'Number customer',custPhone:'0912',items:[{description:'Service',qty:1,unitPrice:1000}],total:1000,paidStatus:''};
    const rpc=async(client,id,data=body,request=randomUUID(),rev=null)=>(await client.query('select public.save_invoice($1,$2,$3,$4,null) as result',[id,data,request,rev])).rows[0].result;
    let first;
    await t.test('rate limits bound database writes under repeated requests',async()=>{
      const attempts=await db.query("select public._rate_ok($1,'test_flood',3,interval '10 minutes') as allowed from generate_series(1,100)",[uid]);
      assert.equal(attempts.rows.filter(r=>r.allowed).length,3);
      assert.equal((await db.query("select count(*)::int as n from public.rate_events where user_id=$1 and action='test_flood'",[uid])).rows[0].n,3);
      await db.query("select public._log_event($1,'rate_limited','{}') from generate_series(1,100)",[uid]);
      assert.equal((await db.query("select count(*)::int as n from public.security_events where user_id=$1 and kind='rate_limited'",[uid])).rows[0].n,1);
      await assert.rejects(a.query("select public._rate_ok($1,'test',1,interval '1 minute')",[uid]),/permission denied/);
      await assert.rejects(a.query("select public._log_event($1,'test','{}')",[uid]),/permission denied/);
    });
    await t.test('device registration rejects bursts without limiting established devices',async()=>{
      const attempts=[];
      for(let i=0;i<12;i++) attempts.push((await a.query('select public.register_device($1,$2) as r',['flood-device-'+i,'Test'])).rows[0].r);
      assert.equal(attempts.filter(r=>r.ok).length,10);
      assert.equal(attempts[10].error,'rate_limited');
      assert.equal((await a.query('select public.register_device($1,$2) as r',['flood-device-0','Test'])).rows[0].r.ok,true);
      assert.equal((await db.query('select count(*)::int as n from public.user_devices where user_id=$1',[uid])).rows[0].n,10);
    });
    await t.test('legacy duplicate numbers and revisions remain untouched',async()=>{
      const rows=(await db.query("select inv_number,rev from public.invoices where id like 'legacy-number-%' order by id")).rows;
      assert.deepEqual(rows,[{inv_number:'1007',rev:8},{inv_number:'۱۰۰۷',rev:3},{inv_number:'1010',rev:2}]);
    });
    await t.test('new number continues beyond historical numbers including trash',async()=>{
      first=await rpc(a,'first-issued-invoice');assert.equal(first.ok,true);
      assert.equal(first.record.invNumber,'1011');assert.equal(first.editMeta.count,0);
    });
    await t.test('simultaneous devices wait on the owner lock then receive different numbers',async()=>{
      await a.query('begin');await a.query('select public.get_account()');
      // Acquire through a server RPC; its successful insert remains uncommitted.
      const held=await rpc(a,'held-issued-invoice');assert.equal(held.ok,true);
      const bp=rpc(b,'parallel-invoice-b'),cp=rpc(c,'parallel-invoice-c');
      // Query actual blocking, rather than relying on arbitrary elapsed time.
      let blocked=false;
      for(let i=0;i<50;i++){
        const q=await db.query('select count(*)::int as n from pg_stat_activity where pid=any($1::int[]) and wait_event_type=$2',[[b.processID,c.processID],'Lock']);
        if(q.rows[0].n===2){blocked=true;break;}
        await new Promise(r=>setTimeout(r,20));
      }
      await a.query('commit');const parallel=await Promise.all([bp,cp]);
      assert.equal(blocked,true,'both independent connections must have waited for the owner lock');
      assert.ok(parallel.every(r=>r.ok));
      assert.equal(new Set([held,...parallel].map(r=>r.record.invNumber)).size,3);
    });
    await t.test('request retry retains its number and consumes no extra quota',async()=>{
      const id='idempotent-invoice',rid=randomUUID();const before=(await db.query('select free_used from public.profiles where id=$1',[uid])).rows[0].free_used;
      const one=await rpc(a,id,body,rid),two=await rpc(b,id,body,rid);
      assert.equal(one.record.invNumber,two.record.invNumber);
      assert.equal((await db.query('select free_used from public.profiles where id=$1',[uid])).rows[0].free_used,before+1);
    });
    await t.test('owner and proforma counters are independent',async()=>{
      const pf=await rpc(a,'first-proforma',{...body,docType:'proforma'});
      const different=await rpc(await session(other),'other-user-invoice');
      assert.equal(pf.record.invNumber,'1');assert.equal(different.record.invNumber,'1001');
    });
    await t.test('content/payment edits keep the issued number and proper edit count',async()=>{
      const changed=await rpc(a,first.id,{...first.record,note:'Updated'},randomUUID(),first.rev);
      assert.equal(changed.record.invNumber,first.record.invNumber);assert.equal(changed.editMeta.count,1);
      const paid=await rpc(a,first.id,{...changed.record,paidStatus:'paid'},randomUUID(),changed.rev);
      assert.equal(paid.editMeta.count,1);assert.equal(paid.editMeta.paymentChangeCount,1);
    });
    await t.test('failed quota save does not reserve a number',async()=>{
      const counter=(await db.query('select last_number from private.invoice_number_counters where user_id=$1 and doc_type=$2',[uid,'invoice'])).rows[0].last_number;
      await db.query('update public.profiles set free_used=1000 where id=$1',[uid]);
      assert.equal((await rpc(a,'rejected-number-invoice')).error,'quota_exceeded');
      assert.equal((await db.query('select last_number from private.invoice_number_counters where user_id=$1 and doc_type=$2',[uid,'invoice'])).rows[0].last_number,counter);
      await db.query('update public.profiles set free_used=5 where id=$1',[uid]);
    });
    await t.test('issued numbers cannot be renamed and type conversion gets a new number',async()=>{
      await assert.rejects(db.query("update public.invoices set inv_number='555' where user_id=$1 and id=$2",[uid,first.id]),e=>e.code==='P1002');
      const current=(await db.query('select data,rev from public.invoices where user_id=$1 and id=$2',[uid,first.id])).rows[0];
      const converted=await rpc(a,first.id,{...current.data,docType:'proforma'},randomUUID(),current.rev);
      assert.equal(converted.ok,true);assert.equal(converted.record.invNumber,'2');
      // Return it to invoice type: the old invoice number stays reserved.
      const back=await rpc(a,first.id,{...converted.record,docType:'invoice'},randomUUID(),converted.rev);
      assert.equal(back.ok,true);assert.notEqual(back.record.invNumber,first.record.invNumber);
      first=back;
    });
    await t.test('conflicting imports normalize digits/zeros and roll back the entire batch',async()=>{
      const result=(await a.query('select public.import_invoices($1) as result',[JSON.stringify([
        {id:'import-before-conflict',data:{...body,invNumber:'2100'}},
        {id:'import-conflict-number',data:{...body,invNumber:'۰۰۱۰۱۱'}}
      ])])).rows[0].result;
      assert.equal(result.ok,false);assert.equal(result.error,'duplicate_invoice_number');
      assert.equal((await db.query("select count(*)::int as n from public.invoices where id='import-before-conflict'")).rows[0].n,0);
      assert.equal((await db.query("select count(*)::int as n from private.invoice_number_claims where number_key='2100'")).rows[0].n,0);
    });
    await t.test('successful import advances the counter and repeated import is harmless',async()=>{
      const batch=JSON.stringify([{id:'import-unique-number',data:{...body,invNumber:'2100'}}]);
      assert.equal((await a.query('select public.import_invoices($1) as r',[batch])).rows[0].r.inserted,1);
      assert.equal((await a.query('select public.import_invoices($1) as r',[batch])).rows[0].r.inserted,0);
      assert.equal((await rpc(a,'after-import-invoice')).record.invNumber,'2101');
    });
    await t.test('purging does not release a number and private helpers stay inaccessible',async()=>{
      await a.query('select public.delete_invoice($1)',[first.id]);await a.query('select public.purge_invoice($1)',[first.id]);
      const result=(await a.query('select public.import_invoices($1) as r',[JSON.stringify([{id:'reuse-purged-number',data:{...body,invNumber:first.record.invNumber}}])])).rows[0].r;
      assert.equal(result.error,'duplicate_invoice_number');
      await assert.rejects(a.query('select * from private.invoice_number_counters'),/permission denied/);
      await assert.rejects(a.query('select private.issue_invoice_number($1,$2)',[uid,'invoice']),/permission denied/);
    });
    await t.test('migration rerun preserves counters and issued documents',async()=>{
      await db.query(migration);
      assert.equal((await rpc(a,'after-rerun-invoice')).record.invNumber,'2102');
    });
    await t.test('offline manual numbers are claimed once and collisions receive a unique server number',async()=>{
      await db.query(read('../supabase/migrations/20261222093000_offline_invoice_numbering.sql'));
      const requested={...body,invNumber:'9001',offlineNumberRequested:true};
      const requests=await Promise.all([rpc(a,'offline-a',requested),rpc(b,'offline-b',requested)]);
      assert.ok(requests.every(r=>r.ok));
      assert.deepEqual(requests.map(r=>r.record.invNumber).sort(),['9001','9002']);
      assert.ok(requests.every(r=>!('offlineNumberRequested' in r.record)));
      assert.equal((await rpc(c,'after-offline')).record.invNumber,'9003');
    });
  }finally{
    await Promise.all(clients.map(c=>c.end()));
    await admin.query(`drop database if exists ${database}`);await admin.end();
  }
});
