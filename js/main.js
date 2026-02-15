/**
 * Katana Cave - Main JavaScript
 * General UI interactions and utilities
 */

/**
 * Initialize all UI components when DOM is ready
 */
document.addEventListener('DOMContentLoaded', function() {
  initNavbar();
  initSmoothScroll();
  initBackToTop();
  initProductCards();
  initContactForm();
  initCategoryCards();
});

/**
 * Initialize navbar functionality
 */
function initNavbar() {
  const navbar = document.querySelector('.navbar');
  
  if (navbar) {
    // Navbar scroll effect
    window.addEventListener('scroll', function() {
      if (window.scrollY > 50) {
        navbar.classList.add('navbar-scrolled');
      } else {
        navbar.classList.remove('navbar-scrolled');
      }
    });
  }

  // Mobile menu close on link click
  const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
  const navbarCollapse = document.querySelector('.navbar-collapse');
  
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (navbarCollapse && navbarCollapse.classList.contains('show')) {
        const bsCollapse = bootstrap.Collapse.getInstance(navbarCollapse);
        if (bsCollapse) {
          bsCollapse.hide();
        }
      }
    });
  });
}

/**
 * Initialize smooth scrolling for anchor links
 */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      
      // Skip if just "#" or empty
      if (href === '#' || href === '') return;
      
      const target = document.querySelector(href);
      
      if (target) {
        e.preventDefault();
        const navbarHeight = document.querySelector('.navbar')?.offsetHeight || 0;
        const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navbarHeight - 20;
        
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
}

/**
 * Initialize back to top button
 */
function initBackToTop() {
  // Create back to top button if it doesn't exist
  let backToTop = document.getElementById('back-to-top');
  
  if (!backToTop) {
    backToTop = document.createElement('button');
    backToTop.id = 'back-to-top';
    backToTop.className = 'back-to-top';
    backToTop.setAttribute('aria-label', 'Back to top');
    backToTop.innerHTML = `
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <polyline points="18 15 12 9 6 15"></polyline>
      </svg>
    `;
    document.body.appendChild(backToTop);
  }

  // Show/hide based on scroll position
  window.addEventListener('scroll', function() {
    if (window.scrollY > 300) {
      backToTop.classList.add('visible');
    } else {
      backToTop.classList.remove('visible');
    }
  });

  // Scroll to top on click
  backToTop.addEventListener('click', function() {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}

/**
 * Initialize product card interactions
 */
function initProductCards() {
  const productCards = document.querySelectorAll('.card');
  
  productCards.forEach(card => {
    // Add hover effect enhancement
    card.addEventListener('mouseenter', function() {
      this.style.transform = 'translateY(-5px)';
    });
    
    card.addEventListener('mouseleave', function() {
      this.style.transform = 'translateY(0)';
    });
  });
}

/**
 * Initialize contact form
 */
function initContactForm() {
  const contactForm = document.getElementById('contact-form');
  
  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      const input = this.querySelector('input[type="text"], input[type="email"]');
      if (input && input.value.trim()) {
        // Show success message
        if (typeof CartManager !== 'undefined' && CartManager.showToast) {
          CartManager.showToast('Thank you for your message! We\'ll be in touch soon.', 'success');
        } else {
          alert('Thank you for your message!');
        }
        input.value = '';
      }
    });
  }
}

/**
 * Initialize category cards with click navigation
 */
function initCategoryCards() {
  const categoryCards = document.querySelectorAll('.cat1, .cat2, .cat3');
  
  categoryCards.forEach(card => {
    card.style.cursor = 'pointer';
    
    card.addEventListener('click', function() {
      const heading = this.querySelector('h1');
      if (heading) {
        const category = heading.textContent.toLowerCase();
        const target = document.getElementById(category);
        
        if (target) {
          const navbarHeight = document.querySelector('.navbar')?.offsetHeight || 0;
          const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navbarHeight - 20;
          
          window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
          });
        }
      }
    });
  });
}

/**
 * Create and add toast container to page
 */
function createToastContainer() {
  if (!document.getElementById('toast-container')) {
    const container = document.createElement('div');
    container.id = 'toast-container';
    container.className = 'toast-container';
    container.setAttribute('aria-live', 'polite');
    container.setAttribute('aria-atomic', 'true');
    document.body.appendChild(container);
  }
}

// Create toast container on load
createToastContainer();

/**
 * Utility function to format currency
 * @param {number} amount - Amount to format
 * @param {string} currency - Currency symbol
 * @returns {string} Formatted currency string
 */
function formatCurrency(amount, currency = 'Rs') {
  return `${currency}.${amount.toLocaleString()}`;
}

/**
 * Utility function to get URL parameters
 * @param {string} param - Parameter name
 * @returns {string|null} Parameter value or null
 */
function getUrlParam(param) {
  const urlParams = new URLSearchParams(window.location.search);
  return urlParams.get(param);
}

/**
 * Utility function to debounce function calls
 * @param {Function} func - Function to debounce
 * @param {number} wait - Wait time in milliseconds
 * @returns {Function} Debounced function
 */
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

/**
 * Utility function to throttle function calls
 * @param {Function} func - Function to throttle
 * @param {number} limit - Time limit in milliseconds
 * @returns {Function} Throttled function
 */
function throttle(func, limit) {
  let inThrottle;
  return function(...args) {
    if (!inThrottle) {
      func.apply(this, args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
}

/**
 * Animate element into view
 * @param {HTMLElement} element - Element to animate
 * @param {string} animation - Animation class to add
 */
function animateIntoView(element, animation = 'fade-in') {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add(animation);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  observer.observe(element);
}

/**
 * Load product details on product page
 */
function loadProductDetails() {
  const productId = getUrlParam('id');
  
  if (productId && typeof getProductById === 'function') {
    const product = getProductById(productId);
    
    if (product) {
      // Update page content
      document.title = `${product.name} - Katana Cave`;
      
      // Update product details elements if they exist
      const nameEl = document.getElementById('product-name');
      const priceEl = document.getElementById('product-price');
      const descEl = document.getElementById('product-description');
      const imageEl = document.getElementById('product-image');
      
      if (nameEl) nameEl.textContent = product.name;
      if (priceEl) priceEl.textContent = formatCurrency(product.price, product.currency);
      if (descEl) descEl.textContent = product.description;
      if (imageEl && product.images && product.images[0]) {
        imageEl.src = product.images[0];
        imageEl.alt = product.name;
      }
      
      // Update specs if available
      if (product.specifications) {
        const specsContainer = document.getElementById('product-specs');
        if (specsContainer) {
          specsContainer.innerHTML = Object.entries(product.specifications)
            .map(([key, value]) => `
              <div class="spec-item">
                <span class="spec-label">${key.replace(/([A-Z])/g, ' $1').trim()}:</span>
                <span class="spec-value">${value}</span>
              </div>
            `).join('');
        }
      }
      
      // Update add to cart button
      const addToCartBtn = document.querySelector('[data-add-to-cart]');
      if (addToCartBtn) {
        addToCartBtn.setAttribute('data-add-to-cart', productId);
      }
      
      const buyNowBtn = document.querySelector('[data-buy-now]');
      if (buyNowBtn) {
        buyNowBtn.setAttribute('data-buy-now', productId);
      }
      
      return product;
    }
  }
  
  return null;
}

// Export utilities for global use
window.KatanaCaveUtils = {
  formatCurrency,
  getUrlParam,
  debounce,
  throttle,
  animateIntoView,
  loadProductDetails
};
