import React, { useState, useEffect } from "react";
import axios from "axios";
import { Tooltip, Grow } from "@mui/material";
import { KeyboardArrowUp, KeyboardArrowDown, MoreHoriz, BarChartOutlined } from "@mui/icons-material";
import { DoughnutChart } from "./DoughnutChart";
import OrderWindow from "./OrderWindow";

const WatchList = () => {

  const [watchlist, setWatchlist] = useState([]);

  const [selectedStock, setSelectedStock] = useState(null);
  const [orderMode, setOrderMode] = useState("BUY");

  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);

  const openOrderWindow = (stock, mode) => {
    setSelectedStock(stock);
    setOrderMode(mode);
  };

  const closeOrderWindow = () => {
    setSelectedStock(null);
  };

  //AutomaticPriceRefresh

  useEffect(() => {

    const fetchStocks = async () => {
      try {

        const res = await axios.get(
          "https://trade-axis-backend.vercel.app/watchlist",
          {
            withCredentials: true
          }
        );

        setWatchlist(res.data);

      } catch (error) {
        console.log(error);
      }
    };

    fetchStocks();

    const interval = setInterval(fetchStocks, 60000);

    return () => clearInterval(interval);

  }, []);


  //StockSearch

  useEffect(() => {

    setSearchResults([]);

    if (!searchQuery.trim()) {
      return;
    }

    const controller = new AbortController();

    const timer = setTimeout(async () => {

      try {

        const res = await axios.get(
          "https://trade-axis-backend.vercel.app/searchStocks",
          {
            params: {
              query: searchQuery
            },
            withCredentials: true,
            signal: controller.signal
          }
        );

        setSearchResults(res.data);

      } catch (error) {

        if (!axios.isCancel(error)) {
          console.log(error);
        }

      }

    }, 500);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };

  }, [searchQuery]);

  const labels = watchlist.map((stock) => stock.name);

  const data = {
    labels,
    datasets: [
      {
        label: 'Price',
        data: watchlist.map((stock) => stock.price),
        backgroundColor: [
          'rgba(255, 99, 132, 0.5)',
          'rgba(54, 162, 235, 0.5)',
          'rgba(255, 206, 86, 0.5)',
          'rgba(75, 192, 192, 0.5)',
          'rgba(153, 102, 255, 0.5)',
          'rgba(255, 159, 64, 0.5)',
        ],
        borderColor: [
          'rgba(255, 99, 132, 1)',
          'rgba(54, 162, 235, 1)',
          'rgba(255, 206, 86, 1)',
          'rgba(75, 192, 192, 1)',
          'rgba(153, 102, 255, 1)',
          'rgba(255, 159, 64, 1)'
        ],
        borderWidth: 1
      }
    ]
  }


  return (
    <div className="watchlist-container">
      <div className="search-container">
        <input
          type="text"
          name="search"
          id="search"
          placeholder="Search stocks..."
          className="search"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <span className="counts"> {watchlist.length} / 50</span>
      </div>

      {searchQuery && (
        <div className="search-results">

          {searchResults.map((stock) => (

            <div
              key={stock.symbol}
              className="search-result"
            >
              <p>{stock.name}</p>
              <small>{stock.symbol}</small>
            </div>

          ))}

        </div>
      )}

      <ul className="list">
        {watchlist.map((stock) => {

          return (
            <WatchListItem
              stock={stock}
              key={stock.symbol}
              openOrderWindow={openOrderWindow}
            />
          )

        })}
      </ul>
      <DoughnutChart data={data} />

      {selectedStock && (
        <OrderWindow
          stock={selectedStock}
          mode={orderMode}
          onClose={closeOrderWindow}
        />
      )}
    </div>
  );
};

export default WatchList;

const WatchListItem = ({ stock, openOrderWindow }) => {
  const [showWatchlistActions, setShowWatchlistActions] = useState(false);

  const handleMouseEnter = (e) => {
    setShowWatchlistActions(true);
  }

  const handleMouseLeave = (e) => {
    setShowWatchlistActions(false);
  }

  return (
    <li onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
      <div className="item">
        <p className={stock.isLoss ? "down" : "up"}> {stock.name}</p>
        <div className="itemInfo">
          <span className="percent">{stock.percent?.toFixed(2)}%</span>
          {stock.isLoss ? (
            <KeyboardArrowDown className="down" />
          ) : (
            <KeyboardArrowUp className="up" />
          )}

          <span className="price">{stock.price?.toFixed(2)}</span>
        </div>
      </div>

      {showWatchlistActions && (
        <WatchListActions
          stock={stock}
          openOrderWindow={openOrderWindow}
        />
      )}

    </li>
  );
};

const WatchListActions = ({ stock, openOrderWindow }) => {
  return (
    <span className="actions">
      <span>
        <Tooltip title="Buy (B)" placement="top" arrow TransitionComponent={Grow}>
          <button
            className="buy"
            onClick={() => openOrderWindow(stock, "BUY")}
          >
            Buy
          </button>
        </Tooltip>

        <Tooltip title="Sell (S)" placement="top" arrow TransitionComponent={Grow}>
          <button
            className="sell"
            onClick={() => openOrderWindow(stock, "SELL")}
          >
            Sell
          </button>
        </Tooltip>

        <Tooltip title="Analytics (A)" placement="top" arrow TransitionComponent={Grow}>
          <button className="action">
            <BarChartOutlined className="icon" />
          </button>
        </Tooltip>

        <Tooltip title="More" placement="top" arrow TransitionComponent={Grow}>
          <button className="action">
            <MoreHoriz className="icon" />
          </button>
        </Tooltip>

      </span>
    </span>
  );
};