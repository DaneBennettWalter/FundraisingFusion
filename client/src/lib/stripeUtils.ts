import { loadStripe } from '@stripe/stripe-js';

// Make sure to call `loadStripe` outside of a component's render to avoid
// recreating the `Stripe` object on every render.
if (!import.meta.env.VITE_STRIPE_PUBLIC_KEY) {
  throw new Error('Missing required Stripe key: VITE_STRIPE_PUBLIC_KEY');
}

export const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLIC_KEY);

export const getDonationTierLevel = (amount: number): string => {
  if (amount >= 10000) return "partnership";
  if (amount >= 1000) return "pew";  
  if (amount >= 100) return "seat";
  return "general";
};

export const getDonationTierName = (amount: number): string => {
  if (amount >= 10000) return "Official Partnership";
  if (amount >= 1000) return "Name a Pew";
  if (amount >= 100) return "Name a Seat";
  return "General Donation";
};

export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount);
};