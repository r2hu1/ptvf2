export interface SideHustleApp {
  id: string;
  name: string;
  description: string;
  image: string;
  whatItDoes: string[];
  whyIBuiltIt: string[];
}

export const sideHustlesData: SideHustleApp[] = [
  {
    id: "qupay",
    name: "QuPay",
    description:
      "One payment link to accept cards, digital wallets, and crypto payments from anywhere in the world.",
    image: "/qpay.webp",
    whatItDoes: [
      "QuPay gives freelancers, indie hackers, and small internet businesses a single checkout link that works across traditional cards, regional digital wallets, and on-chain crypto without forcing the seller to stitch together three different dashboards or write custom webhook glue.",
      "When a merchant creates a link, they pick a fixed price or let the customer enter an amount, choose which settlement rails they want enabled, and optionally attach a deliverable, redirect URL, or invoice note. The checkout page itself detects the buyer's region and currency context, surfaces the fastest payment methods first, and handles currency conversion transparently before the buyer ever hits pay.",
      "Under the hood, QuPay normalizes every payment rail into one unified state machine: pending, authorized, confirming, settled, refunded, or disputed. Whether a customer pays with a Visa card, Apple Pay, UPI, or USDC on Base, the merchant sees the exact same event shape, receipt format, and payout timeline. Webhooks fire with signed payloads and automatic exponential backoff retries so downstream tools like Discord bots, license generators, or Notion trackers stay in sync.",
      "For crypto payments, QuPay generates deterministic, single-use deposit addresses or smart-contract invoice intents per checkout session, watches mempool and block confirmations in real time, and locks in the exchange rate for a short window so neither side gets burned by sudden price swings. Once confirmed, funds can either stay in the merchant's non-custodial wallet or route through an off-ramp partner.",
      "Merchants also get lightweight analytics that actually matter: conversion rate by payment method, drop-off step inside the checkout flow, average settlement time, and net revenue after processor fees. No bloated enterprise charts—just the numbers you check before deciding whether to keep a rail turned on.",
    ],
    whyIBuiltIt: [
      "Working remotely from India with clients in the US, UK, and Europe meant getting paid was consistently harder than doing the actual engineering. Every client had a different preference. One wanted to pay by card, another wanted a quick bank transfer, a third only wanted to send USDC, and half the time a traditional processor would flag a cross-border invoice for manual review and freeze the payout for a week.",
      "I tried duct-taping existing tools together. I had one link for Stripe-style card checkouts, another wallet address I would paste into Slack for crypto, and a spreadsheet to track who had actually paid versus whose transaction was still sitting in clearing. Whenever a client asked for a receipt or a refund, I had to dig through three different tabs to figure out which rail they used.",
      "QuPay started as a weekend script to generate a clean hosted checkout page that could accept both fiat cards and stablecoins under one URL. Once I shared it with a few other developers and designers working with international clients, they immediately asked for accounts of their own. That pushed me to turn it into a real product with proper merchant onboarding, idempotent payment intents, webhook signing, and multi-currency tax-ready receipts.",
      "Building it taught me a lot about where payment systems actually break. It is rarely the happy path. The hard parts are handling partial crypto underpayments, duplicate webhook deliveries from upstream providers, idempotency keys when a user double-clicks pay on a flaky mobile connection, and designing a checkout UI that feels trustworthy enough for someone to type their card number into on the first visit.",
      "Even as a side hustle, QuPay forced me to treat every edge case as a first-class requirement. When real money is moving, 'mostly works' is the same as broken.",
    ],
  },
  {
    id: "meero",
    name: "Meero",
    description:
      "AI app builder that turns prompts into full-stack web apps, then monitors and improves them after launch.",
    image: "/meero.webp",
    whatItDoes: [
      "Meero is an AI-native application builder designed to take a plain-English product description and turn it into a deployed, full-stack web application—complete with frontend components, backend API routes, database schemas, and authentication—and then keep watching the app after it goes live.",
      "Most prompt-to-app tools stop the moment they render a preview. Meero treats deployment as the starting line. Once an app is generated and shipped, Meero attaches lightweight telemetry, error tracking, and runtime health checks to the live instance. When a route starts throwing 500s, a database query slows down, or users repeatedly bounce on a broken form, Meero captures the stack trace and context, diagnoses the root cause, and proposes or applies a targeted patch.",
      "Inside the builder workspace, users can inspect the generated file tree, edit code directly, roll back to any previous snapshot, or ask the agent to modify a specific flow without regenerating the entire codebase. The agent works against an indexed AST and dependency graph of the project so edits stay surgical—changing a pricing tier or adding a new field to a form updates the schema, migration, API validation, and UI together.",
      "Preview environments spin up in isolated sandboxes with seeded test data so users can click through real database-backed flows before promoting anything to production. Every change is versioned, diffed, and testable, bridging the gap between no-code speed and real software engineering.",
    ],
    whyIBuiltIt: [
      "I watched dozens of non-technical founders and solo builders use AI code generators to spin up impressive-looking demos in ten minutes, only to hit a wall the moment a real user signed up. The generated app would break on an edge case, an API key would expire, or a schema mismatch would crash the checkout page—and the user had no idea how to debug a TypeScript stack trace.",
      "At the same time, even as an experienced engineer, I found myself repeating the same boilerplate setup on every new idea: wiring up auth, setting up Postgres, configuring Tailwind, building CRUD endpoints, and hooking up error monitoring. I wanted a tool that could handle the initial scaffolding cleanly, but more importantly, act like an on-call engineer once the app was actually in front of users.",
      "Meero was my attempt to close that loop. Instead of just generating code and walking away, the system keeps context on what it built, how the pieces connect, and how the app behaves in production. When something breaks, you do not have to copy-paste console errors back into a chat window—the platform already saw the failure and has a fix ready to review.",
      "Building Meero pushed me deep into sandbox orchestration, AST-aware code patching, LLM tool-calling reliability, and streaming UI updates. The biggest lesson was that constraining the agent—giving it strict schemas, deterministic build checks, and narrow edit scopes—matters ten times more than giving it a bigger prompt.",
    ],
  },
  {
    id: "roster-pro",
    name: "RosterPro",
    description:
      "Restaurant operating system for QR ordering, table management, billing, kitchen display, and analytics.",
    image: "/roster-pro.webp",
    whatItDoes: [
      "RosterPro is an end-to-end operating system built for busy restaurants, cafes, and cloud kitchens. It replaces paper menus, scattered POS terminals, and shouted kitchen tickets with a single real-time platform covering QR table ordering, live table management, billing, kitchen display systems (KDS), and daily revenue analytics.",
      "Diners scan a QR code at their table, browse a fast mobile menu with modifiers, combos, and dietary tags, and place orders directly to the kitchen without downloading an app or creating an account. On the staff side, the floor view updates live as tables open, orders fire, and bills close. Kitchen staff see incoming tickets organized by station and prep time, and can mark items ready with a single tap.",
      "To prevent abuse from people sharing QR links outside the restaurant, RosterPro issues short-lived, device-bound ordering sessions tied to the table's active state. Combined with role-based access control for owners, managers, cashiers, and kitchen staff, restaurants get tight operational control without slowing down service during peak dinner rushes.",
      "The entire system runs on a type-safe monorepo with shared API contracts, validation schemas, and UI components across the customer web app, staff POS dashboard, and kitchen display. Real-time events stream over WebSockets/SSE backed by Redis and PostgreSQL, ensuring that an order placed at table 12 hits the kitchen screen in under a second.",
    ],
    whyIBuiltIt: [
      "RosterPro started after watching a friend's restaurant struggle during weekend rushes. They were paying for three separate subscriptions—one for a clunky legacy POS, one for a static PDF QR menu, and another for basic accounting—and none of them talked to each other. Orders were still being scribbled on notepads, misread in the kitchen, and manually re-entered at the billing counter.",
      "I wanted to build something fast, reliable, and dead simple for staff who have zero time to fiddle with software when twenty tables are waiting. If a waiter needs three taps to split a bill or a kitchen screen lags during Friday night service, the software fails. So I obsessed over speed, keyboard shortcuts, clear typography, and resilient offline-tolerant state.",
      "What started as a custom build for one local spot grew through word of mouth into a platform used by more than 2,500 restaurants. Scaling it taught me how to run a real multi-tenant SaaS: zero-downtime database migrations, Redis caching for high-traffic menu reads, strict tenant isolation, and building support tools so we could diagnose a restaurant's issue in seconds.",
      "Eventually, RosterPro was acquired in May 2026. Taking a side project from a blank repo to 2,500+ paying businesses and a successful exit remains one of the most rewarding engineering experiences I have had.",
    ],
  },
  {
    id: "gluer-space",
    name: "Gluer Space",
    description:
      "All-in-one profile for managing links, scheduling meetings, and accepting free or paid bookings.",
    image: "/gluer-space.webp",
    whatItDoes: [
      "Gluer Space combines a clean personal link-in-bio page with a built-in scheduling and booking engine. Instead of sending people to one site for your links, a second site to pick a calendar slot, and a third site to pay for a consultation, everything lives on one fast, customizable profile.",
      "Creators, consultants, and engineers can list their key links, showcase what they are working on, and offer 1:1 sessions—either free intro calls or paid advisory, code-review, and mentorship slots. Visitors pick a time in their own local timezone, answer any pre-call intake questions, and complete payment in the same flow.",
      "On the backend, Gluer Space syncs with the host's calendar availability, enforces buffer times and daily booking caps, handles timezone math cleanly, and sends automated confirmation and reminder emails with calendar invites attached. Hosts can also set custom cancellation windows and refund rules without manual back-and-forth.",
      "The profile pages are server-rendered for instant load times and clean social link previews, with a minimal editor that lets you rearrange blocks, toggle paid slots, and track click-throughs and booking conversions from one dashboard.",
    ],
    whyIBuiltIt: [
      "Like most developers who share work online, my bio had turned into a mess of links—one for GitHub, one for a personal site, one for a calendar tool, and a separate payment link whenever someone wanted to book a paid architecture review or mentorship call. Half the time people would book a free slot intending to ask for paid consulting, or drop off because the booking flow felt disjointed.",
      "I looked at existing link-in-bio tools and scheduling apps, and they all felt either overly bloated with creator-economy gimmicks or way too expensive just to accept a paid 30-minute call. I wanted something minimal, fast, and developer-friendly that respected both the host's time and the visitor's attention.",
      "Gluer Space was built to solve that exact friction: one URL that introduces who you are, points to your best work, and lets someone book and pay for your time in under thirty seconds. Building it sharpened my skills in timezone handling, calendar conflict resolution, clean editorial UI design, and conversion-focused checkout flows.",
    ],
  },
];
