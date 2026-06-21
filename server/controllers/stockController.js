import { getStocksData } from "../services/stockService.js";

export const getStocks = async (req, res) => {
  try {
    const data = await getStocksData();

    res.status(200).json({
      success: true,
      ...data,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};