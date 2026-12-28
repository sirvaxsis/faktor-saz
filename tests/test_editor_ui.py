"""Editor/installation regressions against a local-only server and mock API."""
import json
import os
import sys
from pathlib import Path
from playwright.sync_api import sync_playwright
import run_ui_tests as ui

ui.MOCK, ui.WEB = 8890, 8891
ui.MOCK_URL, ui.WEB_URL = 'http://127.0.0.1:8890', 'http://127.0.0.1:8891'


def local_page(browser, **kwargs):
    ctx, page = ui.newpage(browser, **kwargs)
    page.route('**/cloud-config.js', lambda route: route.fulfill(
        content_type='application/javascript', body='window.CLOUD_CONFIG = {};'))
    ctx.add_init_script("localStorage.setItem('inv_job','ac');")
    page.goto(ui.WEB_URL + '/index.html')
    page.wait_for_function('!!window.InvoiceEditor')
    page.evaluate('window.__licOn = () => false')
    return ctx, page


def check(name, condition, detail=''):
    ui.check(name, condition, detail)
    if not condition:
        raise AssertionError(name + ': ' + str(detail))


def run(browser):
    first_context, first_page = ui.newpage(browser, service_workers='block')
    first_page.set_viewport_size({'width': 390, 'height': 844})
    first_context.add_init_script("if (!localStorage.getItem('inv_records')) localStorage.setItem('inv_records', '[]');")
    first_page.goto(ui.WEB_URL + '/index.html')
    chooser = first_page.locator('#jobOverlay')
    chooser.wait_for(state='visible')
    chooser.locator('[data-job="general"]').click()
    first_page.reload()
    first_page.wait_for_function('!!window.InvoiceEditor')
    check('Job selection is kept on reload', not chooser.is_visible() and
          first_page.evaluate("InvoiceStorage.get('inv_job')") == 'general')
    ui.open_editor(first_page)
    sheet = first_page.locator('#invoiceSheet')
    check('Invoice defaults to Classic', sheet.get_attribute('data-template') == 'classic')
    first_page.evaluate("InvoiceEditor.load({...InvoiceEditor.capture(true), id:'old-invoice', design:{template:'prime'}})")
    check('An existing invoice keeps its template', sheet.get_attribute('data-template') == 'prime')
    first_page.reload()
    first_page.wait_for_function('!!window.InvoiceEditor')
    check('Opening an old invoice does not change the default', sheet.get_attribute('data-template') == 'classic')
    first_context.close()

    ctx, page = local_page(browser)
    check('E1: extracted application initializes without JavaScript errors', not page._errors, page._errors)
    check('E2: startup is hidden for ordinary website visits', not page.locator('#appStartup').is_visible())
    check('Website opens on home',page.locator('#workspaceHome').is_visible() and not page.locator('#panelItems').is_visible())
    ui.open_editor(page)
    page.locator('#custLandline').fill('021-88776655')
    page.reload()
    page.wait_for_function("document.getElementById('custLandline').value === '021-88776655'")
    check('Landline-only draft is restored',page.locator('#custLandline').input_value()=='021-88776655')
    ui.open_editor(page)
    page.locator('#custPhone').fill('09123456789')
    page.locator('.it-price').fill('2500')
    page.reload()
    page.wait_for_function("document.getElementById('custPhone').value === '09123456789'")
    check('Partial draft restores without a customer name or item description',
          page.locator('.it-price').input_value().replace('.', '') == '2500')
    ui.open_editor(page)
    page.locator('#custName').fill('Draft customer')
    page.locator('.it-desc').fill('Draft service')
    page.locator('.it-price').fill('1000')
    page.wait_for_function("JSON.parse(InvoiceStorage.get('inv_draft') || 'null')?.editor.form.custName === 'Draft customer'")
    page.reload()
    page.wait_for_function("document.getElementById('custName').value === 'Draft customer'")
    check('E3: draft restores after reloading the browser', page.locator('.it-desc').input_value() == 'Draft service')
    ui.open_editor(page)
    page.evaluate("document.getElementById('companyName').value='Original seller'")
    page.locator('#companyLandline').fill('021-12345678')
    page.locator('#saveInvoiceBtn').click(force=True)
    page.wait_for_function("JSON.parse(InvoiceStorage.get('inv_records') || '[]').length === 1")
    page.locator('#workspaceNav [data-page="home"]').click()
    check('Financial overview displays four metrics and three charts',
          page.locator('.dashboard-card').count() == 4 and page.locator('.dashboard-chart').count() == 3)
    page.locator('#dashboardPeriod').select_option('7')
    check('Dashboard period filter persists and displays selected period',
          page.evaluate("InvoiceStorage.get('inv_dashboard_period')") == '7' and
          page.locator('#dashboardPeriod').input_value() == '7')
    page.locator('#workspaceNav [data-page="records"]').click()
    page.evaluate("document.getElementById('panelCustomerProfile').classList.remove('collapsed')")
    page.locator('#customerProfileSearch').fill('02188776655')
    check('Customer lookup supports landline digits',page.locator('.cust-profile-card').is_visible())
    check('Customer history displays purchase records and outstanding balance',
          page.locator('.cust-profile-card .record-card').count() == 1 and
          page.locator('.cust-profile-card .report-card').count() == 7)
    page.locator('#workspaceNav [data-page="editor"]').click()
    original = page.evaluate("JSON.parse(InvoiceStorage.get('inv_records'))[0]")
    check('E4: independent save records the seller snapshot without printing', original['sellerSnapshot']['fields']['companyName'] == 'Original seller')
    check('Both optional landlines saved and rendered on invoice',original['custLandline']=='021-88776655' and original['sellerSnapshot']['fields']['companyLandline']=='021-12345678' and '021-88776655' in page.locator('#invoiceSheet').inner_text() and '021-12345678' in page.locator('#invoiceSheet').inner_text())
    page.reload()
    page.wait_for_function('!!window.InvoiceEditor')
    check('E5: saved invoices do not recreate a draft on page close', page.evaluate("InvoiceStorage.get('inv_draft')") is None)
    page.evaluate("""() => {
      window.__licOn=()=>false;
      document.getElementById('companyName').value='Changed company';
      InvoiceEditor.load(JSON.parse(InvoiceStorage.get('inv_records'))[0]);
      window.__prints=0; window.print=()=>window.__prints++;
    }""")
    check('E6: reprint preserves the seller at time of issue', 'Original seller' in page.locator('#invoiceSheet').inner_text())
    check('Saved landline is restored when invoice is opened',page.locator('#custLandline').input_value()=='021-88776655')
    page.locator('#printBtn').click(force=True)
    page.wait_for_function('window.__prints === 1')
    current = page.evaluate("JSON.parse(InvoiceStorage.get('inv_records'))[0]")
    check('E7: unchanged reprint does not rewrite the stored invoice', current == original)
    page.locator('#useCurrentSellerBtn').click(force=True)
    check('E8: seller changes require an explicit action', 'Changed company' in page.locator('#invoiceSheet').inner_text())
    page.locator('#saveInvoiceBtn').click(force=True)
    page.wait_for_function("JSON.parse(InvoiceStorage.get('inv_records'))[0].sellerSnapshot.fields.companyName === 'Changed company'")

    # Make one local license decision take time, then mutate the form programmatically.
    # The saved record must still be exactly the originally submitted snapshot.
    page.locator('#newInvoiceBtn').click(force=True)
    page.locator('#custName').fill('Submitted name')
    page.locator('.it-desc').fill('Submitted item')
    page.locator('.it-price').fill('2000')
    page.evaluate("""() => {
      window.__licOn=()=>true;
      window.__licGate=()=>new Promise(resolve=>window.__resolveGate=resolve);
      window.__saveResult=null;
      InvoiceEditor.save({force:true}).then(result=>window.__saveResult=result);
    }""")
    page.wait_for_function('!!window.__resolveGate')
    check('E9: save disables editable controls during submission', page.locator('#custName').is_disabled())
    check('E10: duplicate save is refused while the first save is pending', page.evaluate('InvoiceEditor.save({force:true})') is False)
    page.evaluate("document.getElementById('custName').value='Newer unsaved name'; window.__resolveGate(true)")
    page.wait_for_function('window.__saveResult !== null')
    records = page.evaluate("JSON.parse(InvoiceStorage.get('inv_records'))")
    check('E11: slow save commits the captured snapshot, not newer form values', records[0]['custName'] == 'Submitted name')
    check('E12: newer form values remain in a recoverable draft', page.evaluate("JSON.parse(InvoiceStorage.get('inv_draft')).editor.form.custName") == 'Newer unsaved name')
    check('E13: controls are restored after save', not page.locator('#custName').is_disabled())

    legacy = {'id':'legacy-tax-document', 'invNumber':'120', 'custName':'Legacy customer', 'items':[{'description':'Service','qty':1,'unitPrice':1000}],
              'discount':'1000', 'taxPercent':'10', 'total':100, 'savedAt':1700000000000}
    page.evaluate("record => { InvoiceStorage.set('inv_records',JSON.stringify([record])); InvoiceEditor.load(record); }", legacy)
    before = page.evaluate("InvoiceStorage.get('inv_records')")
    page.locator('#printBtn').click(force=True)
    page.wait_for_timeout(100)
    check('E14: legacy tax is preserved during preview and unchanged reprint',
          '۱۰۰' in page.locator('#totalsMini .grand').inner_text() and page.evaluate("InvoiceStorage.get('inv_records')") == before)
    heading = page.locator('#panelItems > h2')
    expanded = heading.get_attribute('aria-expanded')
    heading.focus()
    page.keyboard.press('Enter')
    check('E15: panels expose and update their keyboard disclosure state', heading.get_attribute('aria-expanded') != expanded)
    page.evaluate("document.fonts.load('400 16px Vazirmatn','فاکتور فارسی')")
    check('Persian PDF font is available from the local stylesheet',
          page.evaluate("document.fonts.check('400 16px Vazirmatn','فاکتور فارسی')"))
    page.locator('#shareBtn').click(force=True)
    page.wait_for_function("!document.getElementById('downloadPdfBtn').disabled", timeout=20000)
    with page.expect_download() as download_event:
        page.locator('#downloadPdfBtn').click()
    pdf = Path(download_event.value.path()).read_bytes()
    check('E20: shared PDF still renders with the extracted stylesheet', pdf.startswith(b'%PDF-') and len(pdf) > 2000)
    page.keyboard.press('Escape')
    page.locator('#custName').fill('Discard this edit')
    page.locator('#cancelEditBtn').click(force=True)
    check('E23: cancelling an edit resets the form without changing the saved document', page.locator('#custName').input_value() == '' and page.evaluate("InvoiceStorage.get('inv_records')") == before)
    check('E24: blank invoices cannot be issued', page.evaluate('InvoiceEditor.save({force:true})') is False)
    check('E16: no editor JavaScript errors across save, restore, print and draft flows', not page._errors, page._errors)
    ctx.close()

    # Installed-app startup: inspect before the main script is allowed to arrive.
    ctx, page = ui.newpage(browser)
    page.set_viewport_size({'width':390,'height':844})
    page.route('**/cloud-config.js', lambda route: route.fulfill(content_type='application/javascript', body='window.CLOUD_CONFIG = {};'))
    ctx.add_init_script("""const nativeMatchMedia = window.matchMedia.bind(window);
      window.matchMedia = query => query === '(display-mode: standalone)' ? {matches:true} : nativeMatchMedia(query);
      localStorage.setItem('inv_job','ac');""")
    waiting = []
    page.route('**/app.js', lambda route: waiting.append(route))
    page.goto(ui.WEB_URL + '/index.html', wait_until='commit')
    page.wait_for_function("document.getElementById('appStartup') !== null")
    check('E17: installed app has a dark branded startup', page.locator('#appStartup').is_visible())
    page.wait_for_timeout(600)
    page.screenshot(path=str(Path(__file__).parent/'startup-preview.png'))
    page.wait_for_timeout(100)
    waiting[0].continue_()
    page.wait_for_function('!!window.InvoiceEditor')
    page.wait_for_function("document.getElementById('appStartup') === null")
    check('E18: startup releases the interface after initialization', page.locator('#newInvoiceBtn').is_enabled())
    check('Installed startup opens on home',page.locator('#workspaceHome').is_visible() and not page.locator('#panelItems').is_visible() and not page.locator('#panelDesign').is_visible() and not page.locator('#panelRecords').is_visible())
    page.wait_for_function('!!navigator.serviceWorker.controller')
    # A previous root URL may contain stale HTML. All main-page URLs must use
    # the current canonical index during offline startup.
    page.evaluate("""async () => {
      const key=(await caches.keys()).find(k=>k.startsWith('factor-'));
      const cache=await caches.open(key);
      await cache.put('./',new Response('<html><body>old root</body></html>',{headers:{'Content-Type':'text/html'}}));
    }""")
    page.context.set_offline(True)
    page.goto(ui.WEB_URL + '/?offline=1',wait_until='domcontentloaded')
    page.wait_for_function('!!window.InvoiceEditor')
    check('E19: new editor modules are available offline through the service worker', not page._errors, page._errors)
    check('Offline root uses the newest canonical page',page.locator('#todayDate').is_visible())
    check('Offline startup opens on home',page.locator('#workspaceHome').is_visible() and not page.locator('#panelItems').is_visible() and not page.locator('#panelDesign').is_visible() and not page.locator('#panelRecords').is_visible())
    ctx.close()

    ctx, page = ui.newpage(browser)
    page.route('**/app.js', lambda route: route.abort())
    ctx.add_init_script("const nativeMatch=window.matchMedia.bind(window); window.matchMedia=q=>q==='(display-mode: standalone)'?{matches:true}:nativeMatch(q);")
    page.goto(ui.WEB_URL + '/index.html')
    page.wait_for_function("document.getElementById('appStartup') === null", timeout=6000)
    page.wait_for_selector('#startupWarning', timeout=10000)
    check('E21: a failed script cannot trap users behind startup; retry is available', page.locator('#startupWarning button').is_visible())
    ctx.close()

    ctx, page = ui.newpage(browser, reduced_motion='reduce')
    ctx.add_init_script("const realMedia=window.matchMedia.bind(window);window.matchMedia=q=>q==='(display-mode: standalone)'?{matches:true}:realMedia(q);localStorage.setItem('inv_job','ac');")
    waiting = []
    page.route('**/app.js', lambda route: waiting.append(route))
    page.goto(ui.WEB_URL + '/index.html', wait_until='commit')
    page.wait_for_selector('.startup-brand')
    check('E22: reduced-motion preference disables the startup animation', page.locator('.startup-brand').evaluate("node=>getComputedStyle(node).animationName") == 'none')
    page.wait_for_timeout(100)
    waiting[0].continue_()
    page.wait_for_function('!!window.InvoiceEditor')
    page.wait_for_function("!document.getElementById('appStartup')")
    ctx.close()


def main():
    processes, site_dir = ui.start_servers()
    # Write the actual served config too: service-worker requests bypass page.route.
    (Path(site_dir)/'cloud-config.js').write_text('window.CLOUD_CONFIG = {};', encoding='utf-8')
    try:
        with sync_playwright() as p:
            browser = p.chromium.launch(channel=os.environ.get('PLAYWRIGHT_CHANNEL') or None)
            run(browser)
            browser.close()
    finally:
        for process in processes:
            process.terminate()
    report = Path(__file__).parent/'EDITOR_RESULTS.json'
    report.write_text(json.dumps(ui.RESULTS, ensure_ascii=False, indent=2), encoding='utf-8')
    print(f'Editor checks: {len(ui.RESULTS)} passed')


if __name__ == '__main__':
    main()

