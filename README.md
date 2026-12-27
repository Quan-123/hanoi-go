# VNQuest

Ăn gì · Đi đâu · Hẹn ai. Mở tại: https://quan-123.github.io/hanoi-go/

## Đưa quán từ Google Maps vào bảng tin (miễn phí, không cần khóa API)

- **Android:** mở app bằng Chrome → menu ⋮ → *Cài đặt ứng dụng*. Sau đó trong Google Maps, bấm *Chia sẻ* → chọn *VNQuest*.
- **iPhone:** trong Google Maps, bấm *Chia sẻ* → *Sao chép đường liên kết*. Mở VNQuest → *Thấy quán hay trên Google Maps?* → *Dán*.

Điểm đánh giá, giờ mở cửa và ảnh thật của quán xem trực tiếp trên Google Maps.

## Danh bạ quán theo khu vực

Thư mục `data/` có 52.785 quán ăn, cà phê, bar, tiệm bánh, điểm vui chơi ở toàn Hà Nội, kể cả ngoại thành, mỗi tệp một khu vực (`hk.json` là Hoàn Kiếm…). Nguồn: Overture Maps Foundation, bản 16/12/2026, giấy phép CDLA-Permissive 2.0 (phần Foursquare: Apache 2.0) và OpenStreetMap (ODbL). Quán có độ tin cậy thấp được xếp cuối. Đây không phải dữ liệu của Google.

`extra.json` (giờ mở cửa, tiện ích) và `landmarks.json` (địa danh) lấy từ OpenStreetMap, © những người đóng góp OpenStreetMap, giấy phép ODbL.

Ảnh từng quán lấy theo thứ tự: ảnh bạn tự thêm, trang Facebook của quán (khung chính thức của Facebook), ảnh mặt tiền tại địa chỉ quán (khung Google Street View). Các ảnh này không lưu trong repo.

## Gợi ý hôm nay

Dựa vào thời tiết và chất lượng không khí (Open-Meteo, CC BY 4.0, không cần khóa), mùa, giờ và ngày trong tuần. AQI trên 150 hoặc trời mưa thì chuyển sang chỗ trong nhà. Mất mạng thì gợi ý theo mùa.

## Ảnh món

- Nhập *Món chính* (ví dụ: bún chả, nem rán), app tự hiện ảnh minh họa từng món. Ảnh từ Wikimedia Commons, có ghi tác giả và giấy phép.
- Muốn có ảnh thật tại quán: mở quán → *Thêm ảnh món tại quán* (tối đa 4 ảnh mỗi quán, lưu trên máy của bạn).

## Tệp trong repo (đặt ở thư mục gốc)

| Tệp | Chức năng |
|---|---|
| `index.html` | Toàn bộ ứng dụng |
| `manifest.webmanifest`, `sw.js`, `icon-*.png`, `apple-touch-icon.png` | Cài lên màn hình chính, nhận chia sẻ từ Google Maps |
| `api/`, `lib/`, `supabase/`, `package.json` | Chỉ cần khi muốn dùng chung dữ liệu (bên dưới) |

## Dùng chung dữ liệu cho mọi người (không bắt buộc)

Trên GitHub Pages, dữ liệu chỉ lưu trên từng điện thoại. Muốn mọi người cùng thấy bảng tin:

1. Tạo dự án tại https://supabase.com, vào *SQL Editor*, chạy toàn bộ `supabase/schema.sql`.
2. Tạo dự án tại https://vercel.com từ repo này, thêm biến môi trường `SUPABASE_URL`, `SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY` rồi *Deploy*.

Không đưa `SUPABASE_SERVICE_ROLE_KEY` lên GitHub.
