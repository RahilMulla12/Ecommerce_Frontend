import {useCart} from "../context/CartContext";
import {Link} from "react-router-dom";

function CartPage() {
    const {cartItems, removeFromCart,totalPrice, updateCartItemQuantity} = useCart();
    const BASE_URL = import.meta.env.VITE_DJANGO_BASE_URL;


    return (
        <div className="container mt-5">
            <h1>Your Cart</h1>
            {cartItems.length === 0 ? (
                <p>Your cart is empty.</p>
            ) : (
                <div>
                    <ul className="list-group">
                        {cartItems.map(item => (
                            <li key={item.id} className="list-group-item d-flex justify-content-between align-items-center">
                                {item.product_name}
                                <div className=" primary mb-4">
                                    {item.product_image && <img src={`${BASE_URL}${item.product_image}`} alt={item.product_name} width="50" />}
                                </div>
                                <div>
                                    <button onClick={() => updateCartItemQuantity(item.id, item.quantity - 1)} className="btn btn-sm btn-outline-secondary">-</button>
                                    <span className="mx-2">{item.quantity}</span>
                                    <button onClick={() => updateCartItemQuantity(item.id, item.quantity + 1)} className="btn btn-sm btn-outline-secondary">+</button>
                                    <button onClick={() => removeFromCart(item.id)} className="btn btn-sm btn-outline-danger ms-2">Remove</button>
                                </div>
                            </li>
                        ))}
                    </ul>
                    <h2 className="mt-4">Total: ${totalPrice.toFixed(2)}</h2>
                    <Link to="/checkout" className="btn btn-primary mt-3">Proceed to Checkout</Link>
                </div>
            )}
        </div>
    );
}

export default CartPage;