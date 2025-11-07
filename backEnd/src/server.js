import express from "express";
import { connectDB } from "./routes/config/db.js";
import taskRoute from "./routes/taskRouters.js";
import dotenv from "dotenv";

dotenv.config();

const PORT = process.env.PORT || 5001;
const app = express();

// CORS middleware - Allow frontend (port 5173) to access backend
app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "http://localhost:5173");
  res.header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
  res.header("Access-Control-Allow-Headers", "Content-Type, Authorization");

  // Handle preflight requests
  if (req.method === "OPTIONS") {
    return res.sendStatus(200);
  }
  next();
});

// Parse JSON before routes
app.use(express.json());

// Connect DB
connectDB();

// API routes
app.use("/api/tasks", taskRoute);

// Health check (optional for debugging)
app.get("/api/health", (_req, res) => {
  res.json({ ok: true });
});

app.listen(PORT, () => {
  console.log(`Server hoat dong tren ${PORT}`);
});
