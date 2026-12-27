(function(){
  let LANG = 'fa';
  try{ LANG = localStorage.getItem('inv_lang') === 'en' ? 'en' : 'fa'; }catch(e){}

  // ================= Bilingual (Persian / English) =================
  const D = [
  ['نمایش سابقه ویرایش روی فاکتور / PDF','Show edit history on the invoice / PDF'],
  ['🔑 لایسنس و اشتراک','🔑 License & subscription'],['🔑 فعال‌سازی / خرید','🔑 Activate / Buy'],['بستن','Close'],['کد دستگاه شما:','Your device code:'],['کپی','Copy'],['کد فعال‌سازی را اینجا بچسبانید (با FL1. شروع می‌شود)','Paste the activation code here (starts with FL1.)'],['فعال‌سازی','Activate'],
  ['🔤 فونت‌ها و جای لوگو','🔤 Fonts & logo position'],['فونت متن فاکتور','Invoice text font'],['وزیرمتن','Vazirmatn'],['ساده (سیستم)','Plain (system)'],['نسخ سنتی','Traditional Naskh'],['فونت عنوان‌ها (نام شرکت و شماره فاکتور)','Heading font (company name & invoice number)'],['مثل متن','Same as text'],['نستعلیق','Nastaliq'],['رقعه‌ای','Ruqaa'],['ضخیم','Bold display'],['فونت‌های نستعلیق، رقعه‌ای و ضخیم از اینترنت بارگذاری می‌شوند؛ اگر آفلاین باشید یا هنوز نیامده باشند، فونت ساده نشان داده می‌شود.','Nastaliq, Ruqaa and Bold fonts are loaded from the internet; if you are offline or they have not loaded yet, a plain font is shown.'],['جای لوگو','Logo position'],['راست','Right'],['وسط','Center'],['چپ','Left'],['🖍️ رنگ عنوان‌ها و رنگ‌های ذخیره‌شده','🖍️ Heading colors & saved colors'],['رنگ عنوان‌ها','Heading color'],['رنگ مبلغ نهایی','Final amount color'],['خودکار','Auto'],['ذخیرهٔ رنگ‌های فعلی با یک نام (مثلاً «رنگ برند ما»)','Save current colors with a name (e.g. "Our brand color")'],['نام مجموعه رنگ','Color set name'],['💾 ذخیره','💾 Save'],['هنوز مجموعه رنگی ذخیره نشده است.','No color set saved yet.'],['حذف','Delete'],['🔁 انتقال ظاهر به دستگاه دیگر','🔁 Move design to another device'],['قالب، رنگ‌ها، فونت‌ها و رنگ‌های ذخیره‌شده را به‌صورت فایل یا کد متنی ببرید و روی گوشی یا کامپیوتر دیگر وارد کنید (مثلاً کد را در پیام‌رسان برای خودتان بفرستید).','Take the template, colors, fonts and saved colors as a file or text code and import them on another phone or computer (e.g. send the code to yourself in a messenger).'],['📤 دانلود فایل ظاهر','📤 Download design file'],['📥 ورود از فایل','📥 Import from file'],['کد ظاهر اینجا ساخته می‌شود یا کدی که از دستگاه دیگر دارید را اینجا بچسبانید','The design code is created here, or paste a code from another device'],['📋 ساخت و کپی کد','📋 Create & copy code'],['✅ اعمال کد','✅ Apply code'],['رنگ‌ها ذخیره شد','Colors saved'],['فایل ظاهر دانلود شد','Design file downloaded'],['ظاهر اعمال شد','Design applied'],['کد ظاهر ساخته و کپی شد','Design code created and copied'],['کد ساخته شد؛ آن را دستی کپی کنید','Code created; copy it manually'],['این فایل ظاهر معتبر نیست.','This design file is not valid.'],['این کد ظاهر معتبر نیست.','This design code is not valid.'],['ظاهر فعلی با ظاهر داخل این فایل جایگزین شود؟ (رنگ‌های ذخیره‌شده با فایل ادغام می‌شوند)','Replace the current design with the one in this file? (Saved colors are merged with the file.)'],
  ['مرکزی','Centered'],['دوبخشی','Split'],['کارتی','Card'],['قاب‌دار','Framed'],['فشرده','Compact'],['لوکس','Luxe'],
  ['رنگ پس‌زمینهٔ جعبه‌ها و ردیف‌های راه‌راه','Box background & striped-row color'],['خودکار (هم‌رنگ با رنگ اصلی)','Auto (match main color)'],['گوشه‌های کادرها','Box corners'],['پیش‌فرض قالب','Template default'],['تیز','Sharp'],['ملایم','Soft'],['گرد','Round'],['اندازهٔ متن فاکتور','Invoice text size'],['کوچک','Small'],['معمولی','Normal'],['بزرگ','Large'],['ردیف‌های راه‌راه جدول','Striped table rows'],['روشن','On'],['خاموش','Off'],['اندازهٔ لوگو','Logo size'],['↩️ بازنشانی ظاهر به پیش‌فرض','↩️ Reset design to default'],['سرمه‌ای تیره','Dark navy'],['نیلی','Indigo'],['آبی دریایی','Ocean blue'],['سبز جنگلی','Forest green'],['زیتونی','Olive'],['صورتی','Pink'],['شرابی','Burgundy'],['کهربایی','Amber'],['طلایی','Gold'],['گرافیتی','Graphite'],
  ['🎨 ظاهر فاکتور','🎨 Invoice design'],['قالب فاکتور','Invoice template'],['رنگ فاکتور','Invoice color'],['رنگ دلخواه','Custom color'],['انتخاب شما روی پیش‌نمایش و خروجی PDF اعمال می‌شود، روی همین مرورگر ذخیره می‌ماند و همراه هر فاکتور ثبت‌شده نگه داشته می‌شود.','Your choice applies to the preview and the PDF output, is saved in this browser and is kept with each saved invoice.'],['کلاسیک','Classic'],['مدرن','Modern'],['مینیمال','Minimal'],['نواری','Banner'],['رسمی','Formal'],['مشکی','Black'],['آبی نفتی','Navy'],['آبی آسمانی','Sky blue'],['زمردی','Emerald'],['فیروزه‌ای','Teal'],['بنفش','Purple'],['زرشکی','Crimson'],['نارنجی','Orange'],['قهوه‌ای','Brown'],['طوسی','Slate'],
  ['برنامه نصب شد','App installed'],
  ['📲 نصب برنامه','📲 Install the app'],['این ابزار را مثل یک برنامه روی گوشی یا کامپیوتر نصب کنید: با یک آیکن روی صفحهٔ اصلی باز می‌شود، تمام‌صفحه است و بدون اینترنت هم کار می‌کند.','Install this tool like an app on your phone or computer: it opens from an icon on your home screen, runs full-screen and works offline.'],['در سافاری روی دکمهٔ اشتراک‌گذاری (مربع با فلش رو به بالا) بزنید و گزینهٔ «Add to Home Screen» (افزودن به صفحهٔ اصلی) را انتخاب کنید.','In Safari, tap the Share button (square with an up arrow) and choose "Add to Home Screen".'],['از منوی مرورگر (سه‌نقطه یا اشتراک‌گذاری) گزینهٔ «Install app» (نصب برنامه) یا «Add to Home screen» را بزنید. اگر این گزینه را نمی‌بینید، صفحه را با Chrome یا Edge باز کنید.','From the browser menu (three dots or Share) choose "Install app" or "Add to Home screen". If you do not see it, open this page in Chrome or Edge.'],['نصب','Install'],['بعداً','Later'],['متوجه شدم','Got it'],['نصب برنامه','Install app'],
  ['شماره اقتصادی','Economic ID'],['کد پستی','Postal code'],['شناسه ملی','National ID'],
  ['نام فایل:','File name:'],['حذف همیشگی (حتی~','Delete permanently (not restored even by "Restore defaults")'],['در انتظار (چیزی روی فاکتور~','Pending (nothing is shown on the invoice)'],
  ['حالت تاریک / روشن','Dark / light mode'],['زبان','Language'],
  ['در حال ویرایش یک فاکتور~','You are editing a saved invoice; generating the PDF will update that record.'],['لغو ویرایش','Cancel edit'],
  ['💾 پشتیبان‌گیری و بازیابی','💾 Backup & restore'],
  ['همه‌ی اطلاعات این ابزار~','All data (saved invoices, company settings, logo, suggestion list) is stored only in this browser. If the cache is cleared or you switch device/browser, it is lost. Download a backup file regularly.'],
  ['📥 دانلود پشتیبان','📥 Download backup'],['📤 بازیابی از فایل','📤 Restore from file'],
  ['بازیابی، فایل پشتیبانی~','Restore puts a previously downloaded backup back into this or any other browser, replacing current data.'],
  ['🏢 تنظیمات شرکت','🏢 Company settings'],['این اطلاعات در هدر فاکتور~','Shown in the invoice header and saved in this browser.'],
  ['لوگو (اختیاری)','Logo (optional)'],['بدون لوگو','No logo'],['حذف لوگو','Remove logo'],['نام شرکت / فروشگاه','Company / shop name'],
  ['مثلاً: شرکت خدمات کولر گازی برتر','e.g. Best AC Services Co.'],['تلفن','Phone'],['مثلاً: ۰۲۱-۸۸۷۷۶۶۵۵','e.g. 021-88776655'],['آدرس','Address'],
  ['آدرس کامل فروشگاه/دفتر','Full shop/office address'],['شماره اقتصادی (اختیاری)','Economic ID (optional)'],['شناسه ملی (اختیاری)','National ID (optional)'],
  ['کد پستی (اختیاری)','Postal code (optional)'],['نمایش نام «شماره اقتصادی»، «شناسه ملی»~','Show the Economic ID / National ID / Postal code labels on the invoice as blanks even if empty (to fill in by hand)'],
  ['💳 اطلاعات پرداخت (اختیاری)~','💳 Payment info (optional) — shown as a separate box on the invoice.'],
  ['نام بانک','Bank name'],['مثلاً ملت','e.g. Mellat'],['به نام','Account holder'],['نام صاحب حساب','Holder name'],['شماره کارت','Card number'],['شماره شبا','IBAN (Sheba)'],
  ['📄 اطلاعات فاکتور','📄 Invoice info'],['شماره فاکتور','Invoice number'],['تاریخ','Date'],['مثلاً ۱۴۰۴/۰۴/۲۴','e.g. 1404/04/24'],['یک روز بعد','Next day'],['یک روز قبل','Previous day'],
  ['وضعیت پرداخت','Payment status'],['🕓 در انتظار','🕓 Pending'],['⏳ پرداخت‌نشده','⏳ Unpaid'],['✅ پرداخت‌شده','✅ Paid'],['پرداخت‌نشده','Unpaid'],['پرداخت‌شده','Paid'],['در انتظار','Pending'],
  ['دسته‌بندی فاکتور (اختیاری~','Invoice category (optional, multiple allowed)'],['بدون دسته‌بندی','No category'],
  ['روی کادر بزنید تا لیست~','Click the box to open the list and tick several categories. For internal classification and filtering only; not printed on the invoice. Edit them in "Manage invoice categories".'],
  ['🏷️ مدیریت دسته‌بندی‌های فاکتور','🏷️ Manage invoice categories'],['🔔 یادآوری سرویس دوره‌ای برای این مشتری','🔔 Periodic service reminder for this customer'],
  ['هر چند ماه یک‌بار','Every how many months'],['مثلاً 6','e.g. 6'],['سررسید سرویس بعدی','Next service due'],['تعداد ماه را وارد کنید','Enter number of months'],['تاریخ فاکتور نامعتبر است','Invalid invoice date'],
  ['این یادآوری فقط داخل همین ابزار~','This reminder is visible only inside this tool (see "Periodic service reminders" below); it is not printed.'],
  ['👤 اطلاعات مشتری','👤 Customer info'],['نام مشتری','Customer name'],['شماره تماس','Phone'],['تلفن ثابت (اختیاری)','Landline (optional)'],['تلفن ثابت','Landline'],['مثلاً: ۰۹۱۲۱۲۳۴۵۶۷','e.g. 09121234567'],
  ['همین‌طور که تایپ می‌کنید~','While typing, similar saved customers appear as suggestions; nothing is filled in until you click one.'],
  ['شناسه/شماره ملی (اختیاری)','National ID (optional)'],['شناسه/شماره ملی','National ID'],['نمایش نام «شماره اقتصادی»، «شناسه/شماره ملی»~','Show the customer Economic ID / National ID / Postal code labels on the invoice as blanks even if empty'],
  ['🧰 اقلام فاکتور','🧰 Invoice items'],['شرح کالا/خدمات — تعداد/مقدار~','Description — quantity — unit (optional, e.g. pcs, m, kg) — unit price in'],['ریال','Rial'],
  ['. برای «شرح»~','. For "description" pick from the suggestion list or type freely. The VAT column uses the percentage set in "Discount & tax".'],
  ['نمایش ستون «واحد»~','Show the "Unit" column in the items table'],['نمایش ستون «ارزش افزوده»~','Show the "VAT" column in the items table'],['نمایش ستون «جمع کل ردیف»~','Show the "Row total" column (row amount including its tax)'],
  ['+ افزودن ردیف','+ Add row'],['🧩 مدیریت لیست پیشنهادی اقلام','🧩 Manage item suggestions'],
  ['این‌ها همون گزینه‌هایی هستند که هنگام نوشتن~','These are suggested when typing an item description. Add a new one and press "Save" to keep it. ✕ removes temporarily (restorable), 🗑 removes permanently.'],
  ['این‌ها همون گزینه‌هایی هستند که برای «دسته‌بندی~','These are the options for "Invoice category"; you can filter saved invoices by them. Add a new one and press "Save". ✕ removes temporarily, 🗑 permanently.'],
  ['افزودن مورد جدید به لیست','Add a new item to the list'],['مثلاً: تعویض والف برفک‌گیر','e.g. Replace defrost valve'],['💾 ذخیره','💾 Save'],['بازگردانی به لیست پیش‌فرض','Restore default list'],
  ['افزودن دسته‌بندی جدید','Add a new category'],['مثلاً: نصب کولر تجاری','e.g. Commercial AC install'],
  ['💰 تخفیف و مالیات','💰 Discount & tax'],['مبلغ تخفیف (ریال)','Discount amount (Rial)'],['درصد مالیات و عوارض','Tax & levy percentage'],['مثلاً 10','e.g. 10'],
  ['توضیحات (اختیاری، روی خود فاکتور~','Notes (optional, printed on the invoice)'],['مثلاً: گارانتی سه ماهه~','e.g. 3-month warranty on replaced parts'],
  ['📝 یادداشت داخلی کارشناس~','📝 Technician internal note (optional)'],['مثلاً: مشتری بدقلقه~','e.g. Call before visiting / spare part was needed but unavailable...'],
  ['این یادداشت فقط برای خودتان~','Saved for you only; not shown on the printed invoice/PDF.'],['💵 سود خالص این فاکتور~','💵 Net profit of this invoice (optional, Rial)'],
  ['فقط برای خودتان ذخیره می‌شود و روی فاکتور چاپی~','Saved for you only, not printed; summed in "📊 Income report" for the selected period.'],
  ['📊 گزارش درآمد','📊 Income report'],['نام دلخواه برای فایل PDF','Custom name for the PDF file'],['نام فایل را بنویسید~','Type the file name (without .pdf)'],
  ['⬇️ دریافت خروجی PDF','⬇️ Export PDF'],['فاکتور جدید','New invoice'],
  ['دکمهٔ «دریافت خروجی PDF»~','The "Export PDF" button opens the browser print dialog; choose "Save as PDF" as the destination.'],
  ['امروز','Today'],['7 روز اخیر','Last 7 days'],['30 روز اخیر','Last 30 days'],['کل بازه‌ها','All time'],['از تاریخ (شمسی)','From (Jalali date)'],['مثلاً ۱۴۰۴/۰۴/۰۱','e.g. 1404/04/01'],['تا تاریخ (شمسی)','To (Jalali date)'],['مثلاً ۱۴۰۴/۰۴/۳۰','e.g. 1404/04/30'],
  ['تاریخ بر اساس زمانی است~','Dates refer to when each invoice was saved via "Export PDF"; the date field on the invoice does not affect this report.'],
  ['⏰ فاکتورهای معوق','⏰ Overdue invoices'],['بیش از چند روز از صدور گذشته باشد','Older than how many days since issue'],
  ['فاکتورهایی که «پرداخت‌نشده»~','Unpaid or pending invoices older than this many days are listed here.'],['فعلاً فاکتور معوقی~','No overdue invoices right now. 👌'],
  ['🔔 یادآوری‌های سرویس دوره‌ای','🔔 Periodic service reminders'],['چند روز قبل از موعد~','Show a "soon" warning this many days before due'],
  ['این لیست فقط فاکتورهایی را نشان~','Lists only invoices with the periodic reminder turned on. "🔁 Extend one period" moves the due date forward after a call/service, without a new invoice.'],
  ['🔁 تمدید یک دوره','🔁 Extend one period'],['فعلاً یادآوری فعالی~','No active reminders.'],
  ['👤 پروفایل مشتری','👤 Customer profile'],['نام، شماره تلفن یا آدرس مشتری','Customer name, phone or address'],['مثلاً: احمدی یا 0912~','e.g. Ahmadi or 0912... or Azadi'],
  ['با نام، شماره تلفن یا آدرس جست‌وجو~','Search by name, phone or address to see purchase history, totals and invoice statuses.'],['نام، شماره تلفن یا آدرس مشتری را وارد کنید.','Enter a customer name, phone or address.'],
  ['📚 فاکتورهای ثبت‌شده','📚 Saved invoices'],['فیلتر بر اساس دسته‌بندی','Filter by category'],['همه','All'],['جستجو بر اساس شماره فاکتور~','Search by invoice no., name, phone, address or amount'],['مثلاً: 1002 یا احمدی~','e.g. 1002 or Ahmadi or 0912... or 5000000'],
  ['هنوز فاکتوری ثبت نشده~','No invoices saved yet. After exporting a PDF, it appears here.'],['نتیجه‌ای برای این جستجو~','No results for this search/filter.'],
  ['🗑️ سطل زباله','🗑️ Trash'],['فاکتورهای حذف‌شده تا 7 روز~','Deleted invoices stay here for 7 days and can be restored; then they are purged.'],['سطل زباله خالی است.','Trash is empty.'],
  ['↩️ بازگردانی','↩️ Restore'],['حذف همیشگی','Delete permanently'],['حذف','Delete'],['حذف ردیف','Remove row'],['بدون نام','No name'],['لیست خالی است.','List is empty.'],
  ['هنوز دسته‌بندی‌ای تعریف نشده~','No categories yet; add some in "Manage invoice categories".'],['پاک کردن انتخاب','Clear selection'],
  ['شرح کالا / خدمات (یا از فهرست~','Item / service description (or pick from list)'],['تعداد (اعشاری~','Quantity (decimals allowed)'],['واحد','Unit'],['قیمت واحد (ریال)','Unit price (Rial)'],
  ['جزئیات بیشتر این ردیف~','More details for this row (optional)'],['🧾 مالیات جداگانه~','🧾 Separate tax for this row'],['٪ مالیات این ردیف','Tax % for this row'],
  ['واحد این ردیف~','Unit of this row (optional)'],['تغییر سریع وضعیت پرداخت','Quick payment status change'],['غیرفعال کردن این یادآوری','Disable this reminder'],
  ['حذف موقت~','Remove temporarily (returns with "Restore defaults")'],['مبلغ نهایی قابل پرداخت','Final amount payable'],
  ['تعداد فاکتور','Invoices'],['جمع کل (ریال)','Total (Rial)'],['جمع پرداخت‌شده (ریال)','Paid total (Rial)'],['جمع پرداخت‌نشده (ریال)','Unpaid total (Rial)'],['جمع در انتظار (ریال)','Pending total (Rial)'],
  ['سود خالص پرداخت‌شده (ریال)','Net profit – paid (Rial)'],['سود خالص پرداخت‌نشده (ریال)','Net profit – unpaid (Rial)'],['سود خالص در انتظار (ریال)','Net profit – pending (Rial)'],['جمع کل سود خالص (ریال)','Total net profit (Rial)'],
  ['جمع کل خرید (ریال)','Total purchases (Rial)'],['جمع پرداخت‌شده','Paid total'],['جمع پرداخت‌نشده','Unpaid total'],['جمع در انتظار','Pending total'],
  ['مشتری‌ای با این مشخصات~','No customer found.'],['چند مشتری/شماره مختلف~','Several customers match; be more specific or pick one:'],['بدون شماره','No phone'],
  ['ردیف','No.'],['شرح کالا / خدمات','Item / service'],['تعداد / مقدار','Qty'],['مبلغ واحد (ریال)','Unit price (Rial)'],['قیمت کل (ریال)','Amount (Rial)'],['ارزش افزوده (ریال)','VAT (Rial)'],['جمع کل ردیف (ریال)','Row total (Rial)'],
  ['هنوز ردیفی اضافه نشده~','No rows added yet'],['جمع کل','Total'],['مبلغ تخفیف','Discount'],['مبلغ کل پس از تخفیف','Total after discount'],['مبلغ نهایی','Final amount'],['اطلاعات پرداخت:','Payment info:'],['بانک','Bank'],['کارت','Card'],['شبا','IBAN'],
  ['توضیحات:','Notes:'],['امضای کارشناس','Technician signature'],['امضا/مهر مشتری','Customer signature/stamp'],['نام شرکت شما','Your company name'],
  ['لوگو','Logo'],['نام','Name'],['فاکتور','Invoice'],
  ['حجم تصویر باید~','Image must be smaller than 1.2 MB.'],['یک فاکتور جدید و خالی~','Start a new empty invoice? (Company info is kept)'],
  ['این مورد از قبل در لیست~','This item is already in the list'],['به لیست اضافه و ذخیره شد','Added to the list and saved'],['این دسته‌بندی از قبل~','This category already exists'],['دسته‌بندی اضافه و ذخیره شد','Category added and saved'],
  ['اطلاعات مشتری پر شد','Customer info filled in'],['وضعیت پرداخت به‌روزرسانی شد','Payment status updated'],['موعد سرویس بعدی تمدید شد','Next service date extended'],['تعداد ماه یا تاریخ نامعتبر~','Invalid months or date'],
  ['یادآوری غیرفعال شد','Reminder disabled'],['فاکتور بازگردانده شد','Invoice restored'],['فایل پشتیبان دانلود شد','Backup file downloaded'],['بازیابی انجام شد~','Restore done; reloading...'],
  ['همه موارد حذف‌شده به لیست~','All removed items return to the list (including ones you added with "Save"; permanently deleted ones do not). Continue?'],['همه دسته‌بندی‌های حذف‌شده~','All removed categories return (permanently deleted ones do not). Continue?'],
  ['این فاکتور به سطل زباله~','Move this invoice to the trash? It can be restored for 7 days.'],['این فاکتور برای همیشه~','Delete this invoice permanently? This cannot be undone.'],
  ['نصب','Installation'],['سرویس دوره‌ای','Periodic service'],['تعمیر فوری','Urgent repair'],['سرویس عادی','Regular service'],['بازدید و مشاوره','Inspection & consultation'],
  ['سرویس پنل داخلی','Indoor panel service'],['نصب و تعویض خازن','Capacitor install/replacement'],['تعویض موتور دمپر','Damper motor replacement'],['سرویس کولر اسپلیت (یونیت~','Split AC service (indoor & outdoor unit)'],
  ['لوله مسی، عایق و پرایمر','Copper pipe, insulation & primer'],['هزینه نصب و وکیوم~','Split AC installation & vacuum'],['پایه کولر گازی','AC bracket'],['سوراخ‌کاری دیوار','Wall drilling'],['سرویس کولر اسپلیت','Split AC service'],
  ['شارژ گاز تکمیلی','Gas top-up'],['نشتی‌یابی، وکیوم و شارژ گاز','Leak detection, vacuum & gas charge'],['تعمیر و تعویض سیم کنتاکتور','Contactor wire repair/replacement'],['عیب‌یابی و تعویض خازن','Fault finding & capacitor replacement'],
  ['سرویس کولر پنجره‌ای','Window AC service'],['اجرت پک کردن~','Labour: packing & removal of AC'],['اجرت نصب کولر گازی','Labour: AC installation'],['لوله مسی، عایق، پرایمر و کابل','Copper pipe, insulation, primer & cable'],
  ['کابل ۵×۱.۵','Cable 5×1.5'],['پرایمر','Primer'],['شلنگ درین','Drain hose'],['جوشکاری دو سر','Two-end brazing'],['تعمیر برد و هزینه~','Board repair incl. removal/refit'],['کنترل همه‌کاره','Universal remote'],['ایاب و ذهاب','Travel'],
  ['تعویض کمپرسور','Compressor replacement'],['تعویض کاپاسیتور کمپرسور','Compressor capacitor replacement'],['شستشوی یونیت داخلی و بیرونی','Indoor/outdoor unit washing'],['تعویض فیلتر هوا','Air filter replacement'],
  ['تعویض فن (موتور پروانه)','Fan motor replacement'],['تعویض ریموت کنترل','Remote control replacement'],['نصب براکت یونیت بیرونی','Outdoor unit bracket install'],['کابل‌کشی برق کولر','AC power cabling'],
  ['بازدید و کارشناسی محل','Site inspection'],['حمل و نقل کولر','AC transport'],['تعویض ترموستات','Thermostat replacement'],['تمیزکاری فیلتر و بدنه کولر','Filter & body cleaning'],['تست عملکرد و بازدید نهایی~','Performance test & final inspection'],
  ];
  D.push(
    ['بلوک','Block'],['روبان','Ribbon'],['دیاگونال','Diagonal'],['سلطنتی','Royal'],['ستونی','Rail'],['🔥 قالب‌های ویژه (درشت و پرکنتراست)','🔥 Bold templates (large & high-contrast)'],['🎨 قالب‌های مدرن','🎨 Modern templates'],
    ['پریمیوم','Premium'],['اورورا','Aurora'],['نشریه','Editorial'],['هندسی','Geometric'],['شب','Noir'],['قالب‌های ساده و قدیمی','Simple & classic templates'],
    ['🔄 تمدید اشتراک','🔄 Renew subscription'],['پروفایل شرکت / برند','Company / brand profile'],['+ جدید','+ New'],['تغییر نام پروفایل','Rename profile'],['حذف پروفایل','Delete profile'],
    ['هر پروفایل لوگو، اطلاعات شرکت، اطلاعات پرداخت و ظاهر فاکتور جدا دارد؛ با عوض‌کردن پروفایل همهٔ این‌ها عوض می‌شود. فاکتورهای ثبت‌شده هم یادشان می‌ماند برای کدام پروفایل بوده‌اند.','Each profile has its own logo, company info, payment info and invoice design; switching profiles changes all of them. Saved invoices remember which profile they belong to.'],
    ['📤 ارسال','📤 Send'],['📤 ارسال فاکتور','📤 Send invoice'],['متن زیر ارسال می‌شود و می‌توانید قبل از ارسال ویرایشش کنید. فایل PDF را با دکمهٔ «دریافت خروجی PDF» بگیرید و در همان چت ضمیمه کنید.','The text below will be sent; you can edit it first. Export the PDF with the "Export PDF" button and attach it in the same chat.'],
    ['📲 اشتراک‌گذاری (ایتا، تلگرام و ...)','📲 Share (Eitaa, Telegram, ...)'],['واتساپ','WhatsApp'],['فایل PDF همان فاکتوری است که در پیش‌نمایش می‌بینید. با دکمهٔ اول، منوی اشتراک‌گذاری گوشی باز می‌شود و می‌توانید فایل را در ایتا، تلگرام، واتساپ و ... بفرستید.','The PDF is the same invoice you see in the preview. The first button opens your phone\'s share menu so you can send the file in Eitaa, Telegram, WhatsApp, etc.'],['متن فاکتور برای پیامک یا کپی (قبل از ارسال می‌توانید ویرایشش کنید):','Invoice text for SMS or copying (you can edit it before sending):'],['شمارهٔ دلخواه برای پیامک (پیش‌فرض شمارهٔ مشتری است)','Custom number for SMS (defaults to the customer\'s number)'],['واتساپ به این شماره','WhatsApp to this number'],['✉️ پیامک به این شماره','✉️ SMS to this number'],['ارسال به شماره (پیش‌فرض شمارهٔ مشتری است؛ هر شمارهٔ دلخواهی را می‌توانید بنویسید)','Send to number (defaults to the customer\'s number; you can type any number)'],['مثلاً 09121234567','e.g. 09121234567'],['تلگرام','Telegram'],['📋 کپی متن','📋 Copy text'],['پشتیبانی','Support'],
    ['📊 خروجی اکسل','📊 Excel export'],['خروجی اکسل، همان فاکتورهایی را می‌گیرد که الان در لیست پایین می‌بینید (با جستجو و فیلتر دسته‌بندی). بدون جستجو و فیلتر، همهٔ فاکتورها. در فایل دو برگه هست: «فاکتورها» و «اقلام».','The Excel export takes the invoices currently shown in the list below (with search and category filter). With no search/filter, all invoices. The file has two sheets: "Invoices" and "Items".']
  );
  D.push(
    ['🧰 شغل و نام برنامه','🧰 Job & app name'],['شغل شما','Your job'],
    ['با عوض‌کردن شغل، لیست پیشنهادی اقلام، دسته‌بندی‌ها، یادآوری پیش‌فرض، فیلدهای اختصاصی و متن پیش‌فرض پایین فاکتور با «پک» همان شغل جایگزین می‌شود. اقلام و دسته‌هایی که خودتان اضافه کرده‌اید می‌مانند و فاکتورهای قبلی تغییر نمی‌کنند.','Changing the job replaces the item suggestions, categories, default reminder, custom fields and default footer text with that job pack. Items and categories you added yourself stay, and existing invoices do not change.'],
    ['نام برنامه (بالای صفحه)','App name (shown at the top)'],['عنوان شغل (زیر نام برنامه)','Job title (under the app name)'],
    ['متن پیش‌فرض پایین فاکتور (توضیحات)','Default invoice footer text (notes)'],['برای هر فاکتور جدید در کادر «توضیحات» گذاشته می‌شود و می‌توانید در همان فاکتور عوضش کنید.','Placed in the "Notes" box of each new invoice; you can change it per invoice.'],
    ['شغل شما چیست؟','What is your job?'],['یک شغل انتخاب کنید تا لیست اقلام، دسته‌بندی‌ها و فیلدهای مخصوص همان کار آماده شود. بعداً از بخش «شغل و نام برنامه» می‌توانید عوضش کنید.','Pick a job to get ready-made items, categories and fields for that work. You can change it later in "Job & app name".'],['بعداً انتخاب می‌کنم','I will choose later'],
    ['نوع سند','Document type'],['🧾 فاکتور','🧾 Invoice'],['📝 پیش\u200cفاکتور','📝 Proforma'],['اعتبار پیش\u200cفاکتور (روز)','Proforma validity (days)'],
    ['پیش\u200cفاکتور برآورد قیمت است: در گزارش درآمد، معوقات و یادآوری‌ها حساب نمی‌شود، شمارهٔ جدا دارد و بعداً با یک دکمه به فاکتور تبدیل می‌شود.','A proforma is a price estimate: it is not counted in income reports, overdue lists or reminders, has its own numbering, and can later be converted into an invoice with one button.'],
    ['بیعانه / پیش‌پرداخت دریافتی (ریال، اختیاری)','Deposit / advance received (Rial, optional)'],['بیعانهٔ درخواستی در پیش\u200cفاکتور (ریال، اختیاری)','Requested deposit in the proforma (Rial, optional)'],
    ['اگر بیعانه گرفته‌اید، روی فاکتور «بیعانه دریافتی» و «مانده قابل پرداخت» چاپ می‌شود.','If you took a deposit, "Deposit received" and "Balance due" are printed on the invoice.'],
    ['مشخصات اختصاصی کار','Job-specific details'],['گارانتی','Warranty'],['گارانتی (مثلاً ۳ ماه)','Warranty (e.g. 3 months)'],
    ['گارانتی این ردیف (اختیاری؛ اگر پر شود، ستون «گارانتی» روی فاکتور چاپ می‌شود)','Warranty for this row (optional; if filled, a "Warranty" column is printed)'],
    ['بیعانه دریافتی','Deposit received'],['مانده قابل پرداخت','Balance due'],['بیعانهٔ درخواستی','Requested deposit'],['مانده پس از بیعانه','Balance after deposit'],['مبلغ نهایی برآوردی','Estimated final amount'],
    ['پیش\u200cفاکتور','Proforma'],['🔄 تبدیل به فاکتور','🔄 Convert to invoice'],['بیعانهٔ دریافتی (فاکتورهای تسویه‌نشده)','Deposits received (unsettled invoices)'],['مانده طلب (ریال)','Balance receivable (Rial)'],['پیش\u200cفاکتورهای باز','Open proformas']
  );
  const DIG='۰۱۲۳۴۵۶۷۸۹', ADIG='٠١٢٣٤٥٦٧٨٩';
  const toLatin = s => String(s).replace(/[۰-۹٠-٩]/g, c => { const i = DIG.indexOf(c); return i > -1 ? i : ADIG.indexOf(c); });
  const nk = s => toLatin(s).replace(/[\u200c\s]+/g, '');
  const EX = new Map(), PF = [];
  D.forEach(([fa, en]) => { if(fa.endsWith('~')) PF.push([nk(fa.slice(0,-1)), en]); else EX.set(nk(fa), en); });
  const RX = [
    [/آخرین شمارهٔ پیش\u200cفاکتور ثبت.?شده: /, 'Last saved proforma number: '],
    [/^اعتبار: (\d+) روز$/, 'Valid for: $1 days'],
    [/پیش\u200cفاکتور شماره (.*)/, 'Proforma No. $1'],
    [/^پیش\u200cفاکتور (?=\d)/, 'Proforma '],
    [/ — پیش\u200cفاکتور (\S+)$/, ' — Proforma $1'],
    [/^پیش\u200cفاکتور (\S+) — /, 'Proforma $1 — '],
    [/^«(.+)» از رنگ‌های ذخیره‌شده حذف شود؟$/, 'Delete "$1" from saved colors?'],
    [/ — فاکتور (\S+)$/, ' — Invoice $1'],
    [/فاکتور شماره (.*)/, 'Invoice No. $1'], [/^تاریخ: /, 'Date: '], [/^فاکتور (\S+) — /, 'Invoice $1 — '],
    [/(\d+) فاکتور ثبت.?شده/, '$1 invoices saved'], [/^(\d+) فاکتور$/, '$1 invoice(s)'], [/^(\d+) روز معوق/, '$1 days overdue'],
    [/⚠️ (\d+) روز از موعد گذشته/, '⚠️ $1 days past due'], [/🔔 (\d+) روز تا موعد سرویس/, '🔔 $1 days until service due'], [/امروز موعد سرویس است/, 'Service is due today'], [/^(\d+) روز دیگر$/, 'in $1 days'],
    [/⚠️ (\d+) روز معوق/, '⚠️ $1 days overdue'], [/تا (\d+) روز دیگر قابل بازگردانی/, 'restorable for $1 more days'], [/سررسید سرویس بعدی: /, 'Next service due: '],
    [/^(\d+) دسته انتخاب شده: /, '$1 categories selected: '], [/جمع مالیات و عوارض \(نرخ.?های متفاوت\)/, 'Total tax & levies (mixed rates)'], [/جمع مالیات و عوارض \((\d+)٪\)/, 'Total tax & levies ($1%)'],
    [/^مالیات \(نرخ.?های متفاوت\)/, 'Tax (mixed rates)'], [/^مالیات \((\d+)٪\)/, 'Tax ($1%)'], [/\(٪(\d+) جداگانه\)/, '($1% separate)'],
    [/آخرین شماره فاکتور ثبت.?شده: /, 'Last saved invoice number: '], [/این شماره قبلاً برای فاکتور «(.*)» استفاده شده/, 'This number was already used for invoice "$1"'],
    [/^نام فایل: $/, 'File name: '], [/شماره اقتصادی: /, 'Economic ID: '], [/شناسه ملی: /, 'National ID: '], [/کد پستی: /, 'Postal code: '],
    [/اولین خرید: /, 'First purchase: '], [/آخرین خرید: /, 'Last purchase: '], [/^فاکتور (?=\d)/, 'Invoice '], [/ ریال$/, ' Rial'], [/^بدون نام$/, 'No name'],
    [/^«(.*)» برای همیشه از لیست.*$/, 'Delete "$1" permanently? It will not come back even after restoring defaults.'],
    [/^این فایل شامل (\d+) مورد.*$/, 'This file contains $1 entries. Restoring replaces the current data in this browser. Continue?'],
    [/^این فایل قابل بازیابی نیست: /, 'This file cannot be restored: '], [/^فاکتور /, 'Invoice '],
  ];
  function trCore(core){
    const k = nk(core);
    if(EX.has(k)) return EX.get(k);
    for(const [p, en] of PF) if(k.startsWith(p)) return en;
    let out = toLatin(core);
    for(const [re, rep] of RX) out = out.replace(re, rep);
    // لیست دسته‌بندی‌ها (جداشده با «،») فقط در برچسب‌های دسته‌بندی ترجمه می‌شود
    const cm = out.match(/^(🏷️ |\d+ categories selected: )(.+)$/);
    if(cm) out = cm[1] + cm[2].split('، ').map(x => EX.get(nk(x)) || x).join(', ');
    return out;
  }
  function T(str){ return LANG === 'en' ? trCore(String(str)) : str; }

  const faDigits = ['۰','۱','۲','۳','۴','۵','۶','۷','۸','۹'];
  function toFa(n){ return LANG === 'en' ? String(n) : String(n).replace(/[0-9]/g, d => faDigits[d]); }
  function escapeHtml(str){
    if(str === null || str === undefined) return '';
    return String(str).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');
  }
  function formatMoney(n){
    const num = Math.round(Number(n)||0);
    return toFa(num.toLocaleString('en-US'));
  }

  // ---------- live thousand-separator formatting for money inputs (typed with . every 3 digits) ----------
  const faNumsMap = '۰۱۲۳۴۵۶۷۸۹';
  const arNumsMap = '٠١٢٣٤٥٦٧٨٩';
  function normalizeDigits(str){
    let out = '';
    for(const ch of String(str||'')){
      const fi = faNumsMap.indexOf(ch);
      const ai = arNumsMap.indexOf(ch);
      if(fi > -1) out += fi;
      else if(ai > -1) out += ai;
      else if(ch >= '0' && ch <= '9') out += ch;
    }
    return out;
  }
  function groupThousands(digitsStr){
    const d = normalizeDigits(digitsStr);
    if(!d) return '';
    return d.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  }
  // ---------- مبلغ به حروف (فارسی / انگلیسی) ----------
  const FA_ONES = ['','یک','دو','سه','چهار','پنج','شش','هفت','هشت','نه','ده','یازده','دوازده','سیزده','چهارده','پانزده','شانزده','هفده','هجده','نوزده'];
  const FA_TENS = ['','','بیست','سی','چهل','پنجاه','شصت','هفتاد','هشتاد','نود'];
  const FA_HUND = ['','صد','دویست','سیصد','چهارصد','پانصد','ششصد','هفتصد','هشتصد','نهصد'];
  const FA_SCALE = ['','هزار','میلیون','میلیارد','تریلیون','کوادریلیون','کوینتیلیون'];
  const EN_ONES = ['','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen'];
  const EN_TENS = ['','','twenty','thirty','forty','fifty','sixty','seventy','eighty','ninety'];
  const EN_SCALE = ['','thousand','million','billion','trillion','quadrillion','quintillion'];
  function group3Fa(n){
    const h = Math.floor(n / 100), r = n % 100, parts = [];
    if(h) parts.push(FA_HUND[h]);
    if(r){
      if(r < 20) parts.push(FA_ONES[r]);
      else { parts.push(FA_TENS[Math.floor(r / 10)]); if(r % 10) parts.push(FA_ONES[r % 10]); }
    }
    return parts.join(' و ');
  }
  function group3En(n){
    const h = Math.floor(n / 100), r = n % 100, out = [];
    if(h) out.push(EN_ONES[h] + ' hundred');
    if(r){
      if(r < 20) out.push(EN_ONES[r]);
      else out.push(EN_TENS[Math.floor(r / 10)] + (r % 10 ? '-' + EN_ONES[r % 10] : ''));
    }
    return out.join(' ');
  }
  // digits: رشتهٔ ارقام انگلیسی؛ خروجی رشتهٔ حروف یا '' (اگر صفر/خالی/خیلی بزرگ بود)
  function numberToWords(digits, lang){
    digits = String(digits || '').replace(/^0+/, '');
    if(!digits || digits.length > 21) return '';
    const groups = [];
    for(let i = digits.length; i > 0; i -= 3) groups.unshift(parseInt(digits.slice(Math.max(0, i - 3), i), 10));
    const out = [];
    groups.forEach((g, idx) => {
      if(!g) return;
      const scaleIdx = groups.length - 1 - idx;
      if(lang === 'en') out.push(group3En(g) + (scaleIdx ? ' ' + EN_SCALE[scaleIdx] : ''));
      else if(scaleIdx === 1 && g === 1) out.push('هزار');
      else out.push(group3Fa(g) + (scaleIdx ? ' ' + FA_SCALE[scaleIdx] : ''));
    });
    return lang === 'en' ? out.join(', ') : out.join(' و ');
  }
  function moneyWordsText(rawValue){
    const digits = normalizeDigits(rawValue);
    const w = numberToWords(digits, LANG === 'en' ? 'en' : 'fa');
    if(!w) return '';
    return LANG === 'en' ? (w.charAt(0).toUpperCase() + w.slice(1) + ' Rials') : (w + ' ریال');
  }
  function updateMoneyWords(input){
    const box = input._wordsEl;
    if(!box) return;
    const txt = moneyWordsText(input.value);
    box.textContent = txt;
    box.classList.toggle('on', !!txt);
  }
  function refreshAllMoneyWords(){
    document.querySelectorAll('input[data-money-words]').forEach(updateMoneyWords);
  }
  function moneyInput(input, wordsEl){
    if(!wordsEl){
      wordsEl = document.createElement('div');
      wordsEl.className = 'money-words';
      input.insertAdjacentElement('afterend', wordsEl);
    }
    input._wordsEl = wordsEl;
    input.setAttribute('data-money-words', '1');
    input.addEventListener('input', () => {
      const grouped = groupThousands(input.value);
      if(grouped !== input.value) input.value = grouped;
      updateMoneyWords(input);
    });
    updateMoneyWords(input);
  }

  // ---------- live grouping for card number (16 digits, grouped by 4 with dashes) ----------
  function groupCardDigits(str){
    const d = normalizeDigits(str).slice(0, 16);
    if(!d) return '';
    return d.replace(/(.{4})/g, '$1-').replace(/-$/, '');
  }
  function cardNumberInput(input){
    input.addEventListener('input', () => {
      const grouped = groupCardDigits(input.value);
      if(grouped !== input.value) input.value = grouped;
    });
  }

  // ---------- storage (graceful fallback if blocked, e.g. inside sandboxed preview) ----------
  const storage = {
    get: key => InvoiceStorage.get(key),
    set(key, val){
      const persisted = InvoiceStorage.set(key, val);
      if(window.Cloud) Cloud.onSettingChanged(key);
      return persisted;
    }
  };

  // ---------- dark mode (workspace UI only; the invoice sheet itself always stays light for accurate print preview) ----------
  function applyDarkMode(isOn){
    document.body.classList.toggle('dark-mode', isOn);
    const btn = document.getElementById('darkModeToggle');
    if(btn) btn.textContent = isOn ? '☀️' : '🌙';
  }
  applyDarkMode(storage.get('inv_dark_mode') === '1');
  document.getElementById('darkModeToggle').addEventListener('click', () => {
    const next = !document.body.classList.contains('dark-mode');
    storage.set('inv_dark_mode', next ? '1' : '0');
    applyDarkMode(next);
  });

  // ---------- Jalali (Persian) date for default value ----------
  function toJalali(gy, gm, gd){
    const g_d_m = [0,31,59,90,120,151,181,212,243,273,304,334];
    let jy = (gy <= 1600) ? 0 : 979;
    gy -= (gy <= 1600) ? 621 : 1600;
    const gy2 = (gm > 2) ? (gy + 1) : gy;
    let days = (365*gy) + (Math.floor((gy2+3)/4)) - (Math.floor((gy2+99)/100)) + (Math.floor((gy2+399)/400)) - 80 + gd + g_d_m[gm-1];
    jy += 33*Math.floor(days/12053);
    days %= 12053;
    jy += 4*Math.floor(days/1461);
    days %= 1461;
    if (days > 365){ jy += Math.floor((days-1)/365); days = (days-1)%365; }
    const jm = (days < 186) ? 1+Math.floor(days/31) : 7+Math.floor((days-186)/30);
    const jd = 1 + ((days < 186) ? (days%31) : ((days-186)%30));
    return [jy, jm, jd];
  }
  function todayJalaliString(){
    const now = new Date();
    const [jy, jm, jd] = toJalali(now.getFullYear(), now.getMonth()+1, now.getDate());
    const pad = (n) => String(n).padStart(2,'0');
    return toFa(`${jy}/${pad(jm)}/${pad(jd)}`);
  }

  // تبدیل تاریخ شمسی به میلادی (الگوریتم استاندارد jalaali)، برای فیلترهای گزارش که تاریخ‌شان به‌صورت متن شمسی وارد می‌شود
  function jalaliToGregorian(jy, jm, jd){
    jy = parseInt(jy, 10); jm = parseInt(jm, 10); jd = parseInt(jd, 10);
    let gy = (jy <= 979) ? 621 : 1600;
    jy -= (jy <= 979) ? 0 : 979;
    let days = (365 * jy) + (Math.floor(jy / 33) * 8) + Math.floor(((jy % 33) + 3) / 4) + 78 + jd +
      ((jm < 7) ? (jm - 1) * 31 : ((jm - 7) * 30) + 186);
    gy += 400 * Math.floor(days / 146097);
    days %= 146097;
    if(days > 36524){
      gy += 100 * Math.floor(--days / 36524);
      days %= 36524;
      if(days >= 365) days++;
    }
    gy += 4 * Math.floor(days / 1461);
    days %= 1461;
    if(days > 365){
      gy += Math.floor((days - 1) / 365);
      days = (days - 1) % 365;
    }
    let gd = days + 1;
    const isLeap = (gy % 4 === 0 && gy % 100 !== 0) || (gy % 400 === 0);
    const monthDays = [0, 31, isLeap ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
    let gm = 0;
    for(gm = 1; gm <= 12; gm++){
      if(gd <= monthDays[gm]) break;
      gd -= monthDays[gm];
    }
    return [gy, gm, gd];
  }

  function toEnglishDigitsKeepOthers(str){
    let out = '';
    for(const ch of String(str||'')){
      const fi = faNumsMap.indexOf(ch);
      const ai = arNumsMap.indexOf(ch);
      if(fi > -1) out += fi;
      else if(ai > -1) out += ai;
      else out += ch;
    }
    return out;
  }
  function parseJalaliDateStr(str){
    const s = toEnglishDigitsKeepOthers(str || '').trim();
    const parts = s.split(/[^\d]+/).filter(Boolean);
    if(parts.length < 3) return null;
    const jy = parseInt(parts[0], 10), jm = parseInt(parts[1], 10), jd = parseInt(parts[2], 10);
    if(!jy || !jm || !jd || jm < 1 || jm > 12 || jd < 1 || jd > 31) return null;
    return [jy, jm, jd];
  }
  function jalaliStrToTimestamp(str, endOfDay){
    const parsed = parseJalaliDateStr(str);
    if(!parsed) return null;
    const [gy, gm, gd] = jalaliToGregorian(parsed[0], parsed[1], parsed[2]);
    const d = endOfDay ? new Date(gy, gm - 1, gd, 23, 59, 59, 999) : new Date(gy, gm - 1, gd, 0, 0, 0, 0);
    return d.getTime();
  }
  function toJalaliInputValue(d){
    const [jy, jm, jd] = toJalali(d.getFullYear(), d.getMonth() + 1, d.getDate());
    const pad = (n) => String(n).padStart(2, '0');
    return toFa(`${jy}/${pad(jm)}/${pad(jd)}`);
  }

  // ---------- service reminder date math (add N months to a Jalali date) ----------
  function jalaliMonthLength(jy, jm){
    if(jm <= 6) return 31;
    if(jm <= 11) return 30;
    // اسفند: بسته به کبیسه بودن سال، ۲۹ یا ۳۰ روزه است؛ با رفت‌وبرگشت به میلادی تشخیص می‌دهیم
    const g = jalaliToGregorian(jy, 12, 30);
    const back = toJalali(g[0], g[1], g[2]);
    return (back[1] === 12 && back[2] === 30) ? 30 : 29;
  }
  function computeNextServiceFromDateStr(dateStr, months){
    const parsed = parseJalaliDateStr(dateStr);
    if(!parsed || !months || months <= 0) return null;
    const [jy, jm, jd] = parsed;
    const totalMonths = (jy * 12 + (jm - 1)) + months;
    const newJy = Math.floor(totalMonths / 12);
    const newJm = (totalMonths % 12) + 1;
    const newJd = Math.min(jd, jalaliMonthLength(newJy, newJm));
    const [gy, gm, gd] = jalaliToGregorian(newJy, newJm, newJd);
    const ts = new Date(gy, gm - 1, gd, 0, 0, 0, 0).getTime();
    const pad = (n) => String(n).padStart(2, '0');
    const dateStrOut = toFa(`${newJy}/${pad(newJm)}/${pad(newJd)}`);
    return { dateStr: dateStrOut, ts };
  }

  // ---------- panel collapse ----------
  window.togglePanel = function(id){
    const panel = document.getElementById(id);
    panel.classList.toggle('collapsed');
    const heading = panel.querySelector('h2');
    if(heading) heading.setAttribute('aria-expanded', String(!panel.classList.contains('collapsed')));
  };

  function showToast(msg, kind = "info"){
    let t = document.getElementById('miniToast');
    if(!t){
      t = document.createElement('div');
      t.id = 'miniToast';
      t.className = 'app-toast';
      document.body.appendChild(t);
    }
    t.dataset.kind = kind;
    t.setAttribute('role',kind === 'error' ? 'alert' : 'status');
    t.textContent = msg;
    t.classList.add('visible');
    clearTimeout(t._hideTimer);
    t._hideTimer = setTimeout(() => { t.classList.remove('visible'); }, kind === 'error' ? 6500 : 3500);
  }

  window.__showToast = showToast;

  // ---------- element refs ----------
  const el = (id) => document.getElementById(id);
  let documentSeller = null, currentTaxVersion = 2, draftController = null, saveInProgress = false, lastSaveFingerprint = null, historyInitialized = false;
  const companyFields = ['companyName','companyPhone','companyLandline','companyAddress','companyEconomicId','companyNationalId','companyPostalCode','companyCardNumber','companySheba','companyBankName','companyAccountHolder'];
  let logoDataUrl = InvoiceCore.safeLogo(storage.get('inv_logo'));

  // ---------- load persisted company settings ----------
  companyFields.forEach(id => {
    const v = storage.get('inv_' + id);
    if(v !== null) el(id).value = v;
  });
  companyFields.forEach(id => {
    el(id).addEventListener('input', () => { storage.set('inv_' + id, el(id).value); renderPreview(); });
  });

  // ---------- always-show-ids checkbox ----------
  el('alwaysShowIds').checked = storage.get('inv_alwaysShowIds') === '1';
  el('alwaysShowIds').addEventListener('change', () => {
    storage.set('inv_alwaysShowIds', el('alwaysShowIds').checked ? '1' : '0');
    renderPreview();
  });
  el('alwaysShowCustIds').checked = storage.get('inv_alwaysShowCustIds') === '1';
  el('alwaysShowCustIds').addEventListener('change', () => {
    storage.set('inv_alwaysShowCustIds', el('alwaysShowCustIds').checked ? '1' : '0');
    renderPreview();
  });

  function updateLogoPreviewBox(){
    const box = el('logoPreviewBox');
    const removeBtn = el('removeLogoBtn');
    if(logoDataUrl){
      const image = document.createElement('img');
      image.src = logoDataUrl; image.alt = 'لوگو'; box.replaceChildren(image);
      removeBtn.style.display = 'inline-block';
    } else {
      box.innerHTML = '<span>بدون لوگو</span>';
      removeBtn.style.display = 'none';
    }
  }
  updateLogoPreviewBox();

  el('logoInput').addEventListener('change', (e) => {
    const file = e.target.files && e.target.files[0];
    if(!file) return;
    if(file.size > 1.2*1024*1024){
      alert('حجم تصویر باید کمتر از ۱.۲ مگابایت باشد.');
      e.target.value = '';
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      logoDataUrl = InvoiceCore.safeLogo(reader.result);
      if(!logoDataUrl){ alert(LANG === 'en' ? 'Choose a PNG, JPEG, GIF or WebP image.' : 'یک تصویر PNG، JPEG، GIF یا WebP انتخاب کنید.'); e.target.value = ''; return; }
      storage.set('inv_logo', logoDataUrl);
      updateLogoPreviewBox();
      renderPreview();
    };
    reader.readAsDataURL(file);
  });
  el('removeLogoBtn').addEventListener('click', () => {
    logoDataUrl = '';
    storage.set('inv_logo', '');
    el('logoInput').value = '';
    updateLogoPreviewBox();
    renderPreview();
  });

  // ================= پک‌های شغل =================
  // هر شغل فقط یک «پک» است: لیست اقلام، دسته‌بندی‌ها، یادآوری پیش‌فرض، متن پایین فاکتور و فیلدهای اختصاصی.
  let customDefs = []; // تعریف فیلدهای اختصاصی فاکتور فعلی
  const JOB_PACKS = {
    ac: {
      id:'ac', icon:'❄️', name:'کولر گازی و سرمایش', name_en:'AC & cooling',
      example:'نصب، سرویس و شارژ گاز کولر', example_en:'AC install, service & gas charge',
      appTitle:'فاکتورساز خدمات کولر گازی', appTitle_en:'AC Service Invoice Generator',
      ph:{ company:['مثلاً: شرکت خدمات کولر گازی برتر','e.g. Best AC Services Co.'], preset:['مثلاً: تعویض والف برفک‌گیر','e.g. Replace defrost valve'], category:['مثلاً: نصب کولر تجاری','e.g. Commercial AC install'] },
      items: [
    'سرویس پنل داخلی','نصب و تعویض خازن','تعویض موتور دمپر',
    'سرویس کولر اسپلیت (یونیت داخلی و بیرونی)','لوله مسی، عایق و پرایمر',
    'هزینه نصب و وکیوم کولر اسپلیت','پایه کولر گازی','سوراخ‌کاری دیوار',
    'سرویس کولر اسپلیت','شارژ گاز تکمیلی','نشتی‌یابی، وکیوم و شارژ گاز',
    'تعمیر و تعویض سیم کنتاکتور','عیب‌یابی و تعویض خازن','سرویس کولر پنجره‌ای',
    'اجرت پک کردن و جمع‌آوری کولر','اجرت نصب کولر گازی','لوله مسی، عایق، پرایمر و کابل',
    'کابل ۵×۱.۵','پرایمر','شلنگ درین','جوشکاری دو سر',
    'تعمیر برد و هزینه باز و بسته کردن برد','کنترل همه‌کاره','ایاب و ذهاب',
    'تعویض کمپرسور','تعویض کاپاسیتور کمپرسور','شستشوی یونیت داخلی و بیرونی',
    'تعویض فیلتر هوا','تعویض فن (موتور پروانه)','تعویض ریموت کنترل',
    'نصب براکت یونیت بیرونی','کابل‌کشی برق کولر','بازدید و کارشناسی محل',
    'حمل و نقل کولر','تعویض ترموستات','تمیزکاری فیلتر و بدنه کولر',
    'تست عملکرد و بازدید نهایی پس از سرویس',
      ],
      categories: ['نصب', 'سرویس دوره‌ای', 'تعمیر فوری', 'سرویس عادی', 'بازدید و مشاوره'],
      units:['دستگاه','متر','عدد'], unitFor:{}, reminder:{ on:false, months:6 },
      defaultNote:'', defaultNote_en:'', fields:[], tr:[]
    },
    appliance: {
      id:'appliance', icon:'🧺', name:'تعمیرکار لوازم خانگی', name_en:'Home appliance repair',
      example:'یخچال، لباسشویی، ظرفشویی، کولر آبی', example_en:'Fridge, washer, dishwasher, evaporative cooler',
      appTitle:'فاکتورساز تعمیرات لوازم خانگی', appTitle_en:'Appliance Repair Invoice Generator',
      ph:{ company:['مثلاً: تعمیرات لوازم خانگی برتر','e.g. Best Appliance Repair'], preset:['مثلاً: تعویض شیر برقی لباسشویی','e.g. Replace washer inlet valve'], category:['مثلاً: تعمیر ساید بای ساید','e.g. Side-by-side fridge repair'] },
      itemsP:[['تعمیر یخچال و فریزر','Fridge & freezer repair'],['تعویض ترموستات یخچال','Fridge thermostat replacement'],['تعویض کمپرسور یخچال','Fridge compressor replacement'],['شارژ گاز یخچال','Fridge gas charge'],['تعویض موتور فن یخچال','Fridge fan motor replacement'],['تعویض لاستیک درِ یخچال','Fridge door gasket replacement'],['تعویض برد ماشین لباسشویی','Washing machine board replacement'],['تعویض پمپ تخلیه ماشین لباسشویی','Washer drain pump replacement'],['تعویض بلبرینگ ماشین لباسشویی','Washer bearing replacement'],['تعمیر ماشین ظرفشویی','Dishwasher repair'],['سرویس و شست‌وشوی کولر آبی','Evaporative cooler service & wash'],['تعویض پمپ کولر آبی','Evaporative cooler pump replacement'],['تعویض پوشال کولر آبی','Evaporative cooler pad replacement'],['تعمیر اجاق گاز','Gas stove repair'],['تعمیر جاروبرقی','Vacuum cleaner repair'],['بازدید و عیب‌یابی','Inspection & fault finding'],['قطعه یدکی','Spare part'],['ایاب و ذهاب','Travel']],
      catsP:[['تعمیر یخچال و فریزر','Fridge & freezer repair'],['تعمیر لباسشویی و ظرفشویی','Washer & dishwasher repair'],['کولر آبی','Evaporative cooler'],['اجاق گاز و سایر لوازم','Stoves & other appliances'],['تعمیر فوری','Urgent repair']],
      units:['عدد','دستگاه','ساعت','سری'], unitFor:{}, reminder:{ on:false, months:12 },
      defaultNote:'گارانتی قطعات و تعمیرات طبق مدت ذکرشده در ستون «گارانتی» است.', defaultNote_en:'Warranty on parts and repairs is as stated in the "Warranty" column.',
      fields:[{ id:'model', label:'مدل دستگاه', label_en:'Device model' },{ id:'serial', label:'شماره سریال دستگاه', label_en:'Device serial no.', ltr:true }], tr:[]
    },
    trades: {
      id:'trades', icon:'🔧', name:'لوله‌کش، برق‌کار و تأسیسات', name_en:'Plumber, electrician & building services',
      example:'لوله‌کشی، سیم‌کشی، پکیج و شوفاژ', example_en:'Plumbing, wiring, boilers & heating',
      appTitle:'فاکتورساز لوله‌کشی، برق و تأسیسات', appTitle_en:'Plumbing & Electrical Invoice Generator',
      ph:{ company:['مثلاً: خدمات تأسیساتی آریا','e.g. Aria Building Services'], preset:['مثلاً: تعویض شلنگ توالت','e.g. Replace toilet hose'], category:['مثلاً: سرویس پکیج','e.g. Boiler service'] },
      itemsP:[['لوله‌کشی آب','Water piping'],['رفع نشتی لوله','Pipe leak repair'],['تعویض شیرآلات','Faucet replacement'],['تعویض سیفون','Trap replacement'],['بازکردن لولهٔ مسدود','Unclogging a pipe'],['نصب توالت فرنگی','Toilet installation'],['نصب روشویی','Washbasin installation'],['نصب پکیج','Boiler installation'],['سرویس پکیج','Boiler service'],['شست‌وشوی رادیاتور','Radiator flushing'],['نصب کلید و پریز','Switch & socket installation'],['سیم‌کشی برق','Electrical wiring'],['تعویض کلید اتوماتیک (فیوز)','Circuit breaker replacement'],['نصب لوستر و روشنایی','Chandelier & lighting installation'],['عیب‌یابی برق','Electrical fault finding'],['دستمزد','Labour'],['قطعه و مواد','Parts & materials'],['ایاب و ذهاب','Travel']],
      catsP:[['لوله‌کشی','Plumbing'],['برق‌کاری','Electrical work'],['تأسیسات و پکیج','Heating & boilers'],['تعمیر فوری','Urgent repair'],['بازدید و برآورد','Inspection & estimate']],
      units:['متر','عدد','ساعت','روز'], unitFor:{ 'لوله‌کشی آب':'متر', 'سیم‌کشی برق':'متر' }, reminder:{ on:false, months:12 },
      defaultNote:'گارانتی کار و قطعات طبق مدت ذکرشده در جدول است.', defaultNote_en:'Warranty on work and parts is as stated in the table.',
      fields:[{ id:'site', label:'آدرس محل کار', label_en:'Job site address' }], tr:[]
    },
    garage: {
      id:'garage', icon:'🚗', name:'تعمیرگاه خودرو و موتور', name_en:'Car & motorcycle garage',
      example:'تعویض روغن، ترمز، برق خودرو، لاستیک', example_en:'Oil change, brakes, auto electrics, tyres',
      appTitle:'فاکتورساز تعمیرگاه خودرو', appTitle_en:'Garage Invoice Generator',
      ph:{ company:['مثلاً: تعمیرگاه مکانیکی نوین','e.g. Novin Auto Service'], preset:['مثلاً: تعویض روغن گیربکس','e.g. Gearbox oil change'], category:['مثلاً: تعمیر موتور','e.g. Engine repair'] },
      itemsP:[['تعویض روغن موتور','Engine oil change'],['تعویض فیلتر روغن','Oil filter replacement'],['تعویض فیلتر هوا','Air filter replacement'],['تعویض فیلتر بنزین','Fuel filter replacement'],['تعویض لنت ترمز','Brake pad replacement'],['تعویض دیسک ترمز','Brake disc replacement'],['تعویض شمع','Spark plug replacement'],['تعویض باتری','Battery replacement'],['تعویض تسمه تایم','Timing belt replacement'],['تعویض کلاچ','Clutch replacement'],['تعمیر گیربکس','Gearbox repair'],['تعویض کمک‌فنر','Shock absorber replacement'],['بالانس و تعویض لاستیک','Wheel balancing & tyre change'],['تنظیم موتور','Engine tune-up'],['عیب‌یابی با دستگاه دیاگ','Diagnostic scan'],['تعمیر برق خودرو','Auto electrical repair'],['تعمیر کولر خودرو','Car A/C repair'],['دستمزد','Labour'],['قطعه','Part'],['ایاب و ذهاب','Travel']],
      catsP:[['تعمیر مکانیکی','Mechanical repair'],['برق خودرو','Auto electrics'],['تعویض روغن و فیلتر','Oil & filter change'],['لاستیک و بالانس','Tyres & balancing'],['تعمیر فوری','Urgent repair']],
      units:['عدد','ست','لیتر','ساعت'], unitFor:{ 'تعویض روغن موتور':'لیتر' }, reminder:{ on:false, months:6 },
      defaultNote:'گارانتی قطعات و دستمزد طبق مدت ذکرشده در جدول است.', defaultNote_en:'Warranty on parts and labour is as stated in the table.',
      fields:[{ id:'plate', label:'پلاک خودرو', label_en:'Plate number', ltr:true },{ id:'carModel', label:'مدل خودرو', label_en:'Vehicle model' },{ id:'km', label:'کیلومتر', label_en:'Odometer (km)', ltr:true }], tr:[]
    },
    digital: {
      id:'digital', icon:'📱', name:'تعمیر موبایل و کامپیوتر', name_en:'Phone & computer repair',
      example:'ال‌سی‌دی، باتری، نصب ویندوز، لپ‌تاپ', example_en:'Screens, batteries, Windows install, laptops',
      appTitle:'فاکتورساز تعمیرات موبایل و کامپیوتر', appTitle_en:'Phone & Computer Repair Invoice Generator',
      ph:{ company:['مثلاً: تعمیرات موبایل و لپ‌تاپ پارس','e.g. Pars Phone & Laptop Repair'], preset:['مثلاً: تعویض اسپیکر','e.g. Replace speaker'], category:['مثلاً: تعمیر تبلت','e.g. Tablet repair'] },
      itemsP:[['تعویض ال‌سی‌دی موبایل','Phone screen replacement'],['تعویض گلس','Glass replacement'],['تعویض باتری','Battery replacement'],['تعویض فلت شارژ','Charging flex replacement'],['تعمیر برد موبایل','Phone board repair'],['تعمیر نرم‌افزاری و فلش','Software repair & flashing'],['تعویض ال‌سی‌دی لپ‌تاپ','Laptop screen replacement'],['تعویض کیبورد لپ‌تاپ','Laptop keyboard replacement'],['تعویض هارد یا SSD','HDD / SSD replacement'],['ارتقای رم','RAM upgrade'],['نصب ویندوز و نرم‌افزار','Windows & software installation'],['ویروس‌کشی و بهینه‌سازی','Virus removal & optimisation'],['تعمیر برد لپ‌تاپ','Laptop board repair'],['تعمیر منبع تغذیه','Power supply repair'],['بازیابی اطلاعات','Data recovery'],['قطعه','Part'],['بازدید و عیب‌یابی','Inspection & fault finding']],
      catsP:[['تعمیر موبایل','Phone repair'],['تعمیر لپ‌تاپ و کامپیوتر','Laptop & PC repair'],['نرم‌افزار','Software'],['بازیابی اطلاعات','Data recovery'],['تعمیر فوری','Urgent repair']],
      units:['عدد','دستگاه','ساعت'], unitFor:{}, reminder:{ on:false, months:6 },
      defaultNote:'گارانتی طبق مدت ذکرشده در جدول است. مسئولیت پشتیبان‌گیری از اطلاعات بر عهدهٔ مشتری است.', defaultNote_en:'Warranty is as stated in the table. Backing up data is the customer responsibility.',
      fields:[{ id:'model', label:'مدل دستگاه', label_en:'Device model' },{ id:'imei', label:'سریال / IMEI', label_en:'Serial / IMEI', ltr:true }], tr:[]
    },
    building: {
      id:'building', icon:'🎨', name:'نقاش، کفپوش، کابینت‌ساز و نجار', name_en:'Painter, flooring, cabinet maker & carpenter',
      example:'پروژه‌ای و بر اساس متر مربع، پیش‌فاکتور و بیعانه', example_en:'Project work priced per m², proforma & deposit',
      appTitle:'فاکتورساز نقاشی، کفپوش و نجاری', appTitle_en:'Painting, Flooring & Carpentry Invoice Generator',
      ph:{ company:['مثلاً: گروه بازسازی ساختمان نگین','e.g. Negin Renovation Group'], preset:['مثلاً: اجرای رنگ اکریلیک','e.g. Acrylic paint application'], category:['مثلاً: بازسازی آشپزخانه','e.g. Kitchen renovation'] },
      itemsP:[['اجرای رنگ پلاستیک','Plastic paint application'],['اجرای رنگ روغنی','Oil paint application'],['بتونه‌کاری و آماده‌سازی دیوار','Wall filling & preparation'],['نصب کاغذ دیواری','Wallpaper installation'],['نصب پارکت لمینت','Laminate flooring installation'],['نصب کاشی و سرامیک','Tile & ceramic installation'],['اجرای سقف کاذب','False ceiling'],['ساخت و نصب کابینت','Cabinet making & installation'],['نصب درب و چهارچوب','Door & frame installation'],['تعمیرات نجاری','Carpentry repairs'],['دستمزد روزانه','Daily labour'],['مصالح','Materials'],['حمل مصالح','Material transport']],
      catsP:[['نقاشی ساختمان','Building painting'],['کفپوش','Flooring'],['کابینت و نجاری','Cabinets & carpentry'],['بازسازی','Renovation'],['بازدید و برآورد','Inspection & estimate']],
      units:['متر مربع','متر','روز','عدد','نفر'], unitFor:{ 'اجرای رنگ پلاستیک':'متر مربع','اجرای رنگ روغنی':'متر مربع','بتونه‌کاری و آماده‌سازی دیوار':'متر مربع','نصب کاغذ دیواری':'متر مربع','نصب پارکت لمینت':'متر مربع','نصب کاشی و سرامیک':'متر مربع','اجرای سقف کاذب':'متر مربع','ساخت و نصب کابینت':'متر','دستمزد روزانه':'روز' }, reminder:{ on:false, months:12 },
      defaultNote:'بیعانه بخشی از مبلغ کل است و مانده پس از تحویل کار پرداخت می‌شود.', defaultNote_en:'The deposit is part of the total; the balance is paid on completion.',
      fields:[{ id:'project', label:'آدرس پروژه', label_en:'Project address' },{ id:'area', label:'متراژ پروژه (متر مربع)', label_en:'Project area (m²)', ltr:true }], tr:[]
    },
    cleaning: {
      id:'cleaning', icon:'🧹', name:'نظافت، باغبانی و باربری', name_en:'Cleaning, gardening & moving',
      example:'ساعتی یا روزانه، مشتری‌های تکراری', example_en:'Hourly or daily jobs, repeat customers',
      appTitle:'فاکتورساز نظافت و باربری', appTitle_en:'Cleaning & Moving Invoice Generator',
      ph:{ company:['مثلاً: شرکت خدمات نظافتی پاک‌آیین','e.g. Pakayin Cleaning Services'], preset:['مثلاً: نظافت پس از بازسازی','e.g. Post-renovation cleaning'], category:['مثلاً: نظافت شرکت‌ها','e.g. Office cleaning'] },
      itemsP:[['نظافت منزل','House cleaning'],['نظافت ساختمان نوساز','New building cleaning'],['نظافت راه‌پله و پارکینگ','Stairwell & parking cleaning'],['شست‌وشوی موکت و فرش','Carpet washing'],['شست‌وشوی مبل','Sofa washing'],['سمپاشی و ضدعفونی','Pest control & disinfection'],['هرس درختان و باغبانی','Tree pruning & gardening'],['چمن‌زنی','Lawn mowing'],['باربری و حمل اثاثیه','Moving & furniture transport'],['اجارهٔ کامیونت','Van rental'],['کارگر باربری','Moving labourer'],['بسته‌بندی اثاثیه','Packing furniture'],['دستمزد روزانه','Daily labour']],
      catsP:[['نظافت','Cleaning'],['باغبانی','Gardening'],['باربری','Moving'],['سرویس دوره‌ای','Periodic service'],['بازدید و برآورد','Inspection & estimate']],
      units:['ساعت','روز','نفر','متر مربع','سرویس'], unitFor:{ 'نظافت منزل':'ساعت', 'کارگر باربری':'نفر', 'دستمزد روزانه':'روز' }, reminder:{ on:true, months:1 },
      defaultNote:'برای تکرار سرویس با ما تماس بگیرید.', defaultNote_en:'Contact us to repeat the service.',
      fields:[{ id:'site', label:'آدرس محل کار', label_en:'Job site address' },{ id:'when', label:'زمان انجام کار', label_en:'Job date / time' }], tr:[]
    },
    freelance: {
      id:'freelance', icon:'💻', name:'فریلنسر (طراح، عکاس، برنامه‌نویس)', name_en:'Freelancer (designer, photographer, developer)',
      example:'پیش‌فاکتور، پروژه‌ای یا ساعتی', example_en:'Proforma, project-based or hourly',
      appTitle:'فاکتورساز فریلنسر', appTitle_en:'Freelancer Invoice Generator',
      ph:{ company:['مثلاً: استودیو طراحی آوا','e.g. Ava Design Studio'], preset:['مثلاً: طراحی بروشور','e.g. Brochure design'], category:['مثلاً: مشاوره برندینگ','e.g. Branding consultation'] },
      itemsP:[['طراحی لوگو','Logo design'],['طراحی هویت بصری','Brand identity design'],['طراحی سایت','Website design'],['برنامه‌نویسی','Programming'],['پشتیبانی ماهانه','Monthly support'],['عکاسی','Photography'],['ویرایش ویدئو','Video editing'],['تولید محتوا','Content creation'],['مشاوره','Consulting'],['طراحی پوستر و بنر','Poster & banner design'],['ترجمه','Translation'],['بازبینی و اصلاحات اضافه','Extra revisions']],
      catsP:[['پروژه‌ای','Project-based'],['ساعتی','Hourly'],['پشتیبانی ماهانه','Monthly support'],['مشاوره','Consulting']],
      units:['ساعت','پروژه','ماه','عدد','صفحه'], unitFor:{ 'برنامه‌نویسی':'ساعت', 'مشاوره':'ساعت', 'پشتیبانی ماهانه':'ماه', 'طراحی لوگو':'پروژه', 'طراحی سایت':'پروژه' }, reminder:{ on:false, months:1 },
      defaultNote:'تحویل نهایی پس از تسویهٔ مانده انجام می‌شود.', defaultNote_en:'Final delivery is made after the balance is settled.',
      fields:[{ id:'projectTitle', label:'عنوان پروژه', label_en:'Project title' },{ id:'deadline', label:'مهلت تحویل', label_en:'Delivery deadline' }], tr:[]
    },
    general: {
      id:'general', icon:'🧾', name:'سایر مشاغل', name_en:'Other businesses',
      example:'هر کار خدماتی یا فروش کالا', example_en:'Any service or goods business',
      appTitle:'فاکتورساز', appTitle_en:'Invoice Generator',
      ph:{ company:['مثلاً: نام شرکت یا فروشگاه شما','e.g. Your company or shop name'], preset:['مثلاً: خدمات ویژه','e.g. Special service'], category:['مثلاً: پروژهٔ ویژه','e.g. Special project'] },
      itemsP:[['دستمزد','Labour'],['قطعه و مواد','Parts & materials'],['ایاب و ذهاب','Travel'],['بازدید و مشاوره','Inspection & consultation'],['خدمات','Services']],
      catsP:[['خدمات','Services'],['فروش کالا','Goods sale'],['پروژه','Project']],
      units:['عدد','ساعت','روز'], unitFor:{}, reminder:{ on:false, months:6 },
      defaultNote:'', defaultNote_en:'', fields:[], tr:[]
    },
  };

  Object.values(JOB_PACKS).forEach(p => {
    if(p.itemsP){ p.items = p.itemsP.map(x => x[0]); p.tr = p.tr.concat(p.itemsP); }
    if(p.catsP){ p.categories = p.catsP.map(x => x[0]); p.tr = p.tr.concat(p.catsP); }
    (p.fields || []).forEach(f => p.tr.push([f.label, f.label_en]));
    p.tr.push([p.name, p.name_en], [p.example, p.example_en], [p.appTitle, p.appTitle_en]);
    if(p.defaultNote) p.tr.push([p.defaultNote, p.defaultNote_en]);
    Object.values(p.ph).forEach(x => p.tr.push(x));
    p.tr.forEach(pair => { if(pair[0] && pair[1] && !EX.has(nk(pair[0]))) EX.set(nk(pair[0]), pair[1]); });
  });
  // کاربران قبلی (که داده دارند) به‌طور پیش‌فرض روی «کولر گازی» می‌مانند؛ کاربر تازه در اولین ورود شغلش را انتخاب می‌کند
  const JOB_KEY = 'inv_job';
  if(storage.get(JOB_KEY) === null && ['inv_records','inv_companyName','inv_presets_base','inv_categories_base','inv_last_number','inv_logo','inv_design'].some(k => storage.get(k) !== null)) storage.set(JOB_KEY, 'ac');
  const needsJobChoice = storage.get(JOB_KEY) === null;
  function currentJobId(){ const id = storage.get(JOB_KEY); return JOB_PACKS[id] ? id : 'general'; }
  function currentPack(){ return JOB_PACKS[currentJobId()]; }

  // ---------- توابع پک شغل، نوع سند و فیلدهای اختصاصی ----------
  const JX = (fa, en) => LANG === 'en' ? en : fa;
  function docLabel(r){ return (r && r.docType === 'proforma') ? (LANG === 'en' ? 'Proforma' : 'پیش\u200cفاکتور') : (LANG === 'en' ? 'Invoice' : 'فاکتور'); }
  function docTypeNow(){ return el('docType').value === 'proforma' ? 'proforma' : 'invoice'; }
  function nextPfNumber(){
    const last = Math.max(parseInt(storage.get('inv_last_pf') || '0', 10) || 0, getLastUsedInvoiceNumber('proforma') || 0);
    return last + 1;
  }
  function setDocType(type, opts){
    opts = opts || {};
    const pf = type === 'proforma';
    el('docType').value = pf ? 'proforma' : 'invoice';
    document.querySelectorAll('#docTypeBtns .status-btn').forEach(b => b.classList.toggle('active', b.getAttribute('data-doc') === (pf ? 'proforma' : 'invoice')));
    el('proformaValidityRow').style.display = pf ? '' : 'none';
    el('paidStatusField').style.display = pf ? 'none' : '';
    el('depositLabel').textContent = pf ? 'بیعانهٔ درخواستی در پیش\u200cفاکتور (ریال، اختیاری)' : 'بیعانه / پیش‌پرداخت دریافتی (ریال، اختیاری)';
    if(pf){ el('paidStatus').value = ''; syncPaidStatusButtons(); }
    if(!opts.keepNumber) el('invNumber').value = pf ? nextPfNumber() : nextInvoiceNumber();
    renderInvNumberHint(); renderPreview(); updatePdfNamePreview();
  }

  function packFieldDefs(){ return (currentPack().fields || []).map(f => ({ id:f.id, label:f.label, label_en:f.label_en, ltr:!!f.ltr })); }
  const cfLabel = (d) => (LANG === 'en' && d.label_en) ? d.label_en : d.label;
  function renderCustomFields(defs, vals){
    customDefs = defs || []; vals = vals || {};
    const box = el('customFieldsInputs');
    box.innerHTML = customDefs.map(d => '<div class="field"><label>' + escapeHtml(cfLabel(d)) + '</label><input type="text" data-cf="' + escapeHtml(d.id) + '" autocomplete="off" value="' + escapeHtml(vals[d.id] || '') + '"' + (d.ltr ? ' dir="ltr" style="text-align:left;"' : '') + '></div>').join('');
    el('customFieldsWrap').style.display = customDefs.length ? '' : 'none';
    box.querySelectorAll('input').forEach(i => i.addEventListener('input', renderPreview));
  }
  function readCustomFields(){
    const out = [];
    customDefs.forEach(d => {
      const inp = Array.from(document.querySelectorAll('#customFieldsInputs input[data-cf]')).find(i => i.getAttribute('data-cf') === d.id);
      const v = inp ? inp.value.trim() : '';
      if(v) out.push({ id:d.id, label:d.label, label_en:d.label_en, ltr:!!d.ltr, value:v });
    });
    return out;
  }
  function customFieldValues(){ const o = {}; readCustomFields().forEach(x => { o[x.id] = x.value; }); return o; }

  // ---------- invoice number ----------
  function nextInvoiceNumber(){
    const last = parseInt(storage.get('inv_last_number') || '1000', 10);
    return Math.max(last,getLastUsedInvoiceNumber('invoice') || 1000) + 1;
  }
  el('invNumber').value = nextInvoiceNumber();
  el('invDate').value = todayJalaliString();

  // ---------- generic date up/down stepper (works even if the keyboard only types English digits) ----------
  function shiftDateField(inputId, deltaDays, onAfterChange){
    const input = el(inputId);
    let parsed = parseJalaliDateStr(input.value);
    if(!parsed){
      const now = new Date();
      parsed = toJalali(now.getFullYear(), now.getMonth() + 1, now.getDate());
    }
    const [gy, gm, gd] = jalaliToGregorian(parsed[0], parsed[1], parsed[2]);
    const d = new Date(gy, gm - 1, gd);
    d.setDate(d.getDate() + deltaDays);
    input.value = toJalaliInputValue(d);
    if(onAfterChange) onAfterChange();
  }
  function wireDateStepper(inputId, upBtnId, downBtnId, onAfterChange){
    el(upBtnId).addEventListener('click', () => shiftDateField(inputId, 1, onAfterChange));
    el(downBtnId).addEventListener('click', () => shiftDateField(inputId, -1, onAfterChange));
    el(inputId).addEventListener('keydown', (e) => {
      if(e.key === 'ArrowUp'){ e.preventDefault(); shiftDateField(inputId, 1, onAfterChange); }
      else if(e.key === 'ArrowDown'){ e.preventDefault(); shiftDateField(inputId, -1, onAfterChange); }
    });
  }
  wireDateStepper('invDate', 'invDateUpBtn', 'invDateDownBtn', () => { renderPreview(); updateServiceReminderPreview(); });

  // ---------- service reminder: form UI ----------
  function updateServiceReminderPreview(){
    const enabled = el('serviceReminderEnabled').checked;
    el('serviceReminderMonthsRow').style.display = enabled ? 'grid' : 'none';
    if(!enabled) return;
    const months = Number(el('serviceReminderMonths').value) || 0;
    const preview = el('nextServiceDatePreview');
    if(months <= 0){ preview.textContent = 'تعداد ماه را وارد کنید'; return; }
    const computed = computeNextServiceFromDateStr(el('invDate').value, months);
    preview.textContent = computed ? computed.dateStr : 'تاریخ فاکتور نامعتبر است';
  }
  {
    const savedDefaultMonths = storage.get('inv_default_reminder_months');
    el('serviceReminderMonths').value = savedDefaultMonths || '6';
  }
  el('serviceReminderEnabled').addEventListener('change', updateServiceReminderPreview);
  el('serviceReminderMonths').addEventListener('input', () => {
    storage.set('inv_default_reminder_months', el('serviceReminderMonths').value.trim());
    updateServiceReminderPreview();
  });
  digitsOnly(el('serviceReminderMonths'));
  updateServiceReminderPreview();

  // ---------- suggested item presets (editable list) ----------
  const DEFAULT_PRESETS = JOB_PACKS.ac.items;

  // مدل ذخیره‌سازی: یک لیست پایه (base) که با «ذخیره» بزرگ‌تر می‌شود و برای همیشه می‌ماند،
  // به‌علاوه یک لیست حذف‌شده‌ها (removed) که فقط با دکمهٔ ✕ ساخته می‌شود.
  // «بازگردانی به لیست پیش‌فرض» فقط حذف‌شده‌ها را برمی‌گرداند؛ هر چیزی که با «ذخیره» اضافه شده همیشه در لیست پایه می‌ماند.
  function loadBasePresets(){
    try{
      const raw = storage.get('inv_presets_base');
      if(raw === null){ const d0 = currentPack().items.slice(); saveBasePresets(d0); return d0; }
      const arr = JSON.parse(raw);
      return Array.isArray(arr) ? arr : currentPack().items.slice();
    }catch(e){ return currentPack().items.slice(); }
  }
  function saveBasePresets(arr){ storage.set('inv_presets_base', JSON.stringify(arr)); }
  function loadRemovedDefaults(){
    try{ return JSON.parse(storage.get('inv_presets_removed') || '[]'); }catch(e){ return []; }
  }
  function saveRemovedDefaults(arr){ storage.set('inv_presets_removed', JSON.stringify(arr)); }

  function loadPresets(){
    const base = loadBasePresets();
    const removed = loadRemovedDefaults();
    return base.filter(p => !removed.includes(p));
  }

  // مهاجرت یک‌باره از قالب‌های ذخیره‌سازی قدیمی‌تر، در صورت وجود داده قدیمی
  (function migrateOldPresetFormats(){
    if(storage.get('inv_presets_base') !== null) return;
    const oldCustom = storage.get('inv_presets_custom');
    const oldSingle = storage.get('inv_presets');
    if(oldCustom !== null){
      try{
        const custom = JSON.parse(oldCustom) || [];
        saveBasePresets(DEFAULT_PRESETS.concat(custom.filter(p => !DEFAULT_PRESETS.includes(p))));
      }catch(e){ saveBasePresets(DEFAULT_PRESETS); }
    } else if(oldSingle !== null){
      try{
        const arr = JSON.parse(oldSingle);
        if(Array.isArray(arr)) saveBasePresets(DEFAULT_PRESETS.concat(arr.filter(p => !DEFAULT_PRESETS.includes(p))));
      }catch(e){ /* نادیده گرفتن داده خراب */ }
    }
  })();

  function addPresetValue(val){
    val = val.trim();
    if(!val) return;
    const base = loadBasePresets();
    if(!base.includes(val)){
      base.push(val);
      saveBasePresets(base);
    }
    // اگر قبلاً حذف شده بود، از فهرست حذف‌شده‌ها برش می‌داریم تا دوباره دیده شود
    saveRemovedDefaults(loadRemovedDefaults().filter(p => p !== val));
  }
  function removePresetValue(val){
    const removed = loadRemovedDefaults();
    if(!removed.includes(val)) removed.push(val);
    saveRemovedDefaults(removed);
  }
  function permanentDeletePreset(val){
    saveBasePresets(loadBasePresets().filter(p => p !== val));
    saveRemovedDefaults(loadRemovedDefaults().filter(p => p !== val));
  }

  function renderDatalist(){
    const presets = loadPresets();
    el('commonItemsList').innerHTML = presets.map(p => `<option value="${escapeHtml(p)}">`).join('');
  }

  function renderPresetManagerList(){
    const presets = loadPresets();
    const wrap = el('presetManagerList');
    if(presets.length === 0){
      wrap.innerHTML = '<div class="hint">لیست خالی است.</div>';
      return;
    }
    wrap.innerHTML = presets.map(p => `
      <span class="preset-chip">
        ${escapeHtml(p)}
        <button type="button" data-val="${escapeHtml(p)}" title="حذف موقت (با «بازگردانی به پیش‌فرض» برمی‌گردد)">✕</button>
        <button type="button" class="perm-del" data-val="${escapeHtml(p)}" title="حذف همیشگی (حتی با بازگردانی هم برنمی‌گردد)">🗑</button>
      </span>`).join('');
  }

  el('addPresetBtn').addEventListener('click', () => {
    const input = el('newPresetInput');
    const val = input.value.trim();
    if(!val) return;
    if(loadPresets().includes(val)){
      showToast('این مورد از قبل در لیست موجود است');
      return;
    }
    addPresetValue(val);
    input.value = '';
    renderDatalist();
    renderPresetManagerList();
    showToast('به لیست اضافه و ذخیره شد');
  });
  el('newPresetInput').addEventListener('keydown', (e) => {
    if(e.key === 'Enter'){ e.preventDefault(); el('addPresetBtn').click(); }
  });

  el('presetManagerList').addEventListener('click', (e) => {
    const permBtn = e.target.closest('button.perm-del');
    if(permBtn){
      const val = permBtn.getAttribute('data-val');
      if(!confirm(`«${val}» برای همیشه از لیست حذف شود؟ حتی با «بازگردانی به پیش‌فرض» هم برنمی‌گردد.`)) return;
      permanentDeletePreset(val);
      renderDatalist();
      renderPresetManagerList();
      return;
    }
    const btn = e.target.closest('button[data-val]');
    if(!btn) return;
    removePresetValue(btn.getAttribute('data-val'));
    renderDatalist();
    renderPresetManagerList();
  });

  el('resetPresetsBtn').addEventListener('click', () => {
    if(!confirm('همه موارد حذف‌شده به لیست برمی‌گردند (شامل مواردی که خودتان با دکمهٔ «ذخیره» اضافه کرده بودید؛ موارد حذف‌شدهٔ همیشگی برنمی‌گردند). ادامه می‌دهید؟')) return;
    saveRemovedDefaults([]);
    renderDatalist();
    renderPresetManagerList();
  });

  renderDatalist();
  renderPresetManagerList();

  // ---------- invoice categories (tags for internal classification & later filtering) ----------
  const DEFAULT_CATEGORIES = JOB_PACKS.ac.categories;

  function loadCategoryBase(){
    try{
      const raw = storage.get('inv_categories_base');
      if(raw === null){ const c0 = currentPack().categories.slice(); saveCategoryBase(c0); return c0; }
      const arr = JSON.parse(raw);
      return Array.isArray(arr) ? arr : currentPack().categories.slice();
    }catch(e){ return currentPack().categories.slice(); }
  }
  function saveCategoryBase(arr){ storage.set('inv_categories_base', JSON.stringify(arr)); }
  function loadCategoryRemoved(){
    try{ return JSON.parse(storage.get('inv_categories_removed') || '[]'); }catch(e){ return []; }
  }
  function saveCategoryRemoved(arr){ storage.set('inv_categories_removed', JSON.stringify(arr)); }
  function loadCategories(){
    const base = loadCategoryBase();
    const removed = loadCategoryRemoved();
    return base.filter(c => !removed.includes(c));
  }
  function addCategoryValue(val){
    val = val.trim();
    if(!val) return;
    const base = loadCategoryBase();
    if(!base.includes(val)){ base.push(val); saveCategoryBase(base); }
    saveCategoryRemoved(loadCategoryRemoved().filter(c => c !== val));
  }
  function removeCategoryValue(val){
    const removed = loadCategoryRemoved();
    if(!removed.includes(val)) removed.push(val);
    saveCategoryRemoved(removed);
  }
  function permanentDeleteCategory(val){
    saveCategoryBase(loadCategoryBase().filter(c => c !== val));
    saveCategoryRemoved(loadCategoryRemoved().filter(c => c !== val));
  }

  function renderCategoryManagerList(){
    const cats = loadCategories();
    const wrap = el('categoryManagerList');
    if(cats.length === 0){
      wrap.innerHTML = '<div class="hint">لیست خالی است.</div>';
      return;
    }
    wrap.innerHTML = cats.map(c => `
      <span class="preset-chip">
        ${escapeHtml(c)}
        <button type="button" data-val="${escapeHtml(c)}" title="حذف موقت (با «بازگردانی به پیش‌فرض» برمی‌گردد)">✕</button>
        <button type="button" class="perm-del" data-val="${escapeHtml(c)}" title="حذف همیشگی (حتی با بازگردانی هم برنمی‌گردد)">🗑</button>
      </span>`).join('');
  }

  // برچسب‌های دسته‌بندی به‌صورت آرایهٔ JSON در همان فیلد مخفی ذخیره می‌شوند تا چند دسته هم‌زمان قابل انتخاب باشند
  function categoriesOf(record){
    if(record && Array.isArray(record.categories) && record.categories.length) return record.categories;
    if(record && record.category) return [record.category]; // سازگاری با رکوردهای قدیمی تک‌دسته‌ای
    return [];
  }
  function getSelectedCategories(){
    try{ const arr = JSON.parse(el('invoiceCategory').value || '[]'); return Array.isArray(arr) ? arr : []; }
    catch(e){ return []; }
  }
  function setSelectedCategories(arr){ el('invoiceCategory').value = JSON.stringify(arr); }

  function renderCategoryButtons(){
    const cats = loadCategories();
    const selected = getSelectedCategories();
    const panel = el('categoryDropdownPanel');
    const label = el('categoryDropdownLabel');

    // متن دکمهٔ اصلی
    if(selected.length === 0) label.textContent = 'بدون دسته‌بندی';
    else if(selected.length === 1) label.textContent = selected[0];
    else label.textContent = `${toFa(selected.length)} دسته انتخاب شده: ${selected.join('، ')}`;

    // محتوای پنل کشویی
    if(cats.length === 0){
      panel.innerHTML = '<div class="dropdown-select-empty">هنوز دسته‌بندی‌ای تعریف نشده؛ از بخش «مدیریت دسته‌بندی‌های فاکتور» اضافه کنید.</div>';
      return;
    }
    panel.innerHTML = cats.map((c, i) => `
      <label class="dropdown-select-option">
        <input type="checkbox" data-cat="${escapeHtml(c)}" ${selected.includes(c) ? 'checked' : ''}>
        ${escapeHtml(c)}
      </label>`).join('') +
      (selected.length ? '<button type="button" class="dropdown-select-clear" id="categoryClearBtn">پاک کردن انتخاب</button>' : '');
  }

  function toggleCategoryDropdown(forceOpen){
    const dd = el('categoryDropdown');
    const shouldOpen = forceOpen !== undefined ? forceOpen : !dd.classList.contains('open');
    dd.classList.toggle('open', shouldOpen);
  }
  el('categoryDropdownTrigger').addEventListener('click', (e) => {
    e.stopPropagation();
    toggleCategoryDropdown();
  });
  el('categoryDropdownPanel').addEventListener('click', (e) => {
    e.stopPropagation(); // با هر تیک، پنل بسته نشود تا چند مورد پشت‌سرهم انتخاب شود
    const clearBtn = e.target.closest('#categoryClearBtn');
    if(clearBtn){
      setSelectedCategories([]);
      renderCategoryButtons();
      return;
    }
    const checkbox = e.target.closest('input[data-cat]');
    if(!checkbox) return;
    const cat = checkbox.getAttribute('data-cat');
    let selected = getSelectedCategories();
    selected = checkbox.checked ? selected.concat([cat]) : selected.filter(c => c !== cat);
    setSelectedCategories(selected);
    renderCategoryButtons();
  });
  document.addEventListener('click', (e) => {
    const dd = el('categoryDropdown');
    if(dd.classList.contains('open') && !dd.contains(e.target)) toggleCategoryDropdown(false);
  });
  document.addEventListener('keydown', (e) => {
    if(e.key === 'Escape') toggleCategoryDropdown(false);
  });

  function getCategoryFilterSelection(){
    try{ const arr = JSON.parse(storage.get('inv_records_category_filter') || '[]'); return Array.isArray(arr) ? arr : []; }
    catch(e){ return []; }
  }
  function setCategoryFilterSelection(arr){ storage.set('inv_records_category_filter', JSON.stringify(arr)); }
  function renderCategoryFilterButtons(){
    const cats = loadCategories();
    // اگر دسته‌بندیِ فیلترشده دیگر وجود نداشته باشد (حذف شده)، از انتخاب فیلتر حذفش کن
    const selected = getCategoryFilterSelection().filter(c => cats.includes(c));
    setCategoryFilterSelection(selected);
    let html = `<button type="button" class="btn outline sm${selected.length === 0 ? ' active' : ''}" data-cat-filter="__all__">همه</button>`;
    html += cats.map(c =>
      `<button type="button" class="btn outline sm${selected.includes(c) ? ' active' : ''}" data-cat-filter="${escapeHtml(c)}">${escapeHtml(c)}</button>`
    ).join('');
    el('categoryFilterBtns').innerHTML = html;
  }
  el('categoryFilterBtns').addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-cat-filter]');
    if(!btn) return;
    const val = btn.getAttribute('data-cat-filter');
    if(val === '__all__'){
      setCategoryFilterSelection([]);
    } else {
      let selected = getCategoryFilterSelection();
      selected = selected.includes(val) ? selected.filter(c => c !== val) : selected.concat([val]);
      setCategoryFilterSelection(selected);
    }
    renderCategoryFilterButtons();
    renderRecordsList(el('recordSearch').value);
  });

  el('addCategoryBtn').addEventListener('click', () => {
    const input = el('newCategoryInput');
    const val = input.value.trim();
    if(!val) return;
    if(loadCategories().includes(val)){
      showToast('این دسته‌بندی از قبل وجود دارد');
      return;
    }
    addCategoryValue(val);
    input.value = '';
    renderCategoryManagerList();
    renderCategoryButtons();
    renderCategoryFilterButtons();
    showToast('دسته‌بندی اضافه و ذخیره شد');
  });
  el('newCategoryInput').addEventListener('keydown', (e) => {
    if(e.key === 'Enter'){ e.preventDefault(); el('addCategoryBtn').click(); }
  });
  el('categoryManagerList').addEventListener('click', (e) => {
    const permBtn = e.target.closest('button.perm-del');
    if(permBtn){
      const val = permBtn.getAttribute('data-val');
      if(!confirm(`«${val}» برای همیشه از لیست دسته‌بندی‌ها حذف شود؟ حتی با «بازگردانی به پیش‌فرض» هم برنمی‌گردد.`)) return;
      permanentDeleteCategory(val);
      renderCategoryManagerList();
      renderCategoryButtons();
      renderCategoryFilterButtons();
      return;
    }
    const btn = e.target.closest('button[data-val]');
    if(!btn) return;
    removeCategoryValue(btn.getAttribute('data-val'));
    renderCategoryManagerList();
    renderCategoryButtons();
    renderCategoryFilterButtons();
  });
  el('resetCategoriesBtn').addEventListener('click', () => {
    if(!confirm('همه دسته‌بندی‌های حذف‌شده به لیست برمی‌گردند (شامل مواردی که خودتان با دکمهٔ «ذخیره» اضافه کرده بودید؛ موارد حذف‌شدهٔ همیشگی برنمی‌گردند). ادامه می‌دهید؟')) return;
    saveCategoryRemoved([]);
    renderCategoryManagerList();
    renderCategoryButtons();
    renderCategoryFilterButtons();
  });

  renderCategoryManagerList();
  renderCategoryButtons();
  renderCategoryFilterButtons();

  // ---------- items ----------
  let itemSeq = 0;
  function addItemRow(desc, qty, price, detail, useCustomTax, customTaxPercent, unit, warranty){
    itemSeq++;
    const rid = 'item-' + itemSeq;
    const wrap = document.createElement('div');
    wrap.className = 'item-row';
    wrap.id = rid;
    const taxOn = !!useCustomTax;
    wrap.innerHTML = `
      <div class="item-row-main">
        <div class="it-desc-wrap">
          <input type="text" class="it-desc" placeholder="شرح کالا / خدمات (یا از فهرست انتخاب کنید)" value="${escapeHtml(desc||'')}" autocomplete="off">
          <div class="item-suggest-panel"></div>
        </div>
        <input type="text" class="it-qty" inputmode="decimal" placeholder="تعداد (اعشاری هم مجاز است)" value="${escapeHtml(qty === undefined || qty === null ? 1 : qty)}">
        <input type="text" class="it-unit" list="commonUnitsList" placeholder="واحد" value="${escapeHtml(unit || '')}" title="واحد این ردیف (اختیاری، مثلاً دستگاه، متر، عدد، کیلوگرم)">
        <input type="text" class="it-price" inputmode="numeric" placeholder="قیمت واحد (ریال)" value="${price ? groupThousands(price) : ''}">
        <button type="button" class="remove-btn" title="حذف ردیف">✕</button>
      </div>
      <input type="text" class="it-detail" placeholder="جزئیات بیشتر این ردیف (اختیاری)" value="${escapeHtml(detail||'')}">
      <div class="item-tax-row">
        <input type="text" class="it-warranty" placeholder="گارانتی (مثلاً ۳ ماه)" title="گارانتی این ردیف (اختیاری؛ اگر پر شود، ستون «گارانتی» روی فاکتور چاپ می‌شود)" value="${escapeHtml(warranty || '')}">
        <label class="item-tax-toggle">
          <input type="checkbox" class="it-tax-toggle" ${taxOn ? 'checked' : ''}>
          🧾 مالیات جداگانه برای این ردیف
        </label>
        <input type="text" class="it-tax-percent" inputmode="numeric" placeholder="٪ مالیات این ردیف" value="${escapeHtml(customTaxPercent !== undefined && customTaxPercent !== null ? customTaxPercent : '')}" style="display:${taxOn ? 'block' : 'none'};">
      </div>
    `;
    el('itemsWrap').appendChild(wrap);
    wrap.querySelector('.remove-btn').addEventListener('click', () => { wrap.remove(); renderPreview(); });
    {
      const wordsBox = document.createElement('div');
      wordsBox.className = 'money-words';
      wrap.querySelector('.item-row-main').insertAdjacentElement('afterend', wordsBox);
      moneyInput(wrap.querySelector('.it-price'), wordsBox);
    }
    decimalQtyInput(wrap.querySelector('.it-qty'));
    const taxToggle = wrap.querySelector('.it-tax-toggle');
    const taxInput = wrap.querySelector('.it-tax-percent');
    digitsOnly(taxInput);
    taxToggle.addEventListener('change', () => {
      taxInput.style.display = taxToggle.checked ? 'block' : 'none';
      if(taxToggle.checked) taxInput.focus();
      renderPreview();
    });
    wrap.querySelectorAll('input').forEach(inp => inp.addEventListener('input', renderPreview));

    // ---- پیشنهاد شرح کالا/خدمات (جایگزین datalist بومی، فقط پیشنهاد می‌دهد و خودش چیزی پر نمی‌کند) ----
    const descInput = wrap.querySelector('.it-desc');
    const descSuggestPanel = wrap.querySelector('.item-suggest-panel');
    function renderItemDescSuggestions(){
      const q = descInput.value.trim().toLowerCase();
      const allPresets = loadPresets();
      const matches = q ? allPresets.filter(p => p.toLowerCase().includes(q)) : allPresets;
      if(matches.length === 0){ descSuggestPanel.classList.remove('open'); descSuggestPanel.innerHTML = ''; return; }
      descSuggestPanel.innerHTML = matches.map(p => `<div class="item-suggest-item">${escapeHtml(p)}</div>`).join('');
      descSuggestPanel.classList.add('open');
    }
    descInput.addEventListener('input', renderItemDescSuggestions);
    descInput.addEventListener('focus', renderItemDescSuggestions);
    descInput.addEventListener('click', renderItemDescSuggestions);
    descSuggestPanel.addEventListener('mousedown', (e) => {
      const item = e.target.closest('.item-suggest-item');
      if(!item) return;
      e.preventDefault();
      descInput.value = item.textContent;
      { const uf = (currentPack().unitFor || {})[item.textContent]; const ui = wrap.querySelector('.it-unit'); if(uf && ui && !ui.value.trim()) ui.value = uf; }
      descSuggestPanel.classList.remove('open');
      descSuggestPanel.innerHTML = '';
      renderPreview();
    });

    return wrap;
  }
  function readItems(includeIncomplete = false){
    const rows = document.querySelectorAll('#itemsWrap .item-row');
    const items = [];
    rows.forEach(row => {
      const description = row.querySelector('.it-desc').value.trim();
      const detail = row.querySelector('.it-detail').value.trim();
      const qty = Number(row.querySelector('.it-qty').value) || 0;
      const unit = row.querySelector('.it-unit').value.trim();
      const unitPrice = Number(normalizeDigits(row.querySelector('.it-price').value)) || 0;
      const useCustomTax = row.querySelector('.it-tax-toggle').checked;
      const customTaxPercent = useCustomTax ? (Number(row.querySelector('.it-tax-percent').value) || 0) : null;
      const warranty = row.querySelector('.it-warranty').value.trim();
      if(description || includeIncomplete) items.push({description, detail, qty, unit, unitPrice, useCustomTax, customTaxPercent, warranty});
    });
    return items;
  }
  el('addItemBtn').addEventListener('click', () => { addItemRow(); renderPreview(); });
  addItemRow('', 1, '');

  ['discount','deposit','proformaDays','taxPercent','note','invNumber','invDate','custName','custPhone','custLandline','custAddress','custEconomicId','custNationalId','custPostalCode','paidStatus'].forEach(id => {
    el(id).addEventListener('input', renderPreview);
    el(id).addEventListener('change', renderPreview);
  });

  // digits-only helper
  function digitsOnly(input){
    input.addEventListener('input', () => {
      const cleaned = normalizeDigits(input.value);
      if(cleaned !== input.value) input.value = cleaned;
    });
  }
  ['companyEconomicId','companyNationalId','companyPostalCode','custPhone','custEconomicId','custNationalId','custPostalCode','taxPercent','invNumber','overdueDays','proformaDays'].forEach(id => digitsOnly(el(id)));
  moneyInput(el('discount'));
  moneyInput(el('deposit'));
  moneyInput(el('netProfit'));
  function decimalQtyInput(input){
    input.addEventListener('input', () => {
      let v = toEnglishDigitsKeepOthers(input.value);
      v = v.replace(/[^0-9.]/g, '');
      const firstDot = v.indexOf('.');
      if(firstDot !== -1){
        v = v.slice(0, firstDot + 1) + v.slice(firstDot + 1).replace(/\./g, '');
      }
      if(v !== input.value) input.value = v;
    });
  }

  // ---------- totals ----------
  function computeTotals(){
    const items = readItems();
    const taxPercent = Math.max(0, Number(el('taxPercent').value) || 0);
    const totals = InvoiceCore.totals(items, normalizeDigits(el('discount').value), taxPercent, currentTaxVersion !== 2);
    const deposit = Math.min(totals.grandTotal, Math.max(0, Number(normalizeDigits(el('deposit').value)) || 0));
    return Object.assign(totals, { items, taxPercent, hasMixedTax: items.some(it => it.useCustomTax), deposit, balance: totals.grandTotal - deposit });
  }

  // ---------- render preview ----------
  function fitContactLine(root){
    const line = root.querySelector('.inv-brand-sub');
    if(!line) return;
    line.style.removeProperty('font-size');
    if(!line.clientWidth) return;
    const baseSize = parseFloat(line.ownerDocument.defaultView.getComputedStyle(line).fontSize);
    if(line.scrollWidth > line.clientWidth){
      let size = baseSize * (line.clientWidth - 1) / line.scrollWidth;
      line.style.fontSize = size + 'px';
      // Account for font rounding and the flex header's updated available width.
      for(let attempt = 0; attempt < 8 && line.scrollWidth > line.clientWidth; attempt++){
        size *= Math.max(0.1, (line.clientWidth - 1) / line.scrollWidth);
        line.style.fontSize = size + 'px';
      }
    }
  }

  function renderPreview(){
    const t = computeTotals();
    const payStatus = el('paidStatus').value; // '' | 'paid' | 'unpaid'

    const showVat = el('showVatColumn').checked;
    const showUnit = el('showUnitColumn').checked;
    const showRowTotal = el('showRowTotalColumn').checked;
    const showWarranty = t.items.some(it => it.warranty);
    // Distribute the complete set of visible columns within the page width.
    // Fixed pixel widths used to add up to more than a narrow invoice could hold.
    const columnTotal = 7 + 30 + 7 + (showUnit?7:0) + 14 + 14 + (showVat?12:0) + (showRowTotal?14:0) + (showWarranty?10:0);
    const columnWidth = weight => (100 * weight / columnTotal).toFixed(4) + '%';
    const isPf = el('docType').value === 'proforma';
    const pfDays = Math.max(0, Number(el('proformaDays').value) || 0);
    const extraHtml = readCustomFields().map(x => '<div><div class="lbl">' + escapeHtml((LANG === 'en' && x.label_en) ? x.label_en : x.label) + '</div><div class="val" dir="auto">' + escapeHtml(x.value) + '</div></div>').join('');
    const rows = t.items.map((it, idx) => {
      const lineTotal = it.qty * it.unitPrice;
      const rowRate = it.useCustomTax ? Math.max(0, Number(it.customTaxPercent) || 0) : t.taxPercent;
      const lineVat = t.lineTaxes[idx];
      const vatLabel = it.useCustomTax ? `${formatMoney(lineVat)}<div class="item-detail-line">(٪${toFa(rowRate)} جداگانه)</div>` : formatMoney(lineVat);
      const unitLabel = it.unit ? escapeHtml(it.unit) : '—';
      const rowGrandTotal = t.lineNet[idx] + lineVat;
      return `
      <tr>
        <td class="c-center">${toFa(idx+1)}</td>
        <td>${escapeHtml(it.description)}${it.detail ? `<div class="item-detail-line">${escapeHtml(it.detail)}</div>` : ''}</td>
        <td class="c-center">${toFa(it.qty)}</td>
        ${showUnit ? `<td class="c-center">${unitLabel}</td>` : ''}
        <td class="c-left">${formatMoney(it.unitPrice)}</td>
        <td class="c-left">${formatMoney(lineTotal)}</td>
        ${showVat ? `<td class="c-left">${vatLabel}</td>` : ''}
        ${showRowTotal ? `<td class="c-left">${formatMoney(rowGrandTotal)}</td>` : ''}
        ${showWarranty ? `<td class="c-center">${it.warranty ? escapeHtml(it.warranty) : '—'}</td>` : ''}
      </tr>`;
    }).join('') || `<tr class="empty-row"><td colspan="${5 + (showUnit?1:0) + (showVat?1:0) + (showRowTotal?1:0)}">هنوز ردیفی اضافه نشده است</td></tr>`;

    const seller = currentSeller();
    const companyName = escapeHtml(seller.fields.companyName || 'نام شرکت شما');
    const companyAddress = escapeHtml(seller.fields.companyAddress || '—');
    const pendingOffline = !!(historyInitialized && editingRecordId && window.Cloud && Cloud.active() && loadRecords().some(r=>r.id===editingRecordId && !Number.isInteger(r._rev)));
    const companyPhone = escapeHtml(seller.fields.companyPhone || '—');
    const companyLandline = seller.fields.companyLandline || '';
    const economicId = seller.fields.companyEconomicId.trim();
    const nationalId = seller.fields.companyNationalId.trim();
    const postalCode = seller.fields.companyPostalCode.trim();
    const alwaysShowIds = seller.showIds;
    const showEconomic = economicId || alwaysShowIds;
    const showNational = nationalId || alwaysShowIds;
    const showPostal = postalCode || alwaysShowIds;
    const idsRow = (showEconomic || showNational || showPostal) ? `
      <div class="inv-brand-ids">
        ${showEconomic ? '<span>شماره اقتصادی: ' + (economicId ? toFa(escapeHtml(economicId)) : '—') + '</span>' : ''}
        ${showNational ? '<span>شناسه ملی: ' + (nationalId ? toFa(escapeHtml(nationalId)) : '—') + '</span>' : ''}
        ${showPostal ? '<span>کد پستی: ' + (postalCode ? toFa(escapeHtml(postalCode)) : '—') + '</span>' : ''}
      </div>` : '';
    const logoHtml = seller.logo ? `<img src="${escapeHtml(InvoiceCore.safeLogo(seller.logo))}" alt="لوگو">` : '';

    const custEconomicId = el('custEconomicId').value.trim();
    const custNationalId = el('custNationalId').value.trim();
    const custPostalCode = el('custPostalCode').value.trim();
    const alwaysShowCustIds = el('alwaysShowCustIds').checked;
    const custShowEconomic = custEconomicId || alwaysShowCustIds;
    const custShowNational = custNationalId || alwaysShowCustIds;
    const custShowPostal = custPostalCode || alwaysShowCustIds;

    el('invoiceSheet').setAttribute('data-doc', isPf ? 'proforma' : 'invoice');
    el('invoiceSheet').setAttribute('data-paid', (!isPf && payStatus === 'paid') ? 'paid' : '');
    el('invoiceSheet').innerHTML = `
      ${(!isPf && payStatus === 'paid') ? `<div class="inv-stamp">${LANG === 'en' ? 'PAID' : 'پرداخت‌شده'}</div>` : ''}
      <div class="inv-header">
        <div class="inv-brand">
          ${logoHtml}
          <div>
            <div class="inv-brand-name">${companyName}</div>
            <div class="inv-brand-sub">${companyAddress} &nbsp;|&nbsp; ${JX('همراه','Mobile')}: <bdi dir="ltr">${companyPhone}</bdi>${companyLandline ? ` &nbsp;|&nbsp; ${JX('ثابت','Landline')}: <bdi dir="ltr">${escapeHtml(companyLandline)}</bdi>` : ''}</div>
            ${idsRow}
          </div>
        </div>
        <div class="inv-meta">
          <div class="num"><span class="num-l">${isPf ? LX('پیش\u200cفاکتور شماره', 'Proforma No.') : LX('فاکتور شماره', 'Invoice No.')}</span> <span class="num-n">${escapeHtml(toFa(el('invNumber').value || ''))}</span></div>
          <div>تاریخ: ${escapeHtml(el('invDate').value || '')}</div>
          ${pendingOffline ? `<div class="inv-badge">${JX('شماره موقت – در انتظار تایید سرور','Provisional – pending server confirmation')}</div>` : ''}
          ${isPf && pfDays > 0 ? `<div>اعتبار: ${toFa(pfDays)} روز</div>` : ''}
          <div>${isPf ? '<span class="inv-badge">📝 پیش\u200cفاکتور</span>' : (payStatus ? `<span class="inv-badge ${escapeHtml(payStatus)}">${payStatus === 'paid' ? '✅ پرداخت‌شده' : '⏳ پرداخت‌نشده'}</span>` : '')}</div>
        </div>
      </div>

      <div class="cust-box">
        <div><div class="lbl">نام مشتری</div><div class="val">${escapeHtml(el('custName').value || '—')}</div></div>
        <div><div class="lbl">شماره تماس</div><div class="val">${[el('custPhone').value.trim(),el('custLandline').value.trim()].filter(Boolean).map(phone=>`<bdi dir="ltr">${escapeHtml(phone)}</bdi>`).join(' · ') || '—'}</div></div>
        <div style="grid-column:1/-1;"><div class="lbl">آدرس</div><div class="val">${escapeHtml(el('custAddress').value || '—')}</div></div>
        ${custShowEconomic ? `<div><div class="lbl">شماره اقتصادی</div><div class="val">${custEconomicId ? escapeHtml(custEconomicId) : '—'}</div></div>` : ''}
        ${custShowNational ? `<div><div class="lbl">شناسه/شماره ملی</div><div class="val">${custNationalId ? escapeHtml(custNationalId) : '—'}</div></div>` : ''}
        ${custShowPostal ? `<div><div class="lbl">کد پستی</div><div class="val">${custPostalCode ? escapeHtml(custPostalCode) : '—'}</div></div>` : ''}
        ${extraHtml}
      </div>

      <table class="inv-table">
        <thead>
          <tr>
            <th style="width:${columnWidth(7)};">ردیف</th>
            <th style="width:${columnWidth(30)};">شرح کالا / خدمات</th>
            <th style="width:${columnWidth(7)};">تعداد / مقدار</th>
            ${showUnit ? `<th style="width:${columnWidth(7)};">واحد</th>` : ''}
            <th style="width:${columnWidth(14)};">مبلغ واحد (ریال)</th>
            <th style="width:${columnWidth(14)};">قیمت کل (ریال)</th>
            ${showVat ? `<th style="width:${columnWidth(12)};">ارزش افزوده (ریال)</th>` : ''}
            ${showRowTotal ? `<th style="width:${columnWidth(14)};">جمع کل ردیف (ریال)</th>` : ''}
            ${showWarranty ? `<th style="width:${columnWidth(10)};">گارانتی</th>` : ''}
          </tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>

      <div class="inv-totals">
        <div><span>جمع کل</span><span>${formatMoney(t.subtotal)} ریال</span></div>
        <div class="subtle"><span>مبلغ تخفیف</span><span>${t.discount>0?'−':''}${formatMoney(t.discount)} ریال</span></div>
        <div class="divider"></div>
        <div><span>مبلغ کل پس از تخفیف</span><span>${formatMoney(t.afterDiscount)} ریال</span></div>
        <div class="subtle"><span>جمع مالیات و عوارض${t.hasMixedTax ? ' (نرخ‌های متفاوت)' : ' (' + toFa(t.taxPercent) + '٪)'}</span><span>${formatMoney(t.taxAmount)} ریال</span></div>
        <div class="grand"><span>${isPf ? 'مبلغ نهایی برآوردی' : 'مبلغ نهایی قابل پرداخت'}</span><span>${formatMoney(t.grandTotal)} ریال</span></div>
        ${t.deposit > 0 ? `<div class="subtle"><span>${isPf ? 'بیعانهٔ درخواستی' : 'بیعانه دریافتی'}</span><span>${formatMoney(t.deposit)} ریال</span></div><div class="balance"><span>${isPf ? 'مانده پس از بیعانه' : 'مانده قابل پرداخت'}</span><span>${formatMoney(t.balance)} ریال</span></div>` : ''}
      </div>

      ${(seller.fields.companyCardNumber.trim() || seller.fields.companySheba.trim() || seller.fields.companyBankName.trim() || seller.fields.companyAccountHolder.trim()) ? `
      <div class="inv-payment-box">
        <span class="ipb-title">اطلاعات پرداخت:</span>
        ${seller.fields.companyAccountHolder.trim() ? `<span class="ipb-item"><span class="lbl">به نام</span> <span class="val rtl-text">${escapeHtml(seller.fields.companyAccountHolder.trim())}</span></span>` : ''}
        ${seller.fields.companyBankName.trim() ? `<span class="ipb-item"><span class="lbl">بانک</span> <span class="val rtl-text">${escapeHtml(seller.fields.companyBankName.trim())}</span></span>` : ''}
        ${seller.fields.companyCardNumber.trim() ? `<span class="ipb-item"><span class="lbl">کارت</span> <span class="val">${escapeHtml(seller.fields.companyCardNumber.trim())}</span></span>` : ''}
        ${seller.fields.companySheba.trim() ? `<span class="ipb-item"><span class="lbl">شبا</span> <span class="val">${escapeHtml(seller.fields.companySheba.trim())}</span></span>` : ''}
      </div>` : ''}

      ${el('note').value.trim() ? `<div class="inv-note"><b>توضیحات:</b> ${escapeHtml(el('note').value.trim())}</div>` : ''}

      <div class="inv-footer">
        <div class="sig">امضای کارشناس<div class="sig-line"></div></div>
        <div class="sig">امضا/مهر مشتری<div class="sig-line"></div></div>
      </div>
      ${el('showEditHistory').checked ? InvoiceHistory.printed(currentHistoryRecord(), historyOptions(false)) : ''}
      ${window.__licBrand ? window.__licBrand() : ''}
    `;

    refreshAllMoneyWords();

    renderEditorHistory();
    fitContactLine(el('invoiceSheet'));

    // mini totals in the sticky action bar
    el('totalsMini').innerHTML = `
      <div><span>جمع کل</span><span>${formatMoney(t.subtotal)} ریال</span></div>
      <div><span>مالیات${t.hasMixedTax ? ' (نرخ‌های متفاوت)' : ' (' + toFa(t.taxPercent) + '٪)'}</span><span>${formatMoney(t.taxAmount)} ریال</span></div>
      <div class="grand"><span>مبلغ نهایی</span><span>${formatMoney(t.grandTotal)} ریال</span></div>
      ${t.deposit > 0 ? `<div><span>${isPf ? 'بیعانهٔ درخواستی' : 'بیعانه دریافتی'}</span><span>${formatMoney(t.deposit)} ریال</span></div><div><span>${isPf ? 'مانده پس از بیعانه' : 'مانده قابل پرداخت'}</span><span>${formatMoney(t.balance)} ریال</span></div>` : ''}
    `;
  }

  // ---------- fit invoice onto a single A4 page ----------
  // اگر تعداد ردیف‌های فاکتور زیاد شود، ارتفاع محتوا از یک برگه A4 بیشتر می‌شود و باعث می‌شود
  // خروجی PDF دو صفحه‌ای شود. این تابع ارتفاع واقعی محتوا را (با همان اندازه‌ای که هنگام چاپ
  // رندر می‌شود) اندازه می‌گیرد و در صورت لزوم یک ضریب کوچک‌نمایی محاسبه می‌کند تا کل فاکتور
  // در یک صفحه جا شود. این ضریب با متغیر CSS ‎--print-scale‎ روی خود #invoiceSheet اعمال می‌شود
  // (فقط در حالت چاپ، طبق قاعده @media print بالا).
  function computePrintFitScale(){
    const MM_TO_PX = 3.7795275591;
    const PAGE_MARGIN_MM = 10;   // با @page margin هماهنگ است
    const SHEET_PADDING_MM = 6;  // با پدینگ #invoiceSheet در حالت چاپ هماهنگ است
    const availableHeightPx = (297 - 2*PAGE_MARGIN_MM - 2*SHEET_PADDING_MM) * MM_TO_PX;
    const contentWidthPx = (210 - 2*PAGE_MARGIN_MM - 2*SHEET_PADDING_MM) * MM_TO_PX;

    const original = el('invoiceSheet');
    const clone = original.cloneNode(true);
    clone.removeAttribute('id');
    clone.style.position = 'absolute';
    clone.style.visibility = 'hidden';
    clone.style.pointerEvents = 'none';
    clone.style.left = '-99999px';
    clone.style.top = '0';
    clone.style.padding = '0';
    clone.style.border = 'none';
    clone.style.width = contentWidthPx + 'px';
    clone.style.minHeight = '0';
    document.body.appendChild(clone);
    const measuredHeight = clone.scrollHeight;
    document.body.removeChild(clone);

    if(measuredHeight <= availableHeightPx) return 1;
    // کمی حاشیه اطمینان (۲٪) تا گرد شدن اعداد باعث سرریز به صفحه دوم نشود
    const scale = (availableHeightPx / measuredHeight) * 0.98;
    return Math.max(0.4, scale);
  }
  function applyPrintFitScale(){
    const scale = computePrintFitScale();
    el('invoiceSheet').style.setProperty('--print-scale', scale);
  }

  // ---------- print / PDF ----------
  // ---------- نام فایل PDF ----------
  function sanitizeFileName(s){
    return String(s || '').replace(/[\\/:*?"<>|]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 120);
  }
  function buildPdfFileName(){
    if(el('customPdfNameToggle').checked){
      const custom = sanitizeFileName(el('customPdfName').value);
      if(custom) return custom;
    }
    const addr = sanitizeFileName(el('custAddress').value);
    const date = toFa(sanitizeFileName(el('invDate').value.replace(/[\/\\]/g, '-')));
    const base = addr || sanitizeFileName(el('custName').value) || (T('فاکتور') + ' ' + (el('invNumber').value || ''));
    return [base, date].filter(Boolean).join(' - ');
  }
  function updatePdfNamePreview(){
    const on = el('customPdfNameToggle').checked;
    el('customPdfName').style.display = on ? 'block' : 'none';
    el('pdfNamePreview').innerHTML = 'نام فایل: <bdi style="unicode-bidi:isolate;">' + escapeHtml(buildPdfFileName()) + '</bdi><bdi style="unicode-bidi:isolate; direction:ltr;">.pdf</bdi>';
  }
  el('customPdfNameToggle').checked = storage.get('inv_custom_pdf_name_on') === '1';
  el('customPdfNameToggle').addEventListener('change', () => {
    storage.set('inv_custom_pdf_name_on', el('customPdfNameToggle').checked ? '1' : '0');
    if(el('customPdfNameToggle').checked) el('customPdfName').focus();
    updatePdfNamePreview();
  });
  ['customPdfName', 'custAddress', 'custName', 'invDate', 'invNumber'].forEach(id => {
    el(id).addEventListener('input', updatePdfNamePreview);
  });
  updatePdfNamePreview();
  el('showEditHistory').checked = storage.get('inv_show_edit_history') === '1';
  el('showEditHistory').addEventListener('change', () => { storage.set('inv_show_edit_history', el('showEditHistory').checked ? '1' : '0'); renderPreview(); });

  function looksLikeNewInvoice(orig, cur){
    // ویرایش‌های معمولی (مبلغ، تعداد، توضیحات، غلط املایی، وضعیت پرداخت) آزادند.
    // اما اگر شمارهٔ فاکتور عوض شود، یا هم نام و هم تلفن مشتری عوض شود، یا بیشتر اقلام عوض شوند، یعنی فاکتور جدید است.
    if((orig.docType || 'invoice') === (cur.docType || 'invoice') && normalizeDigits(orig.invNumber) !== normalizeDigits(cur.invNumber)) return true;
    const sameName = String(orig.custName || '').trim() === String(cur.custName || '').trim();
    const samePhone = normalizeDigits(orig.custPhone) === normalizeDigits(cur.custPhone);
    if(!sameName && !samePhone) return true;
    const oldD = (orig.items || []).map(i => String(i.description || '').trim()).filter(Boolean);
    const newD = (cur.items || []).map(i => String(i.description || '').trim()).filter(Boolean);
    if(oldD.length){
      const kept = oldD.filter(d => newD.includes(d)).length;
      if(kept < oldD.length / 2) return true;
    }
    return false;
  }

  // قفل لایسنس + ثبت فاکتور؛ هم برای PDF و هم برای ارسال. فقط ساخت «فاکتور جدید» سهمیه مصرف می‌کند.
  // حالت حساب آنلاین: قانون سهمیه/اشتراک فقط در سرور (RPC save_invoice) اجرا می‌شود؛ اگر سرور رد کند هیچ چیز ذخیره نمی‌شود.
  function currentSeller(){
    return InvoiceDocuments.seller(documentSeller || companySnapshot());
  }
  function historyOptions(details){
    return { en:LANG === 'en', details:!!details, online:!!(window.Cloud && Cloud.active()),
      available:!!(window.Cloud && Cloud.editTrackingEnabled && Cloud.editTrackingEnabled()) };
  }
  function currentHistoryRecord(){ return historyInitialized && editingRecordId ? loadRecords().find(r => r.id === editingRecordId) : null; }
  function renderEditorHistory(){
    if(!historyInitialized) return;
    const record = currentHistoryRecord(), panel = el('invoiceHistory');
    panel.hidden = !record;
    panel.innerHTML = record ? InvoiceHistory.render(record, historyOptions(true)) : '';
  }
  function editorFingerprint(){ return JSON.stringify(collectFormData(true)); }
  function commitSavedRecord(record, res){
    record = InvoiceDocuments.clone(res && res.record ? res.record : record);
    if(res){ record.id = res.id; record._rev = res.rev; if(res.editMeta) record.editMeta = InvoiceDocuments.clone(res.editMeta); }
    const records = loadRecords();
    const idx = records.findIndex(r => r.id === record.id);
    if(!(window.Cloud && Cloud.active())) record.editMeta = InvoiceHistory.next(idx === -1 ? null : records[idx], record);
    if(idx === -1) records.unshift(record); else records[idx] = record;
    saveRecordsArr(records, { noSync:true });
    editingRecordId = record.id;
    editingBaseRev = record._rev ?? null;
    invoiceBrandFree = !!record.brandFree;
    el('editingBanner').style.display = 'flex';
    window.__cloudRefreshUI();
    return record;
  }
  function hideEditConflict(){ el('editConflict').hidden = true; }
  function showEditConflict(){
    const banner = el('editConflict');
    banner.hidden = false;
    el('editConflictText').textContent = JX('این فاکتور در دستگاه دیگری تغییر کرده یا حذف شده است. پیش نویس شما حفظ شده است.', 'This invoice was changed or deleted on another device. Your draft is retained.');
    el('editConflictReload').textContent = JX('دریافت نسخه سرور', 'Load server version');
    el('editConflictCopy').textContent = JX('ادامه به عنوان فاکتور جدید', 'Continue as new invoice');
    banner.scrollIntoView({block:'center'});
  }
  el('editConflictReload').addEventListener('click', async () => {
    if(!confirm(JX('نسخه سرور باز شود و پیش نویس فعلی کنار گذاشته شود؟','Load the server version and discard the current draft?'))) return;
    await Cloud.pull();
    const latest = loadRecords().find(r => r.id === editingRecordId);
    if(!latest || (latest._rev ?? null) === editingBaseRev){ showToast(JX('دریافت نسخه جدید انجام نشد. اتصال اینترنت را بررسی کنید.','Could not retrieve a newer version. Check your connection.'),'error'); return; }
    draftController.clear(); loadRecordIntoForm(latest);
  });
  el('editConflictCopy').addEventListener('click', () => {
    editingRecordId = null; editingBaseRev = null; lastSaveFingerprint = null;
    el('editingBanner').style.display = 'none'; hideEditConflict();
    el('invNumber').value = docTypeNow() === 'proforma' ? nextPfNumber() : nextInvoiceNumber();
    renderPreview(); draftController.save();
  });
  function editorStatus(key){
    const messages = {
      pending:['در حال ذخیره پیش‌نویس…','Saving draft…'],
      saved:['پیش‌نویس روی این دستگاه ذخیره شد','Draft saved on this device'],
      temporary:['پیش‌نویس فقط در حافظه موقت است؛ پشتیبان بگیرید','Draft is temporary; download a backup'],
      restored:['پیش‌نویس قبلی بازیابی شد','Previous draft restored'],
      saving:['در حال ثبت فاکتور…','Saving invoice…'],
      queued:['ثبت آفلاین؛ منتظر همگام‌سازی','Saved offline; awaiting sync'],
      registered:['فاکتور ذخیره شد','Invoice saved']
    };
    el('saveStatus').textContent = messages[key] ? messages[key][LANG === 'en' ? 1 : 0] : '';
  }
  async function cloudPassAndSave(built){
    if(!Cloud.loggedIn()){ Cloud.openAuth(JX('برای ذخیرهٔ فاکتور و دریافت PDF وارد حساب شوید.', 'Sign in to save the invoice and export the PDF.')); return null; }
    const manual = !built.existing && Cloud.offlineNumbering();
    if(manual) built.record.offlineNumberRequested = true;
    const res = await Cloud.saveInvoice(built.record, { baseRev: built.baseRev });
    if(!res.ok && res.error === 'offline' && !built.existing){
      if(!validManualNumber(built.record.invNumber,built.record.docType,built.record.id)) return null;
      if(!(await Cloud.queueNewInvoice(built.record,res.requestId))){ showToast(JX('ثبت آفلاین ممکن نشد؛ پیش‌نویس حفظ شد.','Offline save failed; draft retained.'),'error'); return null; }
      return commitSavedRecord(built.record);
    }
    if(!res.ok){ Cloud.handleSaveError(res); if(res.error === "stale_revision" || res.error === "invoice_deleted") showEditConflict(); return null; }
    return commitSavedRecord(built.record, res);
  }
  async function passLicenseAndSave(options){
    options = options || {};
    if(saveInProgress) return false;
    if(editingRecordId && window.Cloud && Cloud.active()){
      const current = loadRecords().find(r => r.id === editingRecordId);
      if(!current || (current._rev ?? null) !== editingBaseRev){
        if(draftController) draftController.save();
        showEditConflict(); return false;
      }
    }
    if(!options.force && editingRecordId && lastSaveFingerprint === editorFingerprint() && loadRecords().some(r => r.id === editingRecordId)) return true;
    if(editingRecordId && window.Cloud && Cloud.active()){
      const pending = loadRecords().find(r=>r.id===editingRecordId);
      if(pending && !Number.isInteger(pending._rev)){
        if(lastSaveFingerprint===editorFingerprint()) return true;
        showToast(JX('برای ویرایش این فاکتور منتظر همگام‌سازی باشید.','Wait for this invoice to sync before editing.'),'error'); return false;
      }
    }
    const built = saveCurrentAsRecord({ dryRun:true });
    if(!built) return false;
    if(!built.existing && (!window.Cloud || !Cloud.active() || Cloud.offlineNumbering()) && !validManualNumber(built.record.invNumber,built.record.docType,built.record.id)) return false;
    if(!built.record.items.length || built.record.items.some(item => !Number.isFinite(item.qty) || item.qty <= 0 || !Number.isFinite(item.unitPrice))){
      showToast(JX('حداقل یک قلم با تعداد معتبر وارد کنید.', 'Add at least one item with a valid positive quantity.'),'error');
      return false;
    }
    const fingerprint = editorFingerprint();
    saveInProgress = true;
    if(draftController) draftController.save();
    const controls = Array.from(document.querySelectorAll('.form-col input,.form-col textarea,.form-col select,.form-col button,#printBtn,#shareBtn,#saveInvoiceBtn'));
    const disabled = controls.map(node => node.disabled);
    controls.forEach(node => { node.disabled = true; });
    document.querySelector('.layout').setAttribute('aria-busy', 'true');
    editorStatus('saving');
    let saved = null;
    try{
      built.record = await InvoiceDocuments.prepare(built.record);
      if(window.Cloud && Cloud.active()) saved = await cloudPassAndSave(built);
      else {
        let forked = false;
        if(window.__licOn && window.__licOn()){
          forked = !!built.existing && !(await window.__licIsUnlimited()) && looksLikeNewInvoice(built.existing, built.record);
          if(!(await window.__licGate(!built.existing || forked))) return false;
        }
        if(forked){ built.record.id = crypto.randomUUID(); delete built.record._rev; built.record.savedAt = Date.now(); }
        saved = commitSavedRecord(built.record);
      }
      if(!saved) return false;
      // Never reread an edited form as the record acknowledged by the server.
      if(editorFingerprint() !== fingerprint){
        if(draftController) draftController.save();
        showToast(JX('فاکتور ثبت شد؛ تغییرات جدید فرم هنوز پیش‌نویس هستند.', 'Invoice saved; newer form changes are still a draft.'));
        return false;
      }
      if(InvoiceHistory.content(saved) !== InvoiceHistory.content(built.record) || saved.paidStatus !== built.record.paidStatus) loadRecordIntoForm(saved);
      documentSeller = saved.sellerSnapshot;
      lastSaveFingerprint = editorFingerprint();
      if(draftController) draftController.clear();
      editorStatus(window.Cloud && Cloud.active() && !Number.isInteger(saved._rev) ? 'queued' : 'registered');
      if(options.force) showToast(window.Cloud && Cloud.active() && !Number.isInteger(saved._rev) ? JX('فاکتور روی دستگاه ثبت شد و منتظر ارسال است.','Invoice saved locally, waiting to sync.') : JX('فاکتور با موفقیت ذخیره شد','Invoice saved successfully'),'success');
      renderPreview();
      return true;
    }catch(error){
      showToast(JX('ذخیره انجام نشد؛ پیش‌نویس حفظ شده است. حجم لوگو و اتصال را بررسی کنید.', 'Save failed; your draft is kept. Check the logo size and connection.'),'error');
      return false;
    }finally{
      saveInProgress = false;
      controls.forEach((node, i) => { node.disabled = disabled[i]; });
      document.querySelector('.layout').removeAttribute('aria-busy');
      if(!saved && draftController) draftController.save();
      renderInvNumberHint();
    }
  }
  el('saveInvoiceBtn').addEventListener('click', () => passLicenseAndSave({ force:true }));
  el('useCurrentSellerBtn').addEventListener('click', () => {
    documentSeller = null; renderPreview(); if(draftController) draftController.schedule();
  });
  el('printBtn').addEventListener('click', async () => {
    if(!(await passLicenseAndSave())) return;
    applyPrintFitScale();
    const originalTitle = document.title;
    document.title = buildPdfFileName();
    const restoreTitle = () => {
      document.title = originalTitle;
      window.removeEventListener('afterprint', restoreTitle);
    };
    window.addEventListener('afterprint', restoreTitle);
    window.print();
  });

  // ---------- new invoice ----------
  function startNewInvoice(ask){
    if(ask && !confirm('یک فاکتور جدید و خالی شروع شود؟ (اطلاعات شرکت حفظ می‌ماند)')) return;
    editingRecordId = null;
    editingBaseRev = null;
    hideEditConflict();
    documentSeller = null; currentTaxVersion = 2; lastSaveFingerprint = null;
    if(draftController) draftController.clear();
    invoiceBrandFree = false;
    el('editingBanner').style.display = 'none';
    const wasPf = docTypeNow() === 'proforma';
    const currentNum = parseInt(el('invNumber').value, 10) || (wasPf ? nextPfNumber() : nextInvoiceNumber());
    if(wasPf) storage.set('inv_last_pf', String(Math.max(currentNum, parseInt(storage.get('inv_last_pf') || '0', 10))));
    else storage.set('inv_last_number', String(Math.max(currentNum, getLastUsedInvoiceNumber('invoice') || 0)));
    setDocType('invoice', { keepNumber:true });
    el('proformaDays').value = '7';
    el('deposit').value = '';
    renderCustomFields(packFieldDefs(), {});
    el('invNumber').value = nextInvoiceNumber();
    el('invDate').value = todayJalaliString();
    el('custName').value = '';
    el('custPhone').value = '';
    el('custLandline').value = '';
    el('custAddress').value = '';
    el('custEconomicId').value = '';
    el('custNationalId').value = '';
    el('custPostalCode').value = '';
    el('discount').value = '';
    el('taxPercent').value = '';
    el('note').value = storage.get('inv_default_note') || '';
    el('internalNote').value = '';
    el('netProfit').value = '';
    el('customPdfName').value = '';
    syncPaidStatusButtons();
    el('invoiceCategory').value = '';
    renderCategoryButtons();
    el('serviceReminderEnabled').checked = !!currentPack().reminder.on;
    el('serviceReminderMonths').value = storage.get('inv_default_reminder_months') || '6';
    updateServiceReminderPreview();
    el('itemsWrap').innerHTML = '';
    addItemRow('', 1, '');
    renderPreview();
    renderInvNumberHint();
    updatePdfNamePreview();
    editorStatus('');
  }
  el('newInvoiceBtn').addEventListener('click', () => startNewInvoice(true));

  // ---------- Invoice records (saved invoices list) ----------
  let editingRecordId = null;
  let editingBaseRev = null;
  let profiles = null; // پروفایل‌های شرکت (در بخش «چند پروفایل» مقداردهی می‌شود)
  let invoiceBrandFree = false; // فاکتوری که در حالت پولی ساخته شده، بعداً هم بدون برند چاپ می‌شود
  window.__invBrandFree = () => invoiceBrandFree;

  function loadRecords(){
    try{ return JSON.parse(storage.get('inv_records') || '[]'); }
    catch(e){ return []; }
  }
  function saveRecordsArr(arr, o){
    // حالت حساب آنلاین: تغییرِ فاکتورهای موجود (وضعیت پرداخت، یادآوری و ...) در صف همگام‌سازی می‌رود.
    // ساخت فاکتور جدید هرگز از اینجا نمی‌گذرد؛ فقط از saveCurrentAsRecord بعد از تأیید سرور.
    if(window.Cloud && Cloud.active() && Cloud.loggedIn() && !(o && o.noSync)){
      let prev = []; try{ prev = JSON.parse(storage.get('inv_records') || '[]'); }catch(e){}
      storage.set('inv_records', JSON.stringify(arr));
      Cloud.onRecordsWrite(prev, arr);
      return;
    }
    storage.set('inv_records', JSON.stringify(arr));
  }

  // ---------- customer autocomplete suggestions (suggest-only; never fills fields on its own) ----------
  function getCustomerSuggestions(query){
    const q = (query || '').trim().toLowerCase();
    if(!q) return [];
    const qDigits = normalizeDigits(query);
    // مشتری‌های تکراری را بر اساس شماره تلفن (یا نام، اگر تلفن نداشت) یکی می‌کنیم و آخرین فاکتورشان را نگه می‌داریم
    const byCustomer = new Map();
    loadRecords().forEach(r => {
      const key = customerIdentity(r);
      if(!key) return;
      const existing = byCustomer.get(key);
      if(!existing || (r.savedAt || 0) > (existing.savedAt || 0)) byCustomer.set(key, r);
    });
    const matches = Array.from(byCustomer.values()).filter(r =>
      String(r.custName || '').toLowerCase().includes(q) ||
      String(r.custAddress || '').toLowerCase().includes(q) ||
      (qDigits && (normalizeDigits(r.custPhone).includes(qDigits) || normalizeDigits(r.custLandline).includes(qDigits)))
    );
    matches.sort((a, b) => (b.savedAt || 0) - (a.savedAt || 0));
    return matches.slice(0, 6);
  }
  function renderCustomerSuggestPanel(panelId, query){
    const panel = el(panelId);
    const matches = getCustomerSuggestions(query);
    if(matches.length === 0){ panel.classList.remove('open'); panel.innerHTML = ''; return; }
    panel.innerHTML = matches.map(r => `
      <div class="customer-suggest-item" data-id="${escapeHtml(r.id)}">
        <div class="cs-name">${escapeHtml(r.custName || 'بدون نام')}</div>
        <div class="cs-sub">${escapeHtml(customerPhones(r))}${r.custAddress ? ' · ' + escapeHtml(r.custAddress) : ''}</div>
      </div>`).join('');
    panel.classList.add('open');
  }
  function hideCustomerSuggestPanel(panelId){
    el(panelId).classList.remove('open');
  }
  function applyCustomerSuggestion(record){
    el('custName').value = record.custName || '';
    el('custPhone').value = record.custPhone || '';
    el('custLandline').value = record.custLandline || '';
    el('custAddress').value = record.custAddress || '';
    el('custEconomicId').value = record.custEconomicId || '';
    el('custNationalId').value = record.custNationalId || '';
    el('custPostalCode').value = record.custPostalCode || '';
    el('alwaysShowCustIds').checked = !!record.alwaysShowCustIds;
    renderPreview();
    showToast('اطلاعات مشتری پر شد');
  }

  el('custName').addEventListener('input', () => renderCustomerSuggestPanel('custNameSuggest', el('custName').value));
  el('custName').addEventListener('focus', () => { if(el('custName').value.trim()) renderCustomerSuggestPanel('custNameSuggest', el('custName').value); });
  el('custPhone').addEventListener('input', () => renderCustomerSuggestPanel('custPhoneSuggest', el('custPhone').value));
  el('custPhone').addEventListener('focus', () => { if(el('custPhone').value.trim()) renderCustomerSuggestPanel('custPhoneSuggest', el('custPhone').value); });
  el('custLandline').addEventListener('input', () => renderCustomerSuggestPanel('custLandlineSuggest', el('custLandline').value));
  el('custLandline').addEventListener('focus', () => { if(el('custLandline').value.trim()) renderCustomerSuggestPanel('custLandlineSuggest', el('custLandline').value); });

  // از mousedown به‌جای click استفاده می‌کنیم تا قبل از بسته‌شدن پنل به‌خاطر blur اجرا شود
  ['custNameSuggest', 'custPhoneSuggest', 'custLandlineSuggest'].forEach(panelId => {
    el(panelId).addEventListener('mousedown', (e) => {
      const item = e.target.closest('.customer-suggest-item');
      if(!item) return;
      e.preventDefault();
      const record = loadRecords().find(r => r.id === item.getAttribute('data-id'));
      if(record) applyCustomerSuggestion(record);
      hideCustomerSuggestPanel('custNameSuggest');
      hideCustomerSuggestPanel('custPhoneSuggest');
      hideCustomerSuggestPanel('custLandlineSuggest');
    });
  });
  document.addEventListener('click', (e) => {
    if(!e.target.closest('#custName') && !e.target.closest('#custNameSuggest')) hideCustomerSuggestPanel('custNameSuggest');
    if(!e.target.closest('#custPhone') && !e.target.closest('#custPhoneSuggest')) hideCustomerSuggestPanel('custPhoneSuggest');
    if(!e.target.closest('#custLandline') && !e.target.closest('#custLandlineSuggest')) hideCustomerSuggestPanel('custLandlineSuggest');
  });
  document.addEventListener('keydown', (e) => {
    if(e.key === 'Escape'){ hideCustomerSuggestPanel('custNameSuggest'); hideCustomerSuggestPanel('custPhoneSuggest'); hideCustomerSuggestPanel('custLandlineSuggest'); }
  });

  document.addEventListener('click', (e) => {
    if(!e.target.closest('.it-desc-wrap')){
      document.querySelectorAll('.item-suggest-panel.open').forEach(p => p.classList.remove('open'));
    }
  });
  document.addEventListener('keydown', (e) => {
    if(e.key === 'Escape'){
      document.querySelectorAll('.item-suggest-panel.open').forEach(p => p.classList.remove('open'));
    }
  });

  // ---------- invoice number: show last-used number & warn on duplicates ----------
  function rememberedNumbers(){
    let claims = [];
    try{ claims=JSON.parse(storage.get('inv_number_history')||'[]'); }catch(e){}
    if(!Array.isArray(claims)) claims=[];
    const all=loadRecords().concat(loadTrash());
    const keys=new Set(claims.map(r=>r.id+'|'+r.docType+'|'+r.invNumber));
    for(const record of all){
      const claim={id:record.id,docType:record.docType||'invoice',invNumber:numberKey(record.invNumber)};
      const key=claim.id+'|'+claim.docType+'|'+claim.invNumber;
      if(claim.invNumber && !keys.has(key)){ claims.push(claim); keys.add(key); }
    }
    const value=JSON.stringify(claims);
    if(value!==(storage.get('inv_number_history')||'[]')) storage.set('inv_number_history',value);
    return claims;
  }
  function getLastUsedInvoiceNumber(dt){
    const want = dt || 'invoice';
    const nums = rememberedNumbers()
      .filter(r => (r.docType || 'invoice') === want)
      .map(r => parseInt(normalizeDigits(r.invNumber), 10))
      .filter(n => !isNaN(n));
    return nums.length ? Math.max(...nums) : null;
  }
  function numberKey(value){
    return normalizeDigits(value).replace(/^0+(?=\d)/,'');
  }
  function usedNumber(value, type, id){
    const key=numberKey(value);
    return rememberedNumbers().some(r=>r.id!==id && (r.docType||'invoice')===type && numberKey(r.invNumber)===key);
  }
  function validManualNumber(value,type,id){
    const key=numberKey(value);
    if(!/^[1-9]\d{0,14}$/.test(key) || usedNumber(value,type,id)){
      showToast(JX('شماره معتبر و استفاده‌نشده وارد کنید.','Enter a valid unused invoice number.'),'error'); return false;
    }
    return true;
  }
  function renderInvNumberHint(){
    const input=el('invNumber'), hint=el('invNumberHint');
    if(!hint) return;
    const cloud=!!(window.Cloud && Cloud.active());
    const manual=cloud && Cloud.offlineNumbering();
    const type=el('docType').value==='proforma'?'proforma':'invoice';
    input.readOnly=cloud && (!!editingRecordId || (!manual && Cloud.numberingEnabled()));
    input.setAttribute('aria-describedby','invNumberHint');
    const last=getLastUsedInvoiceNumber(type);
    const prefix=JX('آخرین شماره ثبت‌شده روی دستگاه: ','Last number on this device: ')+(last===null?'—':toFa(last));
    const duplicate=(!cloud || manual) && usedNumber(input.value,type,editingRecordId);
    hint.style.color=duplicate?'var(--warn)':'';
    hint.textContent=prefix+' · '+(duplicate?JX('این شماره قبلاً استفاده شده است.','Number already used.'):editingRecordId?JX('شماره فاکتور ثبت‌شده ثابت است.','Issued number is locked.'):manual?JX('شماره دستی آفلاین؛ پس از اتصال بررسی می‌شود.','Manual offline number; checked on sync.'):cloud?JX('شماره نهایی توسط سرور تعیین می‌شود.','Server assigns the final number.'):'');
  }
  el('invNumber').addEventListener('input', renderInvNumberHint);
  renderInvNumberHint();

  // ---------- payment status quick-tap buttons (mirrors the hidden #paidStatus select) ----------
  function syncPaidStatusButtons(){
    const val = el('paidStatus').value;
    document.querySelectorAll('#paidStatusBtns .status-btn').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-status') === val);
    });
  }
  document.querySelectorAll('#paidStatusBtns .status-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      el('paidStatus').value = btn.getAttribute('data-status');
      syncPaidStatusButtons();
      el('paidStatus').dispatchEvent(new Event('input', { bubbles: true }));
      el('paidStatus').dispatchEvent(new Event('change', { bubbles: true }));
    });
  });

  // ---------- trash bin (soft-delete, recoverable for 7 days) ----------
  const TRASH_DAYS = 7;
  function loadTrash(){
    try{ return JSON.parse(storage.get('inv_trash') || '[]'); }
    catch(e){ return []; }
  }
  function saveTrash(arr){ storage.set('inv_trash', JSON.stringify(arr)); }

  function purgeOldTrash(){
    const trash = loadTrash();
    const kept = trash.filter(r => daysSince(r.deletedAt) < TRASH_DAYS);
    if(kept.length !== trash.length) saveTrash(kept);
    return kept;
  }
  function pendingRecordLocked(record){
    if(window.Cloud && Cloud.active() && record && !Number.isInteger(record._rev)){
      showToast(JX('این فاکتور هنوز همگام نشده است.','This invoice is still waiting to sync.'),'error');
      return true;
    }
    return false;
  }
  function moveRecordToTrash(id){
    const records = loadRecords();
    const idx = records.findIndex(r => r.id === id);
    if(idx === -1 || pendingRecordLocked(records[idx])) return false;
    const [record] = records.splice(idx, 1);
    saveRecordsArr(records, { noSync:true });
    record.deletedAt = Date.now();
    const trash = loadTrash();
    trash.unshift(record);
    saveTrash(trash);
    if(window.Cloud && Cloud.active() && Cloud.loggedIn()) Cloud.queueDelete(id);
    return true;
  }
  function restoreFromTrash(id){
    const trash = loadTrash();
    const idx = trash.findIndex(r => r.id === id);
    if(idx === -1) return;
    const [record] = trash.splice(idx, 1);
    delete record.deletedAt;
    saveTrash(trash);
    const records = loadRecords();
    records.unshift(record);
    saveRecordsArr(records, { noSync:true });
    if(window.Cloud && Cloud.active() && Cloud.loggedIn()) Cloud.queueRestore(id);
  }
  function permanentlyDeleteFromTrash(id){
    saveTrash(loadTrash().filter(r => r.id !== id));
    if(window.Cloud && Cloud.active() && Cloud.loggedIn()) Cloud.queuePurge(id);
  }

  function renderTrashList(){
    const trash = purgeOldTrash();
    const listEl = el('trashList');
    const emptyHint = el('trashEmptyHint');
    if(!listEl) return;
    if(trash.length === 0){
      listEl.innerHTML = '';
      emptyHint.style.display = 'block';
      return;
    }
    emptyHint.style.display = 'none';
    listEl.innerHTML = trash.map(r => {
      const daysLeft = Math.max(0, TRASH_DAYS - daysSince(r.deletedAt));
      return `
        <div class="record-card" data-id="${escapeHtml(r.id)}">
          <div class="record-main">
            <div class="record-title">${docLabel(r)} ${escapeHtml(r.invNumber || '—')} — ${escapeHtml(r.custName || 'بدون نام')}</div>
            <div class="record-sub">${escapeHtml(customerPhones(r))} · تا ${toFa(daysLeft)} روز دیگر قابل بازگردانی</div>
          </div>
          <div class="record-right">
            <span class="record-amount">${formatMoney(r.total)} ریال</span>
            <button type="button" class="btn outline sm" data-restore="${escapeHtml(r.id)}">↩️ بازگردانی</button>
            <button type="button" class="record-delete" data-perm-del="${escapeHtml(r.id)}" title="حذف همیشگی">🗑</button>
          </div>
        </div>`;
    }).join('');
  }

  function collectFormData(includeIncomplete = false){
    return {
      taxCalculationVersion: currentTaxVersion,
      sellerSnapshot: currentSeller(),
      invNumber: el('invNumber').value.trim(),
      invDate: el('invDate').value.trim(),
      paidStatus: el('paidStatus').value,
      categories: getSelectedCategories(),
      custName: el('custName').value.trim(),
      custPhone: el('custPhone').value.trim(),
      ...(el('custLandline').value.trim() ? {custLandline:el('custLandline').value.trim()} : {}),
      custAddress: el('custAddress').value.trim(),
      custEconomicId: el('custEconomicId').value.trim(),
      custNationalId: el('custNationalId').value.trim(),
      custPostalCode: el('custPostalCode').value.trim(),
      alwaysShowCustIds: el('alwaysShowCustIds').checked,
      items: readItems(includeIncomplete === true),
      design: Object.assign({}, window.__invDesign ? window.__invDesign() : {}),
      discount: normalizeDigits(el('discount').value),
      taxPercent: el('taxPercent').value.trim(),
      note: el('note').value.trim(),
      internalNote: el('internalNote').value.trim(),
      netProfit: normalizeDigits(el('netProfit').value),
      serviceReminderEnabled: el('serviceReminderEnabled').checked,
      serviceReminderMonths: el('serviceReminderMonths').value.trim(),
      profileId: profiles ? profiles.active : '',
      docType: el('docType').value === 'proforma' ? 'proforma' : 'invoice',
      proformaDays: el('proformaDays').value.trim(),
      deposit: normalizeDigits(el('deposit').value),
      extra: readCustomFields(),
      job: currentJobId(),
    };
  }

  function saveCurrentAsRecord(opts){
    opts = opts || {};
    const data = collectFormData();
    if(!data.custName && !data.invNumber) return null;
    const t = computeTotals();
    const records = loadRecords();
    const cloudMode = !!(window.Cloud && Cloud.active() && Cloud.loggedIn());
    const id = opts.forceId || editingRecordId || ((cloudMode && window.crypto && crypto.randomUUID) ? crypto.randomUUID() : (Date.now() + '-' + Math.random().toString(36).slice(2,8)));
    const existing = records.find(r => r.id === id);
    const savedAt = existing ? existing.savedAt : Date.now();
    const record = Object.assign({ id, total: t.grandTotal, savedAt, updatedAt: Date.now() }, data);
    if(record.docType === 'proforma') record.serviceReminderEnabled = false;
    record.brandFree = invoiceBrandFree || !!(existing && existing.brandFree) || !!(window.__licPaid && window.__licPaid());
    if(!opts.dryRun) invoiceBrandFree = record.brandFree;
    const idx = records.findIndex(r => r.id === id);
    if(idx > -1) records[idx] = record; else records.unshift(record);

    // یادآوری سرویس دوره‌ای: اگر تازه فعال شده یا تعداد ماه/تاریخ فاکتور تغییر کرده، از نو محاسبه کن؛
    // در غیر این صورت مقدار قبلی (که ممکن است از پنل «یادآوری‌ها» دستی تمدید شده باشد) دست‌نخورده می‌ماند.
    if(record.serviceReminderEnabled){
      const months = Number(record.serviceReminderMonths) || 0;
      const wasEnabledBefore = !!(existing && existing.serviceReminderEnabled);
      const monthsChanged = !existing || String(existing.serviceReminderMonths || '') !== String(record.serviceReminderMonths || '');
      const dateChanged = !existing || existing.invDate !== record.invDate;
      if(months > 0 && (!existing || !wasEnabledBefore || monthsChanged || dateChanged)){
        const computed = computeNextServiceFromDateStr(record.invDate, months);
        record.nextServiceDate = computed ? computed.dateStr : null;
        record.nextServiceTs = computed ? computed.ts : null;
      } else if(existing){
        record.nextServiceDate = existing.nextServiceDate || null;
        record.nextServiceTs = existing.nextServiceTs || null;
      }
    } else {
      record.nextServiceDate = null;
      record.nextServiceTs = null;
    }
    if(existing && existing._rev !== undefined) record._rev = existing._rev;
    if(opts.rev !== undefined) record._rev = opts.rev;
    if(opts.dryRun) return { record, existing, baseRev: editingRecordId ? editingBaseRev : null };
    saveRecordsArr(records, cloudMode ? { noSync:true } : undefined);
    editingRecordId = id;
    renderRecordsList(el('recordSearch').value);
    renderReport();
    renderOverdueList();
    renderCustomerProfile();
    renderInvNumberHint();
    renderServiceReminders();
    return { record, existing };
  }

  function statusInfo(paidStatus){
    if(paidStatus === 'paid') return { cls:'paid', label:'پرداخت‌شده' };
    if(paidStatus === 'unpaid') return { cls:'unpaid', label:'پرداخت‌نشده' };
    return { cls:'pending', label:'در انتظار' };
  }

  function quickStatusSelectHtml(r){
    if((r.docType || 'invoice') === 'proforma') return `<span class="record-status pending">📝 پیش\u200cفاکتور</span><button type="button" class="btn outline sm" data-convert="${escapeHtml(r.id)}">🔄 تبدیل به فاکتور</button>`;
    const s = statusInfo(r.paidStatus);
    const cur = r.paidStatus || '';
    return `
      <select class="quick-status-select ${s.cls}" data-id="${escapeHtml(r.id)}" title="تغییر سریع وضعیت پرداخت">
        <option value="" ${cur === '' ? 'selected' : ''}>🕓 در انتظار</option>
        <option value="unpaid" ${cur === 'unpaid' ? 'selected' : ''}>⏳ پرداخت‌نشده</option>
        <option value="paid" ${cur === 'paid' ? 'selected' : ''}>✅ پرداخت‌شده</option>
      </select>`;
  }

  function updateRecordStatus(id, newStatus){
    const records = loadRecords();
    const idx = records.findIndex(r => r.id === id);
    if(idx === -1 || pendingRecordLocked(records[idx])){ renderRecordsList(el('recordSearch').value); return; }
    const previous = InvoiceDocuments.clone(records[idx]);
    records[idx].paidStatus = newStatus;
    if(newStatus === 'paid') records[idx].paidAt = Date.now();
    if(!(window.Cloud && Cloud.active())) records[idx].editMeta = InvoiceHistory.next(previous, records[idx]);
    saveRecordsArr(records);
    if(editingRecordId === id){ el('paidStatus').value = newStatus; syncPaidStatusButtons(); }
    renderRecordsList(el('recordSearch').value);
    renderReport();
    renderOverdueList();
    renderServiceReminders();
    renderCustomerProfile();
    showToast('وضعیت پرداخت به‌روزرسانی شد','success');
  }

  document.addEventListener('change', (e) => {
    if(e.target.classList && e.target.classList.contains('quick-status-select')){
      updateRecordStatus(e.target.getAttribute('data-id'), e.target.value);
    }
  });

  function daysSince(ts){
    if(!ts) return 0;
    return Math.floor((Date.now() - ts) / 86400000);
  }
  function isOverdue(r, thresholdDays){
    if((r.docType || 'invoice') === 'proforma') return false;
    if(r.paidStatus === 'paid') return false;
    return daysSince(r.savedAt) >= thresholdDays;
  }
  function getOverdueThreshold(){
    const v = Number(el('overdueDays').value);
    return (Number.isFinite(v) && v >= 0) ? v : 3;
  }

  function getFilteredRecords(filterText){
    const records = loadRecords();
    const qText = (filterText || '').trim().toLowerCase();
    const qDigits = /^[\d۰-۹٠-٩\s,.،٫٬+-]+$/.test(qText) ? normalizeDigits(filterText) : '';
    const catFilter = getCategoryFilterSelection();
    let filtered = !qText ? records : records.filter(r =>
      String(r.invNumber||'').toLowerCase().includes(qText) ||
      String(r.custName||'').toLowerCase().includes(qText) ||
      String(r.custPhone||'').toLowerCase().includes(qText) ||
      String(r.custLandline||'').toLowerCase().includes(qText) ||
      String(r.custAddress||'').toLowerCase().includes(qText) ||
      (qDigits && (
        normalizeDigits(r.invNumber).includes(qDigits) ||
        normalizeDigits(r.custPhone).includes(qDigits) ||
        normalizeDigits(r.custLandline).includes(qDigits) ||
        normalizeDigits(r.custAddress).includes(qDigits) ||
        normalizeDigits(r.total).includes(qDigits)
      ))
    );
    if(catFilter.length) filtered = filtered.filter(r => categoriesOf(r).some(c => catFilter.includes(c)));
    const type = el('recordTypeFilter').value;
    const payment = el('recordPaymentFilter').value;
    const min = el('recordMinAmount').value, max = el('recordMaxAmount').value;
    if(type) filtered = filtered.filter(r => (r.docType || 'invoice') === type);
    if(payment) filtered = filtered.filter(r => (r.paidStatus || 'pending') === payment);
    if(min !== '') filtered = filtered.filter(r => Number(r.total) >= Number(min));
    if(max !== '') filtered = filtered.filter(r => Number(r.total) <= Number(max));
    return filtered;
  }

  function renderRecordsList(filterText){
    const records = loadRecords();
    const filtered = getFilteredRecords(filterText);
    const listEl = el('recordsList');
    const emptyHint = el('recordsEmptyHint');
    if(filtered.length === 0){
      listEl.innerHTML = '';
      emptyHint.style.display = 'block';
      emptyHint.textContent = records.length === 0
        ? 'هنوز فاکتوری ثبت نشده است. بعد از گرفتن خروجی PDF از یک فاکتور، اینجا ثبت می‌شود.'
        : 'نتیجه‌ای برای این جستجو/فیلتر پیدا نشد.';
      return;
    }
    emptyHint.style.display = 'none';
    const threshold = getOverdueThreshold();
    listEl.innerHTML = filtered.map(r => {
      const s = statusInfo(r.paidStatus);
      const overdue = isOverdue(r, threshold);
      return `
        <div class="record-card${overdue ? ' overdue' : ''}" data-id="${escapeHtml(r.id)}">
          <div class="record-main">
            <div class="record-title">${docLabel(r)} ${escapeHtml(r.invNumber || '—')} — ${escapeHtml(r.custName || 'بدون نام')}</div>
            <div class="record-sub">${escapeHtml(customerPhones(r))}${r.custAddress ? ' · ' + escapeHtml(r.custAddress) : ''}</div>
            <div class="record-edit-meta">${InvoiceHistory.render(r, historyOptions(false))}</div>
            <div class="sync-status" data-sync-id="${escapeHtml(r.id)}">${escapeHtml(window.Cloud && Cloud.recordSyncStatus ? Cloud.recordSyncStatus(r) : JX('روی دستگاه','On device'))}</div>
          </div>
          <div class="record-right">
            ${categoriesOf(r).length ? `<span class="record-category-badge">🏷️ ${escapeHtml(categoriesOf(r).join('، '))}</span>` : ''}
            <span class="record-amount">${formatMoney(r.total)} ریال</span>
            ${overdue ? `<span class="overdue-badge">⚠️ ${toFa(daysSince(r.savedAt))} روز معوق</span>` : ''}
            ${quickStatusSelectHtml(r)}
            <button type="button" class="record-delete" data-del="${escapeHtml(r.id)}" title="حذف">🗑</button>
          </div>
        </div>`;
    }).join('');
  }

  function renderOverdueList(){
    storage.set('inv_overdue_days', el('overdueDays').value);
    const threshold = getOverdueThreshold();
    const records = loadRecords().filter(r => isOverdue(r, threshold));
    records.sort((a, b) => (a.savedAt||0) - (b.savedAt||0));
    const listEl = el('overdueList');
    const emptyHint = el('overdueEmptyHint');
    if(records.length === 0){
      listEl.innerHTML = '';
      emptyHint.style.display = 'block';
      return;
    }
    emptyHint.style.display = 'none';
    listEl.innerHTML = records.map(r => {
      const s = statusInfo(r.paidStatus);
      return `
        <div class="record-card overdue" data-id="${escapeHtml(r.id)}">
          <div class="record-main">
            <div class="record-title">${docLabel(r)} ${escapeHtml(r.invNumber || '—')} — ${escapeHtml(r.custName || 'بدون نام')}</div>
            <div class="record-sub">${escapeHtml(customerPhones(r))}${r.custAddress ? ' · ' + escapeHtml(r.custAddress) : ''}</div>
          </div>
          <div class="record-right">
            <span class="record-amount">${formatMoney(r.total)} ریال</span>
            <span class="overdue-badge">⚠️ ${toFa(daysSince(r.savedAt))} روز معوق</span>
            ${quickStatusSelectHtml(r)}
          </div>
        </div>`;
    }).join('');
  }

  el('overdueDays').addEventListener('input', () => { renderOverdueList(); renderRecordsList(el('recordSearch').value); });

  // ---------- service reminders (recurring service due dates) ----------
  function getReminderLeadDays(){
    const v = Number(el('reminderLeadDays').value);
    return (Number.isFinite(v) && v >= 0) ? v : 7;
  }
  function renderServiceReminders(){
    storage.set('inv_reminder_lead_days', el('reminderLeadDays').value);
    const leadDays = getReminderLeadDays();
    const now = Date.now();
    const records = loadRecords()
      .filter(r => r.serviceReminderEnabled && r.nextServiceTs && (r.docType || 'invoice') !== 'proforma')
      .sort((a, b) => a.nextServiceTs - b.nextServiceTs);
    const listEl = el('serviceRemindersList');
    const emptyHint = el('serviceRemindersEmptyHint');
    if(records.length === 0){
      listEl.innerHTML = '';
      emptyHint.style.display = 'block';
      return;
    }
    emptyHint.style.display = 'none';
    listEl.innerHTML = records.map(r => {
      const diffDays = Math.ceil((r.nextServiceTs - now) / 86400000);
      let badgeHtml, cardClass = 'record-card';
      if(diffDays < 0){
        badgeHtml = `<span class="reminder-badge overdue">⚠️ ${toFa(Math.abs(diffDays))} روز از موعد گذشته</span>`;
        cardClass += ' overdue';
      } else if(diffDays <= leadDays){
        badgeHtml = `<span class="reminder-badge soon">🔔 ${diffDays === 0 ? 'امروز موعد سرویس است' : toFa(diffDays) + ' روز تا موعد سرویس'}</span>`;
      } else {
        badgeHtml = `<span class="reminder-badge later">${toFa(diffDays)} روز دیگر</span>`;
      }
      return `
        <div class="${cardClass}" data-id="${escapeHtml(r.id)}">
          <div class="record-main">
            <div class="record-title">${escapeHtml(r.custName || 'بدون نام')} — ${docLabel(r)} ${escapeHtml(r.invNumber || '—')}</div>
            <div class="record-sub">${escapeHtml(customerPhones(r))} · سررسید سرویس بعدی: ${escapeHtml(r.nextServiceDate || '—')}</div>
          </div>
          <div class="record-right">
            ${badgeHtml}
            <button type="button" class="btn outline sm" data-extend="${escapeHtml(r.id)}">🔁 تمدید یک دوره</button>
            <button type="button" class="record-delete" data-disable-reminder="${escapeHtml(r.id)}" title="غیرفعال کردن این یادآوری">🔕</button>
          </div>
        </div>`;
    }).join('');
  }

  function extendServiceReminder(id){
    const records = loadRecords();
    const idx = records.findIndex(r => r.id === id);
    if(idx === -1 || pendingRecordLocked(records[idx])) return;
    const r = records[idx];
    const months = Number(r.serviceReminderMonths) || 0;
    const baseDateStr = r.nextServiceDate || r.invDate;
    const computed = computeNextServiceFromDateStr(baseDateStr, months);
    if(!computed){ showToast('تعداد ماه یا تاریخ نامعتبر است'); return; }
    r.nextServiceDate = computed.dateStr;
    r.nextServiceTs = computed.ts;
    saveRecordsArr(records);
    if(editingRecordId === id) loadRecordIntoForm(r);
    renderServiceReminders();
    showToast('موعد سرویس بعدی تمدید شد');
  }

  el('reminderLeadDays').addEventListener('input', renderServiceReminders);
  digitsOnly(el('reminderLeadDays'));
  {
    const savedLeadDays = storage.get('inv_reminder_lead_days');
    if(savedLeadDays !== null) el('reminderLeadDays').value = savedLeadDays;
  }

  el('serviceRemindersList').addEventListener('click', (e) => {
    const extendBtn = e.target.closest('[data-extend]');
    if(extendBtn){
      e.stopPropagation();
      extendServiceReminder(extendBtn.getAttribute('data-extend'));
      return;
    }
    const disableBtn = e.target.closest('[data-disable-reminder]');
    if(disableBtn){
      e.stopPropagation();
      const id = disableBtn.getAttribute('data-disable-reminder');
      const records = loadRecords();
      const idx = records.findIndex(r => r.id === id);
      if(idx > -1 && !pendingRecordLocked(records[idx])){
        records[idx].serviceReminderEnabled = false;
        saveRecordsArr(records);
        if(editingRecordId === id){ el('serviceReminderEnabled').checked = false; updateServiceReminderPreview(); }
        renderServiceReminders();
        showToast('یادآوری غیرفعال شد');
      }
      return;
    }
    const card = e.target.closest('.record-card');
    if(card){
      const id = card.getAttribute('data-id');
      const record = loadRecords().find(r => r.id === id);
      if(record) loadRecordIntoForm(record);
    }
  });

  el('overdueList').addEventListener('click', (e) => {
    if(e.target.closest('.quick-status-select') || e.target.closest('[data-convert]')) return;
    const card = e.target.closest('.record-card');
    if(card){
      const id = card.getAttribute('data-id');
      const record = loadRecords().find(r => r.id === id);
      if(record) loadRecordIntoForm(record);
    }
  });

  {
    const savedDays = storage.get('inv_overdue_days');
    if(savedDays !== null) el('overdueDays').value = savedDays;
  }

  {
    const savedShowVat = storage.get('inv_show_vat_column');
    if(savedShowVat !== null) el('showVatColumn').checked = savedShowVat === '1';
  }
  el('showVatColumn').addEventListener('change', () => {
    storage.set('inv_show_vat_column', el('showVatColumn').checked ? '1' : '0');
    renderPreview();
  });

  {
    const savedShowUnit = storage.get('inv_show_unit_column');
    if(savedShowUnit !== null) el('showUnitColumn').checked = savedShowUnit === '1';
  }
  el('showUnitColumn').addEventListener('change', () => {
    storage.set('inv_show_unit_column', el('showUnitColumn').checked ? '1' : '0');
    renderPreview();
  });

  {
    const savedShowRowTotal = storage.get('inv_show_row_total_column');
    if(savedShowRowTotal !== null) el('showRowTotalColumn').checked = savedShowRowTotal === '1';
  }
  el('showRowTotalColumn').addEventListener('change', () => {
    storage.set('inv_show_row_total_column', el('showRowTotalColumn').checked ? '1' : '0');
    renderPreview();
  });

  // ---------- customer profile (lookup by name, phone, or address) ----------
  let selectedCustomerKey = '';
  function customerIdentity(record){
    const mobile = normalizeDigits(record.custPhone);
    const landline = normalizeDigits(record.custLandline);
    const name = String(record.custName || '').trim().toLowerCase();
    return mobile || (landline ? 'landline:' + landline + ':' + name : name);
  }
  function customerPhones(record){
    return [record.custPhone,record.custLandline].filter(Boolean).join(' · ');
  }
  function customerDirectory(records){
    const grouped = new Map();
    for(const record of records){
      const key = customerIdentity(record);
      if(!key) continue;
      let entry = grouped.get(key);
      if(!entry){ entry = {record,count:0,balance:0}; grouped.set(key,entry); }
      if((record.savedAt||0) > (entry.record.savedAt||0)) entry.record = record;
      if(record.docType !== 'proforma'){
        entry.count++;
        if(record.paidStatus !== 'paid') entry.balance += Math.max(0,(Number(record.total)||0)-Math.max(0,Number(record.deposit)||0));
      }
    }
    return '<div class="customer-directory">' + [...grouped.entries()].sort((a,b)=>(b[1].record.savedAt||0)-(a[1].record.savedAt||0)).slice(0,50).map(([key,entry]) =>
      `<button type="button" class="customer-directory-card" data-customer-key="${escapeHtml(key)}"><strong>${escapeHtml(entry.record.custName||'—')}</strong><span>${escapeHtml(customerPhones(entry.record))}</span><small>${JX('تعداد فاکتور','Invoices')}: ${toFa(entry.count)} · ${JX('مانده بدهی','Balance due')}: ${formatMoney(entry.balance)} ${JX('ریال','rial')}</small></button>`
    ).join('') + '</div>';
  }
  function renderCustomerProfile(){
    const raw = el('customerProfileSearch').value.trim();
    const qDigits = normalizeDigits(raw);
    const qText = raw.toLowerCase();
    const wrap = el('customerProfileResult');
    if(!raw && !selectedCustomerKey){
      wrap.innerHTML = '<div class="hint">' + JX('مشتری را انتخاب کنید یا نام و شماره او را جستجو کنید.','Select a customer or search by name or phone.') + '</div>' + customerDirectory(loadRecords());
      return;
    }
    const records = loadRecords().filter(r => selectedCustomerKey ? customerIdentity(r) === selectedCustomerKey :
      (qDigits && (
        normalizeDigits(r.custPhone).includes(qDigits) ||
        normalizeDigits(r.custLandline).includes(qDigits) ||
        normalizeDigits(r.custAddress).includes(qDigits)
      )) ||
      String(r.custName || '').toLowerCase().includes(qText) ||
      String(r.custAddress || '').toLowerCase().includes(qText)
    );
    if(records.length === 0){
      wrap.innerHTML = '<div class="hint">مشتری‌ای با این مشخصات پیدا نشد.</div>';
      return;
    }
    const distinctPhones = Array.from(new Set(records.map(customerIdentity)));
    if(distinctPhones.length > 1){
      wrap.innerHTML = '<div class="hint">' + JX('چند مشتری پیدا شد؛ مشتری موردنظر را انتخاب کنید.','Several customers matched. Select one.') + '</div>' + customerDirectory(records);
      return;
    }

    records.sort((a, b) => (b.savedAt || 0) - (a.savedAt || 0));
    const latest = records[0];
    const invRecs = records.filter(r => (r.docType || 'invoice') !== 'proforma');
    const totalAll = invRecs.reduce((s, r) => s + (Number(r.total) || 0), 0);
    const totalPaid = invRecs.filter(r => r.paidStatus === 'paid').reduce((s, r) => s + (Number(r.total) || 0), 0);
    const totalUnpaid = invRecs.filter(r => r.paidStatus === 'unpaid').reduce((s, r) => s + (Number(r.total) || 0), 0);
    const totalPending = totalAll - totalPaid - totalUnpaid;
    const deposits = invRecs.filter(r => r.paidStatus !== 'paid').reduce((sum,r) => sum + Math.min(Math.max(0,Number(r.total)||0),Math.max(0,Number(r.deposit)||0)),0);
    const balanceDue = Math.max(0,totalAll - totalPaid - deposits);
    const fmtDate = ts => ts ? toJalaliInputValue(new Date(ts)) : '—';

    wrap.innerHTML = `
      <div class="cust-profile-card">
        <div class="cust-profile-header">
          <button type="button" class="btn outline sm" data-customer-back>${JX('همه مشتریان','All customers')}</button>
          <div>
            <div class="cust-profile-name">${escapeHtml(latest.custName || 'بدون نام')}</div>
            <div class="cust-profile-sub">${escapeHtml(customerPhones(latest))}${latest.custAddress ? ' · ' + escapeHtml(latest.custAddress) : ''}</div>
          </div>
        </div>
        <div class="report-grid" style="margin-top:14px;">
          <div class="report-card"><div class="num">${toFa(invRecs.length)}</div><div class="lbl">تعداد فاکتور</div></div>
          <div class="report-card"><div class="num">${formatMoney(totalAll)}</div><div class="lbl">جمع کل خرید (ریال)</div></div>
          <div class="report-card paid"><div class="num">${formatMoney(totalPaid)}</div><div class="lbl">جمع پرداخت‌شده</div></div>
          <div class="report-card unpaid"><div class="num">${formatMoney(totalUnpaid)}</div><div class="lbl">جمع پرداخت‌نشده</div></div>
          <div class="report-card pending"><div class="num">${formatMoney(totalPending)}</div><div class="lbl">جمع در انتظار</div></div>
          <div class="report-card paid"><div class="num">${formatMoney(totalPaid + deposits)}</div><div class="lbl">${JX('کل دریافتی (ریال)','Total received (rial)')}</div></div>
          <div class="report-card unpaid"><div class="num">${formatMoney(balanceDue)}</div><div class="lbl">${JX('مانده بدهی (ریال)','Outstanding balance (rial)')}</div></div>
        </div>
        <div class="cust-profile-dates">
          <span>اولین خرید: ${fmtDate(invRecs[invRecs.length-1]?.savedAt)}</span>
          <span>آخرین خرید: ${fmtDate(invRecs[0]?.savedAt)}</span>
        </div>
        <div class="records-list" style="margin-top:14px;">
          ${records.map(r => {
            return `
              <div class="record-card" data-id="${escapeHtml(r.id)}">
                <div class="record-main">
                  <div class="record-title">${docLabel(r)} ${escapeHtml(r.invNumber || '—')}</div>
                  <div class="record-sub">${fmtDate(r.savedAt)}</div>
                </div>
                <div class="record-right">
                  ${categoriesOf(r).length ? `<span class="record-category-badge">🏷️ ${escapeHtml(categoriesOf(r).join('، '))}</span>` : ''}
                  <span class="record-amount">${formatMoney(r.total)} ریال</span>
                  ${r.docType !== 'proforma' ? `<span class="record-sub">${JX('مانده بدهی','Balance due')}: ${formatMoney(r.paidStatus === 'paid' ? 0 : Math.max(0,(Number(r.total)||0)-Math.max(0,Number(r.deposit)||0)))} ریال</span>` : ''}
                  ${quickStatusSelectHtml(r)}
                </div>
              </div>`;
          }).join('')}
        </div>
      </div>
    `;
  }

  el('customerProfileSearch').addEventListener('input', () => { selectedCustomerKey=''; renderCustomerProfile(); });
  el('customerProfileResult').addEventListener('click', (e) => {
    const choice = e.target.closest('[data-customer-key]');
    if(choice){ selectedCustomerKey=choice.dataset.customerKey; el('customerProfileSearch').value=choice.querySelector('strong').textContent; renderCustomerProfile(); return; }
    if(e.target.closest('[data-customer-back]')){ selectedCustomerKey=''; el('customerProfileSearch').value=''; renderCustomerProfile(); return; }
    if(e.target.closest('.quick-status-select') || e.target.closest('[data-convert]')) return;
    const card = e.target.closest('.record-card');
    if(card){
      const id = card.getAttribute('data-id');
      const record = loadRecords().find(r => r.id === id);
      if(record) loadRecordIntoForm(record);
    }
  });
  renderCustomerProfile();



  function dateInputToRange(fromVal, toVal){
    const fromTs = fromVal ? (jalaliStrToTimestamp(fromVal, false) ?? -Infinity) : -Infinity;
    const toTs = toVal ? (jalaliStrToTimestamp(toVal, true) ?? Infinity) : Infinity;
    return { fromTs, toTs };
  }

  function computeReport(fromTs, toTs){
    const inRange = loadRecords().filter(r => {
      const t = r.savedAt || 0;
      return t >= fromTs && t <= toTs;
    });
    const records = inRange.filter(r => (r.docType || 'invoice') !== 'proforma');
    const pfs = inRange.filter(r => (r.docType || 'invoice') === 'proforma');
    const sums = {
      deposits: 0, balanceDue: 0, pfCount: pfs.length, pfSum: pfs.reduce((a, r) => a + (Number(r.total) || 0), 0),
      count: records.length, all: 0, paid: 0, unpaid: 0, pending: 0,
      countPaid: 0, countUnpaid: 0, countPending: 0,
      netProfit: 0, netProfitPaid: 0, netProfitUnpaid: 0, netProfitPending: 0, countProfit: 0,
    };
    records.forEach(r => {
      const amt = Number(r.total) || 0;
      sums.all += amt;
      const profit = Number(r.netProfit) || 0;
      if(r.paidStatus !== 'paid'){ const dep = Math.min(amt, Number(r.deposit) || 0); sums.deposits += dep; sums.balanceDue += amt - dep; }
      if(r.paidStatus === 'paid'){ sums.paid += amt; sums.countPaid++; sums.netProfitPaid += profit; }
      else if(r.paidStatus === 'unpaid'){ sums.unpaid += amt; sums.countUnpaid++; sums.netProfitUnpaid += profit; }
      else { sums.pending += amt; sums.countPending++; sums.netProfitPending += profit; }
      if(profit){ sums.netProfit += profit; sums.countProfit++; }
    });
    return sums;
  }

  function renderReport(){
    const fromVal = el('reportFrom').value;
    const toVal = el('reportTo').value;
    const { fromTs, toTs } = dateInputToRange(fromVal, toVal);
    const s = computeReport(fromTs, toTs);
    el('reportGrid').innerHTML = `
      <div class="report-card"><div class="num">${toFa(s.count)}</div><div class="lbl">تعداد فاکتور</div></div>
      <div class="report-card"><div class="num">${formatMoney(s.all)}</div><div class="lbl">جمع کل (ریال)</div></div>
      <div class="report-card paid"><div class="num">${formatMoney(s.paid)}</div><div class="lbl">جمع پرداخت‌شده (ریال)</div><div class="count">${toFa(s.countPaid)} فاکتور</div></div>
      <div class="report-card unpaid"><div class="num">${formatMoney(s.unpaid)}</div><div class="lbl">جمع پرداخت‌نشده (ریال)</div><div class="count">${toFa(s.countUnpaid)} فاکتور</div></div>
      <div class="report-card pending"><div class="num">${formatMoney(s.pending)}</div><div class="lbl">جمع در انتظار (ریال)</div><div class="count">${toFa(s.countPending)} فاکتور</div></div>
      <div class="report-card"><div class="num">${formatMoney(s.deposits)}</div><div class="lbl">بیعانهٔ دریافتی (فاکتورهای تسویه‌نشده)</div></div>
      <div class="report-card unpaid"><div class="num">${formatMoney(s.balanceDue)}</div><div class="lbl">مانده طلب (ریال)</div></div>
      <div class="report-card pending"><div class="num">${formatMoney(s.pfSum)}</div><div class="lbl">پیش\u200cفاکتورهای باز</div></div>
      <div class="report-card profit paid"><div class="num">${formatMoney(s.netProfitPaid)}</div><div class="lbl">سود خالص پرداخت‌شده (ریال)</div></div>
      <div class="report-card profit unpaid"><div class="num">${formatMoney(s.netProfitUnpaid)}</div><div class="lbl">سود خالص پرداخت‌نشده (ریال)</div></div>
      <div class="report-card profit pending"><div class="num">${formatMoney(s.netProfitPending)}</div><div class="lbl">سود خالص در انتظار (ریال)</div></div>
      <div class="report-card profit"><div class="num">${formatMoney(s.netProfit)}</div><div class="lbl">جمع کل سود خالص (ریال)</div><div class="count">${toFa(s.countProfit)} فاکتور ثبت‌شده</div></div>
    `;
  }

  document.querySelectorAll('.report-filter-row [data-range]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.report-filter-row [data-range]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const today = new Date();
      const range = btn.getAttribute('data-range');
      if(range === 'today'){
        el('reportFrom').value = toJalaliInputValue(today);
        el('reportTo').value = toJalaliInputValue(today);
      } else if(range === 'week'){
        const from = new Date(today); from.setDate(from.getDate() - 6);
        el('reportFrom').value = toJalaliInputValue(from);
        el('reportTo').value = toJalaliInputValue(today);
      } else if(range === 'month'){
        const from = new Date(today); from.setDate(from.getDate() - 29);
        el('reportFrom').value = toJalaliInputValue(from);
        el('reportTo').value = toJalaliInputValue(today);
      } else if(range === 'all'){
        el('reportFrom').value = '';
        el('reportTo').value = '';
      }
      renderReport();
    renderOverdueList();
    renderServiceReminders();
    });
  });
  function updateReportAfterDateChange(){
    document.querySelectorAll('.report-filter-row [data-range]').forEach(b => b.classList.remove('active'));
    renderReport();
    renderOverdueList();
    renderServiceReminders();
  }
  ['input', 'change'].forEach(evt => {
    el('reportFrom').addEventListener(evt, updateReportAfterDateChange);
    el('reportTo').addEventListener(evt, updateReportAfterDateChange);
  });
  wireDateStepper('reportFrom', 'reportFromUpBtn', 'reportFromDownBtn', updateReportAfterDateChange);
  wireDateStepper('reportTo', 'reportToUpBtn', 'reportToDownBtn', updateReportAfterDateChange);

  el('recordSearch').addEventListener('input', () => renderRecordsList(el('recordSearch').value));
  ['recordTypeFilter','recordPaymentFilter','recordMinAmount','recordMaxAmount'].forEach(id => el(id).addEventListener('input',()=>renderRecordsList(el('recordSearch').value)));

  el('recordsList').addEventListener('click', (e) => {
    if(e.target.closest('.quick-status-select') || e.target.closest('[data-convert]')) return;
    const delBtn = e.target.closest('[data-del]');
    if(delBtn){
      e.stopPropagation();
      const id = delBtn.getAttribute('data-del');
      const record = loadRecords().find(r => r.id === id);
      if(!record) return;
      if(!confirm('این فاکتور به سطل زباله منتقل شود؟ تا ۷ روز قابل بازگردانی است.')) return;
      if(!moveRecordToTrash(id)) return;
      if(editingRecordId === id){
        editingRecordId = null;
        el('editingBanner').style.display = 'none';
      }
      renderRecordsList(el('recordSearch').value);
      renderReport();
    renderOverdueList();
    renderServiceReminders();
      renderCustomerProfile();
      renderTrashList();
      renderInvNumberHint();
      return;
    }
    const card = e.target.closest('.record-card');
    if(card){
      const id = card.getAttribute('data-id');
      const record = loadRecords().find(r => r.id === id);
      if(record) loadRecordIntoForm(record);
    }
  });

  function loadRecordIntoForm(record, {openEditor = true} = {}){
    if(openEditor && window.InvoiceWorkspace && InvoiceWorkspace.page !== 'editor') InvoiceWorkspace.show('editor',false);
    if(draftController) draftController.suspend(true);
    editingRecordId = record.id;
    editingBaseRev = record._rev ?? null;
    hideEditConflict();
    documentSeller = record.sellerSnapshot ? InvoiceDocuments.seller(record.sellerSnapshot) : null;
    currentTaxVersion = record.taxCalculationVersion === 2 ? 2 : 1;
    invoiceBrandFree = !!record.brandFree;
    if(record.profileId && typeof switchProfile === 'function') switchProfile(record.profileId, true);
    setDocType(record.docType === 'proforma' ? 'proforma' : 'invoice', { keepNumber:true });
    el('proformaDays').value = (record.proformaDays !== undefined && record.proformaDays !== '') ? record.proformaDays : '7';
    el('deposit').value = record.deposit ? groupThousands(String(record.deposit)) : '';
    {
      const vals = {}; (record.extra || []).forEach(x => { vals[x.id] = x.value; });
      const defs = packFieldDefs();
      (record.extra || []).forEach(x => { if(!defs.some(d => d.id === x.id)) defs.push({ id:x.id, label:x.label, label_en:x.label_en, ltr:!!x.ltr }); });
      renderCustomFields(defs, vals);
    }
    el('invNumber').value = record.invNumber || '';
    el('invDate').value = record.invDate || '';
    el('paidStatus').value = record.paidStatus || '';
    syncPaidStatusButtons();
    if(record.design && window.__invSetDesign) window.__invSetDesign(record.design);
    setSelectedCategories(categoriesOf(record));
    renderCategoryButtons();
    el('custName').value = record.custName || '';
    el('custPhone').value = record.custPhone || '';
    el('custLandline').value = record.custLandline || '';
    el('custAddress').value = record.custAddress || '';
    el('custEconomicId').value = record.custEconomicId || '';
    el('custNationalId').value = record.custNationalId || '';
    el('custPostalCode').value = record.custPostalCode || '';
    el('alwaysShowCustIds').checked = !!record.alwaysShowCustIds;
    el('discount').value = record.discount ? groupThousands(String(record.discount)) : '';
    el('taxPercent').value = record.taxPercent || '';
    el('note').value = record.note || '';
    el('internalNote').value = record.internalNote || '';
    el('netProfit').value = record.netProfit ? groupThousands(String(record.netProfit)) : '';
    el('serviceReminderEnabled').checked = !!record.serviceReminderEnabled;
    el('serviceReminderMonths').value = record.serviceReminderMonths || (storage.get('inv_default_reminder_months') || '6');
    updateServiceReminderPreview();
    el('itemsWrap').innerHTML = '';
    const items = (record.items && record.items.length) ? record.items : [{}];
    items.forEach(it => addItemRow(it.description || '', it.qty === undefined ? 1 : it.qty, it.unitPrice || '', it.detail || '', it.useCustomTax || false, it.customTaxPercent, it.unit, it.warranty));
    el('editingBanner').style.display = 'flex';
    renderPreview();
    renderInvNumberHint();
    lastSaveFingerprint = editorFingerprint();
    if(draftController) draftController.suspend(false);
    if(openEditor) window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  el('cancelEditBtn').addEventListener('click', () => {
    if(lastSaveFingerprint !== editorFingerprint() && !confirm(JX('تغییرات ذخیره‌نشده کنار گذاشته شود؟', 'Discard unsaved changes?'))) return;
    startNewInvoice(false);
  });

  // ---------- backup / restore (export & import all data as a JSON file) ----------
  function getAllInvKeys(){
    return InvoiceStorage.keys().filter(k => k.startsWith('inv_') && !/^inv_(lic|device_id|cloud|legacy)/.test(k));
  }
  function renderBackupStatus(){
    const time = new Date(storage.get('inv_last_backup_at') || '');
    el('backupStatus').textContent = Number.isFinite(time.getTime())
      ? JX('آخرین درخواست دانلود پشتیبان: ','Last backup download requested: ') + time.toLocaleString(LANG==='en'?'en-GB':'fa-IR')
      : JX('هنوز دانلود پشتیبان ثبت نشده است.','No backup download recorded yet.');
  }
  renderBackupStatus();
  el('langToggle').addEventListener('click',()=>setTimeout(renderBackupStatus,0));

  el('downloadBackupBtn').addEventListener('click', () => {
    const data = {};
    getAllInvKeys().forEach(k => { data[k] = storage.get(k); });
    const payload = {
      app: 'invoice-generator-ac',
      version: 1,
      exportedAt: new Date().toISOString(),
      data,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const now = new Date();
    const pad = n => String(n).padStart(2, '0');
    const a = document.createElement('a');
    a.href = url;
    a.download = `فاکتورساز-پشتیبان-${now.getFullYear()}-${pad(now.getMonth()+1)}-${pad(now.getDate())}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast('فایل پشتیبان دانلود شد');
    storage.set('inv_last_backup_at',payload.exportedAt);
    renderBackupStatus();
  });

  el('restoreBackupBtn').addEventListener('click', () => el('restoreFileInput').click());

  el('restoreFileInput').addEventListener('change', (e) => {
    const file = e.target.files && e.target.files[0];
    if(!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try{
        const parsed = JSON.parse(reader.result);
        const data = (parsed && parsed.data && typeof parsed.data === 'object') ? parsed.data : parsed;
        if(!data || typeof data !== 'object' || Array.isArray(data)) throw new Error('ساختار فایل شناخته‌شده نیست');
        const keys = Object.keys(data).filter(k => k.startsWith('inv_') && !/^inv_(lic|device_id|cloud|legacy)/.test(k));
        keys.forEach(k => {
          if(typeof data[k] !== 'string') throw new Error('مقدار نامعتبر در فایل پشتیبان');
          if(k === 'inv_logo') data[k] = InvoiceCore.safeLogo(data[k]);
          if(k === 'inv_records' || k === 'inv_trash'){
            const list = JSON.parse(data[k]);
            if(!Array.isArray(list) || list.some(r => !r || typeof r !== 'object' || typeof r.id !== 'string' || !Array.isArray(r.items))) throw new Error('ساختار فاکتورها معتبر نیست');
          }
        });
        if(keys.length === 0) throw new Error('هیچ داده‌ی قابل‌بازیابی در این فایل پیدا نشد');
        const incoming = JSON.parse(data.inv_records || '[]');
        const existingIds = new Set(loadRecords().map(r=>r.id));
        const duplicates = incoming.filter(r=>existingIds.has(r.id)).length;
        if(!confirm(`این فایل شامل ${incoming.length} فاکتور است؛ ${duplicates} شناسه از قبل موجود است. قبل از بازیابی یک پشتیبان از اطلاعات فعلی دانلود می‌شود. ادامه می‌دهید؟`)){
          e.target.value = '';
          return;
        }
        el('downloadBackupBtn').click();
        keys.forEach(k => {
          if(window.Cloud && Cloud.active() && Cloud.loggedIn()){
            // در حالت حساب آنلاین، فاکتورهای فایل پشتیبان مستقیم کش را عوض نمی‌کنند؛ از مسیر «مهاجرت» (با سقف و بدون تکرار) وارد می‌شوند
            if(k === 'inv_records'){ storage.set('inv_legacy_records', data[k]); storage.set('inv_cloud_migrate_pending', '1'); try{ localStorage.removeItem('inv_legacy_migrated'); }catch(e){} return; }
            if(k === 'inv_trash'){ storage.set('inv_legacy_trash', data[k]); return; }
          }
          storage.set(k, data[k]);
        });
        showToast('بازیابی انجام شد؛ صفحه در حال بارگذاری مجدد...');
        setTimeout(() => location.reload(), 1000);
      }catch(err){
        alert('این فایل قابل بازیابی نیست: ' + err.message);
      }
      e.target.value = '';
    };
    reader.readAsText(file);
  });

  el('trashList').addEventListener('click', (e) => {
    const restoreBtn = e.target.closest('[data-restore]');
    if(restoreBtn){
      const id = restoreBtn.getAttribute('data-restore');
      restoreFromTrash(id);
      renderTrashList();
      renderRecordsList(el('recordSearch').value);
      renderReport();
      renderOverdueList();
      renderServiceReminders();
      renderCustomerProfile();
      showToast('فاکتور بازگردانده شد');
      renderInvNumberHint();
      return;
    }
    const permBtn = e.target.closest('[data-perm-del]');
    if(permBtn){
      const id = permBtn.getAttribute('data-perm-del');
      if(!confirm('این فاکتور برای همیشه حذف شود؟ این کار قابل بازگشت نیست.')) return;
      permanentlyDeleteFromTrash(id);
      renderTrashList();
      return;
    }
  });

  renderRecordsList('');
  renderReport();
    renderOverdueList();
    renderServiceReminders();
  renderTrashList();

  const tx = new WeakMap(), at = new WeakMap();
  const HAS = /[\u0600-\u06FF]/;
  function trText(node){
    const raw = node.data, rec = tx.get(node);
    if(rec && rec.out === raw) return;
    if(!HAS.test(raw) && !/[۰-۹]/.test(raw)) return;
    const m = raw.match(/^(\s*)([\s\S]*?)(\s*)$/);
    if(!m[2]) return;
    const out = m[1] + trCore(m[2]) + m[3];
    if(out === raw) return;
    tx.set(node, { orig: raw, out });
    node.data = out;
  }
  function trAttrs(elm){
    ['placeholder', 'title'].forEach(a => {
      if(!elm.hasAttribute || !elm.hasAttribute(a)) return;
      const raw = elm.getAttribute(a);
      const rec = at.get(elm) || {}; if(rec[a] && rec[a].out === raw) return;
      if(!HAS.test(raw)) return;
      const out = trCore(raw); if(out === raw) return;
      rec[a] = { orig: raw, out }; at.set(elm, rec); elm.setAttribute(a, out);
    });
  }
  function walk(root, fn){
    if(root.nodeType === 3){ trText(root); return; }
    if(root.nodeType !== 1) return;
    trAttrs(root);
    const tw = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT);
    let n; while((n = tw.nextNode())){ if(n.nodeType === 3) trText(n); else trAttrs(n); }
  }
  function restoreAll(){
    const tw = document.createTreeWalker(document.body, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT);
    let n; while((n = tw.nextNode())){
      if(n.nodeType === 3){ const r = tx.get(n); if(r && r.out === n.data){ n.data = r.orig; tx.delete(n); } }
      else { const r = at.get(n); if(r) for(const a in r) if(n.getAttribute(a) === r[a].out) n.setAttribute(a, r[a].orig); at.delete(n); }
    }
    /* عنوان صفحه با applyJobUI تنظیم می‌شود */
  }
  const obs = new MutationObserver(muts => {
    if(LANG !== 'en') return;
    muts.forEach(m => {
      if(m.type === 'characterData') trText(m.target);
      else if(m.type === 'attributes') trAttrs(m.target);
      else m.addedNodes.forEach(n => walk(n));
    });
  });
  obs.observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['placeholder', 'title'] });
  const _confirm = window.confirm.bind(window), _alert = window.alert.bind(window);
  window.confirm = m => _confirm(T(m)); window.alert = m => _alert(T(m));

  function applyLang(){
    const en = LANG === 'en';
    document.documentElement.lang = en ? 'en' : 'fa';
    document.documentElement.dir = en ? 'ltr' : 'rtl';
    document.body.style.direction = en ? 'ltr' : 'rtl';
    document.body.classList.toggle('lang-en', en);
    el('langToggle').textContent = en ? 'فا' : 'EN';
    if(en){ walk(document.body); } else restoreAll();
    ['invDate', 'reportFrom', 'reportTo'].forEach(id => { const v = el(id).value; el(id).value = en ? toLatin(v) : toFa(toLatin(v)); });
    renderPreview(); renderRecordsList(el('recordSearch').value); renderReport(); renderOverdueList(); renderServiceReminders();
    renderCustomerProfile(); renderTrashList(); renderInvNumberHint(); renderCategoryButtons(); renderCategoryFilterButtons();
    renderCategoryManagerList(); renderPresetManagerList(); updateServiceReminderPreview(); updatePdfNamePreview(); refreshAllMoneyWords(); if(window.__licRefresh) window.__licRefresh();
    applyJobUI(); renderJobGrid(); renderCustomFields(customDefs, customFieldValues()); if(window.Cloud) Cloud.rerender();
  }
  el('langToggle').addEventListener('click', () => {
    LANG = LANG === 'en' ? 'fa' : 'en';
    storage.set('inv_lang', LANG);
    applyLang();
  });

  // ---------- جا دادن پیش‌نمایش فاکتور در عرض صفحهٔ موبایل ----------
  function fitSheetToScreen(){
    const sheet = el('invoiceSheet');
    const wrap = sheet.parentElement;
    const DESIGN_W = 640;
    const wide = window.innerWidth > 760;
    sheet.classList.remove('fit-scaled'); wrap.classList.remove('fit-scaled-wrap');
    sheet.style.removeProperty('--screen-scale');
    const avail = wrap.clientWidth;
    if(wide){
      if(avail >= DESIGN_W){ fitContactLine(sheet); return; } // جا کافی است؛ همان چیدمان معمولی
      sheet.classList.add('fit-scaled'); wrap.classList.add('fit-scaled-wrap');
    }
    sheet.style.setProperty('--screen-scale', avail < DESIGN_W ? (avail / DESIGN_W).toFixed(4) : '1');
    fitContactLine(sheet);
  }
  window.addEventListener('resize', fitSheetToScreen);
  document.fonts.addEventListener('loadingdone', () => fitContactLine(el('invoiceSheet')));
  window.addEventListener('beforeprint', () => fitContactLine(el('invoiceSheet')));
  window.addEventListener('afterprint', fitSheetToScreen);
  if(window.ResizeObserver){
    let lastPreviewWidth = -1;
    new ResizeObserver(entries => {
      const width = entries[0].contentRect.width;
      if(Math.abs(width - lastPreviewWidth) < 0.5) return;
      lastPreviewWidth = width;
      requestAnimationFrame(fitSheetToScreen);
    }).observe(el('invoiceSheet').parentElement);
  }
  window.addEventListener('orientationchange', () => setTimeout(fitSheetToScreen, 200));
  el('langToggle').addEventListener('click', () => setTimeout(fitSheetToScreen, 0));
  fitSheetToScreen();

  // ---------- قالب و پالت فاکتور ----------
  const PALETTES = [
    { id:'black',  name:'مشکی',      accent:'#111111', tint:'#f2f2f2' },
    { id:'navy',   name:'آبی نفتی',  accent:'#1e3a8a', tint:'#eaf0fb' },
    { id:'sky',    name:'آبی آسمانی', accent:'#0369a1', tint:'#e6f3fa' },
    { id:'emerald',name:'زمردی',     accent:'#047857', tint:'#e6f5ef' },
    { id:'teal',   name:'فیروزه‌ای',  accent:'#0f766e', tint:'#e3f4f2' },
    { id:'purple', name:'بنفش',      accent:'#6d28d9', tint:'#f0eafc' },
    { id:'crimson',name:'زرشکی',     accent:'#9f1239', tint:'#fbe9ee' },
    { id:'orange', name:'نارنجی',    accent:'#c2410c', tint:'#fdeee4' },
    { id:'brown',  name:'قهوه‌ای',    accent:'#92400e', tint:'#f8efe3' },
    { id:'slate',  name:'طوسی',      accent:'#475569', tint:'#eef1f4' },
    { id:'ink',    name:'سرمه‌ای تیره', accent:'#0f172a', tint:'#e9edf3' },
    { id:'indigo', name:'نیلی',       accent:'#4338ca', tint:'#ecebfb' },
    { id:'cyan',   name:'آبی دریایی',  accent:'#0e7490', tint:'#e2f3f7' },
    { id:'forest', name:'سبز جنگلی',  accent:'#14532d', tint:'#e5f1e9' },
    { id:'olive',  name:'زیتونی',     accent:'#4d7c0f', tint:'#eef5e1' },
    { id:'rose',   name:'صورتی',      accent:'#be185d', tint:'#fbe7f0' },
    { id:'wine',   name:'شرابی',      accent:'#7f1d1d', tint:'#f6e7e7' },
    { id:'amber',  name:'کهربایی',    accent:'#b45309', tint:'#fbefdc' },
    { id:'gold',   name:'طلایی',      accent:'#a16207', tint:'#f8f0d9' },
    { id:'graphite',name:'گرافیتی',   accent:'#374151', tint:'#eceef1' },
  ];
  const TEMPLATES = [
    { id:'block',   name:'بلوک',     dark:true, bleed:true, pattern:true, group:'bold' },
    { id:'ribbon',  name:'روبان',    dark:true, bleed:true, pattern:true, group:'bold' },
    { id:'diag',    name:'دیاگونال', dark:true, bleed:true, pattern:true, group:'bold' },
    { id:'royal',   name:'سلطنتی',   dark:true, bleed:true, pattern:true, group:'bold' },
    { id:'rail',    name:'ستونی',    dark:true, bleed:true, pattern:true, group:'bold' },
    { id:'prime',    name:'پریمیوم', dark:true,  bleed:true },
    { id:'aurora',   name:'اورورا',  bleed:true },
    { id:'editorial',name:'نشریه',   bleed:true },
    { id:'geo',      name:'هندسی',   dark:true,  bleed:true },
    { id:'noir',     name:'شب',      dark:true,  bleed:true },
    { id:'classic', name:'کلاسیک', old:true },
    { id:'modern',  name:'مدرن', old:true },
    { id:'minimal', name:'مینیمال', old:true },
    { id:'banner',  name:'نواری', old:true },
    { id:'formal',  name:'رسمی', old:true },
    { id:'centered',name:'مرکزی', old:true },
    { id:'split',   name:'دوبخشی', old:true },
    { id:'card',    name:'کارتی', old:true },
    { id:'frame',   name:'قاب‌دار', old:true },
    { id:'compact', name:'فشرده', old:true },
    { id:'luxe',    name:'لوکس', old:true },
  ];
  const TEMPLATE_THUMBS = {
    classic: '<rect x="2" y="2" width="50" height="64" class="th-stroke" stroke-width="1.5"/><rect x="6" y="6" width="20" height="4" class="th-line"/><rect x="6" y="13" width="42" height="9" class="th-stroke" stroke-width="1"/><rect x="6" y="26" width="42" height="6" class="th-acc"/><rect x="6" y="35" width="42" height="2" class="th-line"/><rect x="6" y="40" width="42" height="2" class="th-line"/><rect x="26" y="49" width="22" height="10" class="th-stroke" stroke-width="1"/>',
    modern:  '<rect x="0" y="0" width="54" height="5" class="th-acc"/><rect x="6" y="10" width="20" height="4" class="th-acc" opacity=".8"/><rect x="6" y="18" width="42" height="9" rx="3" class="th-tint"/><rect x="6" y="31" width="42" height="6" rx="1.5" class="th-acc"/><rect x="6" y="40" width="42" height="1.5" class="th-line"/><rect x="6" y="45" width="42" height="1.5" class="th-line"/><rect x="24" y="52" width="24" height="10" rx="3" class="th-tint"/>',
    minimal: '<rect x="6" y="8" width="20" height="3" class="th-line"/><rect x="6" y="15" width="42" height="1" class="th-line"/><rect x="6" y="19" width="42" height="9" fill="none"/><rect x="6" y="30" width="42" height="1.5" class="th-acc"/><rect x="6" y="36" width="42" height="1" class="th-line"/><rect x="6" y="42" width="42" height="1" class="th-line"/><rect x="28" y="52" width="20" height="2" class="th-acc"/>',
    banner:  '<rect x="4" y="4" width="46" height="12" rx="3" class="th-acc"/><rect x="4" y="20" width="46" height="9" rx="2" class="th-tint"/><rect x="46" y="20" width="4" height="9" class="th-acc"/><rect x="4" y="33" width="46" height="5" class="th-acc"/><rect x="4" y="41" width="46" height="4" class="th-tint"/><rect x="4" y="49" width="46" height="2" class="th-line"/><rect x="22" y="55" width="28" height="9" rx="3" class="th-acc"/>',
    formal:  '<rect x="2" y="2" width="50" height="64" class="th-stroke" stroke-width="1"/><rect x="5" y="5" width="44" height="58" class="th-stroke" stroke-width="1"/><rect x="9" y="9" width="20" height="3" class="th-line"/><rect x="9" y="16" width="36" height="8" class="th-stroke" stroke-width=".8"/><rect x="9" y="28" width="36" height="6" class="th-tint"/><rect x="9" y="28" width="36" height="6" class="th-stroke" stroke-width=".8"/><rect x="9" y="37" width="36" height="12" class="th-stroke" stroke-width=".8"/><rect x="28" y="52" width="17" height="7" class="th-tint"/>',
  };
  Object.assign(TEMPLATE_THUMBS, {
    centered:'<rect x="0" y="0" width="54" height="3" class="th-acc"/><rect x="0" y="65" width="54" height="3" class="th-acc"/><rect x="17" y="8" width="20" height="4" class="th-acc" opacity=".85"/><rect x="12" y="15" width="30" height="2" class="th-line"/><rect x="6" y="20" width="42" height="1" class="th-acc"/><rect x="6" y="24" width="42" height="8" rx="2" class="th-tint"/><rect x="6" y="36" width="42" height="6" class="th-acc"/><rect x="6" y="45" width="42" height="1.5" class="th-line"/><rect x="6" y="50" width="42" height="1.5" class="th-line"/><rect x="6" y="56" width="42" height="1.5" class="th-acc"/>',
    split:   '<rect x="4" y="4" width="28" height="13" rx="2" class="th-acc"/><rect x="32" y="4" width="18" height="13" rx="2" class="th-tint"/><rect x="4" y="21" width="46" height="9" rx="2" class="th-stroke" stroke-width="1"/><rect x="4" y="34" width="46" height="5" class="th-acc"/><rect x="4" y="41" width="46" height="4" class="th-tint"/><rect x="4" y="48" width="46" height="2" class="th-line"/><rect x="26" y="55" width="24" height="9" rx="2" class="th-stroke" stroke-width="1"/>',
    card:    '<rect x="0" y="0" width="54" height="68" class="th-tint"/><rect x="4" y="4" width="46" height="12" rx="3" fill="#fff"/><rect x="44" y="4" width="6" height="12" rx="2" class="th-acc"/><rect x="4" y="20" width="46" height="9" rx="3" fill="#fff"/><rect x="4" y="33" width="46" height="22" rx="3" fill="#fff"/><rect x="4" y="33" width="46" height="5" class="th-acc"/><rect x="26" y="58" width="24" height="7" rx="3" fill="#fff"/>',
    frame:   '<rect x="2" y="2" width="50" height="64" class="th-stroke" stroke-width="4"/><rect x="7" y="7" width="40" height="54" class="th-stroke" stroke-width=".6"/><rect x="10" y="11" width="18" height="3" class="th-acc"/><rect x="10" y="18" width="34" height="8" class="th-stroke" stroke-width=".8"/><rect x="10" y="30" width="34" height="5" class="th-acc"/><rect x="10" y="38" width="34" height="2" class="th-line"/><rect x="10" y="43" width="34" height="2" class="th-line"/><rect x="26" y="49" width="18" height="7" class="th-acc"/>',
    compact: '<rect x="3" y="3" width="48" height="62" class="th-stroke" stroke-width=".8"/><rect x="7" y="7" width="16" height="3" class="th-acc" opacity=".85"/><rect x="7" y="12" width="40" height="1" class="th-acc"/><rect x="7" y="15" width="40" height="6" class="th-stroke" stroke-width=".6"/><rect x="7" y="24" width="40" height="1.2" class="th-acc"/><rect x="7" y="27" width="40" height="1" class="th-line"/><rect x="7" y="30" width="40" height="1" class="th-line"/><rect x="7" y="33" width="40" height="1" class="th-line"/><rect x="7" y="36" width="40" height="1" class="th-line"/><rect x="7" y="39" width="40" height="1" class="th-line"/><rect x="7" y="42" width="40" height="1" class="th-line"/><rect x="28" y="48" width="19" height="7" class="th-stroke" stroke-width=".6"/>',
    luxe:    '<rect x="2" y="2" width="50" height="64" class="th-stroke" stroke-width="1"/><rect x="4" y="4" width="46" height="60" class="th-stroke" stroke-width=".6"/><rect x="9" y="9" width="18" height="3" class="th-acc" opacity=".85"/><rect x="9" y="15" width="36" height="1" class="th-acc"/><rect x="9" y="19" width="36" height="1" class="th-acc"/><rect x="9" y="30" width="36" height="1.4" class="th-acc"/><rect x="9" y="34" width="36" height="1" class="th-line"/><rect x="9" y="39" width="36" height="1" class="th-line"/><rect x="9" y="44" width="36" height="1.4" class="th-acc"/><rect x="28" y="50" width="17" height="1" class="th-acc"/><rect x="28" y="53" width="17" height="1" class="th-acc"/>',
  });

  Object.assign(TEMPLATE_THUMBS, {
    prime:    '<rect x="0" y="0" width="54" height="24" class="th-acc"/><circle cx="48" cy="3" r="9" fill="#fff" opacity=".18"/><rect x="6" y="7" width="18" height="3" fill="#fff" opacity=".95"/><rect x="6" y="13" width="26" height="2" fill="#fff" opacity=".55"/><rect x="5" y="19" width="44" height="12" rx="3" fill="#fff" stroke="#d8d8d8"/><rect x="5" y="35" width="44" height="5" rx="1.5" class="th-acc"/><rect x="5" y="42" width="44" height="2" class="th-line"/><rect x="5" y="47" width="44" height="2" class="th-line"/><rect x="5" y="55" width="44" height="8" rx="2.5" class="th-acc"/>',
    aurora:   '<circle cx="4" cy="2" r="16" class="th-tint"/><rect x="0" y="0" width="54" height="3" class="th-acc"/><rect x="6" y="8" width="18" height="3.5" class="th-acc" opacity=".85"/><rect x="34" y="7" width="14" height="6" rx="3" class="th-acc"/><rect x="5" y="19" width="44" height="11" rx="5" fill="#fff" stroke="#d8d8d8"/><rect x="5" y="34" width="44" height="5" rx="2.5" class="th-tint"/><rect x="5" y="42" width="44" height="1.5" class="th-line"/><rect x="5" y="47" width="44" height="1.5" class="th-line"/><rect x="5" y="55" width="44" height="8" rx="4" class="th-acc"/>',
    editorial:'<rect x="48" y="0" width="6" height="68" class="th-acc"/><rect x="5" y="8" width="24" height="5" class="th-acc" opacity=".9"/><rect x="5" y="16" width="38" height="1.5" class="th-acc"/><rect x="5" y="21" width="38" height=".8" class="th-line"/><rect x="5" y="29" width="38" height=".8" class="th-line"/><rect x="5" y="34" width="38" height="1.2" class="th-acc"/><rect x="5" y="40" width="38" height=".8" class="th-line"/><rect x="5" y="46" width="38" height=".8" class="th-line"/><rect x="22" y="53" width="21" height="2" class="th-acc"/><rect x="28" y="58" width="15" height="4" class="th-acc" opacity=".8"/>',
    geo:      '<polygon points="0,0 54,0 54,22 0,30" class="th-acc"/><rect x="6" y="6" width="16" height="3" fill="#fff" opacity=".95"/><rect x="6" y="12" width="24" height="2" fill="#fff" opacity=".55"/><rect x="5" y="22" width="44" height="12" rx="3" fill="#fff" stroke="#d8d8d8"/><rect x="5" y="38" width="44" height="5" rx="1.5" class="th-acc"/><rect x="5" y="45" width="44" height="2" class="th-line"/><rect x="5" y="50" width="44" height="2" class="th-line"/><polygon points="0,68 0,48 20,68" class="th-acc"/>',
    noir:     '<rect x="0" y="0" width="54" height="68" fill="#0b1220"/><circle cx="54" cy="0" r="22" class="th-acc" opacity=".55"/><rect x="6" y="7" width="18" height="3" fill="#fff"/><rect x="34" y="7" width="14" height="3" class="th-tint"/><rect x="5" y="15" width="44" height=".8" class="th-tint"/><rect x="5" y="20" width="44" height="11" rx="3" fill="#fff" opacity=".1"/><rect x="5" y="35" width="44" height="5" rx="1.5" fill="#fff" opacity=".18"/><rect x="5" y="43" width="44" height="2" fill="#fff" opacity=".12"/><rect x="5" y="48" width="44" height="2" fill="#fff" opacity=".12"/><rect x="5" y="55" width="44" height="8" rx="3" fill="#fff"/>',
  });

  Object.assign(TEMPLATE_THUMBS, {
    block:  '<rect x="0" y="0" width="54" height="26" fill="#fff"/><rect x="30" y="0" width="24" height="26" class="th-acc"/><rect x="34" y="6" width="16" height="12" fill="#fff" opacity=".95"/><rect x="5" y="9" width="20" height="5" fill="#111"/><rect x="0" y="25" width="54" height="2.4" fill="#111"/><rect x="5" y="31" width="44" height="1.6" fill="#111"/><rect x="5" y="36" width="44" height="5" fill="#111"/><rect x="5" y="43" width="44" height="1.4" class="th-line"/><rect x="5" y="48" width="44" height="1.4" class="th-line"/><rect x="5" y="55" width="44" height="9" class="th-acc"/><rect x="5" y="55" width="4" height="9" fill="#111"/>',
    ribbon: '<polygon points="0,10 14,10 14,28 0,28 5,19" class="th-acc" opacity=".6"/><polygon points="54,10 40,10 40,28 54,28 49,19" class="th-acc" opacity=".6"/><rect x="8" y="6" width="38" height="20" class="th-acc"/><rect x="14" y="13" width="18" height="4" fill="#fff"/><rect x="6" y="31" width="14" height="6" class="th-acc" opacity=".35"/><rect x="5" y="40" width="44" height="5" class="th-acc"/><rect x="5" y="47" width="44" height="1.6" class="th-line"/><polygon points="3,55 51,55 48,60 51,65 3,65 6,60" class="th-acc"/>',
    diag:   '<polygon points="0,0 54,0 54,12 0,28" class="th-acc" opacity=".35"/><polygon points="0,0 36,0 20,28 0,28" class="th-acc"/><rect x="5" y="9" width="14" height="3.5" fill="#fff"/><rect x="38" y="6" width="10" height="9" class="th-acc" opacity=".8"/><rect x="6" y="26" width="42" height="11" rx="3" fill="#fff" stroke="#d8d8d8"/><rect x="5" y="41" width="44" height="5" rx="1" class="th-acc"/><rect x="5" y="48" width="44" height="1.6" class="th-line"/><polygon points="0,68 54,56 54,68" class="th-acc"/>',
    royal:  '<rect x="0" y="0" width="54" height="68" fill="#0b1220"/><rect x="3" y="3" width="48" height="62" fill="none" stroke="#d9b45a" stroke-width="1.2"/><rect x="5.5" y="5.5" width="43" height="57" fill="none" stroke="#d9b45a" stroke-width=".5"/><rect x="14" y="10" width="26" height="4.5" fill="#d9b45a"/><rect x="10" y="18" width="34" height=".8" fill="#d9b45a"/><rect x="12" y="23" width="30" height="7" fill="none" stroke="#d9b45a" stroke-width=".6"/><rect x="9" y="33" width="36" height="5" fill="#d9b45a"/><rect x="9" y="40" width="36" height="1.4" fill="#d9b45a" opacity=".4"/><rect x="9" y="45" width="36" height="1.4" fill="#d9b45a" opacity=".4"/><rect x="9" y="52" width="36" height="7" fill="#f6e4a6"/>',
    rail:   '<rect x="0" y="0" width="12" height="68" class="th-acc"/><rect x="4" y="12" width="4" height="30" fill="#fff" opacity=".9"/><rect x="17" y="6" width="22" height="5" fill="#111"/><rect x="38" y="4" width="11" height="9" class="th-acc"/><rect x="17" y="14" width="32" height="1.6" class="th-acc"/><rect x="17" y="19" width="32" height="9" class="th-tint"/><rect x="17" y="32" width="32" height="5" class="th-acc"/><rect x="17" y="39" width="32" height="1.4" class="th-line"/><rect x="17" y="44" width="32" height="1.4" class="th-line"/><rect x="17" y="52" width="32" height="9" class="th-acc"/>',
  });
  const DEFAULT_DESIGN = { template:'prime', palette:'black', custom:'#1e3a8a', tint:'', radius:'auto', font:'md', zebra:'auto', logo:'md', face:'vazir', tface:'same', logoPos:'right', titleColor:'', totalColor:'' };
  let design = Object.assign({}, DEFAULT_DESIGN);
  try{ const saved = JSON.parse(storage.get('inv_design') || 'null'); if(saved && typeof saved === 'object') design = Object.assign({}, DEFAULT_DESIGN, saved); }catch(e){}

  function hexToRgb(hex){
    const m = /^#?([0-9a-f]{6})$/i.exec(hex || ''); if(!m) return [17,17,17];
    const n = parseInt(m[1], 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }
  function rgbToHex(r, g, b){ return '#' + [r, g, b].map(v => Math.round(v).toString(16).padStart(2, '0')).join(''); }
  function colorsForDesign(d){
    if(d.palette === 'custom'){
      const [r, g, b] = hexToRgb(d.custom);
      const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
      return { accent: rgbToHex(r, g, b), tint: rgbToHex(r + (255 - r) * 0.9, g + (255 - g) * 0.9, b + (255 - b) * 0.9), on: lum > 0.6 ? '#111111' : '#ffffff' };
    }
    const pal = PALETTES.find(p => p.id === d.palette) || PALETTES[0];
    const [r, g, b] = hexToRgb(pal.accent);
    const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
    return { accent: pal.accent, tint: pal.tint, on: lum > 0.6 ? '#111111' : '#ffffff' };
  }
  function applyDesign(){
    const c = colorsForDesign(design);
    const sheet = el('invoiceSheet');
    sheet.setAttribute('data-template', TEMPLATES.some(t => t.id === design.template) ? design.template : 'prime');
    { const tp = TEMPLATES.find(t => t.id === sheet.getAttribute('data-template')) || {}; if(tp.dark) sheet.setAttribute('data-dark', '1'); else sheet.removeAttribute('data-dark'); if(tp.bleed) sheet.setAttribute('data-bleed', '1'); else sheet.removeAttribute('data-bleed'); if(tp.pattern) sheet.setAttribute('data-pattern', '1'); else sheet.removeAttribute('data-pattern'); }
    sheet.style.setProperty('--inv-accent', c.accent);
    const tintFinal = /^#[0-9a-f]{6}$/i.test(design.tint || '') ? design.tint : c.tint;
    sheet.style.setProperty('--inv-tint', tintFinal);
    sheet.style.setProperty('--inv-on', c.on);
    sheet.setAttribute('data-font', design.font || 'md');
    sheet.setAttribute('data-logo', design.logo || 'md');
    ['radius', 'zebra'].forEach(k => { if(design[k] && design[k] !== 'auto') sheet.setAttribute('data-' + k, design[k]); else sheet.removeAttribute('data-' + k); });
    document.querySelectorAll('.opt-group [data-opt]').forEach(g => {
      const cur = design[g.getAttribute('data-opt')];
      g.querySelectorAll('.status-btn').forEach(b => b.classList.toggle('active', b.getAttribute('data-value') === cur));
    });
    el('customTint').value = tintFinal;
    sheet.setAttribute('data-face', design.face || 'vazir');
    sheet.setAttribute('data-tface', design.tface || 'same');
    sheet.setAttribute('data-logopos', design.logoPos || 'right');
    const isHex = (v) => /^#[0-9a-f]{6}$/i.test(v || '');
    const onFor = (hex) => { const [r, g, b] = hexToRgb(hex); return (0.299 * r + 0.587 * g + 0.114 * b) / 255 > 0.6 ? '#111111' : '#ffffff'; };
    if(isHex(design.titleColor)){ sheet.setAttribute('data-tcolor', '1'); sheet.style.setProperty('--inv-title', design.titleColor); }
    else { sheet.removeAttribute('data-tcolor'); sheet.style.removeProperty('--inv-title'); }
    if(isHex(design.totalColor)){ sheet.setAttribute('data-tot', '1'); sheet.style.setProperty('--inv-total', design.totalColor); sheet.style.setProperty('--inv-total-on', onFor(design.totalColor)); }
    else { sheet.removeAttribute('data-tot'); sheet.style.removeProperty('--inv-total'); sheet.style.removeProperty('--inv-total-on'); }
    el('customTitleColor').value = isHex(design.titleColor) ? design.titleColor : c.accent;
    el('customTotalColor').value = isHex(design.totalColor) ? design.totalColor : c.accent;
    const grid = el('templateGrid'), pg = el('paletteGrid');
    grid.style.setProperty('--inv-accent', c.accent); grid.style.setProperty('--inv-tint', tintFinal);
    grid.querySelectorAll('.template-card').forEach(b => b.classList.toggle('active', b.getAttribute('data-template') === sheet.getAttribute('data-template')));
    { const od = grid.querySelector('.template-old'); const cur = TEMPLATES.find(t => t.id === sheet.getAttribute('data-template')); if(od && cur && cur.old) od.open = true; }
    pg.querySelectorAll('.swatch').forEach(b => b.classList.toggle('active', b.getAttribute('data-palette') === design.palette));
    el('customAccent').value = design.palette === 'custom' ? c.accent : (design.custom || '#1e3a8a');
    fitContactLine(sheet);
  }
  function setDesign(next, persist){
    design = Object.assign({}, design, next);
    if(persist !== false) storage.set('inv_design', JSON.stringify(design));
    applyDesign();
  }
  function buildDesignPanel(){
    const card = t => `
      <button type="button" class="template-card" data-template="${t.id}">
        <svg viewBox="0 0 54 68" aria-hidden="true">${TEMPLATE_THUMBS[t.id]}</svg>
        <span>${t.name}</span>
      </button>`;
    el('templateGrid').innerHTML = '<div class="tpl-group-title">🔥 قالب‌های ویژه (درشت و پرکنتراست)</div>' + TEMPLATES.filter(t => t.group === 'bold').map(card).join('') +
      '<div class="tpl-group-title">🎨 قالب‌های مدرن</div>' + TEMPLATES.filter(t => !t.old && t.group !== 'bold').map(card).join('') +
      '<details class="template-old"><summary>قالب‌های ساده و قدیمی</summary><div class="template-grid">' + TEMPLATES.filter(t => t.old).map(card).join('') + '</div></details>';
    el('paletteGrid').innerHTML = PALETTES.map(p =>
      `<button type="button" class="swatch" data-palette="${p.id}" style="background:${p.accent};" title="${p.name}"></button>`).join('');
  }
  window.__invDesign = () => design;
  window.__invSetDesign = (d) => setDesign(d);
  buildDesignPanel();
  el('templateGrid').addEventListener('click', (e) => {
    const b = e.target.closest('.template-card'); if(!b) return;
    setDesign({ template: b.getAttribute('data-template') });
  });
  el('paletteGrid').addEventListener('click', (e) => {
    const b = e.target.closest('.swatch'); if(!b) return;
    setDesign({ palette: b.getAttribute('data-palette') });
  });
  el('customAccent').addEventListener('input', () => setDesign({ palette: 'custom', custom: el('customAccent').value }));
  el('customTint').addEventListener('input', () => setDesign({ tint: el('customTint').value }));
  el('autoTintBtn').addEventListener('click', () => setDesign({ tint: '' }));
  document.querySelectorAll('.opt-group [data-opt]').forEach(g => g.addEventListener('click', (e) => {
    const b = e.target.closest('.status-btn'); if(!b) return;
    setDesign({ [g.getAttribute('data-opt')]: b.getAttribute('data-value') });
  }));
  el('resetDesignBtn').addEventListener('click', () => setDesign(Object.assign({}, DEFAULT_DESIGN)));
  // ---------- رنگ عنوان‌ها / مبلغ نهایی ----------
  el('customTitleColor').addEventListener('input', () => setDesign({ titleColor: el('customTitleColor').value }));
  el('autoTitleBtn').addEventListener('click', () => setDesign({ titleColor: '' }));
  el('customTotalColor').addEventListener('input', () => setDesign({ totalColor: el('customTotalColor').value }));
  el('autoTotalBtn').addEventListener('click', () => setDesign({ totalColor: '' }));

  // ---------- اعتبارسنجی ظاهر (برای فایل/کد واردشده و دادهٔ ذخیره‌شده) ----------
  const HEX_RE = /^#[0-9a-f]{6}$/i;
  const ALLOWED = {
    radius:['auto','sharp','soft','round'], font:['sm','md','lg'], zebra:['auto','on','off'], logo:['sm','md','lg'],
    face:['vazir','system','naskh'], tface:['same','nastaliq','ruqaa','bold'], logoPos:['right','center','left'],
  };
  function sanitizeDesign(d){
    const out = {};
    if(!d || typeof d !== 'object') return out;
    if(TEMPLATES.some(t => t.id === d.template)) out.template = d.template;
    if(d.palette === 'custom' || PALETTES.some(p => p.id === d.palette)) out.palette = d.palette;
    ['custom', 'tint', 'titleColor', 'totalColor'].forEach(k => {
      if(typeof d[k] === 'string' && (HEX_RE.test(d[k]) || (d[k] === '' && k !== 'custom'))) out[k] = d[k];
    });
    Object.keys(ALLOWED).forEach(k => { if(ALLOWED[k].includes(d[k])) out[k] = d[k]; });
    return out;
  }
  function sanitizePalette(p){
    if(!p || typeof p !== 'object') return null;
    const name = String(p.name || '').trim().slice(0, 40);
    if(!name || !HEX_RE.test(p.accent || '') || !HEX_RE.test(p.tint || '')) return null;
    return { name, accent: p.accent, tint: p.tint, title: HEX_RE.test(p.title || '') ? p.title : '', total: HEX_RE.test(p.total || '') ? p.total : '' };
  }
  function loadSavedPalettes(){
    try{
      const arr = JSON.parse(storage.get('inv_saved_palettes') || '[]');
      return Array.isArray(arr) ? arr.map(sanitizePalette).filter(Boolean).slice(0, 50) : [];
    }catch(e){ return []; }
  }
  function saveSavedPalettes(arr){ storage.set('inv_saved_palettes', JSON.stringify(arr.slice(0, 50))); }

  function renderSavedPalettes(){
    const list = loadSavedPalettes();
    const box = el('savedPaletteList');
    if(!list.length){ box.innerHTML = '<div class="hint">هنوز مجموعه رنگی ذخیره نشده است.</div>'; return; }
    box.innerHTML = list.map((p, i) => `
      <span class="saved-pal">
        <button type="button" data-apply="${i}"><i class="dot" style="background:${p.accent};"></i>${escapeHtml(p.name)}</button>
        <button type="button" class="del" data-del="${i}" title="حذف">✕</button>
      </span>`).join('');
  }
  el('savePaletteBtn').addEventListener('click', () => {
    const list = loadSavedPalettes();
    let name = el('savedPaletteName').value.trim().slice(0, 40);
    if(!name) name = (LANG === 'en' ? 'My colors ' : 'رنگ من ') + toFa(list.length + 1);
    const c = colorsForDesign(design);
    const tint = HEX_RE.test(design.tint || '') ? design.tint : c.tint;
    const entry = { name, accent: c.accent, tint, title: HEX_RE.test(design.titleColor || '') ? design.titleColor : '', total: HEX_RE.test(design.totalColor || '') ? design.totalColor : '' };
    const idx = list.findIndex(p => p.name === name);
    if(idx > -1) list[idx] = entry; else list.push(entry);
    saveSavedPalettes(list);
    el('savedPaletteName').value = '';
    renderSavedPalettes();
    showToast('رنگ‌ها ذخیره شد');
  });
  el('savedPaletteList').addEventListener('click', (e) => {
    const list = loadSavedPalettes();
    const del = e.target.closest('[data-del]');
    if(del){
      const i = Number(del.getAttribute('data-del'));
      if(!list[i]) return;
      if(!confirm('«' + list[i].name + '» از رنگ‌های ذخیره‌شده حذف شود؟')) return;
      list.splice(i, 1); saveSavedPalettes(list); renderSavedPalettes();
      return;
    }
    const ap = e.target.closest('[data-apply]');
    if(ap){
      const p = list[Number(ap.getAttribute('data-apply'))];
      if(p) setDesign({ palette: 'custom', custom: p.accent, tint: p.tint, titleColor: p.title || '', totalColor: p.total || '' });
    }
  });
  renderSavedPalettes();

  // ---------- انتقال ظاهر: فایل و کد متنی ----------
  function designBundle(){ return { app: 'invoice-design', version: 1, design: sanitizeDesign(design), palettes: loadSavedPalettes() }; }
  function bundleToCode(b){ return 'FDS1:' + btoa(unescape(encodeURIComponent(JSON.stringify(b)))); }
  function parseBundle(text){
    text = String(text || '').trim();
    if(!text) throw new Error('empty');
    let json = text;
    if(text.startsWith('FDS1:')) json = decodeURIComponent(escape(atob(text.slice(5).replace(/\s+/g, ''))));
    const obj = JSON.parse(json);
    if(!obj || typeof obj !== 'object' || (obj.app && obj.app !== 'invoice-design')) throw new Error('bad');
    return obj;
  }
  function applyBundle(obj){
    const d = sanitizeDesign(obj.design);
    const incoming = (Array.isArray(obj.palettes) ? obj.palettes : []).map(sanitizePalette).filter(Boolean);
    if(!Object.keys(d).length && !incoming.length) throw new Error('nothing');
    const list = loadSavedPalettes();
    incoming.forEach(p => { const i = list.findIndex(x => x.name === p.name); if(i > -1) list[i] = p; else list.push(p); });
    saveSavedPalettes(list);
    renderSavedPalettes();
    if(Object.keys(d).length) setDesign(Object.assign({}, DEFAULT_DESIGN, d));
  }
  el('exportDesignFileBtn').addEventListener('click', () => {
    const blob = new Blob([JSON.stringify(designBundle(), null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = 'invoice-design.json';
    document.body.appendChild(a); a.click(); a.remove(); URL.revokeObjectURL(url);
    showToast('فایل ظاهر دانلود شد');
  });
  el('importDesignFileBtn').addEventListener('click', () => el('importDesignFileInput').click());
  el('importDesignFileInput').addEventListener('change', (e) => {
    const file = e.target.files && e.target.files[0];
    if(!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try{
        const obj = parseBundle(reader.result);
        if(!confirm('ظاهر فعلی با ظاهر داخل این فایل جایگزین شود؟ (رنگ‌های ذخیره‌شده با فایل ادغام می‌شوند)')){ e.target.value = ''; return; }
        applyBundle(obj);
        showToast('ظاهر اعمال شد');
      }catch(err){ alert('این فایل ظاهر معتبر نیست.'); }
      e.target.value = '';
    };
    reader.readAsText(file);
  });
  el('makeDesignCodeBtn').addEventListener('click', async () => {
    const code = bundleToCode(designBundle());
    const box = el('designCodeBox');
    box.value = code;
    let copied = false;
    try{ await navigator.clipboard.writeText(code); copied = true; }catch(e){
      try{ box.focus(); box.select(); copied = document.execCommand('copy'); }catch(e2){}
    }
    showToast(copied ? 'کد ظاهر ساخته و کپی شد' : 'کد ساخته شد؛ آن را دستی کپی کنید');
  });
  el('applyDesignCodeBtn').addEventListener('click', () => {
    try{
      applyBundle(parseBundle(el('designCodeBox').value));
      showToast('ظاهر اعمال شد');
    }catch(err){ alert('این کد ظاهر معتبر نیست.'); }
  });

  applyDesign();

  // ================= قابلیت‌های جدید: چند پروفایل، اکسل، ارسال، پشتیبانی =================
  const LX = (fa, en) => LANG === 'en' ? en : fa;

  // ---------- چند پروفایل شرکت ----------
  const PROFILES_KEY = 'inv_profiles';
  function readProfiles(){
    try{
      const o = JSON.parse(storage.get(PROFILES_KEY) || 'null');
      if(o && Array.isArray(o.list) && o.list.length && o.list.some(p => p.id === o.active)) return o;
    }catch(e){}
    return null;
  }
  function writeProfiles(o){ storage.set(PROFILES_KEY, JSON.stringify(o)); }
  function companySnapshot(){
    const fields = {};
    companyFields.forEach(id => { fields[id] = el(id).value; });
    return { fields, logo: logoDataUrl || '', showIds: el('alwaysShowIds').checked, design: Object.assign({}, window.__invDesign ? window.__invDesign() : {}) };
  }
  function applyCompanySnapshot(d){
    d = d || {};
    companyFields.forEach(id => { const v = (d.fields && d.fields[id]) || ''; el(id).value = v; storage.set('inv_' + id, v); });
    logoDataUrl = InvoiceCore.safeLogo(d.logo); storage.set('inv_logo', logoDataUrl); el('logoInput').value = ''; updateLogoPreviewBox();
    el('alwaysShowIds').checked = !!d.showIds; storage.set('inv_alwaysShowIds', d.showIds ? '1' : '0');
    if(d.design && Object.keys(d.design).length && window.__invSetDesign) window.__invSetDesign(Object.assign({}, DEFAULT_DESIGN, d.design));
  }
  function ensureProfiles(){
    if(!profiles) profiles = readProfiles();
    if(!profiles){
      profiles = { active:'p1', list:[{ id:'p1', name: LX('پروفایل اصلی', 'Main profile'), data: companySnapshot() }] };
      writeProfiles(profiles);
    }
  }
  function activeProfile(){ ensureProfiles(); return profiles.list.find(p => p.id === profiles.active) || profiles.list[0]; }
  function saveActiveSnapshot(){ const a = activeProfile(); a.data = companySnapshot(); writeProfiles(profiles); }
  function renderProfileUI(){
    ensureProfiles();
    el('profileSelect').innerHTML = profiles.list.map(p => '<option value="' + escapeHtml(p.id) + '"' + (p.id === profiles.active ? ' selected' : '') + '>' + escapeHtml(p.name) + '</option>').join('');
    el('profileDelBtn').disabled = profiles.list.length <= 1;
  }
  function switchProfile(id, silent){
    ensureProfiles();
    const target = profiles.list.find(p => p.id === id);
    if(!target || id === profiles.active) return;
    saveActiveSnapshot();
    profiles.active = id; writeProfiles(profiles);
    applyCompanySnapshot(target.data);
    renderProfileUI(); renderPreview();
    if(!silent) showToast(LX('پروفایل عوض شد: ', 'Profile switched: ') + target.name);
  }
  el('profileSelect').addEventListener('change', () => switchProfile(el('profileSelect').value));
  el('profileAddBtn').addEventListener('click', () => {
    const name = (prompt(LX('نام پروفایل جدید (مثلاً نام برند یا فروشگاه):', 'New profile name (e.g. brand or shop name):')) || '').trim().slice(0, 40);
    if(!name) return;
    ensureProfiles(); saveActiveSnapshot();
    const prof = { id: 'p' + Date.now().toString(36), name, data: { fields:{}, logo:'', showIds:false, design: Object.assign({}, window.__invDesign ? window.__invDesign() : {}) } };
    profiles.list.push(prof); profiles.active = prof.id; writeProfiles(profiles);
    applyCompanySnapshot(prof.data); renderProfileUI(); renderPreview();
    showToast(LX('پروفایل جدید ساخته شد؛ اطلاعاتش را پر کنید', 'New profile created; fill in its details'));
  });
  el('profileRenameBtn').addEventListener('click', () => {
    const a = activeProfile();
    const name = (prompt(LX('نام جدید پروفایل:', 'New profile name:'), a.name) || '').trim().slice(0, 40);
    if(!name) return;
    a.name = name; writeProfiles(profiles); renderProfileUI();
  });
  el('profileDelBtn').addEventListener('click', () => {
    ensureProfiles();
    if(profiles.list.length <= 1) return;
    const a = activeProfile();
    if(!confirm(LX('پروفایل «' + a.name + '» حذف شود؟ فاکتورهای ثبت‌شدهٔ آن حذف نمی‌شوند.', 'Delete profile "' + a.name + '"? Its saved invoices are not deleted.'))) return;
    profiles.list = profiles.list.filter(x => x.id !== a.id);
    profiles.active = profiles.list[0].id; writeProfiles(profiles);
    applyCompanySnapshot(profiles.list[0].data); renderProfileUI(); renderPreview();
  });
  ensureProfiles();
  renderProfileUI();

  // ---------- خروجی اکسل (xlsx واقعی، بدون کتابخانهٔ بیرونی) ----------
  const crcTable = (() => { const t = new Uint32Array(256); for(let n = 0; n < 256; n++){ let c = n; for(let k = 0; k < 8; k++) c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1); t[n] = c >>> 0; } return t; })();
  function crc32(buf){ let c = 0xFFFFFFFF; for(let i = 0; i < buf.length; i++) c = crcTable[(c ^ buf[i]) & 255] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; }
  function zipStore(files){
    const enc = new TextEncoder();
    const u16 = n => [n & 255, (n >> 8) & 255];
    const u32 = n => [n & 255, (n >>> 8) & 255, (n >>> 16) & 255, (n >>> 24) & 255];
    const parts = [], central = []; let offset = 0;
    files.forEach(f => {
      const name = enc.encode(f.name), crc = crc32(f.data), size = f.data.length;
      const head = new Uint8Array([0x50, 0x4b, 3, 4, ...u16(20), ...u16(0x0800), ...u16(0), ...u16(0), ...u16(0x21), ...u32(crc), ...u32(size), ...u32(size), ...u16(name.length), ...u16(0)]);
      parts.push(head, name, f.data);
      central.push(new Uint8Array([0x50, 0x4b, 1, 2, ...u16(20), ...u16(20), ...u16(0x0800), ...u16(0), ...u16(0), ...u16(0x21), ...u32(crc), ...u32(size), ...u32(size), ...u16(name.length), ...u16(0), ...u16(0), ...u16(0), ...u16(0), ...u32(0), ...u32(offset)]), name);
      offset += head.length + name.length + size;
    });
    let cdSize = 0; central.forEach(c => { cdSize += c.length; });
    const end = new Uint8Array([0x50, 0x4b, 5, 6, ...u16(0), ...u16(0), ...u16(files.length), ...u16(files.length), ...u32(cdSize), ...u32(offset), ...u16(0)]);
    const all = parts.concat(central, [end]);
    let total = 0; all.forEach(a => { total += a.length; });
    const out = new Uint8Array(total); let pos = 0;
    all.forEach(a => { out.set(a, pos); pos += a.length; });
    return out;
  }
  const xmlEsc = (v) => String(v).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  function colName(i){ let n = i + 1, s = ''; while(n > 0){ const m = (n - 1) % 26; s = String.fromCharCode(65 + m) + s; n = Math.floor((n - 1) / 26); } return s; }
  function buildXlsx(sheets){
    const enc = new TextEncoder();
    const NS = 'http://schemas.openxmlformats.org/spreadsheetml/2006/main';
    const head = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n';
    const files = [];
    files.push({ name:'[Content_Types].xml', data: enc.encode(head + '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>' + sheets.map((_, i) => '<Override PartName="/xl/worksheets/sheet' + (i + 1) + '.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>').join('') + '<Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/></Types>') });
    files.push({ name:'_rels/.rels', data: enc.encode(head + '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>') });
    files.push({ name:'xl/workbook.xml', data: enc.encode(head + '<workbook xmlns="' + NS + '" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets>' + sheets.map((sh, i) => '<sheet name="' + xmlEsc(String(sh.name).replace(/[\[\]:*?\/\\]/g, ' ').slice(0, 31)) + '" sheetId="' + (i + 1) + '" r:id="rId' + (i + 1) + '"/>').join('') + '</sheets></workbook>') });
    files.push({ name:'xl/_rels/workbook.xml.rels', data: enc.encode(head + '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' + sheets.map((_, i) => '<Relationship Id="rId' + (i + 1) + '" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet' + (i + 1) + '.xml"/>').join('') + '<Relationship Id="rId' + (sheets.length + 1) + '" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>') });
    files.push({ name:'xl/styles.xml', data: enc.encode(head + '<styleSheet xmlns="' + NS + '"><fonts count="2"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><name val="Calibri"/></font></fonts><fills count="2"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill></fills><borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="3"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/><xf numFmtId="0" fontId="1" fillId="0" borderId="0" xfId="0" applyFont="1"/><xf numFmtId="3" fontId="0" fillId="0" borderId="0" xfId="0" applyNumberFormat="1"/></cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>') });
    sheets.forEach((sh, si) => {
      const money = new Set(sh.moneyCols || []);
      const rowsXml = sh.rows.map((row, ri) => '<row r="' + (ri + 1) + '">' + row.map((v, ci) => {
        if(v === null || v === undefined || v === '') return '';
        const ref = colName(ci) + (ri + 1);
        if(typeof v === 'number' && isFinite(v)) return '<c r="' + ref + '"' + (money.has(ci) ? ' s="2"' : '') + '><v>' + v + '</v></c>';
        return '<c r="' + ref + '" t="inlineStr"' + (ri === 0 ? ' s="1"' : '') + '><is><t xml:space="preserve">' + xmlEsc(v) + '</t></is></c>';
      }).join('') + '</row>').join('');
      const cols = (sh.widths || []).map((w, i) => '<col min="' + (i + 1) + '" max="' + (i + 1) + '" width="' + w + '" customWidth="1"/>').join('');
      files.push({ name:'xl/worksheets/sheet' + (si + 1) + '.xml', data: enc.encode(head + '<worksheet xmlns="' + NS + '"><sheetViews><sheetView rightToLeft="' + (LANG === 'en' ? '0' : '1') + '" workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews><sheetFormatPr defaultRowHeight="15"/>' + (cols ? '<cols>' + cols + '</cols>' : '') + '<sheetData>' + rowsXml + '</sheetData></worksheet>') });
    });
    return zipStore(files);
  }
  function recordTotals(r){
    const items = Array.isArray(r.items) ? r.items : [];
    // Preserve the tax amounts of historical invoices until explicitly edited.
    const t = InvoiceCore.totals(items, r.discount, r.taxPercent, r.taxCalculationVersion !== 2);
    return { sub: t.subtotal, disc: t.discount, tax: t.taxAmount, lineTaxes: t.lineTaxes };
  }
  function exportExcel(){
    const list = getFilteredRecords(el('recordSearch').value);
    if(!list.length){ showToast(LX('فاکتوری برای خروجی نیست', 'No invoices to export')); return; }
    const lat = (v) => toLatin(v || '');
    const numOrStr = (v) => { const d = normalizeDigits(v); return (d && /^\d{1,15}$/.test(d)) ? Number(d) : lat(v); };
    const stLabel = (st) => st === 'paid' ? LX('پرداخت‌شده', 'Paid') : st === 'unpaid' ? LX('پرداخت‌نشده', 'Unpaid') : LX('در انتظار', 'Pending');
    const rows1 = [[LX('شماره فاکتور','Invoice no.'), LX('تاریخ فاکتور','Invoice date'), LX('مشتری','Customer'), LX('تلفن','Phone'), LX('آدرس','Address'), LX('دسته‌بندی','Category'), LX('وضعیت پرداخت','Payment status'), LX('جمع اقلام (ریال)','Items total (Rial)'), LX('تخفیف (ریال)','Discount (Rial)'), LX('مالیات (ریال)','Tax (Rial)'), LX('مبلغ نهایی (ریال)','Final amount (Rial)'), LX('سود خالص (ریال)','Net profit (Rial)'), LX('تاریخ ثبت','Saved on'), LX('نوع سند','Document type'), LX('مشخصات اختصاصی','Custom details'), LX('بیعانه (ریال)','Deposit (Rial)'), LX('تلفن ثابت مشتری','Customer landline'), LX('تلفن ثابت شرکت','Company landline')]];
    const rows2 = [[LX('شماره فاکتور','Invoice no.'), LX('مشتری','Customer'), LX('ردیف','No.'), LX('شرح','Description'), LX('جزئیات','Details'), LX('تعداد','Qty'), LX('واحد','Unit'), LX('مبلغ واحد (ریال)','Unit price (Rial)'), LX('قیمت کل (ریال)','Line total (Rial)'), LX('مالیات ردیف (ریال)','Row tax (Rial)'), LX('گارانتی','Warranty')]];
    list.slice().reverse().forEach(r => {
      const t = recordTotals(r);
      rows1.push([numOrStr(r.invNumber), lat(r.invDate), r.custName || '', lat(r.custPhone), r.custAddress || '', categoriesOf(r).join('، '), stLabel(r.paidStatus), t.sub, t.disc, t.tax, Number(r.total) || 0, Number(r.netProfit) || 0, r.savedAt ? lat(toJalaliInputValue(new Date(r.savedAt))) : '', ((r.docType === 'proforma') ? LX('پیش\u200cفاکتور','Proforma') : LX('فاکتور','Invoice')), (r.extra || []).map(x => ((LANG === 'en' && x.label_en) ? x.label_en : x.label) + ': ' + x.value).join(' | '), Number(r.deposit) || 0, lat(r.custLandline), lat(r.sellerSnapshot?.fields?.companyLandline)]);
      const taxP = Math.max(0, Number(r.taxPercent) || 0);
      (r.items || []).forEach((it, i) => {
        const lineTotal = (Number(it.qty) || 0) * (Number(it.unitPrice) || 0);
        const rate = it.useCustomTax ? Math.max(0, Number(it.customTaxPercent) || 0) : taxP;
        rows2.push([numOrStr(r.invNumber), r.custName || '', i + 1, it.description || '', it.detail || '', Number(it.qty) || 0, it.unit || '', Number(it.unitPrice) || 0, lineTotal, t.lineTaxes[i], it.warranty || '']);
      });
    });
    const bytes = buildXlsx([
      { name: LX('فاکتورها', 'Invoices'), rows: rows1, moneyCols: [7, 8, 9, 10, 11, 15], widths: [12, 13, 22, 15, 34, 20, 14, 16, 14, 14, 16, 16, 13, 12, 34, 14, 18, 18] },
      { name: LX('اقلام', 'Items'), rows: rows2, moneyCols: [7, 8, 9], widths: [12, 22, 6, 36, 26, 9, 10, 16, 16, 16, 14] },
    ]);
    const blob = new Blob([bytes], { type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
    const url = URL.createObjectURL(blob);
    const now = new Date(), pad = n => String(n).padStart(2, '0');
    const a = document.createElement('a');
    a.href = url; a.download = 'invoices-' + now.getFullYear() + '-' + pad(now.getMonth() + 1) + '-' + pad(now.getDate()) + '.xlsx';
    document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 2000);
    showToast(LX('فایل اکسل دانلود شد', 'Excel file downloaded'));
  }
  el('exportExcelBtn').addEventListener('click', exportExcel);

  // ---------- ارسال فاکتور (واتساپ / تلگرام / اشتراک‌گذاری سیستم) ----------
  function waNumber(phone){
    let d = normalizeDigits(phone);
    if(d.startsWith('00')) d = d.slice(2);
    if(/^09\d{9}$/.test(d)) return '98' + d.slice(1);
    if(/^9\d{9}$/.test(d)) return '98' + d;
    return /^\d{10,15}$/.test(d) ? d : '';
  }
  function buildShareText(){
    const t = computeTotals();
    const seller = currentSeller();
    const L = [];
    const company = seller.fields.companyName.trim();
    const isPfS = docTypeNow() === 'proforma';
    L.push('🧾 ' + (isPfS ? LX('پیش\u200cفاکتور شماره ', 'Proforma No. ') : LX('فاکتور شماره ', 'Invoice No. ')) + toFa(el('invNumber').value || ''));
    if(company) L.push('🏢 ' + company);
    if(el('invDate').value) L.push('📅 ' + LX('تاریخ: ', 'Date: ') + el('invDate').value);
    if(el('custName').value.trim()) L.push('👤 ' + LX('مشتری: ', 'Customer: ') + el('custName').value.trim());
    readCustomFields().forEach(x => L.push(((LANG === 'en' && x.label_en) ? x.label_en : x.label) + ': ' + x.value));
    L.push('────────');
    t.items.forEach((it, i) => {
      L.push(toFa(i + 1) + '. ' + it.description + ' — ' + toFa(it.qty) + (it.unit ? ' ' + it.unit : '') + ' × ' + formatMoney(it.unitPrice) + ' = ' + formatMoney(it.qty * it.unitPrice) + (it.warranty ? ' — ' + LX('گارانتی: ', 'Warranty: ') + it.warranty : ''));
    });
    L.push('────────');
    L.push(LX('جمع کل: ', 'Subtotal: ') + formatMoney(t.subtotal) + LX(' ریال', ' Rial'));
    if(t.discount > 0) L.push(LX('تخفیف: ', 'Discount: ') + formatMoney(t.discount) + LX(' ریال', ' Rial'));
    if(t.taxAmount > 0) L.push(LX('مالیات و عوارض: ', 'Tax & levies: ') + formatMoney(t.taxAmount) + LX(' ریال', ' Rial'));
    L.push('✅ ' + LX('مبلغ نهایی قابل پرداخت: ', 'Final amount payable: ') + formatMoney(t.grandTotal) + LX(' ریال', ' Rial'));
    if(t.deposit > 0){ L.push((isPfS ? LX('بیعانهٔ درخواستی: ', 'Requested deposit: ') : LX('بیعانه دریافتی: ', 'Deposit received: ')) + formatMoney(t.deposit) + LX(' ریال', ' Rial')); L.push(LX('مانده: ', 'Balance: ') + formatMoney(t.balance) + LX(' ریال', ' Rial')); }
    const st = isPfS ? '' : el('paidStatus').value;
    if(st) L.push(st === 'paid' ? LX('وضعیت: پرداخت‌شده ✅', 'Status: Paid ✅') : LX('وضعیت: پرداخت‌نشده ⏳', 'Status: Unpaid ⏳'));
    const holder = seller.fields.companyAccountHolder.trim(), bank = seller.fields.companyBankName.trim(), card = seller.fields.companyCardNumber.trim(), sheba = seller.fields.companySheba.trim();
    if(holder || bank || card || sheba){
      L.push('', '💳 ' + LX('اطلاعات پرداخت:', 'Payment info:'));
      if(holder) L.push(LX('به نام: ', 'Account holder: ') + holder);
      if(bank) L.push(LX('بانک: ', 'Bank: ') + bank);
      if(card) L.push(LX('کارت: ', 'Card: ') + card);
      if(sheba) L.push(LX('شبا: ', 'IBAN: ') + sheba);
    }
    if(el('note').value.trim()) L.push('', LX('توضیحات: ', 'Notes: ') + el('note').value.trim());
    if(seller.fields.companyPhone.trim()) L.push('', '📞 ' + seller.fields.companyPhone.trim());
    if(seller.fields.companyLandline) L.push(LX('تلفن ثابت: ', 'Landline: ') + seller.fields.companyLandline);
    return L.join('\n');
  }
  const shareOverlay = el('shareOverlay');
  let pdfJob = 0, pdfCache = null;
  function closeShare(){ shareOverlay.classList.remove('open'); pdfJob++; }

  // ---------- ساخت PDF از همین فاکتور (بدون کتابخانهٔ بیرونی) ----------
  // فاکتور با موتور خود مرورگر (برای حروف فارسی و فونت‌ها) به تصویر تبدیل می‌شود و داخل یک PDF تک‌صفحه‌ای A4 قرار می‌گیرد.
  const fontCssCache = new Map();
  async function getEmbeddedFontCss(families){
    const cacheKey = families.slice().sort().join("|");
    if(fontCssCache.has(cacheKey)) return fontCssCache.get(cacheKey);
    let out = '';
    try{
      const link = document.querySelector('link[href="fonts/fonts.css"]');
      if(link){
        const ctl = (typeof AbortController !== 'undefined') ? new AbortController() : null;
        const timer = ctl ? setTimeout(() => ctl.abort(), 12000) : null;
        const sig = ctl ? { signal: ctl.signal } : {};
        const cssResponse = await fetch(link.href, sig);
        if(!cssResponse.ok) throw new Error("Font stylesheet unavailable");
        const cssText = await cssResponse.text();
        const blocks = cssText.match(/@font-face\s*\{[^}]*\}/g) || [];
        const byKey = new Map();
        blocks.forEach(b => {
          const fam = (/font-family:\s*['"]?([^;'"]+)['"]?\s*;/.exec(b) || [])[1];
          const url = (/url\(['"]?([^)'"]+)['"]?\)/.exec(b) || [])[1];
          if(!fam || !url || !families.includes(fam.trim())) return;
          const wRaw = ((/font-weight:\s*([^;]+);/.exec(b) || [])[1] || '400').trim().split(/\s+/).map(Number).filter(n => !isNaN(n));
          const range = (/unicode-range:\s*([^;]+);/.exec(b) || [])[1] || '';
          const key = fam.trim() + '|' + url + '|' + range;
          const cur = byKey.get(key);
          if(cur){ cur.min = Math.min(cur.min, ...wRaw); cur.max = Math.max(cur.max, ...wRaw); }
          else byKey.set(key, { fam: fam.trim(), url, range, min: Math.min(...wRaw), max: Math.max(...wRaw) });
        });
        const dataCache = new Map();
        for(const f of byKey.values()){
          if(!dataCache.has(f.url)){
            const response = await fetch(new URL(f.url, link.href), sig);
            if(!response.ok) throw new Error("Font file unavailable");
            const buf = new Uint8Array(await response.arrayBuffer());
            let bin = ''; for(let i = 0; i < buf.length; i += 0x8000) bin += String.fromCharCode.apply(null, buf.subarray(i, i + 0x8000));
            dataCache.set(f.url, btoa(bin));
          }
          out += "@font-face{font-family:'" + f.fam + "';font-style:normal;font-weight:" + f.min + (f.max > f.min ? ' ' + f.max : '') + ";src:url(data:font/woff2;base64," + dataCache.get(f.url) + ") format('woff2');" + (f.range ? 'unicode-range:' + f.range + ';' : '') + '}\n';
        }
        if(timer) clearTimeout(timer);
      }
    }catch(e){ out = ''; }
    if(out) fontCssCache.set(cacheKey, out); // اگر نشد (مثلاً آفلاین)، دفعهٔ بعد دوباره تلاش می‌شود
    return out;
  }
  function pdfRootElement(){
    const sheet = el('invoiceSheet');
    const clone = sheet.cloneNode(true);
    clone.classList.remove('fit-scaled');
    clone.style.removeProperty('--screen-scale'); clone.style.removeProperty('--print-scale');
    clone.style.zoom = '1'; clone.style.minHeight = '0'; clone.style.width = 'auto'; clone.style.padding = '23px';
    const dir = LANG === 'en' ? 'ltr' : 'rtl';
    const root = document.createElement('div');
    root.id = 'pdfRoot';
    root.className = 'pdf-root' + (LANG === 'en' ? ' lang-en' : '');
    root.setAttribute('dir', dir);
    root.setAttribute('lang', LANG === 'en' ? 'en' : 'fa');
    root.setAttribute('style', "width:794px;box-sizing:border-box;padding:38px;background:#fff;color:#111;font-family:'Vazirmatn',Tahoma,sans-serif;-webkit-text-size-adjust:100%;text-size-adjust:100%;direction:" + dir + ";--ink:#111111;--muted:#5b6b6e;--line:#dcdcdc;--line-soft:#eeeeee;--bg:#f5f5f4;--panel:#ffffff;--warn:#b3261e;--ok:#2f8a4e;--accent:#111111;--accent-text:#ffffff;");
    root.appendChild(clone);
    return root;
  }
  function pdfPageCss(){
    // قاعده‌هایی که به html/body وابسته‌اند به یک عنصر ساختگی منتقل می‌شوند تا بیرون از صفحهٔ اصلی هم کار کنند
    return Array.from(document.styleSheets).map(sheet => {
      try{ return Array.from(sheet.cssRules).filter(rule => rule.type !== CSSRule.FONT_FACE_RULE).map(rule => rule.cssText).join('\n'); }catch(e){ return ''; }
    }).join('\n')
      .replace(/html\[dir="(rtl|ltr)"\]/g, '.pdf-root[dir="$1"]')
      .replace(/body\.lang-en/g, '.pdf-root.lang-en');
  }
  function buildPdfBytes(jpeg, pxW, pxH, wPx, hPx){
    const enc = new TextEncoder();
    const PW = 595.28, PH = 841.89, k = PW / wPx;
    let dw = PW, dh = hPx * k;
    if(dh > PH){ const s = PH / dh; dw *= s; dh = PH; }
    const x = (PW - dw) / 2, y = PH - dh;
    const content = enc.encode('q ' + dw.toFixed(2) + ' 0 0 ' + dh.toFixed(2) + ' ' + x.toFixed(2) + ' ' + y.toFixed(2) + ' cm /Im0 Do Q');
    const chunks = [], offsets = []; let pos = 0;
    const push = (u8) => { chunks.push(u8); pos += u8.length; };
    const text = (t) => push(enc.encode(t));
    text('%PDF-1.4\n%\u00e2\u00e3\u00cf\u00d3\n');
    const obj = (n, body) => { offsets[n] = pos; text(n + ' 0 obj\n' + body + '\nendobj\n'); };
    obj(1, '<< /Type /Catalog /Pages 2 0 R >>');
    obj(2, '<< /Type /Pages /Kids [3 0 R] /Count 1 >>');
    obj(3, '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ' + PW + ' ' + PH + '] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>');
    offsets[4] = pos; text('4 0 obj\n<< /Type /XObject /Subtype /Image /Width ' + pxW + ' /Height ' + pxH + ' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ' + jpeg.length + ' >>\nstream\n'); push(jpeg); text('\nendstream\nendobj\n');
    offsets[5] = pos; text('5 0 obj\n<< /Length ' + content.length + ' >>\nstream\n'); push(content); text('\nendstream\nendobj\n');
    const xref = pos;
    let xr = 'xref\n0 6\n0000000000 65535 f \n';
    for(let i = 1; i <= 5; i++) xr += String(offsets[i]).padStart(10, '0') + ' 00000 n \n';
    text(xr + 'trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n' + xref + '\n%%EOF');
    const out = new Uint8Array(pos); let p0 = 0; chunks.forEach(c => { out.set(c, p0); p0 += c.length; });
    return out;
  }
  async function buildInvoicePdf(){
    renderPreview();
    const sheet = el('invoiceSheet');
    const fams = ['Vazirmatn'];
    const face = sheet.getAttribute('data-face'), tface = sheet.getAttribute('data-tface');
    if(face === 'naskh') fams.push('Amiri');
    if(tface === 'nastaliq') fams.push('Noto Nastaliq Urdu');
    if(tface === 'ruqaa') fams.push('Aref Ruqaa');
    if(tface === 'bold' || ['block','ribbon','diag','royal','rail'].includes(sheet.getAttribute('data-template'))) fams.push('Lalezar');
    const root = pdfRootElement();
    const fontCss = await getEmbeddedFontCss(fams);
    if(!fontCss) throw new Error("PDF fonts unavailable");
    const css = pdfPageCss() + '\n' + fontCss;
    const W = 794;
    // ۱) اندازه‌گیری ارتفاع واقعی در یک iframe با عرض ثابت (تا عرض گوشی روی چیدمان اثر نگذارد)
    const ifr = document.createElement('iframe');
    ifr.setAttribute('aria-hidden', 'true');
    ifr.style.cssText = 'position:fixed;left:-10000px;top:0;width:' + W + 'px;height:1200px;border:0;visibility:hidden;';
    document.body.appendChild(ifr);
    let h = 0;
    try{
      const html = '<!DOCTYPE html><html><head><meta charset="utf-8"><style>' + css.replace(/<\/style/gi, '<\\/style') + '</style></head><body style="margin:0;background:#fff !important;min-height:0 !important;">' + root.outerHTML + '</body></html>';
      await new Promise((res) => { ifr.onload = res; ifr.srcdoc = html; setTimeout(res, 4000); });
      const frameDoc = ifr.contentDocument;
      const frameRoot = frameDoc.getElementById('pdfRoot');
      if(!frameRoot) throw new Error('PDF document unavailable');
      // Trigger layout before waiting for fonts, including the selected title face.
      frameRoot.getBoundingClientRect();
      await Promise.race([frameDoc.fonts.ready, new Promise((resolve,reject) => setTimeout(()=>reject(new Error('PDF fonts timed out')),5000))]);
      fitContactLine(frameRoot);
      root.querySelector('.inv-brand-sub').style.fontSize = frameRoot.querySelector('.inv-brand-sub').style.fontSize;
      h = Math.ceil(Math.max(frameRoot.getBoundingClientRect().height,frameRoot.scrollHeight)) + 8;
    } finally { ifr.remove(); }
    if(!(h > 100)) throw new Error('measure');
    // ۲) تبدیل به SVG و سپس بوم (canvas)
    const st = document.createElement('style'); st.textContent = css; root.insertBefore(st, root.firstChild);
    const xhtml = new XMLSerializer().serializeToString(root);
    const svg = '<svg xmlns="http://www.w3.org/2000/svg" width="' + W + '" height="' + h + '" viewBox="0 0 ' + W + ' ' + h + '"><foreignObject x="0" y="0" width="' + W + '" height="' + h + '">' + xhtml + '</foreignObject></svg>';
    const scale = Math.min(2, Math.sqrt(12e6 / (W * h)));
    const cw = Math.round(W * scale), ch = Math.round(h * scale);
    async function rasterize(src){
      const img = new Image();
      await new Promise((res, rej) => { img.onload = res; img.onerror = () => rej(new Error('svg')); img.src = src; });
      const cv = document.createElement('canvas'); cv.width = cw; cv.height = ch;
      const cx = cv.getContext('2d'); cx.fillStyle = '#fff'; cx.fillRect(0, 0, cw, ch); cx.drawImage(img, 0, 0, cw, ch);
      return await new Promise((res, rej) => { try{ cv.toBlob(b => b ? res(b) : rej(new Error('blob')), 'image/jpeg', 0.92); }catch(e){ rej(e); } });
    }
    let jpegBlob;
    const blobUrl = URL.createObjectURL(new Blob([svg], { type:'image/svg+xml;charset=utf-8' }));
    try{ jpegBlob = await rasterize(blobUrl); }
    catch(e){ jpegBlob = await rasterize('data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg)); }
    finally { URL.revokeObjectURL(blobUrl); }
    const jpeg = new Uint8Array(await jpegBlob.arrayBuffer());
    return new Blob([buildPdfBytes(jpeg, cw, ch, W, h)], { type:'application/pdf' });
  }
  const pdfFileNameFull = () => buildPdfFileName() + '.pdf';
  function setPdfButtons(state){
    const shareBtn = el('sharePdfBtn'), dlBtn = el('downloadPdfBtn'), note = el('pdfNote');
    const canShare = !!(pdfCache && navigator.canShare && navigator.share && navigator.canShare({ files: [pdfCache.file] }));
    shareBtn.style.display = canShare || state === 'busy' ? '' : 'none';
    shareBtn.disabled = state !== 'ready'; dlBtn.disabled = state !== 'ready';
    shareBtn.textContent = state === 'busy' ? LX('⏳ در حال آماده‌سازی PDF...', '⏳ Preparing PDF...') : LX('📄 ارسال PDF (ایتا، تلگرام، واتساپ و ...)', '📄 Send PDF (Eitaa, Telegram, WhatsApp, ...)');
    dlBtn.textContent = LX('⬇️ ذخیره PDF', '⬇️ Save PDF');
    note.textContent = state === 'error' ? LX('ساخت PDF روی این مرورگر ممکن نشد؛ از دکمهٔ «دریافت خروجی PDF» پایین فرم استفاده کنید.', 'Could not build the PDF in this browser; use the "Export PDF" button at the bottom of the form.') : '';
  }
  async function preparePdf(){
    const job = ++pdfJob; pdfCache = null; setPdfButtons('busy');
    try{
      const blob = await buildInvoicePdf();
      if(job !== pdfJob) return;
      pdfCache = { blob, file: new File([blob], pdfFileNameFull(), { type:'application/pdf' }) };
      setPdfButtons('ready');
    }catch(e){
      if(job !== pdfJob) return;
      pdfCache = null; setPdfButtons('error');
    }
  }
  el('shareBtn').addEventListener('click', async () => {
    if(!(await passLicenseAndSave())) return;
    el('shareText').value = buildShareText();
    el('shareNumber').value = el('custPhone').value.trim();
    shareOverlay.classList.add('open');
    preparePdf();
  });
  el('shareClose').addEventListener('click', closeShare);
  shareOverlay.addEventListener('mousedown', (e) => { if(e.target === shareOverlay) closeShare(); });
  document.addEventListener('keydown', (e) => { if(e.key === 'Escape') closeShare(); });
  el('sharePdfBtn').addEventListener('click', async () => {
    if(!pdfCache) return;
    try{ await navigator.share({ files: [pdfCache.file], title: pdfCache.file.name }); }
    catch(e){ if(e && e.name !== 'AbortError') showToast(LX('ارسال نشد؛ «ذخیره PDF» را بزنید و فایل را دستی بفرستید', 'Could not share; tap "Save PDF" and send the file manually')); }
  });
  el('downloadPdfBtn').addEventListener('click', () => {
    if(!pdfCache) return;
    const url = URL.createObjectURL(pdfCache.blob);
    const a = document.createElement('a'); a.href = url; a.download = pdfCache.file.name;
    document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 3000);
  });
  el('shareSmsBtn').addEventListener('click', () => {
    const num = waNumber(el('shareNumber').value);
    if(!num){ showToast(LX('برای پیامک، شمارهٔ معتبر بنویسید', 'Enter a valid number for SMS')); return; }
    const a = document.createElement('a');
    a.href = 'sms:+' + num + '?&body=' + encodeURIComponent(el('shareText').value);
    document.body.appendChild(a); a.click(); a.remove();
  });
  el('shareCopyBtn').addEventListener('click', async () => {
    const box = el('shareText');
    let ok = false;
    try{ await navigator.clipboard.writeText(box.value); ok = true; }catch(e){ try{ box.focus(); box.select(); ok = document.execCommand('copy'); }catch(e2){} }
    showToast(ok ? LX('متن کپی شد', 'Text copied') : LX('کپی نشد؛ دستی کپی کنید', 'Copy failed; copy manually'));
  });


  // ---------- دکمهٔ پشتیبانی ----------
  (function setupSupport(){
    const C = window.LICENSE_CONFIG || {};
    let list = Array.isArray(C.supports) ? C.supports.filter(x => x && x.url) : [];
    if(!list.length && C.buyUrl) list = [{ label:'تماس با ما', label_en:'Contact us', url: C.buyUrl }];
    if(!list.length) return;
    const fab = el('supportFab'), menu = el('supportMenu');
    fab.style.display = 'flex';
    function render(){
      fab.title = LX('پشتیبانی', 'Support');
      menu.innerHTML = '<div class="sm-title">' + escapeHtml(LX('پشتیبانی و ارتباط با ما', 'Support & contact')) + '</div>' +
        list.map(x => '<a href="' + escapeHtml(x.url) + '" target="_blank" rel="noopener">' + escapeHtml((LANG === 'en' && x.label_en) ? x.label_en : x.label) + '</a>').join('');
    }
    fab.addEventListener('click', (e) => { e.stopPropagation(); render(); menu.classList.toggle('open'); });
    document.addEventListener('click', (e) => { if(!menu.contains(e.target) && e.target !== fab) menu.classList.remove('open'); });
    document.addEventListener('keydown', (e) => { if(e.key === 'Escape') menu.classList.remove('open'); });
  })();

  // ---------- لایسنس و اشتراک (بررسی آفلاین کد امضاشده) ----------
  // تنظیمات در فایل license-config.js است. اگر publicKey خالی باشد، قفل خاموش است و همه‌چیز رایگان است.
  (function setupLicense(){
    const CFG = Object.assign({ publicKey:null, revokedUrl:'revoked.json', expiryWarnDays:7, activationWindowDays:180, brandEnabled:true, freeInvoices:5, buyUrl:'', buyLabel:'', buyLabel_en:'', message:'', message_en:'', contact:'', contact_en:'', plans:[], showDeviceCode:true }, window.LICENSE_CONFIG || {});
    const ON = !!(CFG.publicKey && typeof CFG.publicKey === 'object');
    window.__licOn = () => ON;
    window.__licRefresh = () => {};
    window.__licGate = async () => true;
    window.__licIsUnlimited = async () => true;
    if(!ON) return;

    const LT = (fa, en) => LANG === 'en' ? en : fa;
    const FREE_LIMIT = Math.max(0, Number(CFG.freeInvoices) || 0);
    const pick = (o, k) => (LANG === 'en' && o[k + '_en']) ? o[k + '_en'] : o[k];

    // ---- ذخیره‌سازی چندلایه (localStorage + کوکی + IndexedDB) تا با پاک‌شدن یکی از آن‌ها برنگردد ----
    function cookieGet(name){ try{ const m = document.cookie.match(new RegExp('(?:^|; )' + name + '=([^;]*)')); return m ? decodeURIComponent(m[1]) : null; }catch(e){ return null; } }
    function cookieSet(name, val){ try{ document.cookie = name + '=' + encodeURIComponent(val) + '; max-age=315360000; path=/; SameSite=Lax'; }catch(e){} }
    function idbOpen(){ return new Promise((res, rej) => { try{ const r = indexedDB.open('inv_lic', 1); r.onupgradeneeded = () => r.result.createObjectStore('kv'); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); }catch(e){ rej(e); } }); }
    async function idbGet(k){ try{ const db = await idbOpen(); return await new Promise((res) => { const rq = db.transaction('kv').objectStore('kv').get(k); rq.onsuccess = () => res(rq.result); rq.onerror = () => res(undefined); }); }catch(e){ return undefined; } }
    async function idbSet(k, v){ try{ const db = await idbOpen(); await new Promise((res) => { const tx = db.transaction('kv', 'readwrite'); tx.objectStore('kv').put(v, k); tx.oncomplete = res; tx.onerror = res; }); }catch(e){} }

    const numRead = (key, ck) => Math.max(Number(storage.get(key) || 0) || 0, Number(cookieGet(ck) || 0) || 0);
    function numWrite(key, ck, idbKey, v){ storage.set(key, String(v)); cookieSet(ck, String(v)); idbSet(idbKey, v); }
    const freeUsedRead = () => numRead('inv_lic_used', 'inv_lu');
    const packUsedRead = () => numRead('inv_lic_pu', 'inv_lpu');
    const freeUsedWrite = (v) => numWrite('inv_lic_used', 'inv_lu', 'used', v);
    const packUsedWrite = (v) => numWrite('inv_lic_pu', 'inv_lpu', 'pused', v);

    // شناسهٔ دستگاه (برای کدهای اختصاصی یک دستگاه)
    function newDeviceId(){
      const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; const a = new Uint8Array(8); (crypto.getRandomValues ? crypto.getRandomValues(a) : a.forEach((_, i) => a[i] = Math.random() * 256));
      const s = Array.from(a, b => chars[b % chars.length]).join(''); return s.slice(0, 4) + '-' + s.slice(4);
    }
    let deviceId = storage.get('inv_device_id') || cookieGet('inv_dev') || '';
    if(!deviceId){ deviceId = newDeviceId(); }
    storage.set('inv_device_id', deviceId); cookieSet('inv_dev', deviceId);
    const normDev = (x) => String(x || '').toUpperCase().replace(/[^A-Z0-9]/g, '');

    // ---- بررسی امضا ----
    const b64uToBytes = (str) => { str = str.replace(/-/g, '+').replace(/_/g, '/'); while(str.length % 4) str += '='; const bin = atob(str); return Uint8Array.from(bin, c => c.charCodeAt(0)); };
    async function verifyCode(code){
      code = String(code || '').replace(/\s+/g, '');
      const m = /^FL1\.([A-Za-z0-9_-]+)\.([A-Za-z0-9_-]+)$/.exec(code);
      if(!m) throw new Error('format');
      if(!(window.crypto && crypto.subtle)) throw new Error('nocrypto');
      let ok = false, payloadBytes;
      try{
        payloadBytes = b64uToBytes(m[1]);
        const key = await crypto.subtle.importKey('jwk', { kty:CFG.publicKey.kty, crv:CFG.publicKey.crv, x:CFG.publicKey.x, y:CFG.publicKey.y, ext:true }, { name:'ECDSA', namedCurve:'P-256' }, false, ['verify']);
        ok = await crypto.subtle.verify({ name:'ECDSA', hash:'SHA-256' }, key, b64uToBytes(m[2]), payloadBytes);
      }catch(e){ ok = false; }
      if(!ok) throw new Error('sig');
      let p; try{ p = JSON.parse(new TextDecoder().decode(payloadBytes)); }catch(e){ throw new Error('format'); }
      if(!p || p.v !== 1 || !['sub', 'pack', 'life'].includes(p.t) || !p.id) throw new Error('format');
      if(p.t === 'sub' && !(Number(p.exp) > 0)) throw new Error('format');
      if(p.t === 'pack' && !(Number.isInteger(p.n) && p.n >= 1 && p.n <= 10000)) throw new Error('format');
      if(p.ol !== undefined && !(Number.isInteger(p.ol) && p.ol >= 1 && p.ol <= 365)) throw new Error('format');
      if(p.dev && normDev(p.dev) !== normDev(deviceId)) throw new Error('device');
      return p;
    }

    // ---- وضعیت ----
    let codes = [];          // کدهای واردشده (رشته)
    let revoked = new Set(); // شناسهٔ کدهای باطل‌شده (از revoked.json)
    let lastChk = 0;         // آخرین باری که لیست ابطال با موفقیت از سایت گرفته شد
    let act = {};            // زمان فعال‌سازی هر کد (برای شروع اشتراک از لحظهٔ فعال‌سازی و جمع‌شدن اشتراک‌ها)
    let initDone = false;
    let valid = [];          // payload کدهایی که امضایشان تأیید شد
    let idbUsed = 0, idbPused = 0, idbSeen = 0;
    let readyResolve; const ready = new Promise(r => readyResolve = r);

    function nowSafe(){
      const seen = Math.max(Number(storage.get('inv_lic_seen') || 0) || 0, idbSeen);
      const now = Date.now();
      const eff = now < seen - 86400000 ? seen : now; // ساعت دستگاه را عقب برده‌اند
      const next = Math.max(seen, eff);
      if(next !== seen){ storage.set('inv_lic_seen', String(next)); idbSet('seen', next); }
      return eff;
    }
    function records(){ try{ return loadRecords().length + loadTrash().length; }catch(e){ return 0; } }
    function compute(){
      const now = nowSafe();
      const live = valid.filter(p => !revoked.has(p.id));
      // کدی که «الزام اتصال» دارد فقط تا ol روز بعد از آخرین بررسی آنلاین معتبر است
      const active = live.filter(p => !p.ol || (lastChk && now - lastChk <= p.ol * 86400000));
      const suspended = live.length > active.length, wasRevoked = valid.length > live.length;
      const life = active.some(p => p.t === 'life');
      // اشتراک‌ها از لحظهٔ فعال‌سازی شروع می‌شوند و به هم اضافه می‌شوند (تمدید زودهنگام، روزهای باقی‌مانده را نمی‌سوزاند)
      const subs = active.filter(p => p.t === 'sub').map(p => ({ start: Number(act[p.id]) || Number(p.iat) || 0, dur: Math.max(0, (Number(p.exp) || 0) - (Number(p.iat) || 0)) })).sort((a, b) => a.start - b.start);
      let subExp = 0;
      subs.forEach(x => { subExp = Math.max(x.start, subExp) + x.dur; });
      const subActive = subExp > now;
      const freeUsed = Math.min(FREE_LIMIT, Math.max(freeUsedRead(), idbUsed, records()));
      const packTotal = active.filter(p => p.t === 'pack').reduce((sum, p) => sum + p.n, 0);
      const packUsed = Math.max(packUsedRead(), idbPused);
      return { life, subExp, subActive, suspended, wasRevoked, paid: life || subActive || packTotal > 0, unlimited: life || subActive, freeUsed, freeLeft: Math.max(0, FREE_LIMIT - freeUsed), packLeft: Math.max(0, packTotal - packUsed), packUsed, expired: !life && subExp > 0 && !subActive };
    }
    const dateStr = (ts) => { const t = toJalaliInputValue(new Date(ts)); return LANG === 'en' ? t.replace(/[۰-۹]/g, d => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d)) : t; };

    function summary(c){
      if(c.life) return { cls:'ok', text: LT('✅ اشتراک دائمی فعال است', '✅ Lifetime license active') };
      if(c.subActive) return { cls:'ok', text: LT('✅ اشتراک فعال تا ', '✅ Subscription active until ') + dateStr(c.subExp) };
      if(c.freeLeft > 0 || c.packLeft > 0){
        const parts = [];
        if(c.freeLeft > 0) parts.push(LT(toFa(c.freeLeft) + ' فاکتور رایگان', c.freeLeft + ' free invoice' + (c.freeLeft > 1 ? 's' : '')));
        if(c.packLeft > 0) parts.push(LT(toFa(c.packLeft) + ' فاکتور اعتباری', c.packLeft + ' credit invoice' + (c.packLeft > 1 ? 's' : '')));
        return { cls: (c.freeLeft + c.packLeft) <= 2 ? 'warn' : '', text: '🎁 ' + LT('باقی‌مانده: ', 'Remaining: ') + parts.join(LT(' + ', ' + ')) };
      }
      if(c.suspended) return { cls:'warn', text: LT('🔒 برای ادامه، یک بار با اینترنت وصل شوید', '🔒 Connect to the internet once to continue') };
      if(c.wasRevoked && !c.expired) return { cls:'warn', text: LT('🔒 کد شما باطل شده است', '🔒 Your code has been revoked') };
      return { cls:'warn', text: c.expired ? LT('🔒 اشتراک منقضی شده — تمدید کنید', '🔒 Subscription expired — renew') : LT('🔒 سهمیهٔ رایگان تمام شد — فعال‌سازی', '🔒 Free quota used — activate') };
    }

    // ---- رابط ----
    const pill = el('licensePill'), panel = el('panelLicense'), overlay = el('licenseOverlay');
    const banner = el('licBanner');
    function updateBanner(c){
      const wdRaw = Number(CFG.expiryWarnDays), wd = Number.isFinite(wdRaw) ? wdRaw : 7;
      const now = nowSafe();
      let msg = '', urgent = false;
      if(!c.life && c.subActive){
        const left = Math.ceil((c.subExp - now) / 86400000);
        if(left <= wd){
          msg = left <= 1 ? LT('اشتراک شما کمتر از یک روز دیگر تمام می‌شود.', 'Your subscription ends in less than a day.') : LT('اشتراک شما ' + toFa(left) + ' روز دیگر تمام می‌شود.', 'Your subscription ends in ' + left + ' days.');
          urgent = left <= 2;
        }
      } else if(c.expired){
        msg = LT('اشتراک شما تمام شده است. برای ادامهٔ ساخت فاکتور، تمدید کنید.', 'Your subscription has ended. Renew to keep creating invoices.');
        urgent = true;
      }
      const day = String(Math.floor(now / 86400000));
      if(!msg || storage.get('inv_lic_bn') === day){ banner.style.display = 'none'; return; }
      el('licBannerText').textContent = msg;
      el('licBannerBtn').textContent = pick(CFG, 'renewLabel') || LT('🔄 تمدید اشتراک', '🔄 Renew subscription');
      banner.className = 'lic-banner' + (urgent ? ' urgent' : '');
      banner.style.display = 'flex';
    }
    function refreshUI(){
      const c = compute(), sm = summary(c);
      updateBanner(c);
      renderPreview(); // برند فاکتور رایگان بسته به وضعیت لایسنس عوض می‌شود
      pill.style.display = 'inline-block'; pill.textContent = sm.text; pill.className = 'license-pill ' + sm.cls;
      panel.style.display = '';
      el('licensePanelStatus').textContent = sm.text + (FREE_LIMIT ? LT(' — سهمیهٔ رایگان: ' + toFa(FREE_LIMIT) + ' فاکتور', ' — free quota: ' + FREE_LIMIT + ' invoices') : '');
      if(overlay.classList.contains('open')) renderModal(overlay.getAttribute('data-mode') || 'info');
    }
    function renderModal(mode){
      const c = compute();
      overlay.setAttribute('data-mode', mode);
      el('licTitle').textContent = mode === 'renew' ? LT('🔄 تمدید اشتراک', '🔄 Renew subscription') : mode === 'blocked' ? LT('🔒 برای ساخت فاکتور جدید، لایسنس لازم است', '🔒 A license is needed to create a new invoice') : LT('🔑 لایسنس و اشتراک', '🔑 License & subscription');
      const defMsg = LT('سهمیهٔ رایگان شما تمام شده است. برای ساخت فاکتور جدید، اشتراک یا بستهٔ فاکتور تهیه کنید و کد فعال‌سازی را اینجا وارد کنید. فاکتورهای قبلی شما همچنان قابل مشاهده، ویرایش و دریافت PDF هستند.', 'Your free quota is used up. To create a new invoice, get a subscription or an invoice pack and enter the activation code here. Your existing invoices stay viewable, editable and exportable.');
      el('licMsg').textContent = mode === 'blocked' ? (c.suspended ? LT('برای تأیید اشتراک، دستگاه باید یک بار به اینترنت وصل شود. بعد از اتصال، صفحه را دوباره باز کنید.', 'To verify your subscription, connect this device to the internet once, then reopen the page.') : (c.wasRevoked && !c.unlimited) ? LT('کد فعال‌سازی شما باطل شده است. برای ادامه با فروشنده در تماس باشید.', 'Your activation code has been revoked. Please contact the seller.') : (pick(CFG, 'message') || defMsg)) : (mode === 'renew' ? summary(c).text + ' — ' + LT('کد تمدید به اشتراک فعلی شما اضافه می‌شود و روزهای باقی‌مانده از بین نمی‌رود.', 'A renewal code is added on top of your current subscription; remaining days are not lost.') : summary(c).text);
      const plans = Array.isArray(CFG.plans) ? CFG.plans : [];
      el('licPlans').innerHTML = plans.map(p => `<div class="lic-plan"><div><div class="pn">${escapeHtml(pick(p, 'title') || '')}</div>${pick(p, 'note') ? `<div class="pt">${escapeHtml(pick(p, 'note'))}</div>` : ''}</div><div class="pp">${escapeHtml(pick(p, 'price') || '')}</div></div>`).join('');
      const buy = el('licBuyBtn');
      if(CFG.buyUrl){ buy.style.display = ''; buy.textContent = mode === 'renew' ? (pick(CFG, 'renewLabel') || LT('🔄 تمدید اشتراک', '🔄 Renew subscription')) : (pick(CFG, 'buyLabel') || LT('خرید / دریافت کد فعال‌سازی', 'Buy / get an activation code')); } else buy.style.display = 'none';
      el('licContact').textContent = pick(CFG, 'contact') || '';
      el('licDeviceRow').style.display = CFG.showDeviceCode === false ? 'none' : '';
      el('licDeviceCode').textContent = deviceId;
    }
    function openModal(mode){ renderModal(mode || 'info'); el('licStatus').textContent = ''; el('licStatus').className = 'lic-status'; overlay.classList.add('open'); }
    function closeModal(){ overlay.classList.remove('open'); }
    function setStatus(text, kind){ const st = el('licStatus'); st.textContent = text; st.className = 'lic-status ' + (kind || ''); }

    pill.addEventListener('click', () => openModal(compute().unlimited || compute().freeLeft + compute().packLeft > 0 ? 'info' : 'blocked'));
    el('licenseOpenBtn').addEventListener('click', () => openModal('info'));
    el('licClose').addEventListener('click', closeModal);
    overlay.addEventListener('mousedown', (e) => { if(e.target === overlay) closeModal(); });
    document.addEventListener('keydown', (e) => { if(e.key === 'Escape') closeModal(); });
    el('licBuyBtn').addEventListener('click', () => { try{ window.open((overlay.getAttribute('data-mode') === 'renew' && CFG.renewUrl) ? CFG.renewUrl : CFG.buyUrl, '_blank', 'noopener'); }catch(e){} });
    el('licBannerBtn').addEventListener('click', () => openModal('renew'));
    el('licBannerClose').addEventListener('click', () => { storage.set('inv_lic_bn', String(Math.floor(nowSafe() / 86400000))); banner.style.display = 'none'; });
    el('licCopyDevice').addEventListener('click', async () => {
      try{ await navigator.clipboard.writeText(deviceId); showToast(LT('کد دستگاه کپی شد', 'Device code copied')); }catch(e){ showToast(deviceId); }
    });

    async function activate(raw){
      const code = String(raw || '').replace(/\s+/g, '');
      if(!code){ setStatus(LT('کد را وارد کنید.', 'Enter the code.'), 'err'); return; }
      let p;
      try{ p = await verifyCode(code); }
      catch(e){
        const map = {
          format: LT('کد معتبر نیست؛ آن را کامل و بدون تغییر بچسبانید.', 'Invalid code; paste it completely and unchanged.'),
          sig: LT('کد معتبر نیست (امضا تأیید نشد).', 'Invalid code (signature check failed).'),
          revoked: LT('این کد باطل شده است.', 'This code has been revoked.'),
          device: LT('این کد برای دستگاه دیگری صادر شده است.', 'This code was issued for another device.'),
          nocrypto: LT('این مرورگر امکان بررسی کد را ندارد؛ برنامه را با HTTPS و مرورگر به‌روز باز کنید.', 'This browser cannot verify codes; open the app over HTTPS in an up-to-date browser.'),
        };
        setStatus(map[e.message] || map.format, 'err'); return;
      }
      if(revoked.has(p.id)){ setStatus(LT('این کد باطل شده است.', 'This code has been revoked.'), 'err'); return; }
      if(valid.some(v => v.id === p.id)){ setStatus(LT('این کد قبلاً فعال شده است.', 'This code is already activated.'), 'err'); return; }
      const winMs = (Number(CFG.activationWindowDays) > 0 ? Number(CFG.activationWindowDays) : 180) * 86400000;
      if(p.t === 'sub' && nowSafe() > (Number(p.iat) || 0) + winMs){ setStatus(LT('مهلت فعال‌سازی این کد گذشته است؛ کد جدید بگیرید.', 'The activation window for this code has passed; get a new code.'), 'err'); return; }
      const before = compute();
      act[p.id] = nowSafe(); storage.set('inv_lic_act', JSON.stringify(act)); idbSet('act', act);
      codes.push(code); valid.push(p);
      storage.set('inv_license', JSON.stringify(codes)); idbSet('codes', codes);
      el('licCodeInput').value = '';
      if(p.ol){
        const okSync = await syncRevoked();
        if(!okSync){ lastChk = nowSafe(); storage.set('inv_lic_chk', String(lastChk)); idbSet('chk', lastChk); }
        if(revoked.has(p.id)){ refreshUI(); setStatus(LT('این کد باطل شده است.', 'This code has been revoked.'), 'err'); return; }
      }
      refreshUI();
      setStatus(p.t === 'life' ? LT('فعال شد: اشتراک دائمی.', 'Activated: lifetime license.')
        : p.t === 'sub' ? LT('فعال شد: اشتراک تا ', 'Activated: subscription until ') + dateStr(compute().subExp) + (before.subActive ? LT(' (به اشتراک قبلی شما اضافه شد)', ' (added to your existing subscription)') : '')
        : LT('فعال شد: ' + toFa(p.n) + ' فاکتور به اعتبار شما اضافه شد.', 'Activated: ' + p.n + ' invoices added to your credit.'), 'ok');
    }
    el('licActivateBtn').addEventListener('click', () => activate(el('licCodeInput').value));

    async function syncRevoked(){
      try{
        const ctl = (typeof AbortController !== 'undefined') ? new AbortController() : null;
        const timer = ctl ? setTimeout(() => ctl.abort(), 6000) : null;
        const r = await fetch((CFG.revokedUrl || 'revoked.json') + '?t=' + Date.now(), { cache:'no-store', signal: ctl ? ctl.signal : undefined });
        if(timer) clearTimeout(timer);
        if(!r.ok) throw new Error('http');
        const j = await r.json();
        const list = Array.isArray(j) ? j : (j && Array.isArray(j.revoked) ? j.revoked : null);
        if(!list) throw new Error('shape');
        revoked = new Set(list.map(String));
        lastChk = nowSafe();
        storage.set('inv_lic_rev', JSON.stringify(list)); storage.set('inv_lic_chk', String(lastChk));
        idbSet('rev', list); idbSet('chk', lastChk);
        refreshUI();
        return true;
      }catch(e){ return false; }
    }
    window.addEventListener('online', () => { if(valid.length) syncRevoked(); });
    document.addEventListener('visibilitychange', () => { if(!document.hidden && valid.length) syncRevoked(); });

    async function gate(isNew){
      await ready;
      if(!isNew) return true;
      if(valid.length) await syncRevoked();
      const c = compute();
      if(c.unlimited) return true;
      if(c.freeLeft > 0){ freeUsedWrite(c.freeUsed + 1); refreshUI(); return true; }
      if(c.packLeft > 0){ packUsedWrite(c.packUsed + 1); refreshUI(); return true; }
      openModal('blocked');
      return false;
    }
    window.__licGate = gate;
    window.__licPaid = () => initDone && compute().paid;
    window.__licBrand = () => {
      if(!initDone || CFG.brandEnabled === false) return '';
      if(window.__invBrandFree && window.__invBrandFree()) return '';
      if(compute().paid) return '';
      const url = String(CFG.brandUrl || (location.origin + location.pathname.replace(/index\.html$/, ''))).replace(/^https?:\/\//, '');
      const txt = pick(CFG, 'brandText') || LT('ساخته‌شده با فاکتورساز', 'Made with Factor-Saz');
      return '<div class="inv-brand-line">' + escapeHtml(txt) + ' · <bdi>' + escapeHtml(url) + '</bdi></div>';
    };
    window.__licIsUnlimited = async () => { await ready; return compute().unlimited; };
    window.__licRefresh = refreshUI;
    window.__licDebug = () => ({ deviceId, codes: codes.length, valid, state: compute() });

    // ---- شروع: خواندن کدهای ذخیره‌شده و بررسی دوبارهٔ امضایشان ----
    (async function init(){
      try{
        let stored = [];
        try{ stored = JSON.parse(storage.get('inv_license') || '[]'); }catch(e){}
        const fromIdb = await idbGet('codes');
        if(Array.isArray(fromIdb)) stored = Array.from(new Set(stored.concat(fromIdb)));
        idbUsed = Number(await idbGet('used')) || 0; idbPused = Number(await idbGet('pused')) || 0; idbSeen = Number(await idbGet('seen')) || 0;
        const idbDev = await idbGet('dev');
        if(!storage.get('inv_device_id') && idbDev) deviceId = idbDev;
        idbSet('dev', deviceId);
        for(const code of stored){
          try{ const p = await verifyCode(code); if(!valid.some(v => v.id === p.id)){ valid.push(p); codes.push(code); } }catch(e){ /* کد نامعتبر یا برای دستگاه دیگر: نادیده */ }
        }
        storage.set('inv_license', JSON.stringify(codes));
        try{
          let sa = {}; try{ sa = JSON.parse(storage.get('inv_lic_act') || '{}'); }catch(e){}
          const ia = await idbGet('act');
          act = Object.assign({}, (ia && typeof ia === 'object') ? ia : {}, (sa && typeof sa === 'object') ? sa : {});
        }catch(e){}
        try{
          let sr = []; try{ sr = JSON.parse(storage.get('inv_lic_rev') || '[]'); }catch(e){}
          const ir = await idbGet('rev');
          revoked = new Set([].concat(Array.isArray(sr) ? sr : [], Array.isArray(ir) ? ir : []).map(String));
          lastChk = Math.max(Number(storage.get('inv_lic_chk') || 0) || 0, Number(await idbGet('chk')) || 0);
        }catch(e){}
        if(valid.length) await syncRevoked();
        // کانتر را در همهٔ لایه‌ها هم‌تراز کن
        const c = compute(); freeUsedWrite(Math.max(c.freeUsed, freeUsedRead())); packUsedWrite(c.packUsed);
      }catch(e){}
      initDone = true; readyResolve(); refreshUI();
    })();
    refreshUI();
  })();

  // ---------- نصب برنامه (PWA): ثبت سرویس‌ورکر + پیشنهاد نصب ----------
  (function setupInstall(){
    const isHttp = /^https?:$/.test(location.protocol);
    if(isHttp && 'serviceWorker' in navigator){
      let registration;
      let lastUpdate = 0;
      const checkUpdate = () => {
        if(!registration || navigator.onLine === false || Date.now()-lastUpdate < 60000) return;
        lastUpdate = Date.now();
        registration.update().catch(() => { lastUpdate = 0; });
      };
      window.addEventListener('load', () => navigator.serviceWorker.register('sw.js', {updateViaCache:'none'}).then(reg => {
        registration = reg;
        checkUpdate();
      }).catch(() => {}));
      window.addEventListener('online', checkUpdate);
      document.addEventListener('visibilitychange', () => { if(!document.hidden) checkUpdate(); });
    }
    const standalone = (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) || window.navigator.standalone === true;
    if(!isHttp || standalone) return; // روی file:// یا وقتی همین حالا نصب‌شده اجرا می‌شود، چیزی نشان نده
    const ua = navigator.userAgent || '';
    const isIOS = /iPad|iPhone|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    const MSG = {
      prompt: 'این ابزار را مثل یک برنامه روی گوشی یا کامپیوتر نصب کنید: با یک آیکن روی صفحهٔ اصلی باز می‌شود، تمام‌صفحه است و بدون اینترنت هم کار می‌کند.',
      ios: 'در سافاری روی دکمهٔ اشتراک‌گذاری (مربع با فلش رو به بالا) بزنید و گزینهٔ «Add to Home Screen» (افزودن به صفحهٔ اصلی) را انتخاب کنید.',
      manual: 'از منوی مرورگر (سه‌نقطه یا اشتراک‌گذاری) گزینهٔ «Install app» (نصب برنامه) یا «Add to Home screen» را بزنید. اگر این گزینه را نمی‌بینید، صفحه را با Chrome یا Edge باز کنید.',
    };
    let deferred = null, mode = 'manual', autoShown = false;
    const card = el('installCard'), msgEl = el('installMsg'), okBtn = el('installOkBtn'), laterBtn = el('installLaterBtn'), fab = el('installFab');
    fab.style.display = 'flex';

    function dismissedRecently(){
      const t = Number(storage.get('inv_install_dismissed') || 0);
      return t && (Date.now() - t) < 7 * 86400000;
    }
    function showCard(m){
      mode = m;
      msgEl.textContent = MSG[m];
      okBtn.textContent = m === 'prompt' ? 'نصب' : 'متوجه شدم';
      laterBtn.style.display = m === 'prompt' ? '' : 'none';
      card.style.display = 'flex';
    }
    function hideCard(){ card.style.display = 'none'; }
    function currentMode(){ return deferred ? 'prompt' : (isIOS ? 'ios' : 'manual'); }
    function maybeAutoShow(){
      if(autoShown || dismissedRecently()) return;
      if(!deferred && !isIOS) return;
      autoShown = true;
      setTimeout(() => { if(card.style.display === 'none') showCard(currentMode()); }, 2500);
    }

    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      deferred = e;
      maybeAutoShow();
    });
    window.addEventListener('appinstalled', () => {
      deferred = null; hideCard(); fab.style.display = 'none';
      showToast('برنامه نصب شد');
    });
    fab.addEventListener('click', () => showCard(currentMode()));
    laterBtn.addEventListener('click', () => { storage.set('inv_install_dismissed', String(Date.now())); hideCard(); });
    okBtn.addEventListener('click', async () => {
      if(mode === 'prompt' && deferred){
        const d = deferred; deferred = null; hideCard();
        try{ d.prompt(); await d.userChoice; }catch(e){}
      } else {
        storage.set('inv_install_dismissed', String(Date.now()));
        hideCard();
      }
    });
    maybeAutoShow();
  })();

  // ================= پک شغل: رابط کاربری =================
  const jobOverlay = el('jobOverlay');
  const jobChosen = () => storage.get(JOB_KEY) !== null;
  function packTitleNow(){ const p = currentPack(); return storage.get('inv_app_title') || JX(p.appTitle, p.appTitle_en); }
  function packSubNow(){ const p = currentPack(); return storage.get('inv_job_label') || JX(p.name, p.name_en); }
  function applyJobUI(){
    const p = currentPack();
    const title = packTitleNow(), sub = packSubNow();
    el('appHeadTitle').textContent = title; el('appHeadSub').textContent = sub;
    document.title = title;
    const mt = document.querySelector('meta[name="apple-mobile-web-app-title"]'); if(mt) mt.setAttribute('content', title.slice(0, 24));
    el('companyName').placeholder = JX(p.ph.company[0], p.ph.company[1]);
    el('newPresetInput').placeholder = JX(p.ph.preset[0], p.ph.preset[1]);
    el('newCategoryInput').placeholder = JX(p.ph.category[0], p.ph.category[1]);
    const baseUnits = ['عدد','دستگاه','متر','متر مربع','کیلوگرم','ساعت','سری','رول','بسته','لیتر','جعبه'];
    el('commonUnitsList').innerHTML = Array.from(new Set((p.units || []).concat(baseUnits))).map(u => '<option value="' + escapeHtml(u) + '">').join('');
    el('jobSelect').innerHTML = Object.values(JOB_PACKS).map(x => '<option value="' + x.id + '"' + (x.id === p.id ? ' selected' : '') + '>' + escapeHtml(x.icon + ' ' + JX(x.name, x.name_en)) + '</option>').join('');
    if(document.activeElement !== el('jobAppTitle')) el('jobAppTitle').value = title;
    if(document.activeElement !== el('jobLabel')) el('jobLabel').value = sub;
  }
  function renderJobGrid(){
    el('jobGrid').innerHTML = Object.values(JOB_PACKS).map(p => '<button type="button" class="job-card" data-job="' + p.id + '"><span class="jc-icon">' + p.icon + '</span><span><div class="jc-name">' + escapeHtml(JX(p.name, p.name_en)) + '</div><div class="jc-ex">' + escapeHtml(JX(p.example, p.example_en)) + '</div></span></button>').join('');
  }
  function applyJobPack(id, opts){
    opts = opts || {};
    const pack = JOB_PACKS[id]; if(!pack) return;
    const old = currentPack();
    // اقلام و دسته‌هایی که خود کاربر اضافه کرده می‌مانند؛ بقیه با پک جدید جایگزین می‌شوند
    const mineP = loadBasePresets().filter(x => !old.items.includes(x));
    saveBasePresets(pack.items.concat(mineP.filter(x => !pack.items.includes(x)))); saveRemovedDefaults([]);
    const mineC = loadCategoryBase().filter(x => !old.categories.includes(x));
    saveCategoryBase(pack.categories.concat(mineC.filter(x => !pack.categories.includes(x)))); saveCategoryRemoved([]);
    storage.set(JOB_KEY, id);
    storage.set('inv_job_label', '');
    const prevDefault = (storage.get('inv_default_note') || '').trim();
    const newDefault = JX(pack.defaultNote || '', pack.defaultNote_en || pack.defaultNote || '');
    storage.set('inv_default_note', newDefault);
    const rem = pack.reminder || { on:false, months:6 };
    storage.set('inv_default_reminder_months', String(rem.months)); storage.set('inv_default_reminder_on', rem.on ? '1' : '0');
    if(!editingRecordId){
      if(!el('note').value.trim() || el('note').value.trim() === prevDefault) el('note').value = newDefault;
      el('serviceReminderEnabled').checked = !!rem.on; el('serviceReminderMonths').value = String(rem.months); updateServiceReminderPreview();
      renderCustomFields(packFieldDefs(), customFieldValues());
    }
    el('defaultNote').value = newDefault;
    renderDatalist(); renderPresetManagerList(); renderCategoryManagerList(); renderCategoryButtons(); renderCategoryFilterButtons();
    applyJobUI(); renderPreview();
    if(!opts.silent) showToast(JX('شغل عوض شد: ', 'Job changed: ') + JX(pack.name, pack.name_en));
  }
  function confirmJobChange(){
    return confirm(JX('شغل عوض شود؟ لیست پیشنهادی اقلام، دسته‌بندی‌ها، فیلدهای اختصاصی و متن پیش‌فرض با «پک» شغل جدید جایگزین می‌شوند. اقلام و دسته‌هایی که خودتان اضافه کرده‌اید می‌مانند و فاکتورهای قبلی تغییر نمی‌کنند.', 'Change job? The suggested items, categories, custom fields and default note are replaced with the new job pack. Items and categories you added yourself are kept, and existing invoices do not change.'));
  }
  function openJobChooser(){ renderJobGrid(); jobOverlay.classList.add('open'); }
  function closeJobChooser(){ jobOverlay.classList.remove('open'); }
  el('jobGrid').addEventListener('click', (e) => {
    const b = e.target.closest('[data-job]'); if(!b) return;
    const id = b.getAttribute('data-job');
    if(jobChosen() && id !== currentJobId() && !confirmJobChange()) return;
    if(!jobChosen() || id !== currentJobId()) applyJobPack(id, { silent: !jobChosen() });
    closeJobChooser();
  });
  el('jobLaterBtn').addEventListener('click', () => { if(!jobChosen()) applyJobPack('general', { silent:true }); closeJobChooser(); });
  document.addEventListener('keydown', (e) => { if(e.key === 'Escape' && jobChosen()) closeJobChooser(); });
  el('jobSelect').addEventListener('change', () => {
    const id = el('jobSelect').value;
    if(id === currentJobId()) return;
    if(!confirmJobChange()){ el('jobSelect').value = currentJobId(); return; }
    applyJobPack(id);
  });
  el('jobAppTitle').addEventListener('input', () => { const p = currentPack(); const v = el('jobAppTitle').value.trim(); storage.set('inv_app_title', v === JX(p.appTitle, p.appTitle_en) ? '' : v); applyJobUI(); });
  el('jobLabel').addEventListener('input', () => { const p = currentPack(); const v = el('jobLabel').value.trim(); storage.set('inv_job_label', v === JX(p.name, p.name_en) ? '' : v); applyJobUI(); });
  el('defaultNote').addEventListener('input', () => { storage.set('inv_default_note', el('defaultNote').value); });

  // نوع سند (فاکتور / پیش‌فاکتور) و تبدیل پیش‌فاکتور به فاکتور
  el('docTypeBtns').addEventListener('click', (e) => {
    const b = e.target.closest('[data-doc]'); if(!b) return;
    const t = b.getAttribute('data-doc');
    if(t === docTypeNow()) return;
    setDocType(t);
  });
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-convert]'); if(!b) return;
    const rec = loadRecords().find(r => r.id === b.getAttribute('data-convert')); if(!rec || pendingRecordLocked(rec)) return;
    loadRecordIntoForm(rec);
    setDocType('invoice');
    el('invDate').value = todayJalaliString();
    renderPreview();
    showToast(JX('پیش‌فاکتور به فاکتور تبدیل شد؛ برای ثبت، PDF بگیرید یا «ارسال» را بزنید', 'Proforma converted to an invoice; export the PDF or tap "Send" to save it'));
  });

  // مقداردهی اولیه
  el('defaultNote').value = storage.get('inv_default_note') || '';
  if(!el('note').value.trim() && el('defaultNote').value) el('note').value = el('defaultNote').value;
  if(storage.get('inv_default_reminder_on') === '1'){ el('serviceReminderEnabled').checked = true; updateServiceReminderPreview(); }
  renderCustomFields(packFieldDefs(), {});
  applyJobUI(); renderJobGrid();
  if(needsJobChoice) openJobChooser();

  window.__cloudRefreshUI = function(){ if(historyInitialized && editingRecordId && editingBaseRev===null && lastSaveFingerprint===editorFingerprint()){ const confirmed=loadRecords().find(r=>r.id===editingRecordId && Number.isInteger(r._rev)); if(confirmed) loadRecordIntoForm(confirmed, {openEditor:false}); } renderRecordsList(el('recordSearch').value); renderReport(); renderOverdueList(); renderCustomerProfile(); renderTrashList(); renderServiceReminders(); renderInvNumberHint(); renderEditorHistory(); if(window.InvoiceWorkspace) InvoiceWorkspace.refresh(); };
  window.__cloudRefreshPreview = function(){ renderPreview(); };
  document.querySelectorAll('.panel > h2[role="button"]').forEach(heading => {
    const panel = heading.parentElement;
    const body = panel.querySelector('.panel-body'); if(body) body.id = panel.id + 'Body';
    heading.setAttribute('aria-expanded', String(!panel.classList.contains('collapsed')));
    heading.addEventListener('keydown', event => {
      if(event.key === 'Enter' || event.key === ' '){ event.preventDefault(); togglePanel(panel.id); }
    });
  });
  draftController = InvoiceDrafts.create({
    owner: () => window.Cloud && Cloud.active() ? (window.CloudClient && CloudClient.session() && CloudClient.session().user.id) : 'local',
    capture: () => lastSaveFingerprint === editorFingerprint() ? null : ({ form:collectFormData(true), recordId:editingRecordId, baseRev:editingBaseRev, brandFree:invoiceBrandFree }),
    meaningful: editor => {
      const f = editor.form;
      return !!editor.recordId || [f.custName,f.custPhone,f.custLandline,f.custAddress,f.custEconomicId,f.custNationalId,f.custPostalCode,
        f.internalNote,f.discount,f.deposit,f.netProfit,f.taxPercent].some(Boolean) ||
        f.note !== (storage.get('inv_default_note') || '') ||
        f.items.length !== 1 || f.items.some(it => it.description || it.detail || it.unit || it.unitPrice ||
          it.qty !== 1 || it.useCustomTax || it.warranty) || f.extra.some(it => it.value);
    },
    restore: editor => {
      const record = Object.assign({}, editor.form, { id:editor.recordId || 'draft', _rev:editor.baseRev ?? null, brandFree:editor.brandFree });
      loadRecordIntoForm(record, {openEditor:false});
      editingRecordId = editor.recordId || null;
      editingBaseRev = editor.baseRev ?? null;
      if(!editingRecordId) documentSeller = null;
      lastSaveFingerprint = null;
      el('editingBanner').style.display = editingRecordId ? 'flex' : 'none';
    },
    status: editorStatus
  });
  function draftChanged(event){
    if(saveInProgress || !event.target.closest('.form-col') || event.target.closest('#cloudOverlay,#showEditHistory')) return;
    draftController.schedule();
  }
  document.addEventListener('input', draftChanged);
  document.addEventListener('change', draftChanged);
  document.addEventListener('click', event => {
    if(event.target.closest('.form-col button') && !event.target.closest('#saveInvoiceBtn,#useCurrentSellerBtn,#newInvoiceBtn,#cancelEditBtn'))
      setTimeout(() => { if(!saveInProgress) draftController.schedule(); }, 0);
  });
  window.addEventListener('pagehide', () => draftController.save());
  document.addEventListener('visibilitychange', () => { if(document.hidden) draftController.save(); });
  window.addEventListener('beforeunload', event => {
    const durable = draftController.save();
    const unsaved = lastSaveFingerprint !== editorFingerprint() && !!draftController.read();
    if(saveInProgress || (unsaved && !durable && InvoiceStorage.volatile())){ event.preventDefault(); event.returnValue = ''; }
  });
  // Public editor boundary used by drafts and integration checks.
  window.InvoiceEditor = { capture:collectFormData, load:loadRecordIntoForm, save:passLicenseAndSave };
  // Language-dependent UI must run after profiles, templates and job controls exist.
  if(LANG === 'en'){ applyLang(); fitSheetToScreen(); }
  historyInitialized = true;
  draftController.restore();
  renderPreview();
  if(window.AppStartup) AppStartup.ready();
})();
