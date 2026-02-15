/**
 * Katana Cave - Shopping Cart Module
 * Handles all cart operations with localStorage persistence
 */

const CART_STORAGE_KEY = 'katanaCaveCart';
const ORDERS_STORAGE_KEY = 'katanaCaveOrders';

/**
 * Cart Manager - Singleton pattern for cart operations
 */
const CartManager = {
  /**
   * Get cart from localStorage
   * @returns {Object} Cart object with items array
   */
  getCart() {
    const cartData = localStorage.getItem(CART_STORAGE_KEY);
    if (cartData) {
      try {
        return JSON.parse(cartData);
      } catch (e) {
        console.error('Error parsing cart data:', e);
        return { items: [], lastUpdated: new Date().toISOString() };
      }
    }
    return { items: [], lastUpdated: new Date().toISOString() };
  },

  /**
   * Save cart to localStorage
   * @param {Object} cart - Cart object to save
   */
  saveCart(cart) {
    cart.lastUpdated = new Date().toISOString();
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    this.updateCartBadge();
    this.dispatchCartEvent('cartUpdated', cart);
  },

  /**
   * Add item to cart
   * @param {string} productId - Product ID to add
   * @param {number} quantity - Quantity to add (default: 1)
   * @returns {Object} Updated cart
   */
  addItem(productId, quantity = 1) {
    const product = getProductById(productId);
    if (!product) {
      console.error('Product not found:', productId);
      return null;
    }

    const cart = this.getCart();
    const existingItem = cart.items.find(item => item.productId === productId);

    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      cart.items.push({
        productId: productId,
        quantity: quantity,
        addedAt: new Date().toISOString()
      });
    }

    this.saveCart(cart);
    this.showToast(`${product.name} added to cart!`, 'success');
    return cart;
  },

  /**
   * Remove item from cart
   * @param {string} productId - Product ID to remove
   * @returns {Object} Updated cart
   */
  removeItem(productId) {
    const cart = this.getCart();
    const product = getProductById(productId);
    cart.items = cart.items.filter(item => item.productId !== productId);
    this.saveCart(cart);
    
    if (product) {
      this.showToast(`${product.name} removed from cart`, 'info');
    }
    return cart;
  },

  /**
   * Update item quantity
   * @param {string} productId - Product ID
   * @param {number} quantity - New quantity
   * @returns {Object} Updated cart
   */
  updateQuantity(productId, quantity) {
    if (quantity <= 0) {
      return this.removeItem(productId);
    }

    const cart = this.getCart();
    const item = cart.items.find(item => item.productId === productId);
    
    if (item) {
      item.quantity = quantity;
      this.saveCart(cart);
    }
    
    return cart;
  },

  /**
   * Get cart item count
   * @returns {number} Total number of items in cart
   */
  getItemCount() {
    const cart = this.getCart();
    return cart.items.reduce((total, item) => total + item.quantity, 0);
  },

  /**
   * Get cart total
   * @returns {number} Total price of all items
   */
  getCartTotal() {
    const cart = this.getCart();
    return cart.items.reduce((total, item) => {
      const product = getProductById(item.productId);
      if (product) {
        return total + (product.price * item.quantity);
      }
      return total;
    }, 0);
  },

  /**
   * Get detailed cart items with product info
   * @returns {Array} Array of cart items with full product details
   */
  getCartItemsWithDetails() {
    const cart = this.getCart();
    return cart.items.map(item => {
      const product = getProductById(item.productId);
      return {
        ...item,
        product: product,
        lineTotal: product ? product.price * item.quantity : 0
      };
    }).filter(item => item.product !== null);
  },

  /**
   * Clear the entire cart
   */
  clearCart() {
    const emptyCart = { items: [], lastUpdated: new Date().toISOString() };
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(emptyCart));
    this.updateCartBadge();
    this.dispatchCartEvent('cartCleared', emptyCart);
  },

  /**
   * Check if cart is empty
   * @returns {boolean} True if cart is empty
   */
  isEmpty() {
    return this.getItemCount() === 0;
  },

  /**
   * Update cart badge in navbar
   */
  updateCartBadge() {
    const badge = document.getElementById('cart-badge');
    const count = this.getItemCount();
    
    if (badge) {
      badge.textContent = count;
      badge.style.display = count > 0 ? 'flex' : 'none';
    }
  },

  /**
   * Show toast notification
   * @param {string} message - Message to display
   * @param {string} type - Toast type (success, error, info, warning)
   */
  showToast(message, type = 'info') {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.setAttribute('role', 'alert');
    toast.setAttribute('aria-live', 'polite');
    
    const icons = {
      success: '✓',
      error: '✕',
      info: 'ℹ',
      warning: '⚠'
    };

    toast.innerHTML = `
      <span class="toast-icon">${icons[type] || icons.info}</span>
      <span class="toast-message">${message}</span>
      <button class="toast-close" aria-label="Close notification">&times;</button>
    `;

    container.appendChild(toast);

    // Add close button functionality
    toast.querySelector('.toast-close').addEventListener('click', () => {
      toast.classList.add('toast-hiding');
      setTimeout(() => toast.remove(), 300);
    });

    // Trigger animation
    setTimeout(() => toast.classList.add('toast-visible'), 10);

    // Auto-remove after 4 seconds
    setTimeout(() => {
      if (toast.parentNode) {
        toast.classList.add('toast-hiding');
        setTimeout(() => toast.remove(), 300);
      }
    }, 4000);
  },

  /**
   * Dispatch custom cart event
   * @param {string} eventName - Event name
   * @param {Object} data - Event data
   */
  dispatchCartEvent(eventName, data) {
    const event = new CustomEvent(eventName, { detail: data });
    document.dispatchEvent(event);
  },

  /**
   * Generate unique order ID
   * @returns {string} Order ID
   */
  generateOrderId() {
    const date = new Date();
    const dateStr = date.toISOString().slice(0, 10).replace(/-/g, '');
    const random = Math.random().toString(36).substring(2, 8).toUpperCase();
    return `KC-${dateStr}-${random}`;
  },

  /**
   * Create order from cart
   * @param {Object} customerInfo - Customer information
   * @returns {Object} Order object
   */
  createOrder(customerInfo) {
    const cart = this.getCart();
    const items = this.getCartItemsWithDetails();
    
    const order = {
      orderId: this.generateOrderId(),
      customer: customerInfo,
      items: items.map(item => ({
        productId: item.productId,
        name: item.product.name,
        price: item.product.price,
        quantity: item.quantity,
        lineTotal: item.lineTotal
      })),
      subtotal: this.getCartTotal(),
      shipping: 0, // Free shipping
      total: this.getCartTotal(),
      status: 'pending',
      paymentMethod: 'cod', // Cash on Delivery
      createdAt: new Date().toISOString()
    };

    // Save order
    this.saveOrder(order);
    
    // Clear cart
    this.clearCart();

    return order;
  },

  /**
   * Save order to localStorage
   * @param {Object} order - Order object
   */
  saveOrder(order) {
    const ordersData = localStorage.getItem(ORDERS_STORAGE_KEY);
    let orders = [];
    
    if (ordersData) {
      try {
        orders = JSON.parse(ordersData);
      } catch (e) {
        console.error('Error parsing orders:', e);
        orders = [];
      }
    }

    orders.push(order);
    localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
  },

  /**
   * Get all orders
   * @returns {Array} Array of orders
   */
  getOrders() {
    const ordersData = localStorage.getItem(ORDERS_STORAGE_KEY);
    if (ordersData) {
      try {
        return JSON.parse(ordersData);
      } catch (e) {
        return [];
      }
    }
    return [];
  },

  /**
   * Get order by ID
   * @param {string} orderId - Order ID
   * @returns {Object|null} Order object or null
   */
  getOrderById(orderId) {
    const orders = this.getOrders();
    return orders.find(order => order.orderId === orderId) || null;
  }
};

/**
 * Initialize cart functionality on page load
 */
function initializeCart() {
  // Update cart badge on page load
  CartManager.updateCartBadge();

  // Add event listeners for Add to Cart buttons
  document.querySelectorAll('[data-add-to-cart]').forEach(button => {
    button.addEventListener('click', function(e) {
      e.preventDefault();
      const productId = this.getAttribute('data-add-to-cart');
      CartManager.addItem(productId);
    });
  });

  // Add event listeners for Buy Now buttons (add to cart and go to cart)
  document.querySelectorAll('[data-buy-now]').forEach(button => {
    button.addEventListener('click', function(e) {
      e.preventDefault();
      const productId = this.getAttribute('data-buy-now');
      CartManager.addItem(productId);
      window.location.href = 'cart.html';
    });
  });
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initializeCart);
} else {
  initializeCart();
}

// Export for module systems
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { CartManager };
}
