const $ = id => document.getElementById(id);
let ar = false, page = 0, q = 0, score = 0, answered = false, chosen = '#512322', history = [], memory = -1;
const t = (e, a) => ar ? a : e;
const moments = [['Muharraq doorways', 'أبواب المحرق', 'Carved wooden doors recall the character of traditional homes.', 'تستحضر الأبواب الخشبية المنقوشة طابع البيوت التقليدية.', 1], ['Life by the sea', 'حياة على البحر', 'Wooden sailing boats evoke Bahrain’s maritime heritage.', 'تستحضر السفن الخشبية تراث البحرين البحري.', 2], ['Pearl diving', 'الغوص على اللؤلؤ', 'Shells, ropes and diving tools recall the island’s pearling heritage.', 'تذكرنا الأصداف والحبال وأدوات الغوص بتراث اللؤلؤ.', 3]];
const pages = [['A doorway to memory', 'باب للذكريات', 'Imagine the stories held behind an old wooden door.', 'تخيل الحكايات خلف باب خشبي قديم.', 1], ['Across the water', 'عبر البحر', 'A sail on the horizon recalls journeys across the Gulf.', 'شراع في الأفق يستحضر رحلات الخليج.', 2], ['Little treasures', 'كنوز صغيرة', 'Pearls and jewellery evoke cherished keepsakes.', 'اللؤلؤ والحلي تذكرنا بالتذكارات العزيزة.', 5], ['Under the palms', 'تحت النخيل', 'Woven baskets and date palms recall everyday craftsmanship.', 'السلال المنسوجة والنخيل تستحضر الحرف اليومية.', 6]];
const memories = [['Coffee cups', 'فناجين القهوة', 'A reminder of shared conversations and welcoming guests.', 'تذكير بالأحاديث المشتركة واستقبال الضيوف.', 4], ['Jewellery', 'الحلي', 'An invitation to notice the small details of adornment.', 'دعوة لتأمل التفاصيل الصغيرة للزينة.', 5], ['Palm weaving', 'سعف النخيل', 'A reminder of the craft of weaving palm leaves.', 'تذكير بحرفة نسج سعف النخيل.', 6]];
const questions = [['How many illustrated pages does the Pearl Tales book contain?', 'كم صفحة مصورة يضم كتاب حكايات لؤلؤة؟', ['10', '20', '40'], ['١٠', '٢٠', '٤٠'], 1], ['Which element appears in the Pearl Tales logo?', 'أي عنصر يظهر في شعار حكايات لؤلؤة؟', ['A pearl', 'A train', 'A snowflake'], ['لؤلؤة', 'قطار', 'ندفة ثلج'], 0], ['Which place is named in the book campaign?', 'أي مكان ورد اسمه في حملة الكتاب؟', ['Paris', 'Tokyo', 'Muharraq'], ['باريس', 'طوكيو', 'المحرق'], 2]];
let collected = new Set();
try {
    collected = new Set(JSON.parse(localStorage.getItem('pt-pearls') || '[]'));
}
catch { }
;
function pearls() { $('count').textContent = `◉ ${collected.size}/6`; document.querySelectorAll('.pearl').forEach(b => { b.disabled = collected.has(b.dataset.pearl); b.classList.toggle('collected', b.disabled); }); }
document.querySelectorAll('.pearl').forEach(b => b.onclick = () => { collected.add(b.dataset.pearl); try {
    localStorage.setItem('pt-pearls', JSON.stringify([...collected]));
}
catch { } pearls(); if (collected.size === 6)
    modal(t('Six pearls, one story', 'ست لآلئ وحكاية واحدة'), t('You discovered every pearl in the memory book.', 'اكتشفت كل لآلئ كتاب الذكريات.')); });
function modal(title, body) { $('modalTitle').textContent = title; $('modalText').textContent = body; typeof $('modal').showModal === 'function' ? $('modal').showModal() : $('modal').setAttribute('open', ''); }
$('close').onclick = $('continue').onclick = () => typeof $('modal').close === 'function' ? $('modal').close() : $('modal').removeAttribute('open');
$('letter').onclick = () => modal(t('Dear explorer,', 'عزيزي المستكشف،'), t('Welcome to our little book of Bahrain. Follow the chapters, colour a memory and look for six hidden pearls.', 'أهلاً بك في كتابنا الصغير عن البحرين. تصفح الفصول ولوّن ذكرى وابحث عن ست لآلئ مخفية.'));
$('menu').onclick = () => { $('nav').classList.toggle('open'); $('menu').setAttribute('aria-expanded', $('nav').classList.contains('open')); };
document.querySelectorAll('nav a').forEach(a => a.onclick = () => { $('nav').classList.remove('open'); $('menu').setAttribute('aria-expanded', 'false'); });
function tiles(id, items, fn) { $(id).replaceChildren(); items.forEach((m, i) => { let b = document.createElement('button'); b.className = 'tile'; let im = document.createElement('img'); im.src = `assets/sticker-${m[4]}.png`; im.alt = ''; let h = document.createElement('h3'); h.textContent = t(m[0], m[1]); b.append(im, h); b.onclick = () => fn(m, i); $(id).append(b); }); }
function renderPage() { let m = pages[page]; $('pageImage').src = `assets/sticker-${m[4]}.png`; $('pageNumber').textContent = `0${page + 1} / 04`; $('pageTitle').textContent = t(m[0], m[1]); $('pageText').textContent = t(m[2], m[3]); $('prev').disabled = page === 0; $('next').disabled = page === pages.length - 1; }
$('prev').onclick = () => { page--; renderPage(); };
$('next').onclick = () => { page++; renderPage(); };
function renderQuiz() { let box = $('quizBox'); box.replaceChildren(); if (q === questions.length) {
    let h = document.createElement('h3');
    h.textContent = t(`Your score: ${score}/${questions.length}`, `نتيجتك: ${score}/${questions.length}`);
    let b = document.createElement('button');
    b.textContent = t('Try again', 'حاول مجدداً');
    b.onclick = () => { q = score = 0; answered = false; renderQuiz(); };
    box.append(h, b);
    return;
} let m = questions[q], h = document.createElement('h3'); h.textContent = `${q + 1}. ${t(m[0], m[1])}`; box.append(h); t(m[2], m[3]).forEach((v, i) => { let b = document.createElement('button'); b.textContent = v; b.onclick = () => { if (answered)
    return; answered = true; if (i === m[4])
    score++; [...box.querySelectorAll('button')].forEach((x, j) => { x.disabled = true; if (j === m[4])
    x.className = 'correct';
else if (j === i)
    x.className = 'wrong'; }); let n = document.createElement('button'); n.textContent = t('Next question', 'السؤال التالي'); n.onclick = () => { q++; answered = false; renderQuiz(); }; box.append(n); }; box.append(b); }); }
let erasing = false;
let canvas = document.createElement('canvas'), ctx = canvas.getContext('2d'), paintLayer = document.createElement('canvas'), pc = paintLayer.getContext('2d'), original = new Image(), ready = false, drag = false, last = null;
canvas.width = paintLayer.width = 765;
canvas.height = paintLayer.height = 620;
canvas.setAttribute('aria-label', 'Colour the Jamal Showaiter illustration');
$('drawing').append(canvas);
function redraw() { ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, canvas.width, canvas.height); ctx.drawImage(paintLayer, 0, 0); ctx.globalCompositeOperation = 'multiply'; ctx.drawImage(original, 0, 0, canvas.width, canvas.height); ctx.globalCompositeOperation = 'source-over'; }
original.onload = () => { ready = true; redraw(); };
original.src = bookArtwork;
function point(e) { let r = canvas.getBoundingClientRect(); return [(e.clientX - r.left) * canvas.width / r.width, (e.clientY - r.top) * canvas.height / r.height]; }
function stroke(a, b) { pc.globalCompositeOperation = erasing ? "destination-out" : "source-over"; pc.strokeStyle = chosen; pc.lineWidth = +$('brush').value; pc.lineCap = 'round'; pc.lineJoin = 'round'; pc.beginPath(); pc.moveTo(...a); pc.lineTo(b[0] + .01, b[1]); pc.stroke(); redraw(); }
function snapshot() { history.push(pc.getImageData(0, 0, canvas.width, canvas.height)); if (history.length > 20)
    history.shift(); }
canvas.onpointerdown = e => { if (!ready)
    return; snapshot(); drag = true; if (canvas.setPointerCapture)
    try {
        canvas.setPointerCapture(e.pointerId);
    }
    catch (_) { } ; last = point(e); stroke(last, last); };
canvas.onpointermove = e => { if (drag) {
    let next = point(e);
    stroke(last, next);
    last = next;
} };
canvas.onpointerup = canvas.onpointercancel = () => { drag = false; };
function drawing() { if (ready) {
    snapshot();
    pc.clearRect(0, 0, canvas.width, canvas.height);
    redraw();
} }
['#512322', '#E9DDC7', '#3D4434', '#C5A477', '#8A5A39', '#78a8b6', '#e7a8a8', '#ffffff', '#c44b39', '#e7b84f', '#a5b87b'].forEach(c => { let b = document.createElement('button'); b.className = 'swatch' + (c === chosen ? ' active' : ''); b.style.background = c; b.setAttribute('aria-label', c); b.onclick = () => { chosen = c; erasing = false; $("eraser").setAttribute("aria-pressed", "false"); document.querySelectorAll('.swatch').forEach(x => x.classList.toggle('active', x === b)); }; $('palette').append(b); });
$('reset').onclick = drawing;
$('undo').onclick = () => { let prev = history.pop(); if (prev) {
    pc.putImageData(prev, 0, 0);
    redraw();
} };
$('save').onclick = () => { if (!ready)
    return; let a = $('drawingDownload'); a.href = canvas.toDataURL('image/png'); $('drawingPreviewImage').src = a.href; $('drawingPreview').hidden = false; };
function render() { document.documentElement.lang = ar ? 'ar' : 'en'; document.documentElement.dir = ar ? 'rtl' : 'ltr'; $('lang').textContent = ar ? 'English' : 'العربية'; document.querySelectorAll('[data-en]').forEach(e => e.textContent = t(e.dataset.en, e.dataset.ar)); tiles('momentsGrid', moments, m => modal(t(m[0], m[1]), t(m[2], m[3]))); tiles('memoryGrid', memories, (m, i) => { memory = i; $('memoryText').textContent = t(m[2], m[3]); }); $('memoryText').textContent = memory < 0 ? t('Choose a keepsake to reveal its memory.', 'اختر تذكاراً لاكتشاف حكايته.') : t(memories[memory][2], memories[memory][3]); renderPage(); if (!answered)
    renderQuiz();
else {
    q = score = 0;
    answered = false;
    renderQuiz();
} }
$('lang').onclick = () => { ar = !ar; render(); };
pearls();
render();
$('eraser').onclick = () => { erasing = !erasing; $('eraser').setAttribute('aria-pressed', String(erasing)); };
$('customColor').oninput = e => { chosen = e.target.value; erasing = false; $('eraser').setAttribute('aria-pressed', 'false'); document.querySelectorAll('.swatch').forEach(x => x.classList.remove('active')); };
function progress() { let max = document.documentElement.scrollHeight - innerHeight; $('readingProgress').style.width = (max > 0 ? scrollY / max * 100 : 0) + '%'; }
addEventListener('scroll', progress, { passive: true });
addEventListener('resize', progress);
progress();
if ('IntersectionObserver' in window) {
    const obs = new IntersectionObserver(entries => entries.forEach(e => { if (e.isIntersecting) {
        document.querySelectorAll('nav a').forEach(a => a.classList.toggle('current', a.hash === '#' + e.target.id));
    } }), { rootMargin: '-20% 0px -55% 0px' });
    document.querySelectorAll('main section[id]').forEach(e => obs.observe(e));
}
const albumNames = [['Muharraq', 'المحرق'], ['Dhow', 'السفينة'], ['Pearls', 'اللؤلؤ'], ['Coffee', 'القهوة'], ['Jewellery', 'الحلي'], ['Palms', 'النخيل']];
let album = new Set();
try {
    album = new Set(JSON.parse(localStorage.getItem('ptAlbum') || '[]'));
}
catch (e) { }
function renderAlbum() { $('albumGrid').replaceChildren(); albumNames.forEach((n, i) => { let b = document.createElement('button'); b.className = 'album-sticker' + (album.has(i) ? ' selected' : ''); b.setAttribute('aria-pressed', album.has(i)); let im = new Image(); im.src = `assets/sticker-${i + 1}.png`; im.alt = ''; let label = document.createElement('span'); label.textContent = t(...n); b.append(im, label); b.onclick = () => { album.has(i) ? album.delete(i) : album.add(i); try {
    localStorage.setItem('ptAlbum', JSON.stringify([...album]));
}
catch (e) { } renderAlbum(); $('albumGrid').children[i].focus(); }; $('albumGrid').append(b); }); $('albumStatus').textContent = t(`${album.size} of 6 keepsakes collected`, `تم جمع ${album.size} من ٦ تذكارات`); $('albumSave').disabled = !album.size; }
$('lang').addEventListener('click', renderAlbum);
renderAlbum();
$('albumSave').onclick = async () => { if (!album.size)
    return; const status = $('albumExportStatus'), button = $('albumSave'); button.disabled = true; status.textContent = t('Preparing your collection…', 'جاري تجهيز مجموعتك…'); try {
    let c = document.createElement('canvas');
    c.width = 1200;
    c.height = 1000;
    let ctx = c.getContext('2d');
    ctx.fillStyle = '#E9DDC7';
    ctx.fillRect(0, 0, 1200, 1000);
    ctx.strokeStyle = '#8A5A39';
    ctx.lineWidth = 4;
    ctx.strokeRect(20, 20, 1160, 960);
    ctx.fillStyle = '#512322';
    ctx.font = '42px Georgia';
    ctx.textAlign = 'center';
    ctx.fillText(t('My Bahraini keepsakes', 'تذكاراتي البحرينية'), 600, 85);
    let selected = [...album].sort();
    for (let j = 0; j < selected.length; j++) {
        let i = selected[j], im = new Image();
        await new Promise((resolve, reject) => { im.onload = resolve; im.onerror = reject; im.src = albumArtwork[i]; });
        let scale = Math.min(330 / im.naturalWidth, 320 / im.naturalHeight), w = im.naturalWidth * scale, h = im.naturalHeight * scale, x = 200 + j % 3 * 400, y = 285 + Math.floor(j / 3) * 420;
        ctx.drawImage(im, x - w / 2, y - h / 2, w, h);
        ctx.font = '25px Georgia';
        ctx.fillText(t(...albumNames[i]), x, y + 180);
    }
    const url = c.toDataURL('image/png');
    $('albumPreviewImage').src = url;
    $('albumDownload').href = url;
    $('albumDownload').textContent = t('Download PNG', 'تحميل الصورة');
    $('albumPreview').hidden = false;
    status.textContent = t('Your collection is ready. Use Download PNG if saving does not start.', 'مجموعتك جاهزة. اضغط تحميل الصورة إذا لم يبدأ الحفظ.');
}
catch (e) {
    status.textContent = t('Could not prepare the image. Please try again.', 'تعذر تجهيز الصورة. حاول مرة أخرى.');
    console.error(e);
}
finally {
    button.disabled = !album.size;
} };
