import { motion } from 'framer-motion';
import { Plus, Check } from 'lucide-react';
import { useState } from 'react';
import { Product } from '@/data/products';
import { useCart } from '@/context/CartContext';
import { Badge } from '@/components/ui/badge';
import { Link } from 'react-router-dom';

interface ProductCardProps {
  product: Product;
  index?: number;
}

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  const { addItem } = useCart();
  const [isAdded, setIsAdded] = useState(false);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    const defaultWeight = product.weights?.[0]?.label;
    addItem(product, 1, defaultWeight);
    setIsAdded(true);
    
    setTimeout(() => setIsAdded(false), 1500);
  };

  const strainColors = {
    indica: 'bg-purple-500/20 text-purple-300 border-purple-500/30',
    sativa: 'bg-orange-500/20 text-orange-300 border-orange-500/30',
    hybrid: 'bg-primary/20 text-primary border-primary/30',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.3 }}
    >
      <Link to={`/product/${product.id}`}>
        <motion.div
          className="group glass-card overflow-hidden card-lift cursor-pointer"
          whileHover={{ y: -4 }}
          whileTap={{ scale: 0.98 }}
        >
          {/* Image Container */}
          <div className="relative aspect-square overflow-hidden">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
            
            {/* Sale Badge */}
            {product.isOnSale && (
              <div className="absolute top-3 left-3">
                <Badge className="bg-destructive text-destructive-foreground border-0 px-2 py-1 text-xs font-semibold">
                  SALE
                </Badge>
              </div>
            )}
            
            {/* Strain Badge */}
            {product.strain && (
              <div className="absolute top-3 right-3">
                <Badge 
                  variant="outline" 
                  className={`${strainColors[product.strain]} text-xs capitalize border`}
                >
                  {product.strain}
                </Badge>
              </div>
            )}

            {/* Quick Add Button */}
            <motion.button
              onClick={handleAddToCart}
              className={`absolute bottom-3 right-3 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${
                isAdded 
                  ? 'bg-primary text-primary-foreground' 
                  : 'bg-background/80 backdrop-blur-sm text-foreground hover:bg-primary hover:text-primary-foreground'
              }`}
              whileTap={{ scale: 0.9 }}
            >
              {isAdded ? (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                >
                  <Check className="w-5 h-5" />
                </motion.div>
              ) : (
                <Plus className="w-5 h-5" />
              )}
            </motion.button>
          </div>

          {/* Content */}
          <div className="p-4 space-y-2">
            <h3 className="font-semibold text-foreground truncate group-hover:text-primary transition-colors">
              {product.name}
            </h3>
            
            {/* THC/CBD Pills */}
            {(product.thc || product.cbd) && (
              <div className="flex gap-2">
                {product.thc && (
                  <span className="text-xs px-2 py-0.5 rounded-full bg-primary/10 text-primary">
                    THC {product.thc}%
                  </span>
                )}
                {product.cbd && product.cbd > 0.5 && (
                  <span className="text-xs px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-400">
                    CBD {product.cbd}%
                  </span>
                )}
              </div>
            )}

            {/* Price */}
            <div className="flex items-baseline gap-2">
              <span className="text-lg font-bold text-foreground">
                R{product.price}
              </span>
              {product.originalPrice && (
                <span className="text-sm text-muted-foreground line-through">
                  R{product.originalPrice}
                </span>
              )}
              {product.weights && (
                <span className="text-xs text-muted-foreground">
                  / {product.weights[0].label}
                </span>
              )}
            </div>
          </div>
        </motion.div>
      </Link>
    </motion.div>
  );
}
