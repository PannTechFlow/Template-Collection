<img src="https://i.ibb.co/ynXWk5S/bonik-intro-sale.gif" alt="bonik-intro-sale" border="0">

<p>Bonik is a multi-purpose eCommerce template built with React Next.js aiming at faster performance, high code quality & SEO, etc.</p>

<p>We used styled-components and carefully created custom components so that we don't have to sacrifice performance. The styled component also provides an easy way to change the appearance of the entire website.</p>

<p>Bonik comes with 4 different shop versions (Superstore, Grocery delivery, Niche Market version 1, Niche Market version 2), And tons of inner pages including multivendor and user account.</p>

<img src="https://i.ibb.co/r7Jb9d5/Presentation-1.png" alt="Presentation-1" border="0">
<img src="https://i.ibb.co/NswLPcF/Presentation-2.png" alt="Presentation-2" border="0">
<img src="https://i.ibb.co/xfVzrPy/Presentation-3.png" alt="Presentation-3" border="0">

## Tech stack

- **Framework:** Next.js 14 (App Router) + React 18
- **Language:** TypeScript 5
- **Styling:** styled-components + styled-system
- **Forms & validation:** Formik + Yup
- **HTTP:** Axios (with axios-mock-adapter for the fake server)
- **UI helpers:** react-select, react-modal, react-dropzone, react-paginate, pure-react-carousel, chart.js / react-chartjs-2, simplebar-react, react-icons
- **Mock backend:** Express server at `src/server`, fake data/routes under `src/__server__`

## What's inside

### Storefront layouts / shop versions
| Route group | Shops |
|---|---|
| `(layout-1)` | `fashion-1`, `fashion-2`, `fashion-3`, `furniture-shop`, `gadget-shop`, `gift-shop`, `grocery-3`, `market-1`, `market-2` |
| `(layout-2)` | `grocery-1`, `grocery-2`, `health-beauty`, `checkout-alternative` |
| `(layout-3)` | `product`, `shops`, `vendor`, `(checkout)`, `(customer-dashboard)` |
| `(sale)` | `sale-page-1`, `sale-page-2` |
| `(auth)` | `login`, `signup` |
| other | `mobile-category-nav` |

### Folder structure
```
src/
├── app/                # Next.js App Router pages (layouts, shops, auth, sale, checkout, dashboard)
├── components/          # Shared/reusable UI components
├── page-sections/       # Larger composed sections used across pages
├── contexts/            # React context providers (e.g. AppContext)
├── hooks/                # Custom React hooks
├── models/               # Data models
├── interfaces/           # TypeScript interfaces/types
├── theme/                # Theme tokens (colors, shadows, typography)
├── icons/                # SVG icon components
├── lib/                  # Shared utilities/config
├── utils/                # Helpers, API functions (`utils/__api__`), constants
├── data/                 # Static/sample data
├── __server__/           # Fake data + mock API routes
└── server/               # Express server (`server` npm script)
```

## Getting started

```bash
npm install
npm run dev       # start Next.js dev server
npm run build     # production build
npm run start     # start production server
npm run lint      # lint the codebase
npm run server    # start the standalone Express mock server (src/server/index.mjs)
```

The app runs by default on [http://localhost:3000](http://localhost:3000).

<pre>


-------------------------------------------
Latest Version 1.1.0 - 07 March 2023
-------------------------------------------

Added : 7 New Homepage variation
Added : Fake Data and Server `/src/__server__`
Added : Data Models `/src/interfaces`
Added : Make Dynamic All Pages With Calling API
Added : API Function For All Routes `/src/utils/__api__`
Added : Install All Latest Packages
Fixed : Update Folder Structure and Some bugs Fixed
Update : Refactor AppContext code `/src/contexts/AppContext.tsx`
</pre>
