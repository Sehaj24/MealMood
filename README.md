# MealMood – Match Recipes to Your Vibe

## Project Overview
MealMood is a recipe finder web app built with React and Next.js. Users can search for meals based on what they are craving, what ingredients they have, or what fits their diet. The app connects to the Edamam Recipe API to show real recipes with photos, ingredients, and nutrition details.

---

## Phase 2 – What Was Built

### Pages and Routes
| Route | Page | Description |

| `/` | Home | Welcome page with a call to action button |
| `/search` | Search | Search bar, diet filters, sort by calories, recipe results grid |
| `/recipe/[id]` | Recipe Detail | Dynamic page showing ingredients and nutrition for one recipe |
| `/favourites` | Favourites | Placeholder page — localStorage integration coming in Week 11 |

### Components
| Component | What it does |
|-----------|--------------|
| `Navbar.tsx` | Site navigation with active link highlight and dark/light mode toggle |
| `Footer.tsx` | Simple footer shown on every page |
| `RecipeCard.tsx` | Displays one recipe with image, diet tags, calories, view and save buttons |
| `LoadingSpinner.tsx` | Spinning animation shown while API data is loading |

### State Management
| State Variable | Where | What it does |
|----------------|-------|--------------|
| `darkMode` | `_app.tsx` | Toggles dark and light mode across the whole app |
| `query` | `search.tsx` | Tracks what the user is typing in the search bar |
| `recipes` | `search.tsx` | Stores the list of recipes returned from the search |
| `loading` | `search.tsx` | Shows the spinner while data is being fetched |
| `error` | `search.tsx` | Shows an error message if something goes wrong |
| `dietFilter` | `search.tsx` | Filters results by diet label like Vegan or Gluten-Free |
| `sortByCalories` | `search.tsx` | Sorts results from lowest to highest calories |
| `favourites` | `search.tsx` | Tracks which recipes the user has saved |

### Styling Approach
- `globals.css` — shared styles, navbar, footer, recipe card, spinner, and CSS variables for dark and light mode
- `search.module.css` — scoped styles for the search page
- `detail.module.css` — scoped styles for the recipe detail page

---

## Technology Stack
- React and Next.js
- TypeScript
- CSS Modules and globals.css
- Edamam Recipe API (placeholder data in Phase 2, real API in Phase 3)

---

## How to Run the Project
1. Clone the repo
2. Run `npm install`
3. Run `npm run dev`
4. Open `http://localhost:3000` in your browser

---

## Team
| Name | Role |
|------|------|
| Sehajpreet Kaur | API integration, state management, data visualization, CSS Modules |
| Arshdeep Kaur | Components, routing, dark/light mode, global styling, mobile responsiveness |

---

## Project Status
| Week | Goal | Status |
|------|------|--------|
| Week 8 | Proposal | ✅ Done |
| Week 9 | Basic structure, components, routing, dark mode | ✅ Done |
| Week 10 | Edamam API connection, real recipe results | 🔜 Upcoming |
| Week 11 | Favourites with localStorage, filter and sort | 🔜 Upcoming |
| Week 12 | Chart.js nutrition chart, final styling | 🔜 Upcoming |
| Week 13 | Vercel deployment, presentation | 🔜 Upcoming |