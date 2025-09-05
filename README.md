# Wealth Elite Finance Dashboard

A modern, responsive finance dashboard built with **Next.js**, **React**, and **Tailwind CSS**. Visualize, track, and manage financial data with beautiful charts, cards, and interactive UI components.

---

![Dashboard Screenshot](public/next.svg)

## 🚀 Features

- **Current AUM & SIP Cards**: Quick stats with trend indicators
- **Stat Cards**: Purchases, Redemptions, Rejected Transactions, SIP Rejections, New SIP
- **Interactive Charts**: Bubble, Bar, and Area charts for clients, SIP business, and monthly MIS
- **Time Filter**: Filter stats by 3, 7, 10, or 30 days
- **Top Navigation**: Modern navigation with icons, search, and responsive menu
- **Download/View Reports**: Action buttons for quick access
- **Mobile Friendly**: Fully responsive design

---

## 🛠️ Tech Stack

- [Next.js](https://nextjs.org/) 15+
- [React](https://react.dev/) 19+
- [Tailwind CSS](https://tailwindcss.com/) 4+
- [Recharts](https://recharts.org/) for data visualization
- [Capacitor](https://capacitorjs.com/) for mobile support
- [TypeScript](https://www.typescriptlang.org/) (with JS interop)

---

## 📁 Folder Structure

```
finance-dashboard/
├── public/           # Static assets (SVGs, icons)
├── src/
│   ├── app/          # Next.js app directory
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   └── components/   # UI components
│       ├── Buttons.js
│       ├── Cards.js
│       ├── ChartsSection.js
│       ├── FinancialDashboard.js
│       ├── StatCards.js
│       ├── TimeFilter.js
│       └── TopNavigation.js
├── package.json      # Project metadata & scripts
├── tsconfig.json     # TypeScript config
├── postcss.config.mjs
├── next.config.js
├── README.md         # This file
└── ...
```

---

## ⚡ Getting Started

1. **Clone the repository:**
   ```bash
   git clone <repo-url>
   cd finance-dashboard
   ```
2. **Install dependencies:**
   ```bash
   npm install
   # or
yarn install
   ```
3. **Run the development server:**
   ```bash
   npm run dev
   # or
yarn dev
   ```
4. **Open in browser:**
   [http://localhost:3000](http://localhost:3000)

---

## 🧩 Usage

- **Edit UI:** Modify components in `src/components/` to customize cards, charts, and navigation.
- **Add Data:** Replace mock data in `ChartsSection.js` and `StatCards.js` with real API data as needed.
- **Styling:** Update `globals.css` or use Tailwind utility classes for custom styles.

---

## 🌐 Deployment

Deploy easily on [Vercel](https://vercel.com/) or any platform supporting Next.js static export.

---

## 🙏 Credits

- [Next.js](https://nextjs.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Recharts](https://recharts.org/)
- [Capacitor](https://capacitorjs.com/)
- Dashboard UI inspired by modern fintech apps

---

## 📄 License

This project is for educational/demo purposes. For production use, please review and update licensing as needed.
