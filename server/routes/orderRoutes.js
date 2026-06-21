import express from "express";
import {
  getOrders,
  buyOrder,
  shortOrder,
  sellOrder,
  coverOrder,
  modifyOrder,
  cancelOrder,
} from "../controllers/orderController.js";

const router = express.Router();

router.get("/orders", getOrders);
router.post("/orders/buy", buyOrder);
router.post("/orders/short", shortOrder);
router.post("/orders/sell", sellOrder);
router.post("/orders/cover", coverOrder);
router.put("/orders/:id", modifyOrder);
router.delete("/orders/:id", cancelOrder);

export default router;
