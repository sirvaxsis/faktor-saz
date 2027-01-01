(function () {
  'use strict';
  const groups = {
    home: [], editor: ['panelCompany','panelInvoiceInfo','panelCustomer','panelItems','panelMoney'],
    records: ['panelRecords','panelTrash','panelCustomerProfile'], reports: ['panelReport','panelOverdue','panelServiceReminders'],
    settings: ['panelJob','panelDesign','panelBackup','panelPresets','panelCategories','panelLicense']
  };
  const labels = {home:['خانه','Home'],editor:['فاکتور','Invoice'],records:['سوابق','Records'],reports:['گزارش‌ها','Reports'],settings:['تنظیمات','Settings']};
  const paths = {home:'M3 10 12 3 21 10V21H15V14H9V21H3Z',editor:'M5 3H19V21L12 17 5 21Z M8 8H16 M8 12H16',records:'M4 5H20V20H4Z M7 9H17 M7 13H17 M7 17H14',reports:'M4 20V10H8V20 M10 20V4H14V20 M16 20V7H20V20',settings:'M4 7H20 M4 17H20 M8 4V10 M16 14V20'};
  const nav = document.getElementById('workspaceNav');
  const home = document.getElementById('workspaceHome');
  if (!nav || !home) return;
  let active = 'home';
  let dashboardPeriod = InvoiceStorage.get('inv_dashboard_period') || 'month';
  if(!['month','7','30','90','all'].includes(dashboardPeriod)) dashboardPeriod='month';
  function en(){ return document.documentElement.lang === 'en'; }
  const dateNode = document.getElementById('todayDate');
  const clockNode = document.getElementById('todayClock');
  const gregorianNode = document.getElementById('todayGregorian');
  const calendarToggle = document.getElementById('todayCalendarToggle');
  let showGregorian = InvoiceStorage.get('inv_today_gregorian') === '1';
  let displayedMinute = -1;
  function updateToday(){
    const now = new Date();
    displayedMinute = Math.floor(now.getTime()/60000);
    const locale = en() ? 'en-GB' : 'fa-IR';
    const dateOptions = {weekday:'long',year:'numeric',month:'long',day:'numeric'};
    dateNode.textContent = new Intl.DateTimeFormat(locale,{...dateOptions,calendar:'persian'}).format(now);
    clockNode.textContent = new Intl.DateTimeFormat(locale,{hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).format(now);
    gregorianNode.textContent = new Intl.DateTimeFormat(locale,{...dateOptions,calendar:'gregory'}).format(now);
    for(const node of [dateNode,clockNode,gregorianNode]) node.dateTime=now.toISOString();
    gregorianNode.hidden = !showGregorian;
    calendarToggle.textContent = en() ? 'Gregorian' : 'میلادی';
    calendarToggle.setAttribute('aria-pressed',String(showGregorian));
  }
  calendarToggle.addEventListener('click',()=>{
    showGregorian=!showGregorian;
    InvoiceStorage.set('inv_today_gregorian',showGregorian?'1':'0');
    updateToday();
  });
  updateToday();
  setInterval(()=>{if(!document.hidden && Math.floor(Date.now()/60000)!==displayedMinute) updateToday();},1000);
  document.addEventListener('visibilitychange',()=>{if(!document.hidden) updateToday();});
  function title(key){ return labels[key][en()?1:0]; }
  function icon(key){ return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+paths[key]+'"/></svg>'; }
  function render(){
    nav.innerHTML = Object.keys(groups).map(key=>`<button type="button" data-page="${key}" aria-current="${active===key?'page':'false'}">${icon(key)}<span>${title(key)}</span></button>`).join('');
    let records=[];
    try { records=JSON.parse(InvoiceStorage.get('inv_records')||'[]'); } catch(e){}
    if(!Array.isArray(records)) records=[];
    const homeLabel = key => key === 'editor' ? (en() ? 'Issue invoice' : 'صدور فاکتور') : title(key);
    const shortcuts = ['editor','records','reports','settings'].map(key =>
      `<button type="button" data-page="${key}">${icon(key)}<strong>${homeLabel(key)}</strong></button>`
    ).join('');
    home.innerHTML = active === 'home' ? `
      <section class="workspace-shortcuts" aria-labelledby="workspaceShortcutsTitle">
        <h2 id="workspaceShortcutsTitle">${en() ? 'Quick access' : 'دسترسی سریع'}</h2>
        <div class="workspace-grid">${shortcuts}</div>
      </section>
      <div class="workspace-summary">${InvoiceDashboard.render(records,en(),new Date(),dashboardPeriod)}</div>` : '';
  }
  function show(page, scroll=true){
    if(!Object.prototype.hasOwnProperty.call(groups,page)) return;
    active=page;
    document.body.dataset.workspace=page;
    home.hidden=page!=='home';
    for(const [key,ids] of Object.entries(groups)) for(const id of ids){
      const panel=document.getElementById(id);
      if(panel) panel.classList.toggle('workspace-inactive',key!==page);
    }
    document.querySelectorAll('.records-wrap').forEach(w=>w.classList.toggle('workspace-inactive',!!w.querySelector('.workspace-inactive')));
    render();
    if(scroll) window.scrollTo({top:0,behavior:'instant'});
    window.dispatchEvent(new Event('resize'));
  }
  home.addEventListener('change',event=>{ if(event.target.id==='dashboardPeriod'){ dashboardPeriod=event.target.value; InvoiceStorage.set('inv_dashboard_period',dashboardPeriod); render(); document.getElementById('dashboardPeriod').focus(); } });
  function refresh(){ if(active==='home') render(); }
  document.addEventListener('click',event=>{
    const button=event.target.closest('[data-page]');
    if(button && (nav.contains(button)||home.contains(button))) show(button.dataset.page);
  });
  document.getElementById('langToggle').addEventListener('click',()=>setTimeout(()=>{render();updateToday();},0));
  window.InvoiceWorkspace={show,refresh,get page(){return active;}};
  show(active,false);
})();
