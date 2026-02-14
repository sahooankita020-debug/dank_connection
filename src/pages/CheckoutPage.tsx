import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

interface CheckoutForm {
  name: string;
  phone: string;
  address: string;
  notes: string;
}

export default function CheckoutPage() {
  const navigate = useNavigate();
  const { state, subtotal, deliveryFee, total, clearCart } = useCart();

  const [form, setForm] = useState<CheckoutForm>({
    name: '',
    phone: '',
    address: '',
    notes: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const updateForm = (field: keyof CheckoutForm, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    setIsSubmitting(true);

    const orderDetails = `
🛒 *New Order - Dank Connections*

👤 Name: ${form.name}
📞 Phone: ${form.phone}
📍 Address: ${form.address}

📝 Notes: ${form.notes}

🛍️ Items:
${state.items
  .map(
    (item) =>
      `• ${item.product.name} (${item.selectedWeight || ''}) x${item.quantity} - R${item.pricePerUnit * item.quantity}`
  )
  .join('\n')}

💰 Total: R${total}
`;

    const whatsappNumber = "27826141913"; // without +
    const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
      orderDetails
    )}`;

    window.open(whatsappURL, "_blank");

    clearCart();
    setIsSubmitting(false);
  };

  if (state.items.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <h1 className="text-2xl font-bold">Your cart is empty</h1>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8">
      <div className="container px-4 max-w-3xl">

        <motion.button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          Back
        </motion.button>

        <h1 className="text-3xl font-bold mb-8">Checkout</h1>

        <form onSubmit={handleSubmit} className="space-y-6">

          <div>
            <Label>Name</Label>
            <Input
              value={form.name}
              onChange={(e) => updateForm('name', e.target.value)}
              required
            />
          </div>

          <div>
            <Label>Phone</Label>
            <Input
              value={form.phone}
              onChange={(e) => updateForm('phone', e.target.value)}
              required
            />
          </div>

          <div>
            <Label>Address</Label>
            <Textarea
              value={form.address}
              onChange={(e) => updateForm('address', e.target.value)}
              required
            />
          </div>

          <div>
            <Label>Notes (Optional)</Label>
            <Input
              value={form.notes}
              onChange={(e) => updateForm('notes', e.target.value)}
            />
          </div>

          <div className="border-t pt-4">
            <p>Subtotal: R{subtotal}</p>
            <p>Delivery: {deliveryFee === 0 ? 'FREE' : `R${deliveryFee}`}</p>
            <p className="font-bold text-lg">Total: R{total}</p>
          </div>

          <Button
            type="submit"
            disabled={isSubmitting}
            className="w-full h-12"
          >
            Place Order via WhatsApp
          </Button>

        </form>
      </div>
    </div>
  );
}
