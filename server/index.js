import "dotenv/config";
import cors from "cors";
import express from "express";
import { readdirSync } from "fs";
import morgan from "morgan";
import cookieParser from "cookie-parser";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";
import { dirname } from "path";

import connectDB from "./db/Connect.js";
import errorHandler from "./middlewares/errorHandler.js";
import jobRoutes from "./routes/jobRoutes.js";
import fileUploadRoutes from "./routes/fileUploadRoutes.js";
import certificateRoutes from "./routes/certificateRoutes.js";
import internshipCertificateRoutes from "./routes/internshipCertificateRoutes.js";
import offerLetterRoutes from "./routes/offerLetterRoutes.js";

// Manually create __dirname
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();

// for get the ip from the user:-
app.set("trust proxy", true);

// Configure CORS options
const corsOptions = {
  origin: [process.env.FRONTEND_URL, process.env.FRONTEND_URL1],
  methods: "GET,HEAD,PUT,PATCH,POST,DELETE,OPTIONS,CONNECT,TRACE",
  allowedHeaders: [
    "Content-Type",
    "Authorization",
    "X-Content-Type-Options",
    "Accept",
    "X-Requested-With",
    "Origin",
    "Access-Control-Request-Method",
    "Access-Control-Request-Headers",
    "Frontend-URL",
    "x-voucher-token",
  ],
  credentials: true,
  preflightContinue: false,
  optionsSuccessStatus: 204,
  maxAge: 7200,
};

// Apply CORS middleware
app.use(cors(corsOptions));

app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan("dev"));



const routes = readdirSync("./routes");
for (const file of routes) {
  try {
    const routePath = `./routes/${file}`;
    const router = (await import(routePath)).default;
    app.use("/", router);
  } catch (err) {
    console.error(`Failed to load route ${file}:`, err);
  }
}

// cron.schedule('0 4,7,12 * * *', async () => {
//   await checkProfitAndSendMail();
// });

// cron.schedule('* * * * *', async () => {
//   await checkProfitAndSendMail();
// });

// Set up Morgan with a custom log format and write logs to a file
const accessLogStream = fs.createWriteStream(
  path.join(__dirname, "access.log"),
  { flags: "a" }
);
app.use(morgan("combined", { stream: accessLogStream }));

// Error Handler Middleware:-
app.use(errorHandler);

app.use("/api", jobRoutes);

app.use("/api/applications", fileUploadRoutes);

app.use("/api/certificate", certificateRoutes);

app.use("/api/internship-certificate", internshipCertificateRoutes);

app.use("/api/offer-letter", offerLetterRoutes);

// Start the server
const PORT = process.env.PORT || 8000;
app.listen(PORT, "0.0.0.0", async () => {
  await connectDB();
  console.log(`Server is running successfully on PORT ${PORT}`);
 
});
