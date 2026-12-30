import adminRoutes from "./routes/admin.js";
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { testDatabase, pool } from "./db.js";

dotenv.config();

const app = express();

app.use(cors({
  origin: process.env.FRONTEND_URL,
  methods: ["GET", "POST", "PUT", "DELETE"],
  allowedHeaders: ["Content-Type", "Authorization"]
}));

app.use(express.json());

app.use("/api/admin", adminRoutes);

app.get("/", (req, res) => {
  res.json({
    message: "Personal Portfolio API is running!"
  });
});

app.get("/api/health", async (req, res) => {
  try {
    await pool.query("SELECT 1");
    res.json({
      status: "OK",
      database: "Connected"
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      status: "Error",
      database: "Disconnected"
    });
  }
});

const PORT = process.env.PORT || 5000;

async function startServer() {
  try {
    await testDatabase();

    app.listen(PORT, "0.0.0.0", () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Database connection failed:", error.message);
    process.exit(1);
  }
}

startServer();

    