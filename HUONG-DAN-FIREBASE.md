# Bật khu quản trị (làm một lần)

## 1. Trong Firebase Console, mở dự án bạn đã tạo
1. **Authentication > Sign-in method**: bật **Google**.
2. **Firestore Database > Create database**: chọn vùng `asia-southeast1`, chế độ production.
3. **Project settings > Your apps > Web (</>)**: tạo app, chép khối `firebaseConfig`.

## 2. Trong VS Code
1. Dán các giá trị vào `firebase-config.js`.
2. Hai Gmail quản trị đã được gắn trong `firestore.rules` và `storage.rules`:
   `huynhkhanh25102012yeuemvailon@gmail.com` và `mymai2311@gmail.com`.
   Cả hai là chủ sở hữu: đăng nhập được ngay và thêm admin khác trong mục Người quản trị.
   Muốn đổi, sửa đúng hai địa chỉ đó ở cả hai file (viết thường) rồi deploy lại luật.

## 3. Đưa luật và web lên (cần cài Node.js)
Mở Terminal tại thư mục dự án:

    npm install -g firebase-tools
    firebase login
    firebase use --add
    firebase deploy

Xong sẽ có địa chỉ dạng `https://ten-du-an.web.app`.
Chưa đưa lên mạng mà muốn thử: chép nội dung `firestore.rules` vào tab **Firestore > Rules** rồi Publish, bấm **Go Live**,
và mở bằng `http://localhost:5500` (không dùng 127.0.0.1, trừ khi bạn thêm nó vào Authentication > Settings > Authorized domains).

## 4. Sử dụng
Bấm nút **Đăng nhập** ở góc trên bên phải và đăng nhập bằng Gmail của bạn. Đăng nhập xong sẽ thấy các mục đăng bài.
Mục **Người quản trị** để thêm hoặc gỡ email được đăng bài. Chỉ chủ sở hữu thấy mục này.

## Miễn phí (Spark) hay trả theo dùng (Blaze)
| | Spark, `DUNG_STORAGE = false` | Blaze, `DUNG_STORAGE = true` |
|---|---|---|
| Ảnh | Tải trực tiếp, tự nén | Tải trực tiếp, nét hơn |
| Video, tài liệu | Dán link YouTube / Drive | Tải tệp trực tiếp |
| Cần thẻ thanh toán | Không | Có |

Muốn dùng Blaze: nâng gói, bấm **Storage > Get started**, đặt `DUNG_STORAGE = true`, thêm vào `firebase.json` dòng
`"storage": { "rules": "storage.rules" }` rồi chạy `firebase deploy`. Nên đặt cảnh báo ngân sách trong Google Cloud.

## Lưu ý
- Hosting miễn phí cho tải xuống 10 GB mỗi tháng. Ba video đi kèm khá nặng (hơn 20 MB);
  nếu nhiều người xem, hãy đưa chúng lên YouTube, đăng link trong khu quản trị và xóa danh sách `VIDEO` trong `script.js`.
- Bài có sẵn trong mã nguồn không xóa được từ web; chỉ bài đăng từ khu quản trị mới sửa, xóa được.
