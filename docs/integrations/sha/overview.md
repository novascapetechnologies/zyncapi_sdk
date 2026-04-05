# SHA Integration

Kenya Social Health Authority (SHA, formerly NHIF) — client registration, eligibility checks, claims submission, and medical terminology lookup.

## Credential Type

**Dual credentials:**
- **Platform-managed:** `apiUsername`, `apiPassword`, `consumerKey`, `agent` (ZyncAPI handles OAuth)
- **Organization-managed:** Configure in the dashboard:

| Credential | Description |
|-----------|-------------|
| `facilityCode` | Master Facility Code (e.g. `24979`) |
| `facilityId` | FID number (e.g. `FID-22-101101-0`) |

## Required Scopes

| Scope | Description |
|-------|-------------|
| `sha:*` | All SHA operations |

## Endpoints

### Terminology
| Method | Path | SDK Method | Description |
|--------|------|-----------|-------------|
| POST | `/v1/sha/terminology/interventions` | `sha.searchInterventions()` | Search SHA interventions |
| POST | `/v1/sha/terminology/ichi` | `sha.searchIchi()` | Search ICHI procedure codes |
| POST | `/v1/sha/terminology/loinc` | `sha.searchLoinc()` | Search LOINC lab codes |
| POST | `/v1/sha/terminology/icd11` | `sha.searchIcd11()` | Search ICD-11 diagnosis codes |
| POST | `/v1/sha/terminology/active-components` | `sha.searchActiveComponents()` | Search drug components |
| POST | `/v1/sha/terminology/products` | `sha.searchProducts()` | Search pharmaceutical products |

### Client Registry
| Method | Path | SDK Method | Description |
|--------|------|-----------|-------------|
| POST | `/v1/sha/clients/register` | `sha.registerClient()` | Register new client |
| POST | `/v1/sha/clients/lookup` | `sha.lookupClient()` | Look up client by ID |
| POST | `/v1/sha/clients/update` | `sha.updateClient()` | Update client details |

### Eligibility
| Method | Path | SDK Method | Description |
|--------|------|-----------|-------------|
| POST | `/v1/sha/eligibility/check` | `sha.checkEligibility()` | Check benefits eligibility |

### Claims
| Method | Path | SDK Method | Description |
|--------|------|-----------|-------------|
| POST | `/v1/sha/claims/submit` | `sha.submitClaim()` | Submit a claim (simplified or FHIR) |
| POST | `/v1/sha/claims/status` | `sha.claimStatus()` | Check claim status |

### Facilities & Practitioners
| Method | Path | SDK Method | Description |
|--------|------|-----------|-------------|
| POST | `/v1/sha/facilities/search` | `sha.searchFacilities()` | Search health facilities |
| POST | `/v1/sha/practitioners/search` | `sha.searchPractitioners()` | Search practitioners |

## Identification Types

When looking up or registering clients, use one of these identification types:

- `National ID`
- `KRA PIN`
- `Mandate Number`
- `Temporary ID`
- `SHA Number`
- `Household Number`
- `Birth Notification`
- `Refugee ID`
- `Alien ID`
- `Passport`
- `Birth Certificate`

## Claims — Simplified vs Raw Mode

### Simplified Mode (recommended)

Pass structured data and ZyncAPI builds the FHIR bundle:

```typescript
await zync.sha.submitClaim({
  mode: "simplified",
  patientId: "CR-12345",
  patientName: "Jane Wanjiku",
  gender: "female",
  birthDate: "1990-05-15",
  diagnosis: [{ code: "BA00", display: "Malaria, confirmed" }],
  items: [{
    interventionCode: "SHA-001",
    servicedDate: "2026-04-01",
    quantity: 1,
    unitPrice: 2500,
    category: "procedure",
  }],
  billablePeriod: { start: "2026-04-01", end: "2026-04-01" },
});
```

### Raw Mode

Pass a pre-built FHIR bundle directly:

```typescript
await zync.sha.submitClaim({
  mode: "raw",
  bundle: { resourceType: "Bundle", ... },
});
```
