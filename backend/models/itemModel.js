// models/itemModel.js
const { readData, writeData } = require("../db/db");
const { v4: uuidv4 } = require("uuid");

function listItems({
  q,
  category,
  price_min,
  price_max,
  sortBy,
  limit = 100,
  offset = 0,
}) {
  let db = readData();
  let items = db.items || [];

  if (q) {
    const ql = q.toLowerCase();
    items = items.filter(
      (i) =>
        i.title.toLowerCase().includes(ql) ||
        (i.description || "").toLowerCase().includes(ql)
    );
  }

  if (category) {
    const cats = Array.isArray(category) ? category : [category];
    items = items.filter((i) => cats.includes(i.category));
  }

  if (price_min !== undefined)
    items = items.filter((i) => i.price >= Number(price_min));
  if (price_max !== undefined)
    items = items.filter((i) => i.price <= Number(price_max));

  if (sortBy === "price_asc") items = items.sort((a, b) => a.price - b.price);
  if (sortBy === "price_desc") items = items.sort((a, b) => b.price - a.price);

  const total = items.length;
  items = items.slice(Number(offset), Number(offset) + Number(limit));
  return { items, total };
}

function getItemById(id) {
  const db = readData();
  return db.items.find((i) => i.id === id);
}

function createItem({
  title,
  description,
  price,
  category,
  image = "",
  stock = 0,
}) {
  const db = readData();
  const item = {
    id: uuidv4(),
    title,
    description,
    price: Number(price),
    category,
    image,
    stock: Number(stock),
    createdAt: new Date().toISOString(),
  };
  db.items.push(item);
  writeData(db);
  return item;
}

function updateItem(id, patch) {
  const db = readData();
  const idx = db.items.findIndex((i) => i.id === id);
  if (idx === -1) return null;
  db.items[idx] = { ...db.items[idx], ...patch };
  writeData(db);
  return db.items[idx];
}

function deleteItem(id) {
  const db = readData();
  const idx = db.items.findIndex((i) => i.id === id);
  if (idx === -1) return false;
  db.items.splice(idx, 1);
  writeData(db);
  return true;
}

module.exports = {
  listItems,
  getItemById,
  createItem,
  updateItem,
  deleteItem,
};
