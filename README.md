# ◈ Vault — Finance Tracker App

A full-featured personal finance mobile web app built with pure HTML, CSS, and JavaScript. Runs in the browser as a pixel-perfect mobile phone UI — no build step, no framework.

## 🚀 Features

### Onboarding Flow
- Landing screen with animated gradient orbs
- **Bank Connect** — 6 bank options with real search filtering
- **Sync Animation** — spinning rings + step-by-step progress log
- Demo mode for instant access

### Home Tab
- Total balance card with account pills (HDFC / ICICI / Paytm)
- Monthly income / expenses / savings quick stats
- **Spending trend chart** (Chart.js line graph) — Week / Month / Year views
- Recent transactions list

### Transactions Tab
- Grouped by date with daily totals
- **Search** across descriptions and categories
- Filter by All / Income / Expense
- ➕ FAB button to add transactions
- **Bottom sheet modal** — amount, category, date, account

### Budget Tab
- Monthly budget overview
- **Donut chart** — spending distribution by category
- Per-category progress bars with over-budget alerts
- Add/update budgets per category

### Insights Tab
- 4 smart insight cards (spending analysis, food alert, savings tip, SIP tracker)
- **Bar chart** — spending by category breakdown
- Top merchants list with transaction counts

### Data
- Fully seeded with 23 realistic transactions across 6 categories
- Persists to `localStorage` — survives page refresh
- Add new transactions and budgets in real time

## 📁 File Structure

```
finance-tracker/
├── index.html   ← App shell with phone frame
├── style.css    ← Mobile-first dark design system
├── script.js    ← All logic, charts, localStorage
└── README.md
```

## 🛠️ Tech Stack

| Layer     | Tech                                      |
|-----------|-------------------------------------------|
| UI        | HTML5 + CSS3 (custom properties, grid)    |
| Logic     | Vanilla JS (ES6+)                         |
| Charts    | Chart.js 4.4 (Line, Doughnut, Bar)        |
| Fonts     | Fraunces + Outfit + Fira Code (Google)    |
| Storage   | localStorage                              |
| Design    | Phone shell with notch, bottom nav        |

## 🌐 Deploy on GitHub Pages

1. Push to your repo
2. Settings → Pages → Source: `main`, root `/`
3. Live at `https://SherlockHolmes1210.github.io/finance-tracker/`

## 🔗 Add to Portfolio

Update project card #05 in your portfolio `index.html`:
```html
<a href="https://SherlockHolmes1210.github.io/finance-tracker/" class="project-link" target="_blank">↗ Live Demo</a>
```

---

Built by Sherlock Holmes · github.com/SherlockHolmes1210
