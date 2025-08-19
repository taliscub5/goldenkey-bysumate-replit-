// Klarna Payment Service per Golden Key Investment

export interface KlarnaPaymentData {
  amount: number;
  currency: string;
  locale: string;
  purchase_country: string;
  order_lines: Array<{
    name: string;
    quantity: number;
    unit_price: number;
    total_amount: number;
  }>;
  customer: {
    email: string;
    phone?: string;
  };
}

export interface KlarnaPaymentSession {
  amount: number;
  currency: string;
  locale: string;
  purchase_country: string;
  order_lines: KlarnaOrderLine[];
  customer: {
    email: string;
    phone?: string;
  };
}

export interface KlarnaOrderLine {
  name: string;
  quantity: number;
  unit_price: number;
  total_amount: number;
  tax_rate?: number;
  image_url?: string;
}

export interface KlarnaSessionResult {
  session_token: string;
  session_id: string;
  client_token: string;
  payment_method_categories: any[];
  amount: number;
  currency: string;
}

export class KlarnaPaymentService {
  private apiKey: string;
  private environment: 'playground' | 'production';
  private baseUrl: string;

  constructor() {
    this.apiKey = import.meta.env.VITE_KLARNA_API_KEY || 'test_klarna_key';
    this.environment = (import.meta.env.VITE_KLARNA_ENVIRONMENT as 'playground' | 'production') || 'playground';
    this.baseUrl = this.environment === 'playground' 
      ? 'https://api.playground.klarna.com' 
      : 'https://api.klarna.com';
  }

  private getBaseUrl() {
    return this.environment === 'playground' 
      ? 'https://api.playground.klarna.com'
      : 'https://api.klarna.com';
  }

  async createPaymentSession(data: KlarnaPaymentData): Promise<KlarnaSessionResult> {
    try {
      const response = await fetch('/api/klarna/create-session', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          intent: 'buy',
          purchase_country: data.purchase_country,
          purchase_currency: data.currency.toUpperCase(),
          locale: data.locale,
          order_amount: Math.round(data.amount * 100), // Converti in centesimi
          order_tax_amount: 0,
          order_lines: data.order_lines.map(line => ({
            type: 'physical',
            reference: line.name.toLowerCase().replace(/\s+/g, '_'),
            name: line.name,
            quantity: line.quantity,
            unit_price: Math.round(line.unit_price * 100),
            tax_rate: 0,
            total_amount: Math.round(line.total_amount * 100),
            total_discount_amount: 0,
            total_tax_amount: 0,
          })),
          customer: {
            email: data.customer.email,
            phone: data.customer.phone,
          },
          merchant_urls: {
            terms: `${window.location.origin}/terms`,
            checkout: `${window.location.origin}/checkout`,
            confirmation: `${window.location.origin}/confirmation`,
            push: `${window.location.origin}/api/klarna/webhook`,
          },
          options: {
            allow_separate_shipping_address: false,
            color_button: '#FFD700',
            color_button_text: '#000000',
            color_checkbox: '#FFD700',
            color_checkbox_checkmark: '#000000',
            color_header: '#FFD700',
            color_link: '#FFD700',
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
        session_token: result.session_id,
        session_id: result.session_id,
        client_token: result.client_token,
        payment_method_categories: result.payment_method_categories || [],
        amount: data.amount,
        currency: data.currency,
      };
    } catch (error: any) {
      console.error('Errore Klarna Create Session:', error);
      throw new Error(`Errore Klarna: ${error.message}`);
    }
  }

  async createOrder(sessionId: string, authorizationToken: string): Promise<any> {
    try {
      const response = await fetch('/api/klarna/create-order', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          session_id: sessionId,
          authorization_token: authorizationToken,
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
      console.error('Errore Klarna Create Order:', error);
      throw new Error(`Errore Klarna Order: ${error.message}`);
    }
  }

  async captureOrder(orderId: string, captureData: any): Promise<any> {
    try {
      const response = await fetch(`/api/klarna/capture-order/${orderId}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(captureData),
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
      console.error('Errore Klarna Capture Order:', error);
      throw new Error(`Errore Klarna Capture: ${error.message}`);
    }
  }

  async loadKlarnaScript(): Promise<any> {
    return new Promise((resolve, reject) => {
      if (window.Klarna) {
        resolve(window.Klarna);
        return;
      }

      const script = document.createElement('script');
      script.src = 'https://x.klarnacdn.net/kp/lib/v1/api.js';
      script.onload = () => resolve(window.Klarna);
      script.onerror = () => reject(new Error('Impossibile caricare Klarna SDK'));
      document.head.appendChild(script);
    });
  }

  async renderKlarnaWidget(containerId: string, sessionToken: string): Promise<void> {
    try {
      await this.loadKlarnaScript();
      
      window.Klarna.Payments.init({
        client_token: sessionToken,
      });

      window.Klarna.Payments.load({
        container: `#${containerId}`,
        payment_method_category: 'pay_later',
      });
    } catch (error: any) {
      console.error('Errore rendering widget Klarna:', error);
      throw new Error(`Errore Klarna Widget: ${error.message}`);
    }
  }

  async authorizePayment(sessionToken: string, paymentData: any): Promise<any> {
    return new Promise((resolve, reject) => {
      window.Klarna.Payments.authorize({
        payment_method_category: 'pay_later',
      }, paymentData, (res: any) => {
        if (res.approved) {
          resolve(res);
        } else {
          reject(new Error('Pagamento non autorizzato da Klarna'));
        }
      });
    });
  }

  // Metodo per testare pagamenti in modalità demo
  async testPayment(amount: number, currency: string = 'EUR'): Promise<KlarnaSessionResult> {
    console.log('🧪 Klarna Test Payment:', { amount, currency });
    
    // Simula una risposta di successo per test
    return {
      session_token: `klarna_test_session_${Date.now()}`,
      session_id: `klarna_test_${Date.now()}`,
      client_token: `klarna_client_test_${Date.now()}`,
      payment_method_categories: [
        {
          identifier: 'pay_later',
          name: 'Paga dopo 30 giorni',
        },
        {
          identifier: 'pay_over_time',
          name: 'Paga a rate',
        },
      ],
      amount,
      currency,
    };
  }

  // Metodo per inizializzare Klarna SDK nel browser
  async initializeSDK(): Promise<void> {
    return new Promise((resolve, reject) => {
      if (window.Klarna) {
        resolve();
        return;
      }

      const script = document.createElement('script');
      script.src = 'https://x.klarnacdn.net/kp/lib/v1/api.js';
      script.onload = () => resolve();
      script.onerror = () => reject(new Error('Impossibile caricare Klarna SDK'));
      document.head.appendChild(script);
    });
  }
}

// Istanza singleton del servizio Klarna
export const klarnaService = new KlarnaPaymentService();

// Estendi il tipo Window per Klarna
declare global {
  interface Window {
    Klarna?: any;
  }
}