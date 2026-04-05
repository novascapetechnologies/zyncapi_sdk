# M-PESA B2C (Business to Customer)

Send money from your business account to a customer's M-PESA wallet.

**Scope:** `mpesa:b2c`

## Endpoint

```
POST /v1/mpesa/b2c
```

## Request

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `CommandID` | string | Yes | `BusinessPayment`, `SalaryPayment`, or `PromotionPayment` |
| `Amount` | number | Yes | Amount to send (positive integer) |
| `PartyB` | string | Yes | Recipient phone number |
| `Remarks` | string | Yes | Transaction remarks (2-100 chars) |
| `QueueTimeOutURL` | string | Yes | URL for timeout notifications |
| `ResultURL` | string | Yes | URL for result notifications |
| `Occassion` | string | No | Occasion description (max 100 chars) |

### Example Request

```json
{
  "CommandID": "BusinessPayment",
  "Amount": 5000,
  "PartyB": "254708374149",
  "Remarks": "Refund for order 123",
  "QueueTimeOutURL": "https://yourapp.com/mpesa/timeout",
  "ResultURL": "https://yourapp.com/mpesa/result"
}
```

## Code Examples

### SDK

```typescript
const result = await zync.mpesa.b2c({
  CommandID: "BusinessPayment",
  Amount: 5000,
  PartyB: "254708374149",
  Remarks: "Refund for order 123",
  QueueTimeOutURL: "https://yourapp.com/mpesa/timeout",
  ResultURL: "https://yourapp.com/mpesa/result",
});
```

### cURL

```bash
curl -X POST https://api.zyncapi.com/v1/mpesa/b2c \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer zk_sandbox_your_key" \
  -d '{
    "CommandID": "BusinessPayment",
    "Amount": 5000,
    "PartyB": "254708374149",
    "Remarks": "Refund for order 123",
    "QueueTimeOutURL": "https://yourapp.com/mpesa/timeout",
    "ResultURL": "https://yourapp.com/mpesa/result"
  }'
```

## Error Codes

| Code | Status | Description |
|------|--------|-------------|
| `VALIDATION_ERROR` | 400 | Invalid phone number, amount, or missing fields |
| `INSUFFICIENT_SCOPE` | 403 | API key missing `mpesa:b2c` scope |
| `CREDENTIAL_ERROR` | 502 | Missing initiator name or security credential |
| `UPSTREAM_ERROR` | 502 | M-PESA API returned an error |
