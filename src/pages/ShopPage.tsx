import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { ProductCard } from '@/components/ProductCard';
import { products } from '@/data/products';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

type SortOption = 'price-low' | 'price-high' | 'name';

type CategoryType =
  | 'aaa-flowers'
  | 'a-plus-flowers'
  | 'greenhouse-flowers'
  | 'tunnel-flowers'
  | 'vapes'
  | 'pre-rolls'
  | 'all';

const categoryConfig: { id: CategoryType; label: string; icon: string }[] = [
  { id: 'all', label: 'All Products', icon: '🛒' },
  { id: 'aaa-flowers', label: 'AAA Flower', icon: '💎' },
  { id: 'a-plus-flowers', label: 'A+ Flower', icon: '🌟' },
  { id: 'greenhouse-flowers', label: 'Greenhouse', icon: '🌿' },
  { id: 'tunnel-flowers', label: 'Tunnel', icon: '🌸' },
  { id: 'vapes', label: 'Vapes', icon: '💨' },
  { id: 'pre-rolls', label: 'Pre-Rolls', icon: '🚬' },
];

export default function ShopPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = (searchParams.get('category') as CategoryType) || 'all';

  const [activeCategory, setActiveCategory] =
    useState<CategoryType>(initialCategory);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('price-low');

  useEffect(() => {
    const params = new URLSearchParams(searchParams);
    if (activeCategory === 'all') {
      params.delete('category');
    } else {
      params.set('category', activeCategory);
    }
    setSearchParams(params);
  }, [activeCategory, setSearchParams]);

  // Filter
  let filteredProducts = products.filter((product) => {
    const matchesCategory =
      activeCategory === 'all' || product.category === activeCategory;

    const matchesSearch =
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  // Sort (NO featured logic anymore)
  filteredProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case 'price-low':
        return a.price - b.price;
      case 'price-high':
        return b.price - a.price;
      case 'name':
        return a.name.localeCompare(b.name);
      default:
        return 0;
    }
  });

  return (
    <div className="min-h-screen py-8">
      <div className="container px-4">
        {/* Header */}
        <h1 className="text-3xl md:text-4xl font-bold mb-2">Shop</h1>
        <p className="text-muted-foreground mb-6">
          Browse our premium selection
        </p>

        {/* Search + Sort */}
        <div className="flex flex-col lg:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 h-12"
            />
          </div>

          <Select value={sortBy} onValueChange={(v) => setSortBy(v as SortOption)}>
            <SelectTrigger className="w-[180px] h-12">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="price-low">Price: Low to High</SelectItem>
              <SelectItem value="price-high">Price: High to Low</SelectItem>
              <SelectItem value="name">Name A-Z</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Category Tabs */}
        <div className="flex gap-2 overflow-x-auto pb-4 mb-6">
          {categoryConfig.map((category) => (
            <Button
              key={category.id}
              variant={activeCategory === category.id ? 'default' : 'secondary'}
              onClick={() => setActiveCategory(category.id)}
            >
              {category.icon} {category.label}
            </Button>
          ))}
        </div>

        {/* Count */}
        <p className="text-sm text-muted-foreground mb-6">
          Showing {filteredProducts.length} products
        </p>

        {/* Products Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory + sortBy + searchQuery}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6"
          >
            {filteredProducts.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Empty State */}
        {filteredProducts.length === 0 && (
          <div className="text-center py-16">
            <p className="text-muted-foreground text-lg mb-4">
              No products found
            </p>
            <Button
              variant="outline"
              onClick={() => {
                setActiveCategory('all');
                setSearchQuery('');
              }}
            >
              Clear Filters
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
