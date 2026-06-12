import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { authFetch } from "../utils/auth";

const Checkoutpages = () => {
  const BASE_URL = import.meta.env.VITE_DJANGO_BASE_URL;
  const navigate = useNavigate();
  const { ClearCart } = useCart();

  const [form, setForm] = useState({
    name: "",
    address: "",
    phone: "",
    payment_method: "",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setMessage("");

    // Frontend validation
    const phone = form.phone.replace(/\D/g, "");

    if (phone.length !== 10) {
      setMessage("Phone number must contain exactly 10 digits.");
      return;
    }

    setLoading(true);

    try {
      const res = await authFetch(
        `${BASE_URL}/api/orders/create/`,
        {
          method: "POST",
          body: JSON.stringify({
            ...form,
            phone,
          }),
        }
      );

      const data = await res.json();

      console.log("ORDER RESPONSE:", data);

      if (!res.ok) {
        throw new Error(
          data.error ||
          data.detail ||
          "Failed to place order"
        );
      }

      setMessage("Order placed successfully!");

      ClearCart();

      setForm({
        name: "",
        address: "",
        phone: "",
        payment_method: "",
      });

      setTimeout(() => {
        navigate("/orders");
      }, 1500);

    } catch (error) {
      console.error(error);
      setMessage(error.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-lg-6 col-md-8">
          <div className="card shadow border-0 rounded-4">
            <div className="card-body p-5">

              <div className="text-center mb-4">
                <h2 className="fw-bold">Checkout</h2>
                <p className="text-muted">
                  Complete your order details below
                </p>
              </div>

              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label fw-semibold">
                    Full Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    className="form-control form-control-lg"
                    value={form.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label fw-semibold">
                    Address
                  </label>
                  <textarea
                    name="address"
                    className="form-control"
                    rows="3"
                    value={form.address}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label fw-semibold">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    className="form-control form-control-lg"
                    placeholder="9876543210"
                    value={form.phone}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="mb-4">
                  <label className="form-label fw-semibold">
                    Payment Method
                  </label>
                  <select
                    name="payment_method"
                    className="form-select form-select-lg"
                    value={form.payment_method}
                    onChange={handleChange}
                    required
                  >
                    <option value="">
                      Select Payment Method
                    </option>
                    <option value="credit_card">
                      Credit Card
                    </option>
                    <option value="paypal">
                      PayPal
                    </option>
                    <option value="cod">
                      Cash on Delivery
                    </option>
                  </select>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="btn btn-primary btn-lg w-100"
                >
                  {loading ? (
                    <>
                      <span
                        className="spinner-border spinner-border-sm me-2"
                        role="status"
                      />
                      Processing...
                    </>
                  ) : (
                    "Place Order"
                  )}
                </button>
              </form>

              {message && (
                <div
                  className={`alert mt-4 ${
                    message.toLowerCase().includes("success")
                      ? "alert-success"
                      : "alert-danger"
                  }`}
                >
                  {message}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkoutpages;