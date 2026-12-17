// 1) Dán cấu hình dự án Firebase của bạn vào đây
//    (Firebase Console > Project settings > Your apps > Web app > Config).
//    Đây là thông tin công khai, quyền đăng bài được bảo vệ bằng firestore.rules.
window.FIREBASE_CONFIG = {
  apiKey: '',
  authDomain: '',
  projectId: '',
  storageBucket: '',
  appId: '',
};

// 2) false = gói miễn phí Spark: ảnh được nén rồi lưu trong Firestore, video/tài liệu dán link.
//    true  = dự án đã nâng lên gói Blaze và bật Storage: tải thẳng ảnh, video, PDF, Word.
window.DUNG_STORAGE = false;
