import React from "react";
import "../styles.css";

export default function ItemCard({ item, addToCart }) {
  return (
    <div className="item-card">
      <div className="item-image-container">
        <img src={item.image} alt={item.title} className="item-image" />
      </div>
      <h2 className="item-name">{item.title}</h2>
      <p className="item-category">Category: {item.category}</p>
      <p>Price: ${item.price}</p>
      <button
        onClick={() => addToCart(item)}
        className="bg-blue-500 text-white px-3 py-1 rounded mt-2"
      >
        Add to Cart
      </button>
    </div>
  );
}
