import { motion } from 'motion/react';
import { Percent, TrendingUp, ShieldCheck, Star } from 'lucide-react';
import { Product } from '../constants';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
  onViewDetails: (product: Product) => void;
}

export default function ProductCard({ product, onAddToCart, onViewDetails }: ProductCardProps) {
  const discount = product.originalPrice 
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : null;

  return (
    <motion.div 
      whileHover={{ y: -5 }}
      className="bg-black rounded-sm overflow-hidden group border border-white/10 hover:border-primary/50 transition-all duration-300 shadow-xl"
    >
      <div 
        className="relative aspect-square overflow-hidden cursor-pointer bg-white/[0.02]"
        onClick={() => onViewDetails(product)}
      >
        <img 
          src={product.images[0]} 
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-90 group-hover:opacity-100"
        />
        
        {discount && (
          <div className="absolute top-4 left-4 bg-primary text-black text-[10px] px-3 py-1 font-black rounded-sm flex items-center gap-1 italic uppercase tracking-wider">
            -{discount}%
          </div>
        )}
        
        {product.isBestSeller && (
          <div className="absolute top-4 right-4 bg-secondary text-white text-[10px] px-3 py-1 font-black rounded-sm flex items-center gap-1 uppercase italic tracking-wider">
            Best Seller
          </div>
        )}
      </div>

      <div className="p-6">
        <div className="flex justify-between items-start mb-4">
          <div className="flex-1 min-w-0">
            <p className="text-[9px] uppercase tracking-[0.2em] text-primary font-bold mb-1 italic">{product.category}</p>
            <h3 className="text-xl font-black italic leading-none group-hover:text-primary transition-colors truncate pr-2">{product.name}</h3>
          </div>
          <div className="text-right">
            <div className="text-lg font-black text-white italic">${product.price}</div>
            {product.originalPrice && (
              <div className="text-[10px] text-white/30 line-through italic">${product.originalPrice}</div>
            )}
          </div>
        </div>
        
        <div className="flex text-primary text-[10px] gap-0.5 mb-6">
          {[...Array(5)].map((_, i) => <Star key={i} size={10} fill={i < Math.floor(product.rating) ? 'currentColor' : 'none'} stroke="currentColor" />)}
          <span className="text-white/30 ml-2 italic tracking-tighter">({product.reviewsCount} REVIEWS)</span>
        </div>

        {product.stock < 15 && (
          <div className="mb-4 flex items-center gap-2 text-[9px] font-black text-secondary uppercase italic">
            <span className="w-1.5 h-1.5 bg-secondary rounded-full animate-pulse" />
            Limited Stock ({product.stock})
          </div>
        )}

        <button 
          onClick={(e) => {
            e.stopPropagation();
            onAddToCart(product);
          }}
          className="w-full bg-white text-black py-4 font-black uppercase tracking-widest text-[10px] hover:bg-primary transition-all active:scale-95"
        >
          Add to Cart
        </button>
      </div>
    </motion.div>
  );
}
