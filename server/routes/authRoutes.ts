import express, { RequestHandler } from "express";
import { register, login, getCurrentUser } from "../controllers/authController";
import { authenticate } from "../middleware/auth";

const router = express.Router();

// Register a new user
router.post("/register", register as RequestHandler);

// Login user
router.post("/login", login as RequestHandler);

// Get current user (protected route)
router.get("/me", authenticate, getCurrentUser as RequestHandler);

export default router;
