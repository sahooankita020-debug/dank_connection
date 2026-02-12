import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Check, Minus, Plus, ShoppingBag } from 'lucide-react';
import { getProductById } from '@/data/products';
import { useCart } from '@/context/CartContext';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

export default function ProductPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addItem } = useCart();
  
  const product = getProductById(id || '');
  
  const [selectedWeight, setSelectedWeight] = useState(
    product?.weights?.[0]?.label || ''
  );
  const [quantity, setQuantity] = useState(1);
  const [isAdded, setIsAdded] = useState(false);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Product Not Found</h1>
          <Link to="/shop">
            <Button variant="outline">Back to Shop</Button>
          </Link>
        </div>
      </div>
    );
  }

  const currentPrice = product.weights
    ? product.weights.find((w) => w.label === selectedWeight)?.price || product.price
    : product.price;

  const handleAddToCart = () => {
    addItem(product, quantity, selectedWeight || undefined);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  const strainColors = {
    indica: 'bg-purple-500/20 text-purple-300 border-purple-500/30',
    sativa: 'bg-orange-500/20 text-orange-300 border-orange-500/30',
    hybrid: 'bg-primary/20 text-primary border-primary/30',
  };

  return (
    <div className="min-h-screen py-8">
      <div className="container px-4">
        {/* Back Button */}
        <motion.button
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-muted-foreground hover:text-foreground mb-6 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back
        </motion.button>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Image Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="relative aspect-square rounded-3xl overflow-hidden bg-secondary/30">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
              />
              {product.isOnSale && (
                <Badge className="absolute top-4 left-4 bg-destructive border-0 text-sm px-3 py-1">
                  SALE
                </Badge>
              )}
            </div>
          </motion.div>

          {/* Product Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="space-y-6"
          >
            {/* Header */}
            <div>
              <div className="flex items-center gap-3 mb-2">
                {product.strain && (
                  <Badge 
                    variant="outline" 
                    className={`${strainColors[product.strain]} capitalize`}
                  >
                    {product.strain}
                  </Badge>
                )}
                <Badge variant="secondary" className="capitalize">
                  {product.category}
                </Badge>
              </div>
              <h1 className="text-3xl md:text-4xl font-bold">{product.name}</h1>
            </div>

            {/* THC/CBD */}
            {(product.thc || product.cbd) && (
              <div className="flex gap-4">
                {product.thc && (
                  <div className="px-4 py-2 rounded-xl bg-primary/10 border border-primary/20">
                    <p className="text-xs text-muted-foreground">THC</p>
                    <p className="text-xl font-bold text-primary">{product.thc}%</p>
                  </div>
                )}
                {product.cbd && product.cbd > 0.5 && (
                  <div className="px-4 py-2 rounded-xl bg-blue-500/10 border border-blue-500/20">
                    <p className="text-xs text-muted-foreground">CBD</p>
                    <p className="text-xl font-bold text-blue-400">{product.cbd}%</p>
                  </div>
                )}
              </div>
            )}

            {/* Price */}
            <div className="flex items-baseline gap-3">
              <motion.span 
                key={currentPrice}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-4xl font-bold text-primary"
              >
                R{currentPrice * quantity}
              </motion.span>
              {product.originalPrice && (
                <span className="text-xl text-muted-foreground line-through">
                  R{product.originalPrice * quantity}
                </span>
              )}
            </div>

            {/* Weight Selector */}
            {product.weights && product.weights.length > 0 && (
              <div>
                <p className="text-sm text-muted-foreground mb-3">Select Weight</p>
                <div className="flex flex-wrap gap-2">
                  {product.weights.map((weight) => (
                    <motion.button
                      key={weight.label}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setSelectedWeight(weight.label)}
                      className={`px-4 py-3 rounded-xl border-2 transition-all ${
                        selectedWeight === weight.label
                          ? 'border-primary bg-primary/10 text-foreground'
                          : 'border-border bg-secondary/30 text-muted-foreground hover:border-primary/50'
                      }`}
                    >
                      <span className="font-medium">{weight.label}</span>
                      <span className="ml-2 text-sm opacity-70">R{weight.price}</span>
                    </motion.button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity Selector */}
            <div>
              <p className="text-sm text-muted-foreground mb-3">Quantity</p>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-3 bg-secondary/50 rounded-xl p-1">
                  <motion.button
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center hover:bg-secondary/80"
                  >
                    <Minus className="w-4 h-4" />
                  </motion.button>
                  <span className="w-12 text-center text-xl font-semibold">
                    {quantity}
                  </span>
                  <motion.button
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center hover:bg-secondary/80"
                  >
                    <Plus className="w-4 h-4" />
                  </motion.button>
                </div>
              </div>
            </div>

            {/* Add to Cart Button */}
            <motion.div whileTap={{ scale: 0.98 }}>
              <Button
                onClick={handleAddToCart}
                className={`w-full h-14 text-lg font-semibold transition-all ${
                  isAdded ? 'bg-green-600 hover:bg-green-600' : 'btn-glow'
                }`}
                disabled={isAdded}
              >
                <AnimatePresence mode="wait">
                  {isAdded ? (
                    <motion.span
                      key="added"
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.8 }}
                      className="flex items-center gap-2"
                    >
                      <Check className="w-5 h-5" />
                      Added to Cart!
                    </motion.span>
                  ) : (
                    <motion.span
                      key="add"
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.8 }}
                      className="flex items-center gap-2"
                    >
                      <ShoppingBag className="w-5 h-5" />
                      Add to Cart — R{currentPrice * quantity}
                    </motion.span>
                  )}
                </AnimatePresence>
              </Button>
            </motion.div>

            {/* Description */}
            <div className="pt-6 border-t border-border">
              <h3 className="font-semibold mb-3">Description</h3>
              <p className="text-muted-foreground leading-relaxed">
                {product.description}
              </p>
            </div>

            {/* Effects */}
            {product.effects.length > 0 && (
              <div>
                <h3 className="font-semibold mb-3">Effects</h3>
                <div className="flex flex-wrap gap-2">
                  {product.effects.map((effect) => (
                    <span
                      key={effect}
                      className="px-3 py-1.5 rounded-full bg-primary/10 text-primary text-sm"
                    >
                      {effect}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Flavors */}
            {product.flavors.length > 0 && (
              <div>
                <h3 className="font-semibold mb-3">Flavors</h3>
                <div className="flex flex-wrap gap-2">
                  {product.flavors.map((flavor) => (
                    <span
                      key={flavor}
                      className="px-3 py-1.5 rounded-full bg-secondary text-muted-foreground text-sm"
                    >
                      {flavor}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
