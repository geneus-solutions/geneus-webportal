import Order from "../models/Order.js";
import { sendWhatsAppMessage } from "../services/whatsappService.js";

export const getOrders = async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      orders,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const buyOrder = async (req, res) => {
  try {
    const { symbol, price, capital, quantity } = req.body;

    if (!symbol || !price || !capital || !quantity) {
      return res.status(400).json({
        success: false,
        message: "symbol, price, capital and quantity are required",
      });
    }

    const order = await Order.create({
      symbol,
      action: "BUY",
      price,
      capital,
      quantity,
      status: "OPEN",
    });

    try {
      await sendWhatsAppMessage({
        symbol,
        price,
        capital,
        quantity,
      });
    } catch (err) {
      console.error(
        "WhatsApp notification failed:",
        err.response?.data || err.message,
      );
    }

    res.status(201).json({
      success: true,
      message: "BUY order placed successfully",
      order,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const shortOrder = async (req, res) => {
  try {
    const { symbol, price, capital, quantity } = req.body;

    if (!symbol || !price || !capital || !quantity) {
      return res.status(400).json({
        success: false,
        message: "symbol, price, capital and quantity are required",
      });
    }

    const order = await Order.create({
      symbol,
      action: "SHORT",
      price,
      capital,
      quantity,
      status: "OPEN",
    });

    res.status(201).json({
      success: true,
      message: "SHORT ORDER placed successfully",
      order,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const sellOrder = async (req, res) => {
  try {
    const { orderId } = req.body;

    if (!orderId) {
      return res.status(400).json({
        success: false,
        message: "orderId is required",
      });
    }

    const order = await Order.findById(orderId);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found",
      });
    }

    if (order.status !== "OPEN") {
      return res.status(400).json({
        success: false,
        message: "Only OPEN orders can be sold",
      });
    }

    if (order.action !== "BUY") {
      return res.status(400).json({
        success: false,
        message: "SELL is only allowed for BUY orders",
      });
    }

    order.status = "CLOSED";
    order.exitAction = "SELL";

    await order.save();

    res.status(200).json({
      success: true,
      message: "SELL order executed successfully",
      order,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const coverOrder = async (req, res) => {
  try {
    const { orderId } = req.body;

    if (!orderId) {
      return res.status(400).json({
        success: false,
        message: "orderId is required",
      });
    }

    const order = await Order.findById(orderId);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found",
      });
    }

    if (order.status !== "OPEN") {
      return res.status(400).json({
        success: false,
        message: "Only OPEN orders can be covered",
      });
    }

    if (order.action !== "SHORT") {
      return res.status(400).json({
        success: false,
        message: "COVER is only allowed for SHORT orders",
      });
    }

    order.status = "CLOSED";
    order.exitAction = "COVER";

    await order.save();

    res.status(200).json({
      success: true,
      message: "COVER order executed successfully",
      order,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const modifyOrder = async (req, res) => {
  try {
    const { id } = req.params;
    const { capital, quantity, stopLoss, target } = req.body;

    const order = await Order.findById(id);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found",
      });
    }

    if (order.status !== "OPEN") {
      return res.status(400).json({
        success: false,
        message: "Only OPEN orders can be modified",
      });
    }

    if (capital !== undefined) order.capital = capital;
    if (quantity !== undefined) order.quantity = quantity;
    if (stopLoss !== undefined) order.stopLoss = stopLoss;
    if (target !== undefined) order.target = target;

    await order.save();

    res.status(200).json({
      success: true,
      message: "Order modified successfully",
      order,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const cancelOrder = async (req, res) => {
  try {
    const { id } = req.params;

    const order = await Order.findById(id);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found",
      });
    }
    if (order.status !== "OPEN") {
      return res.status(400).json({
        success: false,
        message: "Only OPEN orders can be cancelled",
      });
    }

    order.status = "CANCELLED";
    await order.save();

    res.status(200).json({
      success: true,
      message: "Order cancelled successfully",
      order,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
