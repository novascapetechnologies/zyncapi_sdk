# SDK Examples

## KRA — Check a PIN

```typescript
const result = await zync.kra.checkPin({ pin: "A744610021G" });

if (result.success) {
  console.log(`${result.data.taxpayerName} — ${result.data.pinStatus}`);
}
```

## KRA — File a Nil Return

```typescript
const result = await zync.kra.submitNilReturn({
  taxpayerPin: "A521040203F",
  obligationCode: "5", // VAT
  month: "03",
  year: "2026",
});

console.log(`Acknowledgment: ${result.data.ackNumber}`);
```

## M-PESA — STK Push

```typescript
const result = await zync.mpesa.stkPush({
  PhoneNumber: "254708374149",
  Amount: 100,
  AccountReference: "INV-001",
  TransactionDesc: "Payment",
  CallBackURL: "https://yourapp.com/mpesa/callback",
});

console.log(`Checkout ID: ${result.data.CheckoutRequestID}`);
```

## Flutterwave — Charge a Card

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

## Flutterwave — Create a Transfer

```typescript
const result = await zync.flutterwave.transfers.create({
  account_bank: "044",
  account_number: "0690000040",
  amount: 5000,
  narration: "Salary payment",
  currency: "NGN",
  reference: "SAL-" + Date.now(),
});
```

## eTIMS — Create an Invoice

```typescript
const result = await zync.etims.createInvoice({
  invoiceNumber: 1001,
  traderInvoiceNumber: "INV-1001",
  receiptType: "sale",
  paymentMethod: "mobile_money",
  invoiceStatus: "approved",
  saleDate: "20260401120000",
  validatedAt: "20260401120000",
  totalItems: 1,
  taxableAmountB: 8621,
  taxRateB: 16,
  taxAmountB: 1379,
  totalTaxableAmount: 8621,
  totalTaxAmount: 1379,
  totalAmount: 10000,
  items: [
    {
      classificationCode: "8010101",
      name: "Consulting Service",
      packagingUnit: "NT",
      package: 1,
      quantityUnit: "U",
      quantity: 1,
      unitPrice: 10000,
      supplyAmount: 10000,
      taxType: "B",
      taxableAmount: 8621,
      taxAmount: 1379,
      totalAmount: 10000,
    },
  ],
});
```

## SHA — Check Eligibility

```typescript
const result = await zync.sha.checkEligibility({
  identificationType: "National ID",
  identificationNumber: "12345678",
});
```

## SHA — Submit a Claim

```typescript
const result = await zync.sha.submitClaim({
  mode: "simplified",
  patientId: "CR-12345",
  patientName: "Jane Wanjiku",
  gender: "female",
  birthDate: "1990-05-15",
  diagnosis: [
    { code: "BA00", display: "Malaria, confirmed" },
  ],
  items: [
    {
      interventionCode: "SHA-001",
      servicedDate: "2026-04-01",
      quantity: 1,
      unitPrice: 2500,
      category: "procedure",
    },
  ],
  billablePeriod: {
    start: "2026-04-01",
    end: "2026-04-01",
  },
});
```

## Glovo — List Orders

```typescript
const result = await zync.glovo.listOrders("my-chain-id");
```

## Error Handling Pattern

```typescript
import ZyncAPI, { ZyncAPIError } from "@zyncapi/sdk";

try {
  const result = await zync.kra.checkPin({ pin: "INVALID" });
} catch (err) {
  if (err instanceof ZyncAPIError) {
    if (err.code === "UPSTREAM_ERROR") {
      // KRA might be down — retry later
    }
    console.error(`[${err.code}] ${err.message} (request: ${err.requestId})`);
  }
}
```
