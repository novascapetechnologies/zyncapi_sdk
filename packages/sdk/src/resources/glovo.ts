import type {
  ZyncApiResponse,
  GlovoUpdateOrderRequest,
  GlovoAddCatalogRequest,
  GlovoBulkUpdateCatalogRequest,
  GlovoUpdateOutletStatusRequest,
  GlovoUpdateOpeningTimesRequest,
  GlovoUpsertPromotionRequest,
} from "@zyncapi/types";
import type { BaseClient } from "../client";

export class GlovoResource {
  constructor(private client: BaseClient) {}

  // ─── Orders ────────────────────────────────────────

  /** List orders for a chain. */
  async listOrders(chainId: string, query?: Record<string, string>): Promise<ZyncApiResponse> {
    return this.client.get(`/v1/glovo/chains/${chainId}/orders`, query);
  }

  /** Get order details. */
  async getOrder(chainId: string, orderId: string): Promise<ZyncApiResponse> {
    return this.client.get(`/v1/glovo/chains/${chainId}/orders/${orderId}`);
  }

  /** Update an order's status. */
  async updateOrder(chainId: string, params: GlovoUpdateOrderRequest): Promise<ZyncApiResponse> {
    return this.client.put(`/v1/glovo/chains/${chainId}/orders/${params.order_id}`, params);
  }

  /** Cancel an order. */
  async cancelOrder(chainId: string, orderId: string, reason?: string): Promise<ZyncApiResponse> {
    return this.client.put(`/v1/glovo/chains/${chainId}/orders/${orderId}`, {
      order_id: orderId,
      status: "CANCELLED",
      cancel_reason: reason,
    });
  }

  // ─── Chains ────────────────────────────────────────

  /** List available chains. */
  async listChains(query?: Record<string, string>): Promise<ZyncApiResponse> {
    return this.client.get("/v1/glovo/chains", query);
  }

  // ─── Catalog ───────────────────────────────────────

  /** Add products to a store's catalog. */
  async addCatalog(chainId: string, storeId: string, params: GlovoAddCatalogRequest): Promise<ZyncApiResponse> {
    return this.client.post(`/v1/glovo/chains/${chainId}/stores/${storeId}/catalog`, params);
  }

  /** Bulk update catalog products. */
  async bulkUpdateCatalog(chainId: string, storeId: string, params: GlovoBulkUpdateCatalogRequest): Promise<ZyncApiResponse> {
    return this.client.put(`/v1/glovo/chains/${chainId}/stores/${storeId}/catalog`, params);
  }

  /** Patch a single catalog product. */
  async patchCatalogProduct(chainId: string, storeId: string, productSku: string, params: Record<string, unknown>): Promise<ZyncApiResponse> {
    return this.client.put(`/v1/glovo/chains/${chainId}/stores/${storeId}/catalog/${productSku}`, params);
  }

  // ─── Outlets ───────────────────────────────────────

  /** Update an outlet's operational status. */
  async updateOutletStatus(chainId: string, storeId: string, params: GlovoUpdateOutletStatusRequest): Promise<ZyncApiResponse> {
    return this.client.put(`/v1/glovo/chains/${chainId}/stores/${storeId}/status`, params);
  }

  /** Update an outlet's opening times. */
  async updateOpeningTimes(chainId: string, storeId: string, params: GlovoUpdateOpeningTimesRequest): Promise<ZyncApiResponse> {
    return this.client.put(`/v1/glovo/chains/${chainId}/stores/${storeId}/opening-times`, params);
  }

  // ─── Promotions ────────────────────────────────────

  /** Create or update a promotion. */
  async upsertPromotion(params: GlovoUpsertPromotionRequest): Promise<ZyncApiResponse> {
    return this.client.post("/v1/glovo/promotions", params);
  }
}
