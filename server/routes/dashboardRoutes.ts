import express from "express";
import {
  getDashboardMetrics,
  getRecentActivities,
  getApiUsageBreakdown,
  updateMetrics,
  getDashboardData,
} from "../controllers/dashboardController";
import { authenticate, authorizeAdmin } from "../middleware/auth";

const router = express.Router();

// Protected routes
router.get("/metrics", authenticate, getDashboardMetrics as any);
router.get("/activities", authenticate, getRecentActivities as any);
router.get("/api-usage", authenticate, getApiUsageBreakdown as any);
router.get("/data", authenticate, getDashboardData as any);

// Admin-only routes
router.post("/metrics", authenticate, authorizeAdmin, updateMetrics as any);

export default router;
