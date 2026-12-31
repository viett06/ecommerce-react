import arashanImage from "@images/altyn-arashan.jpg";
import giftJars from "@images/jar-gift.webp";
import mountainJar from "@images/jar-mountain.webp";
import whiteJar from "@images/jar-white.webp";
import songKulImage from "@images/song-kul.jpg";
import yurtImage from "@images/yurt.jpg";

// background: ảnh nền chụp ở Kyrgyzstan. product: ảnh sản phẩm đã tách nền, đứng trên ảnh nền
const SLIDES = [
  {
    background: songKulImage,
    product: whiteJar,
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
    product: mountainJar,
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
    product: giftJars,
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
