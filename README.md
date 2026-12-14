# VNQuest – Hướng dẫn đưa lên điện thoại

## Thư mục gồm
- `index.html` – toàn bộ ứng dụng (giao diện + xử lý).
- `api/places.js` – tìm địa điểm thật qua Google Places API (New), chỉ trả về địa điểm từ 3,0 sao.
- `api/photo.js` – lấy ảnh thật của địa điểm từ Google (không lưu ảnh, không lộ khóa API).
- `manifest.webmanifest`, `sw.js`, các file `icon-*.png` – cho phép cài lên màn hình chính như ứng dụng.

Không có khóa Google, ứng dụng vẫn chạy: nút tìm kiếm sẽ mở Google Maps, phần ảnh hiển thị hình minh họa.

## Bước 1 – Tạo khóa Google Maps
1. Vào https://console.cloud.google.com, tạo dự án mới, bật thanh toán (Google tính phí theo lượt gọi).
2. Vào “APIs & Services” → “Library”, bật **Places API (New)**.
3. Vào “Credentials” → “Create credentials” → “API key”. Trong phần hạn chế, chỉ cho phép **Places API (New)**.
4. Nên đặt hạn mức (quota) theo ngày để kiểm soát chi phí.

## Bước 2 – Đưa lên Vercel (miễn phí cho cá nhân)
1. Tạo tài khoản https://vercel.com (đăng nhập bằng GitHub).
2. Tải thư mục này lên một kho GitHub mới, sau đó trên Vercel chọn “Add New → Project” và chọn kho đó.
3. Trước khi bấm Deploy, mở “Environment Variables”, thêm:
   - Name: `GOOGLE_MAPS_API_KEY`
   - Value: khóa ở Bước 1
4. Bấm Deploy. Vercel cấp đường dẫn dạng `https://ten-du-an.vercel.app`.

Cách nhanh không cần GitHub: cài Node.js, mở cửa sổ lệnh trong thư mục này và chạy `npx vercel`, sau đó thêm biến môi trường trong trang quản lý Vercel và chạy `npx vercel --prod`.

## Bước 3 – Cài lên điện thoại
- **iPhone (Safari):** mở đường dẫn → nút Chia sẻ → “Thêm vào MH chính”.
- **Android (Chrome):** mở đường dẫn → menu ⋮ → “Cài đặt ứng dụng” hoặc “Thêm vào màn hình chính”.

## Lưu ý
- Dữ liệu (nhóm chia tiền, lịch hẹn, nhận xét) lưu trên trình duyệt của từng điện thoại. Dùng mục Tài khoản → Sao lưu để chuyển máy.
- Mã VietQR tạo theo chuẩn NAPAS; hãy quét thử và chuyển khoản số tiền nhỏ trước khi dùng thật.
- Theo định hướng pháp lý trong hồ sơ sản phẩm, khi vận hành chính thức có thu phí hoặc mạng xã hội cần tên miền `.vn` và máy chủ đặt tại Việt Nam; Vercel phù hợp cho giai đoạn thử nghiệm.
