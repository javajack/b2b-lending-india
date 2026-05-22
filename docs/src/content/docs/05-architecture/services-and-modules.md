---
title: "5.2 Services and modules"
description: Service decomposition, monolith-vs-microservices choice, shared libraries, deployment boundaries.
sidebar:
  order: 3
---

## The choice: modular monolith first

For an early-stage NBFC building this platform, the right shape at `Day 1` is a **modular monolith** — single deployable, module-bounded internally — with **selective extraction** of services for scale, regulatory, or partner-integration reasons.

A pure microservices architecture **on Day 1 is a mistake** for this team — operational overhead, cross-cutting refactors, and distributed-transaction complexity will eat 6 months that should be spent shipping the product.

## Recommended initial decomposition

Two deployable services at MVP:

1. **`core-platform`** — modular monolith holding most of the modules.
2. **`async-workers`** — same codebase but deployed for async / scheduled work (NACH file generation, classification, accruals, settlements, ETL).

Optionally a third — **`partner-gateway`** for partner-facing APIs — if integration security needs separate deployment.

Inside `core-platform`, **module boundaries are enforced via package structure and CI checks**, not via separate services. This keeps refactors cheap.

```
core-platform/
├── modules/
│   ├── acquisition/
│   ├── application/
│   ├── kyc/
│   ├── ingestion/
│   ├── underwriting/
│   ├── decisioning/
│   ├── manualreview/
│   ├── colending/
│   ├── documentation/
│   ├── disbursement/
│   ├── lms/
│   ├── collections/
│   ├── monitoring/
│   ├── accounting/
│   ├── reporting/
│   ├── admin/
│   ├── notification/
├── integrations/        # vendor adaptors
│   ├── bureau/
│   ├── kyc/
│   ├── aa/
│   ├── bsa/
│   ├── gst/
│   ├── esign/
│   ├── nach/
│   ├── upiautopay/
│   ├── payment/
│   ├── payout/
│   ├── sms/
│   ├── whatsapp/
│   ├── email/
│   ├── ivr/
│   └── ...
├── shared/              # cross-module utilities
│   ├── consent/
│   ├── audit/
│   ├── pii/
│   ├── workflow/
│   └── rules/
├── api/                 # REST + GraphQL controllers
└── jobs/                # scheduled / async (under async-workers)
```

## Extract a service when...

Move a module out of the monolith when one of these is true:

1. **Independent scaling profile** (e.g., LMS daily-batch needs to scale 10× nightly).
2. **Different security perimeter** (e.g., partner-gateway needs stricter network isolation).
3. **Different team ownership** that diverges.
4. **Build / deploy pace conflict** (e.g., reporting builds slow the whole monolith).

Recommended extraction order over phases:

1. **Partner gateway** — early; partner mTLS and isolation justify it.
2. **Documentation / DMS** — at phase 3 for object-storage-heavy work.
3. **LMS daily batch** — at phase 4 for performance.
4. **Co-lending allocation + settlement** — at phase 4 when multi-partner.
5. **Analytics / warehouse** — independent from day 1 (separate data platform).

## Shared libraries

Inside the monolith, several cross-module concerns are library-shaped, not service-shaped:

- **Consent SDK** — every module uses; consent recording API is a library.
- **Audit SDK** — wrappers that emit standardised audit events.
- **PII tokenisation** — wraps reads / writes; ensures clear text only where allowed.
- **Workflow SDK** — wraps the workflow engine (Camunda or Temporal) for cleaner usage.
- **Rule engine SDK** — wraps Drools / decision tables.
- **Vendor adaptor base** — every vendor adaptor implements a common interface (retry, circuit-breaker, audit).

## API patterns

- **External (channel UIs, partners)**: REST/JSON, OAuth2 / mTLS, versioned.
- **Internal (service-to-service)**: REST/JSON or gRPC; OAuth-internal token; mTLS in production.
- **Async**: Kafka topics; well-defined event schemas (Avro / JSON-Schema); schema registry.

## Module-boundary enforcement

- Static-analysis rule: module X cannot import module Y's internals; only public APIs.
- Database: per-module logical schema; cross-module access via service-level methods, not direct table queries.
- CI fails any PR that violates module boundaries.

This keeps the monolith **extractable** if and when needed without months of refactor.

## Team shape

- **One platform team** (`5 – 8 engineers`) at phase 1.
- **Module-team breakdown** at phase 3 — origination team, LMS team, collections team, co-lending team, platform / infra team.
- See [Section 9](/b2b-lending-india/09-operations-team/) for team-design specifics.
