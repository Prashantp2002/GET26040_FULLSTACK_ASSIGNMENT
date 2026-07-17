import express from "express";
import { protect } from "../middleware/auth.middleware.js";
import { getDashboardStats } from "../controllers/agentController.js";

const router = express.Router();

router.get(
  "/dashboard",
  protect,
  getDashboardStats
);

export default router;