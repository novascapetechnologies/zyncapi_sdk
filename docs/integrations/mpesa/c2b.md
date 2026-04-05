# M-PESA C2B (Customer to Business)

Register confirmation/validation URLs and simulate C2B payments.

## Register URLs

Register your confirmation and validation URLs with M-PESA.

**Scope:** `mpesa:c2b`

### Endpoint

```
POST /v1/mpesa/c2b/register
```

### Request

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `ResponseType` | string | Yes | `Completed` or `Cancelled` |
| `ConfirmationURL` | string | Yes | URL for payment confirmation callbacks |
| `ValidationURL` | string | Yes | URL for payment validation callbacks |

### SDK

```typescript
await zync.mpesa.c2bRegister({
  ResponseType: "Completed",
  ConfirmationURL: "https://yourapp.com/mpesa/confirm",
  ValidationURL: "https://yourapp.com/mpesa/validate",
});
```

---

## Simulate Payment

Simulate a C2B payment (sandbox only).

**Scope:** `mpesa:c2b`

### Endpoint

```
POST /v1/mpesa/c2b/simulate
```

### Request

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `CommandID` | string | Yes | `CustomerPayBillOnline` or `CustomerBuyGoodsOnline` |
| `Amount` | number | Yes | Payment amount |
| `Msisdn` | string | Yes | Customer phone number |
| `BillRefNumber` | string | No | Bill/account reference (max 20 chars) |

### SDK

```typescript
await zync.mpesa.c2bSimulate({
  CommandID: "CustomerPayBillOnline",
  Amount: 500,
  Msisdn: "254708374149",
  BillRefNumber: "INV-002",
});
```

### cURL

```bash
curl -X POST https://api.zyncapi.com/v1/mpesa/c2b/simulate \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer zk_sandbox_your_key" \
  -d '{
    "CommandID": "CustomerPayBillOnline",
    "Amount": 500,
    "Msisdn": "254708374149",
    "BillRefNumber": "INV-002"
  }'
```
