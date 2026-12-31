# Web bán mật ong

Giao diện cửa hàng mật ong Kyrgyzstan, viết bằng React 19 và Vite, dùng API của backend [Aodai](https://github.com/viett06/Aodai).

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

## Dữ liệu mẫu

Database mới chưa có sản phẩm nào. `seed/mat-ong.sql` thêm 5 danh mục và 14 sản phẩm để xem thử:

```bash
docker exec -i aodai-db psql -U postgres -d aodai_db < seed/mat-ong.sql
```

## Sửa nội dung

| Muốn đổi | Sửa ở |
|---|---|
| Tên cửa hàng, cam kết ở đầu trang, hotline, Zalo, email | `src/config/site.js` (tên đang là mẫu) |
| Màu sắc, font tiêu đề | `src/assets/styles/_variables.module.scss` |
| Chữ trên banner | `src/components/Banner/constants.js` |
| Nhãn trên ảnh sản phẩm ("Quà tặng", "Sắp hết"...) | `src/components/ProductItem/constants.js` |
| Hai dòng mật, độ cao các vùng, bàn trà, câu hỏi thường gặp | `src/components/HomePage/constants.js` |
| Bài viết cẩm nang | `src/components/Articles/articles.js` |
| Phí giao hàng, mức miễn phí | `SHIPPING_*` trong `.env` của backend |

Danh mục và sản phẩm lấy từ backend. Danh mục tạo trước đứng trước trên menu; hai danh mục đầu tiên có sản phẩm được trưng bày ở trang chủ.

## Phong cách Kyrgyzstan

- **Màu** (`src/assets/styles/_variables.module.scss`): kem sáp ong, hổ phách, nâu gỗ óc chó, điểm đỏ thiên thảo của Kyrgyzstan.
- **Ảnh** là chính, không vẽ hoa văn. Ảnh nền của banner trôi chậm; máy bật chế độ giảm chuyển động thì ảnh đứng yên.
- **Font tiêu đề**: Philosopher, có đủ chữ Việt và chữ Kyrgyz.

### Nguồn ảnh

Ảnh gốc lấy từ [Unsplash](https://unsplash.com/license), được dùng cho mục đích thương mại, không bắt buộc ghi nguồn. Ảnh phong cảnh dùng trên web, trừ ảnh hoa esparcet, chụp ở Kyrgyzstan.

**Nhãn trên hũ và màu trắng của mật là phần ghép thêm để minh họa. Hãy thay `public/images/products` bằng ảnh chụp sản phẩm thật trước khi bán.** Banner dùng bản đã tách nền của `mat-trang-500`, `mat-nui-500` và `hop-qua-hai-dong-mat`, nằm ở `src/assets/images/jar-*.webp`, nên phải thay cả ba file này.

| Ảnh | Người chụp (mã ảnh Unsplash) |
| --- | --- |
| `song-kul` | Daniele Nabissi (`NDcjI_x2tZ0`) |
| `altyn-arashan` | Denis Volkov (`A3A6iUa45-E`) |
| `yurt` | Nizar F (`O9idohz-1JE`) |
| `horses` | Isakov Eldiiar (`OXQ3H7QEvN0`) |
| `esparcet` | Wolfgang Hasselmann (`mSIHn9tknTc`) |
| `honeycomb` | Ante Hamersmit (`gi1f13S1-64`) |
| `mountain-honey`, hũ `mat-nui-1kg`, `mat-nui-suusamyr-500` | Art Rachen (`Asj5DFw8UAw`) |
| `white-honey`, `mat-trang-phet-500` | micheile henderson (`Vbh_QxgiHEw`) |
| `serve-bread` | micheile henderson (`lwiHr2JcY94`) |
| `serve-tea` | Madeline Liu (`EE9Qs3p16Ng`) |
| `serve-yogurt` và các hũ phủ vải | Jana Ohajdova (`rgo4JojVuLA`) |
| `mat-nui-500` | Anita Austvika (`JwTJ4t4aKPc`) |
| `mat-oc-cho-300` | Karyna Panchenko (`-yHK9VNwZLg`) |
| `phan-hoa-250` | engin akyurt (`oRIelov07TQ`) |

## Các trang

| Đường dẫn | Quyền | Nội dung |
|---|---|---|
| `/` | Công khai | Trang chủ: hoạt cảnh, danh mục, sản phẩm nổi bật, hai dòng mật, đường lên đồng hoa, câu hỏi thường gặp |
| `/shop` | Công khai | Tìm kiếm, lọc, sắp xếp, phân trang |
| `/products/:id` | Công khai | Chi tiết sản phẩm |
| `/cam-nang`, `/cam-nang/:slug` | Công khai | Bài viết về mật ong và văn hóa Kyrgyz |
| `/login`, `/register`, `/forgot-password` | Công khai | Tài khoản, có bước nhập OTP |
| `/cart` | Đăng nhập | Giỏ hàng |
| `/checkout` | Đăng nhập | Chọn cách giao, cách trả tiền. Đặt cả giỏ, hoặc mua ngay với `?productId=1&quantity=2` |
| `/orders`, `/orders/:id` | Đăng nhập | Đơn hàng: xem trạng thái, mã vận đơn, trả tiền, hủy, đặt lại. VNPay và MoMo đưa khách về đây |
| `/account` | Đăng nhập | Xem và sửa thông tin tài khoản |
| `/admin/orders`, `/admin/orders/:orderId` | Admin | Tìm và lọc đơn của mọi khách; đổi trạng thái, nhập mã vận đơn, xác nhận đã nhận tiền |
| `/admin/products` | Admin | Tạo danh mục; tạo, sửa, xóa sản phẩm |

## Cấu trúc

```
src
├── apis         gọi API, phiên đăng nhập, đọc lỗi trả về
├── components   các trang và thành phần giao diện
│   └── hooks    hook dùng chung
├── config       thông tin cửa hàng
├── contexts     giỏ hàng, thông báo
└── utils        định dạng giá, ngày; các lựa chọn của đơn hàng
```

`apis/axiosClient.js` tự gắn access token, và tự lấy token mới khi token hết hạn.

## Giới hạn do backend chưa có API

- **Danh mục:** tạo được nhưng chưa sửa, xóa được.
- **Đánh giá sản phẩm:** chưa có.
- **Phí giao hàng:** tính theo tiền hàng, chưa theo tỉnh thành.
