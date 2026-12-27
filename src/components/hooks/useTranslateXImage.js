import useScrollHandling from "./useScrollHandling.js";
import { useEffect } from "react";
import { useState } from "react";

const MAX_TRANSLATE = 80;

// Ảnh lệch 80px khi khối vừa ló ra ở đáy màn hình, về đúng chỗ khi cả khối đã hiện hết
const useTranslateXImage = (ref) => {
    const { scrollPosition } = useScrollHandling();
    const [translateXPosition, setTranslateXPosition] = useState(MAX_TRANSLATE);

    useEffect(() => {
        const { top, height } = ref.current.getBoundingClientRect();
        const visible = Math.min(Math.max((window.innerHeight - top) / height, 0), 1);
        setTranslateXPosition(Math.round(MAX_TRANSLATE * (1 - visible)));
    }, [scrollPosition, ref]);

    return {
        translateXPosition
    };
};

export default useTranslateXImage;
