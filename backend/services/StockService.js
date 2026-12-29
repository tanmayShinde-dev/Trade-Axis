const YahooFinance = require("yahoo-finance2").default;

const yahooFinance = new YahooFinance();

module.exports.getMarketPrices = async (symbols) => {

    if (symbols.length === 0) {
        return {};
    }

    const stocks = await yahooFinance.quote(symbols);

    const prices = {};

    stocks.forEach((stock) => {

        prices[stock.symbol] = stock;

    });

    return prices;
};