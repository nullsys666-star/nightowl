import { useState } from 'react';
import { Moon, Search, ShoppingBag } from 'lucide-react';
import { CATEGORIES, PRODUCTS, Product } from './data/products';
import { ProductCard } from './components/ProductCard';
import { Cart, CartItem } from './components/Cart';
import { motion } from 'motion/react';

export default function App() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckingOut, setIsCheckingOut] = useState(false);

  const filteredProducts = PRODUCTS.filter((product) => {
    const matchesCategory = activeCategory === 'All' || product.category === activeCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const cartItemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const handleAddToCart = (product: Product) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const handleUpdateQuantity = (id: string, delta: number) => {
    setCartItems((prev) => {
      return prev
        .map((item) => {
          if (item.id === id) {
            return { ...item, quantity: Math.max(0, item.quantity + delta) };
          }
          return item;
        })
        .filter((item) => item.quantity > 0);
    });
  };

  const handleCheckout = () => {
    setIsCheckingOut(true);
    setTimeout(() => {
      setCartItems([]);
      setIsCheckingOut(false);
      setIsCartOpen(false);
      alert('Order placed successfully! The Night Owl is on the way. 🦉🌙');
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-[#f5f5f5] font-sans selection:bg-[#a855f7] selection:text-white pb-24">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-[#0a0a0a]/80 backdrop-blur-md border-b border-[#2a2a2a]">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 text-[#a855f7]">
            <Moon className="fill-current" size={24} />
            <span className="font-bold text-xl tracking-tight text-white">NightOwl</span>
          </div>

          <button
            onClick={() => setIsCartOpen(true)}
            className="relative p-2 rounded-full bg-[#141414] border border-[#2a2a2a] hover:border-[#a855f7] transition-colors"
          >
            <ShoppingBag size={20} />
            {cartItemCount > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-[#a855f7] text-white text-xs font-bold flex items-center justify-center rounded-full">
                {cartItemCount}
              </span>
            )}
          </button>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 pt-8">
        {/* Search & Categories */}
        <div className="mb-8 space-y-6">
          <div className="relative max-w-md mx-auto sm:mx-0">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[#a3a3a3]" size={20} />
            <input
              type="text"
              placeholder="Search for midnight cravings..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#141414] border border-[#2a2a2a] rounded-full py-3 pl-11 pr-4 focus:outline-none focus:border-[#a855f7] focus:ring-1 focus:ring-[#a855f7] transition-all"
            />
          </div>

          <div className="flex overflow-x-auto pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 gap-2 scrollbar-none">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`whitespace-nowrap px-5 py-2 rounded-full font-medium text-sm transition-all border ${
                  activeCategory === category
                    ? 'bg-[#a855f7] text-white border-[#a855f7] neon-glow'
                    : 'bg-[#141414] text-[#a3a3a3] border-[#2a2a2a] hover:border-[#555]'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="text-center py-20 text-[#a3a3a3]">
            <Moon size={48} className="mx-auto mb-4 opacity-20" />
            <h2 className="text-xl">Nothing found.</h2>
            <p className="mt-2">Try searching for something else.</p>
          </div>
        ) : (
          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
          >
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} onAdd={handleAddToCart} />
            ))}
          </motion.div>
        )}
      </main>

      <Cart
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onCheckout={handleCheckout}
      />

      {/* Loading Overlay for Checkout */}
      {isCheckingOut && (
        <div className="fixed inset-0 bg-[#0a0a0a]/80 backdrop-blur-sm z-[60] flex flex-col items-center justify-center">
          <Moon className="text-[#a855f7] animate-pulse mb-4" size={48} />
          <p className="text-xl font-medium animate-pulse">Summoning the Night Owl...</p>
        </div>
      )}
    </div>
  );
}
