# SMARTCART
Premium React + Vite shopping demo built for learning and live demonstration.

## Requirements
- Node.js 18+ (LTS recommended)
- npm

## Run locally
1. Extract `SMARTCART.zip`.
2. Open the extracted `SMARTCART` folder in Visual Studio Code.
3. Open Terminal → New Terminal.
4. Run `npm install`.
5. Run `npm run dev`.
6. Open the local URL printed by Vite (usually http://localhost:5173).

## Features
- 42 locally defined products across seven categories
- Search, category filters and sorting (URL query parameters)
- Product detail routes, cart, wishlist, login demo and checkout demo
- Context API, useContext, useEffect, Axios, React Router, useParams and useLocation
- Cart and wishlist persistence with localStorage
- Responsive layout and CSS interactions

## API note
`src/hooks/useProducts.js` makes a demo Axios request to DummyJSON. The local 42-product catalogue is the reliable source of truth and remains available if the request fails or returns unrelated categories. Internet access is needed for remote product photography and the optional API request; local product data and shopping state work offline.

## Demo notes
See `DEMO_GUIDE.md`. The separate `src/demo/RouterPropsComparison.jsx` explains React Router v5 `component`/`render` and v6/v7 `element` without mixing legacy syntax into the live app.

This is a frontend demonstration. Login and checkout are simulated; no real payment or account authentication is performed.

## Redux Toolkit product comparison demo

SMARTCART uses Redux Toolkit only for the new product-comparison feature. The existing cart and wishlist continue to use Context API, so no duplicate state was introduced.

- **What Redux Toolkit does:** Centralizes the selected comparison products and drawer state, with up to three unique products enforced in `src/redux/slices/compareSlice.js`.
- **Why `configureStore()` is used:** `src/redux/store.js` creates one application store and registers the comparison reducer. It also provides Redux Toolkit defaults and a single place for future slices.
- **What `createSlice()` does:** It generates action creators and reducer logic together for adding, removing, clearing and opening the comparison interface.
- **How `useDispatch()` sends actions:** Product cards and the drawer call `dispatch(...)` to run actions such as `addToCompare` or `removeFromCompare`.
- **How `useSelector()` reads Redux state:** The navbar, product cards and drawer read the selected comparison items and count from the store.
- **How `Provider` works:** `src/main.jsx` places `<Provider store={store}>` around the existing app, making the store available to React components below it.
- **How LocalStorage persistence works:** The slice initializes from `smartcart:compare`, and `ComparisonDrawer.jsx` saves the item list to that key whenever it changes. The selection is restored after refresh.
