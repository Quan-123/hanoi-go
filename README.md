# VNQuest – Hướng dẫn cài đặt đầy đủ

## Thư mục gồm
| Tệp | Chức năng |
|---|---|
| `index.html` | Toàn bộ ứng dụng |
| `api/places.js` | Lấy quán thật từ Google Places (tải dần theo trang, chỉ quán ≥ 3,0 sao) |
| `api/photo.js` | Lấy ảnh thật của quán từ Google |
| `api/post.js` | Nhận bài đăng, nhận xét, quán tự thêm → kiểm duyệt → lưu |
| `api/config.js` | Cấu hình công khai cho ứng dụng |
| `lib/moderation.js` | Bộ lọc nội dung: chỉ cho phép chủ đề ăn uống, đi chơi |
| `supabase/schema.sql` | Cơ sở dữ liệu dùng chung (bài viết, nhận xét, quán, lượt thích, báo cáo) |
| `manifest.webmanifest`, `sw.js`, `icon-*.png` | Cài lên màn hình chính điện thoại |

## Ba chế độ chạy
1. **Chỉ GitHub Pages:** dùng được ngay, dữ liệu lưu trên từng điện thoại, nút tìm kiếm mở Google Maps.
2. **Vercel + khóa Google:** thêm danh sách toàn bộ quán ăn, đồ uống, vui chơi, workshop từ Google Maps, ảnh thật, số sao.
3. **Vercel + khóa Google + Supabase:** thêm mạng xã hội chung – mọi người cùng xem bảng tin, đăng bài, nhận xét, chia sẻ quán tự thêm.

## Bước 1 – Khóa Google Maps
1. https://console.cloud.google.com → tạo dự án → bật thanh toán.
2. Bật **Places API (New)**, tạo API key, chỉ cho phép Places API (New).
3. Đặt hạn mức (quota) theo ngày. Mỗi lần tải một trang 20 quán là một lượt gọi tính phí.

## Bước 2 – Supabase (cơ sở dữ liệu chung, có gói miễn phí)
1. https://supabase.com → New project.
2. Vào **SQL Editor**, dán toàn bộ `supabase/schema.sql`, bấm Run.
3. Vào **Authentication → Providers**: bật **Email** (miễn phí). Muốn đăng nhập bằng số điện thoại: bật **Phone** và kết nối nhà cung cấp SMS (Twilio, Vonage…, có tính phí).
4. Vào **Project Settings → API**, ghi lại: Project URL, `anon` key, `service_role` key (giữ bí mật).

## Bước 3 – Vercel
1. https://vercel.com → đăng nhập bằng GitHub → Add New → Project → chọn repo `hanoi-go`.
2. Environment Variables:
   - `GOOGLE_MAPS_API_KEY` = khóa Google
   - `SUPABASE_URL` = Project URL
   - `SUPABASE_ANON_KEY` = anon key
   - `SUPABASE_SERVICE_ROLE_KEY` = service_role key
   - `ANTHROPIC_API_KEY` (không bắt buộc) = bật kiểm duyệt bằng AI, chính xác hơn bộ lọc từ khóa
3. Deploy. Dùng đường dẫn Vercel trên điện thoại → “Thêm vào màn hình chính”.

## Cơ chế kiểm duyệt cộng đồng
- Mọi bài đăng, nhận xét, quán tự thêm đều đi qua máy chủ; người dùng không ghi thẳng vào cơ sở dữ liệu.
- Bài không liên quan ăn uống / đi chơi bị từ chối ngay, không được đăng. 3 lần vi phạm → khóa đăng bài.
- Nội dung cờ bạc, ma túy, tình dục, lừa đảo, vũ khí… → khóa tài khoản ngay.
- Chỉ cho chèn liên kết Google Maps và mạng xã hội. Bài bị 5 người báo cáo tự ẩn.

## Lưu ý pháp lý (theo hồ sơ sản phẩm)
- Vận hành mạng xã hội công khai tại Việt Nam cần thủ tục cấp phép theo NĐ 147/2024, tên miền `.vn` và máy chủ đặt tại Việt Nam. Vercel và Supabase phù hợp cho giai đoạn thử nghiệm nội bộ.
- Không thu thập ảnh CCCD. Lịch hẹn, chia tiền, tài khoản ngân hàng chỉ lưu trên điện thoại người dùng.
