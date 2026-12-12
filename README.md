# TradeLite

TradeLite is a MERN-style trading dashboard demo. The repository contains a public marketing site, a separate authenticated trading dashboard, and an Express/MongoDB API.

> This is a learning/demo project, not a brokerage platform. Dashboard market figures are sample data; submitted orders are stored in MongoDB and are not sent to an exchange or broker.

## Features

- Marketing pages for the home page, products, pricing, support, and about sections.
- User registration and login from the marketing site or dashboard.
- Password hashing and JWT authentication using an HttpOnly cookie.
- Authenticated dashboard pages for summary, watchlist, orders, holdings, positions, funds, and apps.
- Authenticated API endpoints for the user's orders, holdings, and positions.

## Project layout

| Directory | Description |
| --- | --- |
| `backend/` | Express API, Mongoose models, authentication, and MongoDB access |
| `frontend/` | Public marketing website and signup/login pages |
| `dashboard/` | Authenticated trading dashboard |

The frontend projects are separate Create React App applications. Install dependencies and run each from its own directory; there is no root-level npm script.

## Requirements

- Node.js and npm
- A reachable MongoDB instance (local MongoDB or MongoDB Atlas)

## Configuration

Create `backend/.env` with your own MongoDB connection string and a strong JWT secret:

```env
MONGO_URL=mongodb://127.0.0.1:27017/tradelite
PORT=3002
JWT_SECRET=
CLIENT_ORIGINS=http://localhost:3000,http://localhost:3001
```

Generate a secret locally, then paste its output after `JWT_SECRET=`:

```powershell
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

`JWT_SECRET` is required and must be at least 32 characters. Keep `.env` private; never commit or share credentials. If credentials have already been committed, rotate them. `CLIENT_ORIGINS` is optional for the default local ports shown above; list the exact browser origins used by your frontend apps when using different ports.

The marketing site's dashboard link defaults to `http://localhost:3001`. To use another dashboard URL, set `REACT_APP_DASHBOARD_URL` in `frontend/.env.local` and restart the frontend.

## Install dependencies

Run these commands in separate terminals or one after another:

```powershell
Set-Location C:\path\to\TradeLite\backend
npm install

Set-Location C:\path\to\TradeLite\frontend
npm install

Set-Location C:\path\to\TradeLite\dashboard
npm install
```

Replace `C:\path\to\TradeLite` with the location where you cloned this repository.

## Run locally

Start the backend:

```powershell
Set-Location C:\path\to\TradeLite\backend
npm start
```

Start the marketing site in another terminal:

```powershell
Set-Location C:\path\to\TradeLite\frontend
npm start
```

Start the dashboard in a third terminal:

```powershell
Set-Location C:\path\to\TradeLite\dashboard
npm start
```

With the marketing site started first, the usual local URLs are:

- Marketing site: `http://localhost:3000`
- Trading dashboard: `http://localhost:3001`
- Backend API: `http://localhost:3002`

Create an account at `/signup` on the marketing site, or use the signup option on the dashboard login screen. After signing in, the dashboard checks the session through the backend. The session cookie is HttpOnly and expires after 24 hours.

## API

All API routes are served from `http://localhost:3002`. Authenticated requests use the `tradelite_session` cookie; the frontend clients send credentials automatically.

| Method | Route | Authentication | Description |
| --- | --- | --- | --- |
| `POST` | `/auth/signup` | No | Create an account with `email`, `username`, and `password` |
| `POST` | `/auth/login` | No | Sign in with `email` and `password` |
| `POST` | `/auth/logout` | No | Clear the session cookie |
| `GET` | `/auth/me` | Yes | Return the current user's public profile |
| `GET` | `/allHoldings` | Yes | Return holdings belonging to the current user |
| `GET` | `/allPositions` | Yes | Return positions belonging to the current user |
| `GET` | `/allOrders` | Yes | Return orders belonging to the current user |
| `POST` | `/newOrder` | Yes | Save an order with `name`, `qty`, `price`, and `mode` |

Unauthenticated requests to protected routes receive `401 Unauthorized`. Signup passwords must be 8–72 bytes long. User passwords are stored as bcrypt hashes, not plaintext.

Holdings and positions are filtered by `userId`. Existing MongoDB documents without a `userId` are not shown in a user's dashboard until they are assigned to an account.

## Build and checks

Build either React app for production:

```powershell
Set-Location C:\path\to\TradeLite\frontend
npm run build

Set-Location C:\path\to\TradeLite\dashboard
npm run build
```

The React projects also provide `npm test` through Create React App. The backend can be syntax-checked with:

```powershell
Set-Location C:\path\to\TradeLite\backend
node --check index.js
node --check routes\authRoutes.js
node --check middleware\requireAuth.js
```
