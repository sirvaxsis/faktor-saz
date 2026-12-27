"""Responsive stress checks: orientations, breakpoints, templates, dialogs and admin.
Uses synthetic data and a local API; never calls production services.
"""
import json
import os
import base64
import struct
import zlib
from pathlib import Path
from playwright.sync_api import sync_playwright
import run_ui_tests as ui

ui.MOCK, ui.WEB = 9290, 9291
ui.MOCK_URL, ui.WEB_URL = 'http://127.0.0.1:9290', 'http://127.0.0.1:9291'
SIZES=[(280,653),(320,568),(360,800),(390,844),(430,932),(540,720),(600,960),(768,1024),
       (820,1180),(980,720),(981,720),(1024,768),(1280,720),(1440,900),(1920,1080),(2560,1440),
       (844,390),(667,320),(568,280),(360,320)]
FAILURES=[]
COUNT=0


def verify(label,ok,detail=None):
    global COUNT
    COUNT+=1
    if not ok:
        FAILURES.append({'label':label,'detail':detail})
        print('FAIL',label,json.dumps(detail,ensure_ascii=False)[:700],flush=True)


def settle(page):
    page.evaluate('() => new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)))')


def bounds(page,selector='body'):
    return page.locator(selector).evaluate("""root=>{
      const bad=[...root.querySelectorAll('*')].filter(e=>{
        if(e.closest('#invoiceSheet,.table-scroll'))return false;
        // Firefox may retain stale rectangles for the non-rendered content of
        // closed details. Only its summary is visible and relevant to overflow.
        const closed=e.closest('details:not([open])');
        if(closed && e!==closed && !closed.querySelector('summary')?.contains(e))return false;
        const s=getComputedStyle(e),r=e.getBoundingClientRect();
        if(s.visibility==='hidden'||s.display==='none'||r.width===0||r.height===0)return false;
        return r.left < -2 || r.right > innerWidth+2;
      });
      return {scroll:document.documentElement.scrollWidth,width:innerWidth,
        bad:bad.slice(0,12).map(e=>({node:e.id||e.className,left:Math.round(e.getBoundingClientRect().left),right:Math.round(e.getBoundingClientRect().right)}))};
    }""")


def fixture():
    def chunk(kind,data):
        return struct.pack('!I',len(data))+kind+data+struct.pack('!I',zlib.crc32(kind+data)&0xffffffff)
    png=b'\x89PNG\r\n\x1a\n'+chunk(b'IHDR',struct.pack('!IIBBBBB',1,1,8,2,0,0,0))+chunk(b'IDAT',zlib.compress(b'\x00\x15\x5e\x75'))+chunk(b'IEND',b'')
    return {'id':'matrix-invoice','invNumber':'1405000123','custName':'مشتری با نام طولانی برای آزمون نمایش صحیح در اندازه‌های مختلف',
      'custPhone':'09121234567','custLandline':'021-88776655','custAddress':'Address-'+('X'*140),'invDate':'1405/09/22','paidStatus':'unpaid',
      'items':[{'description':'Service-'+('A'*100),'detail':'توضیحات تکمیلی '*12,'qty':123,'unitPrice':987654321,
        'unit':'دستگاه','warranty':'گارانتی دوازده ماهه','useCustomTax':True,'customTaxPercent':10}],
      'total':133629629532,'savedAt':1700000000000,'taxCalculationVersion':2,
      'categories':['دسته‌بندی بسیار طولانی برای نمایش در کارت‌های فاکتور و گزارش'],
      'sellerSnapshot':{'version':1,'fields':{'companyName':'نام شرکت خدماتی با عنوان طولانی برای بررسی قالب‌ها',
        'companyAddress':'خیابان و نشانی طولانی '+('بلوار نمونه '*14),'companyPhone':'09123456789','companyLandline':'021-12345678'},'logo':'data:image/png;base64,'+base64.b64encode(png).decode()}}


def main_app(browser,engine):
    for language in ['fa','en']:
        ctx,page=ui.newpage(browser,service_workers='block',reduced_motion='reduce')
        page.route('**/cloud-config.js',lambda r:r.fulfill(content_type='application/javascript',body='window.CLOUD_CONFIG={};'))
        ctx.add_init_script('localStorage.setItem("inv_job","general");localStorage.setItem("inv_lang",'+json.dumps(language)+');')
        page.goto(ui.WEB_URL+'/index.html',wait_until='domcontentloaded')
        page.wait_for_function('!!window.InvoiceEditor')
        page.evaluate("document.querySelectorAll('.panel.collapsed').forEach(p=>togglePanel(p.id))")
        page.evaluate("r=>{InvoiceStorage.set('inv_records',JSON.stringify([r]));InvoiceEditor.load(r);window.__cloudRefreshUI();}",fixture())
        page.evaluate('document.querySelectorAll("details").forEach(e=>e.open=true)')
        for width,height in SIZES:
            page.set_viewport_size({'width':width,'height':height});settle(page)
            for dark in [False,True]:
                page.evaluate('v=>document.body.classList.toggle("dark-mode",v)',dark)
                state=bounds(page)
                label=f'{engine}/{language}/{width}x{height}/{"dark" if dark else "light"}'
                verify(label+' page',state['scroll']<=width+2 and not state['bad'],state)
                sheet=page.locator('#invoiceSheet').evaluate("e=>({scroll:e.scrollWidth,client:e.clientWidth,right:e.getBoundingClientRect().right,left:e.getBoundingClientRect().left})")
                verify(label+' invoice',sheet['scroll']<=sheet['client']+2 and sheet['left']>=-2 and sheet['right']<=width+2,sheet)
                for section in ['home','records','reports','settings']:
                    page.evaluate('section=>InvoiceWorkspace.show(section,false)',section);settle(page)
                    state=bounds(page)
                    verify(label+' '+section,state['scroll']<=width+2 and not state['bad'],state)
                page.evaluate("InvoiceWorkspace.show('editor',false)");settle(page)
        # All available invoice templates at narrow mobile, tablet and desktop widths.
        templates=page.locator('#templateGrid [data-template]').evaluate_all('nodes=>nodes.map(e=>e.dataset.template)')
        page.evaluate("InvoiceWorkspace.show('settings',false)")
        for opened in [False,True]:
            page.set_viewport_size({'width':667,'height':320})
            page.evaluate('v=>document.querySelectorAll("details").forEach(e=>e.open=v)',opened);settle(page)
            state=bounds(page)
            verify(f'{engine}/{language}/old templates/{"open" if opened else "closed"}',state['scroll']<=667+2 and not state['bad'],state)
        page.evaluate("InvoiceWorkspace.show('editor',false)");settle(page)
        page.locator('[data-opt="font"] [data-value="lg"]').evaluate('e=>e.click()')
        page.locator('#showRowTotalColumn').evaluate('e=>{e.checked=true;e.dispatchEvent(new Event("change",{bubbles:true}));}')
        for width in [320,768,1024,1440]:
            page.set_viewport_size({'width':width,'height':800});settle(page)
            for template in templates:
                page.locator('#templateGrid [data-template="'+template+'"]').evaluate('e=>e.click()');settle(page)
                state=page.locator('#invoiceSheet').evaluate("e=>({scroll:e.scrollWidth,client:e.clientWidth})")
                verify(f'{engine}/{language}/{width}/template/{template}',state['scroll']<=state['client']+2,state)
                overlap=page.locator('#invoiceSheet').evaluate("""sheet=>{
                  const seller=[...sheet.querySelectorAll('.inv-brand-name,.inv-brand-sub,.inv-brand-ids')].map(e=>e.getBoundingClientRect());
                  const buyer=[...sheet.querySelectorAll('.cust-box .val,.cust-box .lbl')].map(e=>e.getBoundingClientRect());
                  return seller.some(a=>buyer.some(b=>Math.min(a.right,b.right)-Math.max(a.left,b.left)>1 && Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top)>1));
                }""")
                verify(f'{engine}/{language}/{width}/template/{template}/header separation',not overlap)
        # Printed output must retain all visible columns and full data as well.
        page.set_viewport_size({'width':718,'height':900})
        page.emulate_media(media='print');settle(page)
        for template in templates:
            page.locator('#templateGrid [data-template="'+template+'"]').evaluate('e=>e.click()');settle(page)
            state=page.locator('#invoiceSheet').evaluate('e=>({scroll:e.scrollWidth,client:e.clientWidth,columns:e.querySelectorAll("thead th").length,cells:e.querySelectorAll("tbody tr:first-child td").length})')
            verify(f'{engine}/{language}/print/{template}',state['scroll']<=state['client']+2 and state['columns']==state['cells'],state)
        page.emulate_media(media='screen');settle(page)
        page.set_viewport_size({'width':320,'height':568})
        page.locator('[data-opt="logo"] [data-value="lg"]').evaluate('e=>e.click()')
        for position in ['right','left','center']:
            page.locator('[data-opt="logoPos"] [data-value="'+position+'"]').evaluate('e=>e.click()')
            for template in templates:
                page.locator('#templateGrid [data-template="'+template+'"]').evaluate('e=>e.click()');settle(page)
                state=page.locator('#invoiceSheet').evaluate('e=>({scroll:e.scrollWidth,client:e.clientWidth})')
                verify(f'{engine}/{language}/large logo/{position}/{template}',state['scroll']<=state['client']+2,state)
        page.set_viewport_size({'width':1440,'height':900});settle(page)
        page.locator('.sheet-shadow').evaluate("e=>e.style.width='360px'")
        page.wait_for_function("document.getElementById('invoiceSheet').classList.contains('fit-scaled')")
        state=page.locator('#invoiceSheet').evaluate('e=>e.getBoundingClientRect().width')
        verify(f'{engine}/{language}/container resize without window resize',state<=361,state)
        page.locator('.sheet-shadow').evaluate("e=>e.style.width='100%'");settle(page)
        # Real built-in dialog content, including long device identifiers.
        page.evaluate("document.getElementById('licDeviceCode').textContent='DEVICE-'+('A'.repeat(80))")
        for width,height in [(280,320),(320,568),(844,280),(1024,320),(1440,900)]:
            page.set_viewport_size({'width':width,'height':height});settle(page)
            for overlay in ['shareOverlay','licenseOverlay','jobOverlay']:
                page.evaluate('id=>document.getElementById(id).classList.add("open")',overlay)
                state=page.locator('#'+overlay+' .lic-card').evaluate("e=>{const r=e.getBoundingClientRect();return {left:r.left,right:r.right,top:r.top,bottom:r.bottom,scroll:e.scrollWidth,client:e.clientWidth}}")
                verify(f'{engine}/{language}/{width}x{height}/{overlay}',state['left']>=-1 and state['right']<=width+1 and state['top']>=-1 and state['bottom']<=height+1 and state['scroll']<=state['client']+2,state)
                if width<=560:
                    fonts=page.locator('#'+overlay+' input,#'+overlay+' textarea,#'+overlay+' select').evaluate_all('nodes=>nodes.filter(e=>e.getBoundingClientRect().width>0).map(e=>parseFloat(getComputedStyle(e).fontSize))')
                    verify(f'{engine}/{language}/{width}/{overlay}/inputs avoid auto zoom',all(size>=16 for size in fonts),fonts)
                page.evaluate('id=>document.getElementById(id).classList.remove("open")',overlay)
        verify(f'{engine}/{language}/no script errors',not page._errors,page._errors)
        ctx.close()


def online_dialogs(browser,engine):
    email='long-account-'+('a'*45)+'@example.test';ui.api_user(email)
    ctx,page=ui.newpage(browser,service_workers='block')
    ctx.add_init_script("localStorage.setItem('inv_job','general')")
    ui.goto_app(page);ui.ui_login(page,email);ui.wait_logged(page)
    for language in ['fa','en']:
        if language=='en':page.locator('#langToggle').click(force=True)
        for width,height in [(280,320),(320,568),(844,280),(1024,320)]:
            page.set_viewport_size({'width':width,'height':height});settle(page)
            for action in ['openAccount','openPaywall','openMigration','openAuth']:
                page.evaluate('action=>Cloud[action]()',action)
                page.wait_for_selector('#cloudOverlay.open')
                state=page.locator('#cloudCard').evaluate("e=>{const r=e.getBoundingClientRect();return {left:r.left,right:r.right,top:r.top,bottom:r.bottom,scroll:e.scrollWidth,client:e.clientWidth}}")
                verify(f'{engine}/{language}/{width}x{height}/cloud/{action}',state['left']>=-1 and state['right']<=width+1 and state['top']>=-1 and state['bottom']<=height+1 and state['scroll']<=state['client']+2,state)
                if width<=560:
                    fonts=page.locator('#cloudCard input').evaluate_all('nodes=>nodes.filter(e=>e.getBoundingClientRect().width>0).map(e=>parseFloat(getComputedStyle(e).fontSize))')
                    verify(f'{engine}/{language}/{width}/cloud/{action}/inputs avoid auto zoom',all(size>=16 for size in fonts),fonts)
                page.evaluate("document.getElementById('cloudOverlay').classList.remove('open')")
    verify(f'{engine}/online/no script errors',not page._errors,page._errors)
    ctx.close()


def keyboard(browser,engine):
    ctx,page=ui.newpage(browser,service_workers='block',has_touch=True,device_scale_factor=3,is_mobile=engine!='firefox')
    page.set_viewport_size({'width':390,'height':844})
    page.route('**/cloud-config.js',lambda r:r.fulfill(content_type='application/javascript',body='window.CLOUD_CONFIG={};'))
    ctx.add_init_script("""localStorage.setItem('inv_job','general');
      window.__testViewport=Object.assign(new EventTarget(),{height:844,width:390,offsetTop:0,scale:1});
      Object.defineProperty(window,'visualViewport',{configurable:true,value:window.__testViewport});""")
    page.goto(ui.WEB_URL+'/index.html');page.wait_for_function('!!window.InvoiceEditor')
    page.evaluate("document.getElementById('shareOverlay').classList.add('open');document.getElementById('shareNumber').focus()")
    page.evaluate("Object.assign(__testViewport,{height:300,offsetTop:50});__testViewport.dispatchEvent(new Event('resize'))")
    settle(page)
    state=page.locator('#shareOverlay .lic-card').evaluate('e=>{const r=e.getBoundingClientRect();return {top:r.top,bottom:r.bottom,scroll:e.scrollHeight,client:e.clientHeight}}')
    verify(f'{engine}/keyboard/visible dialog',state['top']>=50 and state['bottom']<=350 and state['scroll']>=state['client'],state)
    verify(f'{engine}/keyboard/toolbar releases screen',page.evaluate('document.documentElement.classList.contains("keyboard-open") && getComputedStyle(document.querySelector(".app-tools")).position==="static"'))
    page.evaluate("document.activeElement.blur();Object.assign(__testViewport,{height:844,offsetTop:0});__testViewport.dispatchEvent(new Event('resize'))");settle(page)
    verify(f'{engine}/keyboard/closing restores viewport',not page.evaluate('document.documentElement.classList.contains("keyboard-open")'))
    page.evaluate("Object.assign(__testViewport,{height:422,offsetTop:200,scale:2});__testViewport.dispatchEvent(new Event('resize'))");settle(page)
    verify(f'{engine}/pinch zoom preserved',page.evaluate('parseFloat(document.documentElement.style.getPropertyValue("--visible-height"))===innerHeight && document.documentElement.style.getPropertyValue("--visible-top")==="0px"'))
    page.evaluate("Object.defineProperty(window,'visualViewport',{value:null});window.dispatchEvent(new Event('resize'))");settle(page)
    verify(f'{engine}/visual viewport unavailable fallback',page.evaluate('parseFloat(document.documentElement.style.getPropertyValue("--visible-height"))===innerHeight'))
    page.evaluate("for(const [k,v] of Object.entries({top:44,bottom:34,left:44,right:0}))document.documentElement.style.setProperty('--safe-'+k,v+'px')")
    settle(page)
    state=page.locator('#shareOverlay .lic-card').evaluate('e=>{const r=e.getBoundingClientRect();return {left:r.left,top:r.top,bottom:r.bottom}}')
    verify(f'{engine}/notch safe area',state['left']>=44 and state['top']>=44 and state['bottom']<=810,state)
    page.evaluate("document.getElementById('shareOverlay').classList.remove('open');InvoiceWorkspace.show('home',false)");settle(page)
    state=page.evaluate("() => ({nav:document.getElementById('workspaceNav').getBoundingClientRect().height,padding:parseFloat(getComputedStyle(document.body).paddingBottom),font:parseFloat(getComputedStyle(document.getElementById('dashboardPeriod')).fontSize),home:document.querySelector('.workspace-home .workspace-grid').getBoundingClientRect().left})")
    verify(f'{engine}/safe-area navigation does not cover content',state['padding']>=state['nav'] and state['home']>=44,state)
    verify(f'{engine}/financial filter avoids input auto zoom',state['font']>=16,state)
    page.evaluate("document.getElementById('editConflict').hidden=false;InvoiceWorkspace.show('settings',false)")
    verify(f'{engine}/conflict notice remains in invoice workspace',not page.locator('#editConflict').is_visible())
    page.evaluate("InvoiceWorkspace.show('editor',false)")
    verify(f'{engine}/conflict notice remains visible for invoice',page.locator('#editConflict').is_visible())
    verify(f'{engine}/keyboard/no script errors',not page._errors,page._errors)
    ctx.close()


def desktop_preview(browser,engine):
    ctx,page=ui.newpage(browser,service_workers='block')
    page.route('**/cloud-config.js',lambda r:r.fulfill(content_type='application/javascript',body='window.CLOUD_CONFIG={};'))
    ctx.add_init_script("localStorage.setItem('inv_job','general')")
    page.set_viewport_size({'width':1366,'height':768})
    page.goto(ui.WEB_URL+'/index.html');page.wait_for_function('!!window.InvoiceEditor')
    page.evaluate("document.querySelectorAll('.panel.collapsed').forEach(p=>togglePanel(p.id))")
    ui.open_editor(page)
    for width,height in [(1024,600),(1366,768),(1920,1080)]:
        page.set_viewport_size({'width':width,'height':height})
        page.evaluate("window.scrollTo(0,document.documentElement.scrollHeight)")
        settle(page)
        state=page.locator('.preview-col').evaluate("e=>{const r=e.getBoundingClientRect();return {position:getComputedStyle(e).position,top:r.top,bottom:r.bottom,scrollY:window.scrollY,height:innerHeight}}")
        verify(f'{engine}/desktop/{width}x{height}/sticky preview',state['position']=='sticky' and state['scrollY']>100 and state['top']>=0 and state['bottom']<=height+1,state)
    page.set_viewport_size({'width':1366,'height':600});settle(page)
    scroll=page.locator('.preview-col').evaluate("e=>{const before=window.scrollY;e.scrollTop=e.scrollHeight;return {internal:e.scrollTop,documentBefore:before,documentAfter:window.scrollY}}")
    verify(f'{engine}/long preview scrolls separately',scroll['internal']>0 and scroll['documentBefore']==scroll['documentAfter'],scroll)
    page.set_viewport_size({'width':390,'height':844});settle(page)
    verify(f'{engine}/mobile preview uses normal flow',page.locator('.preview-col').evaluate("e=>getComputedStyle(e).position")== 'static')
    page.emulate_media(media='print')
    verify(f'{engine}/print preview is unrestricted',page.locator('.preview-col').evaluate("e=>getComputedStyle(e).position==='static' && getComputedStyle(e).maxHeight==='none'"))
    ctx.close()


def mobile_pdf(browser,engine):
    ctx,page=ui.newpage(browser,service_workers='block',has_touch=True,device_scale_factor=3,is_mobile=engine!='firefox')
    page.route('**/cloud-config.js',lambda r:r.fulfill(content_type='application/javascript',body='window.CLOUD_CONFIG={};'))
    ctx.add_init_script('''localStorage.setItem("inv_job","general");
      Object.defineProperty(navigator,"canShare",{value:()=>true});
      Object.defineProperty(navigator,"share",{value:async data=>{window.__sharedFile=data.files[0];}});''')
    page.set_viewport_size({'width':390,'height':844})
    page.goto(ui.WEB_URL+'/index.html');page.wait_for_function('!!window.InvoiceEditor')
    ui.open_editor(page)
    page.evaluate("window.__licOn=()=>false")
    page.locator('#custName').fill('محمد رضایی')
    page.locator('#custLandline').fill('021-88776655')
    page.locator('#companyLandline').fill('021-12345678')
    page.locator('.it-desc').fill('خدمات و تعمیرات تجهیزات')
    page.locator('.it-price').fill('12345678')
    for width,height,face,tface in [(390,844,'vazir','same'),(844,390,'naskh','nastaliq')]:
        page.set_viewport_size({'width':width,'height':height})
        page.evaluate("d=>window.__invSetDesign({...window.__invDesign(),face:d[0],tface:d[1]})",[face,tface])
        page.locator('#shareBtn').click(force=True)
        page.wait_for_function("!document.getElementById('sharePdfBtn').disabled",timeout=30000)
        page.locator('#sharePdfBtn').click()
        page.wait_for_function('!!window.__sharedFile')
        payload=page.evaluate("async ()=>{const f=window.__sharedFile;return {type:f.type,bytes:Array.from(new Uint8Array(await f.arrayBuffer()))}}")
        with page.expect_download() as download: page.locator('#downloadPdfBtn').click()
        pdf=Path(download.value.path()).read_bytes()
        verify(f'{engine}/mobile PDF/{width}x{height}/{face}/{tface}',payload['type']=='application/pdf' and pdf==bytes(payload['bytes']) and pdf.startswith(b'%PDF-') and len(pdf)>2000)
        page.keyboard.press('Escape')
    verify(f'{engine}/mobile PDF/no script errors',not page._errors,page._errors)
    ctx.close()


def admin(browser,engine):
    ctx,page=ui.newpage(browser,service_workers='block')
    # Exercise the actual admin renderer with synthetic accounts, payments and logs.
    body="""window.CloudClient={enabled:true,session:()=>({user:{email:'admin@example.test'}}),errText:()=>'',on:()=>{},
      select:()=>Promise.resolve([{id:'pack',title:'بستهٔ فاکتور',price_text:'۱۰۰۰۰۰ تومان'}]),
      rpc:(name)=>Promise.resolve(name==='is_admin'?true:name==='admin_find_user'?[{id:'sample-user',email:'very-long-'+('x'.repeat(80))+'@example.test',created_at:'2026-01-01',email_confirmed:true}]:{
      user:{id:'11111111-1111-4111-8111-111111111111',email:'very-long-'+('x'.repeat(80))+'@example.test',created_at:'2026-01-01'},
      profile:{},state:{free_used:1,free_limit:5,pack_left:0},invoice_counts:{active:1,imported:0,trash:0},
      entitlements:[{id:'pack',kind:'pack',status:'active',plan_id:'pack',invoices_remaining:12345,invoices_total:12345}],
      payments:[{id:'pay',created_at:'2026-01-01',plan_id:'pack',amount_text:'۱۰۰۰۰۰ تومان',channel:'card',receipt_ref:'RECEIPT-'+('A'.repeat(120)),status:'pending'}],
      quota_events:[{created_at:'2026-01-01',op:'consume_free',invoice_id:'invoice-'+('A'.repeat(80))}],
      security_events:[{created_at:'2026-01-01',kind:'example',details:{text:'A'.repeat(160)}}],
      audit:[{created_at:'2026-01-01',action:'example',details:{text:'A'.repeat(160)},reason:'دلیل عملیات آزمایشی'}]})};"""
    page.route('**/cloud.js',lambda r:r.fulfill(content_type='application/javascript',body=body))
    page.goto(ui.WEB_URL+'/admin.html');page.wait_for_selector('#app',state='visible')
    page.locator('#q').fill('sample');page.locator('#findBtn').click();page.locator('[data-open]').click()
    page.wait_for_selector('#payBtn')
    for width,height in SIZES:
        page.set_viewport_size({'width':width,'height':height});settle(page)
        state=bounds(page)
        verify(f'{engine}/admin/{width}x{height}',state['scroll']<=width+2 and not state['bad'],state)
        if width==280:
            state=page.locator('.table-scroll').first.evaluate('e=>{e.scrollLeft=-e.scrollWidth;return {scrollable:Math.abs(e.scrollLeft)>0,tab:e.tabIndex,label:e.getAttribute("aria-label")}}')
            verify(f'{engine}/admin/table accessible and scrollable',state['scrollable'] and state['tab']==0 and bool(state['label']),state)
    verify(f'{engine}/admin/no script errors',not page._errors,page._errors)
    ctx.close()


def main():
    processes,_=ui.start_servers()
    try:
        with sync_playwright() as p:
            engines=os.environ.get('LAYOUT_ENGINES','chromium').split(',')
            for engine in engines:
                browser=getattr(p,engine).launch(**({'channel':os.environ.get('PLAYWRIGHT_CHANNEL')} if engine=='chromium' and os.environ.get('PLAYWRIGHT_CHANNEL') else {}))
                main_app(browser,engine);online_dialogs(browser,engine);keyboard(browser,engine);desktop_preview(browser,engine);mobile_pdf(browser,engine);admin(browser,engine)
                browser.close()
    finally:
        for process in processes:process.terminate()
    report=Path(os.environ.get('LAYOUT_REPORT_DIR',Path(__file__).parent))/'LAYOUT_MATRIX_RESULTS.json'
    report.parent.mkdir(parents=True,exist_ok=True)
    report.write_text(json.dumps({'checks':COUNT,'failures':FAILURES},ensure_ascii=False,indent=2),encoding='utf-8')
    print(f'Layout matrix: {COUNT-len(FAILURES)}/{COUNT} passed; {len(FAILURES)} failed')
    assert not FAILURES, f'{len(FAILURES)} layout checks failed'


if __name__=='__main__':main()
