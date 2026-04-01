// This file defines the arithmetic operation routes.
// All routes require authentication before allowing access to operations.

import express from "express";
import {
  add,
  subtract,
  multiply,
  divide,
} from "../controllers/arithmetic.controller.js";
import { authenticateToken } from "../middleware/auth.middleware.js";

// Create a new router instance for arithmetic routes
const router = express.Router();

// Define protected routes for arithmetic operations
// Each route uses authentication middleware before calling the respective controller
router.post("/add", authenticateToken, add);
router.post("/subtract", authenticateToken, subtract);
router.post("/multiply", authenticateToken, multiply);
router.post("/divide", authenticateToken, divide);

// Export the router to be used in the main application
export default router;
