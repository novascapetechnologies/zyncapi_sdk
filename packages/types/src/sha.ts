// ─── SHA (Social Health Authority) Types ───────────────
// Public-facing types for Kenya's Social Health Authority
// (formerly NHIF) integration.

// ─── Identification ────────────────────────────────────

export type ShaIdentificationType =
  | "National ID"
  | "KRA PIN"
  | "Mandate Number"
  | "Temporary ID"
  | "SHA Number"
  | "Household Number"
  | "Birth Notification"
  | "Refugee ID"
  | "Alien ID"
  | "Passport"
  | "Birth Certificate";

// ─── Terminology Search ────────────────────────────────

export interface ShaInterventionSearchRequest {
  search?: string;
  interventionCode?: string;
  observationCode?: string;
}

export interface ShaIchiSearchRequest {
  search?: string;
  idCode?: string;
  code?: string;
  target?: string;
  action?: string;
  mean?: string;
}

export interface ShaLoincSearchRequest {
  search: string;
}

export interface ShaIcd11SearchRequest {
  search?: string;
  icd11Code?: string;
}

export interface ShaActiveComponentSearchRequest {
  search?: string;
  exactMatch?: boolean;
  activeComponentId?: number;
}

export interface ShaProductSearchRequest {
  search?: string;
  productId?: number;
  genericConceptId?: number;
  formId?: number;
  routeId?: number;
}

// ─── Client Registry ───────────────────────────────────

export interface ShaClientRegisterRequest {
  encryptedPin: string;
  identificationNumber: string;
  identificationType: string;
}

export interface ShaClientLookupRequest {
  identificationType: string;
  identificationNumber: string;
}

export interface ShaClientUpdateRequest {
  clientId: string;
  encryptedPin: string;
  email?: string;
  phone?: string;
  county?: string;
  subCounty?: string;
  ward?: string;
}

// ─── Eligibility ───────────────────────────────────────

export interface ShaEligibilityCheckRequest {
  identificationType: string;
  identificationNumber: string;
}

// ─── Claims ────────────────────────────────────────────

export type ShaClaimItemCategory = "procedure" | "medication" | "device" | "service";

export interface ShaClaimDiagnosis {
  code: string;
  display: string;
}

export interface ShaClaimItem {
  interventionCode: string;
  servicedDate: string;
  quantity: number;
  unitPrice: number;
  category?: ShaClaimItemCategory;
}

export interface ShaClaimSubmitSimplifiedRequest {
  mode?: "simplified";
  claimId?: string;
  patientId: string;
  patientName: string;
  gender: "male" | "female" | "other";
  birthDate: string;
  facilityName?: string;
  facilityLevel?: number;
  claimSubType?: "op" | "ip";
  schemeCategoryCode?: string;
  schemeCategoryName?: string;
  diagnosis: ShaClaimDiagnosis[];
  items: ShaClaimItem[];
  billablePeriod: {
    start: string;
    end: string;
  };
}

export interface ShaClaimSubmitRawRequest {
  mode: "raw";
  bundle: Record<string, unknown>;
}

export type ShaClaimSubmitRequest = ShaClaimSubmitSimplifiedRequest | ShaClaimSubmitRawRequest;

export interface ShaClaimStatusRequest {
  claimId: string;
}

// ─── Facilities ────────────────────────────────────────

export interface ShaFacilitySearchRequest {
  facilityCode?: string;
  facilityId?: string;
  registrationNumber?: string;
}

// ─── Practitioners ─────────────────────────────────────

export interface ShaPractitionerSearchRequest {
  identificationNumber?: string;
  registrationNumber?: string;
}
