import { useEffect } from "react";
import SITE from "@/config/site.js";

// Tên trang trên tab trình duyệt. Rời trang thì trả lại tên cửa hàng
const useDocumentTitle = (title) => {
  useEffect(() => {
    document.title = `${title} | ${SITE.name}`;
    return () => {
      document.title = SITE.name;
    };
  }, [title]);
};

export default useDocumentTitle;
