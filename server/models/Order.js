import mongoose from "mongoose";

const orderSchema = new mongoose.Schema(
  {
    symbol: {
      type: String,
      required: true,
      trim: true,
    },
    action: {
      type: String,
      enum: ["BUY", "SHORT"],
      required: true,
    },
    price: {
      type: Number,
      required: true,
    },
    capital: {
      type: Number,
      required: true,
      min: 1,
    },
    quantity: {
      type: Number,
      required: true,
      min: 1,
    },
    status: {
      type: String,
      enum: ["OPEN", "CLOSED", "CANCELLED"],
      default: "OPEN",
    },
    exitAction: {
      type: String,
      enum: ["SELL", "COVER", null],
      default: null,
    },
    stopLoss: {
      type: Number,
      default: null,
    },
    target: {
      type: Number,
      default: null,
    },
  },
  { timestamps: true }
);

const Order = mongoose.model("Order", orderSchema);

export default Order;