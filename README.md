# TradeLite

> **Simple trading for everyone**

TradeLite is a Zerodha-inspired simulated stock trading platform built with the MERN stack (`MongoDB`, `Express`, `React`, `Node.js`). It includes a public marketing website (`frontend/`), an authenticated trading dashboard (`dashboard/`), and an Express + MongoDB REST API (`backend/`).

> **Note:** This is a college/learning project. All stock prices, order executions, and account balances are simulated and do not connect to a real stock exchange or broker.

---

## Features

- **Public Marketing Site & Auth (`frontend/`, port `3000`):** Home, Products, Pricing, About, Support, Signup, and Login pages.
- **Secure Cookie-Based Authentication:** Passwords hashed with `bcryptjs`, JWT tokens stored in an `HttpOnly` cookie (`tradelite_session`), security headers via `helmet`, and rate limiting on `/auth` endpoints.
- **Simulated Live Market Prices:** Backend price simulator (`backend/services/priceSimulator.js`) updates 14 NSE stocks every 2.5 seconds; the dashboard watchlist polls `GET /prices` and plots a live 30-tick Chart.js line chart for the selected stock.
- **Working Order Execution & Virtual Funds:** Every user starts with `₹1,00,000` virtual cash. `BUY` orders check and deduct funds and update weighted-average holdings; `SELL` orders verify owned shares, reduce/remove holdings, and credit proceeds using the server's current simulated price.
- **Live Holdings & P&L:** Holdings calculate live market value, unrealized P&L, net change, and day change in real time, with total invested, current value, and total P&L at the top.
- **Summary Overview & Charts:** Portfolio overview cards paired with a Chart.js **Allocation Doughnut Chart** and **Holdings P&L Bar Chart**.
- **Filterable & Sortable Order History:** MUI Table on `/orders` with filters for order type (`BUY`/`SELL`), stock name, date range, and sortable columns.
- **Funds & Transaction Summary:** View available balance, used amount, deposit/withdraw virtual cash, and inspect recent order cashflows.

---

## Screenshots

- `[Screenshot Placeholder: Marketing Home Page]`
- `[Screenshot Placeholder: Trading Dashboard Summary & Live Watchlist]`
- `[Screenshot Placeholder: Holdings Live P&L & Orders Filters]`

---

## Project Layout

| Directory | Port | Description |
| --- | --- | --- |
| `backend/` | `3002` | Express API, Mongoose models, JWT auth, price simulator, and demo seed script |
| `frontend/` | `3000` | Public marketing website and signup/login pages |
| `dashboard/` | `3001` | Authenticated trading dashboard with MUI and Chart.js |

---

## Requirements

- Node.js (v18+ recommended) and npm
- MongoDB (local MongoDB or MongoDB Atlas connection string)

---

## Setup & Installation

### 1. Configure `backend/.env`

Create `backend/.env` (kept out of git via `.gitignore`):

```env
MONGO_URL=mongodb://127.0.0.1:27017/tradelite
PORT=3002
JWT_SECRET=replace-with-a-64-char-random-hex-secret
CLIENT_ORIGINS=http://localhost:3000,http://localhost:3001
```

Generate a strong `JWT_SECRET` locally:

```powershell
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

### 2. Install Dependencies

```powershell
cd backend
npm install

cd ..\frontend
npm install

cd ..\dashboard
npm install
```

### 3. Seed Demo Data (Recommended before demo)

```powershell
cd backend
npm run seed
```

This creates/resets the demo account:
- **Email:** `demo@tradelite.com`
- **Password:** `Demo@1234`

### 4. Run All Three Apps

Open three separate terminals:

```powershell
# Terminal 1 - Backend API (http://localhost:3002)
cd backend
npm start

# Terminal 2 - Marketing Website (http://localhost:3000)
cd frontend
npm start

# Terminal 3 - Trading Dashboard (http://localhost:3001)
cd dashboard
npm start
```

---

## API Reference

Base URL: `http://localhost:3002` (protected routes require the `tradelite_session` HttpOnly cookie).

| Method | Route | Auth | Description |
| --- | --- | --- | --- |
| `POST` | `/auth/signup` | No | Register a user (`email`, `username`, `password`) with ₹1,00,000 virtual balance |
| `POST` | `/auth/login` | No | Authenticate user and set `tradelite_session` cookie |
| `POST` | `/auth/logout` | No | Clear the session cookie |
| `GET` | `/auth/me` | Yes | Return logged-in user profile and balance |
| `GET` | `/prices` | Yes | Return 14 simulated Indian stock prices and last 30 ticks per stock |
| `GET` | `/allHoldings` | Yes | Return all holdings belonging to the current user |
| `GET` | `/allPositions` | Yes | Return open positions belonging to the current user |
| `GET` | `/allOrders` | Yes | Return all executed orders for the current user (newest first) |
| `POST` | `/newOrder` | Yes | Execute `BUY` or `SELL` at server's live simulated price, updating balance & holdings |
| `GET` | `/funds` | Yes | Return available balance, used amount, totals, and recent order transactions |
| `POST` | `/funds/deposit` | Yes | Add virtual funds to user balance |
| `POST` | `/funds/withdraw` | Yes | Withdraw virtual funds (up to available balance) |

---

## Demo Script (Live Exam Walkthrough)

1. **Seed fresh demo state:** Run `npm run seed` in `backend/` and start all three apps (`backend`, `frontend`, `dashboard`).
2. **Show the marketing site (`http://localhost:3000`):** Briefly walk through Home, Products, and Pricing, then click **Login**.
3. **Sign in on the dashboard (`http://localhost:3001`):** Log in with `demo@tradelite.com` / `Demo@1234` (or create a brand-new user on `/signup` to show `₹1,00,000` starting cash).
4. **Show live market simulation:** Point out the **Watchlist** on the left updating prices, changes, and `%` changes every 2.5 seconds in green/red, and click two different stocks to update the **30-tick Chart.js line chart**.
5. **Place a BUY order & show error validation:** Hover over a stock, click **B**, buy `2` shares, and show the success toast. Then try buying `500` shares of `TCS` to demonstrate the `Insufficient funds` server validation error inside the modal.
6. **Inspect Summary & Holdings:** Show the **Allocation Doughnut Chart** and **Holdings P&L Bar Chart** on **Summary**, then open **Holdings** to show live P&L and day change updating with simulated ticks.
7. **Inspect Funds, Orders & SELL:** Open **Funds** to verify available balance, used amount, and transaction summary; open **Orders** to filter by `BUY`/`SELL`, stock name, or date range and sort columns; sell `1` share from the watchlist and finally click **Logout** in the top bar (confirming redirect to `/login`).

---

## Credits

Inspired by the Apna College Zerodha project.

---

## Limitations

- Market prices are randomly simulated in server memory (`priceSimulator.js`) and reset when the backend restarts; they do not reflect real NSE/BSE feeds.
- Orders execute immediately as simulated market orders against a virtual INR balance; there is no limit-order matching engine, brokerage tax calculation, or real exchange/payment integration.
