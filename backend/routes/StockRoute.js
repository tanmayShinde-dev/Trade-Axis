const express = require("express");
const { searchStocks } = require("../controllers/StockController");
const { userVerification } = require("../middlewares/AuthMiddleware");

const {
    getStock,
    getWatchlist,
    getIndices
} = require("../controllers/StockController");

const router = express.Router();

router.get("/stock/:symbol", getStock);

router.get("/watchlist", getWatchlist);

router.get("/indices", getIndices);

router.get("/searchStocks", userVerification, searchStocks);

module.exports = router;