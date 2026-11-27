# Golden Earth

Golden Earth is a premium, experience-led honey storefront built with React. It combines a warm editorial visual language with interactive product discovery, animated product showcases, a shopping cart flow, and a Three.js-powered landing experience.

The application currently runs as a self-contained frontend using local product, flavour, and review data. It is structured so an API can be connected later through the `VITE_API_URL` environment variable.

## Highlights

- Immersive landing page with a custom Three.js honey scene
- Responsive home, shop, product details, and cart experiences
- Product search, sorting, price filters, and collection browsing
- Interactive product cards and image galleries
- Honey discovery quiz and tasting collection builder
- Add-to-basket interactions with animated honey-drop feedback
- Cart drawer, quantity controls, cart totals, and checkout-ready UI
- Lazy-loaded routes for shop, product details, cart, and landing experiences
- Reduced-motion support through reusable media-query hooks
- Local-first data layer with a clear path to API-backed data

## Tech stack

### Core

- React 18
- React DOM
- React Router DOM 6
- Vite 5
- JavaScript / JSX

### UI, animation, and 3D

- Tailwind CSS 3
- PostCSS
- Autoprefixer
- Framer Motion
- GSAP
- Three.js
- Lucide React

### Tooling

- Vite React plugin
- npm

## Application structure

```text
src/
├── animations/     GSAP timelines and animation configuration
├── assets/         Product bottle and label artwork
├── components/     Reusable UI grouped by feature
│   ├── cart/
│   ├── home/
│   ├── landing/
│   ├── layout/
│   ├── shop/
│   └── showcase/
├── config/         API, shop, pagination, and filter configuration
├── context/        Global cart context
├── data/           Local products, flavours, and reviews
├── hooks/          Cart, animation, viewport, and product hooks
├── pages/          Route-level page components
├── services/       Product and cart data services
├── styles/         Global styles and Tailwind layers
├── three/          Three.js scene, bee, hive, and honey effects
└── utils/          Currency and recommendation helpers
```

## Routes

| Route | Description |
| --- | --- |
| `/` | Immersive Three.js landing experience |
| `/home` | Brand home page and featured content |
| `/shop` | Product collection with search, filters, and sorting |
| `/product/:slug` | Product details and add-to-basket flow |
| `/cart` | Full cart page |

## Getting started

### Prerequisites

- Node.js 18 or newer
- npm 9 or newer

### Installation

```bash
git clone https://github.com/<your-username>/golden-earth.git
cd golden-earth
npm install
```

### Run the development server

```bash
npm run dev
```

Vite will print the local development URL in the terminal, usually `http://localhost:5173`.

### Create a production build

```bash
npm run build
```

### Preview the production build locally

```bash
npm run preview
```

## Environment configuration

The app works without environment variables by using the local data in `src/data/`.

To point the frontend at an API, create a `.env` file in the project root:

```env
VITE_API_URL=http://localhost:3000/api
```

Vite only exposes variables prefixed with `VITE_` to client-side code. Do not place private keys or secrets in this file.

## Data and integration notes

- Local product data is used whenever `VITE_API_URL` is not set.
- Product and cart service modules provide the integration boundary for a future backend.
- The cart is managed on the client through React context.
- The current repository does not include payment processing, authentication, order persistence, or a backend service.

## Screenshots and demos
.

<!-- Replace these paths or add hosted image URLs after uploading the repository to GitHub. -->

![Golden Earth landing page](./public/screenshots/landing-page.png)

![Golden Earth home page](./public/screenshots/homepage.png)

![Golden Earth cart](./public/screenshots/cart.png)

## Available scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Build the app for production |
| `npm run preview` | Preview the production build locally |

## Browser considerations

The landing experience uses WebGL through Three.js. On devices or browsers without WebGL support, the rest of the storefront remains a standard React experience, but the 3D landing scene may not render as intended. The app also includes reduced-motion handling for users who prefer less animation.

## Contributing

1. Create a feature branch.
2. Install dependencies with `npm install`.
3. Run the app with `npm run dev`.
4. Verify the production bundle with `npm run build`.
5. Open a pull request with a concise description and screenshots for visual changes.

## License

No license has been specified for this repository yet. Add a license before accepting external contributions or distributing the project publicly.
