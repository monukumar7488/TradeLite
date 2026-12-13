# TradeLite — Project Explained (Viva Guide)

This guide explains how every core feature in **TradeLite** works end-to-end (`Dashboard -> axios -> Express route -> MongoDB`) using plain terms so you can explain any part clearly during your college viva.

---

## 1. Login & Authentication (Protected Dashboard)

- **Files involved:** `dashboard/src/components/AuthGate.js`, `dashboard/src/components/Menu.js`, `backend/routes/authRoutes.js`, `backend/middleware/requireAuth.js`, `backend/model/UserModel.js`.
- **How it works:** When you submit the login or signup form in `AuthGate.js` (or `frontend/src/landing_page/auth/AuthPage.js`), `axios` sends a `POST /auth/login` or `POST /auth/signup` request with `{ withCredentials: true }`.
- On the backend, `authRoutes.js` validates the email and password length, checks the bcrypt password hash in MongoDB via `UserModel`, and signs a JWT token stored inside an `HttpOnly` cookie named `tradelite_session`.
- Whenever the dashboard loads or calls a protected endpoint, `AuthGate.js` calls `GET /auth/me`, and `requireAuth.js` verifies the JWT cookie and attaches `req.user` (without `HttpOnly` access from JavaScript, protecting against XSS). If unauthenticated, `AuthGate.js` redirects the user to `/login`, and clicking **Logout** in `Menu.js` calls `POST /auth/logout` to clear the cookie.

---

## 2. Simulated Live Stock Prices & 30-Tick Chart

- **Files involved:** `backend/services/priceSimulator.js`, `backend/index.js`, `dashboard/src/components/GeneralContext.js`, `dashboard/src/components/WatchList.js`, `dashboard/src/components/PriceHistoryChart.js`.
- **How it works:** When the Express server starts in `backend/index.js`, `startPriceSimulator()` runs a `setInterval` every 2.5 seconds in `priceSimulator.js` that applies small random percentage changes (`-0.6%` to `+0.6%`) to 14 Indian stocks and keeps the last 30 price ticks in memory.
- `GeneralContext.js` polls `GET /prices` every 2.5 seconds via `axios` (which passes `requireAuth`) and stores the live prices in React Context so the entire dashboard shares one live feed.
- `WatchList.js` displays each stock's live price, change, and percentage change in green or red, and clicking any stock passes its 30-tick `history` array into `PriceHistoryChart.js` to render and update a Chart.js line chart.

---

## 3. Placing a BUY / SELL Order

- **Files involved:** `dashboard/src/components/BuyActionWindow.js`, `dashboard/src/components/GeneralContext.js`, `backend/index.js`, `backend/model/UserModel.js`, `backend/model/HoldingsModel.js`, `backend/model/OrdersModel.js`.
- **How it works:** Hovering a stock in the watchlist and clicking **B** or **S** opens `BuyActionWindow.js`, which sends `POST /newOrder` with `{ name, qty, mode }` via `axios`.
- In `backend/index.js`, the server validates the symbol, mode (`BUY` or `SELL`), and positive integer quantity, then looks up the current simulated price directly on the server (`getStockPrice(symbol)`) so the client cannot fake a lower price.
- For **BUY**, MongoDB atomically checks `balance >= totalAmount` and deducts the cost from `UserModel`, creates or updates the weighted average price and quantity in `HoldingsModel`, and saves an order record in `OrdersModel`; for **SELL**, it verifies the user owns enough shares in `HoldingsModel`, reduces or deletes the holding, credits `UserModel.balance`, and logs the order (returning a `400` `{ message }` error to the modal if funds or shares are insufficient).

---

## 4. Holdings & Live P&L (+ Summary Charts)

- **Files involved:** `dashboard/src/components/Holdings.js`, `dashboard/src/components/Summary.js`, `dashboard/src/components/PortfolioCharts.js`, `backend/index.js`, `backend/model/HoldingsModel.js`.
- **How it works:** `Holdings.js` and `Summary.js` call `GET /allHoldings` via `axios` whenever the page loads or `ordersVersion` increments after a trade, and `backend/index.js` queries `HoldingsModel.find({ userId: req.user._id })` from MongoDB.
- On the dashboard, each holding's stored quantity (`qty`) and average buy price (`avg`) are paired with the live simulated price (`pricesMap[stock.name]`) from `GeneralContext.js` to compute `Current Value = livePrice * qty` and `P&L = Current Value - (avg * qty)` in real time.
- `Holdings.js` displays total invested, current value, and total P&L at the top, while `Summary.js` passes those live holdings into `PortfolioCharts.js` to render a Chart.js **Allocation Doughnut Chart** and **Holdings P&L Bar Chart**.

---

## 5. Funds & Transaction Summary

- **Files involved:** `dashboard/src/components/Funds.js`, `backend/index.js`, `backend/model/UserModel.js`, `backend/model/HoldingsModel.js`, `backend/model/OrdersModel.js`.
- **How it works:** Every new user starts with `balance: 100000` (`₹1,00,000`) stored on their `UserModel` document in MongoDB.
- When you open the **Funds** page (or **Summary**), `Funds.js` calls `GET /funds` via `axios`, and `backend/index.js` calculates `availableBalance` from `UserModel`, `usedAmount` from the invested cost of current `HoldingsModel` records, and recent cashflow transactions from `OrdersModel`.
- Clicking **Add funds** or **Withdraw** sends `POST /funds/deposit` or `POST /funds/withdraw` to update `UserModel.balance` in MongoDB and refreshes the page immediately.

---

## 6. Order History Filters & Sorting

- **Files involved:** `dashboard/src/components/Orders.js`, `backend/index.js`, `backend/model/OrdersModel.js`.
- **How it works:** `Orders.js` fetches `GET /allOrders` via `axios`, which queries `OrdersModel.find({ userId: req.user._id }).sort({ createdAt: -1 })` from MongoDB and returns all executed trades for the logged-in user.
- Inside `Orders.js`, `useMemo` filters the list by order type (`BUY` / `SELL`), stock name substring, and `From`/`To` date range, then sorts by whichever MUI `TableSortLabel` column header the user clicked (`Instrument`, `Type`, `Qty.`, `Price`, `Value`, or `Placed`).
- The filtered and sorted rows are rendered using Material UI table components (`TableContainer`, `Table`, `TableHead`, `TableBody`, `TableRow`, `TableCell`, and `Chip`).
