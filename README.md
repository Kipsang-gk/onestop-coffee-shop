# Coffee R Us — React administrator portal

A responsive coffee catalogue and admin portal built with React, React Router, Context + `useReducer`, and a localStorage-backed simulated API.

## Features
- Landing page introducing Coffee R Us.
- Shop page with live text search and category filtering.
- Admin portal to add, edit (including price), and delete products.
- Browser persistence through `localStorage`.
- Responsive layout inspired by the supplied brown-and-neutral mock-up.
- Component tests for product form submission and validation.

## Run locally
Requires Node.js 18 or later.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually http://localhost:5173).

## Run tests and production build

```bash
npm run test:run
npm run build
```

## Simulated backend
`src/services/coffeeApi.js` provides asynchronous CRUD methods and persists catalogue data in browser `localStorage`. The first visit seeds the catalogue with sample products. To reset the sample data, clear the `coffee-r-us-products` key in browser localStorage.

## Main architecture
- `src/context/CoffeeContext.jsx`: central state, reducer, async actions.
- `src/services/coffeeApi.js`: simulated persistent data layer.
- `src/pages`: home, shop, and admin routes.
- `src/components`: reusable product cards, grid, and product form.
