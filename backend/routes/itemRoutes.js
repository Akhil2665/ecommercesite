// routes/itemRoutes.js
const express = require("express");
const router = express.Router();
const itemController = require("../controllers/itemController");
const { authRequired } = require("../middleware/authMiddleware");

// Public: list & get
router.get("/", itemController.listItems);
router.get("/:id", itemController.getItem);

// Protected: create, update, delete (for demo, anyone with token can do it)
router.post("/", authRequired, itemController.createItem);
router.put("/:id", authRequired, itemController.updateItem);
router.delete("/:id", authRequired, itemController.deleteItem);

module.exports = router;
