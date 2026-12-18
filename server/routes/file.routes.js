import { Router } from "express";
import { authMiddleware } from "../middlewares/auth.middleware.js";
import {
  deleteFile,
  downloadFile,
  listFiles,
} from "../controllers/file.controller.js";

const fileRouter = Router();

fileRouter.use(authMiddleware);

fileRouter.get("/", listFiles);
fileRouter.get("/:id/download", downloadFile);
fileRouter.get("/:id", deleteFile);

export default fileRouter;
