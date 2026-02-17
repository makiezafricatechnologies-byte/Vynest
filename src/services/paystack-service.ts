/**
 * @fileOverview Service for Paystack integration.
 */

const PAYSTACK_PUBLIC_KEY = "pk_live_f26d74f54e7b69ec1b5542f885bcf9f56598bb87";

export interface PaystackInitializeOptions {
  email: string;
  amount: number; // in KES
  onSuccess: (reference: string) => void;
  onClose: () => void;
  metadata?: any;
}

export const initializePaystackPayment = (options: PaystackInitializeOptions) => {
  // @ts-ignore
  if (typeof window.PaystackPop === 'undefined') {
    console.error('Paystack script not loaded');
    return;
  }

  // @ts-ignore
  const handler = window.PaystackPop.setup({
    key: PAYSTACK_PUBLIC_KEY,
    email: options.email,
    amount: options.amount * 100, // Paystack works in kobo/cents
    currency: 'KES',
    ref: `VYN-${Math.floor(Math.random() * 1000000000 + 1)}`,
    metadata: options.metadata || {},
    callback: (response: any) => {
      options.onSuccess(response.reference);
    },
    onClose: () => {
      options.onClose();
    }
  });

  handler.openIframe();
};