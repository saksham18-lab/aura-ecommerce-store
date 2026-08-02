import { store } from '../store/state.js';

export function renderToasts(container) {
  const state = store.getState();
  const toasts = state.toasts;

  container.innerHTML = `
    <div class="toast-container">
      ${toasts.map(toast => `
        <div class="toast toast-${toast.type}">
          <div class="toast-icon">
            ${toast.type === 'success' ? '✓' : toast.type === 'error' ? '✕' : toast.type === 'warning' ? '⚠️' : 'ℹ️'}
          </div>
          <div class="toast-message">${toast.message}</div>
        </div>
      `).join('')}
    </div>
  `;
}
