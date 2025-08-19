// Export centralizzato di tutti i servizi di pagamento
export { stripeService, StripePaymentService } from './stripe';
export { paypalService, PayPalPaymentService } from './paypal';
export { klarnaService, KlarnaPaymentService } from './klarna';
export { mollyService, MollyPaymentService } from './molly';
export { coinbaseCommerceService, CoinbaseCommerceService } from './coinbase-commerce';

export type PaymentProvider = 'stripe' | 'paypal' | 'klarna' | 'molly' | 'coinbase';

export interface PaymentResult {
  success: boolean;
  transaction_id?: string;
  error?: string;
  provider: PaymentProvider;
  amount: number;
  currency: string;
}

// Factory per gestire i pagamenti
export class PaymentManager {
  static async processPayment(
    provider: PaymentProvider,
    amount: number,
    currency: string = 'EUR',
    additionalData: any = {}
  ): Promise<PaymentResult> {
    try {
      let result;
      
      switch (provider) {
        case 'stripe':
          const { stripeService } = await import('./stripe');
          result = await stripeService.createPaymentIntent({
            amount,
            currency,
            description: additionalData.description || 'Pagamento Golden Key',
            customer_email: additionalData.email,
            metadata: additionalData.metadata,
          });
          break;

        case 'paypal':
          const { paypalService } = await import('./paypal');
          result = await paypalService.createOrder({
            amount,
            currency,
            description: additionalData.description || 'Pagamento Golden Key',
            return_url: additionalData.return_url || window.location.href,
            cancel_url: additionalData.cancel_url || window.location.href,
          });
          break;

        case 'klarna':
          const { klarnaService } = await import('./klarna');
          result = await klarnaService.createPaymentSession({
            amount,
            currency,
            locale: additionalData.locale || 'it-IT',
            purchase_country: additionalData.country || 'IT',
            order_lines: additionalData.order_lines || [{
              name: 'Servizio Golden Key',
              quantity: 1,
              unit_price: amount,
              total_amount: amount,
            }],
            customer: {
              email: additionalData.email || '',
              phone: additionalData.phone,
            },
          });
          break;

        case 'molly':
          const { mollyService } = await import('./molly');
          result = await mollyService.createSepaTransfer({
            amount,
            currency,
            recipient_iban: additionalData.recipient_iban,
            recipient_name: additionalData.recipient_name,
            description: additionalData.description || 'Pagamento Golden Key',
            instant: additionalData.instant || false,
          });
          break;

        case 'coinbase':
          const { coinbaseCommerceService } = await import('./coinbase-commerce');
          result = await coinbaseCommerceService.createCharge({
            amount,
            currency,
            description: additionalData.description || 'Pagamento Golden Key',
            customer_email: additionalData.email,
            customer_name: additionalData.customer_name,
            redirect_url: additionalData.redirect_url,
            cancel_url: additionalData.cancel_url,
            metadata: additionalData.metadata,
          });
          break;

        default:
          throw new Error(`Provider ${provider} non supportato`);
      }

      return {
        success: true,
        transaction_id: result.id || result.session_token || result.transfer_id || result.code,
        provider,
        amount,
        currency,
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message,
        provider,
        amount,
        currency,
      };
    }
  }
}