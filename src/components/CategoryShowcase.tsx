import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Leaf, Cookie, Droplets, Cigarette, Wind, ShoppingBag, Sparkles, Home, Layers } from 'lucide-react';
import { products, ProductCategory } from '@/data/products';

// Import category images
import flowerImg from '@/assets/categories/flower.jpg';
import ediblesImg from '@/assets/categories/edibles.jpg';
import concentratesImg from '@/assets/categories/concentrates.jpg';
import prerollsImg from '@/assets/categories/prerolls.jpg';

const getCategoryCount = (categoryId: ProductCategory) => {
  return products.filter(p => p.category === categoryId).length;
};

const categories = [
  {
    id: 'a-plus-flowers' as ProductCategory,
    name: 'A+ Flowers',
    description: 'Premium indoor quality',
    image: flowerImg,
    icon: Sparkles,
  },
  {
    id: 'boutique-flowers' as ProductCategory,
    name: 'Boutique',
    description: 'Exclusive top-shelf',
    image: flowerImg,
    icon: Leaf,
  },
  {
    id: 'greenhouse-flowers' as ProductCategory,
    name: 'Greenhouse',
    description: 'Quality affordable buds',
    image: flowerImg,
    icon: Home,
  },
  {
    id: 'tunnel-flowers' as ProductCategory,
    name: 'Tunnel',
    description: 'Controlled environment',
    image: flowerImg,
    icon: Layers,
  },
  {
    id: 'vapes' as ProductCategory,
    name: 'Vapes',
    description: 'Premium cartridges',
    image: concentratesImg,
    icon: Wind,
  },
  {
    id: 'edibles' as ProductCategory,
    name: 'Edibles',
    description: 'Drinks & treats',
    image: ediblesImg,
    icon: Cookie,
  },
  {
    id: 'extracts' as ProductCategory,
    name: 'Extracts',
    description: 'Potent concentrates',
    image: concentratesImg,
    icon: Droplets,
  },
  {
    id: 'pre-rolls' as ProductCategory,
    name: 'Pre-Rolls',
    description: 'Ready to enjoy',
    image: prerollsImg,
    icon: Cigarette,
  },
  {
    id: 'accessories' as ProductCategory,
    name: 'Accessories',
    description: 'Papers, wraps & more',
    image: prerollsImg,
    icon: ShoppingBag,
  },
];

export function CategoryShowcase() {
  return (
    <section className="py-20 md:py-28 relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/10 to-background" />
      
      <div className="container px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <span className="text-primary text-sm font-medium tracking-widest uppercase mb-4 block">
            Our Collection
          </span>
          <h2 className="text-4xl md:text-6xl font-bold mb-4">Shop by Category</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Explore our curated collection of premium cannabis products
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 md:gap-4">
          {categories.map((category, index) => (
            <motion.div
              key={category.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
            >
              <Link
                to={`/shop?category=${category.id}`}
                className="group block relative aspect-[3/4] rounded-2xl overflow-hidden border border-border/50 hover:border-primary/40 transition-all duration-500"
              >
                {/* Background Image */}
                <div 
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                  style={{ backgroundImage: `url(${category.image})` }}
                />
                
                {/* Dark overlay for readability */}
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-background/40" />
                
                {/* Icon */}
                <div className="absolute top-3 right-3">
                  <div className="w-8 h-8 md:w-10 md:h-10 rounded-xl bg-primary/20 backdrop-blur-sm flex items-center justify-center border border-primary/30">
                    <category.icon className="w-4 h-4 md:w-5 md:h-5 text-primary" />
                  </div>
                </div>
                
                {/* Content */}
                <div className="absolute inset-0 p-4 flex flex-col justify-end">
                  <div className="transform transition-transform duration-300 group-hover:-translate-y-2">
                    <span className="text-xs font-medium text-primary/80 mb-1 block tracking-wide">
                      {getCategoryCount(category.id)} Products
                    </span>
                    <h3 className="text-lg md:text-xl font-bold mb-1 text-foreground">
                      {category.name}
                    </h3>
                    <p className="text-muted-foreground text-xs mb-2 line-clamp-1">
                      {category.description}
                    </p>
                    <span className="inline-flex items-center gap-2 text-xs font-medium text-primary opacity-0 group-hover:opacity-100 transition-all duration-300">
                      Explore
                      <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </div>
                
                {/* Glow effect on hover */}
                <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" 
                  style={{ boxShadow: 'inset 0 0 30px hsl(142 70% 45% / 0.15)' }} 
                />
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
