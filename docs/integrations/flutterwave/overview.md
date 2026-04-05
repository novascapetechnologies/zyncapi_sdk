# Flutterwave Integration

Flutterwave v3 payments API — charges, transfers, virtual cards, bills, and more.

## Credential Type

**Organization-managed** — Provide your Flutterwave credentials in the dashboard:

| Credential | Required For |
|-----------|-------------|
| `secretKey` | All endpoints |
| `encryptionKey` | Card charges only (3DES encryption) |

Configure at **Dashboard > Integrations > Flutterwave > Settings**.

## Required Scopes

| Scope | Description |
|-------|-------------|
| `flw:*` | All Flutterwave operations |

## Endpoints Overview

Flutterwave has 75 endpoints organized into resource groups:

| Resource | Endpoints | SDK Namespace |
|----------|-----------|---------------|
| Transactions | List, verify, verify by ref, fee, events, resend hook, refund | `zync.flutterwave.transactions` |
| Charges | Create, validate, tokenized, bulk tokenized | `zync.flutterwave.charges` |
| Transfers | Create, bulk, list, get, retries, fee, rates | `zync.flutterwave.transfers` |
| Beneficiaries | Create, list, get, delete | `zync.flutterwave.beneficiaries` |
| Banks | List by country, branches, resolve account | `zync.flutterwave.banks` |
| Virtual Cards | Create, list, get, fund, withdraw, terminate, block, unblock, transactions | `zync.flutterwave.virtualCards` |
| Virtual Accounts | Create, bulk, list, get, update BVN, close | `zync.flutterwave.virtualAccounts` |
| Subaccounts | Create, list, get, update, delete | `zync.flutterwave.subaccounts` |
| Payout Subaccounts | Create, list, get, update, transactions, balances | `zync.flutterwave.payoutSubaccounts` |
| Payment Plans | Create, list, get, update, cancel | `zync.flutterwave.paymentPlans` |
| Subscriptions | List, get, activate, cancel | `zync.flutterwave.subscriptions` |
| Bills | Pay, bulk, categories, validate, history, summary | `zync.flutterwave.bills` |
| OTP | Generate, validate | `zync.flutterwave.otp` |
| Chargebacks | List, get, respond | `zync.flutterwave.chargebacks` |
| BVN | Consent, verify, status | `zync.flutterwave.bvn` |
| Preauthorization | Create, capture, refund, void | `zync.flutterwave.preauth` |

## Response Format

Flutterwave responses are passed through inside the ZyncAPI wrapper:

```json
{
  "success": true,
  "data": {
    "status": "success",
    "message": "Charge initiated",
    "data": { ... }
  },
  "meta": {
    "requestId": "...",
    "environment": "sandbox",
    "responseTimeMs": 456
  }
}
```

The `data` field contains Flutterwave's native response.

## Sandbox

Uses Flutterwave test mode. Test cards and credentials available at [Flutterwave docs](https://developer.flutterwave.com/docs/integration-guides/testing-helpers/).
