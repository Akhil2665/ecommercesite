// controllers/cartController.js
const cartModel = require("../models/cartModel");
const itemModel = require("../models/itemModel");

function getCart(req, res) {
  const userId = req.user.id;
  const cart = cartModel.getCartByUserId(userId);
  // Enrich with item details
  const itemsDetailed = cart.items.map((ci) => {
    const item = itemModel.getItemById(ci.itemId);
    return {
      itemId: ci.itemId,
      quantity: ci.quantity,
      item: item || null,
    };
  });
  res.json({ userId, items: itemsDetailed });
}

function addToCart(req, res) {
  const userId = req.user.id;
  const { itemId, quantity = 1 } = req.body;
  const item = itemModel.getItemById(itemId);
  if (!item) return res.status(404).json({ error: "Item not found" });
  const cart = cartModel.addItemToCart(userId, itemId, quantity);
  res.json(cart);
}

function removeFromCart(req, res) {
  const userId = req.user.id;
  const itemId = req.params.itemId;
  const cart = cartModel.removeItemFromCart(userId, itemId);
  res.json(cart);
}

function clearCart(req, res) {
  const userId = req.user.id;
  const cart = cartModel.clearCart(userId);
  res.json(cart);
}

module.exports = { getCart, addToCart, removeFromCart, clearCart };
