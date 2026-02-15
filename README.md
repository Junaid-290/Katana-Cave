# 🗡️ Katana Cave - E-Commerce Website

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Bootstrap](https://img.shields.io/badge/Bootstrap-7952B3?style=for-the-badge&logo=bootstrap&logoColor=white)

A modern, fully functional e-commerce website for premium Japanese swords, katanas, wakizashi, and daggers. Built with HTML, CSS, Bootstrap 5, and vanilla JavaScript - no server required!

## 🌟 Features

### E-Commerce Functionality
- **Product Catalog** - Browse through categories of Katanas, Wakizashi, and Daggers
- **Shopping Cart** - Add, remove, and update quantities with localStorage persistence
- **Guest Checkout** - Complete checkout process without account registration
- **Order Confirmation** - Detailed order summary with printable receipt
- **Product Detail Pages** - Comprehensive product information with specifications

### User Experience
- **Responsive Design** - Fully optimized for desktop, tablet, and mobile devices
- **Modern UI** - Clean, attractive dark theme with gradient accents
- **Toast Notifications** - Real-time feedback for cart actions
- **Smooth Navigation** - Sticky navbar with scroll effects
- **Category Quick Access** - Click-to-scroll category cards

### Accessibility (WCAG Compliant)
- Skip to main content links
- Proper ARIA labels and roles
- Keyboard navigation support
- Focus state indicators
- Reduced motion support
- Screen reader compatible

## 📂 Project Structure

```
Katana Cave/
├── index.html                 # Homepage with product listings
├── cart.html                  # Shopping cart page
├── checkout.html              # Guest checkout form
├── product.html               # Product detail page
├── order-confirmation.html    # Order success page
├── style.css                  # Main stylesheet (600+ lines)
├── logo.png                   # Site logo
├── README.md                  # Project documentation
│
├── js/
│   ├── products.js            # Product data catalog (12 products)
│   ├── cart.js                # Cart functionality & localStorage
│   ├── main.js                # UI utilities & interactions
│   └── checkout.js            # Form validation & order processing
│
├── Background/
│   └── night.jpeg             # Main background image
│
├── banner-images/             # Hero carousel images
│   ├── Shinogi Zukuri.png
│   ├── dagger.png
│   └── dual katana.png
│
├── categories/                # Category card images
│   ├── black kat.png
│   ├── dagger.png
│   └── wakizashi.png
│
├── Katanas/                   # Katana product images
├── Daggers/                   # Dagger product images
├── Wakizashi/                 # Wakizashi product images
│
└── plans/
    └── e-commerce-architecture.md  # Technical architecture document
```

## 🚀 Getting Started

### Quick Start (No Server Required)
1. Clone or download this repository
2. Open `index.html` in any modern web browser
3. Start shopping!

```bash
git clone https://github.com/Junaid-290/Katana-Cave.git
cd Katana-Cave
# Open index.html in your browser
```

### Live Preview with VS Code
1. Install the "Live Server" extension in VS Code
2. Right-click on `index.html` and select "Open with Live Server"

## 💻 Technologies Used

| Technology | Version | Purpose |
|------------|---------|---------|
| HTML5 | - | Semantic structure |
| CSS3 | - | Styling & animations |
| Bootstrap | 5.1.3 | Responsive grid & components |
| Bootstrap Icons | 1.10.0 | UI icons |
| JavaScript | ES6+ | Interactivity & cart logic |
| localStorage | - | Cart data persistence |

## 📱 Browser Support

- ✅ Chrome (Latest)
- ✅ Firefox (Latest)
- ✅ Safari (Latest)
- ✅ Edge (Latest)
- ✅ Opera (Latest)
- ✅ Mobile browsers (iOS Safari, Chrome for Android)

## 🛒 How It Works

### Cart System
The shopping cart uses the browser's `localStorage` to persist data:

```javascript
// Cart data structure
{
  "items": [
    { "productId": "kat-001", "quantity": 2 }
  ],
  "lastUpdated": "2024-02-15T10:00:00Z"
}
```

- Cart persists across browser sessions
- Automatic badge count updates
- Real-time toast notifications

### Order Processing
Orders are stored in localStorage as well:

```javascript
// Order data structure
{
  "orderId": "KC-20240215-ABC123",
  "customer": { /* contact info */ },
  "items": [ /* purchased items */ ],
  "total": 63400,
  "createdAt": "2024-02-15T10:30:00Z"
}
```

## 📦 Products Catalog

The store features 12 premium products across 3 categories:

### Katanas (3 products)
- Magnum Hattori Hanzo Set
- Bokken Daisho Katana Set
- Makoto Handmade Razor Katana

### Daggers (3 products)
- Black Damascus
- Twin Crescents
- Frostfang

### Wakizashi (3 products)
- Hoshikage
- Shirokage
- Aka Kage

### Featured Products (3 products)
- Shinogi Zukuri Katana
- Spartan V14 Dagger
- Daishō Set

## 🎨 Design Features

### Color Palette
| Color | Hex | Usage |
|-------|-----|-------|
| Primary Green | `#10672a` | Buttons, accents |
| Primary Cyan | `#3fd5f3` | Links, highlights |
| Background Dark | `#1a1a2e` | Overlays, navbar |
| Card Background | `rgba(71, 87, 68, 0.75)` | Product cards |
| Orange Accent | `#a05300` | Katanas category |
| Green Accent | `#00652a` | Daggers category |
| Maroon Accent | `#610000` | Wakizashi category |

### Typography
- Primary Font: Segoe UI, Tahoma, Geneva, Verdana, sans-serif
- Headings: Bold with gradient accents
- Body: 1.6 line-height for readability

## 🔧 Customization

### Adding New Products
Edit `js/products.js`:

```javascript
{
  id: "kat-004",           // Unique ID (prefix with category)
  name: "New Katana",
  category: "katanas",     // katanas, daggers, or wakizashi
  price: 50000,
  currency: "Rs",
  description: "Full description...",
  shortDescription: "Brief card text...",
  images: ["Katanas/new-image.png"],
  inStock: true,
  featured: false,
  specifications: {
    bladeLength: "28 inches",
    material: "High Carbon Steel"
  }
}
```

### Changing Theme Colors
Edit CSS variables in `style.css`:

```css
:root {
  --color-primary: #10672a;
  --color-primary-light: #3fd5f3;
  /* ... more variables */
}
```

## 📋 Features Checklist

- [x] Product listing with categories
- [x] Product detail pages
- [x] Shopping cart (add, remove, update)
- [x] Cart persistence (localStorage)
- [x] Guest checkout form
- [x] Form validation
- [x] Order confirmation
- [x] Responsive design
- [x] Toast notifications
- [x] Accessibility features
- [x] Print-friendly receipts
- [x] Smooth scroll navigation
- [x] Back to top button
- [x] Hero carousel

## 🔮 Future Enhancements

Potential features for future versions:

- [ ] Product search functionality
- [ ] Wishlist feature
- [ ] Product filtering & sorting
- [ ] User accounts & order history
- [ ] PHP backend integration
- [ ] MySQL database
- [ ] Payment gateway integration
- [ ] Admin panel for product management
- [ ] Inventory management
- [ ] Email notifications

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 👤 Author

**Junaid**

- GitHub: [@Junaid-290](https://github.com/Junaid-290)

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📞 Support

For support, email info@katanacave.com or open an issue on GitHub.

---

⭐ If you found this project useful, please give it a star on GitHub!
