# M-PESA Integration

Safaricom M-PESA Daraja API integration for mobile money payments in Kenya.

## Credential Type

**Organization-managed** — You must provide your M-PESA Daraja credentials in the dashboard:

| Credential | Required For |
|-----------|-------------|
| `consumerKey` | All endpoints |
| `consumerSecret` | All endpoints |
| `shortcode` | All endpoints |
| `passkey` | STK Push |
| `initiatorName` | B2C, B2B, Reversal, Status, Balance |
| `securityCredential` | B2C, B2B, Reversal, Status, Balance |

Configure these at **Dashboard > Integrations > M-PESA > Settings** for both sandbox and production.

## Required Scopes

| Scope | Endpoints |
|-------|-----------|
| `mpesa:stkpush` | STK Push, STK Push Query |
| `mpesa:c2b` | C2B Register, C2B Simulate |
| `mpesa:b2c` | B2C Payment |
| `mpesa:b2b` | B2B PayBill, B2B Buy Goods |
| `mpesa:reversal` | Reversal |
| `mpesa:status` | Transaction Status |
| `mpesa:balance` | Account Balance |

## Endpoints

| Method | Path | Description |
|--------|------|-------------|
| POST | `/v1/mpesa/stkpush` | Initiate STK Push (Lipa Na M-PESA) |
| POST | `/v1/mpesa/stkpush-query` | Query STK Push status |
| POST | `/v1/mpesa/c2b/register` | Register C2B URLs |
| POST | `/v1/mpesa/c2b/simulate` | Simulate C2B payment (sandbox) |
| POST | `/v1/mpesa/b2c` | Business to Customer payment |
| POST | `/v1/mpesa/b2b/paybill` | Business to Business PayBill |
| POST | `/v1/mpesa/b2b/buygoods` | Business to Business Buy Goods |
| POST | `/v1/mpesa/reversal` | Reverse a transaction |
| POST | `/v1/mpesa/transaction-status` | Query transaction status |
| POST | `/v1/mpesa/account-balance` | Check account balance |

## Sandbox

Uses Safaricom's sandbox environment. Test phone number: `254708374149`.
