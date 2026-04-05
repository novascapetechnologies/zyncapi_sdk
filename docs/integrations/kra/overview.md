# KRA Integration

Kenya Revenue Authority (KRA) API integration for PIN verification, invoice checking, and tax filing.

## Credential Type

**Platform-managed** — No additional credentials needed. ZyncAPI handles authentication with KRA.

## Required Scopes

| Scope | Endpoints |
|-------|-----------|
| `kra:read` | PIN checker, Invoice checker |
| `kra:write` | TOT return, WHT PRN, Nil return |

## Endpoints

| Method | Path | Description | Docs |
|--------|------|-------------|------|
| POST | `/v1/kra/pin-checker` | Validate a KRA PIN | [pin-checker.md](pin-checker.md) |
| POST | `/v1/kra/invoice-checker` | Verify an eTIMS invoice | [invoice-checker.md](invoice-checker.md) |
| POST | `/v1/kra/tot-return` | File a Turnover Tax return | [tot-return.md](tot-return.md) |
| POST | `/v1/kra/wht-prn` | Generate a WHT Payment Registration Number | [wht-prn.md](wht-prn.md) |
| POST | `/v1/kra/nil-return` | File a Nil Return | [nil-return.md](nil-return.md) |

## Sandbox Test Data

| Resource | Test Values |
|----------|-------------|
| KRA PINs | `A744610021G`, `A521040203F`, `P318295670X` |
