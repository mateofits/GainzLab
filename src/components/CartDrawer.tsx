import { motion, AnimatePresence } from 'motion/react';
import { X, Trash2, ChevronRight, Package, Info } from 'lucide-react';
import { Product } from '../constants';

interface CartItem {
  product: Product;
  quantity: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (productId: string, delta: number) => void;
  onRemove: (productId: string) => void;
}

export default function CartDrawer({ isOpen, onClose, items, onUpdateQuantity, onRemove }: CartDrawerProps) {
  const subtotal = items.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
  const freeShippingThreshold = 75;
  const progressToFreeShipping = Math.min((subtotal / freeShippingThreshold) * 100, 100);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[60]"
          />
          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            className="fixed top-0 right-0 h-full w-full max-w-md bg-surface z-[70] flex flex-col border-l border-white/10"
          >
            <div className="p-6 flex items-center justify-between border-b border-white/10">
              <h2 className="text-xl font-bold uppercase tracking-tight">Your Labs Bag</h2>
              <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full"><X size={24} /></button>
            </div>

            {/* Free Shipping Progress */}
            <div className="p-6 bg-primary/5 border-b border-white/5">
              <div className="flex items-center justify-between text-xs font-bold uppercase mb-2">
                <span>{subtotal >= freeShippingThreshold ? 'Free Shipping Earned!' : `Add $${(freeShippingThreshold - subtotal).toFixed(2)} for FREE Shipping`}</span>
                <span><Package size={14} className="text-primary" /></span>
              </div>
              <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${progressToFreeShipping}%` }}
                  className="h-full bg-primary shadow-[0_0_15px_rgba(16,185,129,0.5)]"
                />
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center opacity-40">
                  <Package size={64} strokeWidth={1} className="mb-4" />
                  <p className="text-xs font-black uppercase tracking-widest italic">Your lab is empty</p>
                  <button onClick={onClose} className="mt-4 text-primary text-[10px] font-black uppercase underline underline-offset-4 italic">Continue Shopping</button>
                </div>
              ) : (
                items.map((item) => (
                  <div key={item.product.id} className="flex gap-4 group">
                    <div className="w-24 h-24 rounded-sm overflow-hidden flex-shrink-0 bg-white/5 border border-white/10">
                      <img src={item.product.images[0]} alt={item.product.name} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-start mb-1">
                        <h3 className="text-sm font-black italic uppercase leading-none truncate pr-4">{item.product.name}</h3>
                        <button 
                          onClick={() => onRemove(item.product.id)}
                          className="text-white/30 hover:text-secondary transition-colors"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                      <p className="text-[9px] text-white/50 uppercase tracking-widest mb-3 italic">Qty: {item.quantity}</p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center border border-white/10 rounded-sm overflow-hidden">
                          <button onClick={() => onUpdateQuantity(item.product.id, -1)} className="px-3 py-1 hover:bg-white/5 border-r border-white/10 text-xs">-</button>
                          <span className="px-3 py-1 text-xs font-black">{item.quantity}</span>
                          <button onClick={() => onUpdateQuantity(item.product.id, 1)} className="px-3 py-1 hover:bg-white/5 border-l border-white/10 text-xs">+</button>
                        </div>
                        <span className="font-black italic text-sm">${(item.product.price * item.quantity).toFixed(2)}</span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {items.length > 0 && (
              <div className="p-6 border-t border-white/10 bg-black/80">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-white/40">Subtotal</span>
                  <span className="font-black italic">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex items-center justify-between mb-6">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-white/40">Shipping</span>
                  <span className="text-primary text-[10px] font-black uppercase italic">{subtotal >= freeShippingThreshold ? 'FREE' : 'Calculated next'}</span>
                </div>
                
                <button className="w-full bg-primary text-black py-5 rounded-sm font-black uppercase tracking-[0.1em] text-xs flex items-center justify-center gap-2 hover:bg-primary-hover transition-all group shadow-[0_0_30px_-5px_rgba(16,185,129,0.3)]">
                  Proceed to Checkout
                  <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </button>
                
                <div className="mt-4 flex items-center justify-center gap-4 opacity-40">
                  <div className="flex items-center gap-1">
                    <ShieldCheck size={14} />
                    <span className="text-[10px] font-bold uppercase">Secure</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Info size={14} />
                    <span className="text-[10px] font-bold uppercase">60-Day Guarantee</span>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
