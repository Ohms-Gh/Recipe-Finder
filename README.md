# Recipe Finder (React + Tailwind + Vite)

A small React app that searches TheMealDB and shows details per recipe. Files are separated into components. Tailwind CSS is used for styling.

## Setup

1. Install dependencies

```bash
npm install
```

2. Run development server

```bash
npm run dev
```

3. Build for production

```bash
npm run build
```

## Notes
- This project uses TheMealDB free API (no key required).
- Favorites are stored in `localStorage` under the key `rf_favs_v1`.
- The code is purposely split into small components (SearchBar, RecipeList, RecipeCard, RecipeDetails).
- To deploy: build then deploy the `dist` folder to Vercel / Netlify.
