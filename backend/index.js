require('dotenv').config();

const express = require("express");
const mongoose = require("mongoose");
const cookieParser = require("cookie-parser");
const bodyParser = require("body-parser");
const cors = require("cors");

const { getMarketPrices } = require("./services/StockService");

const authRoute = require("./routes/AuthRoute");
const stockRoutes = require("./routes/StockRoute");
const orderRoutes = require("./routes/OrderRoute");

const {
    userVerification
} = require("./middlewares/AuthMiddleware");


const { HoldingsModel } = require("./model/HoldingsModel.js");
const { PositionsModel } = require('./model/PositionsModel.js');

const PORT = process.env.PORT || 3002;
const url = process.env.MONGO_URL;

const app = express();

let connectionPromise = null;

const connectDB = async () => {

    if (mongoose.connection.readyState === 1) {
        return;
    }

    if (!connectionPromise) {

        connectionPromise = mongoose.connect(url)
            .then(() => {
                console.log("MONGODB Connected");
            })
            .finally(() => {
                connectionPromise = null;
            });

    }

    await connectionPromise;
};

app.use(cors({
    origin: [
        "http://localhost:3000",
        "http://localhost:3001",
        "https://trade-axis-frontend-omega.vercel.app",
        "https://trade-axis-dashboard.vercel.app"
    ],
    credentials: true
}));
app.use(bodyParser.json());
app.use(cookieParser());

app.use(async (req, res, next) => {

    try {

        await connectDB();

        next();

    } catch (error) {

        console.error("MongoDB Error:", error.name, error.message);

        res.status(503).json({
            message: "Database connection failed"
        });

    }

});

app.use(orderRoutes);

app.use(stockRoutes);


app.use("/", authRoute);


app.get('/allHoldings', userVerification, async (req, res) => {

    try {

        let allHoldings = await HoldingsModel.find({
            userId: req.user._id
        });

        const symbols = allHoldings.map(
            (stock) => stock.symbol || stock.name + ".NS"
        );

        const prices = await getMarketPrices(symbols);

        const updatedHoldings = allHoldings.map((stock) => {

            const symbol = stock.symbol || stock.name + ".NS";

            const marketStock = prices[symbol];

            const price = marketStock?.regularMarketPrice ?? null;

            const net = price != null && stock.avg > 0
                ? (((price - stock.avg) / stock.avg) * 100).toFixed(2) + "%"
                : "--";

            return {
                ...stock.toObject(),

                price: price,

                net: net,

                day: marketStock?.regularMarketChangePercent != null
                    ? marketStock.regularMarketChangePercent.toFixed(2) + "%"
                    : "--",

                isLoss: marketStock?.regularMarketChange != null
                    ? marketStock.regularMarketChange < 0
                    : null
            };

        });

        res.json(updatedHoldings);

    } catch (error) {

        console.log(error);

        res.status(500).json({
            message: "Failed to fetch holdings"
        });

    }

});

app.get('/allPositions', userVerification, async (req, res) => {

    try {

        let allPositions = await PositionsModel.find({
            userId: req.user._id
        });

        const symbols = allPositions.map(
            (stock) => stock.symbol || stock.name + ".NS"
        );

        const prices = await getMarketPrices(symbols);

        const updatedPositions = allPositions.map((stock) => {

            const symbol = stock.symbol || stock.name + ".NS";

            const marketStock = prices[symbol];

            const price = marketStock?.regularMarketPrice ?? null;

            return {
                ...stock.toObject(),

                price: price,

                day: marketStock?.regularMarketChangePercent != null
                    ? marketStock.regularMarketChangePercent.toFixed(2) + "%"
                    : "--",

                isLoss: marketStock?.regularMarketChange != null
                    ? marketStock.regularMarketChange < 0
                    : null
            };

        });

        res.json(updatedPositions);

    } catch (error) {

        console.log(error);

        res.status(500).json({
            message: "Failed to fetch positions"
        });

    }

});

// app.get('/addPositions', async (req, res) => {
//     let tempPositions = [
//         {
//             product: "CNC",
//             name: "EVEREADY",
//             qty: 2,
//             avg: 316.27,
//             price: 312.35,
//             net: "+0.58%",
//             day: "-1.24%",
//             isLoss: true,
//         },
//         {
//             product: "CNC",
//             name: "JUBLFOOD",
//             qty: 1,
//             avg: 3124.75,
//             price: 3082.65,
//             net: "+10.04%",
//             day: "-1.35%",
//             isLoss: true,
//         },
//     ];

//     tempPositions.forEach((item) => {
//         let newPosition = new PositionsModel({
//             product: item.product,
//             name: item.name,
//             qty: item.qty,
//             avg: item.avg,
//             price: item.price,
//             net: item.net,
//             day: item.day,
//             isLoss: item.isLoss,
//         })
//         newPosition.save()
//     })
//     res.send("Done!");

// });


// app.listen(PORT, async () => {
//     console.log("App started!");

//     try {
//         await mongoose.connect(url);
//         console.log("MONGODB Connected");
//     } catch (err) {
//         console.log("MongoDB Error:", err.message);
//     }

// });



if (process.env.NODE_ENV !== "production") {
    app.listen(PORT, () => {
        console.log("App started!");
    });
}

module.exports = app;