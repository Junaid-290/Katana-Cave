/**
 * Katana Cave - Product Data Catalog
 * Contains all product information for the e-commerce store
 */

const PRODUCTS = [
  // FEATURED/BANNER PRODUCTS
  {
    id: "feat-001",
    name: "Shinogi Zukuri",
    category: "katanas",
    price: 35000,
    currency: "Rs",
    description: "Shinogi-Zukuri is the most common blade shape for Japanese katanas, featuring a yokote, a line or bevel that separates the main blade and the tip. This masterfully crafted katana embodies centuries of Japanese sword-making tradition, with a blade geometry designed for both cutting efficiency and structural integrity. The distinctive ridge line (shinogi) runs along the blade, creating a visually striking appearance while contributing to the sword's strength.",
    shortDescription: "The most common blade shape for Japanese katanas, featuring a yokote that separates the main blade and the tip.",
    images: ["banner-images/Shinogi Zukuri.png"],
    inStock: true,
    featured: true,
    specifications: {
      bladeLength: "28 inches",
      totalLength: "40 inches",
      bladeMaterial: "High Carbon Steel",
      handleMaterial: "Ray Skin with Silk Wrap"
    }
  },
  {
    id: "feat-002",
    name: "Spartan V14 Dagger",
    category: "daggers",
    price: 25000,
    currency: "Rs",
    description: "The V14 is a high-quality dagger with a black blade and handle. It is known for its robust construction and fine point, making it suitable for various applications. Inspired by ancient Spartan combat equipment, this dagger combines historical aesthetics with modern metallurgy. The blade undergoes a specialized blackening process that not only provides a striking appearance but also offers corrosion resistance.",
    shortDescription: "A high-quality dagger with a black blade and handle, known for its robust construction and fine point.",
    images: ["banner-images/dagger.png"],
    inStock: true,
    featured: true,
    specifications: {
      bladeLength: "7 inches",
      totalLength: "12 inches",
      bladeMaterial: "440C Stainless Steel",
      handleMaterial: "G10 Composite"
    }
  },
  {
    id: "feat-003",
    name: "Daishō",
    category: "katanas",
    price: 52600,
    currency: "Rs",
    description: "The samurai class in feudal Japan traditionally wore a daishō, which is a matched pair of traditionally made Japanese swords. The two swords of the samurai, the katana and wakizashi, are worn inserted in the belt with the edge facing upwards. This set represents the ultimate symbol of the samurai warrior class, combining a full-length katana for battlefield combat with a shorter wakizashi for close-quarters defense and ceremonial purposes.",
    shortDescription: "A matched pair of traditionally made Japanese swords - the katana and wakizashi worn by samurai.",
    images: ["banner-images/dual katana.png"],
    inStock: true,
    featured: true,
    specifications: {
      katanaLength: "40 inches",
      wakizashiLength: "26 inches",
      bladeMaterial: "Folded Steel",
      handleMaterial: "Authentic Ray Skin"
    }
  },

  // KATANAS CATEGORY
  {
    id: "kat-001",
    name: "Magnum Hattori Hanzo Set",
    category: "katanas",
    price: 63400,
    currency: "Rs",
    description: "The Katana-Wakizashi-Tanto Magnum Hattori Hanzo set features a katana, wakizashi, and tanto, all crafted with 420 stainless steel blades. The handles are traditionally wrapped with menukis and a manta ray skin-like texture for authentic grip and aesthetic. Named after the legendary ninja and swordsmith Hattori Hanzo, this set embodies the spirit of feudal Japan's most skilled warriors. Each piece is carefully balanced and finished to museum-quality standards.",
    shortDescription: "A complete set featuring katana, wakizashi, and tanto with 420 stainless steel blades.",
    images: ["Katanas/katana set.png"],
    inStock: true,
    featured: false,
    specifications: {
      katanaLength: "40 inches",
      wakizashiLength: "27 inches",
      tantoLength: "16 inches",
      bladeMaterial: "420 Stainless Steel",
      handleMaterial: "Ray Skin with Menuki"
    }
  },
  {
    id: "kat-002",
    name: "Bokken Daisho Katana Set",
    category: "katanas",
    price: 51000,
    currency: "Rs",
    description: "This premium wooden sword set is crafted for safety, durability, and authenticity, ideal for practitioners of all skill levels. The Bokken Daisho Katana Set is inspired by the traditional samurai dual-sword style. Made from carefully selected hardwood, these training swords provide the weight and balance of real katanas while allowing safe practice of techniques. Perfect for martial arts training, theatrical performances, or display.",
    shortDescription: "A premium wooden sword set for safe training, inspired by the traditional samurai dual-sword style.",
    images: ["Katanas/katana.png"],
    inStock: true,
    featured: false,
    specifications: {
      katanaLength: "40 inches",
      wakizashiLength: "26 inches",
      material: "Premium Hardwood",
      weight: "Light for Training"
    }
  },
  {
    id: "kat-003",
    name: "Makoto Handmade Razor Katana",
    category: "katanas",
    price: 42000,
    currency: "Rs",
    description: "This katana showcases a brilliant blue coloration in its high carbon steel blade with a full tang. The blade is hand-forged and double pegged, ensuring a strong and reliable construction. The Makoto Razor Katana represents modern interpretation of traditional craftsmanship. Its distinctive blue finish is achieved through a specialized heat treatment process that also enhances blade hardness and edge retention.",
    shortDescription: "A handmade katana with brilliant blue high carbon steel blade, hand-forged and double pegged.",
    images: ["Katanas/Black Katana.png"],
    inStock: true,
    featured: false,
    specifications: {
      bladeLength: "28 inches",
      totalLength: "41 inches",
      bladeMaterial: "High Carbon Steel",
      tang: "Full Tang, Double Pegged"
    }
  },

  // DAGGERS CATEGORY
  {
    id: "dag-001",
    name: "Black Damascus",
    category: "daggers",
    price: 7500,
    currency: "Rs",
    description: "A black blade dagger made from redwood for proper grip and Damascus steel with hardness of 60 HRC ensuring its high-quality endurance and sharpness. The Damascus pattern visible in the blade is created through the traditional technique of folding and forge-welding multiple layers of steel. This creates both aesthetic beauty and functional superiority. The redwood handle provides natural moisture resistance and develops a beautiful patina over time.",
    shortDescription: "A Damascus steel dagger with redwood handle, featuring 60 HRC hardness for superior sharpness.",
    images: ["Daggers/dagger 1.png"],
    inStock: true,
    featured: false,
    specifications: {
      bladeLength: "6 inches",
      totalLength: "11 inches",
      bladeMaterial: "Damascus Steel (60 HRC)",
      handleMaterial: "Redwood"
    }
  },
  {
    id: "dag-002",
    name: "Twin Crescents",
    category: "daggers",
    price: 8000,
    currency: "Rs",
    description: "Curved D2 steel blades. Polished ebony handles with lapis lazuli and citrine inlays, featuring crescent-shaped pommels for perfect balance for dual-wielding. These matched daggers are designed to be used as a pair, with mirror-image curves that complement each other in combat or display. The precious stone inlays are both decorative and functional, providing grip reference points for proper hand positioning.",
    shortDescription: "Matched pair of curved D2 steel daggers with ebony handles and precious stone inlays.",
    images: ["Daggers/dagger 2.png"],
    inStock: true,
    featured: false,
    specifications: {
      bladeLength: "5.5 inches each",
      totalLength: "10 inches each",
      bladeMaterial: "D2 Tool Steel",
      handleMaterial: "Ebony with Lapis Lazuli & Citrine"
    }
  },
  {
    id: "dag-003",
    name: "Frostfang",
    category: "daggers",
    price: 12000,
    currency: "Rs",
    description: "A straight, razor-sharp blade forged from polished steel, embedded with glowing azure gems along its spine and hilt. Perfectly balanced, it combines elegance with lethal precision. The Frostfang takes its name from its icy appearance, with the azure gems creating an ethereal cold glow in certain lighting. This display-quality piece is equally capable as a functional blade, with a hardened edge that maintains sharpness through extended use.",
    shortDescription: "A razor-sharp polished steel dagger with azure gem inlays, perfectly balanced for precision.",
    images: ["Daggers/dagger 3.png"],
    inStock: true,
    featured: false,
    specifications: {
      bladeLength: "7 inches",
      totalLength: "12 inches",
      bladeMaterial: "Polished High Carbon Steel",
      handleMaterial: "Steel with Azure Gem Inlays"
    }
  },

  // WAKIZASHI CATEGORY
  {
    id: "wak-001",
    name: "Hoshikage",
    category: "wakizashi",
    price: 15000,
    currency: "Rs",
    description: "A sleek, single-edged wakizashi with a razor-sharp polished steel blade and a slight curve for precision strikes. Features a matte black scabbard for stealth and elegance. Perfectly balanced for swift, decisive combat. The name 'Hoshikage' means 'Star Shadow' in Japanese, reflecting its ability to strike unseen like a shadow under starlight. This functional wakizashi is popular among martial arts practitioners and collectors alike.",
    shortDescription: "A sleek wakizashi with polished steel blade and matte black scabbard for stealth and elegance.",
    images: ["Wakizashi/wakizashi 1.png"],
    inStock: true,
    featured: false,
    specifications: {
      bladeLength: "18 inches",
      totalLength: "24 inches",
      bladeMaterial: "Polished High Carbon Steel",
      scabbard: "Matte Black Lacquer"
    }
  },
  {
    id: "wak-002",
    name: "Shirokage",
    category: "wakizashi",
    price: 18500,
    currency: "Rs",
    description: "A traditional wakizashi with a pristine white handle wrapped in genuine ray skin, featuring a polished steel blade with a slight curve and a white scabbard. Perfect for collectors and practitioners seeking elegance and precision. 'Shirokage' translates to 'White Shadow', embodying purity and swift justice. The white theme extends from handle to scabbard, making this a striking display piece that stands out in any collection.",
    shortDescription: "A traditional wakizashi with white ray skin handle and white scabbard, perfect for collectors.",
    images: ["Wakizashi/wakizashi 2.png"],
    inStock: true,
    featured: false,
    specifications: {
      bladeLength: "17 inches",
      totalLength: "23 inches",
      bladeMaterial: "Polished Steel",
      handleMaterial: "Genuine Ray Skin (White)"
    }
  },
  {
    id: "wak-003",
    name: "Aka Kage",
    category: "wakizashi",
    price: 14000,
    currency: "Rs",
    description: "A traditional wakizashi with a refined wooden handle, crafted from redwood and accented with brown ray skin for an elegant, natural finish. The blade is made from high-carbon steel, offering excellent sharpness and durability. 'Aka Kage' means 'Red Shadow', named for its warm redwood tones. This wakizashi represents the connection between the samurai and nature, with organic materials harmoniously combined in functional art.",
    shortDescription: "A traditional wakizashi with redwood handle and brown ray skin accent, featuring high-carbon steel blade.",
    images: ["Wakizashi/wakizashi 3.png"],
    inStock: true,
    featured: false,
    specifications: {
      bladeLength: "18 inches",
      totalLength: "25 inches",
      bladeMaterial: "High Carbon Steel",
      handleMaterial: "Redwood with Ray Skin"
    }
  }
];

/**
 * Get all products
 * @returns {Array} All products
 */
function getAllProducts() {
  return PRODUCTS;
}

/**
 * Get product by ID
 * @param {string} id - Product ID
 * @returns {Object|null} Product object or null if not found
 */
function getProductById(id) {
  return PRODUCTS.find(product => product.id === id) || null;
}

/**
 * Get products by category
 * @param {string} category - Category name (katanas, daggers, wakizashi)
 * @returns {Array} Products in the category
 */
function getProductsByCategory(category) {
  return PRODUCTS.filter(product => product.category === category.toLowerCase());
}

/**
 * Get featured products
 * @returns {Array} Featured products
 */
function getFeaturedProducts() {
  return PRODUCTS.filter(product => product.featured);
}

/**
 * Format price with currency
 * @param {number} price - Price value
 * @param {string} currency - Currency symbol
 * @returns {string} Formatted price string
 */
function formatPrice(price, currency = "Rs") {
  return `${currency}.${price.toLocaleString()}`;
}

/**
 * Search products by name or description
 * @param {string} query - Search query
 * @returns {Array} Matching products
 */
function searchProducts(query) {
  const searchTerm = query.toLowerCase();
  return PRODUCTS.filter(product => 
    product.name.toLowerCase().includes(searchTerm) ||
    product.description.toLowerCase().includes(searchTerm) ||
    product.category.toLowerCase().includes(searchTerm)
  );
}

// Export for module systems (if using)
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    PRODUCTS,
    getAllProducts,
    getProductById,
    getProductsByCategory,
    getFeaturedProducts,
    formatPrice,
    searchProducts
  };
}
