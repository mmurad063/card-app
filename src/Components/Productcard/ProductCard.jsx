import styles from  "./ProductCard.module.css";
import FlowerImages from "../../assets/download.jpeg"

function ProductCard({product}){
    return(
        <div className={styles.product_card}>
        <img src={FlowerImages} alt="Product" className={styles.product_image}/>
        <h2>{product.name}</h2>
        <p>{product.description}</p>
        <span>{product.price}</span>
        </div>
    );
}
export default ProductCard ;