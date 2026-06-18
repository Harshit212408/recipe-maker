/* ═══════════════════════════════════════════════════════════════
   RASOI ASSISTANT — Recipes Category Page Script
   ═══════════════════════════════════════════════════════════════ */

const API_BASE     = window.location.origin + '/api/recipes';
const FAVORITES_KEY = 'rasoiAssistant_favorites_v2';

let allRecipes        = [];   // full list fetched from API
let filteredRecipes   = [];   // after type + search filter
let favorites         = JSON.parse(localStorage.getItem(FAVORITES_KEY) || '[]');
let currentRecipeDetail = null;
let searchQuery       = '';
let sortMode          = 'name';

/* ── Read query param ── */
const params   = new URLSearchParams(window.location.search);
const recipeType = params.get('type') || 'vegetarian';   // 'vegetarian' | 'non-vegetarian'
const isVeg    = recipeType === 'vegetarian';

/* ── DOM shortcuts ── */
const $ = (s) => document.querySelector(s);

/* ══════════════════════════════════════════════════════════════
   INIT
══════════════════════════════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', () => {
  initCursorGlow();
  initNavScroll();
  applyPageMeta();
  updateNavFavCount();
  bindEvents();
  loadRecipes();
});

/* ══════════════════════════════════════════════════════════════
   CURSOR GLOW
══════════════════════════════════════════════════════════════ */
function initCursorGlow() {
  const glow = $('#cursor-glow');
  if (!glow) return;
  document.addEventListener('mousemove', (e) => {
    glow.style.left = e.clientX + 'px';
    glow.style.top  = e.clientY + 'px';
  });
}

/* ══════════════════════════════════════════════════════════════
   NAV SCROLL SHRINK
══════════════════════════════════════════════════════════════ */
function initNavScroll() {
  const header = $('#site-header');
  if (!header) return;
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 40);
  }, { passive: true });
}

/* ══════════════════════════════════════════════════════════════
   PAGE META — Title / Badge / Subtitle based on type
══════════════════════════════════════════════════════════════ */
function applyPageMeta() {
  const badge    = $('#recipes-type-badge');
  const title    = $('#recipes-main-title');
  const subtitle = $('#recipes-subtitle');

  if (isVeg) {
    document.title = 'Vegetarian Classics – Rasoi Assistant';
    if (badge)    { badge.textContent = '🌱 Vegetarian'; badge.className = 'recipes-title-badge veg'; }
    if (title)      title.textContent = 'Vegetarian Classics';
    if (subtitle)   subtitle.textContent = 'Explore all authentic vegetarian Indian recipes — from creamy curries to crispy snacks.';
  } else {
    document.title = 'Non-Vegetarian Delights – Rasoi Assistant';
    if (badge)    { badge.textContent = '🍖 Non-Vegetarian'; badge.className = 'recipes-title-badge nonveg'; }
    if (title)      title.textContent = 'Non-Vegetarian Delights';
    if (subtitle)   subtitle.textContent = 'Explore rich meat, chicken, seafood & egg recipes inspired by every corner of India.';
  }
}

/* ══════════════════════════════════════════════════════════════
   LOAD RECIPES FROM API
══════════════════════════════════════════════════════════════ */
async function loadRecipes() {
  showLoading(true);
  try {
    const res  = await fetch(`${API_BASE}/all`);
    const data = await res.json();
    if (data.recipes && data.recipes.length) {
      allRecipes = data.recipes.filter(r => r.type === recipeType);
    }
  } catch (err) {
    showToast('❌ Failed to load recipes. Please try again.');
  } finally {
    showLoading(false);
    applyFilters();
  }
}

/* ══════════════════════════════════════════════════════════════
   FILTER & SORT
══════════════════════════════════════════════════════════════ */
function applyFilters() {
  const q = searchQuery.toLowerCase().trim();

  filteredRecipes = allRecipes.filter(r => {
    if (!q) return true;
    return (
      r.name.toLowerCase().includes(q) ||
      r.description.toLowerCase().includes(q) ||
      (r.tags || []).some(t => t.toLowerCase().includes(q)) ||
      (r.ingredients || []).some(i => i.toLowerCase().includes(q))
    );
  });

  // Sort
  const diffOrder = { Easy: 1, Medium: 2, Hard: 3 };
  filteredRecipes.sort((a, b) => {
    switch (sortMode) {
      case 'cooktime': {
        const ta = parseInt(a.cookTime) || 0;
        const tb = parseInt(b.cookTime) || 0;
        return ta - tb;
      }
      case 'difficulty':
        return (diffOrder[a.difficulty] || 2) - (diffOrder[b.difficulty] || 2);
      case 'calories': {
        const ca = a.nutrition?.calories || 9999;
        const cb = b.nutrition?.calories || 9999;
        return ca - cb;
      }
      default: // 'name'
        return a.name.localeCompare(b.name);
    }
  });

  renderGrid();
}

/* ══════════════════════════════════════════════════════════════
   RENDER GRID
══════════════════════════════════════════════════════════════ */
function renderGrid() {
  const grid       = $('#recipes-grid');
  const container  = $('#recipes-grid-container');
  const noResults  = $('#recipes-no-results');
  const countEl    = $('#recipes-count');

  if (!grid) return;

  container.hidden = false;

  const total = allRecipes.length;
  const shown = filteredRecipes.length;
  if (countEl) {
    countEl.textContent = searchQuery
      ? `${shown} of ${total} recipe${total !== 1 ? 's' : ''}`
      : `${total} recipe${total !== 1 ? 's' : ''}`;
  }

  if (!filteredRecipes.length) {
    grid.innerHTML  = '';
    grid.style.display = 'none';
    noResults.hidden = false;
    return;
  }

  noResults.hidden = true;
  grid.style.display = 'grid';
  grid.innerHTML = filteredRecipes.map((r, i) => createRecipeCard(r, i)).join('');

  // Bind card click events
  grid.querySelectorAll('.recipe-card').forEach(card => {
    card.addEventListener('click', e => {
      if (e.target.closest('.card-fav-btn')) return;
      openRecipeModal(parseInt(card.dataset.id));
    });
    card.addEventListener('keydown', e => {
      if ((e.key === 'Enter' || e.key === ' ') && !e.target.closest('.card-fav-btn')) {
        e.preventDefault();
        openRecipeModal(parseInt(card.dataset.id));
      }
    });
  });

  // Bind fav button events
  grid.querySelectorAll('.card-fav-btn').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      animateBump(btn);
      toggleFavorite(parseInt(btn.dataset.id));
    });
  });
}

/* ══════════════════════════════════════════════════════════════
   CREATE RECIPE CARD (same structure as home page)
══════════════════════════════════════════════════════════════ */
function createRecipeCard(recipe, index) {
  const isFav     = favorites.some(f => f.id === recipe.id);
  const delay     = (index * 0.05).toFixed(2);
  const diffColors = { Easy: '#27ae60', Medium: '#f39c12', Hard: '#e74c3c' };
  const diffBg    = diffColors[recipe.difficulty] || '#888';

  return `
    <div class="recipe-card" data-id="${recipe.id}" style="animation-delay:${delay}s" role="listitem" tabindex="0">
      <div class="card-top">
        <span class="card-emoji">${recipe.image}</span>
        <div style="display:flex;flex-direction:column;align-items:flex-end;gap:0.3rem">
          <span class="card-meta-item" style="color:${diffBg}">● ${recipe.difficulty}</span>
          ${recipe.nutrition ? `<span class="card-meta-item">🔥 ${recipe.nutrition.calories} cal</span>` : ''}
        </div>
      </div>
      <h3 class="card-name">${recipe.name}</h3>
      <p class="card-description">${recipe.description}</p>
      <div class="card-meta">
        <span class="card-meta-item">⏱ ${recipe.prepTime}</span>
        <span class="card-meta-item">🍳 ${recipe.cookTime}</span>
        <span class="card-meta-item">👤 ${recipe.servings} servings</span>
      </div>
      <div class="card-footer">
        <div class="card-tags">${(recipe.tags || []).slice(0, 3).map(t => `<span class="card-tag">${t}</span>`).join('')}</div>
        <button class="card-fav-btn ${isFav ? 'is-fav' : ''}" data-id="${recipe.id}" title="${isFav ? 'Remove from favorites' : 'Save to favorites'}">${isFav ? '❤️' : '🤍'}</button>
      </div>
    </div>`;
}

/* ══════════════════════════════════════════════════════════════
   MODAL — OPEN
══════════════════════════════════════════════════════════════ */
function openRecipeModal(id) {
  const recipe = allRecipes.find(r => r.id === id) || favorites.find(f => f.id === id);
  if (!recipe) return;
  currentRecipeDetail = recipe;

  $('#modal-emoji').textContent       = recipe.image || '🍛';
  $('#modal-category').textContent    = recipe.category || 'Indian';
  $('#modal-recipe-name').textContent = recipe.name;
  $('#modal-description').textContent = recipe.description;
  $('#modal-prep-time').textContent   = recipe.prepTime || '—';
  $('#modal-cook-time').textContent   = recipe.cookTime || '—';
  $('#modal-servings').textContent    = recipe.servings || '—';
  $('#modal-difficulty').textContent  = recipe.difficulty || '—';

  /* Nutrition */
  const nutritionEl = $('#modal-nutrition');
  if (recipe.nutrition) {
    nutritionEl.style.display = 'flex';
    $('#modal-cal').textContent  = recipe.nutrition.calories || '—';
    $('#modal-pro').textContent  = recipe.nutrition.protein  || '—';
    $('#modal-carb').textContent = recipe.nutrition.carbs    || '—';
    $('#modal-fat').textContent  = recipe.nutrition.fat      || '—';
  } else {
    nutritionEl.style.display = 'none';
  }

  /* Type badge */
  const typeBadge = $('#modal-type-badge');
  if (recipe.type === 'vegetarian') {
    typeBadge.textContent = '🌿 Vegetarian';
    typeBadge.className   = 'modal-type-badge veg-badge';
  } else {
    typeBadge.textContent = '🍖 Non-Vegetarian';
    typeBadge.className   = 'modal-type-badge nonveg-badge';
  }

  /* Difficulty colour */
  const diffBadge = $('#modal-difficulty-badge');
  const diffColor = { Easy: '#27ae60', Medium: '#f39c12', Hard: '#e74c3c' }[recipe.difficulty] || '#888';
  diffBadge.style.background = `${diffColor}18`;
  diffBadge.style.border     = `1px solid ${diffColor}40`;
  diffBadge.style.color      = diffColor;

  /* Ingredients */
  const ingredients = recipe.ingredients || [];
  $('#modal-ingredients-list').innerHTML = ingredients.map((ing, i) =>
    `<li style="animation-delay:${i * 0.05}s">${ing}</li>`
  ).join('');

  /* Spices */
  const spicesSection = $('#modal-spices-section');
  const spices = recipe.spices || [];
  if (spices.length) {
    spicesSection.style.display = 'block';
    $('#modal-spices-list').innerHTML = spices.map(s => `<li>${s}</li>`).join('');
  } else {
    spicesSection.style.display = 'none';
  }

  /* Steps */
  const steps = recipe.steps || ['No steps available.'];
  $('#modal-steps-list').innerHTML = steps.map((s, i) =>
    `<li style="animation-delay:${i * 0.07}s">${s}</li>`
  ).join('');

  updateModalFavBtn();

  const modal = $('#recipe-modal');
  modal.hidden = false;
  requestAnimationFrame(() => modal.classList.add('active'));
  document.body.style.overflow = 'hidden';
}

/* ══════════════════════════════════════════════════════════════
   MODAL — CLOSE
══════════════════════════════════════════════════════════════ */
function closeModal() {
  const modal = $('#recipe-modal');
  modal.classList.remove('active');
  setTimeout(() => { modal.hidden = true; }, 350);
  document.body.style.overflow = '';
  currentRecipeDetail = null;
}

/* ══════════════════════════════════════════════════════════════
   FAVORITES
══════════════════════════════════════════════════════════════ */
function updateModalFavBtn() {
  if (!currentRecipeDetail) return;
  const isFav = favorites.some(f => f.id === currentRecipeDetail.id);
  const btn   = $('#modal-fav-btn');
  const text  = $('#modal-fav-text');
  if (btn)  btn.classList.toggle('is-fav', isFav);
  if (text) text.textContent = isFav ? 'Saved ♥' : 'Save to Favorites';
}

function toggleFavFromModal() {
  if (!currentRecipeDetail) return;
  toggleFavorite(currentRecipeDetail.id);
  updateModalFavBtn();
  animateBump($('#modal-fav-btn'));
}

function toggleFavorite(id) {
  const idx = favorites.findIndex(f => f.id === id);
  if (idx >= 0) {
    favorites.splice(idx, 1);
    showToast('💔 Removed from favorites');
  } else {
    const recipe = allRecipes.find(r => r.id === id)
                || favorites.find(f => f.id === id);
    if (recipe) {
      favorites.push(recipe);
      showToast('❤️ Saved to favorites!');
    }
  }
  localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
  updateNavFavCount();
  updateModalFavBtn();
  // Refresh fav icons on cards without full re-render
  document.querySelectorAll(`.card-fav-btn[data-id="${id}"]`).forEach(btn => {
    const isFav = favorites.some(f => f.id === id);
    btn.classList.toggle('is-fav', isFav);
    btn.textContent = isFav ? '❤️' : '🤍';
    btn.title = isFav ? 'Remove from favorites' : 'Save to favorites';
  });
}

function updateNavFavCount() {
  const el = $('#nav-fav-count');
  if (el) el.textContent = favorites.length;
}

/* ══════════════════════════════════════════════════════════════
   EVENT BINDINGS
══════════════════════════════════════════════════════════════ */
function bindEvents() {
  /* Search */
  const searchInput = $('#recipes-search-input');
  if (searchInput) {
    searchInput.addEventListener('input', () => {
      searchQuery = searchInput.value;
      applyFilters();
    });
  }

  /* Sort */
  const sortSelect = $('#recipes-sort-select');
  if (sortSelect) {
    sortSelect.addEventListener('change', () => {
      sortMode = sortSelect.value;
      applyFilters();
    });
  }

  /* Clear search button */
  $('#btn-clear-search')?.addEventListener('click', () => {
    searchQuery = '';
    const input = $('#recipes-search-input');
    if (input) input.value = '';
    applyFilters();
  });

  /* Modal close */
  $('#modal-close-btn')?.addEventListener('click', closeModal);
  $('#modal-close-footer-btn')?.addEventListener('click', closeModal);
  $('#modal-fav-btn')?.addEventListener('click', toggleFavFromModal);
  $('#recipe-modal')?.addEventListener('click', e => {
    if (e.target === $('#recipe-modal')) closeModal();
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeModal();
  });

  /* Nav favorites scrolls back to home favorites */
  $('#nav-favorites-link')?.addEventListener('click', e => {
    e.preventDefault();
    window.location.href = '/#favorites-section';
  });
}

/* ══════════════════════════════════════════════════════════════
   LOADING STATE
══════════════════════════════════════════════════════════════ */
function showLoading(show) {
  const loader    = $('#loading-container');
  const container = $('#recipes-grid-container');
  if (loader)    loader.style.display    = show ? 'flex' : 'none';
  if (container) container.hidden        = show;
}

/* ══════════════════════════════════════════════════════════════
   TOAST NOTIFICATION
══════════════════════════════════════════════════════════════ */
let toastTimer;
function showToast(message) {
  clearTimeout(toastTimer);
  const toast = $('#toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2800);
}

/* ══════════════════════════════════════════════════════════════
   MICRO ANIMATION
══════════════════════════════════════════════════════════════ */
function animateBump(el) {
  if (!el) return;
  el.style.transform = 'scale(1.25)';
  setTimeout(() => { el.style.transform = ''; }, 200);
}
