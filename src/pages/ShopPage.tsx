import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, SlidersHorizontal, ChevronDown, ChevronUp } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { ProductCard } from '@/components/ProductCard';
import { products, ProductCategory } from '@/data/products';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

type SortOption = 'featured' | 'price-low' | 'price-high' | 'name';

// Category definitions with display names
const categoryConfig: { id: ProductCategory | 'all'; label: string; icon: string }[] = [
  { id: 'all', label: 'All Products', icon: '🛒' },
  { id: 'a-plus-flowers', label: 'A+ Flowers', icon: '🌟' },
  { id: 'boutique-flowers', label: 'Boutique Flowers', icon: '💎' },
  { id: 'greenhouse-flowers', label: 'Greenhouse Flowers', icon: '🌿' },
  { id: 'tunnel-flowers', label: 'Tunnel Flowers', icon: '🌸' },
  { id: 'vapes', label: 'Vapes', icon: '💨' },
  { id: 'edibles', label: 'Edibles', icon: '🍬' },
  { id: 'extracts', label: 'Extracts', icon: '💧' },
  { id: 'pre-rolls', label: 'Pre-Rolls', icon: '🚬' },
  { id: 'accessories', label: 'Accessories', icon: '🛍️' },
];

// Group products by category with subcategory organization
const groupProductsByCategory = (productsList: typeof products) => {
  const grouped: Record<string, { subcategory: string; products: typeof products }[]> = {};
  
  productsList.forEach(product => {
    if (!grouped[product.category]) {
      grouped[product.category] = [];
    }
    
    const subcategory = product.subcategory || 'Other';
    const existingGroup = grouped[product.category].find(g => g.subcategory === subcategory);
    
    if (existingGroup) {
      existingGroup.products.push(product);
    } else {
      grouped[product.category].push({ subcategory, products: [product] });
    }
  });
  
  return grouped;
};

// Get category display name
const getCategoryDisplayName = (categoryId: ProductCategory): string => {
  const config = categoryConfig.find(c => c.id === categoryId);
  return config?.label || categoryId;
};

export default function ShopPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = (searchParams.get('category') as ProductCategory | 'all') || 'all';
  
  const [activeCategory, setActiveCategory] = useState<ProductCategory | 'all'>(initialCategory);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [expandedCategories, setExpandedCategories] = useState<Set<string>>(new Set());

  // Update URL when category changes
  useEffect(() => {
    if (activeCategory === 'all') {
      searchParams.delete('category');
    } else {
      searchParams.set('category', activeCategory);
    }
    setSearchParams(searchParams);
  }, [activeCategory, searchParams, setSearchParams]);

  // Filter products
  let filteredProducts = products.filter((product) => {
    const matchesCategory = activeCategory === 'all' || product.category === activeCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Sort products
  filteredProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case 'price-low':
        return a.price - b.price;
      case 'price-high':
        return b.price - a.price;
      case 'name':
        return a.name.localeCompare(b.name);
      case 'featured':
      default:
        return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
    }
  });

  const groupedProducts = groupProductsByCategory(filteredProducts);
  
  const toggleCategory = (categoryId: string) => {
    setExpandedCategories(prev => {
      const newSet = new Set(prev);
      if (newSet.has(categoryId)) {
        newSet.delete(categoryId);
      } else {
        newSet.add(categoryId);
      }
      return newSet;
    });
  };

  // Category order for display
  const categoryOrder: ProductCategory[] = [
    'a-plus-flowers',
    'boutique-flowers',
    'greenhouse-flowers',
    'tunnel-flowers',
    'vapes',
    'edibles',
    'extracts',
    'pre-rolls',
    'accessories',
  ];

  return (
    <div className="min-h-screen py-8">
      <div className="container px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl md:text-4xl font-bold mb-2">Shop</h1>
          <p className="text-muted-foreground">
            Browse our premium selection of cannabis products
          </p>
        </motion.div>

        {/* Filters Bar */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="flex flex-col lg:flex-row gap-4 mb-8"
        >
          {/* Search */}
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 h-12 bg-secondary/50 border-border"
            />
          </div>

          {/* Sort */}
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="w-5 h-5 text-muted-foreground" />
            <Select value={sortBy} onValueChange={(v) => setSortBy(v as SortOption)}>
              <SelectTrigger className="w-[180px] h-12 bg-secondary/50">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="featured">Featured</SelectItem>
                <SelectItem value="price-low">Price: Low to High</SelectItem>
                <SelectItem value="price-high">Price: High to Low</SelectItem>
                <SelectItem value="name">Name: A to Z</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </motion.div>

        {/* Category Tabs */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="flex gap-2 overflow-x-auto pb-4 mb-6 scrollbar-hide"
        >
          {categoryConfig.map((category) => (
            <Button
              key={category.id}
              variant={activeCategory === category.id ? 'default' : 'secondary'}
              onClick={() => setActiveCategory(category.id)}
              className="whitespace-nowrap"
            >
              <span className="mr-2">{category.icon}</span>
              {category.label}
            </Button>
          ))}
        </motion.div>

        {/* Products Count */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-sm text-muted-foreground mb-6"
        >
          Showing {filteredProducts.length} product{filteredProducts.length !== 1 ? 's' : ''}
        </motion.p>

        {/* Products by Category */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory + sortBy + searchQuery}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-8"
          >
            {activeCategory === 'all' ? (
              // Show all categories with headers
              categoryOrder.map((categoryId) => {
                const categoryProducts = groupedProducts[categoryId];
                if (!categoryProducts || categoryProducts.length === 0) return null;
                
                const allCategoryProducts = categoryProducts.flatMap(g => g.products);
                const isExpanded = !expandedCategories.has(categoryId);
                const displayProducts = isExpanded ? allCategoryProducts : allCategoryProducts.slice(0, 4);
                
                return (
                  <div key={categoryId} className="space-y-4">
                    <div className="flex items-center justify-between border-b border-border pb-2">
                      <h2 className="text-xl md:text-2xl font-bold text-primary">
                        {getCategoryDisplayName(categoryId)}
                      </h2>
                      {allCategoryProducts.length > 4 && (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => toggleCategory(categoryId)}
                          className="text-muted-foreground hover:text-foreground"
                        >
                          {isExpanded ? (
                            <>
                              Show Less <ChevronUp className="ml-1 w-4 h-4" />
                            </>
                          ) : (
                            <>
                              Show All ({allCategoryProducts.length}) <ChevronDown className="ml-1 w-4 h-4" />
                            </>
                          )}
                        </Button>
                      )}
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
                      {displayProducts.map((product, index) => (
                        <ProductCard key={product.id} product={product} index={index} />
                      ))}
                    </div>
                  </div>
                );
              })
            ) : (
              // Show single category with subcategory groups if present
              <div className="space-y-6">
                {groupedProducts[activeCategory]?.map((group, groupIndex) => (
                  <div key={group.subcategory} className="space-y-4">
                    {groupedProducts[activeCategory].length > 1 && (
                      <h3 className="text-lg font-semibold text-muted-foreground border-b border-border/50 pb-2">
                        {group.subcategory}
                      </h3>
                    )}
                    <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
                      {group.products.map((product, index) => (
                        <ProductCard 
                          key={product.id} 
                          product={product} 
                          index={groupIndex * 10 + index} 
                        />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Empty State */}
        {filteredProducts.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
          >
            <p className="text-muted-foreground text-lg mb-4">
              No products found matching your criteria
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
          </motion.div>
        )}
      </div>
    </div>
  );
}
