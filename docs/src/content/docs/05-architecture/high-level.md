---
title: "5.1 High-level architecture"
description: Layers, deployments, multi-AZ shape, request flows from borrower / partner / DSA / RM through the platform.
sidebar:
  order: 2
---

## Layers

```
┌──────────────────────────────────────────────────────────┐
│  CHANNEL UIs                                             │
│  Borrower web/app | DSA portal | CA portal | Partner    │
│  Anchor portal | Admin console | Field-agent app        │
└─────────┬────────────────────────────────────────────────┘
          │  HTTPS, OAuth2, MFA
┌─────────▼────────────────────────────────────────────────┐
│  EDGE                                                    │
│  CDN | WAF | API Gateway | Rate limiter | Request log   │
└─────────┬────────────────────────────────────────────────┘
          │
┌─────────▼────────────────────────────────────────────────┐
│  BFF / GraphQL or REST for channel UIs                   │
│  Per-channel BFFs for borrower / partner / admin         │
└─────────┬────────────────────────────────────────────────┘
          │
┌─────────▼────────────────────────────────────────────────┐
│  DOMAIN SERVICES                                         │
│  Acquisition | Application | KYC | Ingestion |          │
│  Underwriting | Decisioning | Manual review | Docs |    │
│  Disbursement | LMS | Collections | Monitoring |        │
│  Accounting | Reporting | Admin | Notification |        │
│  Co-lending allocation | Settlement                     │
└─────────┬────────────────────────────────────────────────┘
          │  REST + async events
┌─────────▼────────────────────────────────────────────────┐
│  INTEGRATION LAYER                                       │
│  Bureau adaptor | KYC adaptor | AA adaptor | BSA |      │
│  GST | Tally parser | eSign | eStamp | NACH | UPI |     │
│  Payment gateway | Payout | Sponsor bank | SMS / WA /   │
│  Email / IVR / Dialer | Field-app push                  │
└─────────┬────────────────────────────────────────────────┘
          │
┌─────────▼────────────────────────────────────────────────┐
│  DATA LAYER                                              │
│  PostgreSQL (OLTP) | Redis (cache / queue) | Object     │
│  store (S3-compatible) | Search (OpenSearch) |          │
│  Kafka (events) | Data warehouse (OLAP) | dbt           │
└──────────────────────────────────────────────────────────┘
```

## Deployment shape

- **Cloud**: AWS / Azure / OCI primary; India regions (Mumbai for primary, Hyderabad for DR).
- **Compute**: Kubernetes (EKS / AKS / OKE) for services; managed databases for stateful.
- **Database**: Amazon RDS / Aurora PostgreSQL (or equivalent), Multi-AZ.
- **Object storage**: S3 with versioning and Object Lock for evidence packages.
- **Cache**: ElastiCache (Redis), Multi-AZ.
- **Event bus**: MSK (Managed Kafka) or RabbitMQ depending on volume.
- **Search**: OpenSearch for log / pagefind-style indexes.
- **Secrets**: AWS KMS + Secrets Manager (or HashiCorp Vault).
- **Observability**: CloudWatch / Datadog / Grafana + Prometheus + Loki.
- **CDN**: CloudFront / Cloudflare for portals and assets.

## Multi-AZ + DR

- Primary in **Mumbai (`ap-south-1`)** across `2 – 3` AZs.
- DR in **Hyderabad (`ap-south-2`)** with continuous replication; defined RPO / RTO per RBI IT MD.
- DR drills quarterly.

## Request flows

### Borrower applies via own portal

1. Borrower lands on web/app.
2. UI calls Borrower-BFF.
3. BFF calls Application service → creates `Application`.
4. Application service calls KYC, Ingestion services.
5. After data collected, calls Underwriting (decision engine).
6. On approve, fires events: `decision.approved` → Docs service generates KFS + agreement.
7. Borrower eSigns → `documents.executed` → Disbursement service runs checklist → triggers payout → `loan.activated`.
8. LMS picks up new loan → schedule + accrual + classification active.

### Borrower applies via DSA-assisted

1. DSA logs into DSA portal.
2. DSA-BFF wraps the same Application service but with DSA-attribution metadata.
3. Borrower receives consent links via SMS; completes KYC / AA from their phone.
4. Remainder same as above.

### Co-lent loan

1. Application + decision as above; decision engine runs both originator's and partner's policy.
2. On dual approve, Co-lending Allocation service splits the loan.
3. Disbursement coordinates with sponsor-bank escrow + partner-funding event.
4. LMS books two share-level ledgers + one consolidated borrower ledger.
5. Settlement service handles periodic settlement.

## Trust boundaries

- **Public internet ↔ edge**: WAF, rate-limit, mTLS for partner APIs.
- **Edge ↔ services**: internal network; mTLS recommended for sensitive paths.
- **Services ↔ external vendors**: vendor-by-vendor; outbound API gateway for centralised egress logging and credential management.
- **Service ↔ database**: IAM-authenticated; least-privilege.

## High availability

- All stateful components Multi-AZ.
- Stateless services autoscaling.
- Circuit breakers on external vendor calls.
- Bulkheads — separate thread pools / connection pools per critical external system.
- Idempotency keys on all mutating external calls.

## Data localisation

- All borrower data in Indian regions.
- Backups encrypted; cross-region replication only to Indian DR region.
- DR / BCP plan documented per IT MD.
