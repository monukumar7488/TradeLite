const jwt = require("jsonwebtoken");
const { UserModel } = require("../model/UserModel");

const COOKIE_NAME = "tradelite_session";
const JWT_SECRET = process.env.JWT_SECRET;
const isProduction = process.env.NODE_ENV === "production";
const clearCookieOptions = {
  httpOnly: true,
  secure: isProduction,
  sameSite: isProduction ? "none" : "lax",
  path: "/",
};

if (!JWT_SECRET || JWT_SECRET.length < 32) {
  throw new Error("JWT_SECRET must be set to at least 32 characters.");
}

async function requireAuth(req, res, next) {
  const token = req.cookies[COOKIE_NAME];

  if (!token) {
    return res.status(401).json({ message: "Authentication required." });
  }

  try {
    const payload = jwt.verify(token, JWT_SECRET, { issuer: "tradelite" });
    let user = await UserModel.findById(payload.sub)
      .select("_id email username balance")
      .lean();

    if (!user) {
      res.clearCookie(COOKIE_NAME, clearCookieOptions);
      return res.status(401).json({ message: "Authentication required." });
    }

    // Backfill virtual starting balance in MongoDB for accounts created before Phase 2
    if (typeof user.balance !== "number") {
      user = await UserModel.findOneAndUpdate(
        { _id: user._id, $or: [{ balance: { $exists: false } }, { balance: null }] },
        { $set: { balance: 100000 } },
        { returnDocument: "after" }
      )
        .select("_id email username balance")
        .lean();

      if (!user) {
        user = await UserModel.findById(payload.sub)
          .select("_id email username balance")
          .lean();
      }
    }

    req.user = user;
    return next();
  } catch (error) {
    if (error.name === "JsonWebTokenError" || error.name === "TokenExpiredError") {
      res.clearCookie(COOKIE_NAME, clearCookieOptions);
      return res.status(401).json({ message: "Authentication required." });
    }

    console.error("Authentication check failed:", error);
    return res.status(500).json({ message: "Unable to verify authentication." });
  }
}

module.exports = { COOKIE_NAME, JWT_SECRET, requireAuth };
