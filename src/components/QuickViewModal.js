import { store } from '../store/state.js';

export function renderQuickViewModal(container) {
  const state = store.getState();
  const product = state.quickViewProduct;

  if (!product) {
    container.innerHTML = '';
    return;
  }

  const isWishlisted = state.wishlist.includes(product.id);
  const cartItem = state.cart.find(item => item.product.id === product.id);

  container.innerHTML = `
    <div class="modal-backdrop" id="modalBackdrop">
      <div class="modal-card quickview-card">
        
        <button class="modal-close-btn" id="closeQuickViewBtn" title="Close">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>

        <div class="quickview-grid">
          <!-- Media Column -->
          <div class="quickview-media">
            ${product.badge ? `<span class="product-badge badge-${product.badge.toLowerCase()}">${product.badge}</span>` : ''}
            <img src="${product.image}" alt="${product.name}" class="quickview-image" />
          </div>

          <!-- Content Column -->
          <div class="quickview-details">
            <div class="quickview-header">
              <span class="product-category">${product.category}</span>
              <h2 class="quickview-title">${product.name}</h2>

              <div class="product-rating">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                </svg>
                <span class="rating-val">${product.rating}</span>
                <span class="reviews-val">(${product.reviewsCount} customer reviews)</span>
              </div>

              <div class="quickview-price-box">
                <span class="current-price">$${product.price.toFixed(2)}</span>
                ${product.originalPrice ? `<span class="original-price">$${product.originalPrice.toFixed(2)}</span>` : ''}
                <span class="stock-status ${product.inStock ? 'in-stock' : 'out-stock'}">
                  ● ${product.inStock ? `In Stock (${product.stockCount} left)` : 'Out of Stock'}
                </span>
              </div>
            </div>

            <p class="quickview-description">${product.description}</p>

            <!-- Specs Table -->
            ${product.specs ? `
              <div class="specs-box">
                <div class="specs-title">Technical Specifications</div>
                <div class="specs-grid">
                  ${product.specs.map(spec => `
                    <div class="spec-item">
                      <span class="spec-label">${spec.label}</span>
                      <span class="spec-value">${spec.value}</span>
                    </div>
                  `).join('')}
                </div>
              </div>
            ` : ''}

            <!-- Purchase Controls -->
            <div class="quickview-actions">
              <div class="quantity-picker">
                <button class="qty-btn" id="qtyMinusBtn">-</button>
                <input type="number" class="qty-input" id="quickViewQtyInput" value="1" min="1" max="${product.stockCount}" readonly />
                <button class="qty-btn" id="qtyPlusBtn">+</button>
              </div>

              <button class="btn btn-primary btn-lg" id="quickViewAddCartBtn">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
                  <line x1="3" y1="6" x2="21" y2="6"></line>
                  <path d="M16 10a4 4 0 0 1-8 0"></path>
                </svg>
                ${cartItem ? `Add More (${cartItem.quantity} in cart)` : 'Add to Cart'}
              </button>

              <button class="btn btn-glass icon-btn-lg" id="quickViewWishlistBtn" title="Wishlist">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="${isWishlisted ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l8.72-8.72 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                </svg>
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  `;

  // Attach Event Handlers
  const backdrop = container.querySelector('#modalBackdrop');
  backdrop?.addEventListener('click', (e) => {
    if (e.target === backdrop) store.closeQuickView();
  });

  container.querySelector('#closeQuickViewBtn')?.addEventListener('click', () => {
    store.closeQuickView();
  });

  const qtyInput = container.querySelector('#quickViewQtyInput');
  container.querySelector('#qtyMinusBtn')?.addEventListener('click', () => {
    const val = parseInt(qtyInput.value, 10);
    if (val > 1) qtyInput.value = val - 1;
  });

  container.querySelector('#qtyPlusBtn')?.addEventListener('click', () => {
    const val = parseInt(qtyInput.value, 10);
    if (val < product.stockCount) qtyInput.value = val + 1;
  });

  container.querySelector('#quickViewAddCartBtn')?.addEventListener('click', () => {
    const qty = parseInt(qtyInput.value, 10);
    store.addToCart(product.id, qty);
    store.closeQuickView();
    store.toggleCart(true);
  });

  container.querySelector('#quickViewWishlistBtn')?.addEventListener('click', () => {
    store.toggleWishlist(product.id);
  });
}
