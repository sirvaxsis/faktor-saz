"""Server-number acknowledgement, multiple devices, and rendered theme contrast."""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright
import run_ui_tests as ui

ui.MOCK, ui.WEB = 9190, 9191
ui.MOCK_URL, ui.WEB_URL = 'http://127.0.0.1:9190', 'http://127.0.0.1:9191'


def check(name, condition, detail=''):
    ui.check(name,condition,detail)
    assert condition, f'{name}: {detail}'


def form(browser,email):
    ctx,page=ui.newpage(browser,service_workers='block')
    ctx.add_init_script("localStorage.setItem('inv_job','ac')")
    ui.goto_app(page)
    ui.ui_login(page,email)
    ui.wait_logged(page)
    page.wait_for_function('Cloud.numberingEnabled()')
    ui.open_editor(page)
    page.locator('#custName').fill('Server number customer')
    page.locator('.it-desc').fill('Service')
    page.locator('.it-price').fill('1000')
    return ctx,page


def run(browser):
    ui.call('/mock/enable_numbering')
    email='numbering@example.test'
    ui.api_user(email)
    a,page=form(browser,email)
    b,second=form(browser,email)
    check('N1 same provisional number on two devices',page.locator('#invNumber').input_value()==second.locator('#invNumber').input_value())
    check('N2 automatic number is read-only with explanation',page.locator('#invNumber').get_attribute('readonly') is not None and bool(page.locator('#invNumberHint').inner_text()))
    check('N3 first device saves successfully',page.evaluate('InvoiceEditor.save({force:true})'))
    check('N4 second device saves successfully',second.evaluate('InvoiceEditor.save({force:true})'))
    n1=page.locator('#invNumber').input_value()
    n2=second.locator('#invNumber').input_value()
    check('N5 editor uses distinct acknowledged server numbers',(n1,n2)==('1001','1002'))
    check('N6 preview and PDF source show the canonical number','۱۰۰۲' in second.locator('#invoiceSheet .num-n').inner_text())
    second.locator('#note').fill('Content edit')
    check('N7 content edit succeeds',second.evaluate('InvoiceEditor.save({force:true})'))
    check('N8 editing keeps the same number',second.locator('#invNumber').input_value()==n2)
    # Render every semantic state in the actual record list.
    second.evaluate("""() => {
      const current=JSON.parse(InvoiceStorage.get('inv_records'))[0];
      InvoiceStorage.set('inv_records',JSON.stringify(['paid','unpaid',''].map((status,i)=>({...current,id:'theme-fixture-'+i,paidStatus:status}))));
      window.__cloudRefreshUI();
    }""")
    for dark in [False,True]:
        second.evaluate('v=>document.body.classList.toggle("dark-mode",v)',dark)
        contrast=second.evaluate("""() => {
          const lum=color=>{
            const rgb=color.match(/[0-9.]+/g).slice(0,3).map(Number).map(v=>{v/=255;return v<=.04045?v/12.92:((v+.055)/1.055)**2.4;});
            return rgb[0]*.2126+rgb[1]*.7152+rgb[2]*.0722;
          };
          const ratio=(a,b)=>{a=lum(a);b=lum(b);return(Math.max(a,b)+.05)/(Math.min(a,b)+.05);};
          const selectors=['#saveInvoiceBtn','#printBtn','#custName','.quick-status-select.paid','.quick-status-select.unpaid','.quick-status-select.pending'];
          return selectors.map(selector=>{const style=getComputedStyle(document.querySelector(selector));return {selector,ratio:ratio(style.color,style.backgroundColor)};});
        }""")
        check(f'N9 {"dark" if dark else "light"} text contrast >= 4.5:1',all(v['ratio']>=4.5 for v in contrast),contrast)
        check(f'Primary save is distinct in {"dark" if dark else "light"} mode',second.evaluate("getComputedStyle(document.getElementById('saveInvoiceBtn')).backgroundColor!==getComputedStyle(document.getElementById('printBtn')).backgroundColor"))
        scheme=second.locator('#paidStatus').evaluate('e=>getComputedStyle(e).colorScheme')
        check(f'N10 native controls follow {"dark" if dark else "light"} theme',scheme==('dark' if dark else 'light'))
        sheet=second.locator('#invoiceSheet').evaluate('e=>({color:getComputedStyle(e).color,background:getComputedStyle(e).backgroundColor})')
        if not dark:
            light_sheet=sheet
        else:
            check('N11 app theme does not recolor the invoice',sheet==light_sheet)
        # Optional artifacts for manual visual review, outside the published repository.
        output=os.environ.get('THEME_SCREENSHOT_DIR')
        if output:
            Path(output).mkdir(parents=True,exist_ok=True)
            second.set_viewport_size({'width':1440,'height':1000})
            second.evaluate('window.scrollTo(0,0)')
            second.screenshot(path=str(Path(output)/f'theme-{"dark" if dark else "light"}.png'))
    second.set_viewport_size({'width':360,'height':800})
    check('N12 mobile theme and number hint do not overflow',second.evaluate('document.documentElement.scrollWidth<=innerWidth+1'))
    if os.environ.get('THEME_SCREENSHOT_DIR'):
        second.screenshot(path=str(Path(os.environ['THEME_SCREENSHOT_DIR'])/'theme-mobile.png'))
    check('N13 no JavaScript errors',not page._errors and not second._errors,str(page._errors+second._errors))
    second.locator('#workspaceNav [data-page="home"]').click()
    check('Workspace home is visible',second.locator('#workspaceHome').is_visible())
    expected=second.evaluate("new Intl.DateTimeFormat(document.documentElement.lang==='en'?'en-GB':'fa-IR',{weekday:'long',year:'numeric',month:'long',day:'numeric',calendar:'persian'}).format(new Date())")
    check('Live Persian date matches the device calendar',second.locator('#todayDate').inner_text()==expected)
    second.locator('#todayCalendarToggle').click()
    check('Gregorian date can be shown',second.locator('#todayGregorian').is_visible())
    second.locator('#todayCalendarToggle').click()
    check('Gregorian date can be hidden',not second.locator('#todayGregorian').is_visible())
    second.locator('#workspaceHome [data-page="settings"]').click()
    check('Settings separated from document form',second.locator('#panelDesign').is_visible() and not second.locator('#panelItems').is_visible())
    second.locator('#workspaceNav [data-page="records"]').click()
    second.locator('#recordPaymentFilter').select_option('paid')
    check('Payment filter shows only paid invoices',second.locator('#recordsList .record-card').count()==1)
    second.locator('#recordMinAmount').fill('999999999')
    check('Combined amount filter excludes smaller invoices',second.locator('#recordsList .record-card').count()==0)
    second.locator('#recordMinAmount').fill('')
    second.locator('#recordsList .record-card').first.click()
    check('Opening a record restores the editor',second.locator('#panelItems').is_visible() and not second.locator('#panelRecords').is_visible())
    second.evaluate('Cloud.pull()')
    second.locator('#workspaceNav [data-page="editor"]').click()
    for context,device in [(a,page),(b,second)]:
        context.set_offline(True)
        device.locator('#newInvoiceBtn').click(force=True)
        device.locator('#custName').fill('Offline manual customer')
        device.locator('.it-desc').fill('Offline service')
        device.locator('.it-price').fill('2000')
        check('Offline manual entry unlocked',device.locator('#invNumber').get_attribute('readonly') is None)
        device.locator('#invNumber').fill('9001')
        check('Offline document stored',device.evaluate('InvoiceEditor.save({force:true})'))
        check('Offline document is marked provisional','موقت' in device.locator('#invoiceSheet').inner_text())
    a.set_offline(False)
    page.wait_for_function("JSON.parse(InvoiceStorage.get('inv_cloud_queue')||'[]').length===0",timeout=30000)
    b.set_offline(False)
    second.wait_for_function("JSON.parse(InvoiceStorage.get('inv_cloud_queue')||'[]').length===0",timeout=30000)
    check('Conflicting offline numbers resolve to distinct final server numbers',page.locator('#invNumber').input_value()=='9001' and second.locator('#invNumber').input_value()=='9002')
    a.close();b.close()


def main():
    processes,_=ui.start_servers()
    try:
        with sync_playwright() as p:
            browser=p.chromium.launch(channel=os.environ.get('PLAYWRIGHT_CHANNEL') or None)
            run(browser)
            browser.close()
    finally:
        for process in processes:
            process.terminate()
    print(f'Numbering and theme checks: {len(ui.RESULTS)} passed')


if __name__=='__main__':
    main()
