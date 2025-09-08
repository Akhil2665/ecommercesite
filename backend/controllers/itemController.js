// controllers/itemController.js
const itemModel = require("../models/itemModel");

function listItems(req, res) {
  const { q, category, price_min, price_max, sortBy, limit, offset } =
    req.query;
  const result = itemModel.listItems({
    q,
    category,
    price_min,
    price_max,
    sortBy,
    limit,
    offset,
  });
  res.json(result);
}

function getItem(req, res) {
  const item = itemModel.getItemById(req.params.id);
  if (!item) return res.status(404).json({ error: "Item not found" });
  res.json(item);
}

function createItem(req, res) {
  const { title, description, price, category, image, stock } = req.body;
  if (!title || price == null || !category)
    return res.status(400).json({ error: "title, price, category required" });
  const item = itemModel.createItem({
    title,
    description,
    price,
    category,
    image,
    stock,
  });
  res.status(201).json(item);
}

function updateItem(req, res) {
  const patch = req.body;
  const updated = itemModel.updateItem(req.params.id, patch);
  if (!updated) return res.status(404).json({ error: "Item not found" });
  res.json(updated);
}

function deleteItem(req, res) {
  const ok = itemModel.deleteItem(req.params.id);
  if (!ok) return res.status(404).json({ error: "Item not found" });
  res.json({ ok: true });
}

module.exports = { listItems, getItem, createItem, updateItem, deleteItem };
