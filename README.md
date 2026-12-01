# FundViet - Nền tảng Gọi vốn Cộng đồng

Đồ án môn **Dự án Công nghệ thông tin** (Nhóm 2 sinh viên: Võ Phước Thịnh, Nguyễn Nhựt Thanh - GVHD: ThS. Dương H. Phước).

Hệ thống web gọi vốn cộng đồng theo cơ chế **All-or-Nothing** (chỉ ghi nhận thu tiền khi chiến dịch đạt mục tiêu lúc hết hạn, chưa đạt thì giải phóng khoản giữ chỗ).

## Các chức năng chính

- **Khách & Người ủng hộ (Backer):**
  - Tìm kiếm, lọc dự án theo thể loại và trạng thái; xem trang chi tiết dự án (câu chuyện, phần quà, chủ dự án, hỏi đáp, cập nhật, bình luận, cộng đồng).
  - Lưu dự án, theo dõi chủ dự án, nhắn tin 1-1, bình luận và báo cáo vi phạm.
  - Góp vốn theo gói quà, chọn thêm add-on hoặc ủng hộ không nhận quà qua **VNPAY Sandbox** (môi trường thử nghiệm, không phát sinh tiền thật).
  - Theo dõi dự án đã góp, trạng thái giao quà, cài đặt bảo mật 2 lớp (2FA) và nhận thông báo.
- **Chủ dự án & Cộng tác viên (Studio):**
  - Tạo chiến dịch theo từng bước (thông tin cơ bản, nội dung, phần quà, mục tiêu & lịch chạy) rồi gửi Quản trị viên duyệt.
  - Quản lý bản tin cập nhật, hỏi đáp, danh sách người ủng hộ (xuất CSV) và cập nhật tiến độ giao quà.
  - Mời Cộng tác viên (CTV) vào từng dự án cụ thể với các quyền giới hạn (trả lời bình luận, quản lý FAQ, soạn nháp bản tin).
- **Quản trị viên (Admin):**
  - Duyệt / từ chối dự án chờ duyệt, tạm gỡ hoặc khôi phục dự án vi phạm.
  - Quản lý tài khoản người dùng (khóa/mở, đặt lại 2FA, gán CTV), quản lý thể loại và xử lý báo cáo vi phạm.
  - Đối soát giao dịch VNPAY (hoàn tiền / thử lại), chạy bộ chốt chiến dịch hết hạn và xem nhật ký thao tác.
- **Hỗ trợ AI (kết hợp bộ luật tiếng Việt & DeepSeek API):**
  - Ước lượng khả năng thành công của chiến dịch, gợi ý dự án phù hợp theo danh mục/sở thích.
  - Lọc bình luận spam/tục tĩu, phân loại bình luận, gợi ý câu trả lời mẫu và tổng hợp ý kiến cộng đồng.
  - Trợ lý hỏi đáp thông tin dự án, gợi ý chỉnh sửa bản nháp cho chủ dự án và hiển thị tín hiệu rủi ro hỗ trợ Admin.

## Công nghệ sử dụng

- **Frontend (`frontend/`):** Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, Recharts.
- **Backend (`backend/`):** Node.js, Express 5, TypeScript, JWT + 2FA TOTP, Nodemailer (Gmail SMTP), Cloudinary.
- **Cơ sở dữ liệu:** PostgreSQL (Supabase), kèm chế độ SQLite cô lập riêng khi chạy bộ test tự động.
- **Thanh toán & AI:** VNPAY Sandbox, DeepSeek API (tự chuyển về bộ luật dự phòng nếu chưa cấu hình API key).

## Cài đặt và chạy thử ở local

Yêu cầu **Node.js >= 22** và **pnpm** (`corepack enable`).

1. Cài đặt thư viện:
   ```powershell
   corepack pnpm install
   ```

2. Tạo file biến môi trường:
   - Copy `backend/.env.example` thành `backend/.env` rồi điền `DATABASE_URL` (Supabase Postgres), `JWT_SECRET`, `JWT_REFRESH_SECRET`. Các biến `CLOUDINARY_*`, `SMTP_*`, `DEEPSEEK_API_KEY` là tùy chọn.
   - Copy `frontend/.env.example` thành `frontend/.env.local`.

3. Chạy cả Backend (cổng `4000`) và Frontend (cổng `3000`):
   ```powershell
   corepack pnpm dev
   ```

4. Kiểm tra kiểu dữ liệu, lint, test API và build:
   ```powershell
   corepack pnpm type-check
   corepack pnpm lint
   corepack pnpm test:backend
   corepack pnpm build
   ```

## Tài khoản mẫu để kiểm thử

| Vai trò | Email | Mật khẩu |
| --- | --- | --- |
| Quản trị viên (Admin) | `phuocthinh2248@gmail.com` | `phuocthinh2248@Abc` |
| Chủ dự án (Creator) | `nguyennhutthanh813@gmail.com` | `nguyennhutthanh813@Abc` |
| Cộng tác viên (CTV) | `ctv000001@gmail.com` | `ctv000001@Abc` |
| Người ủng hộ (Backer) | `user000001@gmail.com` | `user000001@Abc` |

## Ghi chú phạm vi

- Ứng dụng làm ở dạng Web Responsive, không làm ứng dụng di động riêng.
- Thanh toán VNPAY chạy ở chế độ sandbox mô phỏng giữ chỗ, không thu tiền thật và chỉ hỗ trợ địa chỉ giao hàng trong Việt Nam.
- Các tính năng AI dừng ở mức gợi ý và hỗ trợ lọc nhanh; chủ dự án và quản trị viên là người xem lại và quyết định cuối cùng.
