import { store } from '../store/state.js';

export function createProductCard(product) {
  const state = store.getState();
  const isWishlisted = state.wishlist.includes(product.id);
  const cartItem = state.cart.find(item => item.product.id === product.id);

  const card = document.createElement('div');
  card.className = 'product-card';
  card.dataset.id = product.id;

  card.innerHTML = `
    <div class="product-media">
      ${product.badge ? `<span class="product-badge badge-${product.badge.toLowerCase()}">${product.badge}</span>` : ''}
      
      <button class="wishlist-btn ${isWishlisted ? 'active' : ''}" data-action="wishlist" title="Add to wishlist">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="${isWishlisted ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2">
          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l8.72-8.72 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
        </svg>
      </button>

      <img src="${product.image}" alt="${product.name}" class="product-img" loading="lazy" />

      <button class="quick-view-overlay-btn" data-action="quickview">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
          <circle cx="12" cy="12" r="3"></circle>
        </svg>
        Quick View
      </button>
    </div>

    <div class="product-info">
      <div class="product-meta">
        <span class="product-category">${product.category}</span>
        <div class="product-rating">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" stroke="none">
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
          </svg>
          <span class="rating-val">${product.rating}</span>
          <span class="reviews-val">(${product.reviewsCount})</span>
        </div>
      </div>

      <h3 class="product-title" data-action="quickview">${product.name}</h3>
      <p class="product-short-desc">${product.description}</p>

      <div class="product-footer">
        <div class="price-box">
          <span class="current-price">$${product.price.toFixed(2)}</span>
          ${product.originalPrice ? `<span class="original-price">$${product.originalPrice.toFixed(2)}</span>` : ''}
        </div>

        <button class="btn btn-primary add-to-cart-btn ${cartItem ? 'in-cart' : ''}" data-action="addcart">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
            <line x1="3" y1="6" x2="21" y2="6"></line>
            <path d="M16 10a4 4 0 0 1-8 0"></path>
          </svg>
          <span>${cartItem ? `In Cart (${cartItem.quantity})` : 'Add to Cart'}</span>
        </button>
      </div>
    </div>
  `;

  // Attach event handlers
  card.addEventListener('click', (e) => {
    const actionTarget = e.target.closest('[data-action]');
    if (!actionTarget) return;

    const action = actionTarget.dataset.action;
    if (action === 'wishlist') {
      e.stopPropagation();
      store.toggleWishlist(product.id);
    } else if (action === 'quickview') {
      store.openQuickView(product.id);
    } else if (action === 'addcart') {
      e.stopPropagation();
      store.addToCart(product.id, 1);
    }
  });

  return card;
}
