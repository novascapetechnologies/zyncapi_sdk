# M-PESA B2B (Business to Business)

Make business-to-business payments via PayBill or Buy Goods.

**Scope:** `mpesa:b2b`

## B2B PayBill

### Endpoint

```
POST /v1/mpesa/b2b/paybill
```

### Request

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `Amount` | number | Yes | Amount to send |
| `PartyB` | string | Yes | Receiver shortcode (5-7 digits) |
| `AccountReference` | string | Yes | Account reference (max 13 chars) |
| `Remarks` | string | Yes | Remarks (2-100 chars) |
| `QueueTimeOutURL` | string | Yes | Timeout callback URL |
| `ResultURL` | string | Yes | Result callback URL |
| `Requester` | string | No | Phone number of the requester |

### SDK

```typescript
const result = await zync.mpesa.b2bPaybill({
  Amount: 10000,
  PartyB: "600000",
  AccountReference: "ACC-001",
  Remarks: "Supplier payment",
  QueueTimeOutURL: "https://yourapp.com/mpesa/timeout",
  ResultURL: "https://yourapp.com/mpesa/result",
});
```

---

## B2B Buy Goods

### Endpoint

```
POST /v1/mpesa/b2b/buygoods
```

### Request

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `Amount` | number | Yes | Amount to send |
| `PartyB` | string | Yes | Till number (5-7 digits) |
| `AccountReference` | string | No | Account reference (max 13 chars) |
| `Remarks` | string | Yes | Remarks (2-100 chars) |
| `QueueTimeOutURL` | string | Yes | Timeout callback URL |
| `ResultURL` | string | Yes | Result callback URL |
| `Requester` | string | No | Phone number of the requester |

### SDK

```typescript
const result = await zync.mpesa.b2bBuyGoods({
  Amount: 10000,
  PartyB: "600000",
  Remarks: "Stock purchase",
  QueueTimeOutURL: "https://yourapp.com/mpesa/timeout",
  ResultURL: "https://yourapp.com/mpesa/result",
});
```
