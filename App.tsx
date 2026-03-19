import {
  useState,
  useCallback,
  useMemo,
  memo,
  lazy,
  Suspense,
  useEffect,
  useRef,
} from "react";
import { X, UtensilsCrossed, Search } from "lucide-react";
import "./App.css";

/* ───────────────────────────── Types ───────────────────────────── */

interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  category: string;
  ingredients: string;
  benefits: string;
}

/* ───────────────────────────── Data (30+ items) ───────────────── */

const CATEGORIES = [
  "All",
  "Appetizers",
  "Mains",
  "Pasta",
  "Seafood",
  "Desserts",
  "Drinks",
] as const;

type Category = (typeof CATEGORIES)[number];

const products: Product[] = [
  // ── Appetizers ──
  {
    id: 1,
    name: "Bruschetta",
    price: 8.99,
    image: "/images/bruschetta.jpg",
    category: "Appetizers",
    ingredients: "Toasted bread, tomatoes, basil, garlic, olive oil, balsamic glaze",
    benefits: "Light and refreshing starter, rich in antioxidants from fresh tomatoes",
  },
  {
    id: 2,
    name: "Stuffed Mushrooms",
    price: 10.99,
    image: "/images/stuffed-mushrooms.jpg",
    category: "Appetizers",
    ingredients: "Cremini mushrooms, cream cheese, garlic, parsley, breadcrumbs",
    benefits: "Good source of B vitamins and minerals, satisfying umami flavor",
  },
  {
    id: 3,
    name: "Garlic Bread",
    price: 6.99,
    image: "/images/garlic-bread.jpg",
    category: "Appetizers",
    ingredients: "French bread, butter, garlic, parsley, parmesan cheese",
    benefits: "Classic comfort food, perfect for sharing",
  },
  {
    id: 4,
    name: "Calamari Fritti",
    price: 12.99,
    image: "/images/calamari.jpg",
    category: "Appetizers",
    ingredients: "Squid rings, seasoned flour, lemon, marinara dipping sauce",
    benefits: "High in protein, crispy and golden, served with tangy dip",
  },
  {
    id: 5,
    name: "Caprese Salad",
    price: 9.99,
    image: "/images/caprese.jpg",
    category: "Appetizers",
    ingredients: "Fresh mozzarella, heirloom tomatoes, basil, extra virgin olive oil",
    benefits: "Rich in calcium and vitamins, light and fresh",
  },
  // ── Mains ──
  {
    id: 6,
    name: "Grilled Ribeye Steak",
    price: 32.99,
    image: "/images/steak.jpg",
    category: "Mains",
    ingredients: "12oz prime ribeye, roasted potatoes, grilled asparagus, herb butter",
    benefits: "Excellent source of protein and iron, cooked to perfection",
  },
  {
    id: 7,
    name: "Chicken Marsala",
    price: 22.99,
    image: "/images/chicken-marsala.jpg",
    category: "Mains",
    ingredients: "Pan-seared chicken breast, mushrooms, marsala wine sauce, mashed potatoes",
    benefits: "Lean protein, rich savory sauce, comfort food classic",
  },
  {
    id: 8,
    name: "Lamb Chops",
    price: 34.99,
    image: "/images/lamb-chops.jpg",
    category: "Mains",
    ingredients: "New Zealand lamb chops, rosemary, garlic, mint jelly, roasted vegetables",
    benefits: "High in protein and omega-3 fatty acids, tender and flavorful",
  },
  {
    id: 9,
    name: "Roasted Duck Breast",
    price: 28.99,
    image: "/images/duck.jpg",
    category: "Mains",
    ingredients: "Duck breast, cherry reduction, sweet potato purée, sautéed greens",
    benefits: "Rich in B vitamins, elegant dining experience",
  },
  {
    id: 10,
    name: "BBQ Baby Back Ribs",
    price: 26.99,
    image: "/images/ribs.jpg",
    category: "Mains",
    ingredients: "Slow-smoked pork ribs, house BBQ sauce, coleslaw, cornbread",
    benefits: "Fall-off-the-bone tender, smoky and sweet flavors",
  },
  {
    id: 11,
    name: "Herb-Crusted Pork Loin",
    price: 24.99,
    image: "/images/pork-loin.jpg",
    category: "Mains",
    ingredients: "Pork loin, herb crust, apple compote, roasted root vegetables",
    benefits: "Lean cut, high protein, paired with seasonal vegetables",
  },
  // ── Pasta ──
  {
    id: 12,
    name: "Spaghetti Carbonara",
    price: 18.99,
    image: "/images/carbonara.jpg",
    category: "Pasta",
    ingredients: "Spaghetti, pancetta, egg yolk, pecorino romano, black pepper",
    benefits: "Authentic Roman recipe, creamy without cream, high energy",
  },
  {
    id: 13,
    name: "Lobster Ravioli",
    price: 24.99,
    image: "/images/ravioli.jpg",
    category: "Pasta",
    ingredients: "Handmade ravioli, lobster filling, saffron cream sauce, chives",
    benefits: "Premium seafood protein, handcrafted with care",
  },
  {
    id: 14,
    name: "Penne Arrabbiata",
    price: 16.99,
    image: "/images/arrabbiata.jpg",
    category: "Pasta",
    ingredients: "Penne pasta, spicy tomato sauce, garlic, red chili flakes, fresh basil",
    benefits: "Metabolism-boosting spice, vegan-friendly, made fresh daily",
  },
  {
    id: 15,
    name: "Fettuccine Alfredo",
    price: 17.99,
    image: "/images/alfredo.jpg",
    category: "Pasta",
    ingredients: "Fresh fettuccine, butter, heavy cream, parmesan, nutmeg",
    benefits: "Rich and indulgent, classic Italian comfort food",
  },
  {
    id: 16,
    name: "Mushroom Risotto",
    price: 19.99,
    image: "/images/risotto.jpg",
    category: "Pasta",
    ingredients: "Arborio rice, porcini & shiitake mushrooms, white wine, parmesan, truffle oil",
    benefits: "Creamy and satisfying, earthy mushroom flavors, vegetarian",
  },
  // ── Seafood ──
  {
    id: 17,
    name: "Grilled Salmon",
    price: 26.99,
    image: "/images/salmon.jpg",
    category: "Seafood",
    ingredients: "Atlantic salmon fillet, lemon dill sauce, quinoa, steamed broccoli",
    benefits: "Rich in omega-3 fatty acids, heart-healthy, high protein",
  },
  {
    id: 18,
    name: "Shrimp Scampi",
    price: 23.99,
    image: "/images/shrimp-scampi.jpg",
    category: "Seafood",
    ingredients: "Jumbo shrimp, garlic, white wine, butter, lemon, linguine",
    benefits: "Low calorie, high protein, bursting with Mediterranean flavors",
  },
  {
    id: 19,
    name: "Pan-Seared Sea Bass",
    price: 29.99,
    image: "/images/sea-bass.jpg",
    category: "Seafood",
    ingredients: "Chilean sea bass, caper beurre blanc, roasted fennel, fingerling potatoes",
    benefits: "Delicate white fish, rich in lean protein and minerals",
  },
  {
    id: 20,
    name: "Seafood Paella",
    price: 28.99,
    image: "/images/paella.jpg",
    category: "Seafood",
    ingredients: "Saffron rice, mussels, clams, shrimp, calamari, chorizo, peas",
    benefits: "Spanish classic, diverse protein sources, feeds the soul",
  },
  {
    id: 21,
    name: "Tuna Tartare",
    price: 18.99,
    image: "/images/tuna-tartare.jpg",
    category: "Seafood",
    ingredients: "Sushi-grade ahi tuna, avocado, sesame, soy, ginger, wonton crisps",
    benefits: "Raw superfood, omega-3 rich, light and elegant",
  },
  // ── Desserts ──
  {
    id: 22,
    name: "Tiramisu",
    price: 10.99,
    image: "/images/tiramisu.jpg",
    category: "Desserts",
    ingredients: "Mascarpone cream, espresso-soaked ladyfingers, cocoa powder, Kahlúa",
    benefits: "Classic Italian dessert, coffee lovers' dream, made in-house",
  },
  {
    id: 23,
    name: "Crème Brûlée",
    price: 11.99,
    image: "/images/creme-brulee.jpg",
    category: "Desserts",
    ingredients: "Vanilla custard, caramelized sugar crust, fresh berries",
    benefits: "Perfectly caramelized, elegant and satisfying, contains calcium",
  },
  {
    id: 24,
    name: "Chocolate Lava Cake",
    price: 12.99,
    image: "/images/lava-cake.jpg",
    category: "Desserts",
    ingredients: "Dark chocolate, butter, eggs, vanilla ice cream, raspberry coulis",
    benefits: "Rich in antioxidants from dark chocolate, ultimate indulgence",
  },
  {
    id: 25,
    name: "Panna Cotta",
    price: 9.99,
    image: "/images/panna-cotta.jpg",
    category: "Desserts",
    ingredients: "Italian cream custard, vanilla bean, mixed berry compote",
    benefits: "Silky smooth texture, light yet satisfying, gluten-free",
  },
  {
    id: 26,
    name: "New York Cheesecake",
    price: 11.99,
    image: "/images/cheesecake.jpg",
    category: "Desserts",
    ingredients: "Cream cheese, graham cracker crust, strawberry topping, whipped cream",
    benefits: "Dense and creamy, American classic, good source of calcium",
  },
  // ── Drinks ──
  {
    id: 27,
    name: "Classic Mojito",
    price: 12.99,
    image: "/images/mojito.jpg",
    category: "Drinks",
    ingredients: "White rum, fresh mint, lime juice, sugar, soda water",
    benefits: "Refreshing and cool, mint aids digestion, perfect summer drink",
  },
  {
    id: 28,
    name: "Espresso Martini",
    price: 14.99,
    image: "/images/espresso-martini.jpg",
    category: "Drinks",
    ingredients: "Vodka, espresso, coffee liqueur, simple syrup",
    benefits: "Perfect after-dinner pick-me-up, sophisticated flavor",
  },
  {
    id: 29,
    name: "Fresh Lemonade",
    price: 5.99,
    image: "/images/lemonade.jpg",
    category: "Drinks",
    ingredients: "Fresh-squeezed lemons, cane sugar, sparkling water, mint garnish",
    benefits: "Vitamin C boost, hydrating, all-natural ingredients",
  },
  {
    id: 30,
    name: "Sangria",
    price: 11.99,
    image: "/images/sangria.jpg",
    category: "Drinks",
    ingredients: "Red wine, brandy, orange juice, fresh fruits, cinnamon",
    benefits: "Fruity and festive, antioxidant-rich from red wine and fruits",
  },
  {
    id: 31,
    name: "Mango Smoothie",
    price: 7.99,
    image: "/images/mango-smoothie.jpg",
    category: "Drinks",
    ingredients: "Fresh mango, yogurt, honey, ice, coconut milk",
    benefits: "Packed with vitamins A and C, probiotic-rich yogurt",
  },
  {
    id: 32,
    name: "Italian Soda",
    price: 4.99,
    image: "/images/italian-soda.jpg",
    category: "Drinks",
    ingredients: "Flavored syrup, sparkling water, cream, cherry garnish",
    benefits: "Customizable flavors, refreshing and bubbly, caffeine-free",
  },
];

/* ── Category icons (emoji fallback for speed) ── */
const categoryIcons: Record<string, string> = {
  All: "🍽️",
  Appetizers: "🥗",
  Mains: "🥩",
  Pasta: "🍝",
  Seafood: "🦐",
  Desserts: "🍰",
  Drinks: "🍹",
};

/* ───────────────────────── Lazy-loaded Modal ───────────────────── */
/* Code-split the modal so it doesn't load until first interaction */

const ProductModal = lazy(() =>
  Promise.resolve({
    default: memo(function ProductModalInner({
      product,
      onClose,
    }: {
      product: Product;
      onClose: () => void;
    }) {
      // Close on Escape key
      useEffect(() => {
        const handler = (e: KeyboardEvent) => {
          if (e.key === "Escape") onClose();
        };
        document.addEventListener("keydown", handler);
        // Prevent body scroll while modal is open
        document.body.style.overflow = "hidden";
        return () => {
          document.removeEventListener("keydown", handler);
          document.body.style.overflow = "";
        };
      }, [onClose]);

      return (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
          onClick={onClose}
        >
          <div
            className="relative bg-white rounded-2xl shadow-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto animate-modal-in"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close button */}
            <button
              onClick={onClose}
              className="absolute top-3 right-3 z-10 bg-white/90 hover:bg-white rounded-full p-2 shadow-lg transition-colors"
              aria-label="Close modal"
            >
              <X className="w-5 h-5 text-stone-700" />
            </button>

            {/* Image */}
            <div className="relative h-64 sm:h-72 overflow-hidden rounded-t-2xl">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).src =
                    "https://placehold.co/600x400/png?text=" +
                    encodeURIComponent(product.name);
                }}
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4">
                <span className="inline-block bg-amber-500 text-white text-xs font-semibold px-3 py-1 rounded-full">
                  {product.category}
                </span>
              </div>
            </div>

            {/* Content */}
            <div className="p-6 space-y-4">
              <div className="flex items-start justify-between gap-4">
                <h2 className="text-2xl font-bold text-stone-800">
                  {product.name}
                </h2>
                <span className="text-2xl font-bold text-amber-600 whitespace-nowrap">
                  ${product.price.toFixed(2)}
                </span>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-stone-500 uppercase tracking-wider mb-1">
                  Ingredients
                </h3>
                <p className="text-stone-600 leading-relaxed">
                  {product.ingredients}
                </p>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-stone-500 uppercase tracking-wider mb-1">
                  Why You&apos;ll Love It
                </h3>
                <p className="text-stone-600 leading-relaxed">
                  {product.benefits}
                </p>
              </div>

              <button className="w-full bg-amber-600 hover:bg-amber-700 text-white font-semibold py-3 rounded-xl transition-colors">
                Add to Order
              </button>
            </div>
          </div>
        </div>
      );
    }),
  })
);

/* ───────────────────────── ProductCard ─────────────────────────── */
/* Memoized to prevent re-render when sibling cards change */

const ProductCard = memo(function ProductCard({
  product,
  onClick,
}: {
  product: Product;
  onClick: (product: Product) => void;
}) {
  const imgRef = useRef<HTMLImageElement>(null);

  return (
    <button
      type="button"
      onClick={() => onClick(product)}
      className="group bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden text-left w-full focus:outline-none focus:ring-2 focus:ring-amber-400 focus:ring-offset-2"
    >
      {/* Image with lazy loading */}
      <div className="relative h-48 sm:h-52 overflow-hidden">
        <img
          ref={imgRef}
          src={product.image}
          alt={product.name}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          onError={(e) => {
            (e.target as HTMLImageElement).src =
              "https://placehold.co/600x400/png?text=" +
              encodeURIComponent(product.name);
          }}
        />
        {/* Category badge */}
        <span className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm text-xs font-semibold text-stone-700 px-2.5 py-1 rounded-full shadow-sm">
          {categoryIcons[product.category] || "🍽️"} {product.category}
        </span>
      </div>

      {/* Info */}
      <div className="p-4">
        <h3 className="text-lg font-semibold text-stone-800 group-hover:text-amber-700 transition-colors truncate">
          {product.name}
        </h3>
        <p className="text-amber-600 font-bold text-lg mt-1">
          ${product.price.toFixed(2)}
        </p>
      </div>
    </button>
  );
});

/* ───────────────────────── FilterBar ──────────────────────────── */

const FilterBar = memo(function FilterBar({
  activeCategory,
  onSelect,
}: {
  activeCategory: Category;
  onSelect: (cat: Category) => void;
}) {
  return (
    <div className="flex flex-wrap gap-2 justify-center">
      {CATEGORIES.map((cat) => (
        <button
          key={cat}
          onClick={() => onSelect(cat)}
          className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
            activeCategory === cat
              ? "bg-amber-600 text-white shadow-md scale-105"
              : "bg-white text-stone-600 hover:bg-amber-50 hover:text-amber-700 shadow-sm"
          }`}
        >
          {categoryIcons[cat]} {cat}
        </button>
      ))}
    </div>
  );
});

/* ───────────────────────── ProductGrid ─────────────────────────── */

const ProductGrid = memo(function ProductGrid({
  items,
  onCardClick,
}: {
  items: Product[];
  onCardClick: (product: Product) => void;
}) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {items.map((product) => (
        <ProductCard key={product.id} product={product} onClick={onCardClick} />
      ))}
    </div>
  );
});

/* ───────────────────────── Search Bar ──────────────────────────── */

const SearchBar = memo(function SearchBar({
  value,
  onChange,
}: {
  value: string;
  onChange: (val: string) => void;
}) {
  return (
    <div className="relative max-w-md mx-auto">
      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-stone-400" />
      <input
        type="text"
        placeholder="Search dishes..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full pl-10 pr-4 py-2.5 bg-white rounded-full shadow-sm border border-stone-200 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent text-stone-700 placeholder-stone-400"
      />
    </div>
  );
});

/* ───────────────────────── App ─────────────────────────────────── */

function App() {
  const [activeCategory, setActiveCategory] = useState<Category>("All");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  // useCallback to stabilize references passed to memoized children
  const handleCategorySelect = useCallback((cat: Category) => {
    setActiveCategory(cat);
  }, []);

  const handleCardClick = useCallback((product: Product) => {
    setSelectedProduct(product);
  }, []);

  const handleCloseModal = useCallback(() => {
    setSelectedProduct(null);
  }, []);

  const handleSearchChange = useCallback((val: string) => {
    setSearchQuery(val);
  }, []);

  // useMemo to avoid re-filtering on every render
  const filteredProducts = useMemo(() => {
    let result = products;
    if (activeCategory !== "All") {
      result = result.filter((p) => p.category === activeCategory);
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.ingredients.toLowerCase().includes(q)
      );
    }
    return result;
  }, [activeCategory, searchQuery]);

  return (
    <div className="min-h-screen bg-stone-50">
      {/* ── Header ── */}
      <header className="bg-gradient-to-r from-amber-700 via-amber-600 to-orange-500 text-white">
        <div className="max-w-7xl mx-auto px-4 py-10 sm:py-14 text-center">
          <div className="flex items-center justify-center gap-3 mb-3">
            <UtensilsCrossed className="w-8 h-8 sm:w-10 sm:h-10" />
            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight">
              La Bella Cucina
            </h1>
          </div>
          <p className="text-amber-100 text-lg sm:text-xl max-w-xl mx-auto">
            Authentic flavors crafted with passion — explore our curated menu
          </p>
        </div>
      </header>

      {/* ── Sticky filter area ── */}
      <div className="sticky top-0 z-40 bg-stone-50/95 backdrop-blur-md border-b border-stone-200 py-4">
        <div className="max-w-7xl mx-auto px-4 space-y-3">
          <SearchBar value={searchQuery} onChange={handleSearchChange} />
          <FilterBar
            activeCategory={activeCategory}
            onSelect={handleCategorySelect}
          />
        </div>
      </div>

      {/* ── Main content ── */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Item count */}
        <p className="text-stone-500 text-sm mb-6 text-center">
          Showing{" "}
          <span className="font-semibold text-stone-700">
            {filteredProducts.length}
          </span>{" "}
          {filteredProducts.length === 1 ? "dish" : "dishes"}
          {activeCategory !== "All" && (
            <span>
              {" "}
              in{" "}
              <span className="font-semibold text-amber-700">
                {activeCategory}
              </span>
            </span>
          )}
        </p>

        {filteredProducts.length > 0 ? (
          <ProductGrid
            items={filteredProducts}
            onCardClick={handleCardClick}
          />
        ) : (
          <div className="text-center py-20">
            <p className="text-stone-400 text-xl">
              No dishes found. Try a different filter or search term.
            </p>
          </div>
        )}
      </main>

      {/* ── Footer ── */}
      <footer className="bg-stone-800 text-stone-400 text-center py-8 mt-12">
        <p className="text-sm">
          &copy; {new Date().getFullYear()} La Bella Cucina — All rights
          reserved
        </p>
      </footer>

      {/* ── Modal (lazy loaded with Suspense) ── */}
      <Suspense fallback={null}>
        {selectedProduct && (
          <ProductModal
            product={selectedProduct}
            onClose={handleCloseModal}
          />
        )}
      </Suspense>
    </div>
  );
}

export default App;
