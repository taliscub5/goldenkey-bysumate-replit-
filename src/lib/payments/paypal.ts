// PayPal Payment Service per Golden Key Investment

export interface PayPalOrder {
  amount: number;
  currency: string;
  description?: string;
  return_url: string;
  cancel_url: string;
}

export interface PayPalOrderResult {
  id: string;
  status: string;
  approval_url: string;
  amount: number;
  currency: string;
}

export interface PayPalPaymentData {
  amount: number;
  currency: string;
  description: string;
  return_url: string;
  cancel_url: string;
}

export class PayPalPaymentService {
  private clientId: string;
  private environment: 'sandbox' | 'production';

  constructor() {
    this.clientId = import.meta.env.VITE_PAYPAL_CLIENT_ID || 'AZSec1hWXPkQbm8ilF_JtfITKxYBR19rYz0NiRYL5ELtegwZ_QN54GzOw723xJ3z4Jqf_K0w3d9uub_q';
    this.environment = (import.meta.env.VITE_PAYPAL_ENVIRONMENT as 'sandbox' | 'production') || 'sandbox';
  }

  async loadPayPalScript() {
    return new Promise((resolve, reject) => {
      if (window.paypal) {
        resolve(window.paypal);
        return;
      }

      const script = document.createElement('script');
      script.src = `https://www.paypal.com/sdk/js?client-id=${this.clientId}&currency=EUR&intent=capture`;
      script.onload = () => resolve(window.paypal);
      script.onerror = reject;
      document.head.appendChild(script);
    });
  }

  async createOrder(data: PayPalPaymentData | PayPalOrder): Promise<PayPalOrderResult> {
    try {
      const response = await fetch('/api/paypal/create-order', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          intent: 'CAPTURE',
          purchase_units: [{
            amount: {
              currency_code: data.currency.toUpperCase(),
              value: data.amount.toFixed(2),
            },
            description: data.description || 'Pagamento Golden Key Investment',
          }],
          application_context: {
            return_url: data.return_url,
            cancel_url: data.cancel_url,
            brand_name: 'Golden Key Investment',
            locale: 'it-IT',
            landing_page: 'BILLING',
            user_action: 'PAY_NOW',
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

      // Trova l'URL di approvazione
      const approvalLink = result.links?.find((link: any) => link.rel === 'approve');
      
      return {
        id: result.id,
        status: result.status,
        approval_url: approvalLink?.href || '',
        amount: data.amount,
        currency: data.currency,
      };
    } catch (error: any) {
      console.error('Errore PayPal Create Order:', error);
      throw new Error(`Errore PayPal: ${error.message}`);
    }
  }

  async captureOrder(orderId: string): Promise<any> {
    try {
      const response = await fetch(`/api/paypal/capture-order/${orderId}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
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
      console.error('Errore PayPal Capture Order:', error);
      throw new Error(`Errore PayPal Capture: ${error.message}`);
    }
  }

  async getOrderDetails(orderId: string): Promise<any> {
    try {
      const response = await fetch(`/api/paypal/order/${orderId}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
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
      console.error('Errore PayPal Get Order:', error);
      throw new Error(`Errore PayPal Get Order: ${error.message}`);
    }
  }

  // Integrazione con PayPal Buttons
  renderPayPalButtons(containerId: string, data: PayPalPaymentData) {
    this.loadPayPalScript().then((paypal: any) => {
      paypal.Buttons({
        createOrder: () => this.createOrder(data),
        onApprove: async (data: any) => {
          const result = await this.captureOrder(data.orderID);
          return result;
        },
        onError: (err: any) => {
          console.error('Errore PayPal:', err);
        },
        style: {
          layout: 'vertical',
          color: 'blue',
          shape: 'rect',
          label: 'paypal',
          height: 40,
        },
      }).render(`#${containerId}`);
    });
  }

  // Metodo per testare pagamenti in modalità demo
  async testPayment(amount: number, currency: string = 'EUR'): Promise<PayPalOrderResult> {
    console.log('🧪 PayPal Test Payment:', { amount, currency });
    
    // Simula una risposta di successo per test
    return {
      id: `PAYPAL_TEST_${Date.now()}`,
      status: 'CREATED',
      approval_url: `https://www.sandbox.paypal.com/checkoutnow?token=TEST_${Date.now()}`,
      amount,
      currency,
    };
  }

  // Metodo per inizializzare PayPal SDK nel browser
  async initializeSDK(): Promise<void> {
    return new Promise((resolve, reject) => {
      if (window.paypal) {
        resolve();
        return;
      }

      const script = document.createElement('script');
      script.src = `https://www.paypal.com/sdk/js?client-id=${this.clientId}&currency=${this.environment === 'sandbox' ? 'EUR' : 'EUR'}&intent=capture`;
      script.onload = () => resolve();
      script.onerror = () => reject(new Error('Impossibile caricare PayPal SDK'));
      document.head.appendChild(script);
    });
  }
}

export const paypalService = new PayPalPaymentService();

// Estendi il tipo Window per PayPal
declare global {
  interface Window {
    paypal?: any;
  }
}