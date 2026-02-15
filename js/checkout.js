/**
 * Katana Cave - Checkout Module
 * Handles checkout form validation and order processing
 */

/**
 * Checkout Form Validator
 */
const CheckoutValidator = {
  /**
   * Validation rules for form fields
   */
  rules: {
    name: {
      required: true,
      minLength: 2,
      maxLength: 100,
      pattern: /^[a-zA-Z\s'-]+$/,
      message: 'Please enter a valid name (letters, spaces, hyphens, and apostrophes only)'
    },
    email: {
      required: true,
      pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
      message: 'Please enter a valid email address'
    },
    phone: {
      required: true,
      pattern: /^[\d\s\-+()]{10,20}$/,
      message: 'Please enter a valid phone number (10-20 digits)'
    },
    address: {
      required: true,
      minLength: 10,
      maxLength: 200,
      message: 'Please enter your full street address (minimum 10 characters)'
    },
    city: {
      required: true,
      minLength: 2,
      maxLength: 50,
      pattern: /^[a-zA-Z\s'-]+$/,
      message: 'Please enter a valid city name'
    },
    postalCode: {
      required: true,
      pattern: /^[\d\-]{4,10}$/,
      message: 'Please enter a valid postal code'
    },
    country: {
      required: true,
      message: 'Please select a country'
    }
  },

  /**
   * Validate a single field
   * @param {string} fieldName - Name of the field
   * @param {string} value - Field value
   * @returns {Object} Validation result
   */
  validateField(fieldName, value) {
    const rule = this.rules[fieldName];
    if (!rule) return { valid: true };

    const trimmedValue = value.trim();

    // Check required
    if (rule.required && !trimmedValue) {
      return { valid: false, message: `This field is required` };
    }

    // Check minimum length
    if (rule.minLength && trimmedValue.length < rule.minLength) {
      return { valid: false, message: rule.message || `Minimum ${rule.minLength} characters required` };
    }

    // Check maximum length
    if (rule.maxLength && trimmedValue.length > rule.maxLength) {
      return { valid: false, message: rule.message || `Maximum ${rule.maxLength} characters allowed` };
    }

    // Check pattern
    if (rule.pattern && !rule.pattern.test(trimmedValue)) {
      return { valid: false, message: rule.message };
    }

    return { valid: true };
  },

  /**
   * Validate entire form
   * @param {Object} formData - Form data object
   * @returns {Object} Validation result with errors
   */
  validateForm(formData) {
    const errors = {};
    let isValid = true;

    for (const [fieldName, value] of Object.entries(formData)) {
      const result = this.validateField(fieldName, value);
      if (!result.valid) {
        errors[fieldName] = result.message;
        isValid = false;
      }
    }

    return { isValid, errors };
  },

  /**
   * Show field error
   * @param {HTMLElement} field - Form field element
   * @param {string} message - Error message
   */
  showFieldError(field, message) {
    field.classList.add('is-invalid');
    field.classList.remove('is-valid');
    
    // Find or create error message element
    let errorEl = field.parentElement.querySelector('.invalid-feedback');
    if (!errorEl) {
      errorEl = document.createElement('div');
      errorEl.className = 'invalid-feedback';
      field.parentElement.appendChild(errorEl);
    }
    errorEl.textContent = message;
  },

  /**
   * Clear field error
   * @param {HTMLElement} field - Form field element
   */
  clearFieldError(field) {
    field.classList.remove('is-invalid');
    field.classList.add('is-valid');
    
    const errorEl = field.parentElement.querySelector('.invalid-feedback');
    if (errorEl) {
      errorEl.textContent = '';
    }
  },

  /**
   * Clear all errors
   * @param {HTMLFormElement} form - Form element
   */
  clearAllErrors(form) {
    form.querySelectorAll('.is-invalid').forEach(field => {
      field.classList.remove('is-invalid');
    });
    form.querySelectorAll('.is-valid').forEach(field => {
      field.classList.remove('is-valid');
    });
  }
};

/**
 * Checkout Page Controller
 */
const CheckoutController = {
  /**
   * Initialize checkout page
   */
  init() {
    this.form = document.getElementById('checkout-form');
    this.orderSummaryContainer = document.getElementById('order-summary-items');
    this.subtotalEl = document.getElementById('order-subtotal');
    this.shippingEl = document.getElementById('order-shipping');
    this.totalEl = document.getElementById('order-total');
    this.placeOrderBtn = document.getElementById('place-order-btn');

    if (!this.form) return;

    this.renderOrderSummary();
    this.setupFormValidation();
    this.setupFormSubmission();
    this.checkCartNotEmpty();
  },

  /**
   * Check if cart is not empty, redirect if empty
   */
  checkCartNotEmpty() {
    if (typeof CartManager !== 'undefined' && CartManager.isEmpty()) {
      window.location.href = 'cart.html';
    }
  },

  /**
   * Render order summary
   */
  renderOrderSummary() {
    if (!this.orderSummaryContainer) return;

    if (typeof CartManager === 'undefined') {
      console.error('CartManager not loaded');
      return;
    }

    const items = CartManager.getCartItemsWithDetails();
    
    if (items.length === 0) {
      this.orderSummaryContainer.innerHTML = '<p class="text-muted">Your cart is empty</p>';
      return;
    }

    this.orderSummaryContainer.innerHTML = items.map(item => `
      <div class="order-item d-flex justify-content-between align-items-center mb-3">
        <div class="d-flex align-items-center">
          <img src="${item.product.images[0]}" alt="${item.product.name}" class="order-item-image me-3">
          <div>
            <h6 class="mb-0">${item.product.name}</h6>
            <small class="text-muted">Qty: ${item.quantity}</small>
          </div>
        </div>
        <span class="order-item-price">${formatPrice(item.lineTotal, item.product.currency)}</span>
      </div>
    `).join('');

    // Update totals
    const subtotal = CartManager.getCartTotal();
    const shipping = 0; // Free shipping
    const total = subtotal + shipping;

    if (this.subtotalEl) this.subtotalEl.textContent = formatPrice(subtotal);
    if (this.shippingEl) this.shippingEl.textContent = shipping === 0 ? 'FREE' : formatPrice(shipping);
    if (this.totalEl) this.totalEl.textContent = formatPrice(total);
  },

  /**
   * Setup real-time form validation
   */
  setupFormValidation() {
    const fields = this.form.querySelectorAll('input, select, textarea');
    
    fields.forEach(field => {
      // Validate on blur
      field.addEventListener('blur', () => {
        const result = CheckoutValidator.validateField(field.name, field.value);
        if (!result.valid) {
          CheckoutValidator.showFieldError(field, result.message);
        } else {
          CheckoutValidator.clearFieldError(field);
        }
      });

      // Clear error on input
      field.addEventListener('input', () => {
        if (field.classList.contains('is-invalid')) {
          const result = CheckoutValidator.validateField(field.name, field.value);
          if (result.valid) {
            CheckoutValidator.clearFieldError(field);
          }
        }
      });
    });
  },

  /**
   * Setup form submission
   */
  setupFormSubmission() {
    this.form.addEventListener('submit', (e) => {
      e.preventDefault();
      this.processOrder();
    });
  },

  /**
   * Get form data as object
   * @returns {Object} Form data
   */
  getFormData() {
    const formData = new FormData(this.form);
    return {
      name: formData.get('name') || '',
      email: formData.get('email') || '',
      phone: formData.get('phone') || '',
      address: formData.get('address') || '',
      city: formData.get('city') || '',
      postalCode: formData.get('postalCode') || '',
      country: formData.get('country') || '',
      notes: formData.get('notes') || ''
    };
  },

  /**
   * Process order
   */
  processOrder() {
    const formData = this.getFormData();
    const validation = CheckoutValidator.validateForm(formData);

    if (!validation.isValid) {
      // Show all errors
      for (const [fieldName, message] of Object.entries(validation.errors)) {
        const field = this.form.querySelector(`[name="${fieldName}"]`);
        if (field) {
          CheckoutValidator.showFieldError(field, message);
        }
      }

      // Scroll to first error
      const firstError = this.form.querySelector('.is-invalid');
      if (firstError) {
        firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
        firstError.focus();
      }

      return;
    }

    // Disable button and show loading
    if (this.placeOrderBtn) {
      this.placeOrderBtn.disabled = true;
      this.placeOrderBtn.innerHTML = `
        <span class="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
        Processing...
      `;
    }

    // Simulate processing delay
    setTimeout(() => {
      // Create customer info object
      const customerInfo = {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        address: {
          street: formData.address,
          city: formData.city,
          postalCode: formData.postalCode,
          country: formData.country
        },
        notes: formData.notes
      };

      // Create order
      const order = CartManager.createOrder(customerInfo);

      // Store order ID for confirmation page
      sessionStorage.setItem('lastOrderId', order.orderId);

      // Redirect to confirmation
      window.location.href = 'order-confirmation.html';
    }, 1500);
  }
};

/**
 * Initialize checkout on page load
 */
document.addEventListener('DOMContentLoaded', function() {
  CheckoutController.init();
});

// Export for module systems
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { CheckoutValidator, CheckoutController };
}
