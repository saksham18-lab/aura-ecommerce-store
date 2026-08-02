import { store } from '../store/state.js';

export function renderHeader(container) {
  const state = store.getState();
  const totalCartCount = state.cart.reduce((sum, item) => sum + item.quantity, 0);
  const wishlistCount = state.wishlist.length;

  container.innerHTML = `
    <header class="navbar">
      <div class="navbar-container">
        <!-- Logo -->
        <a href="#" class="brand-logo" id="logoBtn">
          <div class="logo-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
              <polygon points="12 2 2 7 12 12 22 7 12 2"></polygon>
              <polyline points="2 17 12 22 22 17"></polyline>
              <polyline points="2 12 12 17 22 12"></polyline>
            </svg>
          </div>
          <span class="logo-text">AURA<span class="accent-dot">.</span></span>
        </a>

        <!-- Search Bar -->
        <div class="search-wrapper">
          <svg class="search-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="11" cy="11" r="8"></circle>
            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
          </svg>
          <input 
            type="text" 
            id="headerSearchInput" 
            class="search-input" 
            placeholder="Search audio, wearables, workspace gear..." 
            value="${state.searchQuery}"
          />
          ${state.searchQuery ? `
            <button class="clear-search-btn" id="clearSearchBtn">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>
          ` : ''}
        </div>

        <!-- Action Controls -->
        <div class="header-actions">
          <!-- Wishlist Toggle -->
          <button class="icon-action-btn" id="wishlistHeaderBtn" title="Wishlist">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="${wishlistCount > 0 ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l8.72-8.72 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
            </svg>
            ${wishlistCount > 0 ? `<span class="badge badge-wishlist">${wishlistCount}</span>` : ''}
          </button>

          <!-- Cart Trigger -->
          <button class="cart-trigger-btn" id="cartHeaderBtn">
            <div class="cart-icon-box">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
                <line x1="3" y1="6" x2="21" y2="6"></line>
                <path d="M16 10a4 4 0 0 1-8 0"></path>
              </svg>
              ${totalCartCount > 0 ? `<span class="badge badge-cart">${totalCartCount}</span>` : ''}
            </div>
            <span class="cart-label">Cart</span>
          </button>
        </div>
      </div>
    </header>
  `;

  // Attach event listeners
  const searchInput = container.querySelector('#headerSearchInput');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      store.setSearchQuery(e.target.value);
    });
  }

  const clearBtn = container.querySelector('#clearSearchBtn');
  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      store.setSearchQuery('');
    });
  }

  const cartBtn = container.querySelector('#cartHeaderBtn');
  if (cartBtn) {
    cartBtn.addEventListener('click', () => {
      store.toggleCart(true);
    });
  }

  const wishlistBtn = container.querySelector('#wishlistHeaderBtn');
  if (wishlistBtn) {
    wishlistBtn.addEventListener('click', () => {
      // Toggle wishlist filter or scroll down
      const currentCategory = store.getState().activeCategory;
      if (currentCategory === 'Wishlist') {
        store.setCategory('All');
      } else {
        store.setCategory('Wishlist');
      }
      document.querySelector('#catalogSection')?.scrollIntoView({ behavior: 'smooth' });
    });
  }
}
