import express from "express";
import {
  submitContact,
  getAllContacts,
  getContactById,
  updateContactStatus,
} from "../controllers/contactController";
import { authenticate, authorizeAdmin } from "../middleware/auth";

const router = express.Router();

// Public routes
router.post("/submit", submitContact as any);

// Protected admin routes
router.get("/", authenticate, authorizeAdmin, getAllContacts as any);
router.get("/:id", authenticate, authorizeAdmin, getContactById as any);
router.put(
  "/:id/status",
  authenticate,
  authorizeAdmin,
  updateContactStatus as any
);

export default router;
