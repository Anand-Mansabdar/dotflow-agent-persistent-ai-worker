import { Router } from "express";
import {
  createBot,
  deleteBot,
  getBot,
  listBots,
} from "../controllers/bot.controller.js";
import { authMiddleware } from "../middlewares/auth.middleware.js";

const botRouter = Router();

// Middleware addition
botRouter.use(authMiddleware);

botRouter.get("/", listBots);
botRouter.post("/", createBot);
botRouter.get("/:id", getBot);
botRouter.delete("/:id", deleteBot);

export default botRouter;
