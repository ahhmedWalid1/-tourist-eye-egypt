## Tourist Eye – Smart Travel Planner for Egypt

Tourist Eye is a modern tourism discovery and AI-style trip planning web application focused on travel in Egypt. It lets travelers explore destinations, discover attractions, hotels and restaurants, browse photo galleries, explore places on a map, and generate smart, personalized itineraries.

### Tech Stack
- **Frontend**: React (Create React App structure)
- **Routing**: `react-router-dom`
- **Internationalization**: `react-i18next`, `i18next`
- **Search**: `fuse.js`
- **Animations**: `framer-motion`
- **Maps**: `react-leaflet`, `leaflet`
- **Galleries**: `swiper`
- **SEO**: `react-helmet`

### Available Scripts

- **Development**

```bash
npm install
npm start
```

- **Production Build**

```bash
npm run build
```

### Project Structure

The main app source lives in `src`:

- `components` – shared UI components (cards, navbar, footer, search, gallery, itinerary cards, etc.)
- `pages` – routed screens (Home, Destinations, Map Explorer, Plan Trip, Itinerary Results, Favorites, details pages)
- `mockData` – curated mock data for attractions, hotels, restaurants, governorates
- `utils` – itinerary generator, search engine, favorites manager, translation helpers
- `styles` – global layout and card styling
- `i18n.js` – language configuration for English/Arabic
- `App.js` – core layout, routes, and providers

### Notes

- This project assumes you are running it locally using Create React App tooling.
- Map and Street View links rely on standard Google Maps URLs stored in the mock data.


