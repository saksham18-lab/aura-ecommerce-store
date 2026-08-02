# ⚡ AURA — Modern Precision Tech & Lifestyle Storefront

> A high-performance, modern E-Commerce Storefront web application built with Vite, JavaScript (ES6+), and a custom Glassmorphic dark mode CSS design system.

---

## ✨ Features

- 🎧 **Interactive Catalog**: 8 flagship tech & lifestyle products with star ratings, stock counters, discount pricing math, and badges (`BESTSELLER`, `NEW RELEASE`, `HOT`, `SALE`).
- 🔍 **Live Search & Filters**: Instant keyword search, category pills (Audio, Wearables, Workspace, Smart Home, Wishlist), price range slider ($30-$500), and sort options.
- 👁️ **Quick View Modal**: Inspect technical specifications, product imagery, stock availability, and quantity controls without leaving the page.
- 🛒 **Slide-Out Cart Drawer**:
  - Live progress bar towards **Free Express Shipping** ($150 threshold).
  - Quantity adjusters & instant item removal.
  - Interactive Promo Discount Code system (e.g. `AURA20` for 20% off).
  - Dynamic tax (8%), shipping, and total math.
- 💳 **Express Multi-step Checkout**: 3-step wizard covering shipping info, payment selection (Credit Card with live formatting, Apple Pay, Crypto), and animated order confirmation receipt.
- 💾 **Local Storage Persistence**: Cart items and Wishlist state automatically sync to browser storage.

---

## 🛠️ Tech Stack & Architecture

- **Core**: HTML5, Vanilla JavaScript (ES6 Modules)
- **Bundler / Dev Server**: [Vite](https://vitejs.dev/)
- **Styling**: Vanilla CSS3 with CSS variables, Glassmorphism, and responsive CSS Grid/Flexbox
- **Typography**: Google Fonts ([Outfit](https://fonts.google.com/specimen/Outfit) & [Inter](https://fonts.google.com/specimen/Inter))

---

## 🚀 Quick Start & Installation

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) (v16+) installed.

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/YOUR_USERNAME/aura-ecommerce-store.git
   cd aura-ecommerce-store
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start local development server**:
   ```bash
   npm run dev
   ```
   Open your browser at `http://localhost:3000/`.

4. **Build for production**:
   ```bash
   npm run build
   ```

---

## 📂 Project Structure

```
ecommerce-store/
├── index.html                  # Semantic HTML5 root structure
├── style.css                   # Comprehensive CSS design system stylesheet
├── src/
│   ├── main.js                 # App initialization & component render engine
│   ├── data/
│   │   └── products.js         # Product dataset & promo codes definition
│   ├── store/
│   │   └── state.js            # State store with localStorage integration
│   └── components/
│       ├── Header.js           # Navigation bar & search UI
│       ├── Hero.js             # Hero carousel & promotional banner
│       ├── ProductCard.js      # Reusable product card component
│       ├── Catalog.js          # Product grid, filters & sorting logic
│       ├── QuickViewModal.js   # Product specs dialog modal
│       ├── CartDrawer.js       # Slide-out shopping cart sidebar
│       ├── CheckoutModal.js    # Multi-step checkout wizard & receipt
│       └── Toast.js            # Floating notifications
└── public/
    └── images/                 # AI-generated product images
```
