import { PRODUCTS, PROMO_CODES } from '../data/products.js';

class StateStore {
  constructor() {
    this.subscribers = [];
    
    // Load persisted state or initial defaults
    const savedCart = localStorage.getItem('aura_cart');
    const savedWishlist = localStorage.getItem('aura_wishlist');

    this.state = {
      products: PRODUCTS,
      cart: savedCart ? JSON.parse(savedCart) : [],
      wishlist: savedWishlist ? JSON.parse(savedWishlist) : [],
      activeCategory: 'All',
      searchQuery: '',
      sortBy: 'popular',
      maxPrice: 500,
      isCartOpen: false,
      isCheckoutOpen: false,
      quickViewProduct: null,
      appliedPromo: null,
      toasts: []
    };
  }

  getState() {
    return this.state;
  }

  subscribe(listener) {
    this.subscribers.push(listener);
    return () => {
      this.subscribers = this.subscribers.filter(l => l !== listener);
    };
  }

  notify() {
    this.subscribers.forEach(listener => listener(this.state));
    // Persist cart & wishlist
    localStorage.setItem('aura_cart', JSON.stringify(this.state.cart));
    localStorage.setItem('aura_wishlist', JSON.stringify(this.state.wishlist));
  }

  // --- Cart Actions ---
  addToCart(productId, quantity = 1) {
    const product = this.state.products.find(p => p.id === productId);
    if (!product) return;

    const existingIndex = this.state.cart.findIndex(item => item.product.id === productId);
    if (existingIndex > -1) {
      this.state.cart[existingIndex].quantity += quantity;
    } else {
      this.state.cart.push({ product, quantity });
    }

    this.showToast(`Added ${product.name} to your cart`, 'success');
    this.notify();
  }

  updateCartQuantity(productId, newQty) {
    if (newQty <= 0) {
      this.removeFromCart(productId);
      return;
    }
    const item = this.state.cart.find(i => i.product.id === productId);
    if (item) {
      item.quantity = newQty;
      this.notify();
    }
  }

  removeFromCart(productId) {
    const item = this.state.cart.find(i => i.product.id === productId);
    this.state.cart = this.state.cart.filter(i => i.product.id !== productId);
    if (item) {
      this.showToast(`Removed ${item.product.name} from cart`, 'info');
    }
    this.notify();
  }

  clearCart() {
    this.state.cart = [];
    this.state.appliedPromo = null;
    this.notify();
  }

  // --- Wishlist Actions ---
  toggleWishlist(productId) {
    const product = this.state.products.find(p => p.id === productId);
    if (!product) return;

    if (this.state.wishlist.includes(productId)) {
      this.state.wishlist = this.state.wishlist.filter(id => id !== productId);
      this.showToast(`Removed from Wishlist`, 'info');
    } else {
      this.state.wishlist.push(productId);
      this.showToast(`Added ${product.name} to Wishlist`, 'success');
    }
    this.notify();
  }

  // --- Filter & Search Actions ---
  setCategory(category) {
    this.state.activeCategory = category;
    this.notify();
  }

  setSearchQuery(query) {
    this.state.searchQuery = query;
    this.notify();
  }

  setSortBy(sortBy) {
    this.state.sortBy = sortBy;
    this.notify();
  }

  setMaxPrice(price) {
    this.state.maxPrice = price;
    this.notify();
  }

  // --- Modal & Drawer UI Actions ---
  toggleCart(open = null) {
    this.state.isCartOpen = open !== null ? open : !this.state.isCartOpen;
    this.notify();
  }

  openCheckout() {
    if (this.state.cart.length === 0) {
      this.showToast('Your cart is empty', 'warning');
      return;
    }
    this.state.isCartOpen = false;
    this.state.isCheckoutOpen = true;
    this.notify();
  }

  closeCheckout() {
    this.state.isCheckoutOpen = false;
    this.notify();
  }

  openQuickView(productId) {
    const product = this.state.products.find(p => p.id === productId);
    this.state.quickViewProduct = product || null;
    this.notify();
  }

  closeQuickView() {
    this.state.quickViewProduct = null;
    this.notify();
  }

  // --- Promo Code ---
  applyPromoCode(code) {
    const formattedCode = code.trim().toUpperCase();
    if (PROMO_CODES[formattedCode]) {
      this.state.appliedPromo = {
        code: formattedCode,
        ...PROMO_CODES[formattedCode]
      };
      this.showToast(`Promo code '${formattedCode}' applied!`, 'success');
    } else {
      this.showToast('Invalid promo code. Try AURA20', 'error');
    }
    this.notify();
  }

  removePromoCode() {
    this.state.appliedPromo = null;
    this.showToast('Promo code removed', 'info');
    this.notify();
  }

  // --- Calculation Helpers ---
  getCartSubtotal() {
    return this.state.cart.reduce((total, item) => total + (item.product.price * item.quantity), 0);
  }

  getCartTotal() {
    const subtotal = this.getCartSubtotal();
    let discount = 0;
    if (this.state.appliedPromo?.discountPercentage) {
      discount = subtotal * (this.state.appliedPromo.discountPercentage / 100);
    }
    const isFreeShip = subtotal >= 150 || this.state.appliedPromo?.freeShipping;
    const shipping = isFreeShip ? 0 : 15.00;
    const tax = (subtotal - discount) * 0.08; // 8% tax

    return {
      subtotal,
      discount,
      shipping,
      tax,
      total: Math.max(0, subtotal - discount + shipping + tax)
    };
  }

  // --- Toast Notifications ---
  showToast(message, type = 'info') {
    const id = Date.now() + Math.random().toString(36).substr(2, 4);
    const toast = { id, message, type };
    this.state.toasts.push(toast);
    this.notify();

    setTimeout(() => {
      this.state.toasts = this.state.toasts.filter(t => t.id !== id);
      this.notify();
    }, 3500);
  }
}

export const store = new StateStore();
