# FundViet - Nền tảng Gọi vốn Cộng đồng

Đồ án môn Dự án Công nghệ thông tin (Võ Phước Thịnh, Nguyễn Nhựt Thanh - GVHD: ThS. Dương H. Phước).

Hệ thống web gọi vốn cộng đồng theo cơ chế All-or-Nothing, gồm 4 vai trò đăng nhập (Admin, Chủ dự án, Cộng tác viên, Người ủng hộ) và mô phỏng thanh toán qua VNPAY Sandbox.

## Công nghệ sử dụng

- Frontend: Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS
- Backend: Node.js, Express, TypeScript, JWT + 2FA TOTP, Nodemailer
- Database: PostgreSQL (Supabase), lưu ảnh trên Cloudinary

## Cài đặt & chạy local

1. Chạy `corepack pnpm install`
2. Copy `backend/.env.example` thành `backend/.env` và `frontend/.env.example` thành `frontend/.env.local`
3. Chạy `corepack pnpm dev` (Backend cổng 4000, Frontend cổng 3000)

## Đang tiếp tục hoàn thiện

- Tích hợp mô-đun AI hỗ trợ lọc bình luận, hỏi đáp và đánh giá dự án
- Rà soát lại giao diện responsive và kiểm thử 4 vai trò
