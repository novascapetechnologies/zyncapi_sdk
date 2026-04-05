# KRA TOT Return

Submit a Turnover Tax (TOT) return filing and receive a Payment Registration Number (PRN).

**Scope:** `kra:write`

## Endpoint

```
POST /v1/kra/tot-return
```

## Request

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `taxpayerPin` | string | Yes | KRA PIN of the taxpayer |
| `month` | string | Yes | Tax period month (`01`-`12`) |
| `year` | string | Yes | Tax period year (e.g. `2026`) |
| `grossTurnover` | number | Yes | Gross turnover amount (positive number) |

### Example Request

```json
{
  "taxpayerPin": "A521040203F",
  "month": "03",
  "year": "2026",
  "grossTurnover": 250000
}
```

## Response

| Field | Type | Description |
|-------|------|-------------|
| `ackNumber` | string | KRA acknowledgment number |
| `prn` | string | Payment Registration Number |
| `computedTax` | number | Tax computed by KRA |
| `utilizedCredit` | number | Tax credits applied |
| `taxPayable` | number | Net tax payable |

### Example Response

```json
{
  "success": true,
  "data": {
    "ackNumber": "ACK-2026-000123",
    "prn": "PRN-2026-000456",
    "computedTax": 3750,
    "utilizedCredit": 0,
    "taxPayable": 3750
  },
  "meta": {
    "requestId": "...",
    "environment": "sandbox",
    "responseTimeMs": 890
  }
}
```

## Code Examples

### SDK

```typescript
const result = await zync.kra.submitTotReturn({
  taxpayerPin: "A521040203F",
  month: "03",
  year: "2026",
  grossTurnover: 250000,
});

console.log(`PRN: ${result.data.prn}, Tax: KES ${result.data.taxPayable}`);
```

### cURL

```bash
curl -X POST https://api.zyncapi.com/v1/kra/tot-return \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer zk_sandbox_your_key" \
  -d '{
    "taxpayerPin": "A521040203F",
    "month": "03",
    "year": "2026",
    "grossTurnover": 250000
  }'
```

## Error Codes

| Code | Status | Description |
|------|--------|-------------|
| `VALIDATION_ERROR` | 400 | Invalid PIN format, month, year, or turnover |
| `INSUFFICIENT_SCOPE` | 403 | API key missing `kra:write` scope |
| `UPSTREAM_ERROR` | 502 | KRA filing system returned an error |
