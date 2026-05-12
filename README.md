# SmartCart — Find the Best Price, Every Time 🛒

A full-stack grocery price aggregator that compares prices across **Blinkit**, **Instamart**, **BigBasket**, and **Zepto**.

## Features

- 🔐 **Auth** — Email/Password login with Supabase Auth
- 📋 **Smart Grocery Lists** — Add items with auto-detected units & categories
- 📊 **Price Comparison** — Live table comparing all 4 platforms
- 🔥 **AI Split-Order Engine** — Calculates the optimal split order to maximize savings
- 💾 **Persistence** — Lists saved to `localStorage` (upgrades to Supabase with credentials)
- 📱 **Mobile Responsive** — Collapsible sidebar and horizontal-scrolling price table

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 14 (App Router) |
| Styling | Tailwind CSS v3 |
| Backend | Supabase (Auth + PostgreSQL) |
| Icons | Lucide React |
| Animations | Framer Motion |
| Language | TypeScript |

## Getting Started

### 1. Install dependencies
```bash
npm install
```

### 2. Configure Supabase (optional)
Create a project at [supabase.com](https://supabase.com) and update `.env.local`:
```
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
```

Run the schema:
```
supabase/schema.sql  →  paste into Supabase SQL Editor
```

### 3. Run dev server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

> **Note:** The app works fully without Supabase credentials using mock price data and localStorage persistence.


![SmartCart Login page: ]
<img width="1360" height="837" alt="Screenshot 2026-05-12 221112" src="https://github.com/user-attachments/assets/34ac9b79-a2bd-4fbc-a2f4-28d08251703b" />



## Project Structure

```
app/               → Next.js App Router pages
components/
  auth/            → Login/Signup card
  dashboard/       → All dashboard components
  ui/              → Shared UI primitives
lib/               → Business logic (fetchPrices, unitLogic, optimizer)
types/             → TypeScript interfaces
supabase/          → SQL schema
```
