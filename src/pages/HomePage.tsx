import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Truck, Shield, Clock, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ProductCard } from '@/components/ProductCard';
import { CategoryShowcase } from '@/components/CategoryShowcase';
import { CustomerReviews } from '@/components/CustomerReviews';
import { SupportModal } from '@/components/SupportModal';
import { getFeaturedProducts, getOnSaleProducts } from '@/data/products';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';

// Import assets
import dankLogo from '@/assets/dank-logo.jpg';
import heroBg from '@/assets/hero-bg.jpg';

const featuredProducts = getFeaturedProducts();
const saleProducts = getOnSaleProducts();

const trustIndicators = [
  { icon: Truck, text: 'Fast Delivery', description: 'Same-day in most areas', action: null },
  { icon: Shield, text: 'Premium Quality', description: 'Lab-tested products', action: null },
  { icon: Clock, text: '24/7 Support', description: 'Always here for you', action: 'support' },
];

export default function HomePage() {
  const [supportOpen, setSupportOpen] = useState(false);

  return (
    <div className="min-h-screen">
      <SupportModal isOpen={supportOpen} onClose={() => setSupportOpen(false)} />
      {/* Hero Section */}
      <section className="relative min-h-[100vh] flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${heroBg})` }}
        />
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/50 to-background" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/80 via-transparent to-background/80" />
        
        {/* Floating Smoke Particles */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {/* Large slow-moving smoke clouds */}
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={`smoke-${i}`}
              className="absolute rounded-full blur-3xl"
              style={{
                width: `${200 + Math.random() * 300}px`,
                height: `${200 + Math.random() * 300}px`,
                background: `radial-gradient(circle, hsl(142 70% 45% / ${0.03 + Math.random() * 0.04}) 0%, transparent 70%)`,
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                x: [0, 50, -30, 0],
                y: [0, -40, 20, 0],
                scale: [1, 1.2, 0.9, 1],
                opacity: [0.3, 0.6, 0.4, 0.3],
              }}
              transition={{
                duration: 15 + Math.random() * 10,
                repeat: Infinity,
                ease: "easeInOut",
                delay: i * 2,
              }}
            />
          ))}

          {/* Medium floating particles */}
          {[...Array(15)].map((_, i) => (
            <motion.div
              key={`particle-${i}`}
              className="absolute w-2 h-2 rounded-full"
              style={{
                background: `radial-gradient(circle, hsl(142 70% 45% / 0.6) 0%, transparent 70%)`,
                left: `${Math.random() * 100}%`,
                boxShadow: '0 0 10px hsl(142 70% 45% / 0.3)',
              }}
              initial={{ 
                y: '110vh',
                opacity: 0,
              }}
              animate={{ 
                y: '-10vh',
                opacity: [0, 0.8, 0.8, 0],
              }}
              transition={{
                duration: 12 + Math.random() * 8,
                repeat: Infinity,
                delay: Math.random() * 15,
                ease: "linear",
              }}
            />
          ))}

          {/* Small sparkle particles */}
          {[...Array(25)].map((_, i) => (
            <motion.div
              key={`sparkle-${i}`}
              className="absolute w-1 h-1 bg-primary/40 rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                boxShadow: '0 0 6px hsl(142 70% 45% / 0.5)',
              }}
              initial={{ 
                y: '100%',
                opacity: 0,
                scale: 0,
              }}
              animate={{ 
                y: '-20%',
                opacity: [0, 1, 1, 0],
                scale: [0, 1, 1, 0],
              }}
              transition={{
                duration: 8 + Math.random() * 6,
                repeat: Infinity,
                delay: Math.random() * 12,
              }}
            />
          ))}

          {/* Horizontal drifting smoke wisps */}
          {[...Array(4)].map((_, i) => (
            <motion.div
              key={`wisp-${i}`}
              className="absolute h-32 blur-2xl opacity-20"
              style={{
                width: `${300 + Math.random() * 200}px`,
                background: `linear-gradient(90deg, transparent, hsl(142 70% 45% / 0.15), transparent)`,
                top: `${20 + i * 20}%`,
              }}
              initial={{ x: '-100%' }}
              animate={{ x: '200%' }}
              transition={{
                duration: 20 + Math.random() * 10,
                repeat: Infinity,
                delay: i * 5,
                ease: "linear",
              }}
            />
          ))}
        </div>
        
        {/* Content */}
        <div className="container relative z-10 px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto"
          >
            
            {/* Tagline */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="mb-4"
            >
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium">
                <Sparkles className="w-4 h-4" />
                Premium Cannabis Delivery
              </span>
            </motion.div>
            
            <motion.h1 
              className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <span className="text-foreground">Quality You Can </span>
              <span className="text-gradient">Trust</span>
            </motion.h1>
            
            <motion.p 
              className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              South Africa's premier cannabis delivery service. Lab-tested products, discreet packaging, and lightning-fast delivery to your door.
            </motion.p>
            
            {/* CTA Buttons */}
            <motion.div 
              className="flex flex-col sm:flex-row gap-4 justify-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
            >
              <Link to="/shop">
                <Button 
                  size="lg" 
                  className="h-14 px-10 text-lg font-semibold btn-glow animate-pulse-glow"
                >
                  Order Now
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Link to="/shop">
                <Button 
                  variant="outline" 
                  size="lg"
                  className="h-14 px-10 text-lg font-semibold border-primary/30 hover:bg-primary/10 backdrop-blur-sm"
                >
                  Browse Menu
                </Button>
              </Link>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 }}
              className="mt-16 grid grid-cols-3 gap-8 max-w-xl mx-auto"
            >
              {[
                { value: '20+', label: 'Premium Strains' },
                { value: '24/7', label: 'Support' },
                { value: '1HR', label: 'Delivery' },
              ].map((stat, i) => (
                <div key={i} className="text-center">
                  <div className="text-3xl md:text-4xl font-bold text-primary">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <div className="w-6 h-10 border-2 border-muted-foreground/30 rounded-full flex justify-center pt-2">
            <div className="w-1 h-2 bg-primary rounded-full" />
          </div>
        </motion.div>
      </section>

      {/* Daily Deals Banner */}
      {saleProducts.length > 0 && (
        <section className="py-6 bg-gradient-to-r from-primary/10 via-primary/5 to-primary/10 border-y border-primary/20">
          <div className="container px-4">
            <motion.div 
              className="flex items-center justify-center gap-4 text-center pulse-subtle"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
            >
              <span className="text-2xl">🔥</span>
              <p className="text-lg font-medium">
                <span className="text-primary font-bold">Daily Deals</span>
                {' '}— Save up to 20% on select strains
              </p>
              <Link to="/shop" className="text-primary hover:underline font-semibold">
                Shop Now →
              </Link>
            </motion.div>
          </div>
        </section>
      )}

      {/* Featured Strains */}
      <section className="py-16 md:py-24">
        <div className="container px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-10 text-center"
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Featured Strains</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Hand-picked premium products curated for the ultimate experience
            </p>
          </motion.div>

          <Carousel
            opts={{
              align: 'start',
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent className="-ml-4">
              {featuredProducts.map((product, index) => (
                <CarouselItem key={product.id} className="pl-4 basis-full sm:basis-1/2 lg:basis-1/3 xl:basis-1/4">
                  <ProductCard product={product} index={index} />
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="hidden md:flex -left-4 bg-secondary border-border" />
            <CarouselNext className="hidden md:flex -right-4 bg-secondary border-border" />
          </Carousel>

          <motion.div 
            className="text-center mt-12"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <Link to="/shop">
              <Button size="lg" className="h-12 px-8">
                View All Products
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Customer Reviews */}
      <CustomerReviews />

      {/* Categories Showcase */}
      <CategoryShowcase />

      {/* Trust Indicators */}
      <section className="py-16 bg-gradient-to-b from-secondary/30 to-transparent">
        <div className="container px-4">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-2xl md:text-3xl font-bold text-center mb-12"
          >
            Why Choose <span className="text-primary">Dank Connections</span>?
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {trustIndicators.map((item, index) => {
              const content = (
                <>
                  <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="relative">
                    <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                      <item.icon className="w-8 h-8 text-primary" />
                    </div>
                    <h3 className="font-bold text-xl mb-2">{item.text}</h3>
                    <p className="text-muted-foreground">{item.description}</p>
                    {item.action === 'support' && (
                      <span className="text-primary text-sm mt-2 block opacity-0 group-hover:opacity-100 transition-opacity">
                        Click to contact →
                      </span>
                    )}
                  </div>
                </>
              );

              return (
                <motion.div
                  key={item.text}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  onClick={item.action === 'support' ? () => setSupportOpen(true) : undefined}
                  className={`group relative p-8 rounded-3xl bg-card/50 border border-border hover:border-primary/30 transition-all duration-300 ${item.action ? 'cursor-pointer' : ''}`}
                >
                  {content}
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-primary/5 to-primary/10" />
        <div className="container px-4 relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-2xl mx-auto"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Experience Premium?
            </h2>
            <p className="text-muted-foreground text-lg mb-8">
              Join thousands of satisfied customers who trust Dank Connections for their cannabis needs.
            </p>
            <Link to="/shop">
              <Button size="lg" className="h-14 px-12 text-lg font-semibold btn-glow">
                Shop Now
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-border">
        <div className="container px-4 text-center">
          <img 
            src={dankLogo} 
            alt="Dank Connections" 
            className="w-20 h-20 mx-auto object-contain mb-4 invert opacity-70"
          />
          
          {/* Social Links */}
          <div className="flex items-center justify-center gap-4 mb-6">
            <a
              href="https://www.instagram.com/dank.connectionsza"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-600 via-pink-500 to-orange-400 flex items-center justify-center text-white hover:scale-110 transition-transform"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
              </svg>
            </a>
            <a
              href="https://wa.me/27000000000"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-[#25D366] flex items-center justify-center text-white hover:scale-110 transition-transform"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
            </a>
          </div>
          
          <p className="text-muted-foreground text-sm mb-4">
            Premium Cannabis Delivery • South Africa
          </p>
          <p className="text-xs text-muted-foreground">
            © 2024 Dank Connections. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
