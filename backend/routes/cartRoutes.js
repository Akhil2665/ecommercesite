// routes/cartRoutes.js
const express = require("express");
const router = express.Router();
const cartController = require("../controllers/cartController");
const { authRequired } = require("../middleware/authMiddleware");

router.use(authRequired);

router.get("/", cartController.getCart);
router.post("/add", cartController.addToCart); // { itemId, quantity }
router.delete("/remove/:itemId", cartController.removeFromCart);
router.post("/clear", cartController.clearCart);

module.exports = router;
