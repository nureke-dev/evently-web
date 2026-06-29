# Evently — Event Discovery & Ticketing (Web)

A modern events platform where you discover concerts, festivals, talks and games — and book tickets in seconds. Built with **Next.js 16**, **React 19**, **TypeScript** and **Tailwind CSS v4**, with a bold dark UI and a full ticket-booking flow.

> 🎟️ Portfolio project. Event data is mocked and tickets/payments are simulated — no backend or real transactions.
>
> 📱 This is the **web** half of Evently. A companion **iOS app (SwiftUI)** handles your purchased tickets and on-the-go discovery.

<p align="left">
  <img alt="Next.js" src="https://img.shields.io/badge/Next.js-16-000000?logo=next.js&logoColor=white" />
  <img alt="React" src="https://img.shields.io/badge/React-19-149ECA?logo=react&logoColor=white" />
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white" />
  <img alt="Tailwind CSS" src="https://img.shields.io/badge/Tailwind_CSS-4-38BDF8?logo=tailwindcss&logoColor=white" />
</p>

---

## 📸 Screenshots

| Home | Explore |
| --- | --- |
| ![Home](docs/screenshots/01-home.png) | ![Explore events](docs/screenshots/02-events.png) |

| Event detail | Checkout |
| --- | --- |
| ![Event detail](docs/screenshots/03-event.png) | ![Checkout](docs/screenshots/04-checkout.png) |

| Tickets with QR codes |
| --- |
| ![Tickets](docs/screenshots/05-tickets.png) |

---

## ✨ Features

- **Event discovery** — 10 events across 7 categories (Music, Festival, Tech, Sports, Arts, Comedy, Food) with rich imagery and date badges.
- **Live search & filter** — instant client-side search by title, host, venue or city, plus category filtering.
- **Event detail pages** — statically generated (`generateStaticParams`) with lineup, venue info and multi-tier ticket selection.
- **Persistent ticket order** — pick tiers and quantities; the order survives reloads via `localStorage`.
- **Slide-over order drawer** — opens when you add a ticket, with a live subtotal.
- **Simulated checkout** — order summary with booking fees and a confirmation screen that issues **per-ticket QR codes**.
- **Bold, responsive dark UI** — gradient accents, mobile-first layout, `next/image` optimization.

## 🧱 Tech Stack

| Area | Choice |
| --- | --- |
| Framework | Next.js 16 (App Router, Turbopack) |
| Language | TypeScript |
| UI | React 19, Tailwind CSS v4 |
| State | React Context + `localStorage` |
| Fonts | Geist + Space Grotesk (`next/font`) |
| Images | `next/image` + Unsplash |

## 🚀 Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

```bash
# production build
npm run build && npm start
```

## 📂 Project Structure

```
evently-web/
├── app/
│   ├── page.tsx              # Home — hero, featured, trending, upcoming
│   ├── events/
│   │   ├── page.tsx          # Explore with search & filter
│   │   └── [id]/page.tsx     # Event detail + ticket selection (SSG)
│   ├── checkout/page.tsx     # Simulated checkout + QR ticket issuance
│   └── layout.tsx            # Shell: Navbar, Footer, OrderDrawer
├── components/               # EventCard, OrderDrawer, TicketSelector, FauxQR, …
└── lib/
    ├── events.ts             # Mock events + types
    ├── order.tsx             # Ticket order context (persisted)
    └── format.ts             # Date & currency formatting
```

## 🗺️ Roadmap

- [ ] Deploy a live demo to Vercel
- [ ] Companion iOS app (SwiftUI) — my tickets, QR entry, reminders
- [ ] Map view & location-based discovery
- [ ] Real backend + Stripe checkout

## 📄 License

MIT — free to use as a reference or starting point.

---

Developed by **Nurbek Bakytbay** · [Instagram @nbs.nur](https://www.instagram.com/nbs.nur)
