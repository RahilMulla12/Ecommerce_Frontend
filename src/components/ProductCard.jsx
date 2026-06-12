    import { Link } from "react-router-dom";
    import { useCart } from "../context/CartContext";
    function ProductCard({ product }) {
    const BASE_URL = import.meta.env.VITE_DJANGO_BASE_URL;
    const {addToCart} = useCart();

    return (
        <Link to={`/product/${product.id}`} className="text-decoration-none">
        <div className="card h-100 border-0 shadow-sm rounded-4 overflow-hidden">
        <img
            src={`${BASE_URL}${product.image}`}
            alt={product.name}
            className="card-img-top product-image"
        />

        <div className="card-body d-flex flex-column">
            <h5 className="card-title fw-bold text-dark">
            {product.name}
            </h5>

            <p className="card-text text-muted flex-grow-1">
            {product.description}
            </p>

            <h4 className="fw-bold text-primary mb-3">
            ${product.price}
            </h4>

            <div className="d-grid gap-2">
            

            <button className="btn btn-primary">
                Buy Now
            </button>
            </div>
        </div>
        </div>
        </Link>
    );
    }

    export default ProductCard; 