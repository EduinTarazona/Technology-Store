import { loadStripe } from '@stripe/stripe-js';

// Configuración de Stripe
const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLIC_KEY || 'pk_test_TYooMQauvdEDq54NiTphI7jx');

export default stripePromise;

// Mock para desarrollo - En producción usar Stripe real
export const mockStripeCheckout = async (items: any[], total: number) => {
  // Simular proceso de pago
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        paymentIntentId: `pi_mock_${Date.now()}`,
        orderId: `order_${Date.now()}`,
      });
    }, 2000);
  });
};

// Función para crear sesión de checkout con Stripe real
export const createCheckoutSession = async (items: any[], total: number) => {
  try {
    // En un entorno real, esto haría una petición a tu backend
    const response = await fetch('/api/create-checkout-session', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        items,
        total,
      }),
    });

    const session = await response.json();
    
    const stripe = await stripePromise;
    const result = await stripe?.redirectToCheckout({
      sessionId: session.id,
    });

    return result;
  } catch (error) {
    console.error('Error creating checkout session:', error);
    throw error;
  }
};