# KRA Nil Return

File a Nil Return for a tax period when there is no taxable activity to report.

**Scope:** `kra:write`

## Endpoint

```
POST /v1/kra/nil-return
```

## Request

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `taxpayerPin` | string | Yes | KRA PIN of the taxpayer |
| `obligationCode` | string | Yes | Tax obligation (see table below) |
| `month` | string | Yes | Tax period month (`01`-`12`) |
| `year` | string | Yes | Tax period year (e.g. `2026`) |

### Obligation Codes

| Code | Description |
|------|-------------|
| `1` | Income Tax — Individual Resident |
| `2` | Income Tax — Individual Non-Resident |
| `3` | Income Tax — Partnership |
| `4` | Income Tax — Company |
| `5` | Value Added Tax (VAT) |
| `6` | Income Tax — PAYE |
| `7` | Excise Duty |
| `8` | Income Tax — Rent Income (MRI) |

### Example Request

```json
{
  "taxpayerPin": "A521040203F",
  "obligationCode": "5",
  "month": "03",
  "year": "2026"
}
```

## Response

| Field | Type | Description |
|-------|------|-------------|
| `ackNumber` | string | KRA acknowledgment number |

### Example Response

```json
{
  "success": true,
  "data": {
    "ackNumber": "ACK-NIL-2026-000789"
  },
  "meta": {
    "requestId": "...",
    "environment": "sandbox",
    "responseTimeMs": 654
  }
}
```

## Code Examples

### SDK

```typescript
const result = await zync.kra.submitNilReturn({
  taxpayerPin: "A521040203F",
  obligationCode: "5",
  month: "03",
  year: "2026",
});

console.log(`Filed — ACK: ${result.data.ackNumber}`);
```

### cURL

```bash
curl -X POST https://api.zyncapi.com/v1/kra/nil-return \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer zk_sandbox_your_key" \
  -d '{
    "taxpayerPin": "A521040203F",
    "obligationCode": "5",
    "month": "03",
    "year": "2026"
  }'
```

## Error Codes

| Code | Status | Description |
|------|--------|-------------|
| `VALIDATION_ERROR` | 400 | Invalid PIN, obligation code, month, or year |
| `INSUFFICIENT_SCOPE` | 403 | API key missing `kra:write` scope |
| `UPSTREAM_ERROR` | 502 | KRA filing system returned an error |
