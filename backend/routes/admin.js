import express from "express";
// import Admin from "../models/Admin.js";
// import bcrypt from "bcryptjs";
// import jwt from "jsonwebtoken";
// import auth from "../middleware/auth.js";

const router = express.Router();

// POST /api/admin/login - Admin login
router.post("/login", async (req, res) => {
    // TODO: Authenticate admin, return JWT if successful
    res.json({ message: "Admin login (not yet implemented)" });
});

// GET /api/admin/me - Get admin profile (protected)
router.get("/me", /*auth,*/ async (req, res) => {
    // TODO: Return admin profile if authenticated
    res.json({ message: "Admin profile (not yet implemented)" });
});

export default router; 