// Coinbase Commerce Payment Service per Golden Key Investment
// Servizio per pagamenti in criptovalute tramite Coinbase Commerce

export interface CoinbaseCommercePaymentData {
  amount: number;
  currency: string;
  description: string;
  customer_email?: string;
  customer_name?: string;
  redirect_url?: string;
  cancel_url?: string;
  metadata?: Record<string, string>;
}

export interface CoinbaseChargeResult {
  id: string;
  code: string;
  hosted_url: string;
  status: string;
  amount: number;
  currency: string;
  pricing: {
    local: { amount: string; currency: string };
    bitcoin?: { amount: string; currency: string };
    ethereum?: { amount: string; currency: string };
    litecoin?: { amount: string; currency: string };
  };
  expires_at: string;
  created_at: string;
}

export interface CoinbaseWebhookEvent {
  id: string;
  type: string;
  data: {
    id: string;
    code: string;
    status: string;
    amount: number;
    currency: string;
  };
  created_at: string;
}

export class CoinbaseCommerceService {
  private apiKey: string;
  private webhookSecret: string;
  private environment: 'sandbox' | 'production';
  private baseUrl: string;

  constructor() {
    // TODO: Configurare le API keys di Coinbase Commerce
    this.apiKey = import.meta.env.VITE_COINBASE_COMMERCE_API_KEY || 'COINBASE_API_KEY_PLACEHOLDER';
    this.webhookSecret = import.meta.env.VITE_COINBASE_WEBHOOK_SECRET || 'COINBASE_WEBHOOK_SECRET_PLACEHOLDER';
    this.environment = (import.meta.env.VITE_COINBASE_ENVIRONMENT as 'sandbox' | 'production') || 'sandbox';
    this.baseUrl = 'https://api.commerce.coinbase.com';
  }

  async createCharge(data: CoinbaseCommercePaymentData): Promise<CoinbaseChargeResult> {
    try {
      const response = await fetch('/api/coinbase/create-charge', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-CC-Api-Key': this.apiKey,
          'X-CC-Version': '2018-03-22',
        },
        body: JSON.stringify({
          name: 'Pagamento Golden Key Investment',
          description: data.description,
          local_price: {
            amount: data.amount.toFixed(2),
            currency: data.currency.toUpperCase(),
          },
          pricing_type: 'fixed_price',
          metadata: {
            platform: 'golden-key',
            customer_email: data.customer_email,
            customer_name: data.customer_name,
            ...data.metadata,
          },
          redirect_url: data.redirect_url || `${window.location.origin}/payment/success`,
          cancel_url: data.cancel_url || `${window.location.origin}/payment/cancel`,
        }),
      });

      if (!response.ok) {
        throw new Error(`Errore HTTP: ${response.status}`);
      }

      const result = await response.json();
      
      if (result.error) {
        throw new Error(result.error.message || 'Errore Coinbase Commerce');
      }

      const charge = result.data;
      
      return {
        id: charge.id,
        code: charge.code,
        hosted_url: charge.hosted_url,
        status: charge.timeline[charge.timeline.length - 1]?.status || 'NEW',
        amount: data.amount,
        currency: data.currency,
        pricing: {
          local: charge.pricing.local,
          bitcoin: charge.pricing.bitcoin,
          ethereum: charge.pricing.ethereum,
          litecoin: charge.pricing.litecoin,
        },
        expires_at: charge.expires_at,
        created_at: charge.created_at,
      };
    } catch (error: any) {
      console.error('Errore Coinbase Commerce Create Charge:', error);
      throw new Error(`Errore Coinbase: ${error.message}`);
    }
  }

  async getCharge(chargeId: string): Promise<any> {
    try {
      const response = await fetch(`/api/coinbase/charge/${chargeId}`, {
        method: 'GET',
        headers: {
          'X-CC-Api-Key': this.apiKey,
          'X-CC-Version': '2018-03-22',
        },
      });

      if (!response.ok) {
        throw new Error(`Errore HTTP: ${response.status}`);
      }

      const result = await response.json();
      
      if (result.error) {
        throw new Error(result.error.message || 'Errore recupero charge');
      }

      return result.data;
    } catch (error: any) {
      console.error('Errore Coinbase Get Charge:', error);
      throw new Error(`Errore Coinbase Get: ${error.message}`);
    }
  }

  async cancelCharge(chargeId: string): Promise<any> {
    try {
      const response = await fetch(`/api/coinbase/cancel-charge/${chargeId}`, {
        method: 'POST',
        headers: {
          'X-CC-Api-Key': this.apiKey,
          'X-CC-Version': '2018-03-22',
        },
      });

      if (!response.ok) {
        throw new Error(`Errore HTTP: ${response.status}`);
      }

      const result = await response.json();
      
      if (result.error) {
        throw new Error(result.error.message || 'Errore cancellazione charge');
      }

      return result.data;
    } catch (error: any) {
      console.error('Errore Coinbase Cancel Charge:', error);
      throw new Error(`Errore Coinbase Cancel: ${error.message}`);
    }
  }

  // Verifica webhook signature per sicurezza
  verifyWebhookSignature(payload: string, signature: string): boolean {
    try {
      // TODO: Implementare verifica HMAC SHA256
      // const expectedSignature = crypto
      //   .createHmac('sha256', this.webhookSecret)
      //   .update(payload)
      //   .digest('hex');
      // return signature === expectedSignature;
      
      console.log('🔐 Webhook signature verification:', { signature });
      return true; // Per ora accetta tutti i webhook
    } catch (error: any) {
      console.error('Errore verifica webhook:', error);
      return false;
    }
  }

  // Gestisce eventi webhook da Coinbase
  handleWebhookEvent(event: CoinbaseWebhookEvent): void {
    console.log('📨 Coinbase Webhook Event:', event);
    
    switch (event.type) {
      case 'charge:created':
        console.log('💰 Nuovo pagamento creato:', event.data);
        break;
      case 'charge:confirmed':
        console.log('✅ Pagamento confermato:', event.data);
        // TODO: Aggiornare stato ordine nel database
        break;
      case 'charge:failed':
        console.log('❌ Pagamento fallito:', event.data);
        // TODO: Gestire pagamento fallito
        break;
      case 'charge:delayed':
        console.log('⏳ Pagamento in ritardo:', event.data);
        break;
      case 'charge:pending':
        console.log('🔄 Pagamento in attesa:', event.data);
        break;
      case 'charge:resolved':
        console.log('🎉 Pagamento risolto:', event.data);
        break;
      default:
        console.log('❓ Evento webhook sconosciuto:', event.type);
    }
  }

  // Metodo per testare pagamenti in modalità demo
  async testPayment(amount: number, currency: string = 'EUR'): Promise<CoinbaseChargeResult> {
    console.log('🧪 Coinbase Commerce Test Payment:', { amount, currency });
    
    // Simula una risposta di successo per test
    return {
      id: `coinbase_test_${Date.now()}`,
      code: `TEST-${Date.now()}`,
      hosted_url: `https://commerce.coinbase.com/charges/TEST-${Date.now()}`,
      status: 'NEW',
      amount,
      currency,
      pricing: {
        local: { amount: amount.toFixed(2), currency },
        bitcoin: { amount: '0.00234567', currency: 'BTC' },
        ethereum: { amount: '0.0456789', currency: 'ETH' },
        litecoin: { amount: '1.23456789', currency: 'LTC' },
      },
      expires_at: new Date(Date.now() + 3600000).toISOString(), // 1 ora
      created_at: new Date().toISOString(),
    };
  }

  // Ottiene le criptovalute supportate
  getSupportedCryptocurrencies(): string[] {
    return [
      'BTC',   // Bitcoin
      'ETH',   // Ethereum
      'LTC',   // Litecoin
      'BCH',   // Bitcoin Cash
      'USDC',  // USD Coin
      'DAI',   // Dai Stablecoin
    ];
  }

  // Calcola commissioni Coinbase Commerce
  calculateFees(amount: number): { coinbaseFee: number; networkFee: number; total: number } {
    // Coinbase Commerce ha commissioni dell'1% + commissioni di rete variabili
    const coinbaseFee = amount * 0.01; // 1%
    const networkFee = 0.50; // Stima commissione di rete
    const total = coinbaseFee + networkFee;
    
    return {
      coinbaseFee: parseFloat(coinbaseFee.toFixed(2)),
      networkFee: parseFloat(networkFee.toFixed(2)),
      total: parseFloat(total.toFixed(2)),
    };
  }

  // Verifica se le API keys sono configurate
  isConfigured(): boolean {
    return this.apiKey !== 'COINBASE_API_KEY_PLACEHOLDER' && 
           this.webhookSecret !== 'COINBASE_WEBHOOK_SECRET_PLACEHOLDER';
  }

  // Ottiene URL per configurazione
  getConfigurationInstructions(): string {
    return `
🔧 CONFIGURAZIONE COINBASE COMMERCE:

1. Vai su https://commerce.coinbase.com/
2. Crea un account business
3. Vai in Settings > API Keys
4. Crea una nuova API Key
5. Configura webhook endpoint: ${window.location.origin}/api/coinbase/webhook

Variabili ambiente richieste:
- VITE_COINBASE_COMMERCE_API_KEY=your_api_key_here
- VITE_COINBASE_WEBHOOK_SECRET=your_webhook_secret_here
- VITE_COINBASE_ENVIRONMENT=sandbox (o production)

Commissioni: 1% + commissioni di rete variabili
Criptovalute supportate: BTC, ETH, LTC, BCH, USDC, DAI
    `;
  }
}

// Istanza singleton del servizio Coinbase Commerce
export const coinbaseCommerceService = new CoinbaseCommerceService();