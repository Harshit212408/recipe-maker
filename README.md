# 🍲 Rasoi Assistant — AI Indian Recipe Finder

> **Resume-ready full-stack web application** — Enter your pantry ingredients and instantly discover authentic Indian recipes you can cook right now.

[![Node.js](https://img.shields.io/badge/Node.js-18%2B-green?style=flat-square&logo=node.js)](https://nodejs.org)
[![Express](https://img.shields.io/badge/Express-5.x-black?style=flat-square&logo=express)](https://expressjs.com)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6%2B-yellow?style=flat-square&logo=javascript)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![CSS3](https://img.shields.io/badge/CSS3-Animations-blue?style=flat-square&logo=css3)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![License](https://img.shields.io/badge/License-MIT-orange?style=flat-square)](LICENSE)

---

## ✨ Live Features

| Feature | Details |
|---|---|
| 🔍 **Smart Ingredient Matching** | Custom scoring algorithm matches your ingredients against 100+ authentic Indian recipes |
| 🥦 **Veg / Non-Veg Split** | Separate columns for vegetarian and non-vegetarian results |
| 🍳 **Ready-to-Cook detection** | Instantly identifies recipes you can cook with exactly what you have |
| ❤️ **Favorites** | Save recipes to localStorage — persists across sessions |
| 📖 **Step-by-Step Modal** | Detailed cooking instructions with animated reveal |
| 🎠 **Featured Carousel** | Auto-scrolling showcase of top recipes with smooth animations |
| 🎨 **Premium Dark UI** | Glassmorphism, particle effects, animated counters, scroll-reveal |
| 📱 **Fully Responsive** | Mobile-first design across all screen sizes |

---

## 🖥️ Tech Stack

```
Frontend       → Vanilla HTML5, CSS3 (animations, glassmorphism), JavaScript ES6+
Backend        → Node.js + Express 5.x
API            → RESTful (custom ingredient-scoring algorithm)
Storage        → localStorage (client-side favorites)
Animations     → CSS @keyframes, Intersection Observer, requestAnimationFrame
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js v16+
- npm v8+

### Installation

```bash
# Clone the repository
git clone https://github.com/Harshit212408/recipe-finder.git
cd recipe-finder

# Install dependencies
npm install

# Start the server
npm start
```

Open **http://localhost:3000** in your browser.

---

## 📡 API Reference

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET`  | `/api/recipes` | List all recipes (supports `?search=` and `?category=`) |
| `GET`  | `/api/recipes/all` | Full recipe list (used by featured carousel) |
| `GET`  | `/api/recipes/stats` | Recipe count stats |
| `GET`  | `/api/recipes/:id` | Single recipe by ID |
| `POST` | `/api/recipes/find-matching-recipes` | Match recipes by ingredients array |
| `POST` | `/api/recipes/:id/missing` | Get missing ingredients for a recipe |
| `GET`  | `/api/health` | Server health check |

### Example Request

```bash
curl -X POST http://localhost:3000/api/recipes/find-matching-recipes \
  -H "Content-Type: application/json" \
  -d '{"ingredients": ["paneer", "spinach", "tomatoes"]}'
```

### Example Response

```json
{
  "success": true,
  "count": 3,
  "recipes": [
    {
      "id": 6,
      "name": "Spinach Paneer Curry (Palak Paneer)",
      "matchScore": 100,
      "missingIngredients": [],
      "type": "vegetarian",
      ...
    }
  ]
}
```

---

## 🧠 Scoring Algorithm

The smart matching engine:

1. **Normalizes** all ingredient strings (lowercase, trim, collapse whitespace)
2. **Excludes common basics** (onions, garlic, oil, salt etc.) from the required match pool
3. **Checks signature matches** — at least one non-basic ingredient must match
4. **Calculates score** = `(matched key ingredients / total key ingredients) × 100`
5. **Filters** recipes below `MIN_SCORE = 20%`
6. **Sorts** by score descending, then by missing ingredient count ascending

---

## 🗂️ Project Structure

```
recipe-finder/
├── public/
│   ├── index.html        # Main HTML (SEO + structured data)
│   ├── style.css         # Premium CSS design system
│   └── script.js         # Full client-side logic + animations
├── data/
│   └── recipes.js        # Recipe database (100+ recipes)
├── routes/
│   └── recipes.js        # Express API routes + scoring engine
├── server.js             # Express server entry point
├── package.json
└── README.md
```

---

## 🎨 Design Highlights

- **Dark premium theme** with deep amber/gold palette
- **Glassmorphism** cards with blur and gradient borders
- **Floating spice particles** (CSS-only animation)
- **Animated hero** with floating recipe preview cards
- **Food-emoji bounce loader** (GIF-like CSS animation)
- **SVG score rings** on each recipe card
- **Spring-physics modal** entrance animation
- **Scroll-reveal** using Intersection Observer API
- **Count-up counters** on hero stats
- **Auto-playing featured carousel** with dots navigation

---

## 🔮 Future Enhancements

- [ ] AI integration (Gemini/GPT) for intelligent suggestions
- [ ] User authentication + cloud-synced favorites
- [x] Nutritional information per recipe
- [ ] Image generation for recipe cards
- [ ] Print-friendly recipe view
- [ ] Multi-language support (Hindi, Tamil, etc.)

---

## 👨‍💻 Author

**Harshit** — Full-Stack Developer

[![GitHub](https://img.shields.io/badge/GitHub-Harshit212408-black?style=flat-square&logo=github)](https://github.com/Harshit212408)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Connect-blue?style=flat-square&logo=linkedin)](https://www.linkedin.com/in/harshit-jain-3bb14330b/)

---

## 📄 License

MIT © 2024 Harshit
