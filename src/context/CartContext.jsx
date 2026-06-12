import { createContext, useContext, useState,useEffect } from "react";
import { authFetch,getAccessToken } from "../utils/auth";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
    const BASE_URL = import.meta.env.VITE_DJANGO_BASE_URL;
    const [cartItems, setCartItems] = useState([]);
    const [totalPrice, setTotalPrice] = useState(0);

    // Fetch cart items from the backend when the component mounts
    const fetchCartItems = async () => {
        try {
            const res = await authFetch(`${BASE_URL}/api/carts/`)
            if(!res.ok) throw new Error("Failed to fetch cart items");
            const data = await res.json();
            setCartItems(data.items || []);
            setTotalPrice(data.total_price || 0);

        }
        catch (error) {
            console.error("Error fetching cart items:", error);
        }   
    };

    useEffect(() => {
   const token = localStorage.getItem("access_token");

   if (token) {
      fetchCartItems();
   }
}, []);

    const addToCart = async (productId) => {
        try {
            const res = await authFetch(`${BASE_URL}/api/carts/add/`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ product_id: productId }),    
            });
            fetchCartItems();
        }
        catch (error) {
            console.error("Error adding to cart:", error);
        }
    };

    const removeFromCart = async (itemId) => {
        try {
            const res = await authFetch(`${BASE_URL}/api/carts/remove/`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ item_id: itemId }),
            });
            fetchCartItems();
        }
        catch (error) {
            console.error("Error removing from cart:", error);
        }
    };

    const updateCartItemQuantity = async (itemId, quantity) => {
        if (quantity < 1) {
            await removeFromCart(itemId);
            return;
        }
        try {
            await authFetch(`${BASE_URL}/api/carts/update/`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ item_id: itemId, quantity }),
            });
            fetchCartItems();
        }
        catch (error) {
            console.error("Error updating cart item quantity:", error);
        }
    };
     
    const ClearCart = () => {
        setCartItems([]);
        setTotalPrice(0);
    };

    return (
        <CartContext.Provider value={{ cartItems, totalPrice, addToCart, removeFromCart, updateCartItemQuantity, ClearCart }}>
            {children}
        </CartContext.Provider>
    );
};

export const useCart = () => useContext(CartContext);   