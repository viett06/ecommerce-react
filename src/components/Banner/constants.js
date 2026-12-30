import arashanImage from "@images/altyn-arashan.jpg";
import songKulImage from "@images/song-kul.jpg";
import yurtImage from "@images/yurt.jpg";

// background: ảnh nền chụp ở Kyrgyzstan, place: nơi chụp. product: ảnh đặt bên phải chữ
const SLIDES = [
  {
    background: songKulImage,
    place: "Hồ Song-Kul, Kyrgyzstan",
    product: "/images/products/mat-trang-500.jpg",
    tab: { title: "Mật ong trắng", description: "Cao nguyên At-Bashy" },
    eyebrow: "Ак бал · At-Bashy, cao 2.000 m",
    title: "Mật ong trắng từ thảo nguyên Kyrgyzstan",
    description:
      "Ong lấy mật từ hoa esparcet hồng trên núi Thiên Sơn. Mật kết tinh thành màu trắng, mềm như kem và ngọt dịu.",
    action: { content: "Xem mật ong trắng", to: "/shop?keyword=mật+ong+trắng" },
    link: { content: "Vì sao mật có màu trắng?", to: "/#hai-dong-mat" },
  },
  {
    background: arashanImage,
    place: "Thung lũng Altyn-Arashan, Kyrgyzstan",
    product: "/images/products/mat-nui-500.jpg",
    tab: { title: "Mật hoa núi", description: "Sườn núi Thiên Sơn" },
    eyebrow: "Тоо балы · Núi Thiên Sơn",
    title: "Mật hoa núi, đậm màu nắng cao nguyên",
    description:
      "Mật từ nhiều loài hoa dại trên sườn núi, màu đỏ hổ phách đến đỏ sẫm, vị đậm hơn mật trắng.",
    action: { content: "Xem mật hoa núi", to: "/shop?keyword=hoa+núi" },
    link: { content: "So sánh hai dòng mật", to: "/#hai-dong-mat" },
  },
  {
    background: yurtImage,
    place: "Lều yurt ở Altyn-Arashan, Kyrgyzstan",
    product: "/images/products/hop-qua-hai-dong-mat.jpg",
    tab: { title: "Quà tặng", description: "Hai dòng mật trong một hộp" },
    eyebrow: "Quà từ xứ sở lều yurt",
    title: "Hai hũ mật, trọn vị Kyrgyzstan",
    description:
      "Một hũ mật ong trắng và một hũ mật hoa núi, để người nhận nếm thử cả hai dòng mật.",
    action: { content: "Xem hộp quà", to: "/shop?keyword=quà" },
    link: { content: "Nhận tư vấn", to: "/#lien-he" },
  },
];

export { SLIDES };
