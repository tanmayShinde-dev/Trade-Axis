    import React, { useState } from "react";
import axios from "axios";

const OrderWindow = ({ stock, mode, onClose }) => {

    const [qty, setQty] = useState(1);
    const [loading, setLoading] = useState(false);

    const handleOrder = async () => {

        if (!Number.isSafeInteger(qty) || qty <= 0) {
            alert("Enter a valid quantity");
            return;
        }

        setLoading(true);

        try {

            const res = await axios.post(
                "https://trade-axis-backend.vercel.app/placeOrder",
                {
                    symbol: stock.symbol,
                    qty: qty,
                    mode: mode
                },
                {
                    withCredentials: true
                }
            );

            alert(res.data.message);

            onClose();

        } catch (error) {

            alert(
                error.response?.data?.message ||
                "Order failed"
            );

        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="order-window">

            <h3>{mode} {stock.name}</h3>

            <label>Quantity</label>

            <input
                type="number"
                min="1"
                step="1"
                value={qty}
                onChange={(e) => setQty(Number(e.target.value))}
            />

            <p>
                Market Price: ₹{stock.price?.toFixed(2) ?? "--"}
            </p>

            <p>
                Estimated Amount: ₹{
                    stock.price == null
                        ? "--"
                        : (qty * stock.price).toFixed(2)
                }
            </p>

            <button
                className={mode === "BUY" ? "buy" : "sell"}
                onClick={handleOrder}
                disabled={loading}
            >
                {loading ? "Processing..." : mode}
            </button>

            <button onClick={onClose}>
                Cancel
            </button>

        </div>
    );
};

export default OrderWindow;