import { store } from './store/state.js';
import { renderHeader } from './components/Header.js';
import { renderHero } from './components/Hero.js';
import { renderCatalog } from './components/Catalog.js';
import { renderQuickViewModal } from './components/QuickViewModal.js';
import { renderCartDrawer } from './components/CartDrawer.js';
import { renderCheckoutModal } from './components/CheckoutModal.js';
import { renderToasts } from './components/Toast.js';

function renderApp() {
  const headerContainer = document.querySelector('#headerApp');
  const heroContainer = document.querySelector('#heroApp');
  const catalogContainer = document.querySelector('#catalogApp');
  const quickViewContainer = document.querySelector('#quickViewModalApp');
  const cartDrawerContainer = document.querySelector('#cartDrawerApp');
  const checkoutModalContainer = document.querySelector('#checkoutModalApp');
  const toastContainer = document.querySelector('#toastApp');

  if (headerContainer) renderHeader(headerContainer);
  if (heroContainer && !heroContainer.dataset.rendered) {
    renderHero(heroContainer);
    heroContainer.dataset.rendered = 'true';
  }
  if (catalogContainer) renderCatalog(catalogContainer);
  if (quickViewContainer) renderQuickViewModal(quickViewContainer);
  if (cartDrawerContainer) renderCartDrawer(cartDrawerContainer);
  if (checkoutModalContainer) renderCheckoutModal(checkoutModalContainer);
  if (toastContainer) renderToasts(toastContainer);
}

// Initial Render
document.addEventListener('DOMContentLoaded', () => {
  renderApp();
  // Subscribe to state store changes
  store.subscribe(() => {
    renderApp();
  });
});
