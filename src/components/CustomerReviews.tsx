import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';

const reviews = [
  {
    id: 1,
    name: 'Michael T.',
    location: 'Johannesburg',
    rating: 5,
    text: 'Best quality I\'ve found in SA. The OG Kush is absolutely fire! Delivery was quick and discreet. Will definitely be ordering again.',
    date: '2 weeks ago',
  },
  {
    id: 2,
    name: 'Sarah M.',
    location: 'Cape Town',
    rating: 5,
    text: 'Amazing service from start to finish. The edibles are perfectly dosed and the customer support is always helpful. Highly recommend!',
    date: '1 month ago',
  },
  {
    id: 3,
    name: 'David K.',
    location: 'Durban',
    rating: 5,
    text: 'Finally found a reliable source. The concentrates are top-tier quality. Fast delivery and great communication throughout.',
    date: '3 weeks ago',
  },
  {
    id: 4,
    name: 'Lisa R.',
    location: 'Pretoria',
    rating: 5,
    text: 'The Purple Haze is incredible - smooth, flavorful, and potent. Best cannabis delivery service in South Africa hands down.',
    date: '1 week ago',
  },
  {
    id: 5,
    name: 'James P.',
    location: 'Sandton',
    rating: 5,
    text: 'Premium products at fair prices. The pre-rolls are perfectly rolled and burn evenly. Customer for life!',
    date: '2 days ago',
  },
];

export function CustomerReviews() {
  return (
    <section className="py-20 md:py-28 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-card/30 to-background" />
      
      <div className="container px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <span className="text-primary text-sm font-medium tracking-widest uppercase mb-4 block">
            Testimonials
          </span>
          <h2 className="text-4xl md:text-6xl font-bold mb-4">
            What Our Customers Say
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Join thousands of satisfied customers who trust Dank Connections
          </p>
        </motion.div>

        <Carousel
          opts={{
            align: 'start',
            loop: true,
          }}
          className="w-full max-w-6xl mx-auto"
        >
          <CarouselContent className="-ml-4">
            {reviews.map((review, index) => (
              <CarouselItem key={review.id} className="pl-4 basis-full md:basis-1/2 lg:basis-1/3">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="h-full"
                >
                  <div className="h-full p-6 rounded-2xl bg-card/50 border border-border/50 backdrop-blur-sm flex flex-col">
                    {/* Quote icon */}
                    <Quote className="w-8 h-8 text-primary/30 mb-4" />
                    
                    {/* Rating */}
                    <div className="flex gap-1 mb-4">
                      {[...Array(review.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                      ))}
                    </div>
                    
                    {/* Review text */}
                    <p className="text-muted-foreground text-sm leading-relaxed flex-grow mb-6">
                      "{review.text}"
                    </p>
                    
                    {/* Reviewer info */}
                    <div className="flex items-center justify-between pt-4 border-t border-border/50">
                      <div>
                        <p className="font-semibold text-foreground">{review.name}</p>
                        <p className="text-xs text-muted-foreground">{review.location}</p>
                      </div>
                      <span className="text-xs text-muted-foreground">{review.date}</span>
                    </div>
                  </div>
                </motion.div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="hidden md:flex -left-4 bg-secondary border-border" />
          <CarouselNext className="hidden md:flex -right-4 bg-secondary border-border" />
        </Carousel>

        {/* Trust badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 flex flex-wrap items-center justify-center gap-8 text-muted-foreground"
        >
          <div className="flex items-center gap-2">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-primary text-primary" />
              ))}
            </div>
            <span className="text-sm font-medium">5.0 Average Rating</span>
          </div>
          <div className="h-4 w-px bg-border hidden sm:block" />
          <span className="text-sm">1,000+ Happy Customers</span>
          <div className="h-4 w-px bg-border hidden sm:block" />
          <span className="text-sm">Verified Reviews</span>
        </motion.div>
      </div>
    </section>
  );
}
