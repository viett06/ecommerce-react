import storageImage from "@images/serve-yogurt.jpg";
import esparcetImage from "@images/esparcet.jpg";
import mountainHoneyImage from "@images/mountain-honey.jpg";
import yurtImage from "@images/yurt.jpg";

// Bài viết nằm ngay trong web vì backend chưa có API bài viết. slug là phần cuối của đường dẫn
const ARTICLES = [
  {
    slug: "mat-ong-trang-kyrgyzstan",
    tag: "Vùng mật",
    image: esparcetImage,
    title: "Mật ong trắng At-Bashy: từ đồng hoa đến hũ mật",
    excerpt:
      "Vì sao một vùng cao nguyên ở tỉnh Naryn lại nổi tiếng với loại mật trắng như kem.",
    sections: [
      {
        heading: "Vùng hoa ở độ cao 2.000 m",
        paragraphs: [
          "At-Bashy nằm trên cao nguyên thuộc tỉnh Naryn, giữa các dãy núi Thiên Sơn. Trên đồng cỏ ở đây mọc nhiều esparcet, còn gọi là sainfoin, một loài cây họ đậu có chùm hoa màu hồng.",
          "Người dân trong vùng coi mật từ hoa esparcet là loại mật ngon nhất.",
        ],
      },
      {
        heading: "Vì sao mật có màu trắng",
        paragraphs: [
          "Mật mới quay ra vẫn lỏng và có màu vàng nhạt. Sau khi được hâm nhẹ khoảng 40°C và lọc, mật kết tinh thành những hạt rất mịn, nên chuyển sang màu trắng và mềm như kem.",
          "Màu trắng đến từ quá trình kết tinh, không phải do pha thêm đường hay sữa.",
        ],
      },
      {
        heading: "Mật hoa núi khác thế nào",
        paragraphs: [
          "Kyrgyzstan có hai dòng mật chính. Ngoài mật trắng, mật hoa núi được lấy từ nhiều loài hoa dại, có màu đỏ hổ phách đến đỏ sẫm và vị đậm hơn.",
        ],
      },
    ],
  },
  {
    slug: "hoa-van-shyrdak",
    tag: "Văn hóa",
    image: yurtImage,
    title: "Hoa văn trên thảm và lều Kyrgyz kể chuyện gì?",
    excerpt:
      "Thảm nỉ shyrdak được cắt từ hai lớp màu chồng lên nhau. Hoa văn sừng cừu là lời chúc sung túc.",
    sections: [
      {
        heading: "Hai lớp nỉ, một nhát cắt",
        paragraphs: [
          "Người thợ chồng hai tấm nỉ khác màu lên nhau, vẽ hoa văn bằng phấn rồi cắt cả hai lớp cùng lúc. Phần cắt ra của tấm này ghép vừa khít vào tấm kia, nên luôn có hai tấm thảm cùng hoa văn nhưng đảo màu.",
          "Các mảnh được khâu tay với nhau. Một tấm shyrdak tốt có thể dùng qua nhiều thế hệ.",
          "Năm 2012, UNESCO ghi nghệ thuật làm thảm ala-kiyiz và shyrdak vào danh sách di sản văn hóa phi vật thể cần được bảo vệ khẩn cấp.",
        ],
      },
      {
        heading: "Sừng cừu: kochkor muiuz",
        paragraphs: [
          "Những đường cuộn trên thảm, giống dải viền của chiếc lều trong ảnh, thường mô phỏng sừng cừu đực. Người Kyrgyz thường hiểu hoa văn này là lời chúc sung túc và may mắn.",
        ],
      },
      {
        heading: "Vòng tròn tunduk",
        paragraphs: [
          "Biểu tượng của cửa hàng là tunduk, vành gỗ trên đỉnh lều yurt, nơi ánh sáng đi vào và khói bếp đi ra. Với người Kyrgyz, tunduk tượng trưng cho mái nhà và gia đình.",
        ],
      },
    ],
  },
  {
    slug: "mat-ong-ket-tinh",
    tag: "Kiến thức",
    image: mountainHoneyImage,
    title: "Vì sao mật ong bị kết tinh và cách làm lỏng lại",
    excerpt:
      "Mật ong đóng hạt dưới đáy hũ không có nghĩa là hàng giả. Đây là lý do và cách xử lý.",
    sections: [
      {
        heading: "Kết tinh là hiện tượng tự nhiên",
        paragraphs: [
          "Mật ong chủ yếu gồm hai loại đường là fructose và glucose, cùng một ít nước. Glucose khó tan hơn, nên theo thời gian nó tách ra thành những hạt nhỏ li ti. Mật đục dần rồi đặc lại, thường bắt đầu từ đáy hũ.",
          "Mật ong trắng là mật đã kết tinh sẵn thành hạt rất mịn. Mật hoa núi lúc mới thì lỏng, sau một thời gian cũng sẽ đặc lại.",
        ],
      },
      {
        heading: "Nhiệt độ ảnh hưởng thế nào",
        paragraphs: [
          "Mật kết tinh nhanh nhất ở khoảng 10–15°C. Vì vậy mật hay đóng hạt vào mùa đông, hoặc khi để trong ngăn mát tủ lạnh.",
        ],
      },
      {
        heading: "Cách làm mật lỏng lại",
        paragraphs: [
          "Đặt cả hũ vào nước ấm dưới 40°C, thỉnh thoảng khuấy nhẹ cho đến khi hạt tan hết. Không đun trực tiếp và không dùng nước sôi, vì nhiệt cao làm mật sẫm màu và mất hương.",
          "Riêng mật trắng nên để nguyên. Hâm lên thì mật mất độ mịn và màu trắng đặc trưng.",
        ],
      },
    ],
  },
  {
    slug: "bao-quan-mat-ong",
    tag: "Mẹo sử dụng",
    image: storageImage,
    title: "Bảo quản mật ong đúng cách và những ai cần lưu ý",
    excerpt:
      "Mật ong để được rất lâu nếu đậy kín và giữ khô. Có một nhóm tuyệt đối không nên dùng.",
    sections: [
      {
        heading: "Để ở đâu",
        paragraphs: [
          "Để mật ở nhiệt độ phòng, nơi khô ráo, tránh nắng và xa bếp. Hũ thủy tinh có nắp kín là tốt nhất. Mật trắng có thể mềm ra vào ngày nóng, bạn chỉ cần chuyển hũ sang chỗ mát hơn.",
        ],
      },
      {
        heading: "Giữ mật luôn khô",
        paragraphs: [
          "Mật ong hút ẩm từ không khí. Khi lẫn nước, mật loãng ra và dễ lên men, có mùi chua. Vì vậy hãy dùng thìa khô và đậy nắp ngay sau khi lấy.",
        ],
      },
      {
        heading: "Ai không nên dùng",
        paragraphs: [
          "Tuyệt đối không cho trẻ dưới 12 tháng tuổi dùng mật ong, kể cả khi đã nấu chín hay pha loãng. Mật có thể chứa bào tử vi khuẩn gây ngộ độc botulinum ở trẻ sơ sinh.",
          "Người bị tiểu đường nên hỏi bác sĩ trước, vì mật ong vẫn là đường. Người dị ứng phấn hoa hoặc sản phẩm từ ong cũng cần thận trọng.",
        ],
      },
    ],
  },
];

export default ARTICLES;
