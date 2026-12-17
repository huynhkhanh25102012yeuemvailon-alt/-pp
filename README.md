# CLB Kết Nối – Website trưng bày sản phẩm số

## Mở dự án
1. Giải nén file zip, trong VS Code chọn **File > Open Folder** và chọn thư mục `clb-ket-noi`.
2. Cài tiện ích **Live Server** (VS Code sẽ gợi ý), rồi bấm **Go Live**.
   Bạn cũng có thể nhấp đúp `index.html` để xem, nhưng video YouTube chỉ phát ngay trong trang khi chạy bằng Live Server hoặc đã đưa lên mạng.

## Ghép ảnh
Logo và favicon đã gắn sẵn. Gói này **chưa có ảnh bảng tin, bài sáng tác và ảnh hoạt động**. Chọn một trong hai cách:

**Tự động (cần Python):**

    python tools/nhap_anh.py "CLB_KET_NOI_Yeu_Cau_Website.docx"

Ảnh được lấy theo thứ tự xuất hiện trong tài liệu, nên hãy lướt lại trang web để kiểm tra đúng bài.

**Thủ công:** chép ảnh vào `assets/images/` với đúng tên bên dưới (đuôi .jpg, .jpeg, .png hoặc .webp), rồi tải lại trang.

| Tên file | Nội dung |
|---|---|
| bang-tin-01 | Mã QR kết nối CLB |
| bang-tin-02 | Bảng tin “Bài ca không quên” |
| bang-tin-03 | Góc đọc và suy ngẫm, góc thơ, góc giao lưu |
| bang-tin-04 | Kỷ niệm 50 năm Giải phóng miền Nam |
| bang-tin-05 | Chủ đề 30/4 |
| bang-tin-06 | Tôn vinh tác giả, tác phẩm |
| hoat-dong-01 | Thành viên CLB bên bảng tin |
| hoat-dong-02 đến 05 | Ảnh hoạt động thêm sau |

| Tên file | Tác phẩm | Tác giả |
|---|---|---|
| sang-tac-01 | Màu xanh chiến sĩ | Phạm Ngọc Minh Khuê (12A1) |
| sang-tac-02 | Tiếp bước cha anh | Phạm Trần Phương Uyên (10A1) |
| sang-tac-03 | Thiên anh hùng ca | Nguyễn Quang Minh (12A2) |
| sang-tac-04 | Xin hát mãi về anh | Đinh Thị Bích Hà (11A10) |
| sang-tac-05 | Khúc quân hành trong tim | Bùi Gia Huy (11A1) |
| sang-tac-06 | Vang mãi khúc quân hành | Nhã Phương (11A1) |
| sang-tac-07 | Ươm mùa hoa nắng | Thùy Linh (12A1) |
| sang-tac-08 | Người dệt ước mơ | Như Nhã (11A2) |
| sang-tac-09 | Người ươm nắng (trang 1) | Bùi Phạm Duy Khang (12A9) |
| sang-tac-10 | Người ươm nắng (trang 2) | Bùi Phạm Duy Khang (12A9) |
| sang-tac-11 | Người ươm nắng (trang 3) | Bùi Phạm Duy Khang (12A9) |
| sang-tac-12 | Mùa gieo hạt (trang 1) | Nguyễn Bảo Thi (12A9) |
| sang-tac-13 | Mùa gieo hạt (trang 2) | Nguyễn Bảo Thi (12A9) |
| sang-tac-14 | Người gieo hạt mầm | Nguyễn Quang Minh (12A2) |
| sang-tac-15 | Nắng trong trang | Phan Lê Yến Nhi (12A2) |
| sang-tac-16 | Hoa nắng sân trường | Phạm Đình Đình (12A1) |
| sang-tac-17 | Gửi những nhành hoa tháng Mười | Nguyễn Ngọc Quỳnh Anh (11A2) |
| sang-tac-18 | Sắc thu áo trắng | Bùi Gia Huy (11A1) |
| sang-tac-19 | Tản văn mùa thu & thanh xuân | Kim Loan (11A10) |
| sang-tac-20 | Mùa thu những điều chưa kịp nói | chưa ghi tên |
| sang-tac-21 | Bóng mẹ | Phạm Trần Phương Uyên (10A1) |
| sang-tac-22 | Lòng mẹ | Nguyễn Quang Minh (12A2) |
| sang-tac-23 | Tà áo trắng tháng 10 | Nguyễn Lưu Bảo Hân (11A8) |
| sang-tac-24 | Chút tình thu gửi mẹ, gửi bà | Đặng Thị Kim Phượng (11A6) |
| sang-tac-25 | Vệt nắng của cô | Đinh Nữ Thùy Linh (12A1) |

## Khu quản trị
Xem `HUONG-DAN-FIREBASE.md`.

## Thêm tài liệu
Mở `script.js`, phần đầu file: dán link vào `link: ''` trong `TAI_LIEU`. Ba video nằm trong `assets/videos/`.

## Cần kiểm tra trước khi công bố
- “Mùa thu những điều chưa kịp nói” chưa có tên tác giả trong tài liệu.
- “Thùy Linh (12A1)” và “Đinh Nữ Thùy Linh (12A1)” đang được tính là hai tác giả. Nếu là một người, sửa tên trong `SANG_TAC`.
- Chủ đề dùng cho bộ lọc được xếp theo tên bài, chưa theo nội dung.
- Mô tả các thẻ tài liệu là nội dung mẫu.
