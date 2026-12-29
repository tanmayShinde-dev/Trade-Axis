const YahooFinance = require("yahoo-finance2").default;

const yahooFinance = new YahooFinance();

let cachedWatchlist = null;
let lastWatchlistFetch = 0;

let cachedIndices = null;
let lastIndicesFetch = 0;

const CACHE_DURATION = 60000;

module.exports.getStock = async (req, res) => {

    try {

        const { symbol } = req.params;

        const stock = await yahooFinance.quote(symbol);

        res.json({
            name: stock.shortName,
            symbol: stock.symbol,
            price: stock.regularMarketPrice,
            change: stock.regularMarketChange,
            percent: stock.regularMarketChangePercent,
            isLoss: stock.regularMarketChange < 0
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            message: "Failed to fetch stock data"
        });

    }
};

module.exports.getWatchlist = async (req, res) => {

    try {

        const now = Date.now();

        if (
            cachedWatchlist !== null &&
            now - lastWatchlistFetch < CACHE_DURATION
        ) {

            console.log("Watchlist: Data from cache");

            return res.json(cachedWatchlist);
        }

        const symbols = [
            "INFY.NS",
            "TCS.NS",
            "RELIANCE.NS",
            "HDFCBANK.NS",
            "ITC.NS",
            "SBIN.NS",
            "WIPRO.NS",
            "ONGC.NS"
        ];

        const stocks = await yahooFinance.quote(symbols);

        const watchlist = stocks.map((stock) => ({
            name: stock.symbol.replace(".NS", ""),
            symbol: stock.symbol,
            price: stock.regularMarketPrice,
            percent: stock.regularMarketChangePercent,
            isLoss: stock.regularMarketChange < 0
        }));

        cachedWatchlist = watchlist;
        lastWatchlistFetch = Date.now();

        console.log("Watchlist: Data from Yahoo Finance");

        res.json(watchlist);

    } catch (error) {

        console.log(error);

        res.status(500).json({
            message: "Failed to fetch watchlist"
        });

    }
};

module.exports.getIndices = async (req, res) => {

  try {

    const now = Date.now();

    if (
      cachedIndices !== null &&
      now - lastIndicesFetch < CACHE_DURATION
    ) {

      console.log("Indices: Data from cache");

      return res.json(cachedIndices);
    }

    const symbols = ["^NSEI", "^BSESN"];

    const stocks = await yahooFinance.quote(symbols);

    const indices = stocks.map((stock) => ({
      name: stock.shortName,
      symbol: stock.symbol,
      price: stock.regularMarketPrice,
      change: stock.regularMarketChange,
      percent: stock.regularMarketChangePercent
    }));

    cachedIndices = indices;
    lastIndicesFetch = Date.now();

    console.log("Indices: Data from Yahoo Finance");

    res.json(indices);

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: "Failed to fetch indices"
    });

  }
};

module.exports.searchStocks = async (req, res) => {

    try {

        const { query } = req.query;

        if (typeof query !== "string" || !query.trim()) {
            return res.json([]);
        }

        const result = await yahooFinance.search(query.trim());

        const stocks = result.quotes
            .filter((stock) =>
                stock.symbol?.endsWith(".NS") ||
                stock.symbol?.endsWith(".BO")
            )
            .map((stock) => ({
                name: stock.shortname || stock.symbol,
                symbol: stock.symbol
            }));

        res.json(stocks);

    } catch (error) {

        console.log(error);

        res.status(500).json({
            message: "Failed to search stocks"
        });

    }
};