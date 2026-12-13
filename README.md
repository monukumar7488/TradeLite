# TradeLite

> **Simple trading for everyone**

TradeLite is a Zerodha-inspired simulated stock trading platform built with the MERN stack (`MongoDB`, `Express`, `React`, `Node.js`). It includes a public marketing website (`frontend/`), an authenticated trading dashboard (`dashboard/`), and an Express + MongoDB REST API (`backend/`).

> **Note:** This is a college/learning project. All stock prices, order executions, and account balances are simulated and do not connect to a real stock exchange or broker.

---

## Live Demo
- Website: https://trade-lite-u5fh.vercel.app/
- Demo login: demo@tradelite.com / Demo@1234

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
# Terminal 1 - Backend API (http://localhost:3002; use "npm run dev" for auto-reload)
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

## Deployment

TradeLite can be deployed cleanly using **MongoDB Atlas** (database), **Render** (Node.js backend), and **Vercel** (frontend + dashboard React apps).

### 1. MongoDB Atlas
1. Create a free M0 cluster on MongoDB Atlas.
2. Under **Database Access**, create a database user with read/write permissions and note its username and password.
3. Under **Network Access**, add `0.0.0.0/0` so Render's dynamic IPs can connect.
4. Copy the connection string (`MONGO_URL`) and replace `<username>` and `<password>`.

### 2. Deploy in Order (Backend → Dashboard → Frontend → Update Backend)

#### Step A: Deploy Backend on Render
- Create a **New Web Service** from your GitHub repo.
- **Root Directory:** `backend`
- **Build Command:** `npm install`
- **Start Command:** `npm start`
- **Environment Variables:**
  - `MONGO_URL` = your MongoDB Atlas connection string
  - `JWT_SECRET` = a 32+ character random hex secret
  - `NODE_ENV` = `production`
  - `CLIENT_ORIGINS` = `http://localhost:3000,http://localhost:3001` (update after deploying Vercel)
- Wait for deploy and test `https://tradelite-a505.onrender.com/health` → should return `{"server":"ok","db":"connected"}`.

#### Step B: Deploy Dashboard on Vercel (First-Party Cookie Proxy)
- Create a new Vercel project from the same repo.
- **Root Directory:** `dashboard`
- **Framework Preset:** `Create React App` (`npm run build`, output `build`)
- **Environment Variables:**
  - `REACT_APP_API_URL` = `/api` *(important — do **not** put the Render URL here)*
  - `REACT_APP_FRONTEND_URL` = `https://<your-frontend-url>.vercel.app` (update after Step C)
- **Why `/api` and `dashboard/vercel.json` matter (Third-Party Cookies):**
  - Browsers such as Samsung Internet, Safari, and Incognito mode block **third-party cookies** when the dashboard (`*.vercel.app`) sends requests directly to a different domain (`*.onrender.com`).
  - `dashboard/vercel.json` contains a rewrite rule (`/api/:path*` → `https://tradelite-a505.onrender.com/:path*`) placed **before** the SPA catch-all rule.
  - Because `REACT_APP_API_URL=/api`, the browser sends auth and trading requests to the dashboard's own Vercel domain, and login/signup happen on the dashboard itself — making `tradelite_session` a **first-party cookie** (`httpOnly: true, secure: true, sameSite: "lax"`).
- Note the deployed URL (e.g. `https://tradelite-dashboard.vercel.app`).

#### Step C: Deploy Marketing Frontend on Vercel
- Create a second Vercel project from the same repo.
- **Root Directory:** `frontend`
- **Framework Preset:** `Create React App` (`npm run build`, output `build`)
- **Environment Variables:**
  - `REACT_APP_DASHBOARD_URL` = `https://tradelite-dashboard.vercel.app`
- Note: All Login and Open Account buttons on the marketing site link directly to `${REACT_APP_DASHBOARD_URL}/login` and `/signup` so the session cookie is always set on the dashboard's own domain.

#### Step D: Update `CLIENT_ORIGINS` & Redeploy Backend
- In Render → **Environment**, set:
  `CLIENT_ORIGINS=https://tradelite-site.vercel.app,https://tradelite-dashboard.vercel.app`
  *(exact URLs, comma-separated, no trailing slashes)*.
- Trigger a manual redeploy on Render (and redeploy dashboard if `REACT_APP_FRONTEND_URL` was updated after Step C).

### Troubleshooting
- **CORS error in browser console:** Check `CLIENT_ORIGINS` on Render matches your exact `https://...vercel.app` origins with no trailing `/` and no spaces breaking URLs.
- **"Unable to load prices" or cookie not saved on Safari / Samsung Internet / Incognito:** Verify `REACT_APP_API_URL` on Vercel's dashboard project is set to `/api` (not the Render URL), `dashboard/vercel.json` rewrites `/api/:path*` to your Render URL before `/(.*)`, and `NODE_ENV=production` is set on Render (`sameSite: "lax"`, `secure: true`).
- **404 on refreshing `/orders` or `/holdings`:** Both `frontend/` and `dashboard/` include `vercel.json` and `public/_redirects` to rewrite all routes to `/index.html`. Ensure the Vercel **Root Directory** is set to `frontend` or `dashboard` respectively.
- **Slow first request (~50s):** Render's free tier spins down idle web services after 15 minutes; the first request after idle takes ~50 seconds to wake up.

---

## Credits

Inspired by the Apna College Zerodha project.

---

## Limitations

- Market prices are randomly simulated in server memory (`priceSimulator.js`) and reset when the backend restarts; they do not reflect real NSE/BSE feeds.
- Orders execute immediately as simulated market orders against a virtual INR balance; there is no limit-order matching engine, brokerage tax calculation, or real exchange/payment integration.
