# eTIMS Integration

Kenya Revenue Authority Electronic Tax Invoice Management System (eTIMS) — manage invoices, purchases, stock, items, and compliance codes.

## Credential Type

**Dual credentials:**
- **Platform-managed:** `consumerKey`, `consumerSecret` (ZyncAPI handles OAuth)
- **Organization-managed:** Configure these in the dashboard:

| Credential | Description |
|-----------|-------------|
| `tin` | Taxpayer Identification Number (KRA PIN) |
| `bhfId` | Branch ID |
| `dvcSrlNo` | Device Serial Number |
| `cmcKey` | Communication Key |
| `apigeeAppId` | Apigee Application ID |

## Required Scopes

| Scope | Description |
|-------|-------------|
| `etims:*` | All eTIMS operations |

## Endpoints

### Setup
| Method | Path | SDK Method | Description |
|--------|------|-----------|-------------|
| POST | `/v1/etims/setup/initialize` | `etims.initialize()` | Initialize device |
| GET | `/v1/etims/setup/branches` | `etims.listBranches()` | List branches |
| POST | `/v1/etims/setup/users` | `etims.saveBranchUser()` | Save branch user |
| POST | `/v1/etims/setup/insurance` | `etims.saveInsurance()` | Save insurance |

### Customers
| Method | Path | SDK Method | Description |
|--------|------|-----------|-------------|
| POST | `/v1/etims/customers/lookup` | `etims.lookupCustomer()` | Lookup by PIN |
| POST | `/v1/etims/customers/save` | `etims.saveCustomer()` | Save customer |
| GET | `/v1/etims/customers/taxpayer` | `etims.taxpayerInfo()` | Taxpayer info |

### Items
| Method | Path | SDK Method | Description |
|--------|------|-----------|-------------|
| GET | `/v1/etims/items/list` | `etims.listItems()` | List items |
| POST | `/v1/etims/items/save` | `etims.saveItem()` | Save item |
| POST | `/v1/etims/items/composition` | `etims.saveItemComposition()` | Item BOM |

### Invoices
| Method | Path | SDK Method | Description |
|--------|------|-----------|-------------|
| POST | `/v1/etims/invoices/create` | `etims.createInvoice()` | Create invoice |
| GET | `/v1/etims/invoices/list` | `etims.listSales()` | List sales |
| POST | `/v1/etims/invoices/detail` | `etims.getInvoice()` | Invoice detail |

### Purchases
| Method | Path | SDK Method | Description |
|--------|------|-----------|-------------|
| GET | `/v1/etims/purchases/list` | `etims.listPurchases()` | List purchases |
| POST | `/v1/etims/purchases/submit` | `etims.submitPurchase()` | Submit purchase |

### Stock
| Method | Path | SDK Method | Description |
|--------|------|-----------|-------------|
| POST | `/v1/etims/stock/initialize` | `etims.initializeStock()` | Initialize stock |
| POST | `/v1/etims/stock/record` | `etims.recordStock()` | Record movement |
| GET | `/v1/etims/stock/movements` | `etims.listStockMovements()` | List movements |

### Codes
| Method | Path | SDK Method | Description |
|--------|------|-----------|-------------|
| GET | `/v1/etims/codes/list` | `etims.listCodes()` | List codes |
| GET | `/v1/etims/codes/classifications` | `etims.listClassifications()` | Classifications |
| GET | `/v1/etims/codes/notices` | `etims.listNotices()` | Notices |

### Imports
| Method | Path | SDK Method | Description |
|--------|------|-----------|-------------|
| GET | `/v1/etims/imports/list` | `etims.listImports()` | List imports |
| POST | `/v1/etims/imports/convert` | `etims.convertImport()` | Convert import |

## `since` Parameter

Many eTIMS list endpoints accept an optional `since` parameter to fetch records created or modified after a given timestamp (format: `yyyyMMddHHmmss`, default: `20190101000000`).

```typescript
const items = await zync.etims.listItems({ since: "20260301000000" });
```

## Tax Types

| Code | Description | Rate |
|------|-------------|------|
| A | Exempt | 0% |
| B | Standard VAT | 16% |
| C | Zero-rated | 0% |
| D | Non-VAT | 0% |
| E | Reduced | 8% |
