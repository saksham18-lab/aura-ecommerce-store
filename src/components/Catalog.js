import { store } from '../store/state.js';
import { CATEGORIES } from '../data/products.js';
import { createProductCard } from './ProductCard.js';

export function renderCatalog(container) {
  const state = store.getState();

  // Filter products based on state
  let filteredProducts = state.products.filter(p => {
    // Category match
    if (state.activeCategory === 'Wishlist') {
      if (!state.wishlist.includes(p.id)) return false;
    } else if (state.activeCategory !== 'All' && p.category !== state.activeCategory) {
      return false;
    }

    // Search query match
    if (state.searchQuery.trim()) {
      const q = state.searchQuery.toLowerCase();
      const nameMatch = p.name.toLowerCase().includes(q);
      const descMatch = p.description.toLowerCase().includes(q);
      const catMatch = p.category.toLowerCase().includes(q);
      if (!nameMatch && !descMatch && !catMatch) return false;
    }

    // Max Price match
    if (p.price > state.maxPrice) return false;

    return true;
  });

  // Sort products
  filteredProducts.sort((a, b) => {
    if (state.sortBy === 'price-low') return a.price - b.price;
    if (state.sortBy === 'price-high') return b.price - a.price;
    if (state.sortBy === 'rating') return b.rating - a.rating;
    return b.reviewsCount - a.reviewsCount; // popular default
  });

  container.innerHTML = `
    <section class="catalog-section" id="catalogSection">
      <div class="catalog-container">
        
        <!-- Header Controls -->
        <div class="catalog-header">
          <div>
            <h2 class="section-title">
              ${state.activeCategory === 'Wishlist' ? 'Your Wishlist' : 'Featured Products'}
            </h2>
            <p class="section-subtitle">
              Showing ${filteredProducts.length} ${filteredProducts.length === 1 ? 'item' : 'items'} 
              ${state.searchQuery ? ` matching "${state.searchQuery}"` : ''}
            </p>
          </div>

          <!-- Controls Bar -->
          <div class="catalog-controls">
            <!-- Price Slider -->
            <div class="price-filter">
              <label for="priceRange">Max Price: <strong>$${state.maxPrice}</strong></label>
              <input 
                type="range" 
                id="priceRange" 
                min="30" 
                max="500" 
                step="10" 
                value="${state.maxPrice}"
              />
            </div>

            <!-- Sort Dropdown -->
            <div class="sort-wrapper">
              <label for="sortSelect">Sort By:</label>
              <select id="sortSelect" class="sort-select">
                <option value="popular" ${state.sortBy === 'popular' ? 'selected' : ''}>Most Popular</option>
                <option value="price-low" ${state.sortBy === 'price-low' ? 'selected' : ''}>Price: Low to High</option>
                <option value="price-high" ${state.sortBy === 'price-high' ? 'selected' : ''}>Price: High to Low</option>
                <option value="rating" ${state.sortBy === 'rating' ? 'selected' : ''}>Highest Rated</option>
              </select>
            </div>
          </div>
        </div>

        <!-- Category Pills -->
        <div class="category-pills">
          ${CATEGORIES.map(cat => `
            <button 
              class="pill-btn ${state.activeCategory === cat ? 'active' : ''}" 
              data-category="${cat}"
            >
              ${cat}
            </button>
          `).join('')}
          <button 
            class="pill-btn ${state.activeCategory === 'Wishlist' ? 'active' : ''}" 
            data-category="Wishlist"
          >
            ❤️ Wishlist (${state.wishlist.length})
          </button>
        </div>

        <!-- Product Grid -->
        ${filteredProducts.length > 0 ? `
          <div class="products-grid" id="productsGrid"></div>
        ` : `
          <div class="empty-state">
            <div class="empty-icon">🔍</div>
            <h3>No products found</h3>
            <p>Try adjusting your search query, price filter, or category selection.</p>
            <button class="btn btn-secondary" id="resetFiltersBtn">Reset Filters</button>
          </div>
        `}
      </div>
    </section>
  `;

  // Append product cards to grid
  const grid = container.querySelector('#productsGrid');
  if (grid) {
    filteredProducts.forEach(product => {
      grid.appendChild(createProductCard(product));
    });
  }

  // Event Listeners
  container.querySelectorAll('.pill-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      store.setCategory(e.target.dataset.category);
    });
  });

  const priceRange = container.querySelector('#priceRange');
  if (priceRange) {
    priceRange.addEventListener('input', (e) => {
      store.setMaxPrice(Number(e.target.value));
    });
  }

  const sortSelect = container.querySelector('#sortSelect');
  if (sortSelect) {
    sortSelect.addEventListener('change', (e) => {
      store.setSortBy(e.target.value);
    });
  }

  const resetBtn = container.querySelector('#resetFiltersBtn');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      store.setCategory('All');
      store.setSearchQuery('');
      store.setMaxPrice(500);
      store.setSortBy('popular');
    });
  }
}
