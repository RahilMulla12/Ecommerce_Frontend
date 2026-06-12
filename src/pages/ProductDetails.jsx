import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { useCart } from "../context/CartContext";

function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const {addToCart} = useCart();

  const handleaddToCart = async () => {
    if (!localStorage.getItem("access_token")) {
        window.location.href = "/login";
        return;
    }

    await addToCart(product.id);
};
  const BASE_URL = import.meta.env.VITE_DJANGO_BASE_URL;

  useEffect(() => {
    fetch(`${BASE_URL}/api/products/${id}/`)
      .then((res) => res.json())
      .then((data) => setProduct(data));
  }, [id, BASE_URL]);

  if (!product) return <h3>Loading...</h3>;

  return (
    <div className="container mt-5">
      <h1>{product.name}</h1>
     <button
  className="btn btn-success"
  onClick={(e) => {
      e.preventDefault();
      addToCart(product.id);
  }}
>
   Add To Cart
</button>
      <img
        src={`${BASE_URL}${product.image}`}
        alt={product.name}
        width="300"
      />
      <p>{product.description}</p>
      <h3>${product.price}</h3>
    </div>
  );
}

export default ProductDetail;