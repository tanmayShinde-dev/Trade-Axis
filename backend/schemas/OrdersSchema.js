const { Schema } = require("mongoose");

const OrdersSchema = new Schema({

    userId: {
        type: Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    name: String,

    symbol: {
        type: String,
        required: true
    },

    qty: {
        type: Number,
        required: true,
        min: 1
    },

    price: {
        type: Number,
        required: true,
        min: 0
    },

    mode: {
        type: String,
        enum: ["BUY", "SELL"],
        required: true
    },

    totalAmount: Number,

    status: {
        type: String,
        enum: ["COMPLETED", "REJECTED"],
        required: true
    },

    percent: String,
    isDown: Boolean

}, { timestamps: true });

module.exports = { OrdersSchema };