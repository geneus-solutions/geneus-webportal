import dotenv from "dotenv";
import connectDB from "../db/Connect.js";
import Stock from "../models/Stock.js";
import { stocks } from "./seedData.js";

dotenv.config();

const seedStocks = async () => {
    try {
        await connectDB();

        await Stock.deleteMany({});
        await Stock.insertMany(stocks);

        console.log("Stocks seeded successfully");
        process.exit();

    } catch (error) {
        console.error(error);
        process.exit(1);
    }
};

seedStocks();