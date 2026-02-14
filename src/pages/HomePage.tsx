import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Truck, Shield, Clock, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ProductCard } from '@/components/ProductCard';
import { CategoryShowcase } from '@/components/CategoryShowcase';
import { CustomerReviews } from '@/components/CustomerReviews';
import { SupportModal } from '@/components/SupportModal';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { products } from '@/data/products';

// Assets
import dankLogo from '@/assets/dank-logo.jpg';
import heroBg from '@/assets/hero-bg.jpg';

const trustIndicators = [
  { icon: Truck, text: 'Fast Delivery', description: 'Same-day in most areas', action: null },
  { icon: Shield, text: 'Premium Quality', description: 'Lab-tested products', action: null },
  { icon: Clock, text: '24/7 Support', description: 'Always here for you', action: 'support' },
];

export default function HomePage() {
  const [supportOpen, setSupportOpen] = useState(false);

const featuredProducts = products.slice(0, 4);

  return (
    <div className="min-h-screen">
      <SupportModal isOpen={supportOpen} onClose={() => setSupportOpen(false)} />

      {/* Hero Section */}
      <section className="relative min-h-[100vh] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${heroBg})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/50 to-background" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/80 via-transparent to-background/80" />

        <div className="container relative z-10 px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="mb-4"
            >
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium">
                <Sparkles className="w-4 h-4" />
                Premium Cannabis Delivery
              </span>
            </motion.div>

            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Quality You Can <span className="text-primary">Trust</span>
            </h1>

            <p className="text-lg text-muted-foreground mb-10 max-w-2xl mx-auto">
              South Africa's premium cannabis delivery service.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/shop">
                <Button size="lg">
                  Order Now
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Link to="/shop">
                <Button variant="outline" size="lg">
                  Browse Menu
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured Section */}
      <section className="py-16">
        <div className="container px-4">
          <h2 className="text-3xl font-bold text-center mb-8">Featured Strains</h2>

          <Carousel opts={{ align: 'start', loop: true }}>
            <CarouselContent className="-ml-4">
              {featuredProducts.map((product, index) => (
                <CarouselItem
                  key={product.id}
                  className="pl-4 basis-full sm:basis-1/2 lg:basis-1/3 xl:basis-1/4"
                >
                  <ProductCard product={product} index={index} />
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="hidden md:flex -left-4" />
            <CarouselNext className="hidden md:flex -right-4" />
          </Carousel>
        </div>
      </section>

      <CustomerReviews />
      <CategoryShowcase />

      {/* Trust Section */}
      <section className="py-16 bg-secondary/20">
        <div className="container px-4 grid md:grid-cols-3 gap-6">
          {trustIndicators.map((item, index) => (
            <div
              key={index}
              onClick={item.action === 'support' ? () => setSupportOpen(true) : undefined}
              className="p-8 rounded-xl bg-card border border-border hover:border-primary transition cursor-pointer"
            >
              <item.icon className="w-8 h-8 text-primary mb-4" />
              <h3 className="font-bold text-lg mb-2">{item.text}</h3>
              <p className="text-muted-foreground">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-border text-center">
        <img
          src={dankLogo}
          alt="Dank Connections"
          className="w-20 h-20 mx-auto object-contain mb-4"
        />
        <p className="text-muted-foreground text-sm">
          Premium Cannabis Delivery • South Africa
        </p>
        <p className="text-xs text-muted-foreground mt-2">
          © 2024 Dank Connections. All rights reserved.
        </p>
      </footer>
    </div>
  );
}
