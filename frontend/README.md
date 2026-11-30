# FundViet Frontend

Giao diện web xây dựng bằng Next.js 16 (App Router), React 19 và Tailwind CSS 4, kết nối API tới thư mục `backend/`.

## Các lệnh thường dùng

Chạy từ thư mục gốc của repo:

```powershell
corepack pnpm dev          # Chạy song song backend (4000) và frontend (3000)
corepack pnpm type-check   # Kiểm tra kiểu TypeScript
corepack pnpm lint         # Chạy ESLint
corepack pnpm build        # Build bản production
```

## Các nhóm trang chính

- **Công khai:** `/`, `/explore`, `/p/[slug]`, `/u/[username]`
- **Xác thực:** `/login`, `/register`, `/forgot-password`
- **Góp vốn & VNPAY Sandbox:** `/p/[slug]/back`, `/vnpay/checkout`, `/vnpay/return`
- **Cá nhân (`/me/*`):** tổng quan, dự án đã góp, đã lưu, gợi ý, đang theo dõi, nhắn tin 1-1, hoạt động, thông báo, cài đặt & 2FA
- **Studio (`/studio/*`):** tạo chiến dịch, quản lý nội dung, phần quà, bản tin, hỏi đáp, hộp thư bình luận, người ủng hộ, giao quà, nhóm CTV
- **Quản trị (`/admin/*`):** tổng quan, duyệt dự án, quản lý dự án, người dùng, báo cáo vi phạm, giao dịch VNPAY, thể loại, bộ chốt lịch, nhật ký
