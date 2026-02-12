import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import dankLogo from '@/assets/dank-logo.jpg';

const AGE_VERIFIED_KEY = 'dank_age_verified';

export function AgeVerification() {
  const [showModal, setShowModal] = useState(false);
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    // Check if user has already verified their age
    const isVerified = localStorage.getItem(AGE_VERIFIED_KEY);
    if (!isVerified) {
      setShowModal(true);
      // Prevent scrolling when modal is open
      document.body.style.overflow = 'hidden';
    }
  }, []);

  const handleVerify = () => {
    localStorage.setItem(AGE_VERIFIED_KEY, 'true');
    setIsExiting(true);
    setTimeout(() => {
      setShowModal(false);
      document.body.style.overflow = 'unset';
    }, 300);
  };

  const handleDecline = () => {
    // Redirect away from the site
    window.location.href = 'https://www.google.com';
  };

  if (!showModal) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: isExiting ? 0 : 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      >
        {/* Backdrop */}
        <div className="absolute inset-0 bg-background/95 backdrop-blur-xl" />
        
        {/* Modal */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ 
            opacity: isExiting ? 0 : 1, 
            scale: isExiting ? 0.9 : 1, 
            y: isExiting ? 20 : 0 
          }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="relative w-full max-w-md"
        >
          <div className="relative p-8 rounded-3xl bg-card border border-border shadow-2xl">
            {/* Glow effect */}
            <div className="absolute -inset-px rounded-3xl bg-gradient-to-b from-primary/20 to-transparent opacity-50 blur-xl" />
            
            <div className="relative text-center">
              {/* Logo */}
              <div className="mb-6 flex justify-center">
                <img 
                  src={dankLogo} 
                  alt="Dank Connections" 
                  className="w-24 h-24 object-contain invert drop-shadow-lg"
                />
              </div>
              
              {/* Shield icon */}
              <div className="w-16 h-16 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center mx-auto mb-6">
                <Shield className="w-8 h-8 text-primary" />
              </div>
              
              {/* Title */}
              <h2 className="text-2xl md:text-3xl font-bold mb-3">
                Age Verification Required
              </h2>
              
              {/* Description */}
              <p className="text-muted-foreground mb-8 leading-relaxed">
                You must be <span className="text-foreground font-semibold">18 years or older</span> to enter this website. 
                By clicking "I am 18+" you confirm that you are of legal age.
              </p>
              
              {/* Buttons */}
              <div className="flex flex-col gap-3">
                <Button 
                  onClick={handleVerify}
                  size="lg"
                  className="w-full h-14 text-lg font-semibold btn-glow"
                >
                  I am 18 or older
                </Button>
                
                <Button 
                  onClick={handleDecline}
                  variant="ghost"
                  size="lg"
                  className="w-full h-12 text-muted-foreground hover:text-foreground"
                >
                  I am under 18
                </Button>
              </div>
              
              {/* Warning */}
              <div className="mt-6 p-4 rounded-xl bg-destructive/10 border border-destructive/20">
                <div className="flex items-start gap-3 text-left">
                  <AlertCircle className="w-5 h-5 text-destructive flex-shrink-0 mt-0.5" />
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    This website contains products intended for adults only. 
                    It is illegal to purchase cannabis products if you are under 18 years of age.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
