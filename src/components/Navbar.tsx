import { motion } from 'motion/react';
import { ShoppingCart, Menu, ShieldCheck, Zap } from 'lucide-react';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
}

export default function Navbar({ cartCount, onOpenCart }: NavbarProps) {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass h-20 md:h-24 flex items-center px-6 md:px-12 justify-between border-b border-white/10">
      <div className="flex items-center gap-2 group cursor-pointer">
        <div className="w-9 h-9 bg-primary flex items-center justify-center font-black text-black italic text-lg rounded-sm group-hover:scale-110 transition-transform">
          GL
        </div>
        <span className="text-2xl font-black tracking-tighter uppercase italic text-white">
          GainzLab<span className="text-primary">.</span>
        </span>
      </div>

      <div className="hidden md:flex items-center gap-10 text-[12px] font-bold uppercase tracking-[0.15em] text-white/50">
        <a href="#" className="text-white border-b-2 border-primary pb-1">Home</a>
        <a href="#" className="hover:text-white transition-colors">Shop Stacks</a>
        <a href="#" className="hover:text-white transition-colors">Science</a>
        <a href="#" className="hover:text-white transition-colors">Athletes</a>
      </div>

      <div className="flex items-center gap-6">
        <button 
          onClick={onOpenCart}
          className="relative p-2 hover:bg-white/5 rounded-full transition-colors group"
        >
          <ShoppingCart size={20} className="text-white/80 group-hover:text-white transition-colors" />
          {cartCount > 0 && (
            <motion.span 
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="absolute -top-1 -right-1 bg-primary text-black text-[10px] font-black w-4 h-4 flex items-center justify-center rounded-full"
            >
              {cartCount}
            </motion.span>
          )}
        </button>
        <button className="hidden md:flex w-9 h-9 items-center justify-center rounded-full border border-white/20 hover:border-white/40 transition-colors">
          <Menu size={16} className="text-white/60" />
        </button>
      </div>
    </nav>
  );
}
