import { useLayoutEffect, useRef } from "react";

// Cuộn tới hàng nào thì các thẻ của hàng đó mới hiện dần, thẻ sau trễ hơn thẻ trước một chút.
// Hàng đầu hiện sẵn. Hook chỉ ghi data-reveal, phần chuyển động nằm trong CSS của danh sách
const useRevealRows = (items) => {
  const listRef = useRef(null);

  useLayoutEffect(() => {
    const cards = [...listRef.current.children];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(({ target, isIntersecting }) => {
          if (!isIntersecting) return;
          target.dataset.reveal = "shown";
          observer.unobserve(target);
        });
      },
      { threshold: 0.12 }
    );
    let column = 0;
    cards.forEach((card, index) => {
      const isNewRow = index === 0 || card.offsetTop !== cards[index - 1].offsetTop;
      column = isNewRow ? 0 : column + 1;
      if (card.offsetTop === cards[0].offsetTop) {
        delete card.dataset.reveal;
        return;
      }
      card.style.setProperty("--reveal-column", column);
      // Thẻ đã hiện rồi thì thôi, không chạy lại khi danh sách đổi
      if (card.dataset.reveal === "shown") return;
      card.dataset.reveal = "hidden";
      observer.observe(card);
    });
    return () => observer.disconnect();
  }, [items]);

  return listRef;
};

export default useRevealRows;
