const API_BASE = window.location.origin + '/api/recipes';
const FAVORITES_KEY = 'recipeFinder_favorites';

let selectedIngredients = [];
let currentRecipes = [];
let currentRecipeDetail = null;
let favorites = JSON.parse(localStorage.getItem(FAVORITES_KEY) || '[]');

const ALL_INGREDIENTS = [
  "basmati rice", "beans", "bell peppers", "bread rolls", "carrots",
  "cauliflower", "chicken", "chickpeas", "eggplant", "eggs", "fenugreek leaves",
  "fish", "gram flour", "green peas", "kidney beans", "mutton", "okra",
  "onions", "paneer", "peas", "potatoes", "rice batter", "spinach", "tomatoes",
  "whole wheat flour", "yellow lentils"
];

const $ = (sel) => document.querySelector(sel);
const ingredientInput = $('#ingredient-input');
const addBtn = $('#add-ingredient-btn');
const tagsContainer = $('#ingredient-tags');
const findBtn = $('#find-recipes-btn');
const countLabel = $('#ingredient-count-label');
const loadingContainer = $('#loading-container');
const resultsSection = $('#results-section');
const resultsTitle = $('#results-title');
const resultsCount = $('#results-count');
const sortSelect = $('#sort-select');
const noResults = $('#no-results');
const suggestionsDropdown = $('#suggestions-dropdown');
const favoritesSection = $('#favorites-section');
const favoritesGrid = $('#favorites-grid');
const navFavCount = $('#nav-fav-count');
const toast = $('#toast');

document.addEventListener('DOMContentLoaded', () => {
  updateFavUI();
  bindEvents();
});

function bindEvents() {
  addBtn.addEventListener('click', addIngredientFromInput);
  ingredientInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') addIngredientFromInput(); });
  ingredientInput.addEventListener('input', handleSuggestions);
  ingredientInput.addEventListener('focus', handleSuggestions);
  document.addEventListener('click', (e) => { if (!e.target.closest('.input-wrapper')) suggestionsDropdown.classList.remove('active'); });
  findBtn.addEventListener('click', findRecipes);
  sortSelect.addEventListener('change', sortAndRender);
  $('#modal-close-btn').addEventListener('click', closeModal);
  $('#modal-close-footer-btn').addEventListener('click', closeModal);
  $('#modal-fav-btn').addEventListener('click', toggleFavFromModal);
  $('#recipe-modal').addEventListener('click', (e) => { if (e.target === $('#recipe-modal')) closeModal(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });
  $('#clear-and-retry-btn').addEventListener('click', clearAll);
  $('#clear-favs-btn').addEventListener('click', clearAllFavorites);
  $('#nav-favorites-link').addEventListener('click', (e) => { e.preventDefault(); scrollToFavorites(); });

  document.querySelectorAll('.chip[data-ingredient]').forEach((chip) => {
    chip.addEventListener('click', () => {
      const ing = chip.dataset.ingredient;
      if (addIngredient(ing)) chip.classList.add('added');
    });
  });
}

function addIngredientFromInput() {
  const val = ingredientInput.value.trim();
  if (val) { addIngredient(val); ingredientInput.value = ''; suggestionsDropdown.classList.remove('active'); }
  ingredientInput.focus();
}

function addIngredient(name) {
  const normalized = name.toLowerCase().trim();
  if (!normalized || selectedIngredients.includes(normalized)) {
    if (selectedIngredients.includes(normalized)) showToast('Ingredient already added');
    return false;
  }
  selectedIngredients.push(normalized);
  renderTags();
  updateCountAndButton();
  document.querySelectorAll('.chip[data-ingredient]').forEach((chip) => {
    if (chip.dataset.ingredient.toLowerCase() === normalized) chip.classList.add('added');
  });
  return true;
}

function removeIngredient(name) {
  selectedIngredients = selectedIngredients.filter((i) => i !== name);
  renderTags();
  updateCountAndButton();
  document.querySelectorAll('.chip[data-ingredient]').forEach((chip) => {
    if (chip.dataset.ingredient.toLowerCase() === name) chip.classList.remove('added');
  });
}

function renderTags() {
  tagsContainer.innerHTML = selectedIngredients.map((ing) => `
    <div class="ingredient-tag" role="listitem">
      <span>${ing}</span>
      <button class="tag-remove" data-ingredient="${ing}" aria-label="Remove ${ing}">&times;</button>
    </div>
  `).join('');
  tagsContainer.querySelectorAll('.tag-remove').forEach((btn) => {
    btn.addEventListener('click', () => removeIngredient(btn.dataset.ingredient));
  });
}

function updateCountAndButton() {
  const n = selectedIngredients.length;
  countLabel.textContent = `${n} ingredient${n !== 1 ? 's' : ''} selected`;
  findBtn.disabled = n === 0;
}

function clearAll() {
  selectedIngredients = [];
  renderTags();
  updateCountAndButton();
  document.querySelectorAll('.chip').forEach((c) => c.classList.remove('added'));
  resultsSection.style.display = 'none';
  noResults.style.display = 'none';
  ingredientInput.focus();
}

function handleSuggestions() {
  const val = ingredientInput.value.toLowerCase().trim();
  if (!val) { suggestionsDropdown.classList.remove('active'); return; }
  const matches = ALL_INGREDIENTS.filter((i) => i.includes(val) && !selectedIngredients.includes(i)).slice(0, 8);
  if (matches.length === 0) { suggestionsDropdown.classList.remove('active'); return; }
  suggestionsDropdown.innerHTML = matches.map((m) => `<div class="suggestion-item" role="option">${m}</div>`).join('');
  suggestionsDropdown.classList.add('active');
  suggestionsDropdown.querySelectorAll('.suggestion-item').forEach((item) => {
    item.addEventListener('click', () => {
      addIngredient(item.textContent);
      ingredientInput.value = '';
      suggestionsDropdown.classList.remove('active');
      ingredientInput.focus();
    });
  });
}

async function findRecipes() {
  if (selectedIngredients.length === 0) return;
  
  loadingContainer.style.display = 'flex';
  resultsSection.style.display = 'none';
  noResults.style.display = 'none';

  try {
    const res = await fetch(`${API_BASE}/find-matching-recipes`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ingredients: selectedIngredients }),
    });
    
    if (!res.ok) throw new Error(`Server responded with ${res.status}`);
    
    const data = await res.json();

    if (!data.success || !data.recipes || data.recipes.length === 0) {
      noResults.style.display = 'block';
    } else {
      currentRecipes = data.recipes;
      sortAndRender();
      resultsSection.style.display = 'block';
    }
  } catch (err) {
    showToast(`Server Error: ${err.message}`);
  } finally {
    loadingContainer.style.display = 'none';
  }
}

function sortAndRender() {
  const sortBy = sortSelect.value;
  
  let vegRecipes = currentRecipes.filter((r) => r.type === 'vegetarian');
  let nonvegRecipes = currentRecipes.filter((r) => r.type === 'non-vegetarian');
  
  const sortFn = (a, b) => {
    if (sortBy === 'time') {
      return parseInt(a.prepTime) + parseInt(a.cookTime) - parseInt(b.prepTime) - parseInt(b.cookTime);
    } else if (sortBy === 'difficulty') {
      const diffOrder = { Easy: 1, Medium: 2, Hard: 3 };
      return (diffOrder[a.difficulty] || 2) - (diffOrder[b.difficulty] || 2);
    } else {
      return b.matchScore - a.matchScore;
    }
  };
  
  vegRecipes.sort(sortFn);
  nonvegRecipes.sort(sortFn);
  
  const totalCount = currentRecipes.length;
  resultsCount.textContent = `${totalCount} recipe${totalCount !== 1 ? 's' : ''} found`;
  
  $('#veg-results-count').textContent = `${vegRecipes.length} recipe${vegRecipes.length !== 1 ? 's' : ''}`;
  $('#nonveg-results-count').textContent = `${nonvegRecipes.length} recipe${nonvegRecipes.length !== 1 ? 's' : ''}`;

  const vegReady = vegRecipes.filter((r) => !r.missingIngredients || r.missingIngredients.length === 0);
  const vegAddons = vegRecipes.filter((r) => r.missingIngredients && r.missingIngredients.length > 0);

  const nonvegReady = nonvegRecipes.filter((r) => !r.missingIngredients || r.missingIngredients.length === 0);
  const nonvegAddons = nonvegRecipes.filter((r) => r.missingIngredients && r.missingIngredients.length > 0);

  const renderSection = (readyList, addonsList, readyGrid, addonsGrid, readyEmpty, addonsEmpty) => {
    if (readyList.length > 0) {
      readyGrid.innerHTML = readyList.map((r, i) => createRecipeCard(r, i)).join('');
      readyGrid.style.display = 'grid';
      readyEmpty.style.display = 'none';
    } else {
      readyGrid.innerHTML = '';
      readyGrid.style.display = 'none';
      readyEmpty.style.display = 'block';
    }

    if (addonsList.length > 0) {
      addonsGrid.innerHTML = addonsList.map((r, i) => createRecipeCard(r, i + readyList.length)).join('');
      addonsGrid.style.display = 'grid';
      addonsEmpty.style.display = 'none';
    } else {
      addonsGrid.innerHTML = '';
      addonsGrid.style.display = 'none';
      addonsEmpty.style.display = 'block';
    }
  };

  const vegReadyGrid = $('#veg-ready-recipe-grid');
  const vegAddonsGrid = $('#veg-addons-recipe-grid');
  const vegReadyEmpty = $('#veg-ready-empty-msg');
  const vegAddonsEmpty = $('#veg-addons-empty-msg');

  const nonvegReadyGrid = $('#nonveg-ready-recipe-grid');
  const nonvegAddonsGrid = $('#nonveg-addons-recipe-grid');
  const nonvegReadyEmpty = $('#nonveg-ready-empty-msg');
  const nonvegAddonsEmpty = $('#nonveg-addons-empty-msg');

  renderSection(vegReady, vegAddons, vegReadyGrid, vegAddonsGrid, vegReadyEmpty, vegAddonsEmpty);
  renderSection(nonvegReady, nonvegAddons, nonvegReadyGrid, nonvegAddonsGrid, nonvegReadyEmpty, nonvegAddonsEmpty);

  const bindGridEvents = (grid) => {
    grid.querySelectorAll('.recipe-card').forEach((card) => {
      card.addEventListener('click', (e) => {
        if (e.target.closest('.card-fav-btn')) return;
        const id = parseInt(card.dataset.id);
        openRecipeModal(id);
      });
    });
    grid.querySelectorAll('.card-fav-btn').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleFavorite(parseInt(btn.dataset.id));
      });
    });
  };

  bindGridEvents(vegReadyGrid);
  bindGridEvents(vegAddonsGrid);
  bindGridEvents(nonvegReadyGrid);
  bindGridEvents(nonvegAddonsGrid);
}

function createRecipeCard(recipe, index) {
  const matchClass = recipe.matchScore >= 75 ? 'match-high' : recipe.matchScore >= 50 ? 'match-medium' : 'match-low';
  const isFav = favorites.some((f) => f.id === recipe.id);
  const missingCount = recipe.missingIngredients ? recipe.missingIngredients.length : 0;
  return `
    <div class="recipe-card" data-id="${recipe.id}" style="animation-delay:${index * 0.08}s" role="listitem">
      <div class="card-top">
        <span class="card-emoji">${recipe.image}</span>
        <span class="card-match-badge ${matchClass}">${recipe.matchScore}% match</span>
      </div>
      <h3 class="card-name">${recipe.name}</h3>
      <p class="card-description">${recipe.description}</p>
      <div class="card-meta">
        <span class="card-meta-item">⏱ ${recipe.prepTime}</span>
        <span class="card-meta-item">🔥 ${recipe.cookTime}</span>
        <span class="card-meta-item">👤 ${recipe.servings}</span>
        <span class="card-meta-item">📊 ${recipe.difficulty}</span>
      </div>
      <div class="card-footer">
        <div class="card-tags">${recipe.tags.slice(0, 3).map((t) => `<span class="card-tag">${t}</span>`).join('')}</div>
        <div style="display:flex;align-items:center;gap:0.5rem">
          ${missingCount > 0 ? `<span class="card-missing-badge">⚠ ${missingCount} missing</span>` : ''}
          <button class="card-fav-btn ${isFav ? 'is-fav' : ''}" data-id="${recipe.id}" title="${isFav ? 'Remove from favorites' : 'Save to favorites'}">${isFav ? '❤️' : '🤍'}</button>
        </div>
      </div>
    </div>
  `;
}

function openRecipeModal(id) {
  const recipe = currentRecipes.find((r) => r.id === id) || favorites.find((f) => f.id === id);
  if (!recipe) return;
  currentRecipeDetail = recipe;

  $('#modal-emoji').textContent = recipe.image;
  $('#modal-category').textContent = recipe.category;
  $('#modal-recipe-name').textContent = recipe.name;
  $('#modal-description').textContent = recipe.description;
  $('#modal-prep-time').textContent = recipe.prepTime;
  $('#modal-cook-time').textContent = recipe.cookTime;
  $('#modal-servings').textContent = recipe.servings;
  $('#modal-difficulty').textContent = recipe.difficulty;

  const wrapper = $('#modal-match-bar-wrapper');
  if (recipe.matchScore !== undefined) {
    wrapper.style.display = 'flex';
    setTimeout(() => { $('#modal-match-bar').style.width = recipe.matchScore + '%'; }, 100);
    $('#modal-match-pct').textContent = recipe.matchScore + '%';
  } else {
    wrapper.style.display = 'none';
  }

  const missing = recipe.missingIngredients || [];
  const missingSet = new Set(missing.map((m) => m.toLowerCase()));
  $('#modal-ingredients-list').innerHTML = recipe.ingredients.map((ing) => {
    const isMissing = missingSet.has(ing.toLowerCase());
    return `<li class="${isMissing ? 'missing-ing' : ''}">${ing}</li>`;
  }).join('');

  const missingSection = $('#modal-missing-section');
  if (missing.length > 0) {
    missingSection.style.display = 'block';
    $('#modal-missing-list').innerHTML = missing.map((m) => `<li>${m}</li>`).join('');
  } else {
    missingSection.style.display = 'none';
  }


  // Render spices section
  const spicesSection = $('#modal-spices-section');
  if (spicesSection) {
    const spices = recipe.spices || [];
    if (spices.length > 0) {
      spicesSection.style.display = 'block';
      $('#modal-spices-list').innerHTML = spices.map((s) => `<li>${s}</li>`).join('');
    } else {
      spicesSection.style.display = 'none';
    }
  }

  $('#modal-steps-list').innerHTML = recipe.steps.map((s) => `<li>${s}</li>`).join('');

  updateModalFavBtn();

  const modal = $('#recipe-modal');
  modal.style.display = 'flex';
  requestAnimationFrame(() => modal.classList.add('active'));
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  const modal = $('#recipe-modal');
  modal.classList.remove('active');
  setTimeout(() => { modal.style.display = 'none'; }, 300);
  document.body.style.overflow = '';
  $('#modal-match-bar').style.width = '0%';
  currentRecipeDetail = null;
}

function updateModalFavBtn() {
  if (!currentRecipeDetail) return;
  const isFav = favorites.some((f) => f.id === currentRecipeDetail.id);
  const btn = $('#modal-fav-btn');
  const text = $('#modal-fav-text');
  if (isFav) { btn.classList.add('is-fav'); text.textContent = 'Saved ♥'; }
  else { btn.classList.remove('is-fav'); text.textContent = 'Save to Favorites'; }
}

function toggleFavFromModal() {
  if (!currentRecipeDetail) return;
  toggleFavorite(currentRecipeDetail.id);
  updateModalFavBtn();
}

function toggleFavorite(id) {
  const existing = favorites.findIndex((f) => f.id === id);
  if (existing >= 0) {
    favorites.splice(existing, 1);
    showToast('Removed from favorites');
  } else {
    const recipe = currentRecipes.find((r) => r.id === id);
    if (recipe) { favorites.push(recipe); showToast('Saved to favorites ❤️'); }
  }
  localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
  updateFavUI();
  sortAndRender();
}

function updateFavUI() {
  navFavCount.textContent = favorites.length;
  if (favorites.length > 0) {
    favoritesSection.style.display = 'block';
    favoritesGrid.innerHTML = favorites.map((r, i) => createRecipeCard(r, i)).join('');
    favoritesGrid.querySelectorAll('.recipe-card').forEach((card) => {
      card.addEventListener('click', (e) => {
        if (e.target.closest('.card-fav-btn')) return;
        openRecipeModal(parseInt(card.dataset.id));
      });
    });
    favoritesGrid.querySelectorAll('.card-fav-btn').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleFavorite(parseInt(btn.dataset.id));
      });
    });
  } else {
    favoritesSection.style.display = 'none';
  }
}

function clearAllFavorites() {
  favorites = [];
  localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
  updateFavUI();
  showToast('All favorites cleared');
}

function scrollToFavorites() {
  if (favorites.length === 0) { showToast('No favorites saved yet'); return; }
  favoritesSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2500);
}

// Tab slider functionality removed for side-by-side layouts
