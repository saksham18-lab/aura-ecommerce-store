import { store } from '../store/state.js';

export function renderCheckoutModal(container) {
  const state = store.getState();
  if (!state.isCheckoutOpen) {
    container.innerHTML = '';
    return;
  }

  const totals = store.getCartTotal();

  // Internal component state for wizard steps
  if (!window._checkoutStep) window._checkoutStep = 1;
  if (!window._orderCompleted) window._orderCompleted = false;

  const currentStep = window._checkoutStep;
  const isCompleted = window._orderCompleted;

  container.innerHTML = `
    <div class="modal-backdrop" id="checkoutBackdrop">
      <div class="modal-card checkout-card">
        
        <!-- Modal Header -->
        <div class="modal-header">
          <div>
            <h2 class="modal-title">
              ${isCompleted ? 'Order Confirmed!' : 'Express Checkout'}
            </h2>
            <p class="modal-subtitle">
              ${isCompleted ? 'Thank you for your purchase with AURA Store' : `Step ${currentStep} of 2 - ${currentStep === 1 ? 'Shipping Information' : 'Payment Details'}`}
            </p>
          </div>

          <button class="modal-close-btn" id="closeCheckoutBtn">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>

        ${!isCompleted ? `
          <!-- Step Indicator -->
          <div class="checkout-steps">
            <div class="step-item ${currentStep >= 1 ? 'active' : ''}">
              <div class="step-num">1</div>
              <span>Shipping</span>
            </div>
            <div class="step-line ${currentStep >= 2 ? 'active' : ''}"></div>
            <div class="step-item ${currentStep >= 2 ? 'active' : ''}">
              <div class="step-num">2</div>
              <span>Payment</span>
            </div>
          </div>

          <div class="checkout-body">
            <!-- Left Column: Form -->
            <div class="checkout-form-col">
              ${currentStep === 1 ? `
                <form id="shippingForm" class="checkout-form">
                  <h3 class="form-section-title">Shipping Address</h3>
                  
                  <div class="form-grid">
                    <div class="form-group full-width">
                      <label>Full Name</label>
                      <input type="text" id="custName" required placeholder="Alex Morgan" value="Alex Morgan" />
                    </div>

                    <div class="form-group full-width">
                      <label>Email Address</label>
                      <input type="email" id="custEmail" required placeholder="alex.morgan@example.com" value="alex.morgan@example.com" />
                    </div>

                    <div class="form-group full-width">
                      <label>Street Address</label>
                      <input type="text" id="custAddress" required placeholder="742 Evergreen Terrace" value="742 Evergreen Terrace" />
                    </div>

                    <div class="form-group">
                      <label>City</label>
                      <input type="text" id="custCity" required placeholder="San Francisco" value="San Francisco" />
                    </div>

                    <div class="form-group">
                      <label>ZIP / Postal Code</label>
                      <input type="text" id="custZip" required placeholder="94107" value="94107" />
                    </div>
                  </div>

                  <button type="submit" class="btn btn-primary btn-block btn-lg mt-4">
                    Continue to Payment
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                      <polyline points="12 5 19 12 12 19"></polyline>
                    </svg>
                  </button>
                </form>
              ` : `
                <form id="paymentForm" class="checkout-form">
                  <h3 class="form-section-title">Payment Method</h3>
                  
                  <!-- Payment Method Selector -->
                  <div class="payment-methods">
                    <label class="method-card active">
                      <input type="radio" name="payMethod" value="card" checked />
                      <div class="method-icon">💳</div>
                      <span>Credit Card</span>
                    </label>

                    <label class="method-card">
                      <input type="radio" name="payMethod" value="applepay" />
                      <div class="method-icon">🍎</div>
                      <span>Apple Pay</span>
                    </label>

                    <label class="method-card">
                      <input type="radio" name="payMethod" value="crypto" />
                      <div class="method-icon">⚡</div>
                      <span>Crypto</span>
                    </label>
                  </div>

                  <!-- Card Fields -->
                  <div class="card-fields" id="cardFieldsBox">
                    <div class="form-group full-width">
                      <label>Card Number</label>
                      <div class="input-icon-wrapper">
                        <input type="text" id="cardNumber" placeholder="4532 •••• •••• 8892" value="4532 8920 1142 8892" required max="19" />
                        <span class="card-brand-tag">VISA</span>
                      </div>
                    </div>

                    <div class="form-grid">
                      <div class="form-group">
                        <label>Expiry Date</label>
                        <input type="text" id="cardExpiry" placeholder="MM/YY" value="08/28" required max="5" />
                      </div>

                      <div class="form-group">
                        <label>CVC / CVV</label>
                        <input type="text" id="cardCvc" placeholder="123" value="882" required max="4" />
                      </div>
                    </div>
                  </div>

                  <div class="actions-row mt-4">
                    <button type="button" class="btn btn-secondary" id="backStepBtn">← Back</button>
                    <button type="submit" class="btn btn-primary btn-lg flex-1" id="placeOrderBtn">
                      Pay $${totals.total.toFixed(2)}
                    </button>
                  </div>
                </form>
              `}
            </div>

            <!-- Right Column: Order Summary Sidebar -->
            <div class="checkout-summary-col">
              <h3 class="form-section-title">Order Summary</h3>
              
              <div class="checkout-items-list">
                ${state.cart.map(item => `
                  <div class="mini-item-row">
                    <img src="${item.product.image}" alt="${item.product.name}" />
                    <div class="mini-item-info">
                      <div class="mini-item-title">${item.product.name}</div>
                      <div class="mini-item-qty">Qty: ${item.quantity}</div>
                    </div>
                    <div class="mini-item-price">$${(item.product.price * item.quantity).toFixed(2)}</div>
                  </div>
                `).join('')}
              </div>

              <div class="summary-breakdown mini-breakdown">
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
                  <span>Estimated Tax</span>
                  <span>$${totals.tax.toFixed(2)}</span>
                </div>
                <div class="summary-row">
                  <span>Shipping</span>
                  <span>${totals.shipping === 0 ? 'FREE' : `$${totals.shipping.toFixed(2)}`}</span>
                </div>
                <div class="summary-row total-row">
                  <span>Total</span>
                  <span>$${totals.total.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>
        ` : `
          <!-- Order Confirmation Completed State -->
          <div class="order-success-view">
            <div class="success-icon-badge">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                <polyline points="22 4 12 14.01 9 11.01"></polyline>
              </svg>
            </div>

            <h3 class="success-title">Order #AUR-${Math.floor(100000 + Math.random() * 900000)} Placed!</h3>
            <p class="success-msg">
              A confirmation email and tracking link have been sent to <strong>alex.morgan@example.com</strong>.
            </p>

            <div class="delivery-estimate-card">
              <div class="est-icon">🚚</div>
              <div>
                <strong>Estimated Express Delivery:</strong>
                <span>Wednesday, August 5, 2026</span>
              </div>
            </div>

            <div class="success-actions">
              <button class="btn btn-primary btn-lg" id="finishOrderBtn">
                Continue Shopping
              </button>
            </div>
          </div>
        `}

      </div>
    </div>
  `;

  // Attach Event Handlers
  const backdrop = container.querySelector('#checkoutBackdrop');
  backdrop?.addEventListener('click', (e) => {
    if (e.target === backdrop) {
      window._checkoutStep = 1;
      window._orderCompleted = false;
      store.closeCheckout();
    }
  });

  container.querySelector('#closeCheckoutBtn')?.addEventListener('click', () => {
    window._checkoutStep = 1;
    window._orderCompleted = false;
    store.closeCheckout();
  });

  // Step 1 Form Submission
  const shippingForm = container.querySelector('#shippingForm');
  shippingForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    window._checkoutStep = 2;
    renderCheckoutModal(container);
  });

  // Step 2 Back Button
  container.querySelector('#backStepBtn')?.addEventListener('click', () => {
    window._checkoutStep = 1;
    renderCheckoutModal(container);
  });

  // Step 2 Payment Form Submission
  const paymentForm = container.querySelector('#paymentForm');
  paymentForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = container.querySelector('#placeOrderBtn');
    if (btn) btn.innerHTML = `Processing Payment...`;

    setTimeout(() => {
      window._orderCompleted = true;
      store.clearCart();
      renderCheckoutModal(container);
    }, 1200);
  });

  // Finish Order Button
  container.querySelector('#finishOrderBtn')?.addEventListener('click', () => {
    window._checkoutStep = 1;
    window._orderCompleted = false;
    store.closeCheckout();
  });
}
