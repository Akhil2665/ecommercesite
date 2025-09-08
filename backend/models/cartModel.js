// models/cartModel.js
const { readData, writeData } = require("../db/db");

function getCartByUserId(userId) {
  const db = readData();
  return db.carts.find((c) => c.userId === userId) || { userId, items: [] };
}

function setCartForUser(userId, cart) {
  const db = readData();
  const idx = db.carts.findIndex((c) => c.userId === userId);
  if (idx === -1) {
    db.carts.push({ userId, items: cart.items });
  } else {
    db.carts[idx] = { userId, items: cart.items };
  }
  writeData(db);
  return getCartByUserId(userId);
}

function addItemToCart(userId, itemId, quantity = 1) {
  const db = readData();
  let cart = db.carts.find((c) => c.userId === userId);
  if (!cart) {
    cart = { userId, items: [] };
    db.carts.push(cart);
  }
  const idx = cart.items.findIndex((i) => i.itemId === itemId);
  if (idx === -1) {
    cart.items.push({ itemId, quantity: Number(quantity) });
  } else {
    cart.items[idx].quantity += Number(quantity);
  }
  writeData(db);
  return cart;
}

function removeItemFromCart(userId, itemId) {
  const db = readData();
  const cart = db.carts.find((c) => c.userId === userId);
  if (!cart) return { userId, items: [] };
  cart.items = cart.items.filter((it) => it.itemId !== itemId);
  writeData(db);
  return cart;
}

function clearCart(userId) {
  const db = readData();
  const idx = db.carts.findIndex((c) => c.userId === userId);
  if (idx !== -1) {
    db.carts.splice(idx, 1);
    writeData(db);
  }
  return { userId, items: [] };
}

module.exports = {
  getCartByUserId,
  setCartForUser,
  addItemToCart,
  removeItemFromCart,
  clearCart,
};
