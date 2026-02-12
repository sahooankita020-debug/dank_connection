import { motion } from 'framer-motion';
import { useParams, Link } from 'react-router-dom';
import { Check, MessageCircle, Home, Package } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function OrderConfirmationPage() {
  const { orderId } = useParams<{ orderId: string }>();

  const whatsappMessage = encodeURIComponent(
    `Hi! I just placed order ${orderId}. Can you confirm the delivery time?`
  );
  const whatsappUrl = `https://wa.me/27000000000?text=${whatsappMessage}`;

  return (
    <div className="min-h-screen flex items-center justify-center py-12">
      <div className="container px-4 max-w-lg text-center">
        {/* Success Animation */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 200, damping: 15 }}
          className="w-24 h-24 mx-auto mb-8 rounded-full bg-primary/20 flex items-center justify-center"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring', stiffness: 300 }}
            className="w-16 h-16 rounded-full bg-primary flex items-center justify-center"
          >
            <Check className="w-8 h-8 text-primary-foreground" strokeWidth={3} />
          </motion.div>
        </motion.div>

        {/* Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <h1 className="text-3xl font-bold mb-2">Order Confirmed!</h1>
          <p className="text-muted-foreground mb-8">
            Thank you for your order. We're preparing it now.
          </p>
        </motion.div>

        {/* Order Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="glass-card p-6 mb-8"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <Package className="w-5 h-5 text-primary" />
            <p className="text-sm text-muted-foreground">Order Number</p>
          </div>
          <p className="text-2xl font-bold font-mono tracking-wider mb-4">
            {orderId}
          </p>
          <div className="h-px bg-border my-4" />
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Status</span>
              <span className="text-primary font-medium">Processing</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Estimated Delivery</span>
              <span className="font-medium">30-60 minutes</span>
            </div>
          </div>
        </motion.div>

        {/* Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="space-y-4"
        >
          <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
            <Button className="w-full h-14 text-lg font-semibold bg-[#25D366] hover:bg-[#20BD5A]">
              <MessageCircle className="w-5 h-5 mr-2" fill="white" />
              Track on WhatsApp
            </Button>
          </a>
          
          <Link to="/">
            <Button variant="outline" className="w-full h-12">
              <Home className="w-4 h-4 mr-2" />
              Return to Home
            </Button>
          </Link>
        </motion.div>

        {/* Footer Note */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="text-sm text-muted-foreground mt-8"
        >
          Questions? Contact us on WhatsApp for 24/7 support
        </motion.p>
      </div>
    </div>
  );
}
