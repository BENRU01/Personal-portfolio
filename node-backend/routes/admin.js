import express from "express";
import crypto from "crypto";
import bcrypt from "bcryptjs";
import { pool } from "../db.js";
import { authenticateAdmin } from "../middleware/auth.js";

const router = express.Router();

// ADMIN LOGIN
router.post("/login", async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(422).json({
        message: "Username and password are required."
      });
    }

    const result = await pool.query(
      "SELECT id, username, password FROM admins WHERE username = $1 LIMIT 1",
      [username]
    );

    const admin = result.rows[0];

    if (!admin || !(await bcrypt.compare(password, admin.password))) {
      return res.status(422).json({
        message: "Incorrect username or password"
      });
    }

    const token = crypto.randomBytes(32).toString("hex");

    const tokenHash = crypto
      .createHash("sha256")
      .update(token)
      .digest("hex");

    await pool.query(
      `UPDATE admins
       SET token_hash = $1, updated_at = NOW()
       WHERE id = $2`,
      [tokenHash, admin.id]
    );

    res.json({
      token,
      username: admin.username
    });

  } catch (error) {
    console.error("Login error:", error.message);
    res.status(500).json({
      message: "Login failed."
    });
  }
});

// ADMIN LOGOUT
router.post("/logout", authenticateAdmin, async (req, res) => {
  try {
    await pool.query(
      "UPDATE admins SET token_hash = NULL WHERE id = $1",
      [req.admin.id]
    );

    res.status(204).end();

  } catch (error) {
    console.error("Logout error:", error.message);
    res.status(500).json({
      message: "Logout failed."
    });
  }
});

export default router;