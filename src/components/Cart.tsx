import { X, Minus, Plus, ShoppingBag } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Product } from '../data/products';

export interface CartItem extends Product {
  quantity: number;
}

interface CartProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (id: string, delta: number) => void;
  onCheckout: () => void;
}

export function Cart({ isOpen, onClose, items, onUpdateQuantity, onCheckout }: CartProps) {
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black z-40 backdrop-blur-sm"
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-[#0a0a0a] border-l border-[#2a2a2a] z-50 flex flex-col shadow-2xl"
          >
            <div className="p-6 flex items-center justify-between border-b border-[#2a2a2a]">
              <div className="flex items-center gap-3">
                <ShoppingBag className="text-[#a855f7]" size={24} />
                <h2 className="text-xl font-semibold">Your Order</h2>
              </div>
              <button
                onClick={onClose}
                className="p-2 hover:bg-[#1f1f1f] rounded-full transition-colors text-[#a3a3a3] hover:text-white"
              >
                <X size={20} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-4">
              {items.length === 0 ? (
                <div className="flex-1 flex flex-col items-center justify-center text-[#a3a3a3]">
                  <ShoppingBag size={48} className="mb-4 opacity-20" />
                  <p>Your night stash is empty.</p>
                </div>
              ) : (
                items.map((item) => (
                  <motion.div
                    layout
                    key={item.id}
                    className="flex items-center gap-4 bg-[#141414] p-4 rounded-xl border border-[#2a2a2a]"
                  >
                    <div className="text-3xl bg-[#0a0a0a] w-12 h-12 rounded-lg flex items-center justify-center">
                      {item.emoji}
                    </div>
                    <div className="flex-1">
                      <h4 className="font-medium text-sm">{item.name}</h4>
                      <p className="text-[#a855f7] font-mono text-sm">${(item.price * item.quantity).toFixed(2)}</p>
                    </div>
                    <div className="flex items-center gap-3 bg-[#1f1f1f] rounded-lg p-1 text-sm">
                      <button
                        onClick={() => onUpdateQuantity(item.id, -1)}
                        className="w-6 h-6 flex items-center justify-center hover:bg-[#2a2a2a] rounded"
                      >
                        <Minus size={14} />
                      </button>
                      <span className="w-4 text-center font-mono">{item.quantity}</span>
                      <button
                        onClick={() => onUpdateQuantity(item.id, 1)}
                        className="w-6 h-6 flex items-center justify-center hover:bg-[#2a2a2a] rounded"
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                  </motion.div>
                ))
              )}
            </div>

            <div className="p-6 border-t border-[#2a2a2a] bg-[#141414]">
              <div className="flex justify-between items-center mb-4 text-[#a3a3a3]">
                <span>Subtotal</span>
                <span className="font-mono text-white">${total.toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-center mb-6 text-[#a3a3a3]">
                <span>Delivery</span>
                <span className="font-mono text-white">$2.99</span>
              </div>
              <div className="flex justify-between items-center mb-6 text-lg font-semibold">
                <span>Total</span>
                <span className="font-mono text-[#a855f7]">${(total + (items.length > 0 ? 2.99 : 0)).toFixed(2)}</span>
              </div>
              <button
                onClick={onCheckout}
                disabled={items.length === 0}
                className="w-full py-4 bg-[#a855f7] hover:bg-[#9333ea] text-white rounded-xl font-semibold text-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 neon-glow hover:scale-[1.02] active:scale-[0.98]"
              >
                Checkout Now
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
