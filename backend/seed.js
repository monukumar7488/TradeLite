// Seed script for TradeLite live demo:
// Creates (or resets) demo@tradelite.com with sample holdings, positions, and orders.
const path = require("path");
require("dotenv").config({ path: path.join(__dirname, ".env"), override: true });
const bcrypt = require("bcryptjs");
const mongoose = require("mongoose");

const { UserModel } = require("./model/UserModel");
const { HoldingsModel } = require("./model/HoldingsModel");
const { PositionsModel } = require("./model/PositionsModel");
const { OrdersModel } = require("./model/OrdersModel");

const DEMO_EMAIL = "demo@tradelite.com";
const DEMO_USERNAME = "demo_trader";
const DEMO_PASSWORD = "Demo@1234";
const STARTING_BALANCE = 100000;

async function seedDemoData() {
  const uri = process.env.MONGO_URL;
  if (!uri) {
    throw new Error("MONGO_URL is missing in backend/.env");
  }

  await mongoose.connect(uri);
  console.log("Connected to MongoDB for seeding...");

  const passwordHash = await bcrypt.hash(DEMO_PASSWORD, 12);

  // Sample holdings matching stocks in services/priceSimulator.js
  const sampleHoldings = [
    { name: "RELIANCE", qty: 4, avg: 2380.0, price: 2450.0, net: "+2.94%", day: "+0.85%" },
    { name: "TCS", qty: 3, avg: 3820.0, price: 3890.0, net: "+1.83%", day: "+0.42%" },
    { name: "INFY", qty: 5, avg: 1595.0, price: 1560.0, net: "-2.19%", day: "-0.65%" },
    { name: "ITC", qty: 15, avg: 420.0, price: 435.0, net: "+3.57%", day: "+0.90%" },
  ];

  const investedCost = sampleHoldings.reduce((sum, h) => sum + h.avg * h.qty, 0);
  const availableBalance = Math.round((STARTING_BALANCE - investedCost) * 100) / 100;

  let user = await UserModel.findOne({ email: DEMO_EMAIL });
  if (!user) {
    user = await UserModel.create({
      email: DEMO_EMAIL,
      username: DEMO_USERNAME,
      passwordHash,
      balance: availableBalance,
    });
  } else {
    user.username = DEMO_USERNAME;
    user.passwordHash = passwordHash;
    user.balance = availableBalance;
    await user.save();
  }

  // Reset existing demo holdings, positions, and orders so seeding is idempotent
  await Promise.all([
    HoldingsModel.deleteMany({ userId: user._id }),
    PositionsModel.deleteMany({ userId: user._id }),
    OrdersModel.deleteMany({ userId: user._id }),
  ]);

  await HoldingsModel.insertMany(
    sampleHoldings.map((item) => ({ ...item, userId: user._id }))
  );

  const samplePositions = [
    {
      userId: user._id,
      product: "CNC",
      name: "EVEREADY",
      qty: 2,
      avg: 316.25,
      price: 322.4,
      net: "+1.94%",
      day: "+1.20%",
      isLoss: false,
    },
    {
      userId: user._id,
      product: "MIS",
      name: "JUBLFOOD",
      qty: 3,
      avg: 612.0,
      price: 604.5,
      net: "-1.23%",
      day: "-0.85%",
      isLoss: true,
    },
  ];
  await PositionsModel.insertMany(samplePositions);

  const now = Date.now();
  const oneDay = 24 * 60 * 60 * 1000;
  const sampleOrders = [
    {
      userId: user._id,
      name: "RELIANCE",
      qty: 4,
      price: 2380.0,
      mode: "BUY",
      createdAt: new Date(now - 3 * oneDay),
      updatedAt: new Date(now - 3 * oneDay),
    },
    {
      userId: user._id,
      name: "TCS",
      qty: 3,
      price: 3820.0,
      mode: "BUY",
      createdAt: new Date(now - 2 * oneDay),
      updatedAt: new Date(now - 2 * oneDay),
    },
    {
      userId: user._id,
      name: "INFY",
      qty: 7,
      price: 1595.0,
      mode: "BUY",
      createdAt: new Date(now - 1 * oneDay),
      updatedAt: new Date(now - 1 * oneDay),
    },
    {
      userId: user._id,
      name: "INFY",
      qty: 2,
      price: 1610.0,
      mode: "SELL",
      createdAt: new Date(now - 6 * 60 * 60 * 1000),
      updatedAt: new Date(now - 6 * 60 * 60 * 1000),
    },
    {
      userId: user._id,
      name: "ITC",
      qty: 15,
      price: 420.0,
      mode: "BUY",
      createdAt: new Date(now - 2 * 60 * 60 * 1000),
      updatedAt: new Date(now - 2 * 60 * 60 * 1000),
    },
  ];
  await OrdersModel.insertMany(sampleOrders);

  console.log("\n=== TradeLite Demo Data Seeded ===");
  console.log(`Email:             ${DEMO_EMAIL}`);
  console.log(`Password:          ${DEMO_PASSWORD}`);
  console.log(`Available Balance: ₹${availableBalance.toLocaleString("en-IN")}`);
  console.log(`Holdings seeded:   ${sampleHoldings.length}`);
  console.log(`Positions seeded:  ${samplePositions.length}`);
  console.log(`Orders seeded:     ${sampleOrders.length}`);
  console.log("==================================\n");

  await mongoose.disconnect();
}

seedDemoData().catch(async (error) => {
  console.error("Seed failed:", error.message);
  await mongoose.disconnect();
  process.exit(1);
});
