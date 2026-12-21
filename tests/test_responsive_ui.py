"""Check real mobile layouts without live customer data or the production API."""
import json
import os
from pathlib import Path
from playwright.sync_api import sync_playwright
import run_ui_tests as ui

ui.MOCK, ui.WEB = 8990, 8991
ui.MOCK_URL, ui.WEB_URL = 'http://127.0.0.1:8990', 'http://127.0.0.1:8991'


def verify(name, condition, detail=None):
    ui.check(name, condition, detail or '')
    assert condition, f'{name}: {detail}'


def run(browser):
    fixture = {'id':'responsive-fixture', 'custName':'نام طولانی مشتری برای بررسی نمایش روی موبایل',
               'custPhone':'09121234567', 'invNumber':'140500123', 'invDate':'1405/09/08',
               'items':[{'description':'Service-SKU-' + 'A'*96, 'qty':2, 'unitPrice':12345678,
                         'warranty':'شش ماه', 'useCustomTax':True, 'customTaxPercent':10}],
               'taxCalculationVersion':2, 'total':27160492, 'savedAt':1700000000000,
               'categories':['دسته‌بندی طولانی برای نمایش در کارت فاکتور و گزارش مشتری'], 'paidStatus':'unpaid'}
    for language in ['fa', 'en']:
        for width in [320, 360, 390, 430, 560, 768, 1024, 1440]:
            ctx, page = ui.newpage(browser, service_workers='block')
            page.set_viewport_size({'width':width,'height':844})
            ctx.add_init_script('localStorage.setItem("inv_job","general");localStorage.setItem("inv_lang",'+json.dumps(language)+');')
            page.goto(ui.WEB_URL + '/index.html', wait_until='domcontentloaded')
            page.wait_for_function('!!window.InvoiceEditor')
            page.evaluate("document.querySelectorAll('.panel.collapsed').forEach(p=>togglePanel(p.id))")
            page.evaluate("record=>{InvoiceStorage.set('inv_records',JSON.stringify([record]));InvoiceEditor.load(record);window.__cloudRefreshUI();}", fixture)
            for dark in [False, True]:
                page.evaluate('dark=>document.body.classList.toggle("dark-mode",dark)', dark)
                state = page.evaluate("""() => {
                  const width=innerWidth;
                  const nodes=[...document.querySelectorAll('body *')].filter(e=>{
                    if(e.closest('#invoiceSheet'))return false;
                    const r=e.getBoundingClientRect();
                    return r.width>0 && r.height>0 && (r.left < -2 || r.right > width+2);
                  });
                  const buttons=[...document.querySelectorAll('.action-btns .btn')].map(e=>e.getBoundingClientRect()).filter(r=>r.width>0 && r.height>0);
                  const overlap=buttons.some((a,i)=>buttons.slice(i+1).some(b=>Math.min(a.right,b.right)>Math.max(a.left,b.left)+1 && Math.min(a.bottom,b.bottom)>Math.max(a.top,b.top)+1));
                  const sheet=document.getElementById('invoiceSheet');
                  return {width,scroll:document.documentElement.scrollWidth,bad:nodes.map(e=>e.id||e.className),overlap,
                    actionPosition:getComputedStyle(document.querySelector('.sticky-actions')).position,
                    buttonMinimum:buttons.length ? Math.min(...buttons.map(r=>r.height)) : 0,
                    sheetWidth:sheet.clientWidth,sheetScroll:sheet.scrollWidth,
                    tools:[...document.querySelectorAll('.app-tools button')].filter(e=>getComputedStyle(e).display!=='none').map(e=>getComputedStyle(e).position)};
                }""")
                verify(f'{language}/{width}/{"dark" if dark else "light"}: contained form and usable actions',
                       state['scroll'] <= width+1 and not state['bad'] and not state['overlap'] and state['buttonMinimum']>=44 and
                       (width>980 or (state['actionPosition']=='static' and all(p=='static' for p in state['tools']))), state)
                verify(f'{language}/{width}/{"dark" if dark else "light"}: invoice contents remain inside the preview', state['sheetScroll']<=state['sheetWidth']+2, state)
            page.locator('#custPhone').evaluate("node=>node.scrollIntoView({block:'start'})")
            if width<=980:
                visible = page.evaluate("document.getElementById('custPhone').getBoundingClientRect().top >= document.querySelector('.app-tools').getBoundingClientRect().bottom-1")
                verify(f'{language}/{width}: focused field clears the toolbar', visible)
            if width==390 and language=='fa':
                page.evaluate("document.body.classList.remove('dark-mode')")
                page.locator('#panelCompany').screenshot(path=str(Path(__file__).parent/'mobile-company-preview.png'))
                page.locator('.sticky-actions').screenshot(path=str(Path(__file__).parent/'mobile-actions-preview.png'))
            page.evaluate("document.getElementById('shareOverlay').classList.add('open')")
            page.set_viewport_size({'width':width,'height':460})
            page.evaluate('() => new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)))')
            dialog = page.locator('#shareOverlay .lic-card').evaluate("node=>{const r=node.getBoundingClientRect();return {left:r.left,right:r.right,top:r.top,bottom:r.bottom,view:innerWidth,scroll:node.scrollHeight,client:node.clientHeight}}")
            verify(f'{language}/{width}: dialog fits a short viewport and scrolls internally', dialog['left']>=0 and dialog['right']<=width+1 and dialog['top']>=0 and dialog['bottom']<=460 and dialog['scroll']>=dialog['client'], dialog)
            verify(f'{language}/{width}: no JavaScript layout errors', not page._errors, page._errors)
            ctx.close()


def main():
    processes, site = ui.start_servers()
    (Path(site)/'cloud-config.js').write_text('window.CLOUD_CONFIG = {};', encoding='utf-8')
    try:
        with sync_playwright() as p:
            browser=p.chromium.launch(channel=os.environ.get('PLAYWRIGHT_CHANNEL') or None)
            run(browser)
            browser.close()
    finally:
        for process in processes: process.terminate()
    (Path(__file__).parent/'RESPONSIVE_RESULTS.json').write_text(json.dumps(ui.RESULTS,ensure_ascii=False,indent=2),encoding='utf-8')
    print(f'Responsive checks: {len(ui.RESULTS)} passed')


if __name__=='__main__':
    main()
