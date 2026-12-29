import React, { useState, useEffect } from "react";
import axios from "axios";

const Orders = () => {

    const [allOrders, setAllOrders] = useState([]);

    useEffect(() => {

        const fetchOrders = async () => {

            try {

                const res = await axios.get(
                    "https://trade-axis-backend.vercel.app/allOrders",
                    {
                        withCredentials: true
                    }
                );

                setAllOrders(res.data);

            } catch (error) {

                console.log(error);

            }
        };

        fetchOrders();

        const interval = setInterval(fetchOrders, 5000);

        return () => clearInterval(interval);

    }, []);

    return (
        <>
            <h3 className="title">
                Orders ({allOrders.length})
            </h3>

            <div className="order-table">
                <table>

                    <thead>
                        <tr>
                            <th>Time</th>
                            <th>Type</th>
                            <th>Instrument</th>
                            <th>Qty.</th>
                            <th>Price</th>
                            <th>Amount</th>
                            <th>Status</th>
                        </tr>
                    </thead>

                    <tbody>

                        {allOrders.map((order) => (

                            <tr key={order._id} className="item">

                                <td>
                                    {new Date(order.createdAt)
                                        .toLocaleTimeString()}
                                </td>

                                <td className={
                                    order.mode === "BUY"
                                        ? "profit"
                                        : "loss"
                                }>
                                    {order.mode}
                                </td>

                                <td>{order.name}</td>

                                <td>{order.qty}</td>

                                <td>
                                    {order.price?.toFixed(2) ?? "--"}
                                </td>

                                <td>
                                    {order.totalAmount?.toFixed(2) ?? "--"}
                                </td>

                                <td className={
                                    order.status === "COMPLETED"
                                        ? "profit"
                                        : "loss"
                                }>
                                    {order.status}
                                </td>

                            </tr>

                        ))}

                    </tbody>

                </table>
            </div>

            {allOrders.length === 0 && (
                <p>No orders placed yet.</p>
            )}

        </>
    );
};

export default Orders;