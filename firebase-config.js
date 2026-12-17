// 1) Dán cấu hình dự án Firebase của bạn vào đây
//    (Firebase Console > Project settings > Your apps > Web app > Config).
//    Đây là thông tin công khai, quyền đăng bài được bảo vệ bằng firestore.rules.
window.FIREBASE_CONFIG = {
  apiKey: 'AIzaSyB_kkz4n7A8if8Khn1X2bCw6-iutBQg70w',
  authDomain: 'clbketnoi-30b9b.firebaseapp.com',
  projectId: 'clbketnoi-30b9b',
  storageBucket: 'clbketnoi-30b9b.firebasestorage.app',
  messagingSenderId: '920805503617',
  appId: '1:920805503617:web:667d0f0f2cc262dae31380',
};

// 2) false = gói miễn phí Spark: ảnh được nén rồi lưu trong Firestore, video/tài liệu dán link.
//    true  = dự án đã nâng lên gói Blaze và bật Storage: tải thẳng ảnh, video, PDF, Word.
window.DUNG_STORAGE = false;
