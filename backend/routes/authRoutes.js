const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { Router } = require("express");
const { COOKIE_NAME, JWT_SECRET, requireAuth } = require("../middleware/requireAuth");
const { UserModel } = require("../model/UserModel");

const router = Router();
const TOKEN_MAX_AGE = 24 * 60 * 60 * 1000;
const isProduction = process.env.NODE_ENV === "production";
// Cross-domain cookies (Vercel -> Render) require sameSite: "none" and secure: true in production
const cookieOptions = {
  httpOnly: true,
  secure: isProduction,
  sameSite: isProduction ? "none" : "lax",
  path: "/",
  maxAge: TOKEN_MAX_AGE,
};

function publicUser(user) {
  return {
    id: user._id,
    email: user.email,
    username: user.username,
    balance: typeof user.balance === "number" ? user.balance : 100000,
  };
}

function setAuthCookie(res, user) {
  const token = jwt.sign({ sub: user._id.toString() }, JWT_SECRET, {
    expiresIn: "24h",
    issuer: "tradelite",
  });
  res.cookie(COOKIE_NAME, token, cookieOptions);
}

router.post("/signup", async (req, res) => {
  const body = req.body && typeof req.body === "object" ? req.body : {};
  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  const username = typeof body.username === "string" ? body.username.trim() : "";
  const password = typeof body.password === "string" ? body.password : "";

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ message: "Enter a valid email address." });
  }
  if (username.length < 2 || username.length > 40) {
    return res.status(400).json({ message: "Username must be between 2 and 40 characters." });
  }
  const passwordBytes = Buffer.byteLength(password, "utf8");
  if (passwordBytes < 8 || passwordBytes > 72) {
    return res.status(400).json({ message: "Password must be 8 to 72 bytes long." });
  }

  try {
    const passwordHash = await bcrypt.hash(password, 12);
    const user = await UserModel.create({ email, username, passwordHash });
    setAuthCookie(res, user);
    return res.status(201).json({ user: publicUser(user) });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({ message: "An account with this email already exists." });
    }

    console.error("Account registration failed:", error);
    return res.status(500).json({ message: "Unable to create account." });
  }
});

router.post("/login", async (req, res) => {
  const body = req.body && typeof req.body === "object" ? req.body : {};
  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  const password = typeof body.password === "string" ? body.password : "";

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ message: "Enter a valid email address." });
  }
  if (password.length < 8 || password.length > 72) {
    return res.status(400).json({ message: "Password must be 8 to 72 characters long." });
  }

  try {
    const user = await UserModel.findOne({ email }).select("+passwordHash");
    const passwordMatches = user && await bcrypt.compare(password, user.passwordHash);

    if (!passwordMatches) {
      return res.status(401).json({ message: "Invalid email or password." });
    }

    setAuthCookie(res, user);
    return res.json({ user: publicUser(user) });
  } catch (error) {
    console.error("Login failed:", error);
    return res.status(500).json({ message: "Unable to sign in." });
  }
});

router.post("/logout", (req, res) => {
  res.clearCookie(COOKIE_NAME, {
    httpOnly: true,
    secure: isProduction,
    sameSite: isProduction ? "none" : "lax",
    path: "/",
  });
  return res.status(204).end();
});

router.get("/me", requireAuth, (req, res) => {
  res.json({ user: publicUser(req.user) });
});

module.exports = { authRoutes: router };
