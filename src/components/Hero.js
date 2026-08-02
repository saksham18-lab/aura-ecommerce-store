import { store } from '../store/state.js';

export function renderHero(container) {
  container.innerHTML = `
    <section class="hero-section">
      <div class="hero-bg-glow"></div>
      
      <div class="hero-container">
        <!-- Hero Text Content -->
        <div class="hero-content">
          <div class="pill-tag">
            <span class="pulse-dot"></span>
            SUMMER TECH COLLECTION 2026
          </div>
          
          <h1 class="hero-title">
            Engineered for <br />
            <span class="gradient-text">Pure Precision & Sound.</span>
          </h1>

          <p class="hero-subtitle">
            Experience next-generation acoustic clarity, master-crafted ergonomics, and seamless smart gear built for modern creators.
          </p>

          <div class="hero-actions">
            <button class="btn btn-primary btn-lg hero-cta-btn" id="heroShopBtn">
              Explore Collection
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </button>

            <button class="btn btn-glass btn-lg" id="heroPromoBtn">
              <span class="promo-tag">CODE: AURA20</span>
              Get 20% OFF
            </button>
          </div>

          <!-- Feature Highlights -->
          <div class="hero-features">
            <div class="feature-item">
              <div class="feature-icon">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </div>
              <div>
                <strong>Free Express Shipping</strong>
                <span>Orders over $150</span>
              </div>
            </div>

            <div class="feature-item">
              <div class="feature-icon">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                </svg>
              </div>
              <div>
                <strong>2-Year Warranty</strong>
                <span>Direct replacement</span>
              </div>
            </div>

            <div class="feature-item">
              <div class="feature-icon">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <circle cx="12" cy="12" r="10"/>
                  <polyline points="12 6 12 12 16 14"/>
                </svg>
              </div>
              <div>
                <strong>30-Day Trial</strong>
                <span>100% money back</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Hero Image Card -->
        <div class="hero-visual">
          <div class="hero-card-glow"></div>
          <div class="hero-card-frame">
            <img src="/images/hero_banner.png" alt="AURA Flagship Headphones" class="hero-image" />
            
            <!-- Floating Badge Card -->
            <div class="floating-product-card">
              <div class="floating-icon">🎧</div>
              <div>
                <div class="floating-title">AURA Pulse Pro</div>
                <div class="floating-price">$299.99 <span class="old-price">$349.99</span></div>
              </div>
              <button class="floating-buy-btn" id="heroQuickBuyBtn">Quick Shop</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;

  // Attach event listeners
  container.querySelector('#heroShopBtn')?.addEventListener('click', () => {
    document.querySelector('#catalogSection')?.scrollIntoView({ behavior: 'smooth' });
  });

  container.querySelector('#heroPromoBtn')?.addEventListener('click', () => {
    store.applyPromoCode('AURA20');
    store.toggleCart(true);
  });

  container.querySelector('#heroQuickBuyBtn')?.addEventListener('click', () => {
    store.openQuickView('aura-headphones-v1');
  });
}
