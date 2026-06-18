/* ═══════════════════════════════════════════════════════════════
   RASOI ASSISTANT — Premium Script
   ═══════════════════════════════════════════════════════════════ */

const API_BASE = window.location.origin + '/api/recipes';
const FAVORITES_KEY = 'rasoiAssistant_favorites_v2';

let selectedIngredients = [];
let currentRecipes      = [];
let currentRecipeDetail = null;
let favorites           = JSON.parse(localStorage.getItem(FAVORITES_KEY) || '[]');

/* ── All known ingredients for autocomplete ── */
const ALL_INGREDIENTS = [
  "all purpose flour", "apples", "basmati rice", "beans", "bell peppers", "bitter gourd", "black lentils", "black tea", "bottle gourd", "bread rolls", "cabbage", "capsicum", "carrots", "cashews", "cauliflower", "chicken", "chickpeas", "coconut", "coconut milk", "cooked rice", "drumsticks", "eggplant", "eggs", "fenugreek leaves", "fish", "garlic", "gram flour", "grapes", "green chilies", "green peas", "heavy cream", "kidney beans", "lamb shanks", "lemon", "mango pulp", "milk", "milk powder", "minced mutton", "mushrooms", "mutton", "noodles", "okra", "onions", "paneer", "peanuts", "peas", "pomegranate seeds", "potatoes", "prawns", "puffed rice", "pumpkin", "raw banana", "raw jackfruit", "rice batter", "rice flour", "roasted gram", "semolina", "spinach", "spring onions", "sweet potatoes", "tamarind", "tapioca pearls", "tomatoes", "vinegar", "wheat flour", "white lentils", "whole wheat flour", "yellow lentils", "yogurt"
];

/* ── DOM shortcuts ── */
const $ = (s) => document.querySelector(s);
const ingredientInput   = $('#ingredient-input');
const addBtn            = $('#add-ingredient-btn');
const tagsContainer     = $('#ingredient-tags');
const findBtn           = $('#find-recipes-btn');
const countLabel        = $('#ingredient-count-label');
const loadingContainer  = $('#loading-container');
const resultsSection    = $('#results-section');
const resultsCount      = $('#results-count');
const sortSelect        = $('#sort-select');
const noResults         = $('#no-results');
const suggestionsDD     = $('#suggestions-dropdown');
const favoritesSection  = $('#favorites-section');
const favoritesGrid     = $('#favorites-grid');
const navFavCount       = $('#nav-fav-count');
const toast             = $('#toast');

/* ══════════════════════════════════════════════════════════════
   INIT
══════════════════════════════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', () => {
  initCursorGlow();
  initScrollReveal();
  initNavScroll();
  initCounters();
  initFeaturedCarousel();
  updateFavUI();
  bindEvents();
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
   NAVBAR — SCROLL BEHAVIOUR
══════════════════════════════════════════════════════════════ */
function initNavScroll() {
  const header = $('#site-header');
  if (!header) return;
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 40);
  }, { passive: true });
}

/* ══════════════════════════════════════════════════════════════
   SCROLL REVEAL (Intersection Observer)
══════════════════════════════════════════════════════════════ */
function initScrollReveal() {
  const els = document.querySelectorAll('.scroll-reveal');
  if (!els.length) return;
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); }
    });
  }, { threshold: 0.12 });
  els.forEach(el => io.observe(el));
}

/* ══════════════════════════════════════════════════════════════
   ANIMATED COUNTERS
══════════════════════════════════════════════════════════════ */
function initCounters() {
  const counters = document.querySelectorAll('.stat-number[data-count]');
  if (!counters.length) return;
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      animateCounter(e.target);
      io.unobserve(e.target);
    });
  }, { threshold: 0.5 });
  counters.forEach(c => io.observe(c));
}

function animateCounter(el) {
  const target = parseInt(el.dataset.count, 10);
  const duration = 1500;
  const start = performance.now();
  function step(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.round(eased * target);
    if (progress < 1) requestAnimationFrame(step);
    else el.textContent = target;
  }
  requestAnimationFrame(step);
}

/* ══════════════════════════════════════════════════════════════
   FEATURED CAROUSEL
══════════════════════════════════════════════════════════════ */
async function initFeaturedCarousel() {
  const vegCarousel = $('#veg-carousel');
  const nonvegCarousel = $('#nonveg-carousel');
  if (!vegCarousel || !nonvegCarousel) return;

  /* Try fetching all recipes from API, fallback to static */
  let allRecipes = [];
  try {
    const res = await fetch(`${API_BASE}/all`);
    if (res.ok) {
      const data = await res.json();
      allRecipes = data.recipes || [];
    }
  } catch (_) {}

  /* Fallback hardcoded highlights if API not ready */
  if (!allRecipes.length) {
    allRecipes = [
      { id:1,  name:'Paneer Butter Masala', description:'A rich creamy North Indian curry with paneer in a tomato-cashew gravy.', type:'vegetarian',    image:'🧀', prepTime:'15 mins', cookTime:'25 mins', difficulty:'Medium', tags:['vegetarian','creamy','classic'] },
      { id:2,  name:'Dal Tadka',            description:'Comforting yellow lentils tempered with ghee, cumin, garlic and red chilies.', type:'vegetarian',  image:'🥣', prepTime:'10 mins', cookTime:'20 mins', difficulty:'Easy',   tags:['vegetarian','protein-rich'] },
      { id:16, name:'Butter Chicken',       description:'Iconic Punjabi chicken in a rich velvety tomato butter gravy.', type:'non-vegetarian', image:'🍗', prepTime:'20 mins', cookTime:'25 mins', difficulty:'Medium', tags:['non-veg','creamy','classic'] },
      { id:4,  name:'Vegetable Biryani',    description:'Fragrant basmati rice with veggies, herbs and aromatic steamed spices.', type:'vegetarian',    image:'🍚', prepTime:'30 mins', cookTime:'40 mins', difficulty:'Hard',   tags:['vegetarian','festive'] },
      { id:19, name:'Dhaba Egg Curry',      description:'Boiled eggs simmered in a robust spicy onion-tomato dhaba-style gravy.', type:'non-vegetarian', image:'🥚', prepTime:'10 mins', cookTime:'25 mins', difficulty:'Easy',   tags:['non-veg','spicy'] },
      { id:5,  name:'Chickpea Masala',      description:'Zesty chickpea curry cooked in a spicy onion-tomato gravy.', type:'vegetarian',    image:'🍲', prepTime:'10 mins', cookTime:'30 mins', difficulty:'Medium', tags:['vegetarian','vegan'] },
      { id:17, name:'Chicken Biryani',      description:'Aromatic layered rice dish with marinated chicken and fresh herbs.', type:'non-vegetarian', image:'🥘', prepTime:'30 mins', cookTime:'40 mins', difficulty:'Hard',   tags:['non-veg','festive'] },
      { id:20, name:'Goan Fish Curry',      description:'Tangy spicy Goan curry with tender fish in coconut tamarind gravy.', type:'non-vegetarian', image:'🐟', prepTime:'15 mins', cookTime:'20 mins', difficulty:'Medium', tags:['non-veg','coastal'] },
    ];
  }

  const vegRecipes = allRecipes.filter(r => r.type === 'vegetarian');
  const nonvegRecipes = allRecipes.filter(r => r.type === 'non-vegetarian');

  // Update counts
  if ($('#veg-carousel-count')) $('#veg-carousel-count').textContent = `${vegRecipes.length} Recipes`;
  if ($('#nonveg-carousel-count')) $('#nonveg-carousel-count').textContent = `${nonvegRecipes.length} Recipes`;

  // Helper function to render a carousel's cards
  function renderCarouselCards(carousel, recipes) {
    carousel.innerHTML = recipes.map(r => {
      const isVeg = r.type === 'vegetarian';
      return `
        <div class="featured-card" data-id="${r.id}" tabindex="0" role="button" aria-label="View ${r.name}">
          <span class="fc-emoji">${r.image}</span>
          <div class="fc-type-badge ${isVeg ? 'veg' : 'nonveg'}">${isVeg ? '🌿 Veg' : '🍖 Non-Veg'}</div>
          <div class="fc-title">${r.name}</div>
          <div class="fc-desc">${r.description}</div>
          <div class="fc-meta">
            <span class="fc-meta-item">⏱ ${r.prepTime}</span>
            <span class="fc-meta-item">🔥 ${r.cookTime}</span>
            <span class="fc-meta-item">📊 ${r.difficulty}</span>
          </div>
        </div>`;
    }).join('');

    // Click events
    carousel.querySelectorAll('.featured-card').forEach(card => {
      card.addEventListener('click', () => {
        const id = parseInt(card.dataset.id);
        const found = allRecipes.find(r => r.id === id);
        if (found) {
          if (found.matchScore === undefined) found.matchScore = null;
          if (!found.steps) found.steps = ['Please search for this recipe first to see step-by-step instructions.'];
          if (!found.ingredients) found.ingredients = ['Search for this recipe to see full ingredient list.'];
          openRecipeModal(id, found);
        }
      });
    });
  }

  renderCarouselCards(vegCarousel, vegRecipes);
  renderCarouselCards(nonvegCarousel, nonvegRecipes);

  // Setup carousel scroll controls for a specific carousel group
  function setupCarouselControls(carousel, prevBtn, nextBtn, dotsWrap, recipes) {
    const CARDS_VISIBLE = getCardsVisible();
    const totalDots = Math.ceil(recipes.length / CARDS_VISIBLE);
    if (dotsWrap) {
      dotsWrap.innerHTML = Array.from({ length: Math.max(totalDots, 1) }, (_, i) =>
        `<div class="carousel-dot ${i === 0 ? 'active' : ''}" data-idx="${i}"></div>`
      ).join('');
    }

    let currentIdx = 0;
    const cardWidth = 280 + 24; // width + gap

    function scrollTo(idx) {
      currentIdx = Math.max(0, Math.min(idx, Math.max(0, recipes.length - CARDS_VISIBLE)));
      carousel.scrollTo({ left: currentIdx * cardWidth, behavior: 'smooth' });
      if (dotsWrap) {
        dotsWrap.querySelectorAll('.carousel-dot').forEach((d, i) => {
          const dotIdx = parseInt(d.dataset.idx);
          d.classList.toggle('active', Math.floor(currentIdx / CARDS_VISIBLE) === dotIdx);
        });
      }
    }

    prevBtn?.addEventListener('click', () => scrollTo(currentIdx - CARDS_VISIBLE));
    nextBtn?.addEventListener('click', () => scrollTo(currentIdx + CARDS_VISIBLE));
    dotsWrap?.querySelectorAll('.carousel-dot').forEach(dot => {
      dot.addEventListener('click', () => scrollTo(parseInt(dot.dataset.idx) * CARDS_VISIBLE));
    });

    let autoTimer = null;
    function startAutoScroll() {
      if (recipes.length > CARDS_VISIBLE) {
        clearInterval(autoTimer);
        autoTimer = setInterval(() => {
          let nextIdx = currentIdx + CARDS_VISIBLE;
          if (nextIdx >= recipes.length) nextIdx = 0;
          scrollTo(nextIdx);
        }, 5000 + Math.random() * 2000);
      }
    }

    function stopAutoScroll() {
      clearInterval(autoTimer);
    }

    // Auto scroll setup (only if there are enough items)
    if (recipes.length > CARDS_VISIBLE) {
      startAutoScroll();

      carousel.addEventListener('mouseenter', stopAutoScroll);
      carousel.addEventListener('mouseleave', startAutoScroll);
    }

    return { startAutoScroll, stopAutoScroll, scrollTo };
  }

  const vegControls = setupCarouselControls(vegCarousel, $('#veg-carousel-prev'), $('#veg-carousel-next'), $('#veg-carousel-dots'), vegRecipes);
  const nonvegControls = setupCarouselControls(nonvegCarousel, $('#nonveg-carousel-prev'), $('#nonveg-carousel-next'), $('#nonveg-carousel-dots'), nonvegRecipes);

  $('#btn-show-all-veg')?.addEventListener('click', () => {
    window.location.href = 'recipes.html?type=vegetarian';
  });

  $('#btn-show-all-nonveg')?.addEventListener('click', () => {
    window.location.href = 'recipes.html?type=non-vegetarian';
  });
}

function getCardsVisible() {
  if (window.innerWidth < 600) return 1;
  if (window.innerWidth < 900) return 2;
  return 3;
}

/* ══════════════════════════════════════════════════════════════
   EVENT BINDINGS
══════════════════════════════════════════════════════════════ */
function bindEvents() {
  addBtn.addEventListener('click', addIngredientFromInput);
  ingredientInput.addEventListener('keydown', e => { if (e.key === 'Enter') addIngredientFromInput(); });
  ingredientInput.addEventListener('input', handleSuggestions);
  ingredientInput.addEventListener('focus', handleSuggestions);
  document.addEventListener('click', e => { if (!e.target.closest('.input-wrapper')) suggestionsDD.classList.remove('active'); });

  findBtn.addEventListener('click', findRecipes);
  sortSelect.addEventListener('change', sortAndRender);

  $('#modal-close-btn')?.addEventListener('click', closeModal);
  $('#modal-close-footer-btn')?.addEventListener('click', closeModal);
  $('#modal-fav-btn')?.addEventListener('click', toggleFavFromModal);
  $('#recipe-modal')?.addEventListener('click', e => { if (e.target === $('#recipe-modal')) closeModal(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

  $('#clear-and-retry-btn')?.addEventListener('click', clearAll);
  $('#clear-favs-btn')?.addEventListener('click', clearAllFavorites);
  $('#nav-favorites-link')?.addEventListener('click', e => { e.preventDefault(); scrollToFavorites(); });

  /* Quick add chips */
  document.querySelectorAll('.chip[data-ingredient]').forEach(chip => {
    chip.addEventListener('click', () => {
      const ing = chip.dataset.ingredient;
      if (addIngredient(ing)) {
        chip.classList.add('added');
        animateBump(chip);
      }
    });
  });
}

/* ══════════════════════════════════════════════════════════════
   INGREDIENT MANAGEMENT
══════════════════════════════════════════════════════════════ */
function addIngredientFromInput() {
  const val = ingredientInput.value.trim();
  if (val) { addIngredient(val); ingredientInput.value = ''; suggestionsDD.classList.remove('active'); }
  ingredientInput.focus();
}

function addIngredient(name) {
  const normalized = name.toLowerCase().trim();
  if (!normalized || selectedIngredients.includes(normalized)) {
    if (selectedIngredients.includes(normalized)) showToast('⚠️ Already added!');
    return false;
  }
  selectedIngredients.push(normalized);
  renderTags();
  updateCountAndButton();
  document.querySelectorAll('.chip[data-ingredient]').forEach(chip => {
    if (chip.dataset.ingredient.toLowerCase() === normalized) chip.classList.add('added');
  });
  return true;
}

function removeIngredient(name) {
  selectedIngredients = selectedIngredients.filter(i => i !== name);
  renderTags();
  updateCountAndButton();
  document.querySelectorAll('.chip[data-ingredient]').forEach(chip => {
    if (chip.dataset.ingredient.toLowerCase() === name) chip.classList.remove('added');
  });
}

function renderTags() {
  tagsContainer.innerHTML = selectedIngredients.map(ing => `
    <div class="ingredient-tag" role="listitem">
      <span>${ing}</span>
      <button class="tag-remove" data-ingredient="${ing}" aria-label="Remove ${ing}">×</button>
    </div>
  `).join('');
  tagsContainer.querySelectorAll('.tag-remove').forEach(btn => {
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
  document.querySelectorAll('.chip').forEach(c => c.classList.remove('added'));
  if (resultsSection) resultsSection.hidden = true;
  if (noResults) noResults.hidden = true;
  ingredientInput.focus();
}

/* ══════════════════════════════════════════════════════════════
   AUTOCOMPLETE SUGGESTIONS
══════════════════════════════════════════════════════════════ */
function handleSuggestions() {
  const val = ingredientInput.value.toLowerCase().trim();
  if (!val) { suggestionsDD.classList.remove('active'); return; }
  const matches = ALL_INGREDIENTS.filter(i => i.includes(val) && !selectedIngredients.includes(i)).slice(0, 8);
  if (!matches.length) { suggestionsDD.classList.remove('active'); return; }
  suggestionsDD.innerHTML = matches.map(m => `<div class="suggestion-item" role="option">${m}</div>`).join('');
  suggestionsDD.classList.add('active');
  suggestionsDD.querySelectorAll('.suggestion-item').forEach(item => {
    item.addEventListener('click', () => {
      addIngredient(item.textContent);
      ingredientInput.value = '';
      suggestionsDD.classList.remove('active');
      ingredientInput.focus();
    });
  });
}

/* ══════════════════════════════════════════════════════════════
   FIND RECIPES
══════════════════════════════════════════════════════════════ */
async function findRecipes() {
  if (!selectedIngredients.length) return;

  resultsSection.hidden = true;
  noResults.hidden = true;
  loadingContainer.hidden = false;

  /* Scroll to results area smoothly */
  loadingContainer.scrollIntoView({ behavior: 'smooth', block: 'start' });

  try {
    const res = await fetch(`${API_BASE}/find-matching-recipes`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ingredients: selectedIngredients }),
    });
    if (!res.ok) throw new Error(`Server ${res.status}`);
    const data = await res.json();

    if (!data.success || !data.recipes?.length) {
      noResults.hidden = false;
    } else {
      currentRecipes = data.recipes;
      sortAndRender();
      resultsSection.hidden = false;
      setTimeout(() => resultsSection.scrollIntoView({ behavior: 'smooth', block: 'start' }), 100);
    }
  } catch (err) {
    showToast(`❌ Error: ${err.message}`);
  } finally {
    loadingContainer.hidden = true;
  }
}

/* ══════════════════════════════════════════════════════════════
   SORT & RENDER RESULTS
══════════════════════════════════════════════════════════════ */
function sortAndRender() {
  const sortBy = sortSelect.value;
  let veg    = currentRecipes.filter(r => r.type === 'vegetarian');
  let nonveg = currentRecipes.filter(r => r.type === 'non-vegetarian');

  const sortFn = (a, b) => {
    if (sortBy === 'time') return (parseInt(a.prepTime) + parseInt(a.cookTime)) - (parseInt(b.prepTime) + parseInt(b.cookTime));
    if (sortBy === 'difficulty') { const d = { Easy:1, Medium:2, Hard:3 }; return (d[a.difficulty]||2) - (d[b.difficulty]||2); }
    return b.matchScore - a.matchScore;
  };

  veg.sort(sortFn);
  nonveg.sort(sortFn);

  resultsCount.textContent = `${currentRecipes.length} recipe${currentRecipes.length !== 1 ? 's' : ''} found`;
  $('#veg-results-count').textContent    = `${veg.length} recipe${veg.length !== 1 ? 's' : ''}`;
  $('#nonveg-results-count').textContent = `${nonveg.length} recipe${nonveg.length !== 1 ? 's' : ''}`;

  const vegReady     = veg.filter(r    => !r.missingIngredients?.length);
  const vegAddons    = veg.filter(r    =>  r.missingIngredients?.length);
  const nonvegReady  = nonveg.filter(r => !r.missingIngredients?.length);
  const nonvegAddons = nonveg.filter(r =>  r.missingIngredients?.length);

  renderSection(vegReady,    vegAddons,    '#veg-ready-recipe-grid',    '#veg-addons-recipe-grid',    '#veg-ready-empty-msg',    '#veg-addons-empty-msg');
  renderSection(nonvegReady, nonvegAddons, '#nonveg-ready-recipe-grid', '#nonveg-addons-recipe-grid', '#nonveg-ready-empty-msg', '#nonveg-addons-empty-msg');

  [
    '#veg-ready-recipe-grid', '#veg-addons-recipe-grid',
    '#nonveg-ready-recipe-grid', '#nonveg-addons-recipe-grid'
  ].forEach(sel => bindGridEvents($(sel)));
}

function renderSection(readyList, addonsList, readySel, addonsSel, readyEmptySel, addonsEmptySel) {
  const readyGrid    = $(readySel);
  const addonsGrid   = $(addonsSel);
  const readyEmpty   = $(readyEmptySel);
  const addonsEmpty  = $(addonsEmptySel);

  if (readyList.length) {
    readyGrid.innerHTML = readyList.map((r, i) => createRecipeCard(r, i)).join('');
    readyGrid.style.display = 'grid';
    readyEmpty.style.display = 'none';
  } else {
    readyGrid.innerHTML = '';
    readyGrid.style.display = 'none';
    readyEmpty.style.display = 'block';
  }

  if (addonsList.length) {
    addonsGrid.innerHTML = addonsList.map((r, i) => createRecipeCard(r, i + readyList.length)).join('');
    addonsGrid.style.display = 'grid';
    addonsEmpty.style.display = 'none';
  } else {
    addonsGrid.innerHTML = '';
    addonsGrid.style.display = 'none';
    addonsEmpty.style.display = 'block';
  }
}

/* ══════════════════════════════════════════════════════════════
   CREATE RECIPE CARD HTML
══════════════════════════════════════════════════════════════ */
function createRecipeCard(recipe, index) {
  const pct       = recipe.matchScore || 0;
  const matchClass = pct >= 75 ? 'match-high' : pct >= 50 ? 'match-medium' : 'match-low';
  const isFav      = favorites.some(f => f.id === recipe.id);
  const missing    = recipe.missingIngredients?.length || 0;
  const delay      = (index * 0.07).toFixed(2);

  /* SVG ring circumference */
  const R = 16;
  const C = 2 * Math.PI * R;
  const dash = ((pct / 100) * C).toFixed(1);
  const ringColor = pct >= 75 ? '#27ae60' : pct >= 50 ? '#f39c12' : '#e74c3c';

  const diffColors = { Easy: '#27ae60', Medium: '#f39c12', Hard: '#e74c3c' };
  const diffBg     = diffColors[recipe.difficulty] || '#888';

  return `
    <div class="recipe-card" data-id="${recipe.id}" style="animation-delay:${delay}s" role="listitem" tabindex="0">
      <div class="card-top">
        <span class="card-emoji">${recipe.image}</span>
        <div style="display:flex;align-items:center;gap:0.5rem">
          <div class="card-score-ring" title="${pct}% match">
            <svg width="40" height="40" viewBox="0 0 40 40">
              <circle class="ring-track" cx="20" cy="20" r="${R}"/>
              <circle class="ring-fill"  cx="20" cy="20" r="${R}"
                stroke="${ringColor}"
                stroke-dasharray="${dash} ${C}"
                style="transition:stroke-dasharray 1s ease ${delay}s"/>
            </svg>
            <div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:0.6rem;font-weight:700;color:${ringColor}">${pct}%</div>
          </div>
        </div>
      </div>
      <h3 class="card-name">${recipe.name}</h3>
      <p class="card-description">${recipe.description}</p>
      <div class="card-meta">
        <span class="card-meta-item">⏱ ${recipe.prepTime}</span>
        <span class="card-meta-item">🔥 ${recipe.cookTime}</span>
        <span class="card-meta-item">👤 ${recipe.servings}</span>
        <span class="card-meta-item" style="color:${diffBg}">● ${recipe.difficulty}</span>
      </div>
      <div class="card-footer">
        <div class="card-tags">${(recipe.tags || []).slice(0,3).map(t => `<span class="card-tag">${t}</span>`).join('')}</div>
        <div style="display:flex;align-items:center;gap:0.5rem">
          ${missing ? `<span class="card-missing-badge">⚠ ${missing} missing</span>` : ''}
          <button class="card-fav-btn ${isFav ? 'is-fav' : ''}" data-id="${recipe.id}" title="${isFav ? 'Remove from favorites' : 'Save to favorites'}">${isFav ? '❤️' : '🤍'}</button>
        </div>
      </div>
    </div>`;
}

/* ══════════════════════════════════════════════════════════════
   GRID EVENT BINDING
══════════════════════════════════════════════════════════════ */
function bindGridEvents(grid) {
  if (!grid) return;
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
  grid.querySelectorAll('.card-fav-btn').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      animateBump(btn);
      toggleFavorite(parseInt(btn.dataset.id));
    });
  });
}

/* ══════════════════════════════════════════════════════════════
   MODAL — OPEN
══════════════════════════════════════════════════════════════ */
function openRecipeModal(id, fallback = null) {
  const recipe = currentRecipes.find(r => r.id === id)
              || favorites.find(f => f.id === id)
              || fallback;
  if (!recipe) return;
  currentRecipeDetail = recipe;

  /* Populate hero */
  $('#modal-emoji').textContent     = recipe.image || '🍛';
  $('#modal-category').textContent  = recipe.category || 'Indian';
  $('#modal-recipe-name').textContent = recipe.name;
  $('#modal-description').textContent = recipe.description;
  $('#modal-prep-time').textContent    = recipe.prepTime || '—';
  $('#modal-cook-time').textContent    = recipe.cookTime || '—';
  $('#modal-servings').textContent     = recipe.servings || '—';
  $('#modal-difficulty').textContent   = recipe.difficulty || '—';

  /* Nutrition facts */
  const nutritionContainer = $('#modal-nutrition');
  if (recipe.nutrition) {
    nutritionContainer.style.display = 'flex';
    $('#modal-cal').textContent = recipe.nutrition.calories || '—';
    $('#modal-pro').textContent = recipe.nutrition.protein || '—';
    $('#modal-carb').textContent = recipe.nutrition.carbs || '—';
    $('#modal-fat').textContent = recipe.nutrition.fat || '—';
  } else {
    nutritionContainer.style.display = 'none';
  }

  /* Type badge */
  const typeBadge = $('#modal-type-badge');
  if (recipe.type === 'vegetarian') {
    typeBadge.textContent = '🌿 Vegetarian';
    typeBadge.className = 'modal-type-badge veg-badge';
  } else {
    typeBadge.textContent = '🍖 Non-Vegetarian';
    typeBadge.className = 'modal-type-badge nonveg-badge';
  }

  /* Match bar */
  const wrapper = $('#modal-match-bar-wrapper');
  if (recipe.matchScore != null) {
    wrapper.style.display = 'flex';
    $('#modal-match-bar').style.width = '0%';
    setTimeout(() => { $('#modal-match-bar').style.width = recipe.matchScore + '%'; }, 150);
    $('#modal-match-pct').textContent = recipe.matchScore + '%';
  } else {
    wrapper.style.display = 'none';
  }

  /* Difficulty colour */
  const diffBadge = $('#modal-difficulty-badge');
  const diffColor = { Easy:'#27ae60', Medium:'#f39c12', Hard:'#e74c3c' }[recipe.difficulty] || '#888';
  diffBadge.style.background = `${diffColor}18`;
  diffBadge.style.border = `1px solid ${diffColor}40`;
  diffBadge.style.color = diffColor;

  /* Ingredients list with stagger */
  const missing    = recipe.missingIngredients || [];
  const missingSet = new Set(missing.map(m => m.toLowerCase()));
  const ingredients = recipe.ingredients || [];
  $('#modal-ingredients-list').innerHTML = ingredients.map((ing, i) => {
    const isMissing = missingSet.has(ing.toLowerCase());
    return `<li class="${isMissing ? 'missing-ing' : ''}" style="animation-delay:${i * 0.05}s">${ing}</li>`;
  }).join('');

  /* Missing section */
  const missingSection = $('#modal-missing-section');
  if (missing.length) {
    missingSection.style.display = 'block';
    missingSection.hidden = false;
    $('#modal-missing-list').innerHTML = missing.map(m => `<li>${m}</li>`).join('');
  } else {
    missingSection.style.display = 'none';
    missingSection.hidden = true;
  }

  /* Spices section */
  const spicesSection = $('#modal-spices-section');
  const spices = recipe.spices || [];
  if (spices.length) {
    spicesSection.style.display = 'block';
    $('#modal-spices-list').innerHTML = spices.map(s => `<li>${s}</li>`).join('');
  } else {
    spicesSection.style.display = 'none';
  }

  /* Steps with stagger */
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
  $('#modal-match-bar').style.width = '0%';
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
  btn.classList.toggle('is-fav', isFav);
  text.textContent = isFav ? 'Saved ♥' : 'Save to Favorites';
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
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
    updateFavUI();
    if (currentRecipes.length) sortAndRender();
    updateModalFavBtn();
  } else {
    let recipe = currentRecipes.find(r => r.id === id);
    if (!recipe && currentRecipeDetail && currentRecipeDetail.id === id) {
      recipe = currentRecipeDetail;
    }
    
    if (recipe) {
      if (recipe.steps && recipe.steps[0] && recipe.steps[0].includes('search for this recipe first')) {
        fetch(`${API_BASE}/${id}`)
          .then(res => res.json())
          .then(data => {
            if (data.success && data.recipe) {
              favorites.push(data.recipe);
              showToast('❤️ Saved to favorites!');
              localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
              updateFavUI();
              updateModalFavBtn();
            }
          })
          .catch(() => {
            favorites.push(recipe);
            showToast('❤️ Saved to favorites!');
            localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
            updateFavUI();
            updateModalFavBtn();
          });
      } else {
        favorites.push(recipe);
        showToast('❤️ Saved to favorites!');
        localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
        updateFavUI();
        if (currentRecipes.length) sortAndRender();
        updateModalFavBtn();
      }
    } else {
      fetch(`${API_BASE}/${id}`)
        .then(res => res.json())
        .then(data => {
          if (data.success && data.recipe) {
            favorites.push(data.recipe);
            showToast('❤️ Saved to favorites!');
            localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
            updateFavUI();
            updateModalFavBtn();
          }
        })
        .catch(() => showToast('❌ Failed to save favorite'));
    }
  }
}

function updateFavUI() {
  navFavCount.textContent = favorites.length;
  if (favorites.length) {
    favoritesSection.style.display = 'block';
    favoritesSection.hidden = false;
    favoritesGrid.innerHTML = favorites.map((r, i) => createRecipeCard(r, i)).join('');
    bindGridEvents(favoritesGrid);
  } else {
    favoritesSection.style.display = 'none';
    favoritesSection.hidden = true;
  }
}

function clearAllFavorites() {
  favorites = [];
  localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
  updateFavUI();
  showToast('🗑️ All favorites cleared');
}

function scrollToFavorites() {
  if (!favorites.length) { showToast('No favorites saved yet'); return; }
  favoritesSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

/* ══════════════════════════════════════════════════════════════
   TOAST NOTIFICATION
══════════════════════════════════════════════════════════════ */
let toastTimer;
function showToast(message) {
  clearTimeout(toastTimer);
  toast.textContent = message;
  toast.classList.add('show');
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2800);
}

/* ══════════════════════════════════════════════════════════════
   MICRO ANIMATION — BUMP
══════════════════════════════════════════════════════════════ */
function animateBump(el) {
  if (!el) return;
  el.style.transform = 'scale(1.25)';
  setTimeout(() => { el.style.transform = ''; }, 200);
}
