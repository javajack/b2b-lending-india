---
title: "3. Complete product module map"
description: Every product module required to run a full SME lending platform end-to-end — sixteen module families A through P, from borrower acquisition to analytics.
sidebar:
  order: 1
---

This section enumerates every module a full lending platform needs. It is organised into sixteen module families A through P, each on its own page. Together, they constitute the **product surface** of the platform — what users see, what compliance officers depend on, what engineers must build or buy.

The module list is **exhaustive**, not aspirational. Skipping a module is a conscious choice, not an oversight. The [MVP roadmap](/b2b-lending-india/12-roadmap/) makes those choices explicit by phase.

## Module families

| ID | Family | Pages |
| --- | --- | --- |
| A | Borrower acquisition | [3.A](/b2b-lending-india/03-product-modules/a-borrower-acquisition/) |
| B | Application journey | [3.B](/b2b-lending-india/03-product-modules/b-application-journey/) |
| C | KYC / KYB | [3.C](/b2b-lending-india/03-product-modules/c-kyc-kyb/) |
| D | Data ingestion | [3.D](/b2b-lending-india/03-product-modules/d-data-ingestion/) |
| E | Underwriting engine | [3.E](/b2b-lending-india/03-product-modules/e-underwriting-engine/) |
| F | Manual underwriting workflow | [3.F](/b2b-lending-india/03-product-modules/f-manual-underwriting-workflow/) |
| G | Co-lending module | [3.G](/b2b-lending-india/03-product-modules/g-co-lending-module/) |
| H | Loan documentation | [3.H](/b2b-lending-india/03-product-modules/h-loan-documentation/) |
| I | Disbursement | [3.I](/b2b-lending-india/03-product-modules/i-disbursement/) |
| J | Loan management system (LMS) | [3.J](/b2b-lending-india/03-product-modules/j-loan-management-system/) |
| K | Collections | [3.K](/b2b-lending-india/03-product-modules/k-collections/) |
| L | Portfolio monitoring | [3.L](/b2b-lending-india/03-product-modules/l-portfolio-monitoring/) |
| M | Accounting and finance | [3.M](/b2b-lending-india/03-product-modules/m-accounting-finance/) |
| N | Reporting and compliance | [3.N](/b2b-lending-india/03-product-modules/n-reporting-compliance/) |
| O | Admin and configuration | [3.O](/b2b-lending-india/03-product-modules/o-admin-configuration/) |
| P | Analytics and intelligence | [3.P](/b2b-lending-india/03-product-modules/p-analytics/) |

## How modules combine into journeys

A loan moves through modules in roughly this order:

```
   Acquisition (A)
        │
        ▼
   Application (B)
        │
        ▼
   KYC / KYB (C) ────► Data ingestion (D)
        │                    │
        └──────► Underwriting engine (E)
                       │
                       ▼
               Manual workflow (F)  ────► Co-lending allocation (G, if co-lent)
                       │
                       ▼
               Loan documentation (H)
                       │
                       ▼
               Disbursement (I)
                       │
                       ▼
               LMS (J) ◄──── Collections (K)
                       │
                       ▼
               Portfolio monitoring (L)
                       │
                       ▼
               Accounting (M) + Reporting (N)

   Cross-cutting always-on: Admin & config (O), Analytics (P)
```

## Page template

Each module page below uses the same template:

1. **Purpose** — what the module exists for.
2. **In-scope features** — bullet list, exhaustive.
3. **Out-of-scope** — features explicitly not in this module.
4. **Key entities** — what data this module owns.
5. **Key workflows** — the few main flows the module orchestrates.
6. **Integrations** — what external systems and vendors it talks to.
7. **APIs** — what it exposes to other modules.
8. **Events** — what it emits.
9. **Edge cases** — operational situations that break naive implementations.
10. **Compliance touchpoints** — which regulations bite into this module.
11. **MVP vs production** — what to ship first vs what to defer.

## How this section relates to other sections

- The **data model** (entities and fields) is in [Section 5](/b2b-lending-india/05-architecture/).
- The **underwriting rules library** is in [Section 6](/b2b-lending-india/06-underwriting/).
- The **co-lending allocation engine and APIs** are in [Section 7](/b2b-lending-india/07-co-lending-deep-dive/).
- The **vendor list per integration** is in [Section 4](/b2b-lending-india/04-integrations/).
- The **engineering backlog** (user stories per module) is in [Section 13](/b2b-lending-india/13-backlog/).

Each module page links forward and backward to keep the reading coherent.
