import Stock from "../models/Stock.js";

export const getStocksData = async () => {
  const buyCandidates = await Stock.find({ type: "BUY" });

  const shortCandidates = await Stock.find({ type: "SHORT" });

  return {
    buyCandidates,
    shortCandidates,
  };
};

export default {
  getStocksData,
};