// This file defines the authentication routes for the application.
// It handles user login requests.

import express from "express";
import { login } from "../controllers/auth.controller.js";

// Create a new router instance for authentication routes
const router = express.Router();

// Define the login route that accepts POST requests
// Calls the login controller to handle authentication
router.post("/login", login);

// Export the router to be used in the main application
export default router;
