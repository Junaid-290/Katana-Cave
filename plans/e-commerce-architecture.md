# Katana Cave E-Commerce Website Architecture Plan

## Project Overview
Transform the existing Katana Cave website into a fully functional e-commerce platform featuring Japanese swords (katanas, wakizashi, daggers). The solution uses HTML, CSS, Bootstrap 5, and JavaScript with localStorage for cart persistence - no server required.

---

## Current State Analysis

### Existing Assets
- **index.html**: Homepage with carousel, category sections, product cards
- **style.css**: Basic dark theme styling
- **cart.html**: Empty file
- **Product Images**: Organized in folders (Katanas/, Daggers/, Wakizashi/, etc.)
- **Logo and backgrounds**: Available in root and Background/ folder

### Issues to Address
1. No cart functionality
2. No product detail pages
3. "Buy Now" buttons are non-functional
4. Navigation links have errors (wakizashi href missing #)
5. Limited responsive design
6. No checkout process
7. Contact form non-functional
8. Accessibility issues (missing alt texts, ARIA labels)

---

## Proposed Architecture

### File Structure
```
Katana Cave/
├── index.html                 # Homepage (enhanced)
├── cart.html                  # Shopping cart page
├── checkout.html              # Checkout/order form
├── product.html               # Product detail template
├── order-confirmation.html    # Order success page
├── style.css                  # Main styles (enhanced)
├── css/
│   └── utilities.css          # Additional utility classes
├── js/
│   ├── products.js            # Product data as JSON
│   ├── cart.js                # Cart functionality
│   ├── main.js                # General UI interactions
│   └── checkout.js            # Checkout form handling
├── logo.png
├── README.md
├── Background/
├── banner-images/
├── categories/
├── Daggers/
├── Katanas/
├── Wakizashi/
└── plans/
    └── e-commerce-architecture.md
```

---

## Key Features to Implement

### 1. Product Management
- Centralized product data in `js/products.js`
- Each product has: id, name, description, price, category, images, stock status
- Product filtering by category
- Product detail view with larger images and full descriptions

### 2. Shopping Cart System
- Add to cart functionality on all product cards and detail pages
- Cart icon in navbar with item count badge
- Cart page showing all items with quantities
- Update quantity, remove items
- Calculate subtotal, show total
- Persist cart in localStorage

### 3. Checkout Workflow
- Guest checkout form (no login required)
- Collect: Name, Email, Phone, Shipping Address
- Order summary display
- Form validation (client-side)
- Order confirmation page with order number

### 4. UI/UX Enhancements
- Modern, clean design maintaining dark theme
- Smooth transitions and hover effects
- Toast notifications for add-to-cart actions
- Loading states for buttons
- Mobile-responsive improvements
- Sticky navbar with cart icon
- Back-to-top button
- Product image zoom on hover

### 5. Navigation Improvements
- Fixed navbar with transparent-to-solid scroll effect
- Working category links (smooth scroll to sections)
- Breadcrumb navigation on product/cart pages
- Cart icon with badge in header

---

## Technical Specifications

### Product Data Structure
```javascript
const products = [
  {
    id: "kat-001",
    name: "Magnum Hattori Hanzo Set",
    category: "katanas",
    price: 63400,
    currency: "Rs",
    description: "Full description...",
    shortDescription: "Brief text for cards...",
    images: ["Katanas/katana set.png"],
    inStock: true,
    featured: true
  },
  // ... more products
];
```

### Cart Data Structure (localStorage)
```javascript
{
  "items": [
    { "productId": "kat-001", "quantity": 1 },
    { "productId": "dag-002", "quantity": 2 }
  ],
  "lastUpdated": "2024-02-15T10:00:00Z"
}
```

### Order Data Structure
```javascript
{
  "orderId": "KC-20240215-001",
  "customer": {
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "+92-300-1234567",
    "address": {
      "street": "123 Main St",
      "city": "Karachi",
      "country": "Pakistan"
    }
  },
  "items": [...],
  "total": 71400,
  "createdAt": "2024-02-15T10:30:00Z"
}
```

---

## Page-by-Page Specifications

### 1. Homepage (index.html) - Enhancements
- Add cart icon to navbar
- Fix navigation link hrefs
- Add data-product-id attributes to cards
- Connect "Buy Now" buttons to cart.js
- Add "Add to Cart" alternative button
- Improve accessibility (alt texts, labels)
- Add toast notification container

### 2. Product Detail Page (product.html)
- Large product image with thumbnails
- Full product description
- Price display
- Quantity selector
- Add to Cart button
- Related products section
- Breadcrumb navigation

### 3. Cart Page (cart.html)
- Table/list of cart items
- Product image, name, unit price
- Quantity controls (+/- buttons)
- Remove item button
- Line total per item
- Cart subtotal
- "Continue Shopping" button
- "Proceed to Checkout" button
- Empty cart state with CTA

### 4. Checkout Page (checkout.html)
- Order summary sidebar
- Customer information form
- Shipping address form
- Payment method placeholder (Cash on Delivery)
- Place Order button
- Form validation messages

### 5. Order Confirmation (order-confirmation.html)
- Success message
- Order number display
- Order summary
- Expected delivery info
- Continue shopping link

---

## Workflow Diagrams

### Add to Cart Flow
```mermaid
flowchart TD
    A[User clicks Add to Cart] --> B{Item in cart?}
    B -->|Yes| C[Increment quantity]
    B -->|No| D[Add new item to cart]
    C --> E[Update localStorage]
    D --> E
    E --> F[Update cart badge count]
    F --> G[Show success toast]
```

### Checkout Flow
```mermaid
flowchart TD
    A[Cart Page] --> B[Proceed to Checkout]
    B --> C[Checkout Page]
    C --> D[Fill Customer Info]
    D --> E[Review Order Summary]
    E --> F[Place Order]
    F --> G{Validate Form}
    G -->|Invalid| H[Show Errors]
    H --> D
    G -->|Valid| I[Generate Order ID]
    I --> J[Save Order to localStorage]
    J --> K[Clear Cart]
    K --> L[Redirect to Confirmation]
```

---

## CSS Enhancements Plan

### New Styling Components
1. **Toast Notifications**: Slide-in notifications for cart actions
2. **Quantity Input**: Styled number input with +/- buttons
3. **Cart Badge**: Red circle badge on cart icon
4. **Empty State**: Styled empty cart/wishlist messages
5. **Form Styling**: Modern input fields with validation states
6. **Hover Effects**: Product card lift effect, button animations
7. **Responsive Tables**: Mobile-friendly cart table

### Color Palette (Existing + Refinements)
- Primary: Green gradient (#3fd5f3 → #10672a)
- Background: Dark (#1a1a1a from night.jpeg)
- Cards: Semi-transparent green (#475744a6)
- Accent: Orange (#a05300), Dark Green (#00652a), Maroon (#610000)
- Text: White (#fff), Gray (#b8b4b4)

---

## Accessibility Checklist
- [ ] All images have descriptive alt text
- [ ] Form inputs have associated labels
- [ ] Buttons have accessible names
- [ ] Keyboard navigation works throughout
- [ ] Focus states are visible
- [ ] Color contrast meets WCAG AA
- [ ] ARIA labels for icons and interactive elements
- [ ] Skip to main content link
- [ ] Responsive text sizing

---

## Implementation Order

### Phase 1: Core Structure
1. Create `js/products.js` with all product data
2. Create `js/cart.js` with cart functionality
3. Update `index.html` with proper data attributes
4. Implement add-to-cart on homepage

### Phase 2: Cart System
5. Build `cart.html` with full cart display
6. Implement quantity updates and removal
7. Add cart icon badge to navbar

### Phase 3: Checkout
8. Create `checkout.html` with form
9. Implement `js/checkout.js` for validation
10. Create `order-confirmation.html`

### Phase 4: Enhancements
11. Create `product.html` detail page
12. Add toast notifications
13. Enhance CSS for modern look
14. Improve responsive design

### Phase 5: Polish
15. Accessibility audit and fixes
16. Cross-browser testing considerations
17. Performance optimization
18. Final documentation

---

## Files to Create (New)
1. `js/products.js` - Product data
2. `js/cart.js` - Cart logic
3. `js/main.js` - UI utilities
4. `js/checkout.js` - Checkout form
5. `cart.html` - Cart page (rebuild)
6. `checkout.html` - Checkout page
7. `product.html` - Product detail
8. `order-confirmation.html` - Success page
9. `css/utilities.css` - Additional styles

## Files to Modify
1. `index.html` - Add cart, fix links, add data attributes
2. `style.css` - New components, enhancements

---

## Future Upgrade Path (PHP)
The architecture allows easy migration to PHP:
- `js/products.js` → `api/products.php` returning JSON
- localStorage cart → PHP session cart → database cart
- Order storage → MySQL database
- Add user authentication
- Admin panel for product management

---

## Estimated Scope
- **New Files**: 9 files
- **Modified Files**: 2 files
- **Total Components**: ~15 major features
- **Complexity**: Moderate (frontend-focused)
