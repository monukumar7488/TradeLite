const path = require("path");
const hadSystemMongoUrl = Boolean(process.env.MONGO_URL);
// Load backend/.env at the very top and override any pre-existing Windows/OS env vars
const dotenvResult = require("dotenv").config({
  path: path.join(__dirname, ".env"),
  override: true,
});

function getSafeMongoHost(connectionUri) {
  if (!connectionUri) return "unknown";
  try {
    return new URL(connectionUri).host || "unknown";
  } catch {
    return "unknown";
  }
}

const mongoSource =
  dotenvResult.parsed && dotenvResult.parsed.MONGO_URL
    ? hadSystemMongoUrl
      ? "backend/.env (overrode system env)"
      : "backend/.env"
    : process.env.MONGO_URL
    ? "system environment"
    : "missing";

const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const helmet = require("helmet");
const { rateLimit } = require("express-rate-limit");

const { HoldingsModel } = require("./model/HoldingsModel");
const { PositionsModel } = require("./model/PositionsModel");
const { OrdersModel } = require("./model/OrdersModel");
const { UserModel } = require("./model/UserModel");
const { authRoutes } = require("./routes/authRoutes");
const { requireAuth } = require("./middleware/requireAuth");
const {
  startPriceSimulator,
  getAllPrices,
  getStockPrice,
} = require("./services/priceSimulator");

function round2(value) {
  return Math.round(value * 100) / 100;
}

const PORT = process.env.PORT || 3002;
const uri = process.env.MONGO_URL;
const clientOrigins = (process.env.CLIENT_ORIGINS || "http://localhost:3000,http://localhost:3001")
  .split(",")
  .map((origin) => origin.trim().replace(/\/+$/, ""))
  .filter(Boolean);

const app = express();

// Trust Render/cloud reverse proxy so secure cookies work over HTTPS
app.set("trust proxy", 1);

// Add standard HTTP security headers
app.use(helmet());
app.use(cors({ origin: clientOrigins, credentials: true }));
app.use(bodyParser.json());
app.use(cookieParser());

// Rate limit only /auth routes so live price polling is never blocked
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 30,
  standardHeaders: true,
  legacyHeaders: false,
  message: { message: "Too many authentication requests. Please try again later." },
});
app.use("/auth", authLimiter, authRoutes);

// app.get("/addHoldings", async (req, res) => {
//   let tempHoldings = [
//     {
//       name: "BHARTIARTL",
//       qty: 2,
//       avg: 538.05,
//       price: 541.15,
//       net: "+0.58%",
//       day: "+2.99%",
//     },
//     {
//       name: "HDFCBANK",
//       qty: 2,
//       avg: 1383.4,
//       price: 1522.35,
//       net: "+10.04%",
//       day: "+0.11%",
//     },
//     {
//       name: "HINDUNILVR",
//       qty: 1,
//       avg: 2335.85,
//       price: 2417.4,
//       net: "+3.49%",
//       day: "+0.21%",
//     },
//     {
//       name: "INFY",
//       qty: 1,
//       avg: 1350.5,
//       price: 1555.45,
//       net: "+15.18%",
//       day: "-1.60%",
//       isLoss: true,
//     },
//     {
//       name: "ITC",
//       qty: 5,
//       avg: 202.0,
//       price: 207.9,
//       net: "+2.92%",
//       day: "+0.80%",
//     },
//     {
//       name: "KPITTECH",
//       qty: 5,
//       avg: 250.3,
//       price: 266.45,
//       net: "+6.45%",
//       day: "+3.54%",
//     },
//     {
//       name: "M&M",
//       qty: 2,
//       avg: 809.9,
//       price: 779.8,
//       net: "-3.72%",
//       day: "-0.01%",
//       isLoss: true,
//     },
//     {
//       name: "RELIANCE",
//       qty: 1,
//       avg: 2193.7,
//       price: 2112.4,
//       net: "-3.71%",
//       day: "+1.44%",
//     },
//     {
//       name: "SBIN",
//       qty: 4,
//       avg: 324.35,
//       price: 430.2,
//       net: "+32.63%",
//       day: "-0.34%",
//       isLoss: true,
//     },
//     {
//       name: "SGBMAY29",
//       qty: 2,
//       avg: 4727.0,
//       price: 4719.0,
//       net: "-0.17%",
//       day: "+0.15%",
//     },
//     {
//       name: "TATAPOWER",
//       qty: 5,
//       avg: 104.2,
//       price: 124.15,
//       net: "+19.15%",
//       day: "-0.24%",
//       isLoss: true,
//     },
//     {
//       name: "TCS",
//       qty: 1,
//       avg: 3041.7,
//       price: 3194.8,
//       net: "+5.03%",
//       day: "-0.25%",
//       isLoss: true,
//     },
//     {
//       name: "WIPRO",
//       qty: 4,
//       avg: 489.3,
//       price: 577.75,
//       net: "+18.08%",
//       day: "+0.32%",
//     },
//   ];
//   tempHoldings.forEach((item) => {
//     let newHolding = new HoldingsModel({
//         name: item.name,
//         qty: item.qty,
//         avg: item.avg,
//         price: item.price,
//         net: item.day,
//         day: item.day,
//     });
//     newHolding.save();
//   });
//     res.send("Holdings added Done!");
// });

// app.get("/addPositions", async (req, res) => {
//   let tempPositions = [
//     {
//       product: "CNC",
//       name: "EVEREADY",
//       qty: 2,
//       avg: 316.27,
//       price: 312.35,
//       net: "+0.58%",
//       day: "-1.24%",
//       isLoss: true,
//     },
//     {
//       product: "CNC",
//       name: "JUBLFOOD",
//       qty: 1,
//       avg: 3124.75,
//       price: 3082.65,
//       net: "+10.04%",
//       day: "-1.35%",
//       isLoss: true,
//     },
//   ];

//   tempPositions.forEach((item) => {
//     let newPosition = new PositionsModel({
//       product: item.product,
//       name: item.name,
//       qty: item.qty,
//       avg: item.avg,
//       price: item.price,
//       net: item.net,
//       day: item.day,
//       isLoss: item.isLoss,
//     });
//     newPosition.save();
//   });
//   res.send("Positions added Done!");
// });

app.get("/allHoldings", requireAuth, async (req, res) => {
  try {
    const allHoldings = await HoldingsModel.find({ userId: req.user._id });
    return res.json(allHoldings);
  } catch (error) {
    console.error("Failed to fetch holdings:", error);
    return res.status(500).json({ message: "Unable to load holdings." });
  }
});

app.get("/allPositions", requireAuth, async (req, res) => {
  try {
    const allPositions = await PositionsModel.find({ userId: req.user._id });
    return res.json(allPositions);
  } catch (error) {
    console.error("Failed to fetch positions:", error);
    return res.status(500).json({ message: "Unable to load positions." });
  }
});

app.get("/allOrders", requireAuth, async (req, res) => {
  try {
    const allOrders = await OrdersModel.find({ userId: req.user._id }).sort({ createdAt: -1 });
    return res.json(allOrders);
  } catch (error) {
    console.error("Failed to fetch orders:", error);
    return res.status(500).json({ message: "Unable to load orders." });
  }
});

// Execute a BUY or SELL order using the server's current simulated price
app.post("/newOrder", requireAuth, async (req, res) => {
  const body = req.body && typeof req.body === "object" ? req.body : {};
  const symbol =
    typeof body.name === "string" ? body.name.trim().toUpperCase() : "";
  const mode =
    typeof body.mode === "string" ? body.mode.trim().toUpperCase() : "";
  const qty = Number(body.qty);

  if (!symbol) {
    return res.status(400).json({ message: "Stock symbol is required." });
  }

  const liveStock = getStockPrice(symbol);
  if (!liveStock) {
    return res.status(400).json({ message: `Unknown stock symbol: ${symbol}.` });
  }

  if (mode !== "BUY" && mode !== "SELL") {
    return res.status(400).json({ message: "Order mode must be BUY or SELL." });
  }

  if (!Number.isInteger(qty) || qty < 1 || qty > 100000) {
    return res.status(400).json({
      message: "Quantity must be a whole number greater than 0 (max 1,00,000).",
    });
  }

  // If a client sends price, validate it is > 0, but always execute at server LTP
  if (body.price !== undefined) {
    const clientPrice = Number(body.price);
    if (!Number.isFinite(clientPrice) || clientPrice <= 0) {
      return res.status(400).json({ message: "Price must be greater than 0." });
    }
  }

  // Always use the server's live simulated price, ignoring any client-sent price
  const executionPrice = liveStock.price;
  const totalAmount = round2(executionPrice * qty);
  const dayChangeLabel = `${liveStock.changePercent >= 0 ? "+" : ""}${liveStock.changePercent.toFixed(2)}%`;

  try {
    if (mode === "BUY") {
      // Atomically verify sufficient balance and deduct order cost
      const updatedUser = await UserModel.findOneAndUpdate(
        { _id: req.user._id, balance: { $gte: totalAmount } },
        { $inc: { balance: -totalAmount } },
        { returnDocument: "after" }
      );

      if (!updatedUser) {
        const freshUser = await UserModel.findById(req.user._id).select("balance");
        const available = round2(freshUser?.balance ?? 0);
        return res.status(400).json({
          message: `Insufficient funds. Required ₹${totalAmount.toFixed(2)}, available ₹${available.toFixed(2)}.`,
        });
      }

      // Create or update holding (weighted average buy price + updated quantity)
      let holding;
      try {
        const existingHolding = await HoldingsModel.findOne({
          userId: req.user._id,
          name: liveStock.name,
        });

        if (existingHolding) {
          const newQty = existingHolding.qty + qty;
          const newAvg = round2(
            (existingHolding.avg * existingHolding.qty + executionPrice * qty) / newQty
          );
          existingHolding.qty = newQty;
          existingHolding.avg = newAvg;
          existingHolding.price = executionPrice;
          existingHolding.day = dayChangeLabel;
          holding = await existingHolding.save();
        } else {
          holding = await HoldingsModel.create({
            userId: req.user._id,
            name: liveStock.name,
            qty,
            avg: executionPrice,
            price: executionPrice,
            net: "0.00%",
            day: dayChangeLabel,
          });
        }
      } catch (holdingErr) {
        // Refund deducted funds if holding update fails
        await UserModel.findByIdAndUpdate(req.user._id, {
          $inc: { balance: totalAmount },
        });
        throw holdingErr;
      }

      const order = await OrdersModel.create({
        userId: req.user._id,
        name: liveStock.name,
        qty,
        price: executionPrice,
        mode: "BUY",
      });

      return res.status(201).json({
        message: `Bought ${qty} × ${liveStock.name} @ ₹${executionPrice.toFixed(2)}.`,
        order,
        holding,
        balance: round2(updatedUser.balance),
      });
    }

    // SELL flow: verify user owns enough shares before crediting proceeds
    const existingHolding = await HoldingsModel.findOne({
      userId: req.user._id,
      name: liveStock.name,
    });

    if (!existingHolding || existingHolding.qty < qty) {
      const ownedQty = existingHolding ? existingHolding.qty : 0;
      return res.status(400).json({
        message: `Insufficient quantity. You own ${ownedQty} share(s) of ${liveStock.name}.`,
      });
    }

    let updatedHolding = null;
    if (existingHolding.qty === qty) {
      await HoldingsModel.deleteOne({ _id: existingHolding._id });
    } else {
      existingHolding.qty = existingHolding.qty - qty;
      existingHolding.price = executionPrice;
      existingHolding.day = dayChangeLabel;
      updatedHolding = await existingHolding.save();
    }

    const updatedUser = await UserModel.findByIdAndUpdate(
      req.user._id,
      { $inc: { balance: totalAmount } },
      { returnDocument: "after" }
    );

    const order = await OrdersModel.create({
      userId: req.user._id,
      name: liveStock.name,
      qty,
      price: executionPrice,
      mode: "SELL",
    });

    return res.status(201).json({
      message: `Sold ${qty} × ${liveStock.name} @ ₹${executionPrice.toFixed(2)}.`,
      order,
      holding: updatedHolding,
      balance: round2(updatedUser.balance),
    });
  } catch (error) {
    console.error("Order execution failed:", error);
    return res.status(500).json({ message: "Unable to execute order right now." });
  }
});

// Account funds summary & order cashflow transactions (authenticated)
app.get("/funds", requireAuth, async (req, res) => {
  try {
    const [holdings, orders] = await Promise.all([
      HoldingsModel.find({ userId: req.user._id }),
      OrdersModel.find({ userId: req.user._id }).sort({ createdAt: -1 }),
    ]);

    const availableBalance = round2(req.user.balance ?? 100000);
    const usedAmount = round2(
      holdings.reduce((sum, h) => sum + Number(h.avg || 0) * Number(h.qty || 0), 0)
    );

    let totalBought = 0;
    let totalSold = 0;
    const transactions = orders.slice(0, 20).map((order) => {
      const total = round2(Number(order.qty || 0) * Number(order.price || 0));
      if (order.mode === "SELL") {
        totalSold += total;
      } else {
        totalBought += total;
      }
      return {
        _id: order._id,
        name: order.name,
        mode: order.mode,
        qty: order.qty,
        price: order.price,
        total,
        createdAt: order.createdAt,
      };
    });

    // Include remaining orders in aggregate totals if there are > 20
    orders.slice(20).forEach((order) => {
      const total = round2(Number(order.qty || 0) * Number(order.price || 0));
      if (order.mode === "SELL") totalSold += total;
      else totalBought += total;
    });

    return res.json({
      availableBalance,
      usedAmount,
      startingBalance: 100000,
      totalBought: round2(totalBought),
      totalSold: round2(totalSold),
      orderCount: orders.length,
      transactions,
    });
  } catch (error) {
    console.error("Failed to fetch funds:", error);
    return res.status(500).json({ message: "Unable to load funds summary." });
  }
});

// Add virtual funds to user balance (authenticated)
app.post("/funds/deposit", requireAuth, async (req, res) => {
  const amount = round2(Number(req.body?.amount));
  if (!Number.isFinite(amount) || amount <= 0 || amount > 10000000) {
    return res.status(400).json({
      message: "Enter a valid deposit amount between ₹1 and ₹1,00,00,000.",
    });
  }

  try {
    const updatedUser = await UserModel.findByIdAndUpdate(
      req.user._id,
      { $inc: { balance: amount } },
      { returnDocument: "after" }
    );

    return res.json({
      message: `₹${amount.toFixed(2)} added to your virtual balance.`,
      availableBalance: round2(updatedUser.balance),
    });
  } catch (error) {
    console.error("Deposit failed:", error);
    return res.status(500).json({ message: "Unable to add funds right now." });
  }
});

// Withdraw virtual funds from user balance (authenticated)
app.post("/funds/withdraw", requireAuth, async (req, res) => {
  const amount = round2(Number(req.body?.amount));
  if (!Number.isFinite(amount) || amount <= 0) {
    return res.status(400).json({ message: "Enter a valid withdrawal amount greater than 0." });
  }

  try {
    const updatedUser = await UserModel.findOneAndUpdate(
      { _id: req.user._id, balance: { $gte: amount } },
      { $inc: { balance: -amount } },
      { returnDocument: "after" }
    );

    if (!updatedUser) {
      return res.status(400).json({ message: "Withdrawal exceeds available balance." });
    }

    return res.json({
      message: `₹${amount.toFixed(2)} withdrawn from your virtual balance.`,
      availableBalance: round2(updatedUser.balance),
    });
  } catch (error) {
    console.error("Withdrawal failed:", error);
    return res.status(500).json({ message: "Unable to withdraw funds right now." });
  }
});

// Health check endpoint (public, useful for checking server and DB status)
app.get("/health", (req, res) => {
  res.json({
    server: "ok",
    db: mongoose.connection.readyState === 1 ? "connected" : "not connected",
  });
});

// Simulated live stock prices endpoint (authenticated)
app.get("/prices", requireAuth, (req, res) => {
  res.json({
    prices: getAllPrices(),
    updatedAt: new Date().toISOString(),
  });
});

// Return clean JSON errors for malformed JSON bodies or unhandled errors
app.use((err, req, res, next) => {
  if (err && err.type === "entity.parse.failed") {
    return res.status(400).json({ message: "Invalid JSON request body." });
  }
  console.error("Unexpected server error:", err);
  return res.status(500).json({ message: "Internal server error." });
});

// Log connection errors or unexpected disconnects after startup
mongoose.connection.on("error", (err) => {
  console.error("MongoDB connection error:", err.message);
});

mongoose.connection.on("disconnected", () => {
  console.warn("MongoDB disconnected.");
});

// Connect to MongoDB first, then start Express and the price simulator
async function startServer() {
  const mongoHost = getSafeMongoHost(uri);
  console.log(`MONGO_URL source: ${mongoSource} (host: ${mongoHost})`);

  if (!uri) {
    console.error("MongoDB connection failed: MONGO_URL is not set.");
    process.exit(1);
  }

  try {
    await mongoose.connect(uri, { serverSelectionTimeoutMS: 10000 });
    console.log(`MongoDB is connected (host: ${mongoose.connection.host})`);

    app.listen(PORT, () => {
      console.log(`Server is listening on port ${PORT}`);
      startPriceSimulator();
      console.log("Price simulator started");
    });
  } catch (error) {
    console.error("MongoDB connection failed:", error.message);
    process.exit(1);
  }
}

startServer();
