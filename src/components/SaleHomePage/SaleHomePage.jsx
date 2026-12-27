import styles from "./styles.module.scss"
import Button from "@components/Button/Button.jsx"
import useTranslateXImage from '@components/hooks/useTranslateXImage.js';
import { useRef } from "react";
function SaleHomepage() {
    const { container, title, des, boxBtn, boxImage} = styles;

    const containerRef = useRef(null);
    const { translateXPosition } = useTranslateXImage(containerRef);

    return (<div ref={containerRef} className={container}>
        <div
         className={boxImage}
                style={{
                    transform: `translateX(${translateXPosition}px)`,
                    transition: 'transform 0.6s ease'
                }}
        ><img src="https://xstore.8theme.com/elementor2/marseille04/wp-content/uploads/sites/2/2022/12/Image_1.jpeg" 
        alt="" /></div>
        <div>
            <h2 className={title}>Sale of the year</h2>
            <p className={des}>Libero sed faucibus facilisis fermentum. Est nibh sed massa
                    sodales.</p>
            <div className={boxBtn}>
                <Button content = {"Read more"} isPrimary={false} to="/shop"/>
            </div>
        </div>
        <div
         className={boxImage}
                style={{
                    transform: `translateX(-${translateXPosition}px)`,
                    transition: 'transform 0.6s ease'
                }}
        ><img src="https://xstore.8theme.com/elementor2/marseille04/wp-content/uploads/sites/2/2022/12/Image_2.jpeg" alt="" /></div>
        </div>)
}

export default SaleHomepage;
