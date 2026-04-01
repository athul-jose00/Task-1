// This file sets up and starts the Express server for the application.
// It configures middleware, routes, and server listening.

import express from "express";
import dotenv from "dotenv";
import authRoutes from "./routes/auth.routes.js";
import arithmeticRoutes from "./routes/arithmetic.routes.js";

// Load environment variables from .env file
dotenv.config({ quiet: true });

// Set the port for the server, defaulting to 5000 if not specified
const PORT = process.env.PORT || 3000;

// Create an instance of the Express application
const app = express();

// Configure middleware to parse JSON request bodies
app.use(express.json());

// health check
app.get("/", (req, res) => {
  res.send("RapidRise Task 1 API is Running");
});

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/arithmetic", arithmeticRoutes);

// Start the server and listen on the specified port
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
