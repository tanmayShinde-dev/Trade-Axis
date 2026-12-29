const mongoose = require("mongoose");
const { HoldingsModel } = require("../model/HoldingsModel");
const { OrdersModel } = require("../model/OrdersModel");
const { getMarketPrices } = require("../services/StockService");

module.exports.placeOrder = async (req, res) => {

    try {

        const { symbol, qty, mode } = req.body;
        const userId = req.user._id;

        if (
            typeof symbol !== "string" ||
            !Number.isSafeInteger(qty) ||
            qty <= 0 ||
            !["BUY", "SELL"].includes(mode)
        ) {
            return res.status(400).json({
                message: "Invalid order details"
            });
        }

        const prices = await getMarketPrices([symbol]);
        const stock = prices[symbol];

        const price = stock?.regularMarketPrice;

        if (!Number.isFinite(price) || price <= 0) {
            return res.status(400).json({
                message: "Market price unavailable"
            });
        }

        const name = stock.symbol.replace(".NS", "");
        const totalAmount = price * qty;

        await mongoose.connection.transaction(async (session) => {

            let holding = await HoldingsModel.findOne({
                userId,
                symbol
            }).session(session);

            // BUY STOCK

            if (mode === "BUY") {

                if (holding) {

                    const oldAmount = holding.avg * holding.qty;
                    const newAmount = price * qty;

                    holding.avg =
                        (oldAmount + newAmount) /
                        (holding.qty + qty);

                    holding.qty += qty;
                    holding.price = price;

                    await holding.save({ session });

                } else {

                    await HoldingsModel.create([{
                        userId,
                        name,
                        symbol,
                        qty,
                        avg: price,
                        price
                    }], { session });

                }

            }

            // SELL STOCK

            if (mode === "SELL") {

                if (!holding || holding.qty < qty) {

                    const error = new Error("Insufficient shares");
                    error.status = 400;
                    throw error;

                }

                holding.qty -= qty;

                if (holding.qty === 0) {

                    await holding.deleteOne({ session });

                } else {

                    holding.price = price;
                    await holding.save({ session });

                }

            }

            // SAVE ORDER HISTORY

            await OrdersModel.create([{
                userId,
                name,
                symbol,
                qty,
                price,
                mode,
                totalAmount,
                status: "COMPLETED"
            }], { session });

        });

        res.status(201).json({
            message: `${mode} order completed successfully`,
            symbol,
            qty,
            price,
            totalAmount
        });

    } catch (error) {

        console.log(error);

        res.status(error.status || 500).json({
            message: error.status
                ? error.message
                : "Failed to place order"
        });

    }

};


module.exports.getOrders = async (req, res) => {

    try {

        const orders = await OrdersModel.find({
            userId: req.user._id
        }).sort({ createdAt: -1 });

        res.json(orders);

    } catch (error) {

        res.status(500).json({
            message: "Failed to fetch orders"
        });

    }

};