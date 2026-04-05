# KRA WHT PRN Generation

Generate a Withholding Tax Payment Registration Number (PRN) for one or more transactions.

**Scope:** `kra:write`

## Endpoint

```
POST /v1/kra/wht-prn
```

## Request

### Transaction Header

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `withholderPin` | string | Yes | KRA PIN of the withholding agent |
| `transactionUniqueNo` | string | Yes | Unique transaction reference |
| `noOfTransactions` | number | Yes | Must equal `transactionDetails.length` |
| `taxObligation` | string | Yes | Tax obligation code |
| `taxPeriodFrom` | string | Yes | Period start (`YYYY-MM-DDTHH:MM:SS`) |
| `taxPeriodTo` | string | Yes | Period end (`YYYY-MM-DDTHH:MM:SS`) |
| `totalGrossAmount` | number | Yes | Sum of all gross amounts |
| `totalTaxAmount` | number | Yes | Sum of all tax amounts |

### Transaction Details (array)

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `natureOfTransaction` | string | Yes | `WHT_3000` (goods), `WHT_0900` (contractual), `WHT_0401` (professional) |
| `residentialStatus` | string | Yes | `R` (resident) or `NR` (non-resident) |
| `country` | string | Yes | ISO 3166-1 alpha-2 (e.g. `KE`) |
| `paymentDate` | string | Yes | `YYYY-MM-DDTHH:MM:SS` |
| `withholdeePin` | string | Yes | KRA PIN of the payee |
| `invoiceNo` | string | Yes | Invoice number |
| `invoiceDate` | string | Yes | `YYYY-MM-DDTHH:MM:SS` |
| `grossAmount` | number | Yes | Gross payment amount |
| `taxRate` | number | Yes | WHT rate applied |
| `taxAmount` | number | Yes | Withheld tax amount |
| `withholdeeName` | string | Yes | Payee's name |
| `withholdeeEmail` | string | Yes | Payee's email |
| `withholdeeAddress` | string | Yes | Payee's address |

### Example Request

```json
{
  "transactionHeader": {
    "withholderPin": "A000000000M",
    "transactionUniqueNo": "WHT-2026-001",
    "noOfTransactions": 1,
    "taxObligation": "WHT",
    "taxPeriodFrom": "2026-03-01T00:00:00",
    "taxPeriodTo": "2026-03-31T23:59:59",
    "totalGrossAmount": 100000,
    "totalTaxAmount": 3000
  },
  "transactionDetails": [
    {
      "natureOfTransaction": "WHT_3000",
      "residentialStatus": "R",
      "country": "KE",
      "paymentDate": "2026-03-15T10:00:00",
      "withholdeePin": "P000000000L",
      "invoiceNo": "INV-001",
      "invoiceDate": "2026-03-10T00:00:00",
      "grossAmount": 100000,
      "taxRate": 3,
      "taxAmount": 3000,
      "withholdeeName": "Supplier Ltd",
      "withholdeeEmail": "accounts@supplier.co.ke",
      "withholdeeAddress": "Nairobi, Kenya"
    }
  ]
}
```

## Response

| Field | Type | Description |
|-------|------|-------------|
| `prnNumber` | string | Payment Registration Number |
| `prnDate` | string | Date PRN was generated |
| `prnAmount` | number | Total amount on the PRN |

## Code Examples

### SDK

```typescript
const result = await zync.kra.submitWhtPrn({
  transactionHeader: {
    withholderPin: "A000000000M",
    transactionUniqueNo: "WHT-2026-001",
    noOfTransactions: 1,
    taxObligation: "WHT",
    taxPeriodFrom: "2026-03-01T00:00:00",
    taxPeriodTo: "2026-03-31T23:59:59",
    totalGrossAmount: 100000,
    totalTaxAmount: 3000,
  },
  transactionDetails: [
    {
      natureOfTransaction: "WHT_3000",
      residentialStatus: "R",
      country: "KE",
      paymentDate: "2026-03-15T10:00:00",
      withholdeePin: "P000000000L",
      invoiceNo: "INV-001",
      invoiceDate: "2026-03-10T00:00:00",
      grossAmount: 100000,
      taxRate: 3,
      taxAmount: 3000,
      withholdeeName: "Supplier Ltd",
      withholdeeEmail: "accounts@supplier.co.ke",
      withholdeeAddress: "Nairobi, Kenya",
    },
  ],
});

console.log(`PRN: ${result.data.prnNumber}`);
```

## Error Codes

| Code | Status | Description |
|------|--------|-------------|
| `VALIDATION_ERROR` | 400 | Invalid fields or `noOfTransactions` mismatch |
| `INSUFFICIENT_SCOPE` | 403 | API key missing `kra:write` scope |
| `UPSTREAM_ERROR` | 502 | KRA PRN generation failed |
