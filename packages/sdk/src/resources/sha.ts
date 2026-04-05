import type {
  ZyncApiResponse,
  ShaInterventionSearchRequest,
  ShaIchiSearchRequest,
  ShaLoincSearchRequest,
  ShaIcd11SearchRequest,
  ShaActiveComponentSearchRequest,
  ShaProductSearchRequest,
  ShaClientRegisterRequest,
  ShaClientLookupRequest,
  ShaClientUpdateRequest,
  ShaEligibilityCheckRequest,
  ShaClaimSubmitRequest,
  ShaClaimStatusRequest,
  ShaFacilitySearchRequest,
  ShaPractitionerSearchRequest,
} from "@zyncapi/types";
import type { BaseClient } from "../client";

export class ShaResource {
  constructor(private client: BaseClient) {}

  // ─── Terminology ───────────────────────────────────

  /** Search SHA interventions. */
  async searchInterventions(params: ShaInterventionSearchRequest): Promise<ZyncApiResponse> {
    return this.client.post("/v1/sha/terminology/interventions", params);
  }

  /** Search ICHI procedure codes. */
  async searchIchi(params: ShaIchiSearchRequest): Promise<ZyncApiResponse> {
    return this.client.post("/v1/sha/terminology/ichi", params);
  }

  /** Search LOINC lab codes. */
  async searchLoinc(params: ShaLoincSearchRequest): Promise<ZyncApiResponse> {
    return this.client.post("/v1/sha/terminology/loinc", params);
  }

  /** Search ICD-11 diagnosis codes. */
  async searchIcd11(params: ShaIcd11SearchRequest): Promise<ZyncApiResponse> {
    return this.client.post("/v1/sha/terminology/icd11", params);
  }

  /** Search active drug components. */
  async searchActiveComponents(params: ShaActiveComponentSearchRequest): Promise<ZyncApiResponse> {
    return this.client.post("/v1/sha/terminology/active-components", params);
  }

  /** Search pharmaceutical products. */
  async searchProducts(params: ShaProductSearchRequest): Promise<ZyncApiResponse> {
    return this.client.post("/v1/sha/terminology/products", params);
  }

  // ─── Client Registry ──────────────────────────────

  /** Register a new client with SHA. */
  async registerClient(params: ShaClientRegisterRequest): Promise<ZyncApiResponse> {
    return this.client.post("/v1/sha/clients/register", params);
  }

  /** Look up a client by identification. */
  async lookupClient(params: ShaClientLookupRequest): Promise<ZyncApiResponse> {
    return this.client.post("/v1/sha/clients/lookup", params);
  }

  /** Update a client's details. */
  async updateClient(params: ShaClientUpdateRequest): Promise<ZyncApiResponse> {
    return this.client.post("/v1/sha/clients/update", params);
  }

  // ─── Eligibility ──────────────────────────────────

  /** Check a client's eligibility for SHA benefits. */
  async checkEligibility(params: ShaEligibilityCheckRequest): Promise<ZyncApiResponse> {
    return this.client.post("/v1/sha/eligibility/check", params);
  }

  // ─── Claims ────────────────────────────────────────

  /** Submit a claim to SHA (simplified or raw FHIR bundle). */
  async submitClaim(params: ShaClaimSubmitRequest): Promise<ZyncApiResponse> {
    return this.client.post("/v1/sha/claims/submit", params);
  }

  /** Check the status of a submitted claim. */
  async claimStatus(params: ShaClaimStatusRequest): Promise<ZyncApiResponse> {
    return this.client.post("/v1/sha/claims/status", params);
  }

  // ─── Facilities & Practitioners ────────────────────

  /** Search for health facilities. */
  async searchFacilities(params: ShaFacilitySearchRequest): Promise<ZyncApiResponse> {
    return this.client.post("/v1/sha/facilities/search", params);
  }

  /** Search for health practitioners. */
  async searchPractitioners(params: ShaPractitionerSearchRequest): Promise<ZyncApiResponse> {
    return this.client.post("/v1/sha/practitioners/search", params);
  }
}
