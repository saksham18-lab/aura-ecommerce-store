import { store } from '../store/state.js';

export function renderCartDrawer(container) {
  const state = store.getState();
  if (!state.isCartOpen) {
    container.innerHTML = '';
    return;
  }

  const totals = store.getCartTotal();
  const totalItems = state.cart.reduce((sum, item) => sum + item.quantity, 0);

  // Free shipping math ($150 target)
  const freeShipTarget = 150;
  const progressPercent = Math.min(100, (totals.subtotal / freeShipTarget) * 100);
  const amountNeeded = Math.max(0, freeShipTarget - totals.subtotal);

  container.innerHTML = `
    <div class="drawer-backdrop" id="cartBackdrop">
      <div class="drawer-panel">
        
        <!-- Drawer Header -->
        <div class="drawer-header">
          <div class="drawer-title-box">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <path d="M16 10a4 4 0 0 1-8 0"></path>
            </svg>
            <h3>Shopping Cart (${totalItems})</h3>
          </div>

          <button class="drawer-close-btn" id="closeCartBtn">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>

        <!-- Shipping Progress Bar -->
        <div class="shipping-progress-box">
          <div class="shipping-msg">
            ${amountNeeded === 0 || totals.shipping === 0 ? `
              🎉 <strong>Free Express Shipping Unlocked!</strong>
            ` : `
              Add <strong>$${amountNeeded.toFixed(2)}</strong> more for <strong>FREE Shipping</strong>
            `}
          </div>
          <div class="progress-track">
            <div class="progress-bar" style="width: ${progressPercent}%"></div>
          </div>
        </div>

        <!-- Cart Items Body -->
        <div class="drawer-body">
          ${state.cart.length > 0 ? `
            <div class="cart-items-list">
              ${state.cart.map(item => `
                <div class="cart-item" data-id="${item.product.id}">
                  <img src="${item.product.image}" alt="${item.product.name}" class="cart-item-img" />
                  
                  <div class="cart-item-info">
                    <div class="cart-item-title">${item.product.name}</div>
                    <div class="cart-item-price">$${item.product.price.toFixed(2)}</div>
                    
                    <div class="cart-qty-row">
                      <div class="mini-qty-picker">
                        <button class="mini-qty-btn" data-action="decrement">-</button>
                        <span class="mini-qty-val">${item.quantity}</span>
                        <button class="mini-qty-btn" data-action="increment">+</button>
                      </div>

                      <button class="cart-remove-btn" data-action="remove" title="Remove item">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                          <polyline points="3 6 5 6 21 6"></polyline>
                          <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                        </svg>
                      </button>
                    </div>
                  </div>

                  <div class="cart-item-total">
                    $${(item.product.price * item.quantity).toFixed(2)}
                  </div>
                </div>
              `).join('')}
            </div>
          ` : `
            <div class="empty-cart-view">
              <div class="empty-cart-icon">🛒</div>
              <h3>Your cart is empty</h3>
              <p>Looks like you haven't added any products to your cart yet.</p>
              <button class="btn btn-primary" id="startShopBtn">Start Shopping</button>
            </div>
          `}
        </div>

        <!-- Drawer Footer & Pricing Breakdown -->
        ${state.cart.length > 0 ? `
          <div class="drawer-footer">
            
            <!-- Promo Code Box -->
            <div class="promo-box">
              ${state.appliedPromo ? `
                <div class="applied-promo-tag">
                  <span>🏷️ Promo <strong>${state.appliedPromo.code}</strong> Applied</span>
                  <button id="removePromoBtn" class="remove-promo-x">✕</button>
                </div>
              ` : `
                <div class="promo-input-row">
                  <input type="text" id="promoInput" placeholder="Promo code (e.g. AURA20)" />
                  <button class="btn btn-secondary" id="applyPromoBtn">Apply</button>
                </div>
              `}
            </div>

            <!-- Pricing Breakdown -->
            <div class="summary-breakdown">
              <div class="summary-row">
                <span>Subtotal</span>
                <span>$${totals.subtotal.toFixed(2)}</span>
              </div>
              
              ${totals.discount > 0 ? `
                <div class="summary-row discount-row">
                  <span>Discount</span>
                  <span>-$${totals.discount.toFixed(2)}</span>
                </div>
              ` : ''}

              <div class="summary-row">
                <span>Estimated Tax (8%)</span>
                <span>$${totals.tax.toFixed(2)}</span>
              </div>

              <div class="summary-row">
                <span>Shipping</span>
                <span>${totals.shipping === 0 ? '<strong class="free-text">FREE</strong>' : `$${totals.shipping.toFixed(2)}`}</span>
              </div>

              <div class="summary-row total-row">
                <span>Total Amount</span>
                <span>$${totals.total.toFixed(2)}</span>
              </div>
            </div>

            <!-- Action CTA -->
            <button class="btn btn-primary btn-block btn-lg checkout-btn" id="proceedCheckoutBtn">
              Proceed to Checkout
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </button>
          </div>
        ` : ''}

      </div>
    </div>
  `;

  // Attach Event Listeners
  const backdrop = container.querySelector('#cartBackdrop');
  backdrop?.addEventListener('click', (e) => {
    if (e.target === backdrop) store.toggleCart(false);
  });

  container.querySelector('#closeCartBtn')?.addEventListener('click', () => {
    store.toggleCart(false);
  });

  container.querySelector('#startShopBtn')?.addEventListener('click', () => {
    store.toggleCart(false);
    document.querySelector('#catalogSection')?.scrollIntoView({ behavior: 'smooth' });
  });

  // Items quantity & removal handler
  container.querySelectorAll('.cart-item').forEach(itemEl => {
    const id = itemEl.dataset.id;
    const item = state.cart.find(i => i.product.id === id);
    if (!item) return;

    itemEl.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-action]');
      if (!btn) return;
      const action = btn.dataset.action;

      if (action === 'increment') store.updateCartQuantity(id, item.quantity + 1);
      if (action === 'decrement') store.updateCartQuantity(id, item.quantity - 1);
      if (action === 'remove') store.removeFromCart(id);
    });
  });

  // Promo Code
  container.querySelector('#applyPromoBtn')?.addEventListener('click', () => {
    const code = container.querySelector('#promoInput')?.value;
    if (code) store.applyPromoCode(code);
  });

  container.querySelector('#removePromoBtn')?.addEventListener('click', () => {
    store.removePromoCode();
  });

  // Checkout trigger
  container.querySelector('#proceedCheckoutBtn')?.addEventListener('click', () => {
    store.openCheckout();
  });
}
