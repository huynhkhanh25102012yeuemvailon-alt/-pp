'use strict';
/* Khu quản trị: đăng nhập Google, đăng / sửa / xóa nội dung, cấp quyền admin.
   Quyền thật sự được kiểm tra trên máy chủ bằng firestore.rules và storage.rules. */
(() => {
  const SDK = 'https://www.gstatic.com/firebasejs/13.5.1/';
  const cfg = window.FIREBASE_CONFIG || {};
  const dialog = $('#admin'), body = $('#adBody'), msg = $('#adMsg');
  const say = text => msg.textContent = text;
  let fb, user = null, role = null, items = [], slots = {}, view = 'add', fab;
  const OWNERS = ['huynhkhanh25102012yeuemvailon@gmail.com', 'mymai2311@gmail.com'];

  const TYPES = {
    'sang-tac': 'Bài sáng tác', 'bang-tin': 'Bảng tin', 'hoat-dong': 'Ảnh hoạt động',
    video: 'Video', 'tai-lieu': 'Tài liệu', slot: 'Gắn ảnh vào bài có sẵn',
  };
  const errorText = e => ({
    'permission-denied': 'Tài khoản này không có quyền thực hiện. Kiểm tra email trong firestore.rules và danh sách admin.',
    'storage/unauthorized': 'Storage từ chối. Kiểm tra storage.rules và định dạng, dung lượng tệp.',
    'auth/unauthorized-domain': 'Tên miền này chưa được phép đăng nhập. Thêm nó vào Authentication > Settings > Authorized domains.',
    'auth/popup-blocked': 'Trình duyệt đã chặn cửa sổ đăng nhập. Hãy cho phép cửa sổ bật lên rồi thử lại.',
    'auth/popup-closed-by-user': '',
    'auth/operation-not-allowed': 'Chưa bật đăng nhập Google trong Firebase Authentication.',
  })[e.code] ?? `Không thực hiện được: ${e.message}`;

  $('#adminOpen').onclick = () => { say(''); render(); dialog.showModal(); };
  $('#adminTop').onclick = () => $('#adminOpen').onclick();
  $('#adClose').onclick = () => dialog.close();
  if (location.hash === '#quan-tri') $('#adminOpen').click();

  /* ---------- Kết nối ---------- */
  const ready = (async () => {
    if (!cfg.apiKey || location.protocol === 'file:') return false;
    const [app, auth, db, st] = await Promise.all(['app', 'auth', 'firestore', 'storage'].map(n => import(`${SDK}firebase-${n}.js`)));
    const instance = app.initializeApp(cfg);
    fb = { ...auth, ...db, ...st, auth: auth.getAuth(instance), db: db.getFirestore(instance), storage: window.DUNG_STORAGE ? st.getStorage(instance) : null };
    window.FIREBASE_EMULATOR?.(fb); // chỉ dùng khi thử nghiệm

    fb.onSnapshot(fb.query(fb.collection(fb.db, 'content'), fb.orderBy('created', 'desc')), snap => {
      items = snap.docs.map(d => ({ ...d.data(), id: d.id }));
      CLB.update({ items });
      if (view === 'manage' && dialog.open) render();
    }, e => console.warn('Không đọc được nội dung:', e.message));
    fb.onSnapshot(fb.collection(fb.db, 'slots'), snap => {
      slots = Object.fromEntries(snap.docs.map(d => [d.id, { ...d.data(), id: d.id }]));
      CLB.update({ slots: Object.fromEntries(snap.docs.map(d => [d.id, d.data().src])) });
      if (view === 'manage' && dialog.open) render();
    }, e => console.warn('Không đọc được ảnh gắn thêm:', e.message));

    fb.onAuthStateChanged(fb.auth, async u => {
      user = u;
      role = u ? await findRole(u) : null;
      fab?.remove();
      $('#adminTop span').textContent = role ? 'Quản trị' : u ? 'Tài khoản' : 'Đăng nhập';
      if (role) {
        fab = el('button', { type: 'button', className: 'btn primary fab', textContent: 'Thêm nội dung', onclick: () => { view = 'add'; $('#adminOpen').click(); } });
        document.body.append(fab);
      }
      if (dialog.open) render();
    });
    return true;
  })().catch(e => { say(`Không kết nối được Firebase: ${e.message}`); return false; });

  /** Chủ sở hữu đọc được cả danh sách admin; admin chỉ đọc được dòng của mình. Luật máy chủ quyết định. */
  async function findRole(u) {
    try { await fb.getDocs(fb.collection(fb.db, 'admins')); return 'owner'; } catch { /* không phải chủ */ }
    try { return (await fb.getDoc(fb.doc(fb.db, 'admins', u.email))).exists() ? 'admin' : null; } catch { return null; }
  }

  /* ---------- Tệp ---------- */
  /** Thu nhỏ ảnh đến khi vừa giới hạn (Firestore cho tối đa 1 MB mỗi bài). */
  async function compress(file, budget) {
    const bitmap = await createImageBitmap(file).catch(() => { throw new Error(`“${file.name}” không phải ảnh đọc được (dùng JPG, PNG hoặc WebP).`); });
    let side = fb.storage ? 2200 : 1600, quality = .86;
    for (let i = 0; i < 12; i++) {
      const k = Math.min(1, side / Math.max(bitmap.width, bitmap.height));
      const canvas = el('canvas', { width: Math.round(bitmap.width * k), height: Math.round(bitmap.height * k) });
      const g = canvas.getContext('2d');
      g.fillStyle = '#fff'; g.fillRect(0, 0, canvas.width, canvas.height);
      g.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
      const data = canvas.toDataURL('image/jpeg', quality);
      if (fb.storage || data.length <= budget) return data;
      side *= .85; quality = Math.max(.6, quality - .05);
    }
    throw new Error(`Ảnh “${file.name}” quá lớn, hãy thu nhỏ trước khi tải.`);
  }
  async function upload(blob, name, paths) {
    const ref = fb.ref(fb.storage, `uploads/${Date.now()}-${crypto.randomUUID().slice(0, 8)}-${name.replace(/[^\w.-]+/g, '_').slice(-80)}`);
    const task = fb.uploadBytesResumable(ref, blob, { contentType: blob.type });
    task.on('state_changed', s => say(`Đang tải ${name}: ${Math.round(s.bytesTransferred / s.totalBytes * 100)}%`));
    await task;
    paths.push(ref.fullPath);
    return fb.getDownloadURL(ref);
  }
  async function storeImage(file, budget, paths) {
    const data = await compress(file, budget);
    if (!fb.storage) return data;
    return upload(await (await fetch(data)).blob(), file.name.replace(/\.\w+$/, '.jpg'), paths);
  }
  const removeFiles = paths => Promise.allSettled((fb.storage ? paths || [] : []).map(p => fb.deleteObject(fb.ref(fb.storage, p))));

  /* ---------- Giao diện ---------- */
  const field = (label, control, hint) => el('label', {}, label, control, hint && el('small', { textContent: hint }));
  const input = (name, props = {}) => el('input', { name, ...props });
  const select = (name, options) => el('select', { name }, ...options.map(([value, textContent]) => el('option', { value, textContent })));
  const button = (textContent, onclick, className = '') => el('button', { type: 'button', textContent, onclick, className });

  async function run(control, work, done) {
    control.disabled = true; say('Đang xử lý…');
    try { await work(); say(done); }
    catch (e) { say(errorText(e)); }
    finally { control.disabled = false; }
  }

  async function render() {
    if (!cfg.apiKey) return body.replaceChildren(el('p', { textContent: 'Chưa gắn Firebase. Mở HUONG-DAN-FIREBASE.md rồi dán cấu hình vào firebase-config.js.' }));
    if (location.protocol === 'file:') return body.replaceChildren(el('p', { textContent: 'Đăng nhập không chạy khi mở file trực tiếp. Hãy bấm Go Live trong VS Code (dùng địa chỉ localhost) hoặc đưa web lên Hosting.' }));
    if (!(await ready)) return;
    if (!user) return body.replaceChildren(
      el('p', { textContent: 'Dành cho admin. Đăng nhập bằng tài khoản Google đã được cấp quyền để đăng bài.' }), el('br'),
      button('Đăng nhập với Google', async () => {
        say('');
        try { await fb.signInWithPopup(fb.auth, new fb.GoogleAuthProvider()); } catch (e) { say(errorText(e)); }
      }, 'btn primary'));

    const userBar = el('div', { className: 'ad-user' }, el('span', { textContent: user.email }), button('Đăng xuất', () => fb.signOut(fb.auth), 'btn'));
    if (!role) return body.replaceChildren(userBar, el('p', { textContent: 'Tài khoản này chưa được cấp quyền admin. Hãy nhờ chủ sở hữu thêm email của bạn.' }));

    const names = [['add', 'Đăng nội dung'], ['manage', 'Bài đã đăng'], ...(role === 'owner' ? [['people', 'Người quản trị']] : [])];
    const nav = el('div', { className: 'ad-tabs' }, ...names.map(([v, text]) => {
      const b = button(text, () => { view = v; say(''); render(); });
      b.setAttribute('aria-pressed', v === view);
      return b;
    }));
    const content = el('div');
    body.replaceChildren(userBar, nav, content);
    if (view === 'manage') renderManage(content);
    else if (view === 'people' && role === 'owner') renderPeople(content);
    else renderForm(content);
  }

  function renderForm(root) {
    const type = select('type', Object.entries(TYPES));
    const fields = el('div');
    const submit = el('button', { type: 'submit', className: 'btn primary', textContent: 'Đăng' });
    const form = el('form', {}, field('Loại nội dung', type), fields, submit);
    const canUpload = Boolean(window.DUNG_STORAGE);
    const images = (many, hint) => field('Ảnh', input('images', { type: 'file', accept: 'image/jpeg,image/png,image/webp', multiple: many, required: true }), hint);
    const title = () => field('Tiêu đề', input('title', { required: true, maxLength: 150 }));
    const link = (hint, required) => field('Link', input('url', { type: 'url', pattern: 'https://.*', placeholder: 'https://…', required }), hint);

    function draw() {
      const t = type.value;
      const parts = {
        'sang-tac': () => [title(), field('Tác giả', input('author', { maxLength: 80 })), field('Lớp', input('cls', { maxLength: 12 })),
          field('Chủ đề', select('topic', [...CLB.topics, 'Khác'].map(x => [x, x]))), images(true, 'Tối đa 4 trang, chọn theo đúng thứ tự.')],
        'bang-tin': () => [title(), images(false)],
        'hoat-dong': () => [title(), images(true, 'Có thể chọn nhiều ảnh cùng lúc.')],
        video: () => canUpload
          ? [field('Tệp video', input('file', { type: 'file', accept: 'video/mp4,video/webm' }), 'MP4 hoặc WebM, tối đa 200 MB.'), link('Hoặc dán link YouTube / Google Drive.')]
          : [link('Link YouTube hoặc Google Drive (đặt quyền “Ai có đường liên kết đều xem được”).', true)],
        'tai-lieu': () => [field('Phân môn', select('subject', [['van', 'Ngữ văn'], ['gdktpl', 'Giáo dục Kinh tế & Pháp luật']])), title(),
          field('Mô tả ngắn', el('textarea', { name: 'desc', maxLength: 300, rows: 2 })),
          ...(canUpload ? [field('Tệp', input('file', { type: 'file', accept: '.pdf,.doc,.docx,.ppt,.pptx' }), 'PDF, Word hoặc PowerPoint.'), link('Hoặc dán link.')] : [link('Link Google Drive của tài liệu.', true)])],
        slot: () => [field('Chọn bài', select('slot', CLB.slotList)), images(false)],
      };
      fields.replaceChildren(...parts[t]());
      fields.style.cssText = 'display:grid;gap:14px';
      submit.textContent = t === 'slot' ? 'Gắn ảnh' : 'Đăng';
    }
    type.onchange = () => { say(''); draw(); };
    draw();

    form.onsubmit = e => {
      e.preventDefault();
      const t = type.value, data = new FormData(form), paths = [];
      const text = k => (data.get(k) || '').trim();
      const files = data.getAll('images').filter(f => f.size);
      run(submit, async () => {
        try {
          if (t === 'slot') {
            const ref = fb.doc(fb.db, 'slots', text('slot'));
            const old = (await fb.getDoc(ref)).data();
            await fb.setDoc(ref, { src: await storeImage(files[0], 900000, paths), paths, by: user.email });
            await removeFiles(old?.paths);
          } else {
            const base = { type: t, title: text('title'), by: user.email };
            const add = extra => fb.addDoc(fb.collection(fb.db, 'content'), { ...base, ...extra, paths, created: fb.serverTimestamp() });
            if (t === 'hoat-dong') {
              for (const f of files) { paths.length = 0; await add({ images: [await storeImage(f, 700000, paths)] }); }
            } else if (t === 'sang-tac' || t === 'bang-tin') {
              if (files.length > 4) throw new Error('Mỗi bài tối đa 4 trang.');
              const pages = [];
              for (const f of files) pages.push(await storeImage(f, Math.floor(900000 / files.length), paths));
              await add({ images: pages, ...(t === 'sang-tac' && { author: text('author'), cls: text('cls'), topic: text('topic') }) });
            } else {
              const file = data.get('file');
              let url = text('url');
              if (file?.size) url = await upload(file, file.name, paths);
              if (!url.startsWith('https://') && !paths.length) throw new Error('Hãy chọn tệp hoặc dán link bắt đầu bằng https://');
              await add({ url, ...(t === 'tai-lieu' && { subject: text('subject'), desc: text('desc') }) });
            }
          }
        } catch (err) { await removeFiles(paths); throw err; }
        form.reset(); draw();
      }, t === 'slot' ? 'Đã gắn ảnh.' : 'Đã đăng.');
    };
    root.append(form);
  }

  function renderManage(root) {
    if (!items.length) return root.append(el('p', { textContent: 'Chưa có bài nào được đăng từ trang web. Vào “Đăng nội dung” để thêm bài đầu tiên.' }));
    root.append(...items.map(item => {
      const name = item.title || (item.type === 'video' ? item.url : 'Không tiêu đề');
      const row = el('div', { className: 'ad-row' }, el('span', {}, name, el('small', { textContent: `${TYPES[item.type] || item.type}, đăng bởi ${item.by}` })));
      const ref = fb.doc(fb.db, 'content', item.id);
      if (item.type !== 'video') row.append(button('Sửa tên', e => {
        const next = prompt('Tiêu đề mới:', item.title)?.trim();
        if (next) run(e.target, () => fb.updateDoc(ref, { title: next.slice(0, 150) }), 'Đã sửa.');
      }));
      row.append(button('Xóa', e => {
        if (confirm(`Xóa “${name}”? Không thể hoàn tác.`)) run(e.target, async () => { await fb.deleteDoc(ref); await removeFiles(item.paths); }, 'Đã xóa.');
      }));
      return row;
    }));
    const attached = Object.values(slots);
    if (attached.length) {
      root.append(el('h3', { textContent: 'Ảnh đã gắn vào bài có sẵn' }));
      root.append(...attached.map(slot => {
        const label = CLB.slotList.find(([id]) => id === slot.id)?.[1] || slot.id;
        const row = el('div', { className: 'ad-row' }, el('span', {}, label, el('small', { textContent: 'Ảnh gắn thêm' })));
        row.append(button('Gỡ ảnh', e => {
          if (confirm(`Gỡ ảnh đã gắn cho “${label}”? Bài gốc vẫn còn.`)) {
            run(e.target, async () => { await fb.deleteDoc(fb.doc(fb.db, 'slots', slot.id)); await removeFiles(slot.paths); }, 'Đã gỡ ảnh.');
          }
        }));
        return row;
      }));
    }
  }

  async function renderPeople(root) {
    const email = input('email', { type: 'email', required: true, placeholder: 'ten@gmail.com' });
    const submit = el('button', { type: 'submit', className: 'btn primary', textContent: 'Cấp quyền' });
    const list = el('div');
    const form = el('form', {}, field('Email Google được làm admin', email), submit);
    form.onsubmit = e => {
      e.preventDefault();
      const address = email.value.trim().toLowerCase();
      run(submit, async () => { await fb.setDoc(fb.doc(fb.db, 'admins', address), { added: fb.serverTimestamp() }); render(); }, `Đã cấp quyền cho ${address}.`);
    };
    root.append(el('p', { className: 'doc-status', textContent: `Chủ sở hữu: ${OWNERS.join(' · ')}. Hai tài khoản này đăng nhập được ngay, không cần cấp thêm.` }), form, list);
    try {
      const snap = await fb.getDocs(fb.collection(fb.db, 'admins'));
      list.append(...snap.docs.map(d => el('div', { className: 'ad-row' }, el('span', { textContent: d.id }), button('Gỡ quyền', e => {
        if (confirm(`Gỡ quyền admin của ${d.id}?`)) run(e.target, async () => { await fb.deleteDoc(d.ref); render(); }, 'Đã gỡ quyền.');
      }))));
    } catch (e) { say(errorText(e)); }
  }
})();
