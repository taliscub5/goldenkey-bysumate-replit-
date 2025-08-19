// Stripe Payment Service per Golden Key Investment
import { loadStripe, Stripe } from '@stripe/stripe-js';

// Configurazione Stripe
const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY || 'pk_test_51234567890abcdef');

export interface StripePaymentData {
  amount: number;
  currency: string;
  description: string;
  customer_email?: string;
  metadata?: Record<string, string>;
}

export interface StripePaymentIntent {
  amount: number;
  currency: string;
  description?: string;
  customer_email?: string;
  metadata?: Record<string, string>;
}

export interface StripePaymentResult {
  id: string;
  client_secret: string;
  status: string;
  amount: number;
  currency: string;
}

export class StripePaymentService {
  private stripe: Stripe | null = null;

  async initialize(): Promise<void> {
    if (!this.stripe) {
      this.stripe = await stripePromise;
      if (!this.stripe) {
        throw new Error('Impossibile inizializzare Stripe');
      }
    }
  }

  async createPaymentIntent(data: StripePaymentData | StripePaymentIntent): Promise<StripePaymentResult> {
    try {
      const response = await fetch(`${import.meta.env.VITE_SUPABASE_URL}/functions/v1/stripe-payment-intent`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
        },
        body: JSON.stringify({
          amount: Math.round(data.amount * 100), // Stripe usa centesimi
          currency: data.currency.toLowerCase(),
          description: data.description,
          customer_email: data.customer_email,
          metadata: {
            platform: 'golden-key',
            ...data.metadata,
          },
        }),
      });

      if (!response.ok) {
        throw new Error(`Errore HTTP: ${response.status}`);
      }

      const result = await response.json();
      
      if (result.error) {
        throw new Error(result.error);
      }

      return {
        id: result.id,
        client_secret: result.client_secret,
        status: result.status,
        amount: data.amount,
        currency: data.currency,
      };
    } catch (error: any) {
      console.error('Errore Stripe Payment Intent:', error);
      throw new Error(`Errore Stripe: ${error.message}`);
    }
  }

  async confirmPayment(clientSecret: string, paymentMethod: any): Promise<any> {
    await this.initialize();
    
    if (!this.stripe) {
      throw new Error('Stripe non inizializzato');
    }

    const result = await this.stripe.confirmCardPayment(clientSecret, {
      payment_method: paymentMethod,
    });

    if (result.error) {
      throw new Error(result.error.message);
    }

    return result.paymentIntent;
  }

  async createSetupIntent(customerId?: string): Promise<any> {
    try {
      const response = await fetch(`${import.meta.env.VITE_SUPABASE_URL}/functions/v1/stripe-setup-intent`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
        },
        body: JSON.stringify({
          customer_id: customerId,
        }),
      });

      if (!response.ok) {
        throw new Error(`Errore HTTP: ${response.status}`);
      }

      const result = await response.json();
      
      if (result.error) {
        throw new Error(result.error);
      }

      return result;
    } catch (error: any) {
      console.error('Errore Stripe Setup Intent:', error);
      throw new Error(`Errore Stripe Setup: ${error.message}`);
    }
  }

  // Gestione carte salvate
  async savePaymentMethod(setupIntentClientSecret: string, paymentMethod: any): Promise<any> {
    if (!this.stripe) {
      await this.initialize();
    }

    if (!this.stripe) {
      throw new Error('Stripe non inizializzato');
    }

    const { error, setupIntent } = await this.stripe.confirmCardSetup(
      setupIntentClientSecret,
      {
        payment_method: paymentMethod,
      }
    );

    if (error) {
      throw new Error(error.message);
    }

    return setupIntent;
  }

  // Metodo per testare pagamenti in modalità demo
  async testPayment(amount: number, currency: string = 'EUR'): Promise<StripePaymentResult> {
    console.log('🧪 Stripe Test Payment:', { amount, currency });
    
    // Simula una risposta di successo per test
    return {
      id: `pi_test_${Date.now()}`,
      client_secret: `pi_test_${Date.now()}_secret_test`,
      status: 'succeeded',
      amount,
      currency,
    };
  }

  // Metodo per inizializzare Stripe Elements
  async createElements(options?: any): Promise<any> {
    await this.initialize();
    
    if (!this.stripe) {
      throw new Error('Stripe non inizializzato');
    }

    return this.stripe.elements({
      appearance: {
        theme: 'stripe',
        variables: {
          colorPrimary: '#D4AF37', // Golden Key gold
          colorBackground: '#ffffff',
          colorText: '#1a1a1a',
          colorDanger: '#df1b41',
          fontFamily: 'Inter, system-ui, sans-serif',
          spacingUnit: '4px',
          borderRadius: '8px',
        },
      },
      ...options,
    });
  }

  // Metodo per creare Payment Element
  async createPaymentElement(elements: any, options?: any): Promise<any> {
    return elements.create('payment', {
      layout: 'tabs',
      ...options,
    });
  }
}

export const stripeService = new StripePaymentService();