# Bộ đàm online (ứng dụng web)

Thư mục này là toàn bộ trang, đưa lên GitHub Pages là chạy.

## Các file
- index.html: giao diện và cách nối máy
- sw.js: service worker, cho phép mở giao diện khi mất mạng
- manifest.webmanifest: thông tin để cài thành ứng dụng
- icon-180.png, icon-192.png, icon-512.png: biểu tượng

## Đưa lên GitHub
1. Tạo repository mới, ví dụ bo-dam (chọn Public).
2. Add file → Upload files, kéo tất cả file trong thư mục này vào, rồi Commit changes.
3. Settings → Pages → Deploy from a branch → main / (root) → Save.
4. Mở https://<tên-tài-khoản>.github.io/bo-dam/ trên điện thoại.

## Cài thành ứng dụng
- Android (Chrome): bấm nút "Cài bộ đàm vào máy", hoặc menu ⋮ → Cài ứng dụng.
- iPhone (Safari): bấm Chia sẻ → Thêm vào Màn hình chính.
- PC (Chrome, Edge): bấm biểu tượng cài ở thanh địa chỉ.

## Nối máy khác nhà mạng
Cả hai máy cần có internet và cùng số phòng. Trong CÀI ĐẶT, mục TRẠNG THÁI cho biết:
- TRỰC TIẾP: hai máy nối thẳng với nhau.
- TRUNG GIAN: đi qua máy trung gian TURN. Vẫn nghe được nhưng có thể trễ hơn.

Nếu thường xuyên ở trạng thái TRUNG GIAN hoặc không nối được, hãy đăng ký TURN riêng rồi thêm vào mảng ICE trong index.html.
