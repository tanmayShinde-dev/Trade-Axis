const express = require("express");

const {
    placeOrder,
    getOrders
} = require("../controllers/OrderController");

const {
    userVerification
} = require("../middlewares/AuthMiddleware");

const router = express.Router();

router.post("/placeOrder", userVerification, placeOrder);

router.get("/allOrders", userVerification, getOrders);

module.exports = router;