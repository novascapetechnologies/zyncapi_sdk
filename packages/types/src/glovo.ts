// ─── Glovo Partner Types ───────────────────────────────
// Public-facing types for the Glovo Partners integration.
// Glovo is a proxy-style integration — most request/response
// shapes are passed through from Glovo's v2 API.

// ─── Orders ────────────────────────────────────────────

export type GlovoOrderStatus =
  | "ACCEPTED"
  | "READY_FOR_PICKUP"
  | "DISPATCHED"
  | "CANCELLED"
  | "UPDATE_CART";

export interface GlovoUpdateOrderRequest {
  order_id: string;
  status: GlovoOrderStatus;
  [key: string]: unknown;
}

// ─── Catalog ───────────────────────────────────────────

export interface GlovoAddCatalogRequest {
  products: Record<string, unknown>[];
  [key: string]: unknown;
}

export interface GlovoBulkUpdateCatalogRequest {
  products: Array<{ sku: string; [key: string]: unknown }>;
  [key: string]: unknown;
}

// ─── Outlets ───────────────────────────────────────────

export type GlovoOutletStatus = "OPEN" | "CLOSED_TODAY" | "CLOSED_UNTIL" | "CHECKIN";

export interface GlovoUpdateOutletStatusRequest {
  status: GlovoOutletStatus;
  [key: string]: unknown;
}

export interface GlovoUpdateOpeningTimesRequest {
  weekly_schedule: Record<string, unknown>;
  [key: string]: unknown;
}

// ─── Promotions ────────────────────────────────────────

export interface GlovoUpsertPromotionRequest {
  name: string;
  type: "STRIKETHROUGH";
  vendors: string[];
  conditions: Record<string, unknown>;
  discount: Record<string, unknown>[];
  [key: string]: unknown;
}
