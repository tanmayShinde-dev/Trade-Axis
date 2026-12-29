import React, { useState, useEffect } from "react";
import axios from "axios";
import { VerticalGraph } from "./VerticalGraph.js";
// import { holdings } from "../data/data";

const Holdings = () => {

  const [allHoldings, setAllHoldings] = useState([]);

  useEffect(() => {

    const fetchHoldings = async () => {
      try {

        const res = await axios.get(
          "https://trade-axis-backend.vercel.app/allHoldings",
          {
            withCredentials: true
          }
        );

        setAllHoldings(res.data);

      } catch (error) {
        console.log(error);
      }
    };

    fetchHoldings();

    const interval = setInterval(fetchHoldings, 60000);

    return () => clearInterval(interval);

  }, []);

  // const labels = ['January', 'February', 'March', 'April', 'May', 'June', 'July']
  const labels = allHoldings.map((subArray) => subArray["name"]);

  const data = {
    labels,
    datasets: [
      {
        label: 'Stock Price',
        data: allHoldings.map((stock) => stock.price),
        backgroundColor: 'rgba(255, 99, 132, 0.5)'
      },
    ],
  };

  // export const data = {
  //   labels,
  //   datasets: [
  //     {
  //       label: 'Dataset 1',
  //       data: labels.map(() => faker.number.int({
  //         min: 0,
  //         max: 1000
  //       })),
  //       backgroundColor: 'rgba(255, 99, 132, 0.5)'
  //     },
  //     {
  //       label: 'Dataset 2',
  //       data: labels.map(() => faker.number.int({
  //         min: 0,
  //         max: 1000
  //       })),
  //       backgroundColor: 'rgba(53, 162, 235, 0.5)'
  //     }
  //   ]
  // }

  return (
    <>
      <h3 className="title">Holdings ({allHoldings.length})</h3>

      <div className="order-table">
        <table>
          <tr>
            <th>Instrument</th>
            <th>Qty.</th>
            <th>Avg. cost</th>
            <th>LTP</th>
            <th>Cur. val</th>
            <th>P&L</th>
            <th>Net chg.</th>
            <th>Day chg.</th>
          </tr>

          {allHoldings.map((stock, index) => {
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
                <td>{stock.name}</td>
                <td>{stock.qty}</td>
                <td>{stock.avg?.toFixed(2) ?? "--"}</td>
                <td>{stock.price?.toFixed(2) ?? "--"}</td>
                <td>{currValue?.toFixed(2) ?? "--"}</td>
                <td className={profClass}>
                  {profit?.toFixed(2) ?? "--"}
                </td>
                <td className={profClass}>{stock.net}</td>
                <td className={dayClass}>{stock.day}</td>
              </tr>
            );
          })}
        </table>
      </div>

      <div className="row">
        <div className="col">
          <h5>
            29,875.<span>55</span>{" "}
          </h5>
          <p>Total investment</p>
        </div>
        <div className="col">
          <h5>
            31,428.<span>95</span>{" "}
          </h5>
          <p>Current value</p>
        </div>
        <div className="col">
          <h5>1,553.40 (+5.20%)</h5>
          <p>P&L</p>
        </div>
      </div>
      <VerticalGraph data={data} />
    </>
  );
};

export default Holdings;
