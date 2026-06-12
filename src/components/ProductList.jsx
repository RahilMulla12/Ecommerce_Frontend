import React, { useState, useEffect } from "react";
import ProductCard from "./ProductCard";

function ProductList() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const BASE_URL = import.meta.env.VITE_DJANGO_BASE_URL;

    useEffect(() => {
        fetch(`${BASE_URL}/api/products/`)
            .then((response) => response.json())
            .then((data) => {
                setProducts(data);
                setLoading(false);  
            })
            .catch((error) => {
                setError(error.message);
                setLoading(false);
            });
    }, [BASE_URL]);

    if (loading) {
        return (
            <div className="text-center mt-5">
                <div className="spinner-border text-primary" role="status"></div>
                <p className="mt-3 text-muted">Loading Products...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="container mt-5">
                <div className="alert alert-danger">
                    Error: {error}
                </div>
            </div>
        );
    }

    return (
        <div className="container py-5">
            <div className="text-center mb-5">
                <span className="badge bg-primary px-3 py-2 fs-6">
                    Featured Collection
                </span>

                <h1 className="display-4 fw-bold mt-3">
                    Explore Our Products
                </h1>

                <p className="text-muted fs-5">
                    Discover premium products at the best prices.
                </p>
            </div>

            <div className="row g-4">
                {products.map((product) => (
                    <div
                        key={product.id}
                        className="col-12 col-sm-6 col-lg-4 col-xl-3"
                    >
                        <ProductCard product={product} />
                    </div>
                ))}
            </div>
        </div>
    );
}

export default ProductList;