import breadImage from "@images/serve-bread.jpg";
import teaImage from "@images/serve-tea.jpg";
import yogurtImage from "@images/serve-yogurt.jpg";
import mountainHoneyImage from "@images/mountain-honey.jpg";
import whiteHoneyImage from "@images/white-honey.jpg";

// Nội dung cố định của trang chủ. Sản phẩm và danh mục lấy từ backend

// Hai dòng mật chính của Kyrgyzstan
const HONEY_PAIR = [
  {
    name: "Mật ong trắng",
    kyrgyzName: "Ак бал",
    image: whiteHoneyImage,
    summary:
      "Màu trắng đến từ quá trình kết tinh: đường trong mật esparcet tách ra thành những hạt rất mịn.",
    facts: [
      ["Hoa", "Esparcet (sainfoin), cây hoa hồng mọc dại trên núi"],
      ["Vùng", "Cao nguyên At-Bashy, tỉnh Naryn"],
      ["Màu", "Trắng ngà"],
      ["Độ đặc", "Mềm, mịn như kem"],
      ["Vị", "Ngọt dịu"],
    ],
    action: { content: "Xem mật ong trắng", to: "/shop?keyword=mật+ong+trắng" },
  },
  {
    name: "Mật hoa núi",
    kyrgyzName: "Тоо балы",
    image: mountainHoneyImage,
    summary:
      "Ong bay qua nhiều đồng hoa dại trên sườn núi, nên màu và hương thay đổi theo từng vùng.",
    facts: [
      ["Hoa", "Nhiều loài hoa dại trên núi"],
      ["Vùng", "Suusamyr, Toktogul, Issyk-Kul"],
      ["Màu", "Đỏ hổ phách đến đỏ sẫm"],
      ["Độ đặc", "Lỏng lúc mới, đặc dần theo thời gian"],
      ["Vị", "Đậm hơn mật trắng"],
    ],
    action: { content: "Xem mật hoa núi", to: "/shop?keyword=hoa+núi" },
  },
];

// altitude: độ cao tính bằng mét
const PLACES = [
  { name: "Bishkek", altitude: 800, note: "Thủ đô" },
  { name: "Hồ Issyk-Kul", altitude: 1607, note: "Hồ không đóng băng" },
  { name: "At-Bashy", altitude: 2000, note: "Đồng hoa esparcet", isMain: true },
  { name: "Hồ Song-Kul", altitude: 3016, note: "Đồng cỏ mùa hè" },
];

const SERVINGS = [
  {
    image: breadImage,
    title: "Phết bánh, chấm boorsok",
    description:
      "Boorsok là bánh bột chiên phồng, món luôn có trên bàn tiếp khách. Mật trắng đặc nên chấm không bị chảy.",
    link: "Xem mật ong trắng",
    keyword: "mật ong trắng",
  },
  {
    image: teaImage,
    title: "Rót vào trà ấm",
    description:
      "Người Kyrgyz uống trà đen trong bát nhỏ. Mật hoa núi vị đậm nên vẫn rõ hương khi pha với trà ấm.",
    link: "Xem mật hoa núi",
    keyword: "hoa núi",
  },
  {
    image: yogurtImage,
    title: "Ăn cùng sữa chua và hạt",
    description:
      "Rưới mật lên sữa chua, thêm vài thìa hạt. Muốn nhanh hơn, dùng sẵn óc chó hoặc hạnh nhân ngâm mật.",
    link: "Xem mật ong ngâm hạt",
    keyword: "hạt cây",
  },
];

const REASONS = [
  {
    icon: "tag",
    title: "Thông tin minh bạch",
    description: "Giá, loại hoa, vùng lấy mật và số hàng còn lại hiện rõ ở từng sản phẩm.",
  },
  {
    icon: "jar",
    title: "Nhiều lựa chọn",
    description: "Mật trắng, mật hoa núi, mật ngâm hạt, phấn hoa và hộp quà.",
  },
  {
    icon: "card",
    title: "Thanh toán linh hoạt",
    description: "Trả tiền khi nhận hàng, quét mã VietQR, hoặc qua VNPay, MoMo.",
  },
  {
    icon: "box",
    title: "Chủ động với đơn hàng",
    description: "Xem trạng thái, hủy hoặc đặt lại đơn ngay trong tài khoản.",
  },
];

const QUESTIONS = [
  {
    question: "Vì sao mật ong trắng lại có màu trắng?",
    answer:
      "Mật từ hoa esparcet kết tinh thành những hạt rất nhỏ và đều. Các hạt này tán xạ ánh sáng nên hũ mật trông trắng ngà và mềm như kem. Khi hâm ấm, mật lỏng ra và chuyển sang màu vàng nhạt.",
  },
  {
    question: "Mật ong bị kết tinh có phải hàng giả không?",
    answer:
      "Không. Kết tinh là hiện tượng tự nhiên khi đường glucose trong mật tách ra thành hạt, nhất là lúc trời lạnh. Nếu thích mật lỏng, bạn ngâm hũ trong nước ấm dưới 40°C.",
  },
  {
    question: "Nên chọn mật trắng hay mật hoa núi?",
    answer:
      "Mật trắng ngọt dịu và đặc, hợp phết bánh hoặc ăn trực tiếp. Mật hoa núi đậm vị hơn, hợp pha trà và nấu ăn. Nếu muốn thử cả hai, bạn chọn hộp quà hai dòng mật.",
  },
  {
    question: "Bảo quản mật ong thế nào?",
    answer:
      "Đậy kín nắp, để nơi khô ráo, tránh nắng. Không cần cho vào tủ lạnh. Dùng thìa khô để lấy mật.",
  },
  {
    question: "Trẻ nhỏ dùng mật ong được không?",
    answer:
      "Không cho trẻ dưới 12 tháng tuổi dùng mật ong ở bất kỳ dạng nào, vì có nguy cơ ngộ độc botulinum. Trẻ từ 1 tuổi trở lên dùng được với lượng vừa phải.",
  },
  {
    question: "Có những hình thức thanh toán nào?",
    answer:
      "Bạn có thể trả tiền khi nhận hàng (COD), chuyển khoản bằng mã VietQR, hoặc thanh toán qua VNPay và MoMo.",
  },
  {
    question: "Làm sao để theo dõi đơn hàng?",
    answer:
      "Đăng nhập rồi vào mục Đơn hàng của tôi. Ở đó bạn xem được trạng thái, thanh toán tiếp, hủy đơn hoặc đặt lại đơn cũ.",
  },
];

export { HONEY_PAIR, PLACES, SERVINGS, REASONS, QUESTIONS };
