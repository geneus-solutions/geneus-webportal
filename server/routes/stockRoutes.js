import express from "express";
const router = express.Router();

import { getStocks } from "../controllers/stockController.js";

router.get("/stocks", getStocks);

export default router;