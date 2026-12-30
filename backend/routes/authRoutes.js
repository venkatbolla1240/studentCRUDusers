const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const { authenticate } = require("../middleware/auth");

const router = express.Router();

// Login for pre-created Admin and User accounts. Public registration is intentionally disabled.
router.post("/login", async (req, res) => {
    try {
        const email = String(req.body.email || "").trim().toLowerCase();
        const password = String(req.body.password || "");
        if (!email || !password) return res.status(400).json({ message: "Email and password are required" });

        const account = await User.findOne({ email }).select("+password");
        if (!account || !(await bcrypt.compare(password, account.password))) {
            return res.status(401).json({ message: "Invalid email or password" });
        }

        const token = jwt.sign(
            { id: account._id.toString(), email: account.email, role: account.role, username: account.username },
            process.env.JWT_SECRET,
            { expiresIn: "12h" }
        );
        res.json({ token, user: { username: account.username, email: account.email, role: account.role } });
    } catch (error) {
        res.status(500).json({ message: "Login failed" });
    }
});

router.get("/profile", authenticate, (req, res) => {
    res.json({ user: { username: req.user.username, email: req.user.email, role: req.user.role } });
});

module.exports = router;
