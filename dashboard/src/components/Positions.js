import React, { useState, useEffect } from "react";
import axios from "axios";

const Positions = () => {

  const [allPositions, setAllPositions] = useState([]);

  useEffect(() => {

    const fetchPositions = async () => {

      try {

        const res = await axios.get(
          "https://trade-axis-backend.vercel.app/allPositions",
          {
            withCredentials: true
          }
        );

        setAllPositions(res.data);

      } catch (error) {

        console.log(error);

      }
    };

    fetchPositions();

    const interval = setInterval(fetchPositions, 60000);

    return () => clearInterval(interval);

  }, []);

  return (
    <>
      <h3 className="title">
        Positions ({allPositions.length})
      </h3>

      <div className="order-table">
        <table>

          <thead>
            <tr>
              <th>Product</th>
              <th>Instrument</th>
              <th>Qty.</th>
              <th>Avg.</th>
              <th>LTP</th>
              <th>P&L</th>
              <th>Chg.</th>
            </tr>
          </thead>

          <tbody>

            {allPositions.map((stock, index) => {

              const investedValue = stock.avg * stock.qty;

              const currValue = stock.price == null
                ? null
                : stock.price * stock.qty;

              const profit = currValue == null
                ? null
                : currValue - investedValue;

              const isProfit = profit != null && profit >= 0;

              const profClass = profit == null
                ? ""
                : isProfit ? "profit" : "loss";

              const dayClass = stock.isLoss == null
                ? ""
                : stock.isLoss ? "loss" : "profit";

              return (
                <tr key={index} className="item">

                  <td>{stock.product}</td>

                  <td>{stock.name}</td>

                  <td>{stock.qty}</td>

                  <td>{stock.avg?.toFixed(2) ?? "--"}</td>

                  <td>{stock.price?.toFixed(2) ?? "--"}</td>

                  <td className={profClass}>
                    {profit?.toFixed(2) ?? "--"}
                  </td>

                  <td className={dayClass}>
                    {stock.day}
                  </td>

                </tr>
              );

            })}

          </tbody>

        </table>
      </div>
    </>
  );
};

export default Positions;