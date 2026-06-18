const express = require('express');
const router  = express.Router();
const recipes = require('../data/recipes');

/* ── helpers ── */
const normalize = (str) => str.toLowerCase().trim().replace(/\s+/g, ' ');

const COMMON_BASICS = new Set([
  "onions","tomatoes","ginger","garlic","ginger-garlic paste","green chilies",
  "oil","butter","ghee","clarified butter","mustard oil","cream","heavy cream",
  "fresh cream","salt","water","sugar","lemon juice","vinegar","cashews",
  "yogurt","milk","tea bags"
]);

/* ── scoring engine ── */
const getMatchScore = (recipe, userIngredients) => {
  const normalizedUser = userIngredients.map(normalize);
  const matchedIngredients = [];
  const missingIngredients = [];

  recipe.ingredients.forEach((ingredient) => {
    const normIng = normalize(ingredient);
    const isMatch = normalizedUser.some(
      (normUser) => normIng.includes(normUser) || normUser.includes(normIng)
    );
    if (isMatch) matchedIngredients.push(ingredient);
    else if (!COMMON_BASICS.has(normIng)) missingIngredients.push(ingredient);
  });

  const hasSignatureMatch = recipe.ingredients.some((ingredient) => {
    const normIng = normalize(ingredient);
    if (COMMON_BASICS.has(normIng)) return false;
    return normalizedUser.some(
      (normUser) => normIng.includes(normUser) || normUser.includes(normIng)
    );
  });

  let score = 0;
  if (hasSignatureMatch) {
    if (missingIngredients.length === 0) {
      score = 100;
    } else {
      const totalKeys   = recipe.ingredients.filter(i => !COMMON_BASICS.has(normalize(i))).length || 1;
      const matchedKeys = matchedIngredients.filter(i => !COMMON_BASICS.has(normalize(i))).length;
      score = Math.max(25, Math.round((matchedKeys / totalKeys) * 100));
    }
  }

  return { matched: matchedIngredients.length, total: recipe.ingredients.length, score, missing: missingIngredients };
};

/* ══════════════════════════════════════════════════════════════
   GET /api/recipes — list all (with optional search/category)
══════════════════════════════════════════════════════════════ */
router.get('/', (req, res) => {
  const { search, category } = req.query;
  let result = recipes;

  if (search) {
    const q = normalize(search);
    result = result.filter(
      (r) => normalize(r.name).includes(q) || normalize(r.description).includes(q)
    );
  }
  if (category) {
    result = result.filter((r) => normalize(r.category) === normalize(category));
  }

  res.json({ success: true, count: result.length, recipes: result });
});

/* ══════════════════════════════════════════════════════════════
   GET /api/recipes/all — full list (for featured carousel)
══════════════════════════════════════════════════════════════ */
router.get('/all', (req, res) => {
  res.json({ success: true, count: recipes.length, recipes });
});

/* ══════════════════════════════════════════════════════════════
   GET /api/recipes/categories/all
══════════════════════════════════════════════════════════════ */
router.get('/categories/all', (req, res) => {
  const categories = [...new Set(recipes.map((r) => r.category))].sort();
  res.json({ success: true, categories });
});

/* ══════════════════════════════════════════════════════════════
   GET /api/recipes/stats — app stats (for hero counters)
══════════════════════════════════════════════════════════════ */
router.get('/stats', (req, res) => {
  const veg    = recipes.filter(r => r.type === 'vegetarian').length;
  const nonveg = recipes.filter(r => r.type === 'non-vegetarian').length;
  res.json({
    success: true,
    stats: {
      total: recipes.length,
      vegetarian: veg,
      nonVegetarian: nonveg,
      categories: [...new Set(recipes.map(r => r.category))].length,
    },
  });
});

/* ══════════════════════════════════════════════════════════════
   POST /api/recipes/find-matching-recipes
══════════════════════════════════════════════════════════════ */
router.post('/find-matching-recipes', (req, res) => {
  const { ingredients } = req.body;

  if (!ingredients || !Array.isArray(ingredients) || ingredients.length === 0) {
    return res.status(400).json({
      success: false,
      message: 'Please provide a non-empty array of ingredients.',
    });
  }

  const MIN_SCORE = 20;

  const scored = recipes
    .map((recipe) => {
      const { matched, total, score, missing } = getMatchScore(recipe, ingredients);
      return {
        ...recipe,
        matchScore: score,
        matchedCount: matched,
        totalIngredients: total,
        missingIngredients: missing,
      };
    })
    .filter((r) => r.matchScore >= MIN_SCORE)
    .sort((a, b) => {
      if (b.matchScore !== a.matchScore) return b.matchScore - a.matchScore;
      return a.missingIngredients.length - b.missingIngredients.length;
    });

  if (scored.length === 0) {
    return res.json({
      success: true,
      count: 0,
      recipes: [],
      message: 'No recipes found. Try adding more ingredients!',
    });
  }

  res.json({ success: true, count: scored.length, recipes: scored });
});

/* ══════════════════════════════════════════════════════════════
   GET /api/recipes/:id — single recipe detail
══════════════════════════════════════════════════════════════ */
router.get('/:id', (req, res) => {
  const id     = parseInt(req.params.id);
  const recipe = recipes.find((r) => r.id === id);
  if (!recipe) return res.status(404).json({ success: false, message: 'Recipe not found.' });
  res.json({ success: true, recipe });
});

/* ══════════════════════════════════════════════════════════════
   POST /api/recipes/:id/missing
══════════════════════════════════════════════════════════════ */
router.post('/:id/missing', (req, res) => {
  const id     = parseInt(req.params.id);
  const recipe = recipes.find((r) => r.id === id);
  if (!recipe) return res.status(404).json({ success: false, message: 'Recipe not found.' });

  const { ingredients = [] } = req.body;
  const { matched, total, score, missing } = getMatchScore(recipe, ingredients);

  res.json({
    success: true,
    recipeId: id,
    recipeName: recipe.name,
    matchScore: score,
    matchedCount: matched,
    totalIngredients: total,
    missingIngredients: missing,
  });
});

module.exports = router;
