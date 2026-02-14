import { useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Check, Minus, Plus, ShoppingBag } from "lucide-react";
import { getProductById } from "@/data/products";
import { useCart } from "@/context/CartContext";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function ProductPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addItem } = useCart();

  const product = getProductById(id || "");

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

  const [selectedWeight, setSelectedWeight] = useState(
    product.weights?.[0]?.label || ""
  );
  const [quantity, setQuantity] = useState(1);
  const [isAdded, setIsAdded] = useState(false);

  // Dynamic price
  const currentPrice =
    product.weights?.find((w) => w.label === selectedWeight)?.price ??
    product.price;

  const handleAddToCart = () => {
    addItem(product, quantity, selectedWeight || undefined);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  const strainColors: any = {
    indica: "bg-purple-500/20 text-purple-300 border-purple-500/30",
    sativa: "bg-orange-500/20 text-orange-300 border-orange-500/30",
    hybrid: "bg-primary/20 text-primary border-primary/30",
  };

  return (
    <div className="min-h-screen py-8">
      <div className="container px-4">

        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-muted-foreground hover:text-foreground mb-6 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back
        </button>

        <div className="grid lg:grid-cols-2 gap-10">

          {/* Image */}
          <div className="aspect-square rounded-3xl overflow-hidden bg-secondary/30">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Info */}
          <div className="space-y-6">

            {/* Header */}
            <div>
              <div className="flex gap-2 mb-2">
                
                <Badge variant="secondary" className="capitalize">
                  {product.category}
                </Badge>
              </div>
              <h1 className="text-3xl font-bold">{product.name}</h1>
            </div>

            {/* Price */}
            <div className="text-4xl font-bold text-primary">
              R{currentPrice * quantity}
            </div>

            {/* Weight Selector */}
            {product.weights && product.weights.length > 0 && (
              <div>
                <p className="text-sm text-muted-foreground mb-3">
                  Select Weight
                </p>

                <div className="flex gap-3">
                  {product.weights.map((weight) => (
                    <button
                      key={weight.label}
                      onClick={() => setSelectedWeight(weight.label)}
                      className={`px-6 py-3 rounded-2xl border-2 transition-all ${
                        selectedWeight === weight.label
                          ? "border-primary bg-primary/20 text-white"
                          : "border-white/10 bg-black/40 text-gray-400 hover:border-primary/40"
                      }`}
                    >
                      <span className="font-semibold">{weight.label}</span>
                      <span className="ml-2 text-sm opacity-70">
                        R{weight.price}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity */}
            <div>
              <p className="text-sm text-muted-foreground mb-3">
                Quantity
              </p>

              <div className="flex items-center gap-3 bg-secondary/50 rounded-xl p-1 w-fit">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center"
                >
                  <Minus className="w-4 h-4" />
                </button>

                <span className="w-12 text-center text-xl font-semibold">
                  {quantity}
                </span>

                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Add To Cart */}
            <Button
              onClick={handleAddToCart}
              className="w-full h-14 text-lg font-semibold btn-glow"
            >
              <ShoppingBag className="w-5 h-5 mr-2" />
              Add to Cart — R{currentPrice * quantity}
            </Button>

            {/* Description */}
            <div className="pt-6 border-t border-border">
              <h3 className="font-semibold mb-3">Description</h3>
              <p className="text-muted-foreground">
                {product.description}
              </p>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
