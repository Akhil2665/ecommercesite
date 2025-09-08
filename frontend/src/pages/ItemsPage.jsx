import { useEffect, useState } from "react";
import API, { productionAPI } from "../api";
import ItemCard from "../components/ItemCard";
import Navbar from "../components/Navbar";

export default function ItemsPage() {
  const [items, setItems] = useState([]);
  const [filters, setFilters] = useState({ category: "", price: "" });

  useEffect(() => {
    fetchItems();
  }, [filters]);

  const fetchItems = async () => {
    const res = await productionAPI.get("/", { params: filters });
    setItems(res.data);
  };

  const addToCart = (item) => {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.push(item);
    localStorage.setItem("cart", JSON.stringify(cart));
    alert("Item added to cart");
  };

  return (
    <>
      <Navbar />
      <div className="p-6">
        <h2 className="text-xl font-bold mb-4">Items</h2>
        <div className="flex gap-2 mb-4">
          <input
            placeholder="Category"
            className="border p-2"
            onChange={(e) =>
              setFilters({ ...filters, category: e.target.value })
            }
          />
          <input
            placeholder="Max Price"
            type="number"
            className="border p-2"
            onChange={(e) => setFilters({ ...filters, price: e.target.value })}
          />
        </div>
        <div className="items-container">
          {items.map((item) => (
            <ItemCard key={item._id} item={item} addToCart={addToCart} />
          ))}
        </div>
      </div>
    </>
  );
}
