const { Schema } = require("mongoose");

const HoldingsSchema = new Schema({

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

    qty: Number,
    avg: Number,
    price: Number,
    net: String,
    day: String,

}, { timestamps: true });

HoldingsSchema.index(
    { userId: 1, symbol: 1 },
    { unique: true }
);

module.exports = { HoldingsSchema };