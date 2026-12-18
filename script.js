'use strict';
/* ==========================================================
   PHẦN BẠN CHỈNH SỬA — thêm link tài liệu, video, ảnh tại đây
   ========================================================== */

// Mục 1: dán link (Google Drive…) hoặc đường dẫn file (assets/files/de-cuong.pdf) vào "link"
const TAI_LIEU = {
  van: [
    { ten: 'Đề cương ôn tập Ngữ văn', mo_ta: 'Kiến thức trọng tâm, dạng đề đọc hiểu và cách làm bài viết.', link: '' },
    { ten: 'Chuyên đề văn học', mo_ta: 'Tìm hiểu tác giả, tác phẩm và vẻ đẹp của ngôn từ.', link: '' },
    { ten: 'Kỹ năng viết và cảm thụ', mo_ta: 'Gợi ý lập dàn ý, chọn dẫn chứng và diễn đạt cảm xúc.', link: '' },
  ],
  gdktpl: [
    { ten: 'Luật Phòng, chống ma túy 2025', mo_ta: 'Luật số 120/2025/QH15, có hiệu lực từ ngày 01/7/2026.', link: 'assets/files/luat-phong-chong-ma-tuy-120-2025-QH15.pdf' },
    { ten: 'Luật Trật tự, an toàn giao thông đường bộ', mo_ta: 'Văn bản hợp nhất số 55/VBHN-VPQH.', link: 'assets/files/luat-trat-tu-an-toan-giao-thong-duong-bo-55-VBHN-VPQH.pdf' },
    { ten: 'Hiến pháp năm 2013', mo_ta: 'Hiến pháp hiện hành của nước Cộng hòa xã hội chủ nghĩa Việt Nam.', link: 'assets/files/hp2013.pdf', link2: 'assets/files/hp2013.docx' },
    { ten: 'Hiến pháp năm 1992', mo_ta: 'Hiến pháp của thời kỳ đầu đổi mới.', link: 'assets/files/hp1992.pdf', link2: 'assets/files/hp1992.docx' },
    { ten: 'Hiến pháp năm 1980', mo_ta: 'Hiến pháp của nước Cộng hòa xã hội chủ nghĩa Việt Nam sau thống nhất đất nước.', link: 'assets/files/hp1980.pdf', link2: 'assets/files/hp1980.docx' },
    { ten: 'Hiến pháp năm 1959', mo_ta: 'Hiến pháp của nước Việt Nam Dân chủ Cộng hòa.', link: 'assets/files/hp1959.pdf', link2: 'assets/files/hp1959.docx' },
    { ten: 'Hiến pháp năm 1946', mo_ta: 'Bản Hiến pháp đầu tiên của nước Việt Nam Dân chủ Cộng hòa.', link: 'assets/files/hp1946.pdf', link2: 'assets/files/hp1946.docx' },
    { ten: 'Hệ thống câu hỏi theo bài – GDKT&PL 12', mo_ta: 'Thư mục Google Drive: câu hỏi ôn tập theo từng bài, lớp 12.', link: 'https://drive.google.com/drive/folders/13iz79O8VutOOse2PpJSTBzQjsiew2Klt?usp=drive_link', nut: 'Mở thư mục Drive' },
    { ten: 'Sản phẩm, dự án của học sinh 12B5, 12B6', mo_ta: 'Thư mục Google Drive: sản phẩm và dự án học tập của học sinh.', link: 'https://drive.google.com/drive/folders/1AA_RCdnuGDp9dfpcSyAdlFlOrn32d3eM?usp=drive_link', nut: 'Mở thư mục Drive' },
  ],
};

// Mục 2b: áp phích tuyên truyền — ảnh infographic-0N.webp trong assets/images/, [tên file, chú thích]
const INFOGRAPHIC = [
  ['infographic-01', 'Xây dựng trường học an toàn – thân thiện, nói không với bạo lực học đường'],
  ['infographic-02', 'Ma túy đánh cắp tương lai: căn cứ pháp lý, hậu quả và 5 bước an toàn'],
  ['infographic-03', 'Vinamilk – Cam kết trách nhiệm toàn diện'],
  ['infographic-04', 'Nông sản Lâm Đồng (sau sáp nhập) – xuất khẩu toàn cầu'],
];

// Mục 4: video có sẵn trong thư mục assets/videos/ (poster là ảnh bìa)
const VIDEO = [1, 2, 3].map(n => ({ url: `assets/videos/video-${n}.mp4`, poster: `assets/videos/video-${n}.jpg` }));

// Mục 5: thêm dòng chú thích và file hoat-dong-02.webp, 03… là ảnh mới tự hiện theo thứ tự.
const HOAT_DONG = [
  'Thành viên CLB bên bảng tin “CLB Tôi Yêu Văn Học”',
];

// Mục 2: [tên file, chú thích]. Ảnh đầu tiên trong danh sách được hiển thị lớn nhất.
const BANG_TIN = [
  ['bang-tin-02', 'Bảng tin chủ đề “Bài ca không quên”'],
  ['bang-tin-03', 'Góc đọc và suy ngẫm, góc thơ, góc giao lưu'],
  ['bang-tin-04', 'Kỷ niệm 50 năm Giải phóng miền Nam'],
  ['bang-tin-05', 'Chủ đề 30/4 Giải phóng miền Nam'],
  ['bang-tin-06', 'Tôn vinh tác giả, tác phẩm và vẻ đẹp văn chương'],
];

// Mục 3: [tên bài, tác giả, lớp, chủ đề, số trang]. Số ảnh sang-tac-01… đánh theo đúng thứ tự này.
// Chủ đề được xếp theo tên bài, bạn có thể đổi cho đúng nội dung.
const LINH = 'Người lính & Tổ quốc', THAY = 'Thầy cô & mái trường', THU = 'Mùa thu & thanh xuân', ME = 'Mẹ & gia đình';
const SANG_TAC = [
  ['Màu xanh chiến sĩ', 'Phạm Ngọc Minh Khuê', '12A1', LINH],
  ['Tiếp bước cha anh', 'Phạm Trần Phương Uyên', '10A1', LINH],
  ['Thiên anh hùng ca', 'Nguyễn Quang Minh', '12A2', LINH],
  ['Xin hát mãi về anh', 'Đinh Thị Bích Hà', '11A10', LINH],
  ['Khúc quân hành trong tim', 'Bùi Gia Huy', '11A1', LINH],
  ['Vang mãi khúc quân hành', 'Nhã Phương', '11A1', LINH],
  ['Ươm mùa hoa nắng', 'Thùy Linh', '12A1', THAY],
  ['Người dệt ước mơ', 'Như Nhã', '11A2', THAY],
  ['Người ươm nắng', 'Bùi Phạm Duy Khang', '12A9', THAY, 3],
  ['Mùa gieo hạt', 'Nguyễn Bảo Thi', '12A9', THAY, 2],
  ['Người gieo hạt mầm', 'Nguyễn Quang Minh', '12A2', THAY],
  ['Nắng trong trang', 'Phan Lê Yến Nhi', '12A2', THAY],
  ['Hoa nắng sân trường', 'Phạm Đình Đình', '12A1', THAY],
  ['Gửi những nhành hoa tháng Mười', 'Nguyễn Ngọc Quỳnh Anh', '11A2', ME],
  ['Sắc thu áo trắng', 'Bùi Gia Huy', '11A1', THU],
  ['Tản văn mùa thu & thanh xuân', 'Kim Loan', '11A10', THU],
  ['Mùa thu những điều chưa kịp nói', '', '', THU],
  ['Bóng mẹ', 'Phạm Trần Phương Uyên', '10A1', ME],
  ['Lòng mẹ', 'Nguyễn Quang Minh', '12A2', ME],
  ['Tà áo trắng tháng 10', 'Nguyễn Lưu Bảo Hân', '11A8', THU],
  ['Chút tình thu gửi mẹ, gửi bà', 'Đặng Thị Kim Phượng', '11A6', ME],
  ['Vệt nắng của cô', 'Đinh Nữ Thùy Linh', '12A1', THAY],
];

/* ==========================================================
   PHẦN XỬ LÝ — không cần sửa
   ========================================================== */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const el = (tag, props = {}, ...kids) => {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) k in node && k !== 'list' ? (node[k] = v) : node.setAttribute(k, v);
  node.append(...kids.filter(Boolean));
  return node;
};
const pad = n => String(n).padStart(2, '0');
const fold = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/gi, 'd').toLowerCase();
const icon = d => { const s = document.createElement('span'); s.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`; return s.firstChild; };
const EXT = ['webp', 'jpg', 'png', 'jpeg', 'JPG', 'PNG'];
const TONES = ['#e8ebff', '#ffeaea', '#fff3cf', '#e2f5ee', '#f3e8ff', '#e2f1ff'];

/* Nội dung admin đăng trên web (admin.js đổ vào) và ảnh gắn thêm cho bài có sẵn */
let remote = [], slots = {};
/** Chỉ chấp nhận liên kết an toàn (chặn javascript:, data:text/html…). */
const safeUrl = u => typeof u === 'string' && /^(https?:\/\/|assets\/|data:image\/(jpeg|png|webp);)/i.test(u) ? u : '';

/** Thử lần lượt các đuôi ảnh; trả về đường dẫn đầu tiên tải được, hoặc null. */
const found = {};
function findImage(item) {
  const fixed = safeUrl(item.src || slots[item.file]);
  if (fixed) return Promise.resolve(fixed);
  const name = item.file;
  if (!name) return Promise.resolve(null);
  return found[name] ||= new Promise(done => {
    const tryAt = i => {
      if (i >= EXT.length) return done(null);
      const src = `assets/images/${name}.${EXT[i]}`, img = new Image();
      img.onload = () => done(src);
      img.onerror = () => tryAt(i + 1);
      img.src = src;
    };
    tryAt(0);
  });
}

/** Khung ảnh: hiện bìa chữ trước, có file ảnh thì thay bằng ảnh thật. */
function frame(item, tone = 0) {
  const box = el('span', { className: 'frame' },
    el('span', { className: 'cover' },
      el('span', {}, el('b', { textContent: item.title }), el('i', { textContent: item.sub })),
      item.file && el('code', { textContent: `Chờ ảnh: ${item.file}.jpg` })));
  box.style.setProperty('--tone', TONES[tone % TONES.length]);
  findImage(item).then(src => {
    if (!src) return;
    const img = el('img', { alt: `${item.title} – ${item.sub}`, loading: 'lazy', decoding: 'async' });
    img.onload = () => box.classList.add('loaded');
    img.src = src;
    box.replaceChildren(img);
  });
  return box;
}

/* ---------- Chuẩn bị dữ liệu ---------- */
let pageNo = 0;
const builtInWorks = SANG_TAC.map(([title, author, cls, topic, count = 1], i) => {
  const sub = author ? `${author} (${cls})` : 'Chưa ghi tên tác giả';
  const pages = Array.from({ length: count }, (_, p) => {
    const file = `sang-tac-${pad(++pageNo)}`;
    return { id: file, file, title, sub: count > 1 ? `${sub}, trang ${p + 1}/${count}` : sub };
  });
  return { title, author, cls, topic, sub, pages, tone: i };
});
const builtInInfo = INFOGRAPHIC.map(([file, title]) => ({ id: file, file, title, sub: 'Áp phích tuyên truyền' }));
const builtInBoards = BANG_TIN.map(([file, title]) => ({ id: file, file, title, sub: 'Bảng tin CLB' }));
const photoItem = i => { const file = `hoat-dong-${pad(i + 1)}`; return { id: file, file, title: HOAT_DONG[i], sub: 'Hoạt động CLB' }; };
const ofType = type => remote.filter(r => r.type === type);
let works = [], boards = [], visible = [], cards = [];

/* ---------- Mục 1: tài liệu ---------- */
const panel = $('#docPanel'), tabs = $$('[role="tab"]');
let subjectTab = tabs[0];
function fileKind(url) {
  const u = (url || '').toLowerCase().split('?')[0];
  if (u.includes('drive.google.com')) return 'Drive';
  if (u.endsWith('.pdf')) return 'PDF';
  if (/\.docx?$/.test(u)) return 'Word';
  if (/\.pptx?$/.test(u)) return 'Slides';
  return url ? 'Link' : 'Sắp có';
}
function docCard(d) {
  const url = safeUrl(d.url || d.link);
  const url2 = safeUrl(d.link2);
  const kind = fileKind(url);
  const year = (d.title || d.ten || '').match(/năm\s+(\d{4})/)?.[1];
  const action = url
    ? el('a', { className: 'btn primary', href: url, target: '_blank', rel: 'noopener', textContent: d.nut || (kind === 'PDF' ? 'Đọc PDF' : kind === 'Drive' ? 'Mở Drive' : 'Mở tài liệu') })
    : el('span', { className: 'btn', 'aria-disabled': 'true', textContent: 'Đang cập nhật' });
  const action2 = url2 && el('a', { className: 'btn', href: url2, download: '', textContent: 'Tải Word' });
  const body = el('div', { className: 'doc-body' },
    el('h3', { textContent: d.title || d.ten }),
    el('p', { textContent: d.desc ?? d.mo_ta ?? '' }),
    el('div', { className: 'doc-actions' }, action, action2));
  return el('article', { className: `doc${url ? '' : ' doc-soon'}${year ? ' doc-year' : ''}` },
    year ? el('b', { className: 'year', textContent: year }) : el('span', { className: 'badge kind' }, kind),
    body);
}
function groupDocs(subject, list) {
  if (subject !== 'gdktpl') {
    return [{ title: 'Đề cương Ngữ văn', note: 'Ba chuyên đề này chưa gắn tệp. Khi có link hoặc file, thẻ sẽ tự mở được.', items: list }];
  }
  const laws = [], constitutions = [], drive = [], other = [];
  for (const d of list) {
    const name = d.title || d.ten || '';
    const link = d.url || d.link || '';
    if (/hiến pháp/i.test(name)) constitutions.push(d);
    else if (String(link).includes('drive.google.com')) drive.push(d);
    else if (link || /luật/i.test(name)) laws.push(d);
    else other.push(d);
  }
  return [
    laws.length && { title: 'Văn bản luật', note: 'Mở PDF ngay trên trình duyệt.', items: laws, layout: '' },
    constitutions.length && { title: 'Hiến pháp Việt Nam', note: 'Năm bản, từ 1946 đến 2013. Mỗi bản có PDF để đọc và Word để tải.', items: constitutions, layout: 'constitutions' },
    drive.length && { title: 'Học liệu trên Google Drive', note: 'Thư mục cần quyền “ai có đường liên kết đều xem được”.', items: drive, layout: '' },
    other.length && { title: 'Tài liệu khác', note: '', items: other, layout: '' },
  ].filter(Boolean);
}
function showSubject(tab) {
  subjectTab = tab;
  tabs.forEach(t => { t.setAttribute('aria-selected', t === tab); t.tabIndex = t === tab ? 0 : -1; });
  const subject = tab.dataset.subject;
  panel.dataset.subject = subject;
  panel.setAttribute('aria-labelledby', tab.id);
  const added = ofType('tai-lieu').filter(d => d.subject === subject);
  const base = TAI_LIEU[subject].filter(d => d.link || !added.length);
  const list = [...added, ...base];
  const ready = list.filter(d => safeUrl(d.url || d.link)).length;
  const status = el('p', { className: 'doc-status', textContent: ready === list.length
    ? `${ready} tài liệu đang mở`
    : `${ready} tài liệu đang mở · ${list.length - ready} đang cập nhật` });
  const groups = groupDocs(subject, list).map(g => el('section', { className: 'doc-group' },
    el('header', {}, el('h3', { textContent: g.title }), g.note && el('p', { textContent: g.note })),
    el('div', { className: `docs${g.layout ? ' ' + g.layout : ''}` }, ...g.items.map(docCard))));
  panel.replaceChildren(status, ...groups);
  panel.classList.remove('swap');
  void panel.offsetWidth;
  panel.classList.add('swap');
}
tabs.forEach((tab, i) => {
  tab.onclick = () => showSubject(tab);
  tab.onkeydown = e => {
    if (!['ArrowLeft', 'ArrowRight'].includes(e.key)) return;
    const next = tabs[(i + 1) % tabs.length];
    next.focus(); showSubject(next);
  };
});

/* ---------- Mục 2: bảng tin ---------- */
function renderBoards() {
  const added = ofType('bang-tin').map(r => ({ id: r.id, src: r.images?.[0], title: r.title, sub: 'Bảng tin CLB' }));
  boards = [...added, ...builtInBoards];
  $('#boards').replaceChildren(...boards.map((b, i) => el('figure', { className: b.file === 'bang-tin-01' ? 'qr' : '' },
    el('button', { type: 'button', className: 'shot', 'aria-label': `Phóng to: ${b.title}`, onclick: () => openBox(boards, i) },
      frame(b, i), el('span', { className: 'cap', textContent: b.title })))));
}

/* ---------- Mục 2b: áp phích tuyên truyền ---------- */
function renderInfo() {
  $('#infos').replaceChildren(...builtInInfo.map((b, i) => el('figure', {},
    el('button', { type: 'button', className: 'shot', 'aria-label': `Phóng to: ${b.title}`, onclick: () => openBox(builtInInfo, i) },
      frame(b, i), el('span', { className: 'cap', textContent: b.title })))));
}

/* ---------- Mục 3: sáng tác + bộ lọc ---------- */
const state = { q: '', topic: '', author: '' };
function renderWorks() {
  const added = ofType('sang-tac').map((r, i) => {
    const sub = r.author ? r.author + (r.cls ? ` (${r.cls})` : '') : 'Chưa ghi tên tác giả';
    const images = r.images || [];
    const pages = images.map((src, p) => ({ id: `${r.id}-${p}`, src, title: r.title, sub: images.length > 1 ? `${sub}, trang ${p + 1}/${images.length}` : sub }));
    return { title: r.title, author: r.author || '', cls: r.cls || '', topic: r.topic || 'Khác', sub, pages, tone: i };
  }).filter(w => w.pages.length);
  works = [...added, ...builtInWorks];
  works.forEach(w => w.key = fold(`${w.title} ${w.author} ${w.cls}`));
  cards = works.map(w => {
    const open = () => { const list = visible.flatMap(v => v.pages); openBox(list, list.indexOf(w.pages[0])); };
    return el('article', { className: 'work' },
      el('button', { type: 'button', className: 'pin', 'aria-label': `Đọc ${w.title}, ${w.sub}`, onclick: open },
        frame(w.pages[0], w.tone),
        w.pages.length > 1 && el('span', { className: 'pages', textContent: `${w.pages.length} trang` })),
      el('h3', { textContent: w.title }), el('p', { textContent: w.sub }));
  });
  $('#works').replaceChildren(...cards);

  const topics = [...new Set(works.map(w => w.topic))];
  if (!topics.includes(state.topic)) state.topic = '';
  $('#chips').replaceChildren(...['', ...topics].map(t => el('button', { type: 'button', 'data-topic': t, onclick: () => { state.topic = t; applyFilter(); } },
    t || 'Tất cả', el('span', { textContent: t ? works.filter(w => w.topic === t).length : works.length }))));
  const authors = [...new Set(works.map(w => w.author).filter(Boolean))]
    .sort((a, b) => a.split(' ').at(-1).localeCompare(b.split(' ').at(-1), 'vi'));
  if (!authors.includes(state.author)) state.author = '';
  $('#author').replaceChildren(el('option', { value: '', textContent: 'Tất cả tác giả' }), ...authors.map(a => el('option', { value: a, textContent: a })));
  $('#author').value = state.author;

  $('#statWorks').textContent = works.length;
  $('#statPages').textContent = works.reduce((n, w) => n + w.pages.length, 0);
  $('#statAuthors').textContent = authors.length;
  applyFilter();
}
function applyFilter() {
  const q = fold(state.q.trim());
  visible = [];
  works.forEach((w, i) => {
    const ok = (!q || w.key.includes(q)) && (!state.topic || w.topic === state.topic) && (!state.author || w.author === state.author);
    cards[i].hidden = !ok;
    if (ok) visible.push(w);
  });
  $$('#chips button').forEach(b => b.setAttribute('aria-pressed', b.dataset.topic === state.topic));
  $('#result').textContent = visible.length ? `Đang hiển thị ${visible.length} trong ${works.length} tác phẩm` : '';
  $('#empty').hidden = visible.length > 0;
}
$('#q').oninput = e => { state.q = e.target.value; applyFilter(); };
$('#author').onchange = e => { state.author = e.target.value; applyFilter(); };
$('#reset').onclick = () => { Object.assign(state, { q: '', topic: '', author: '' }); $('#q').value = $('#author').value = ''; applyFilter(); $('#q').focus(); };

/* ---------- Mục 4: video ---------- */
function videoNode(v, n) {
  const url = safeUrl(v.url);
  const yt = url.match(/(?:youtu\.be\/|youtube\.com\/.*(?:[?&]v=|shorts\/|embed\/|live\/))([\w-]{11})/);
  const drive = url.match(/drive\.google\.com\/(?:file\/d\/|open\?id=|uc\?(?:[^#]*&)?id=)([\w-]+)/);
  const folder = /drive\.google\.com\/drive\/folders\//.test(url);
  const label = v.title || `Video ${n + 1} của câu lạc bộ`;
  let player;
  if (!url) {
    player = el('p', { className: 'btn', textContent: 'Chưa có đường dẫn' });
  } else if (yt || drive) {
    // YouTube không cho nhúng khi mở file trực tiếp (file://)
    player = location.protocol === 'file:'
      ? el('a', { className: 'btn primary', href: url, target: '_blank', rel: 'noopener', textContent: 'Xem video' })
      : el('iframe', { title: label, loading: 'lazy', allow: 'encrypted-media; fullscreen', allowFullscreen: true,
          src: yt ? `https://www.youtube-nocookie.com/embed/${yt[1]}?rel=0` : `https://drive.google.com/file/d/${drive[1]}/preview` });
  } else if (folder) {
    player = el('a', { className: 'btn primary', href: url, target: '_blank', rel: 'noopener', textContent: 'Mở thư mục Drive' });
  } else {
    player = el('video', { src: url, controls: true, playsInline: true, preload: v.poster ? 'none' : 'metadata', 'aria-label': label });
    if (v.poster) player.poster = v.poster;
  }
  return el('div', { className: 'video' }, el('div', { className: 'screen' }, player));
}
let videoKey = '';
function renderVideos() {
  const list = [...ofType('video'), ...VIDEO];
  const key = list.map(v => v.url).join('|');
  if (key === videoKey) return; // không dựng lại khi video đang phát
  videoKey = key;
  $('#videos').replaceChildren(...list.map(videoNode));
}
// Phát một video thì tạm dừng các video còn lại
$('#videos').addEventListener('play', e => $$('#videos video').forEach(v => v !== e.target && v.pause()), true);

/* ---------- Mục 5: ảnh hoạt động ---------- */
function photoFigure(item, i) {
  const fig = el('figure', {}, el('button', { type: 'button', className: 'shot', 'aria-label': `Phóng to: ${item.title}`, onclick: () => openAlbum(item) },
    frame(item, i), el('span', { className: 'cap', textContent: item.title })));
  fig._item = item;
  return fig;
}
function openAlbum(item) {
  const items = [...$('#photos').children].map(f => f._item).filter(Boolean);
  const list = items.length ? items : [item];
  openBox(list, Math.max(0, list.indexOf(item)));
}
function renderPhotos() {
  const added = ofType('hoat-dong').map(r => ({ id: r.id, src: r.images?.[0], title: r.title, sub: 'Hoạt động CLB' }));
  const builtIn = HOAT_DONG.map((title, i) => {
    const item = photoItem(i);
    const fig = el('figure', {}, el('div', { className: 'slot' },
      icon('M3 7h4l2-3h6l2 3h4v13H3zM12 10v6M9 13h6'), el('span', { textContent: title }), el('code', { textContent: `${item.file}.jpg` })));
    findImage(item).then(src => src ? fig.replaceWith(photoFigure(item, i)) : added.length && i > 0 && fig.remove());
    return fig;
  });
  $('#photos').replaceChildren(...builtIn.slice(0, 1), ...added.map(photoFigure), ...builtIn.slice(1));
}

let io;
function armReveal() {
  if (!io) return;
  for (const n of $$('.section-head, .bento, .infos, .filters, .masonry, .videos, .photos')) {
    if (n.dataset.reveal) continue;
    n.dataset.reveal = '1';
    n.classList.add('reveal');
    io.observe(n);
  }
}
io = 'IntersectionObserver' in window && new IntersectionObserver(entries => {
  for (const e of entries) if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
}, { threshold: 0.08, rootMargin: '0px 0px 8% 0px' });

let historyMode = 'push';
let pushedLb = false;
function renderAll() { showSubject(subjectTab); renderBoards(); renderInfo(); renderWorks(); renderVideos(); renderPhotos(); armReveal(); }
renderAll();

/* Cửa giao tiếp với admin.js */
window.CLB = {
  update(data) { if (data.items) remote = data.items; if (data.slots) slots = data.slots; renderAll(); openLinked(); },
  safeUrl,
  topics: [LINH, THAY, THU, ME],
  slotList: [
    ...builtInBoards.map(b => [b.file, `Bảng tin: ${b.title}`]),
    ...builtInInfo.map(b => [b.file, `Áp phích: ${b.title}`]),
    ...builtInWorks.flatMap(w => w.pages.map(p => [p.file, `${p.title} – ${p.sub}`])),
    ...HOAT_DONG.map((t, i) => [photoItem(i).file, `Hoạt động: ${t}`]),
  ],
};

/* ---------- Xem ảnh toàn màn hình ---------- */
const box = $('#lightbox'), stage = $('#lbStage');
let list = [], at = 0, media, scale = 1, x = 0, y = 0;

function paint() {
  const limitX = stage.clientWidth * (scale - 1) / 2, limitY = stage.clientHeight * (scale - 1) / 2;
  x = Math.max(-limitX, Math.min(limitX, x));
  y = Math.max(-limitY, Math.min(limitY, y));
  media.style.transform = `translate(${x}px,${y}px) scale(${scale})`;
  stage.classList.toggle('zoomed', scale > 1);
  $('#lbZoom').textContent = `${Math.round(scale * 100)}%`;
}
/** Phóng to quanh điểm (cx, cy) tính từ tâm khung. */
function zoom(next, cx = 0, cy = 0) {
  next = Math.max(1, Math.min(5, next));
  x = cx - (cx - x) * next / scale;
  y = cy - (cy - y) * next / scale;
  scale = next;
  paint();
}
function show(i) {
  at = (i + list.length) % list.length;
  const item = list[at];
  scale = 1; x = y = 0;
  media = el('div', { className: 'lb-media' }, frame(item, at));
  findImage(item).then(src => src && media.replaceChildren(el('img', { src, alt: `${item.title} – ${item.sub}` })));
  stage.replaceChildren(media);
  $('#lbTitle').textContent = item.title;
  $('#lbSub').textContent = item.sub;
  $('#lbCount').textContent = `${at + 1} / ${list.length}`;
  $$('.lb-nav', box).forEach(b => b.hidden = list.length < 2);
  paint();
  const hash = `#anh=${item.id}`;
  if (historyMode === 'push' && location.hash !== hash) { history.pushState({ lb: item.id }, '', hash); pushedLb = true; }
  else if (location.hash !== hash) history.replaceState({ lb: item.id }, '', hash);
  historyMode = 'replace';
  [at + 1, at - 1].forEach(n => list[(n + list.length) % list.length] && findImage(list[(n + list.length) % list.length]));
}
function openBox(items, i, mode = 'push') {
  list = items;
  historyMode = mode;
  if (!box.open) { box.showModal(); document.body.classList.add('locked'); }
  show(i);
}
let ignorePop = false;
box.addEventListener('close', () => {
  document.body.classList.remove('locked');
  if (ignorePop) return;
  if (!location.hash.startsWith('#anh=')) return;
  if (pushedLb) { ignorePop = true; pushedLb = false; history.back(); }
  else history.replaceState(null, '', location.pathname + location.search);
});
addEventListener('popstate', () => {
  if (ignorePop) { ignorePop = false; return; }
  const id = location.hash.match(/^#anh=(.+)$/)?.[1];
  if (box.open && !id) { pushedLb = false; box.close(); }
  else if (box.open && id) {
    const idx = list.findIndex(p => p.id === decodeURIComponent(id));
    if (idx >= 0 && idx !== at) { historyMode = 'replace'; show(idx); }
  } else if (!box.open && id) openLinked();
});

let toastTimer;
function toast(text) {
  $('#lbToast').textContent = text;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => $('#lbToast').textContent = '', 2200);
}
const actions = {
  in: () => zoom(scale * 1.4), out: () => zoom(scale / 1.4),
  prev: () => show(at - 1), next: () => show(at + 1),
  close: () => box.close(),
  share: () => navigator.clipboard?.writeText(location.href).then(() => toast('Đã sao chép liên kết'), () => toast('Không sao chép được')) ?? toast('Trình duyệt không hỗ trợ sao chép'),
};
box.addEventListener('click', e => { const b = e.target.closest('[data-act]'); if (b) actions[b.dataset.act](); });
box.addEventListener('keydown', e => {
  const act = { ArrowLeft: 'prev', ArrowRight: 'next', '+': 'in', '=': 'in', '-': 'out' }[e.key];
  if (act) { e.preventDefault(); actions[act](); }
});

const fromCenter = e => { const r = stage.getBoundingClientRect(); return [e.clientX - r.left - r.width / 2, e.clientY - r.top - r.height / 2]; };
stage.addEventListener('wheel', e => { e.preventDefault(); zoom(scale * (e.deltaY < 0 ? 1.15 : 1 / 1.15), ...fromCenter(e)); }, { passive: false });
stage.addEventListener('dblclick', e => scale > 1 ? zoom(1) : zoom(2.5, ...fromCenter(e)));

// Kéo, vuốt chuyển trang và chụm hai ngón để phóng to
const fingers = new Map();
let start = null, pinch = 0;
stage.addEventListener('pointerdown', e => {
  stage.setPointerCapture(e.pointerId);
  fingers.set(e.pointerId, e);
  start = fingers.size === 1 ? { x: e.clientX, y: e.clientY } : null;
  pinch = 0;
});
stage.addEventListener('pointermove', e => {
  const prev = fingers.get(e.pointerId);
  if (!prev) return;
  fingers.set(e.pointerId, e);
  if (fingers.size === 2) {
    const [a, b] = [...fingers.values()], d = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY);
    if (pinch) zoom(scale * d / pinch, ...fromCenter({ clientX: (a.clientX + b.clientX) / 2, clientY: (a.clientY + b.clientY) / 2 }));
    pinch = d;
  } else if (scale > 1) {
    x += e.clientX - prev.clientX; y += e.clientY - prev.clientY; paint();
  }
});
const release = e => {
  if (start && scale === 1 && e.type === 'pointerup' && list.length > 1) {
    const dx = e.clientX - start.x;
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(e.clientY - start.y)) show(at + (dx < 0 ? 1 : -1));
  }
  fingers.delete(e.pointerId); start = null; pinch = 0;
};
stage.addEventListener('pointerup', release);
stage.addEventListener('pointercancel', release);

function linkedGroups() {
  const photos = [
    ...HOAT_DONG.map((_, i) => photoItem(i)),
    ...ofType('hoat-dong').map(r => ({ id: r.id, src: r.images?.[0], title: r.title, sub: 'Hoạt động CLB' })),
  ];
  return [works.flatMap(w => w.pages), boards, builtInInfo, photos];
}
function openLinked() {
  if (box.open) return;
  const id = location.hash.match(/^#anh=(.+)$/)?.[1];
  if (!id) return;
  const key = decodeURIComponent(id);
  for (const group of linkedGroups()) {
    const i = group.findIndex(p => p.id === key);
    if (i >= 0) { openBox(group, i, 'replace'); break; }
  }
}

// Liên kết dạng index.html#anh=sang-tac-05 mở thẳng bài đó
openLinked();

/* ---------- Giao diện sáng/tối, điều hướng, cuộn ---------- */
$('#themeBtn').onclick = () => {
  const t = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = t;
  try { localStorage.setItem('clb-theme', t); } catch { /* trình duyệt chặn lưu */ }
};
const links = $$('.nav a'), sections = links.map(a => $(a.hash));
function onScroll() {
  const line = window.innerHeight * .4, max = document.documentElement.scrollHeight - innerHeight;
  let current = -1;
  sections.forEach((s, i) => { if (s.getBoundingClientRect().top <= line) current = i; });
  if (max - scrollY < 4) current = sections.length - 1;
  links.forEach((a, i) => i === current ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
  $('.progress span').style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
  $('.topbar').classList.toggle('scrolled', scrollY > 8);
  $('#toTop').hidden = scrollY < 700;
}
addEventListener('scroll', onScroll, { passive: true });
addEventListener('resize', onScroll);
onScroll();
$('#toTop').onclick = () => scrollTo({ top: 0 });
