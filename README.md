# Aodai web

Giao diện cửa hàng áo dài, viết bằng React 19 và Vite, dùng API của backend [Aodai](https://github.com/viett06/Aodai).

## Chạy trên máy

**1.** Chạy backend ở `http://localhost:8089` theo README của backend.

**2.** Cài thư viện và chạy web:

```bash
npm install
```

```bash
npm run dev
```

Mở `http://localhost:5173`. Backend chỉ cho phép đúng địa chỉ này gọi API (CORS), nên không đổi sang cổng khác.

Backend chạy ở địa chỉ khác thì copy `.env.example` thành `.env.local` và sửa `VITE_API_BASE_URL`.

## Các trang

| Đường dẫn | Quyền | Nội dung |
|---|---|---|
| `/` | Công khai | Trang chủ, sản phẩm mới nhất |
| `/shop` | Công khai | Tìm kiếm, lọc, sắp xếp, phân trang |
| `/products/:id` | Công khai | Chi tiết sản phẩm |
| `/login`, `/register`, `/forgot-password` | Công khai | Tài khoản, có bước nhập OTP |
| `/cart` | Đăng nhập | Giỏ hàng |
| `/checkout` | Đăng nhập | Đặt cả giỏ, hoặc mua ngay với `?productId=1&quantity=2` |
| `/orders`, `/orders/:id` | Đăng nhập | Đơn hàng: xem trạng thái, trả tiền, hủy, đặt lại. VNPay và MoMo đưa khách về đây |
| `/account` | Đăng nhập | Thông tin tài khoản |
| `/admin` | Admin | Tạo danh mục, sản phẩm; cập nhật đơn; xác nhận thanh toán |

## Cấu trúc

```
src
├── apis         gọi API, phiên đăng nhập, đọc lỗi trả về
├── components   các trang và thành phần giao diện
│   └── hooks    hook dùng chung
├── contexts     giỏ hàng, thông báo
└── utils        định dạng giá, ngày; các lựa chọn của đơn hàng
```

`apis/axiosClient.js` tự gắn access token, và tự lấy token mới khi token hết hạn.

## Giới hạn do backend chưa có API

- **Admin xem đơn của mọi khách:** trang `/admin` phải gõ mã đơn và mã thanh toán. Khách thấy hai mã này trong trang đơn hàng.
