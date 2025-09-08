import { useState, useEffect } from "react";

export default function CartPage() {
  const [cart, setCart] = useState([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(stored);
  }, []);

  const removeItem = (index) => {
    const updated = cart.filter((_, i) => i !== index);
    setCart(updated);
    localStorage.setItem("cart", JSON.stringify(updated));
  };

  return (
    <>
      <Navbar />
      <div className="cart-page-container">
        <h2 className="text-xl font-bold mb-4">Your Cart</h2>
        {cart.length === 0 ? (
          <p>No items in cart</p>
        ) : (
          <ul className="cart-items-list">
            {cart.map((item, i) => (
              <li key={i} className="cart-item">
                <img src={item.image} alt={item.title} className="cart-image" />
                <span>
                  {item.title} - ${item.price}
                </span>
                <button
                  onClick={() => removeItem(i)}
                  className="bg-red-600 text-white px-3 py-1 rounded"
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>
        )}
        <button className="order-btn">Place Order</button>
      </div>
    </>
  );
}
