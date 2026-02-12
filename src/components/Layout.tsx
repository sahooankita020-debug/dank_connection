import { ReactNode } from 'react';
import { Header } from './Header';
import { CartDrawer } from './CartDrawer';
import { WhatsAppButton } from './WhatsAppButton';

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-16">
        {children}
      </main>
      <CartDrawer />
      <WhatsAppButton />
    </div>
  );
}
