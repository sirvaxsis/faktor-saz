(function () {
  'use strict';
  const calendar = new Intl.DateTimeFormat('en-US-u-ca-persian', {year:'numeric', month:'numeric', day:'numeric'});
  function parts(date) {
    const result = {};
    for (const part of calendar.formatToParts(date)) result[part.type] = Number(part.value);
    return {month:result.year * 12 + result.month - 1, day:result.day};
  }
  function amount(value) { const number = Number(value); return Number.isFinite(number) ? number : 0; }
  function summarize(records, now = new Date()) {
    const current = parts(now);
    const months = Array.from({length:6}, (_, i) => ({key:current.month - 5 + i, value:0}));
    const days = Array.from({length:7}, (_, i) => {
      const date = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 6 + i, 12);
      const p = parts(date);
      return {key:p.month + '/' + p.day, date, value:0};
    });
    const result = {sales:0, profit:0, receivables:0, count:0, months, days, status:{paid:0, unpaid:0, pending:0}};
    for (const record of records) {
      if (!record || record.docType === 'proforma' || record.deletedAt) continue;
      const total = Math.max(0, amount(record.total));
      const status = record.paidStatus === 'paid' ? 'paid' : record.paidStatus === 'unpaid' ? 'unpaid' : 'pending';
      result.status[status]++;
      if (status !== 'paid') result.receivables += Math.max(0,total - Math.max(0,amount(record.deposit)));
      const date = new Date(Number(record.savedAt));
      if (!record.savedAt || !Number.isFinite(date.getTime())) continue;
      const p = parts(date);
      if (p.month === current.month) {
        result.sales += total;
        result.profit += amount(record.netProfit);
        result.count++;
      }
      const month = months.find(m => m.key === p.month);
      if (month) month.value += total;
      const day = days.find(d => d.key === p.month + '/' + p.day);
      if (day) day.value += total;
    }
    return result;
  }
  function filterRecords(records, period, now) {
    if(period === 'all') return records;
    const date = new Date(now.getFullYear(),now.getMonth(),now.getDate(),0);
    const current = parts(now);
    if(period !== 'month') date.setDate(date.getDate() - Number(period) + 1);
    return records.filter(record => {
      const saved = new Date(Number(record && record.savedAt));
      return record && record.savedAt && Number.isFinite(saved.getTime()) && saved <= now &&
        (period === 'month' ? parts(saved).month === current.month : saved >= date);
    });
  }
  function render(records, en, now = new Date(), period = 'month') {
    const selected = filterRecords(records, period, now);
    const data = summarize(selected, now);
    // Scope every KPI and payment status to the selected dates.
    data.sales = selected.reduce((sum,r)=>sum + (!r || r.docType === 'proforma' || r.deletedAt ? 0 : Math.max(0,amount(r.total))),0);
    data.profit = selected.reduce((sum,r)=>sum + (!r || r.docType === 'proforma' || r.deletedAt ? 0 : amount(r.netProfit)),0);
    data.count = selected.filter(r=>r && r.docType !== 'proforma' && !r.deletedAt).length;
    // Historical comparison remains useful across the selected period.
    const history = summarize(records, now);

    const locale = en ? 'en-GB' : 'fa-IR';
    const t = (fa, eng) => en ? eng : fa;
    const number = new Intl.NumberFormat(locale,{maximumFractionDigits:1});
    const money = value => number.format(value / 10);
    const unit = t('تومان','toman');
    const months = en ? ['Farvardin','Ordibehesht','Khordad','Tir','Mordad','Shahrivar','Mehr','Aban','Azar','Dey','Bahman','Esfand'] :
      ['فروردین','اردیبهشت','خرداد','تیر','مرداد','شهریور','مهر','آبان','آذر','دی','بهمن','اسفند'];
    function card(label,value,subtitle) {
      return '<div class="dashboard-card"><span>' + label + '</span><strong>' + value + '</strong><small>' + subtitle + '</small></div>';
    }
    function chart(title, rows, format) {
      const max = Math.max(1,...rows.map(row => row.value));
      return '<section class="dashboard-chart"><h3>' + title + '</h3>' + rows.map(row =>
        '<div class="dashboard-row"><span>' + row.label + '</span><div class="dashboard-track"><div style="width:' +
        (row.value / max * 100) + '%" class="dashboard-bar ' + (row.color || '') + '"></div></div><b>' + format(row.value) + '</b></div>'
      ).join('') + '</section>';
    }
    const daily = history.days.map(d => ({label:new Intl.DateTimeFormat(locale,{calendar:'persian',day:'numeric',month:'numeric'}).format(d.date), value:d.value}));
    const monthly = history.months.map(m => ({label:months[m.key % 12] + ' ' + number.format(Math.floor(m.key / 12)), value:m.value}));
    const states = [
      {label:t('تسویه‌شده','Paid'),value:data.status.paid,color:'dashboard-paid'},
      {label:t('پرداخت‌نشده','Unpaid'),value:data.status.unpaid,color:'dashboard-unpaid'},
      {label:t('در انتظار','Pending'),value:data.status.pending,color:'dashboard-pending'}
    ];
    const periods = [['month',t('ماه جاری','This month')],['7',t('۷ روز اخیر','Last 7 days')],['30',t('۳۰ روز اخیر','Last 30 days')],['90',t('۹۰ روز اخیر','Last 90 days')],['all',t('تمام دوره‌ها','All time')]];
    const periodLabel = (periods.find(item=>item[0]===period) || periods[0])[1];
    const filter = '<label class="dashboard-filter"><span>' + t('بازه زمانی','Date range') + '</span><select id="dashboardPeriod">' +
      periods.map(item=>'<option value="'+item[0]+'"'+(item[0]===period?' selected':'')+'>'+item[1]+'</option>').join('')+'</select></label>';
    return '<div class="financial-dashboard"><div class="dashboard-heading"><h2>' + t('وضعیت مالی','Financial overview') + '</h2>'+filter+'</div><p class="dashboard-caption">' +
      new Intl.DateTimeFormat(locale,{calendar:'persian',month:'long',year:'numeric'}).format(now) + '</p><div class="dashboard-kpis">' +
      card(t('فروش','Sales'),money(data.sales),unit + ' · ' + periodLabel) +
      card(t('سود خالص ثبت‌شده','Recorded net profit'),money(data.profit),unit + ' · ' + periodLabel) +
      card(t('مطالبات مشتریان','Outstanding receivables'),money(data.receivables),unit + ' · ' + periodLabel) +
      card(t('تعداد فاکتورها','Invoices'),number.format(data.count),periodLabel) +
      '</div><div class="dashboard-charts">' +
      chart(t('فروش ۷ روز اخیر (تومان)','Last 7 days sales (toman)'),daily,money) +
      chart(t('مقایسه فروش ۶ ماه اخیر (تومان)','Last 6 months sales (toman)'),monthly,money) +
      chart(t('وضعیت پرداخت فاکتورها','Invoice payment status')+' · '+periodLabel,states,v => number.format(v)) +
      '</div></div>';
  }
  window.InvoiceDashboard = {summarize, render, filterRecords};
})();
