# 💳 Configurazione Pagamenti Golden Key Investment

## 🎯 Stato Attuale

### ✅ PayPal - CONFIGURATO E ATTIVO
- **API Key:** Configurata ✅
- **Ambiente:** Sandbox (Test)
- **Commissioni:** 3.4% + €0.35
- **Status:** Pronto per test

### ✅ Stripe - CONFIGURATO E ATTIVO  
- **API Key:** Configurata ✅
- **Ambiente:** Test Mode
- **Commissioni:** 2.9% + €0.25
- **Status:** Pronto per test

### ⏳ Klarna - IN CONFIGURAZIONE
- **Status:** Pending
- **Commissioni:** 2.5% + €0.30

### ⏳ Molly API - IN CONFIGURAZIONE
- **Status:** Pending  
- **Commissioni:** €0.50 fisso

## 🚀 Come Testare i Pagamenti

### 1. PayPal Test
1. Vai alla Dashboard → Sezione "Metodi di Pagamento"
2. Clicca su "Testa PayPal" 
3. Usa email test: `sb-test@business.example.com`
4. Ambiente Sandbox attivo

### 2. Stripe Test
1. Vai alla Dashboard → Sezione "Metodi di Pagamento"
2. Clicca su "Testa Pagamento" su Stripe
3. Usa carta test: `4242 4242 4242 4242`
4. Scadenza: qualsiasi data futura (es. 12/34)
5. CVC: qualsiasi 3 cifre (es. 123)

## 🔧 Configurazione API

### PayPal
```env
VITE_PAYPAL_CLIENT_ID=your_client_id
PAYPAL_CLIENT_SECRET=EJR1PWyerq8tRbimh726rWLdk6gxKFfurAfmeTgz2Gzfy-VAgquhXXZJZ7GgAto29w5w0u0XA9QGSD9d
VITE_PAYPAL_ENVIRONMENT=sandbox
```

### Stripe  
```env
VITE_STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_SECRET_KEY=AZSec1hWXPkQbm8ilF_JtfITKxYBR19rYz0NiRYL5ELtegwZ_QN54GzOw723xJ3z4Jqf_K0w3d9uub_q
```

## 📍 Dove Trovare i Pagamenti

### Dashboard Principale
- **Widget Pagamenti** sempre visibile
- **Sezione "Metodi di Pagamento"** 
- **Pulsante "Nuovo Pagamento"**

### Sezioni Specifiche
- `Dashboard` → Widget Pagamenti
- `Sidebar` → "Metodi Pagamento"
- `Azioni Rapide` → Pagamenti

## 🛡️ Sicurezza

- ✅ Crittografia SSL/TLS
- ✅ Conformità PCI DSS  
- ✅ API Keys sicure
- ✅ Ambiente Sandbox per test
- ✅ Validazione dati client-side

## 📊 Commissioni

| Provider | Commissione | Fisso | Totale Esempio (€100) |
|----------|-------------|-------|----------------------|
| Stripe   | 2.9%        | €0.25 | €103.15              |
| PayPal   | 3.4%        | €0.35 | €103.75              |
| Klarna   | 2.5%        | €0.30 | €102.80              |
| Molly    | 0%          | €0.50 | €100.50              |

## 🔄 Flusso di Test

1. **Seleziona Provider** → PayPal o Stripe
2. **Inserisci Importo** → Es. €50
3. **Compila Dati** → Email test
4. **Clicca "Paga"** → Simula pagamento
5. **Verifica Risultato** → Success/Error

## 📞 Supporto

Per problemi con i pagamenti:
- 💬 Chat integrata nella dashboard
- 📧 Email: payments@goldenkey.com
- 📱 WhatsApp: +39 312 345 6789

---

**🎯 Prossimi Passi:**
1. Completare configurazione Klarna
2. Integrare API Molly per bonifici SEPA
3. Aggiungere webhook per notifiche real-time
4. Implementare sistema di rimborsi automatici