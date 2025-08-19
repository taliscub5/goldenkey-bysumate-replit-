// Molly API Payment Service per Golden Key Investment
// Servizio per bonifici SEPA istantanei e tradizionali

export interface MollySepaTransfer {
  amount: number;
  currency: string;
  recipient_iban: string;
  recipient_name: string;
  description: string;
  instant?: boolean;
}

export interface MollyTransferResult {
  transfer_id: string;
  status: string;
  amount: number;
  currency: string;
  fee: number;
  estimated_arrival: string;
  reference: string;
}

export interface MollyBankAccount {
  iban: string;
  bic: string;
  account_holder: string;
  bank_name: string;
  country: string;
}

export class MollyPaymentService {
  private apiKey: string;
  private environment: 'sandbox' | 'production';
  private baseUrl: string;

  constructor() {
    this.apiKey = import.meta.env.VITE_MOLLY_API_KEY || 'molly_test_key_12345';
    this.environment = (import.meta.env.VITE_MOLLY_ENVIRONMENT as 'sandbox' | 'production') || 'sandbox';
    this.baseUrl = this.environment === 'sandbox' 
      ? 'https://api.sandbox.molly.eu' 
      : 'https://api.molly.eu';
  }

  async createSepaTransfer(data: MollySepaTransfer): Promise<MollyTransferResult> {
    try {
      const response = await fetch('/api/molly/create-transfer', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${this.apiKey}`,
        },
        body: JSON.stringify({
          amount: data.amount.toFixed(2),
          currency: data.currency.toUpperCase(),
          recipient: {
            iban: data.recipient_iban,
            name: data.recipient_name,
          },
          description: data.description,
          execution_type: data.instant ? 'instant' : 'standard',
          callback_url: `${window.location.origin}/api/molly/webhook`,
          metadata: {
            platform: 'golden-key',
            timestamp: new Date().toISOString(),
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
        transfer_id: result.id,
        status: result.status,
        amount: data.amount,
        currency: data.currency,
        fee: result.fee || (data.instant ? 0.50 : 0.50), // Commissione fissa €0.50
        estimated_arrival: result.estimated_arrival || this.calculateArrivalTime(data.instant),
        reference: result.reference || `GK-${Date.now()}`,
      };
    } catch (error: any) {
      console.error('Errore Molly SEPA Transfer:', error);
      throw new Error(`Errore Molly: ${error.message}`);
    }
  }

  async getTransferStatus(transferId: string): Promise<any> {
    try {
      const response = await fetch(`/api/molly/transfer/${transferId}`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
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
      console.error('Errore Molly Get Transfer:', error);
      throw new Error(`Errore Molly Status: ${error.message}`);
    }
  }

  async validateIban(iban: string): Promise<boolean> {
    try {
      const response = await fetch('/api/molly/validate-iban', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${this.apiKey}`,
        },
        body: JSON.stringify({ iban }),
      });

      if (!response.ok) {
        return false;
      }

      const result = await response.json();
      return result.valid === true;
    } catch (error: any) {
      console.error('Errore Molly IBAN Validation:', error);
      return false;
    }
  }

  async getBankDetails(iban: string): Promise<MollyBankAccount | null> {
    try {
      const response = await fetch('/api/molly/bank-details', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${this.apiKey}`,
        },
        body: JSON.stringify({ iban }),
      });

      if (!response.ok) {
        return null;
      }

      const result = await response.json();
      
      if (result.error) {
        return null;
      }

      return {
        iban: result.iban,
        bic: result.bic,
        account_holder: result.account_holder,
        bank_name: result.bank_name,
        country: result.country,
      };
    } catch (error: any) {
      console.error('Errore Molly Bank Details:', error);
      return null;
    }
  }

  // Metodo per testare pagamenti in modalità demo
  async testPayment(amount: number, currency: string = 'EUR'): Promise<MollyTransferResult> {
    console.log('🧪 Molly Test Payment:', { amount, currency });
    
    // Simula una risposta di successo per test
    return {
      transfer_id: `molly_test_${Date.now()}`,
      status: 'pending',
      amount,
      currency,
      fee: 0.50,
      estimated_arrival: this.calculateArrivalTime(false),
      reference: `GK-TEST-${Date.now()}`,
    };
  }

  private calculateArrivalTime(instant: boolean = false): string {
    const now = new Date();
    if (instant) {
      // Bonifico istantaneo: entro 10 secondi
      now.setSeconds(now.getSeconds() + 10);
    } else {
      // Bonifico standard: 1-2 giorni lavorativi
      now.setDate(now.getDate() + 1);
      // Se è weekend, aggiungi giorni per arrivare a lunedì
      if (now.getDay() === 0) now.setDate(now.getDate() + 1); // Domenica -> Lunedì
      if (now.getDay() === 6) now.setDate(now.getDate() + 2); // Sabato -> Lunedì
    }
    return now.toISOString();
  }

  // Calcola la commissione per il trasferimento
  calculateFee(amount: number, instant: boolean = false): number {
    // Molly ha una commissione fissa di €0.50 per tutti i bonifici
    return 0.50;
  }

  // Verifica se il bonifico istantaneo è disponibile
  isInstantTransferAvailable(recipientIban: string): boolean {
    // Verifica se la banca del destinatario supporta bonifici istantanei
    // Per ora, assumiamo che tutte le banche europee li supportino
    const country = recipientIban.substring(0, 2);
    const supportedCountries = ['IT', 'DE', 'FR', 'ES', 'NL', 'BE', 'AT', 'PT', 'IE', 'FI'];
    return supportedCountries.includes(country.toUpperCase());
  }
}

// Istanza singleton del servizio Molly
export const mollyService = new MollyPaymentService();