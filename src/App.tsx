import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Zap, 
  ShieldCheck, 
  TrendingUp, 
  Star, 
  ChevronRight, 
  Atom, 
  FlaskConical, 
  Trophy,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import Navbar from './components/Navbar';
import ProductCard from './components/ProductCard';
import CartDrawer from './components/CartDrawer';
import { PRODUCTS, Product } from './constants';

interface CartItem {
  product: Product;
  quantity: number;
}

export default function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const cartCount = useMemo(() => cartItems.reduce((acc, item) => acc + item.quantity, 0), [cartItems]);

  const handleAddToCart = (product: Product) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.product.id === product.id 
            ? { ...item, quantity: item.quantity + 1 } 
            : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const updateQuantity = (productId: string, delta: number) => {
    setCartItems(prev => prev.map(item => {
      if (item.product.id === productId) {
        const newQty = Math.max(0, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }).filter(item => item.quantity > 0));
  };

  const removeItem = (productId: string) => {
    setCartItems(prev => prev.filter(item => item.product.id !== productId));
  };

  return (
    <div className="min-h-screen bg-background selection:bg-primary/30">
      {/* Top Urgency Bar */}
      <div className="fixed top-0 left-0 right-0 z-[60] bg-primary text-black text-[11px] font-bold py-2 px-4 text-center uppercase tracking-[0.2em]">
        Next-day shipping on orders over $75 — <span className="underline cursor-pointer">Order in the next 04:12:30</span>
      </div>

      <Navbar cartCount={cartCount} onOpenCart={() => setIsCartOpen(true)} />
      
      {/* Hero Section */}
      <section className="relative pt-44 pb-24 px-6 md:px-12 overflow-hidden min-h-[90vh] flex items-center">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/10 blur-[150px] rounded-full -z-10" />
        
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
          <div className="md:col-span-12 lg:col-span-7 space-y-10 text-center lg:text-left">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 bg-white/5 border border-white/10 rounded-full"
            >
              <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span className="text-[10px] font-bold uppercase tracking-wider text-primary">Lab-Grade Purity Certified</span>
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-6xl md:text-8xl lg:text-[100px] font-black leading-[0.85] tracking-tighter uppercase italic"
            >
              SCIENTIFIC <br/> <span className="text-primary italic">DOMINANCE.</span>
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-lg md:text-xl text-white/50 max-w-xl mx-auto lg:mx-0 leading-relaxed"
            >
              Precision-engineered supplements for those who refuse average. GAINZLAB represents the convergence of high-performance science and athletic brutality.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-6"
            >
              <button className="w-full sm:w-auto bg-primary text-black px-12 py-5 text-sm font-black uppercase tracking-widest hover:bg-primary-hover transition-all shadow-[0_0_50px_-5px_rgba(16,185,129,0.3)]">
                Shop the Collection
              </button>
              <button className="w-full sm:w-auto border border-white/20 px-10 py-5 text-sm font-bold uppercase tracking-widest hover:bg-white/5 transition-all">
                View Stacks
              </button>
            </motion.div>

            {/* Stats Bar */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="grid grid-cols-3 gap-8 border-t border-white/10 pt-12 max-w-lg mx-auto lg:mx-0"
            >
              <div>
                <div className="text-3xl font-black italic tracking-tighter">4.9/5</div>
                <div className="text-[10px] uppercase font-bold tracking-widest text-white/30">Rating</div>
              </div>
              <div>
                <div className="text-3xl font-black italic tracking-tighter">124K+</div>
                <div className="text-[10px] uppercase font-bold tracking-widest text-white/30">Athletes</div>
              </div>
              <div>
                <div className="text-3xl font-black italic tracking-tighter">0%</div>
                <div className="text-[10px] uppercase font-bold tracking-widest text-white/30">Fillers</div>
              </div>
            </motion.div>
          </div>

          {/* Floating Hero Visual */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 }}
            className="hidden lg:block lg:col-span-5 relative"
          >
            <div className="relative aspect-[4/5] bg-white/[0.03] border border-white/10 p-1 rounded-sm overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent z-10" />
              <img 
                src="https://images.unsplash.com/photo-1579722822860-12000282bc72?auto=format&fit=crop&q=80&w=800" 
                alt="Product"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
              />
              <div className="absolute bottom-8 left-8 right-8 z-20 space-y-2">
                <div className="text-primary text-[10px] font-black uppercase tracking-[0.3em]">Trending Now</div>
                <div className="text-3xl font-black italic uppercase leading-none">Nitro-Core Isolate</div>
                <button className="text-xs font-bold uppercase tracking-widest border-b border-primary text-primary pb-1">Quick View</button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Trust & Proof Section */}
      <section className="bg-black py-16 border-y border-white/5 overflow-hidden">
        <div className="flex whitespace-nowrap animate-infinite-scroll">
          {[...Array(20)].map((_, i) => (
            <div key={i} className="flex items-center gap-12 px-12 border-r border-white/10 last:border-0">
              <div className="flex text-primary">
                {[...Array(5)].map((_, j) => <Star key={j} size={12} fill="currentColor" />)}
              </div>
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-white/40 whitespace-nowrap">
                "BRUTAL EFFICIENCY" - DAMIAN R.
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-white/20" />
            </div>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div className="space-y-4">
            <h2 className="text-4xl md:text-6xl italic">THE LAB'S <span className="text-primary italic">ELITE.</span></h2>
            <p className="text-white/40 max-w-md uppercase text-[10px] font-black tracking-[0.3em] italic">Precision formulas engineered for the 1%.</p>
          </div>
          <button className="text-primary text-[10px] font-black uppercase tracking-[0.3em] flex items-center gap-2 group border-b border-white/10 pb-2 hover:text-white transition-colors">
            View All Labs
            <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PRODUCTS.map(product => (
            <ProductCard 
              key={product.id} 
              product={product} 
              onAddToCart={handleAddToCart}
              onViewDetails={(p) => setSelectedProduct(p)}
            />
          ))}
        </div>
      </section>

      {/* Comparisons Section */}
      <section className="py-24 px-6 md:px-12">
        <div className="max-w-5xl mx-auto rounded-sm overflow-hidden glass border-white/10 flex flex-col md:flex-row shadow-2xl">
          <div className="p-10 md:p-16 md:w-1/2 border-b md:border-b-0 md:border-r border-white/10 bg-white/[0.01]">
            <h3 className="text-2xl mb-10 flex items-center gap-3 italic">
              <CheckCircle2 className="text-primary" />
              GainzLab<span className="text-primary">.</span>
            </h3>
            <ul className="space-y-6">
              <li className="flex items-start gap-4 text-sm font-bold uppercase tracking-wider text-white/80 tabular-nums">
                <span className="bg-primary/20 text-primary w-6 h-6 flex items-center justify-center rounded-full text-[10px] flex-shrink-0 mt-0.5">01</span>
                Pharmaceutical Grade Ingredients
              </li>
              <li className="flex items-start gap-4 text-sm font-bold uppercase tracking-wider text-white/80 tabular-nums">
                <span className="bg-primary/20 text-primary w-6 h-6 flex items-center justify-center rounded-full text-[10px] flex-shrink-0 mt-0.5">02</span>
                100% Bio-Engineering Transparency
              </li>
              <li className="flex items-start gap-4 text-sm font-bold uppercase tracking-wider text-white/80 tabular-nums">
                <span className="bg-primary/20 text-primary w-6 h-6 flex items-center justify-center rounded-full text-[10px] flex-shrink-0 mt-0.5">03</span>
                Elite Performance Dosing
              </li>
            </ul>
          </div>
          <div className="p-10 md:p-16 md:w-1/2 bg-black/40">
            <h3 className="text-2xl mb-10 flex items-center gap-3 text-white/20 italic">
              <AlertCircle size={24} />
              The Others
            </h3>
            <ul className="space-y-6 opacity-20 grayscale">
              <li className="flex items-center gap-4 text-sm font-bold uppercase tracking-wider line-through italic">Cheap Industry Fillers</li>
              <li className="flex items-center gap-4 text-sm font-bold uppercase tracking-wider line-through italic">Proprietary "Hidden" Blends</li>
              <li className="flex items-center gap-4 text-sm font-bold uppercase tracking-wider line-through italic">Underdosed Active Agents</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Guarantee Section */}
      <section className="py-24 px-6 md:px-12 max-w-4xl mx-auto text-center">
        <div className="space-y-8 bg-white/[0.02] border border-white/5 p-12 rounded-sm shadow-inner">
          <div className="relative inline-block">
            <ShieldCheck size={80} className="mx-auto text-primary animate-pulse" />
            <div className="absolute inset-0 bg-primary/20 blur-2xl -z-10" />
          </div>
          <h2 className="text-4xl md:text-5xl italic">THE 60-DAY <span className="text-primary italic">VERDICT.</span></h2>
          <p className="text-white/50 leading-relaxed font-bold uppercase text-xs tracking-[0.2em] max-w-xl mx-auto">Results aren't optional. If the lab doesn't deliver the specified gains within 60 days, we'll terminate the transaction with a full refund. No questions. No friction.</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#050505] border-t border-white/10 pt-24 pb-12 px-6 md:px-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 mb-20">
          <div className="md:col-span-5 space-y-8">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-primary flex items-center justify-center font-black text-black italic rounded-sm">GL</div>
              <span className="text-3xl font-black tracking-tighter uppercase italic">GAINZLAB<span className="text-primary italic">.</span></span>
            </div>
            <p className="text-sm font-bold uppercase tracking-widest text-white/30 leading-relaxed max-w-sm">
              The convergence of high-performance science and athletic brutality. Engineered for those who command the future.
            </p>
          </div>
          <div className="md:col-span-2">
            <h4 className="font-black uppercase text-[10px] tracking-[0.4em] text-primary mb-8 italic">Inventory</h4>
            <ul className="space-y-4 text-[11px] font-bold uppercase tracking-widest text-white/50">
              <li><a href="#" className="hover:text-primary transition-colors italic">Iso-Pro</a></li>
              <li><a href="#" className="hover:text-primary transition-colors italic">Nitro-Ignite</a></li>
              <li><a href="#" className="hover:text-primary transition-colors italic">Crea-Core</a></li>
              <li><a href="#" className="hover:text-primary transition-colors italic">Bundles</a></li>
            </ul>
          </div>
          <div className="md:col-span-2">
            <h4 className="font-black uppercase text-[10px] tracking-[0.4em] text-primary mb-8 italic">The Lab</h4>
            <ul className="space-y-4 text-[11px] font-bold uppercase tracking-widest text-white/50">
              <li><a href="#" className="hover:text-primary transition-colors italic">Reports</a></li>
              <li><a href="#" className="hover:text-primary transition-colors italic">Privacy</a></li>
              <li><a href="#" className="hover:text-primary transition-colors italic">Returns</a></li>
              <li><a href="#" className="hover:text-primary transition-colors italic">Verify</a></li>
            </ul>
          </div>
          <div className="md:col-span-3">
            <h4 className="font-black uppercase text-[10px] tracking-[0.4em] text-primary mb-8 italic">Protocol</h4>
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/30 mb-6 italic leading-relaxed">Join the inner circle for biological optimization intel and priority drops.</p>
            <div className="flex gap-2">
              <input type="email" placeholder="ENCRYPTED EMAIL" className="flex-1 bg-white/[0.02] border border-white/10 rounded-sm px-4 py-3 text-[10px] font-bold uppercase tracking-widest focus:outline-none focus:border-primary transition-colors italic" />
              <button className="bg-primary text-black px-6 rounded-sm text-[10px] font-black uppercase italic hover:bg-primary-hover transition-colors">Join</button>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto border-t border-white/5 pt-12 flex flex-col md:flex-row justify-between items-center gap-8 text-[9px] font-black uppercase tracking-[0.4em] text-white/20 italic">
          <div className="flex gap-12">
            <span>Free Shipping</span>
            <span>Secure Nodes</span>
            <span>Verified Purity</span>
          </div>
          <div className="flex gap-8">
            <a href="#" className="hover:text-primary transition-colors">Instagram</a>
            <a href="#" className="hover:text-primary transition-colors">X.com</a>
            <a href="#" className="hover:text-primary transition-colors">Terminal</a>
          </div>
        </div>
      </footer>

      {/* Product Modal Placeholder (Simple Implementation) */}
      <AnimatePresence>
        {selectedProduct && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProduct(null)}
              className="absolute inset-0 bg-black/90 backdrop-blur-md"
            />
            <motion.div 
              layoutId={selectedProduct.id}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative w-full max-w-5xl bg-surface rounded-sm overflow-hidden flex flex-col md:flex-row max-h-[90vh] border border-white/10"
            >
              <button 
                onClick={() => setSelectedProduct(null)}
                className="absolute top-6 right-6 z-10 p-2 bg-black/50 text-white rounded-full hover:bg-white/10 transition-colors"
              >
                <X size={24} />
              </button>
              
              <div className="md:w-1/2 h-64 md:h-auto bg-black relative">
                <div className="absolute inset-0 bg-primary/5 blur-3xl" />
                <img src={selectedProduct.images[0]} alt={selectedProduct.name} className="w-full h-full object-cover relative z-10 opacity-90" />
              </div>
              
              <div className="md:w-1/2 p-8 md:p-14 overflow-y-auto bg-[#0C0C0D]">
                <div className="mb-10">
                  <div className="flex flex-wrap items-center gap-4 mb-6">
                    <span className="px-3 py-1 bg-primary/10 text-primary text-[9px] font-black uppercase tracking-[0.2em] rounded-sm italic">BIO-ENGINEERED / {selectedProduct.category}</span>
                    <div className="flex items-center gap-1 text-primary">
                      <Star size={12} fill="currentColor" />
                      <span className="text-xs font-black text-white italic">{selectedProduct.rating}</span>
                      <span className="text-white/30 text-[10px] font-bold tracking-tighter uppercase italic ml-1">({selectedProduct.reviewsCount} AUDITS)</span>
                    </div>
                  </div>
                  <h2 className="text-5xl md:text-7xl leading-[0.8] mb-4 italic">{selectedProduct.name}</h2>
                  <p className="text-white/40 font-bold uppercase text-[10px] tracking-[0.3em] italic">{selectedProduct.tagline}</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-8 mb-10 border-y border-white/5 py-8">
                  {selectedProduct.benefits.map((benefit, i) => (
                    <div key={i} className="flex items-center gap-3 text-[10px] font-black uppercase tracking-widest text-white/70 italic">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                      {benefit}
                    </div>
                  ))}
                </div>

                <div className="mb-10">
                  <p className="text-sm text-white/40 leading-relaxed italic">{selectedProduct.description}</p>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center gap-8 mb-10">
                  <div className="flex-shrink-0">
                    <span className="block text-[10px] font-black text-white/30 uppercase mb-1 italic">Protocol Price</span>
                    <span className="text-4xl font-black italic">${selectedProduct.price}</span>
                  </div>
                  <div className="flex-1">
                    <button 
                      onClick={() => {
                        handleAddToCart(selectedProduct);
                        setSelectedProduct(null);
                      }}
                      className="w-full bg-primary text-black py-5 rounded-sm font-black uppercase tracking-[0.1em] text-xs flex items-center justify-center gap-3 hover:bg-primary-hover shadow-[0_0_40px_rgba(16,185,129,0.2)] transition-all"
                    >
                      Initialize Deployment
                      <TrendingUp size={18} />
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-6 pt-6 border-t border-white/5 opacity-40 grayscale group-hover:grayscale-0 transition-all">
                  <div className="text-center group">
                    <div className="text-[9px] font-black uppercase tracking-widest text-primary mb-2 italic">Pure</div>
                    <Atom size={20} className="mx-auto text-white group-hover:text-primary transition-colors" />
                  </div>
                  <div className="text-center group">
                    <div className="text-[9px] font-black uppercase tracking-widest text-primary mb-2 italic">Audit</div>
                    <ShieldCheck size={20} className="mx-auto text-white group-hover:text-primary transition-colors" />
                  </div>
                  <div className="text-center group">
                    <div className="text-[9px] font-black uppercase tracking-widest text-primary mb-2 italic">tested</div>
                    <FlaskConical size={20} className="mx-auto text-white group-hover:text-primary transition-colors" />
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <CartDrawer 
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={updateQuantity}
        onRemove={removeItem}
      />

      <style>{`
        @keyframes infinite-scroll {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        .animate-infinite-scroll {
          animation: infinite-scroll 40s linear infinite;
        }
      `}</style>
    </div>
  );
}

function X({ size, className }: { size?: number, className?: string }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>;
}

