import { Plus } from 'lucide-react';
import { Product } from '../data/products';
import { motion } from 'motion/react';

interface ProductCardProps {
  product: Product;
  onAdd: (product: Product) => void;
}

export function ProductCard({ product, onAdd }: ProductCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="bg-[#141414] border border-[#2a2a2a] rounded-2xl overflow-hidden hover:neon-border transition-colors group flex flex-col"
    >
      <div className="h-40 w-full bg-[#0a0a0a] flex items-center justify-center text-6xl group-hover:scale-110 transition-transform duration-500 pb-2">
        {product.emoji}
      </div>
      <div className="p-4 flex-1 flex flex-col">
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-semibold text-lg leading-tight">{product.name}</h3>
          <span className="text-[#a855f7] font-mono font-medium">${product.price.toFixed(2)}</span>
        </div>
        <p className="text-sm text-[#a3a3a3] mb-4 flex-1 line-clamp-2">
          {product.description}
        </p>
        <button
          onClick={() => onAdd(product)}
          className="w-full py-2.5 bg-[#1f1f1f] hover:bg-[#a855f7] hover:text-white hover:neon-glow text-[#f5f5f5] rounded-xl flex items-center justify-center gap-2 transition-all font-medium text-sm"
        >
          <Plus size={16} />
          Add to Order
        </button>
      </div>
    </motion.div>
  );
}
