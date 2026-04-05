# Flutterwave Charges

Initiate payments via card, M-PESA, mobile money, bank transfer, USSD, and more.

**Scope:** `flw:*`

## Create Charge

```
POST /v1/flutterwave/charges
```

### Request

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `type` | string | Yes | Charge type (see supported types below) |
| `tx_ref` | string | Yes | Unique transaction reference |
| `amount` | number | Yes | Charge amount |
| `currency` | string | Yes | Currency code (e.g. `KES`, `NGN`, `USD`) |
| `email` | string | Yes | Customer email |
| *...additional fields* | | | Type-specific fields (card number, phone, etc.) |

### Supported Charge Types

`card`, `mpesa`, `mobile_money_ghana`, `mobile_money_uganda`, `mobile_money_franco`, `mobile_money_zambia`, `mobile_money_tanzania`, `mobile_money_rwanda`, `ussd`, `mono`, `account-ach-uk`, `ach_payment`, `bank_transfer`, `voucher_payment`, `enaira`, `applepay`, `fawry_pay`, `googlepay`

### SDK — Card Charge

```typescript
const result = await zync.flutterwave.charges.create({
  type: "card",
  tx_ref: "TX-" + Date.now(),
  amount: 5000,
  currency: "KES",
  email: "customer@example.com",
  card_number: "5531886652142950",
  cvv: "564",
  expiry_month: "09",
  expiry_year: "32",
});
```

### SDK — M-PESA Charge

```typescript
const result = await zync.flutterwave.charges.create({
  type: "mpesa",
  tx_ref: "TX-" + Date.now(),
  amount: 1000,
  currency: "KES",
  email: "customer@example.com",
  phone_number: "254708374149",
});
```

---

## Validate Charge

Complete a charge that requires OTP validation.

```
POST /v1/flutterwave/charges/validate
```

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `otp` | string | Yes | OTP entered by customer |
| `flw_ref` | string | Yes | Flutterwave reference from charge response |

```typescript
await zync.flutterwave.charges.validate({
  otp: "12345",
  flw_ref: "FLW-MOCK-xxx",
});
```

---

## Tokenized Charge

Charge a previously tokenized card.

```
POST /v1/flutterwave/charges/tokenized
```

```typescript
await zync.flutterwave.charges.tokenized({
  token: "flw-t1nf-...",
  currency: "KES",
  country: "KE",
  amount: 2000,
  email: "customer@example.com",
  tx_ref: "TX-TOKEN-" + Date.now(),
});
```
