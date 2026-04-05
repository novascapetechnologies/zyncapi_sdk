# Flutterwave Transactions

Query, verify, and manage transactions.

**Scope:** `flw:*`

## List Transactions

```
GET /v1/flutterwave/transactions
```

Query params: `from`, `to`, `page`, `status`, `currency`, `customer_email`

```typescript
const result = await zync.flutterwave.transactions.list({
  from: "2026-01-01",
  to: "2026-03-31",
  status: "successful",
});
```

## Verify Transaction

```
GET /v1/flutterwave/transactions/:id/verify
```

```typescript
const result = await zync.flutterwave.transactions.verify("123456");
```

## Verify by Reference

```
GET /v1/flutterwave/transactions/verify-by-ref
```

```typescript
const result = await zync.flutterwave.transactions.verifyByRef("TX-abc123");
```

## Get Transaction Fee

```
GET /v1/flutterwave/transactions/fee
```

```typescript
const result = await zync.flutterwave.transactions.fee({
  amount: "5000",
  currency: "KES",
});
```

## Get Transaction Events

```
GET /v1/flutterwave/transactions/:id/events
```

```typescript
const result = await zync.flutterwave.transactions.events("123456");
```

## Resend Webhook

```
POST /v1/flutterwave/transactions/:id/resend-hook
```

```typescript
await zync.flutterwave.transactions.resendHook("123456");
```

## Refund Transaction

```
POST /v1/flutterwave/transactions/:id/refund
```

```typescript
await zync.flutterwave.transactions.refund("123456", { amount: 1000 });
// Or full refund:
await zync.flutterwave.transactions.refund("123456");
```
