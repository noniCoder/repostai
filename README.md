# RepostAI 🚀

> Turn your YouTube videos into Twitter threads, LinkedIn posts, Instagram captions, newsletter blurbs, and blog summaries in 30 seconds.

![RepostAI](https://repostai-three.vercel.app)

## 🌐 Live Demo

[repostai-three.vercel.app](https://repostai-three.vercel.app)

---

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [Project Structure](#project-structure)
- [Pricing](#pricing)
- [Roadmap](#roadmap)

---

## Overview

RepostAI is a SaaS web application that takes a single piece of content — a YouTube URL, blog post URL, or raw text — and automatically transforms it into five platform-ready formats in under 30 seconds.

**One-line pitch:**
> Paste a YouTube link or blog post — get a Twitter thread, LinkedIn post, Instagram caption, and newsletter blurb in 30 seconds.

**Target customers:**
- YouTubers and podcasters who want to cross-post but hate rewriting
- Newsletter writers who need social media content from their articles
- Freelance content creators managing multiple brand accounts
- Marketing agencies handling multiple clients

---

## ✨ Features

- 🎥 **YouTube URL support** — automatically extracts transcript from any YouTube video
- 🌐 **Blog URL scraping** — extracts main content from any blog or article URL
- 📝 **Raw text input** — paste any text directly
- 🐦 **Twitter thread** — numbered tweets optimized for engagement
- 💼 **LinkedIn post** — professional post with a strong hook
- 📸 **Instagram caption** — punchy caption with 10-15 relevant hashtags
- 📧 **Newsletter blurb** — conversational first-person paragraph
- 📄 **Blog summary** — 150-word SEO-friendly summary with CTA
- 🎨 **Tone customization** — casual, professional, witty, or inspirational
- 🎯 **Niche personalization** — tech, fitness, finance, business, and more
- 📊 **Usage tracking** — 5 free repurposes per month
- 📂 **History page** — access all past repurposes
- 💳 **Payments** — Lemon Squeezy subscription billing
- 🔐 **Authentication** — Google and email login via Clerk

---

## 🛠 Tech Stack

| Layer | Tool | Cost |
|-------|------|------|
| Framework | Next.js 14 (App Router) | Free |
| Authentication | Clerk | Free up to 10,000 users |
| Database | Supabase (PostgreSQL) | Free tier |
| AI Engine | OpenAI gpt-4o-mini | ~$0.001 per repurpose |
| Content Scraping | cheerio + youtube-transcript | Free |
| Payments | Lemon Squeezy | Free + 5% per transaction |
| Hosting | Vercel | Free hobby plan |
| UI | Tailwind CSS | Free |

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn
- Git

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/noniCoder/repostai.git
cd repostai
```

2. **Install dependencies**
```bash
npm install
```

3. **Set up environment variables**
```bash
cp .env.example .env.local
```

4. **Run the development server**
```bash
npm run dev
```

5. **Open your browser**
```
http://localhost:3000
```

---

## 🔑 Environment Variables

Create a `.env.local` file in the root directory:

```bash
# Clerk Authentication
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_xxxxxxxxxx
CLERK_SECRET_KEY=sk_test_xxxxxxxxxx
CLERK_WEBHOOK_SECRET=whsec_xxxxxxxxxx

# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJxxxxxxxxxx

# OpenAI
OPENAI_API_KEY=sk-xxxxxxxxxx

# Lemon Squeezy
LEMONSQUEEZY_API_KEY=xxxxxxxxxx
LEMONSQUEEZY_STORE_ID=xxxxxxxxxx
LEMONSQUEEZY_PRODUCT_ID=xxxxxxxxxx
LEMONSQUEEZY_WEBHOOK_SECRET=xxxxxxxxxx
NEXT_PUBLIC_LEMONSQUEEZY_CHECKOUT_URL=https://xxxxxxxxxx.lemonsqueezy.com/checkout/buy/xxxxxxxxxx
```

---

## 📁 Project Structure

```
repostai/
├── app/
│   ├── api/
│   │   ├── repurpose/        # OpenAI repurpose endpoint
│   │   ├── usage/            # Usage tracking endpoint
│   │   └── webhooks/
│   │       ├── clerk/        # Clerk user sync webhook
│   │       └── lemonsqueezy/ # Payment webhook
│   ├── dashboard/            # Main repurpose UI
│   ├── history/              # Saved outputs page
│   ├── onboarding/           # 3-step onboarding flow
│   ├── layout.tsx
│   └── page.tsx              # Landing page
├── components/
│   └── upgrade-modal.tsx     # Paywall overlay
├── lib/
│   ├── openai.ts             # OpenAI client
│   ├── scraper.ts            # URL content extraction
│   ├── supabase.ts           # Database client
│   └── usage.ts              # Usage tracking helpers
├── middleware.ts              # Route protection
├── .env.local                 # Environment variables
└── package.json
```

---

## 💰 Pricing

| Feature | Free | Pro ($19/mo) |
|---------|------|--------------|
| Monthly repurposes | 5 | Unlimited |
| Output formats | All 5 | All 5 |
| History | 7 days | Forever |
| Tone customization | ✅ | ✅ |
| Priority processing | ❌ | ✅ |
| Email support | ❌ | ✅ |

---

## 🗺 Roadmap

- [ ] Scheduling — post directly to social platforms
- [ ] Bulk repurposing — upload multiple URLs at once
- [ ] Custom brand voice profiles
- [ ] Team collaboration features
- [ ] Mobile app
- [ ] Agency plan ($49/mo)
- [ ] White-label option

---

## 👨‍💻 Author

Built by **noniCoder** — a CS grad from Pakistan building in public.

- GitHub: [@noniCoder](https://github.com/noniCoder)
- Reddit: u/noniCoder

---

## 📄 License

This project is proprietary and not open source.

---

*Built with ❤️ in Pakistan 🇵🇰*
