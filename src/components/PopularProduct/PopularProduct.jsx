import MainLayout from "../Layout/Layout";
import ProductList from "../ProductList/ProductList";
import styles from './styles.module.scss'

function PopularProduct({data}) {
    const { container } = styles;
    return (
        <MainLayout>
            <div className={container}>
                <ProductList products={data} />
            </div>
        </MainLayout>
    );
}

export default PopularProduct
