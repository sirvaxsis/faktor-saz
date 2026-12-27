"""Edit metadata browser integration; SQL behavior is verified separately in PGlite."""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright
import run_ui_tests as ui

ui.MOCK, ui.WEB = 9090, 9091
ui.MOCK_URL, ui.WEB_URL = 'http://127.0.0.1:9090', 'http://127.0.0.1:9091'


def record(page):
    return page.evaluate("JSON.parse(InvoiceStorage.get('inv_records'))[0]")


def check(name, condition):
    ui.check(name, condition)
    assert condition, name


def save(page):
    assert page.evaluate('InvoiceEditor.save({force:true})'), 'save must succeed'


def fill(page):
    ui.open_editor(page)
    page.locator('#custName').fill('History customer')
    page.locator('.it-desc').fill('History service')
    page.locator('.it-price').fill('1000')


def run(browser):
    ctx, page = ui.newpage(browser)
    page.route('**/cloud-config.js', lambda r: r.fulfill(content_type='application/javascript', body='window.CLOUD_CONFIG={};'))
    ctx.add_init_script("localStorage.setItem('inv_job','ac')")
    page.goto(ui.WEB_URL+'/index.html')
    page.wait_for_function('!!window.InvoiceEditor')
    page.evaluate('window.__licOn=()=>false')
    fill(page)
    save(page)
    check('H1 local creation starts at zero', record(page)['editMeta']['count'] == 0)
    check('H2 editor shows metadata and PDF defaults off', page.locator('#invoiceHistory').is_visible() and page.locator('.inv-edit-history').count() == 0)
    page.locator('#note').fill('Changed note')
    save(page)
    meta = record(page)['editMeta']
    check('H3 local content edit has count and timestamp', meta['count'] == 1 and bool(meta['lastEditedAt']))
    save(page)
    check('H4 forced unchanged save leaves count unchanged', record(page)['editMeta']['count'] == 1)
    page.locator('#showEditHistory').check(force=True)
    check('H5 optional PDF footer shows the saved history', page.locator('.inv-edit-history').count() == 1 and record(page)['editMeta']['count'] == 1)
    page.evaluate('() => {window.__prints=0; window.print=()=>window.__prints++;}')
    page.evaluate("document.getElementById('printBtn').click()")
    page.wait_for_function('window.__prints===1')
    check('H6 printing does not increment', record(page)['editMeta']['count'] == 1)
    page.locator('#note').fill('Rejected change')
    page.evaluate('window.__licOn=()=>true; window.__licIsUnlimited=async()=>true; window.__licGate=async()=>false')
    check('H7 rejected save leaves metadata unchanged', not page.evaluate('InvoiceEditor.save({force:true})') and record(page)['editMeta'] == meta)
    page.set_viewport_size({'width':320,'height':740})
    check('H8 long history fits narrow mobile editor', page.locator('#invoiceHistory').evaluate('e=>e.scrollWidth<=e.clientWidth+1'))
    check('H9 no JavaScript errors in local mode', not page._errors)
    ctx.close()

    email = 'history@example.test'
    ui.call('/auth/v1/signup','POST',{'email':email,'password':'password123'})
    ui.call('/mock/confirm?email='+email)
    ctx, page = ui.newpage(browser)
    ctx.add_init_script("localStorage.setItem('inv_job','ac')")
    ui.goto_app(page)
    ui.ui_login(page,email)
    ui.wait_logged(page)
    page.wait_for_function('Cloud.editTrackingEnabled()')
    fill(page)
    save(page)
    check('H10 online creation uses canonical server metadata', record(page)['editMeta']['source']=='server' and record(page)['editMeta']['count']==0)
    page.locator('#note').fill('Online changed note')
    ui.call('/mock/fail_next_response')
    save(page)
    check('H11 lost edit response retries without double count', record(page)['editMeta']['count']==1)
    original = record(page)
    second, other = ui.newpage(browser)
    second.add_init_script("localStorage.setItem('inv_job','ac')")
    ui.goto_app(other)
    ui.ui_login(other,email)
    ui.wait_logged(other)
    other.wait_for_function("JSON.parse(InvoiceStorage.get('inv_records')||'[]').length===1")
    check('H12 second device receives identical edit metadata', record(other)['editMeta']==original['editMeta'])
    other.evaluate("InvoiceEditor.load(JSON.parse(InvoiceStorage.get('inv_records'))[0])")
    check('H13 second device displays history', other.locator('#invoiceHistory').is_visible())
    # Exercise the normal form's payment status path while preserving document content.
    page.locator('#paidStatus').select_option('paid', force=True)
    save(page)
    check('H14 payment is tracked separately', record(page)['editMeta']['count']==1 and record(page)['editMeta']['paymentChangeCount']==1)
    check('H15 online screens have no JavaScript errors', not page._errors and not other._errors)
    second.close()
    ctx.close()


def main():
    processes, _ = ui.start_servers()
    try:
        with sync_playwright() as p:
            browser = p.chromium.launch(channel=os.environ.get('PLAYWRIGHT_CHANNEL') or None)
            run(browser)
            browser.close()
    finally:
        for process in processes:
            process.terminate()
    print(f'Edit history checks: {len(ui.RESULTS)} passed')


if __name__ == '__main__':
    main()

