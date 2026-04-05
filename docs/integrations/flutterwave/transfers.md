# Flutterwave Transfers

Send money to bank accounts and mobile wallets.

**Scope:** `flw:*`

## Create Transfer

```
POST /v1/flutterwave/transfers
```

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `account_bank` | string | Yes | Bank code |
| `account_number` | string | Yes | Account number |
| `amount` | number | Yes | Amount to transfer |
| `narration` | string | Yes | Transfer description |
| `currency` | string | Yes | Currency code |
| `reference` | string | Yes | Unique reference |

```typescript
const result = await zync.flutterwave.transfers.create({
  account_bank: "044",
  account_number: "0690000040",
  amount: 5000,
  narration: "Payment for services",
  currency: "NGN",
  reference: "TRF-" + Date.now(),
});
```

## Bulk Transfer

```
POST /v1/flutterwave/transfers/bulk
```

```typescript
await zync.flutterwave.transfers.bulk({
  title: "March Payroll",
  bulk_data: [
    { account_bank: "044", account_number: "0690000040", amount: 50000, currency: "NGN", narration: "Salary", reference: "SAL-001" },
    { account_bank: "044", account_number: "0690000041", amount: 45000, currency: "NGN", narration: "Salary", reference: "SAL-002" },
  ],
});
```

## List Transfers

```
GET /v1/flutterwave/transfers
```

```typescript
const result = await zync.flutterwave.transfers.list({ status: "SUCCESSFUL" });
```

## Get Transfer

```
GET /v1/flutterwave/transfers/:id
```

```typescript
const result = await zync.flutterwave.transfers.get("123456");
```

## Get Transfer Fee

```
GET /v1/flutterwave/transfers/fee
```

```typescript
const result = await zync.flutterwave.transfers.fee({ amount: "5000", currency: "NGN" });
```

## Get Exchange Rates

```
GET /v1/flutterwave/transfers/rates
```

```typescript
const result = await zync.flutterwave.transfers.rates({
  source: "NGN",
  destination: "KES",
  amount: "10000",
});
```
