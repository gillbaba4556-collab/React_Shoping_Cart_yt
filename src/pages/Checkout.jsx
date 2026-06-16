import React, { useState } from "react";
import { useCart } from "../context/ContextCart";
import OrderConfirmation from "./OrderConfirmation";
import { MapPin, Zap } from "lucide-react";
import { Link } from "react-router-dom";

const Checkout = () => {
  const { cartTotal, clearCart, cart } = useCart();

  const [deliveryDetails, setDeliveryDetails] = useState({
    name: "",
    address: "",
    city: "",
    zip: "",
  });

  const [isConfirmed, setIsConfirmed] = useState(false);

  const deliveryFee = 5;
  const totalAmount = cartTotal + deliveryFee;

  // Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setDeliveryDetails((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Handle submit
  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Order Data:", deliveryDetails);

    clearCart();
    setIsConfirmed(true);
  };

  // Show confirmation page
  if (isConfirmed) {
    return (
      <OrderConfirmation
        details={deliveryDetails}
        total={totalAmount}
      />
    );
  }

  return (
    <div className="container mx-auto px-4 md:px-8 pt-8">
      <h2 className="text-5xl font-extrabold text-white mb-10 tracking-tight">
        Finalize Order
      </h2>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        
        {/* LEFT SIDE - FORM */}
        <div className="lg:col-span-2 bg-gray-900 rounded-2xl shadow-2xl border border-gray-600 p-6">
          <h3 className="text-3xl font-bold text-orange-400 mb-6 flex items-center space-x-3 border-b border-gray-600 pb-4">
            <MapPin className="w-7 h-7 text-orange-500" />
            <span>Shipping Information</span>
          </h3>

          <form onSubmit={handleSubmit}>
            {Object.keys(deliveryDetails).map((key) => (
              <div className="mb-4" key={key}>
                <label className="text-gray-300 capitalize">
                  {key}
                </label>

                <input
                  type={key === "zip" ? "number" : "text"}
                  name={key}
                  value={deliveryDetails[key]}
                  onChange={handleChange}
                  required
                  className="w-full p-3 mt-1 bg-gray-800 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>
            ))}

            <button
              type="submit"
              className="mt-6 w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 rounded-lg transition duration-300"
            >
              Place Order
            </button>
          </form>
        </div>

        {/* RIGHT SIDE - ORDER SUMMARY */}
        <div className="bg-gray-900 rounded-2xl shadow-2xl border border-gray-600 p-6 h-fit">
          <h3 className="text-3xl font-bold text-orange-400 mb-6 flex items-center space-x-3 border-b border-gray-600 pb-4">
            <Zap className="w-7 h-7 text-orange-500" />
            <span>Order Summary</span>
          </h3>

          <div className="space-y-4">
            {cart.map((item) => (
              <div className="flex justify-between" key={item.id}>
                <span>{item.name} x {item.quantity}</span>
                <span>${(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>

          <div className="space-y-4 text-gray-300 mt-4">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>${cartTotal}</span>
            </div>

            <div className="flex justify-between">
              <span>Delivery Fee</span>
              <span>${deliveryFee}</span>
            </div>

            <div className="flex justify-between border-t border-gray-600 pt-4 text-white font-bold text-lg">
              <span>Total</span>
              <span>${totalAmount}</span>
            </div>
          </div>

          <Link to="/cart">
            <button className="mt-6 w-full border border-orange-500 text-orange-400 hover:bg-orange-500 hover:text-white font-semibold py-3 rounded-lg transition duration-300">
              Edit Cart
            </button>
          </Link>
        </div>

      </div>
    </div>
  );
};

export default Checkout;