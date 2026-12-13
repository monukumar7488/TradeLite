// Simulated live stock price engine for TradeLite (NSE sample stocks).
// Runs in-memory on the backend and updates every 2.5 seconds with small random moves.

const UPDATE_INTERVAL_MS = 2500;
const MAX_HISTORY_TICKS = 30;

// Base prices (in INR) for 14 well-known Indian stocks
const BASE_STOCKS = [
  { name: "RELIANCE", basePrice: 2450.0 },
  { name: "TCS", basePrice: 3890.0 },
  { name: "INFY", basePrice: 1560.0 },
  { name: "HDFCBANK", basePrice: 1640.0 },
  { name: "ITC", basePrice: 435.0 },
  { name: "BHARTIARTL", basePrice: 1210.0 },
  { name: "HINDUNILVR", basePrice: 2420.0 },
  { name: "WIPRO", basePrice: 525.0 },
  { name: "M&M", basePrice: 2180.0 },
  { name: "SBIN", basePrice: 785.0 },
  { name: "TATAPOWER", basePrice: 412.0 },
  { name: "KPITTECH", basePrice: 1490.0 },
  { name: "ONGC", basePrice: 268.0 },
  { name: "QUICKHEAL", basePrice: 515.0 },
];

function round2(value) {
  return Math.round(value * 100) / 100;
}

function formatTickTime(date) {
  const hh = String(date.getHours()).padStart(2, "0");
  const mm = String(date.getMinutes()).padStart(2, "0");
  const ss = String(date.getSeconds()).padStart(2, "0");
  return `${hh}:${mm}:${ss}`;
}

// Compute the next simulated price using a small random percentage change (-0.6% to +0.6%)
function nextSimulatedPrice(currentPrice, basePrice) {
  const randomPctStep = (Math.random() - 0.5) * 0.012;
  const rawNext = currentPrice * (1 + randomPctStep);

  // Keep simulated price within +-15% of basePrice so values stay realistic in long demos
  const minPrice = basePrice * 0.85;
  const maxPrice = basePrice * 1.15;
  const clamped = Math.min(maxPrice, Math.max(minPrice, rawNext));

  return Math.max(1, round2(clamped));
}

// Initialize in-memory stock state with 30 pre-seeded ticks so the chart is immediately useful
function createInitialState() {
  const nowMs = Date.now();

  return BASE_STOCKS.map(({ name, basePrice }) => {
    let price = basePrice;
    const history = [];

    for (let i = MAX_HISTORY_TICKS - 1; i >= 0; i -= 1) {
      price = nextSimulatedPrice(price, basePrice);
      const tickDate = new Date(nowMs - i * UPDATE_INTERVAL_MS);
      history.push({
        time: formatTickTime(tickDate),
        price,
      });
    }

    const change = round2(price - basePrice);
    const changePercent = round2((change / basePrice) * 100);

    return {
      name,
      basePrice,
      price,
      change,
      changePercent,
      isDown: change < 0,
      history,
    };
  });
}

let stocks = createInitialState();
let intervalId = null;

// Advance every stock by one tick and keep only the latest 30 ticks
function tickPrices() {
  const tickTime = formatTickTime(new Date());

  stocks = stocks.map((stock) => {
    const price = nextSimulatedPrice(stock.price, stock.basePrice);
    const change = round2(price - stock.basePrice);
    const changePercent = round2((change / stock.basePrice) * 100);
    const history = [...stock.history, { time: tickTime, price }].slice(
      -MAX_HISTORY_TICKS
    );

    return {
      ...stock,
      price,
      change,
      changePercent,
      isDown: change < 0,
      history,
    };
  });
}

function startPriceSimulator() {
  if (intervalId) return;
  intervalId = setInterval(tickPrices, UPDATE_INTERVAL_MS);
}

function stopPriceSimulator() {
  if (!intervalId) return;
  clearInterval(intervalId);
  intervalId = null;
}

function getAllPrices() {
  return stocks.map((stock) => ({
    name: stock.name,
    basePrice: stock.basePrice,
    price: stock.price,
    change: stock.change,
    changePercent: stock.changePercent,
    isDown: stock.isDown,
    history: stock.history,
  }));
}

function getStockPrice(symbol) {
  if (!symbol || typeof symbol !== "string") return null;
  const normalized = symbol.trim().toUpperCase();
  return stocks.find((stock) => stock.name === normalized) || null;
}

module.exports = {
  startPriceSimulator,
  stopPriceSimulator,
  getAllPrices,
  getStockPrice,
};
