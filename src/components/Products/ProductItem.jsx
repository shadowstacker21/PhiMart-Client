import { Link } from "react-router-dom";
import default_image from "../../assets/images/default.jpg"
const ProductItem = ({product}) => {
    return (
          <Link to={`/shop/${product.id}`}>
            <div className="card bg-base-100 w-96 h-140 shadow-sm">
    <figure>
        <img
        src={product.images.length > 0 ? product.images[0].image :default_image }
        alt="Shoes" />
    </figure>
    <div className="card-body  items-center text-center">
        <h2 className="card-title">{product.name}</h2>
        <p>{product.description}</p>
        <h3 className="text-lg font-bold text-red-700">{product.price} tk</h3>
        <div className="card-actions justify-end mt-1">
        <button className="btn btn-secondary">Buy Now</button>
        </div>
    </div>
    </div>
          </Link>
    );
};

export default ProductItem;