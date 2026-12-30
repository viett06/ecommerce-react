-- Dữ liệu mẫu cho cửa hàng mật ong Kyrgyzstan: 5 danh mục, 14 sản phẩm.
-- Tên hũ, vùng hoa, giá, hãng và số lượng chỉ để xem thử: thay bằng thông tin thật trước khi mở bán.
-- Ảnh nằm ở public/images/products của web này. Đây là ảnh minh họa: thay bằng ảnh chụp sản phẩm thật.
-- Chạy lại nhiều lần không bị trùng: danh mục, sản phẩm trùng tên thì bỏ qua.
BEGIN;

INSERT INTO category (category_name, description, create_at, update_at) VALUES
  ('Mật ong trắng', 'Mật từ hoa esparcet trên cao nguyên, kết tinh thành màu trắng và mềm như kem.', now(), now()),
  ('Mật ong hoa núi', 'Mật từ nhiều loài hoa dại trên núi Thiên Sơn, màu đỏ hổ phách, vị đậm.', now(), now()),
  ('Mật ong ngâm hạt', 'Óc chó và hạnh nhân ngâm trong mật ong.', now(), now()),
  ('Phấn hoa', 'Hạt phấn hoa khô, dùng với sữa chua hoặc sinh tố.', now(), now()),
  ('Quà tặng', 'Hai dòng mật Kyrgyzstan đặt chung một hộp.', now(), now())
ON CONFLICT (category_name) DO NOTHING;

-- position: số nhỏ được coi là mới hơn, nên hiện trước
CREATE TEMP TABLE sample (
  position INT, category_name TEXT, name TEXT, brand TEXT, image TEXT, price NUMERIC, quantity INT, description TEXT
) ON COMMIT DROP;

INSERT INTO sample VALUES
  (1, 'Mật ong trắng', 'Mật ong trắng At-Bashy hũ 500g', 'Tiệm Mật Ong', 'mat-trang-500.jpg', 245000, 80,
   E'Mật từ hoa esparcet vùng At-Bashy, tỉnh Naryn, ở độ cao khoảng 2.000 m. Màu trắng ngà, mềm như kem, ngọt dịu.\nPhết bánh mì, chấm bánh hoặc ăn trực tiếp. Màu trắng là do mật kết tinh tự nhiên, không cần hâm lỏng.\nKhông dùng cho trẻ dưới 12 tháng tuổi.'),
  (2, 'Mật ong trắng', 'Mật ong trắng At-Bashy hũ 250g', 'Tiệm Mật Ong', 'mat-trang-250.jpg', 135000, 60,
   E'Hũ nhỏ để thử mật ong trắng lần đầu.\nCùng loại với hũ 500g: mật hoa esparcet, mềm như kem, ngọt dịu.\nKhông dùng cho trẻ dưới 12 tháng tuổi.'),
  (3, 'Mật ong trắng', 'Mật ong trắng At-Bashy hũ 1kg', 'Tiệm Mật Ong', 'mat-trang-1kg.jpg', 460000, 45,
   E'Hũ 1kg cho gia đình dùng hằng ngày.\nKhông dùng cho trẻ dưới 12 tháng tuổi.'),
  (4, 'Mật ong trắng', 'Mật ong trắng Naryn hũ 500g', 'Trại Ong Mẫu', 'mat-trang-naryn-500.jpg', 260000, 35,
   E'Mật ong trắng từ các đồng cỏ vùng Naryn, mềm mịn, ngọt dịu.\nKhông dùng cho trẻ dưới 12 tháng tuổi.'),
  (5, 'Mật ong trắng', 'Mật ong trắng loại phết hũ 500g', 'Tiệm Mật Ong', 'mat-trang-phet-500.jpg', 320000, 0,
   E'Mật ong trắng At-Bashy đặc mịn, hợp phết bánh mì và chấm bánh.\nMúc bằng thìa khô, không cần hâm nóng.\nKhông dùng cho trẻ dưới 12 tháng tuổi.'),
  (6, 'Mật ong hoa núi', 'Mật ong hoa núi Thiên Sơn hũ 250g', 'Tiệm Mật Ong', 'mat-nui-250.jpg', 125000, 50,
   E'Mật từ nhiều loài hoa dại trên núi, màu đỏ hổ phách, vị đậm.\nHợp pha trà, ngâm chanh gừng hoặc ướp món nướng.\nKhông dùng cho trẻ dưới 12 tháng tuổi.'),
  (7, 'Mật ong hoa núi', 'Mật ong hoa núi Thiên Sơn hũ 500g', 'Tiệm Mật Ong', 'mat-nui-500.jpg', 225000, 65,
   E'Mật từ nhiều loài hoa dại trên núi, màu đỏ hổ phách, vị đậm.\nMật lỏng lúc mới, để lâu sẽ đặc dần. Ngâm hũ trong nước ấm dưới 40°C là mật lỏng lại.\nKhông dùng cho trẻ dưới 12 tháng tuổi.'),
  (8, 'Mật ong hoa núi', 'Mật ong hoa núi Thiên Sơn hũ 1kg', 'Tiệm Mật Ong', 'mat-nui-1kg.jpg', 420000, 30,
   E'Hũ 1kg, hợp để nấu ăn và ngâm các loại quả.\nKhông dùng cho trẻ dưới 12 tháng tuổi.'),
  (9, 'Mật ong hoa núi', 'Mật ong hoa núi Issyk-Kul hũ 500g', 'Trại Ong Mẫu', 'mat-nui-issyk-kul-500.jpg', 240000, 25,
   E'Mật hoa núi từ vùng quanh hồ Issyk-Kul, màu hổ phách.\nKhông dùng cho trẻ dưới 12 tháng tuổi.'),
  (10, 'Mật ong hoa núi', 'Mật ong hoa núi Suusamyr hũ 500g', 'Trại Ong Mẫu', 'mat-nui-suusamyr-500.jpg', 250000, 20,
   E'Mật hoa núi từ thung lũng Suusamyr, màu đỏ sẫm, vị đậm.\nKhông dùng cho trẻ dưới 12 tháng tuổi.'),
  (11, 'Mật ong ngâm hạt', 'Mật ong ngâm óc chó hũ 300g', 'Tiệm Mật Ong', 'mat-oc-cho-300.jpg', 195000, 40,
   E'Nhân óc chó ngâm trong mật ong hoa núi. Ăn cùng sữa chua, phô mai hoặc làm món ăn vặt.\nCó hạt cây: người dị ứng hạt không dùng. Không dùng cho trẻ dưới 12 tháng tuổi.'),
  (12, 'Mật ong ngâm hạt', 'Mật ong trắng ngâm hạnh nhân hũ 300g', 'Tiệm Mật Ong', 'mat-hanh-nhan-300.jpg', 205000, 35,
   E'Hạnh nhân nguyên hạt trong mật ong trắng mềm mịn.\nCó hạt cây: người dị ứng hạt không dùng. Không dùng cho trẻ dưới 12 tháng tuổi.'),
  (13, 'Phấn hoa', 'Phấn hoa núi hũ 250g', 'Trại Ong Mẫu', 'phan-hoa-250.jpg', 180000, 40,
   E'Hạt phấn hoa khô, rắc lên sữa chua hoặc xay cùng sinh tố.\nNgười dị ứng phấn hoa không nên dùng.'),
  (14, 'Quà tặng', 'Hộp quà hai dòng mật 2 hũ 250g', 'Tiệm Mật Ong', 'hop-qua-hai-dong-mat.jpg', 295000, 25,
   E'Hộp quà gồm một hũ mật ong trắng và một hũ mật ong hoa núi, mỗi hũ 250g.\nHợp để tặng người muốn nếm thử cả hai dòng mật.\nKhông dùng cho trẻ dưới 12 tháng tuổi.');

WITH added AS (
  INSERT INTO products (name, description, brand, image, price, category_id, created_at, updated_at)
  SELECT s.name, s.description, s.brand, '/images/products/' || s.image, s.price, c.category_id,
         now() - s.position * interval '1 minute', now()
  FROM sample s
  JOIN category c ON c.category_name = s.category_name
  WHERE NOT EXISTS (SELECT 1 FROM products p WHERE p.name = s.name)
  RETURNING id, name
)
INSERT INTO inventory (product_id, quantity, created_at, updated_at)
SELECT added.id, s.quantity, now(), now()
FROM added
JOIN sample s ON s.name = added.name;

COMMIT;
