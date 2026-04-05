# KRA Invoice Checker

Verify an eTIMS electronic invoice and retrieve its full details.

**Scope:** `kra:read`

## Endpoint

```
POST /v1/kra/invoice-checker
```

## Request

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `invoiceNumber` | string | Yes | The eTIMS invoice/control unit number |
| `invoiceDate` | string | Yes | Invoice date in `YYYY-MM-DD` format |

### Example Request

```json
{
  "invoiceNumber": "CU0100001234",
  "invoiceDate": "2026-03-15"
}
```

## Response

| Field | Type | Description |
|-------|------|-------------|
| `salesDate` | string | Date of sale |
| `transmissionDate` | string | Date transmitted to eTIMS |
| `invoiceDate` | string | Invoice date |
| `totalItemCount` | number | Number of items |
| `supplierPin` | string | Supplier's KRA PIN |
| `supplierName` | string | Supplier's registered name |
| `deviceSerialNumber` | string | eTIMS device serial number |
| `customerPin` | string\|null | Customer's KRA PIN (if provided) |
| `customerName` | string\|null | Customer's name (if provided) |
| `controlUnitInvoiceNumber` | string | eTIMS control unit invoice number |
| `traderSystemInvoiceNumber` | string | Trader's own invoice number |
| `totalInvoiceAmount` | number | Total invoice amount |
| `totalTaxableAmount` | number | Total taxable amount |
| `totalTaxAmount` | number | Total tax amount |
| `exemptionCertificateNo` | string\|null | Tax exemption certificate (if applicable) |
| `totalDiscountAmount` | number | Total discount |
| `itemDetails` | array | Line item details |

### Example Response

```json
{
  "success": true,
  "data": {
    "salesDate": "2026-03-15",
    "transmissionDate": "2026-03-15",
    "invoiceDate": "2026-03-15",
    "totalItemCount": 2,
    "supplierPin": "A123456789B",
    "supplierName": "ACME SUPPLIES LTD",
    "deviceSerialNumber": "DEV001234",
    "customerPin": "P987654321C",
    "customerName": "JANE DOE",
    "controlUnitInvoiceNumber": "CU0100001234",
    "traderSystemInvoiceNumber": "INV-2026-0042",
    "totalInvoiceAmount": 11600,
    "totalTaxableAmount": 10000,
    "totalTaxAmount": 1600,
    "exemptionCertificateNo": null,
    "totalDiscountAmount": 0,
    "itemDetails": []
  },
  "meta": {
    "requestId": "...",
    "environment": "sandbox",
    "responseTimeMs": 512
  }
}
```

## Code Examples

### SDK

```typescript
const result = await zync.kra.checkInvoice({
  invoiceNumber: "CU0100001234",
  invoiceDate: "2026-03-15",
});
```

### cURL

```bash
curl -X POST https://api.zyncapi.com/v1/kra/invoice-checker \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer zk_sandbox_your_key" \
  -d '{"invoiceNumber": "CU0100001234", "invoiceDate": "2026-03-15"}'
```

## Error Codes

| Code | Status | Description |
|------|--------|-------------|
| `VALIDATION_ERROR` | 400 | Missing fields or invalid date format |
| `INSUFFICIENT_SCOPE` | 403 | API key missing `kra:read` scope |
| `UPSTREAM_ERROR` | 502 | KRA API error or invoice not found |
