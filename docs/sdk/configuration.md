# SDK Configuration

## Constructor Options

```typescript
const zync = new ZyncAPI({
  apiKey: "zk_sandbox_...",         // Required
  baseUrl: "https://api.zyncapi.com", // Optional (default shown)
  timeout: 30000,                     // Optional, milliseconds (default: 30000)
});
```

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| `apiKey` | `string` | — | **Required.** Your ZyncAPI key (`zk_live_...` or `zk_sandbox_...`) |
| `baseUrl` | `string` | `https://api.zyncapi.com` | API base URL. Override for self-hosted or proxy setups |
| `timeout` | `number` | `30000` | Request timeout in milliseconds |

## Environment Detection

The SDK determines the environment from your API key prefix:

```typescript
// Sandbox — hits sandbox endpoints
new ZyncAPI({ apiKey: "zk_sandbox_..." });

// Production — hits live endpoints
new ZyncAPI({ apiKey: "zk_live_..." });
```

No separate environment configuration is needed.

## Available Resources

Once initialized, all integration resources are available as properties:

```typescript
const zync = new ZyncAPI({ apiKey: "..." });

zync.kra            // KRA tax authority
zync.mpesa          // M-PESA mobile money
zync.flutterwave    // Flutterwave payments
zync.etims          // Electronic Tax Invoice Management System
zync.sha            // Social Health Authority
zync.glovo          // Glovo Partners
```

### Flutterwave Sub-Resources

Flutterwave has nested sub-resources for its 75+ endpoints:

```typescript
zync.flutterwave.transactions    // List, verify, refund
zync.flutterwave.charges         // Create, validate, tokenized
zync.flutterwave.transfers       // Create, bulk, list
zync.flutterwave.beneficiaries   // CRUD
zync.flutterwave.banks           // List, branches, resolve
zync.flutterwave.virtualCards    // Create, fund, withdraw, block
zync.flutterwave.virtualAccounts // Create, bulk, list
zync.flutterwave.subaccounts     // Collection subaccounts
zync.flutterwave.payoutSubaccounts // Payout subaccounts
zync.flutterwave.paymentPlans    // Create, list, cancel
zync.flutterwave.subscriptions   // List, activate, cancel
zync.flutterwave.bills           // Pay, bulk, validate, history
zync.flutterwave.otp             // Generate, validate
zync.flutterwave.chargebacks     // List, respond
zync.flutterwave.bvn             // Consent, verify
zync.flutterwave.preauth         // Create, capture, refund, void
```
