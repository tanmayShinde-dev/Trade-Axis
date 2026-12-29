import React, { useState, useEffect } from "react";
import axios from "axios";

import Menu from "./Menu";

const TopBar = () => {

  const [indices, setIndices] = useState([]);

  useEffect(() => {

    const fetchIndices = async () => {
      try {

        const res = await axios.get(
          "https://trade-axis-backend.vercel.app/indices",
          {
            withCredentials: true
          }
        );

        setIndices(res.data);

      } catch (error) {
        console.log(error);
      }
    };

    fetchIndices();

    const interval = setInterval(fetchIndices, 60000);

    return () => clearInterval(interval);

  }, []);

  const nifty = indices.find(
    (index) => index.symbol === "^NSEI"
  );

  const sensex = indices.find(
    (index) => index.symbol === "^BSESN"
  );

  return (
    <div className="topbar-container">
      <div className="indices-container">

        <div className="nifty">
          <p className="index">NIFTY 50</p>

          <p className="index-points">
            {nifty?.price?.toFixed(2) ?? "--"}
          </p>

          <p className="percent">
            {nifty?.percent?.toFixed(2) ?? "--"}%
          </p>
        </div>

        <div className="sensex">
          <p className="index">SENSEX</p>

          <p className="index-points">
            {sensex?.price?.toFixed(2) ?? "--"}
          </p>

          <p className="percent">
            {sensex?.percent?.toFixed(2) ?? "--"}%
          </p>
        </div>

      </div>

      <Menu />
    </div>
  );
};

export default TopBar;