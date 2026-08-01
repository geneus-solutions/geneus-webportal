import mongoose from "mongoose";

const stockSchema = new mongoose.Schema({
  symbol: {
    type: String,
    required: true
  },
  price: {
    type: Number,
    required: true
  },
  momentum: {
    type: Number,
    required: true
  },
  type: {
    type: String,
    enum: ["BUY", "SHORT"],
    required: true
  }
});

export default mongoose.model("Stock", stockSchema);