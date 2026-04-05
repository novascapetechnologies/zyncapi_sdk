# Glovo Partners Integration

Glovo Partners API — manage orders, catalog, outlets, and promotions for your restaurant/store on Glovo.

## Credential Type

**Organization-managed** — Provide your Glovo credentials in the dashboard:

| Credential | Description |
|-----------|-------------|
| `clientId` | Glovo API client ID |
| `clientSecret` | Glovo API client secret |
| `webhookToken` | Webhook verification token (optional) |

## Required Scopes

| Scope | Description |
|-------|-------------|
| `glovo:*` | All Glovo operations |

## Endpoints

### Orders
| Method | Path | SDK Method | Description |
|--------|------|-----------|-------------|
| GET | `/v1/glovo/chains/:chainId/orders` | `glovo.listOrders()` | List orders |
| GET | `/v1/glovo/chains/:chainId/orders/:orderId` | `glovo.getOrder()` | Get order details |
| PUT | `/v1/glovo/chains/:chainId/orders/:orderId` | `glovo.updateOrder()` | Update order status |

### Chains
| Method | Path | SDK Method | Description |
|--------|------|-----------|-------------|
| GET | `/v1/glovo/chains` | `glovo.listChains()` | List chains |

### Catalog
| Method | Path | SDK Method | Description |
|--------|------|-----------|-------------|
| POST | `/v1/glovo/chains/:chainId/stores/:storeId/catalog` | `glovo.addCatalog()` | Add products |
| PUT | `/v1/glovo/chains/:chainId/stores/:storeId/catalog` | `glovo.bulkUpdateCatalog()` | Bulk update |
| PUT | `/v1/glovo/chains/:chainId/stores/:storeId/catalog/:sku` | `glovo.patchCatalogProduct()` | Patch product |

### Outlets
| Method | Path | SDK Method | Description |
|--------|------|-----------|-------------|
| PUT | `/v1/glovo/chains/:chainId/stores/:storeId/status` | `glovo.updateOutletStatus()` | Update status |
| PUT | `/v1/glovo/chains/:chainId/stores/:storeId/opening-times` | `glovo.updateOpeningTimes()` | Update hours |

### Promotions
| Method | Path | SDK Method | Description |
|--------|------|-----------|-------------|
| POST | `/v1/glovo/promotions` | `glovo.upsertPromotion()` | Create/update promotion |

## Order Status Flow

```
ACCEPTED → READY_FOR_PICKUP → DISPATCHED
         → CANCELLED (at any point)
         → UPDATE_CART (modify items)
```

### SDK Example

```typescript
// List orders
const orders = await zync.glovo.listOrders("my-chain-id");

// Accept an order
await zync.glovo.updateOrder("my-chain-id", {
  order_id: "order-123",
  status: "ACCEPTED",
});

// Mark as ready
await zync.glovo.updateOrder("my-chain-id", {
  order_id: "order-123",
  status: "READY_FOR_PICKUP",
});

// Cancel with reason
await zync.glovo.cancelOrder("my-chain-id", "order-123", "Out of stock");
```
