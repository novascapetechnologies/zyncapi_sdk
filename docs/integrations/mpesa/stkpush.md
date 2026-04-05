# M-PESA STK Push

Initiate a Lipa Na M-PESA Online (STK Push) payment prompt on the customer's phone.

**Scope:** `mpesa:stkpush`

## Endpoint

```
POST /v1/mpesa/stkpush
```

## Request

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `PhoneNumber` | string | Yes | Customer phone number (accepts `07XX`, `+254XX`, `254XX`) |
| `Amount` | number | Yes | Amount to charge (positive integer) |
| `AccountReference` | string | Yes | Account/order reference (max 12 chars) |
| `TransactionDesc` | string | Yes | Transaction description (max 13 chars) |
| `CallBackURL` | string | Yes | URL to receive payment result callback |
| `TransactionType` | string | No | `CustomerPayBillOnline` (default) or `CustomerBuyGoodsOnline` |

### Example Request

```json
{
  "PhoneNumber": "254708374149",
  "Amount": 100,
  "AccountReference": "INV-001",
  "TransactionDesc": "Payment",
  "CallBackURL": "https://yourapp.com/mpesa/callback"
}
```

## Response

| Field | Type | Description |
|-------|------|-------------|
| `MerchantRequestID` | string | M-PESA merchant request identifier |
| `CheckoutRequestID` | string | Checkout request identifier (use to query status) |
| `ResponseCode` | string | `0` = success |
| `ResponseDescription` | string | Description of the result |
| `CustomerMessage` | string | Message shown to the customer |

### Example Response

```json
{
  "success": true,
  "data": {
    "MerchantRequestID": "29115-34620561-1",
    "CheckoutRequestID": "ws_CO_191220191020363925",
    "ResponseCode": "0",
    "ResponseDescription": "Success. Request accepted for processing",
    "CustomerMessage": "Success. Request accepted for processing"
  },
  "meta": {
    "requestId": "...",
    "environment": "sandbox",
    "responseTimeMs": 1234
  }
}
```

## Code Examples

### SDK

```typescript
const result = await zync.mpesa.stkPush({
  PhoneNumber: "254708374149",
  Amount: 100,
  AccountReference: "INV-001",
  TransactionDesc: "Payment",
  CallBackURL: "https://yourapp.com/mpesa/callback",
});

// Query status later
const status = await zync.mpesa.stkPushQuery({
  CheckoutRequestID: result.data.CheckoutRequestID,
});
```

### cURL

```bash
curl -X POST https://api.zyncapi.com/v1/mpesa/stkpush \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer zk_sandbox_your_key" \
  -d '{
    "PhoneNumber": "254708374149",
    "Amount": 100,
    "AccountReference": "INV-001",
    "TransactionDesc": "Payment",
    "CallBackURL": "https://yourapp.com/mpesa/callback"
  }'
```

## Error Codes

| Code | Status | Description |
|------|--------|-------------|
| `VALIDATION_ERROR` | 400 | Invalid phone number, amount, or missing fields |
| `INSUFFICIENT_SCOPE` | 403 | API key missing `mpesa:stkpush` scope |
| `CREDENTIAL_ERROR` | 502 | Missing M-PESA credentials or invalid passkey |
| `UPSTREAM_ERROR` | 502 | M-PESA API returned an error |
