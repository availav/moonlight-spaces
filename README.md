# Moonlight Spaces — Multi-Page React Website

*Where Imagination Comes to Light* — A lightweight, responsive multi-page React showroom and bespoke furniture website for **Moonlight Spaces**.

## Tech Stack

- **React 18** + **React Router v6** (6 dedicated routes: Home, Collection, Projects, Workshop, Finishes, Contact)
- **Vite** for fast local development and optimized production builds
- **Tailwind CSS** with editorial *Cormorant Garamond* & *Inter* typography
- **Lucide React** icons

## Project Structure

```text
moonlight-spaces-react/
├── public/
│   └── images/            # Brand logo & editorial photography
├── src/
│   ├── components/        # Navbar, Footer, QuickSpecModal, TradeModal, EnquiryModal
│   ├── data/              # Catalog, projects, workshop disciplines & finishes
│   ├── pages/             # HomePage, CollectionPage, ProjectsPage, WorkshopPage, FinishesPage, ContactPage
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
└── vite.config.js
```

## Getting Started

```bash
npm install
npm run dev
```

To create a production build:

```bash
npm run build
```

Deploy the `dist/` folder directly to **Vercel**, **Netlify**, or **GitHub Pages**.
