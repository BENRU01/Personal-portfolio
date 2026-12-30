import crypto from "crypto";
import { pool } from "../db.js";

export async function authenticateAdmin(req, res, next) {
  try {
    const authorization = req.headers.authorization || "";
    const token = authorization.replace(/^Bearer\s+/i, "").trim();

    if (!token) {
      return res.status(401).json({
        message: "Unauthenticated"
      });
    }

    const tokenHash = crypto
      .createHash("sha256")
      .update(token)
      .digest("hex");

    const result = await pool.query(
      `SELECT id, username, token_hash, updated_at
       FROM admins
       WHERE token_hash = $1
       LIMIT 1`,
      [tokenHash]
    );

    const admin = result.rows[0];

    if (!admin) {
      return res.status(401).json({
        message: "Unauthenticated"
      });
    }

    const tokenExpired =
      !admin.updated_at ||
      new Date(admin.updated_at).getTime() <
        Date.now() - 8 * 60 * 60 * 1000;

    if (tokenExpired) {
      await pool.query(
        `UPDATE admins
         SET token_hash = NULL
         WHERE id = $1`,
        [admin.id]
      );

      return res.status(401).json({
        message: "Session expired. Please sign in again."
      });
    }

    req.admin = {
      id: admin.id,
      username: admin.username
    };

    next();
  } catch (error) {
    console.error("Authentication error:", error.message);

    return res.status(500).json({
      message: "Authentication failed."
    });
  }
}