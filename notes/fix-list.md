# Fix list — this stretch (2026-12-07)

One line per change, with its commit. Everything below is on main.

| commit | what changed | proof |
|---|---|---|
| 8008604 | mushaf page follows the finger; commits at 22% of the width or a real fling | touch swipe 220px: page ٥ → ٤ |
| df4d893 | Friday and Ramadan colour palettes as data-skin | renders |
| 2c03614 | season home cards (Friday: Kahf + six sunnas; Ramadan: countdown, suhoor/iftar, fast/tarawih/qiyam, khatma bar) + Ramadan mushaf paper | renders |
| 28fe51b | opaque nav, 152px bottom padding | renders |
| 398ba58 | countdown ticks with the prayer clock in Arabic digits | test pins it to the printed iftar, exact 0s |
| 0c21b87 | seasons follow the calendar; fixed hijriParts() which could never match Arabic-Indic digits | test/season-auto.js |
| 645cf91 | season layer moved to its own stylesheet loaded last | — |
| 7ab4772 | Ramadan decoration layer: stars, lanterns, crescent, gold accents; contrast 34 → 0 failing of 219 checked | pixel pass on 5 screens |
| a855185 | real lantern shape: ring, cap, ribbed body, base, finial; clear of the header buttons | 2x header crops |
| 1da9d14 | lanterns moved off the theme/search buttons, lit glass, glow; last contrast failure (counter label) closed | 219 checked, 0 failing |
| 227d5bd | season switch removed from settings entirely (season is automatic); launch animation on existing elements | cold start 152 → 148 ms median, no added time |
| c858032 | normalised search text cached per record, built in idle (166 ms off the main path) | — |
| f2a48df | sunnah screen: Arabic digits in the search placeholder, tab chips wrap instead of being cut, readable inputs in the Ramadan skin, dark label on the selected gold chip | renders |
| 151fede | search renders 20 cards not 60, asks the index for 240 ids not 3000 | keystroke→results: الله 637 → 352 ms; الصبر 386 → 350 |
| 5368a9d | bottom-bar star row moved clear of the selected pill | 2x crop |
| (this commit) | selected nav item: one clean ring on the button's own box, icon and label centred, the app's own offset tint covered | pixel-measured ring bbox 344-408.5 = button box 344-409 |

## Still open
- Chip contrast after the latest CSS: owed, with a method that does not rely on pixel-mode sampling.
- Twelve hijri months of content, each item with its source and grading shown in the app.
- Encyclopedia schema: who-said-it as a field, other scholars' sayings, المتفق عليه only from a named source, the «عرض» sheet, then the bulk run.
- Search still ~170 ms inside the index per query (on top of the 180 ms debounce).

## Device-only, unverified
Multi-ayah video export, share-as-hadith image, surah download. The native side is decompiled bytecode, so a native fault cannot be fixed in this tree.

## أذكار وأسنّة الشهر (محتوى رمضان) — 49892aa+
- `web/data/months.js` — جدول الشهور. كل بند = رقم حديث موجود بالفعل في كوربس التطبيق، فالنص والدرجة والمرجع هي نفسها اللي في شاشة السنة. مفيش نص مكتوب بإيدي ومفيش درجة مقدّرة، والضعيف بيتشال وقت العرض.
- `web/app.js` — `openMonth`/`closeMonth`/`shownMonthCount`/`hadMap`، وزرار في هيدر كارت رمضان: «أذكار وأسنّة الشهر · ٧».
- `web/v22.css` — شيت سفلي `.msheet` بارتفاع ٨٦٪، سطر ذهبي فوقه.
- `web/season.css` — نص الشريحة غامق على الخلفية الذهبية.
- إثبات: `ROWS {"items":7}`، سكرين `month_sheet.png` + `month_head2.png`.

## تلات تعديلات على قالب الشهر (بناءً على مراجعتك)
- المتن الأول والسند ورا زرار «السند»: `splitIsnad` في `web/app.js` بتفصل بعد آخر «قال» جاي بعد آخر لفظ تحمّل (حدثنا/أخبرنا…)، ولو فيه ذكر لرسول الله ﷺ بعده بتبدأ من عنده. المقارنة بتتجاهل التشكيل، والسند كامل موجود ورا الزرار. المصدر والدرجة ظاهرين على طول.
- السهم «›» اللي كان جنب الشريحة: كان سهم كارت `acc-h` من `v15decorate` (كان بيفتح ويقفل الكارت). اتشال من كارت الموسم بـ `.card.sea .acc-ch{display:none}` — الكارت لسه بيتفتح ويتقفل بالضغط على الهيدر.
- الاسم واحد في المكانين: «أذكار وأسنّة رمضان · ٧» على الشريحة وفي عنوان الشيت.
- إثبات: 7 بنود، 7 منهم ليهم سند متخزّن، الزرار بيفتحه ويقفله، `sheet_matn.png` + `sheet_isnad.png`.

## محتوى الشهور: أول ستة شهور (corpus فقط)
- `web/data/months.js` — بقى فيه: محرم ٤، شعبان ٣، شوال ١، ذو القعدة ١، ذو الحجة ٣، رمضان ٧. كل بند رقم حديث من كوربس التطبيق.
- شريحة الشهر على الرئيسية (`.mchip`) بتظهر طول السنة بالشهر الهجري الحالي وعدد بنوده، وبتفتح نفس الشيت. مش ظاهرة لو الشهر مالوش بنود.
- إصلاح كاش `hadMap`: كان بيتحسب قبل تحميل hadith2 فيفضل فاضي؛ بقى مربوط بعدد أحاديث الكوربس.
- إثبات: `COUNTS {"محرم":"4","شعبان":"3","شوال":"1","ذو القعدة":"1","ذو الحجة":"3","رمضان":"7"}`، HADITH2 = 14940 حديث.
- الباقي: صفر، ربيع الأول، ربيع الآخر، جمادى الأولى، جمادى الآخرة، رجب — محتاجين بحث في نفس المصادر (dorar/islamqa/islamweb) بنفس القاعدة.

## مدخل الشهور في شاشة السنة (بدل الرئيسية)
- الشريحة اللي كانت بتظهر على الرئيسية اتشالت: مفيش أي إضافة على شكل الرئيسية. الكارت اللي فيها شريحة رمضان هو كارت الموسم اللي كان موجود قبل كده، والشريحة جواه في الهيدر بس.
- بدالها: مدخل واحد في شاشة السنة «أذكار وأسنّة الشهور · ٩ شهر» بيفتح قايمة الاثناشر شهر بأعدادهم، والضغط على أي شهر بيفتح نفس الشيت. الشهور الفاضية مكتوب جنبها «لا يوجد» ومش بتتفتح.
- `web/app.js`: `MONTH_NAMES`، `monthsWithItems`، `monthsList`، والمدخل في `renderSunnah`.
- إثبات: `ROWS ["محرم٤","صفر٢","ربيع الأول٤","ربيع الآخر لا يوجد","جمادى الأولى لا يوجد","جمادى الآخرة لا يوجد","رجب١","شعبان٣","رمضان٧","شوال١","ذو القعدة١","ذو الحجة٣"]`، والرئيسية `.mchip` = ٠.

## شريحة الشهور: النجمة ما تعديش فوق الكلام + دعم النوعين في الشيت
- `web/season.css`: نجمة الشريحة اتنقلت للركن (`inset-inline-start:4px`) والنص بقى بعيد عنها (`padding-inline-start:16px` على `.mchip` بس).
- `web/app.js`: الشيت بقى يقبل نوعين — حديث من الكوربس (`h`)، ونص منقول (`q` + `who` + `src` + `u` + `d`) مع زرار «المصدر». العدّاد بيحسب الاتنين.
- إثبات: بند تجريبي وقت التشغيل بس (مش متخزّن): 3 صفوف في صفر، النص المنقول ظهر، وزرار السند شغال.

## الموسوعة: القائل والأقوال التانية و«متفق عليه»
- استخراج من نفس صفحات المصدر (٥٠٩ صفحة): ٢٥٩ مدخل فيهم ٥٨٦ قول منسوب بالاسم، و٤٦ مدخل فيهم «متفق عليه».
- كل قول متحقَّق حرفيًا إنه موجود في نص صفحته؛ أي نسبة ما عدّتش الاختبار بتتشال.
- `who` بيفضل فاضي لو الصفحة مش ناسبة الجواب لعالم بالاسم — الجهة (إسلام سؤال وجواب / إسلام ويب) هي اللي بتتعرض.
- `web/data/mawsuah.js` + `mwAll()`، والسكربت `tools/mawsuah_extract.py`.

## الموسوعة بالأرقام (بكلام بسيط)
- ٥٠٩ مدخل في الموسوعة.
- ٢٥٩ مدخل فيهم قول عالم منسوب بالاسم، وإجمالي الأقوال المنسوبة ٥٨٦ قول.
- ٤٦ مدخل الصفحة نفسها بتقول فيهم «متفق عليه».
- كل قول اتأكد إنه موجود حرفيًا في صفحته — صفر نسبة فشلت.
- الباقي (٢٥٠ مدخل) الجهة هي اللي بتحرر الجواب، فبيتعرض اسم الجهة مش اسم عالم — مفيش تخمين.

## تنسيق تاريخ المصدر
- كان «12-10-2003» بأرقام لاتينية وملتبس. بقى «١٢ نوفمبر ٢٠٠٣»: أرقام عربية واسم الشهر، مش رقمين ملتبسين.
- شارة «متفق عليه» اتأكدت بصريًا: بادج أخضر تحت العنوان.

## أثر الضغط على الشريط السفلي + مساحة آخر عنصر
- مفيش أي قاعدة `:hover` في CSS التطبيق. المستطيل الرمادي اللي ظهر ورا «الأذكار» هو `-webkit-tap-highlight-color` بتاع المتصفح، ظهر لأن التسجيل بيلمس الشاشة. اتقفل بـ`transparent`، وأي `:hover` اتحصر في `@media (hover:hover)`.
- مساحة أسفل الشاشة: `#main .screen{padding-bottom:calc(152px + safe-area)}` عشان آخر صف ما يقعش تحت الشريط في أي شاشة.
- سويتش مقفول: الحدود بقت أوضح شوية عشان ما يبانش معطّل.

## مصدر واحد للمواقيت (الشريط والكارت والعدّاد والنسبة)
- `dayTimes(off)` في `web/app.js`: بتحسب مواقيت اليوم مرة واحدة لكل يوم (كاش بمفتاح اليوم+الإزاحة)، وبتاخد نتيجة الجسر الأصلي لو موجودة، ولو مش موجودة أو ناقصة بتحسب محليًا.
- `times()` بقت تمر من `dayTimes`، و`nextPrayer()` مبقتش تسأل الجسر لوحده — بتستنتج من نفس الكائن.
- الشريط والكارت والعدّاد والنسبة وحساب كارت رمضان (الإفطار/السحور) كلهم بيقروا من نفس الكائن، فمستحيل يختلفوا.
- إثبات بجسر وهمي بيرجّع الظهر ١:٠٥ م: الشريط «ظهر ١:٠٥ م» والكارت «١:٠٥ م» والعدّاد «١ س ٥ د» — تلاتتهم من قيمة واحدة.
- اتصلح كمان: التحقق من صلاحية نتيجة الجسر كان بيدوّر على مفتاح غلط (`duhr` بدل `dhuhr`) فكان بيرمي نتيجة الجسر ويحسب محليًا دايمًا.
