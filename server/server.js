import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import { configDotenv } from "dotenv";
import { errorHandler } from "./data/assets.js";
import { connectDB } from "./config/db.js";
import authRouter from "./routes/auth.routes.js";
import botRouter from "./routes/bot.routes.js";
import fileRouter from "./routes/file.routes.js";

configDotenv();

const app = express();

app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true,
  }),
);

app.use(cookieParser());
app.use(express.json());

app.get("/", (req, res) => {
  return res.json({
    message: "Server is live",
  });
});

app.use("/api/auth", authRouter);
app.use("/api/bots", botRouter);
app.use("/api/files", fileRouter);

connectDB();
app.use(errorHandler);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
