---
title: "3.N Reporting and compliance"
description: RBI returns, CIC submissions, CKYC uploads, CERSAI registrations, board reports, ALM, NPA, SMA, grievance, outsourcing, DLG, co-lending, customer communication logs, audit logs, data retention, consent reports, security incidents.
sidebar:
  order: 15
---

## Purpose

Produce, file, and archive every report a regulator, auditor, board member, or partner can ask for, without weeks of scramble at quarter-end.

## In-scope features

### RBI returns

- **DNBS-01 / 02 / 03 / 04A / 04B / 09 / 13** etc. depending on category and asset size — automated generation against the LMS book.
- **Annual return** (DNBS-PPD or equivalent).
- **Submission tracking** — submitted, acked, rejected.
- **Resubmission workflow** on rejection.

### Credit-bureau submission

- **Monthly file generation** for all 4 CICs in standard format — consumer + commercial.
- **Submission ack tracking**.
- **Reject / error file processing** and re-submission.
- **Data-quality dashboard** — match rate, error categories.

### CKYC

- **CKYC upload queue** — new and updated records.
- **CKYC download queue** — for existing-KIN matches.
- **Reconciliation** — files uploaded vs acked.

### CERSAI (only for secured products)

- **Security-interest registration** within prescribed time.
- **Satisfaction filing** on closure.

### Board reports

- **Monthly board pack** — disbursement, AUM, NPA, ECL, key flags.
- **Risk-committee pack** — concentration, EWS, stress.
- **Audit-committee pack** — audit findings, remediation.
- **Quarterly outsourcing report**.
- **Annual outsourcing + DLG + co-lending disclosure**.

### Compliance reports

- **Grievance summary** — volume, resolution time, repeat, escalations.
- **Customer-communication logs** — all SMS / WhatsApp / email / IVR records.
- **Audit logs** — application + system + database, with integrity attestation.
- **Data-retention reports** — what's retained, what's purged.
- **Consent reports** — active consents, withdrawals, revocations.
- **Security incident log** — every incident, response, RCA.

### Financial reports (cross-cutting with M)

- **Quarterly + annual financials** for RBI + statutory.
- **Tax audit support**.

### Co-lending reports

- **Per-partner portfolio MIS**.
- **Per-partner settlement reports**.
- **Per-partner NPA report**.

### ALM (Asset-Liability Management)

- **ALM bucketing** — assets and liabilities by maturity.
- **Liquidity gap analysis**.
- **Interest-rate-risk analysis**.

## Out of scope

- The accounting itself — see [3.M](/b2b-lending-india/03-product-modules/m-accounting-finance/).
- Portfolio analytics for internal use — see [3.L](/b2b-lending-india/03-product-modules/l-portfolio-monitoring/) and [3.P](/b2b-lending-india/03-product-modules/p-analytics/).

## Key entities

- `Return` — per regulatory return, per period, with file + status.
- `BureauSubmission` — per CIC per period.
- `CkycSubmission` — per upload batch.
- `BoardPack` — per meeting.
- `GrievanceLog` — entry per complaint.
- `IncidentLog` — per security / operational incident.
- `ConsentSnapshot` — per period summary.

## Key workflows

1. **Monthly bureau submission** — batch → file → submit to each CIC → ack → reconcile.
2. **Quarterly RBI return** — generate → review → board approval → submit → ack.
3. **Annual return** — yearly.
4. **CKYC upload** — daily or batch from new onboardings.
5. **Board pack** — monthly cycle.
6. **Incident response** — log → triage → root-cause → preventive → close.

## Integrations

- **RBI portal** (online filing).
- **CIC portals + APIs** (4 of them).
- **CKYCR portal**.
- **CERSAI portal** (only if secured).
- **Internal data warehouse** as source.

## APIs

- `GET /reports/regulatory/{return}/{period}` — generate / fetch.
- `POST /reports/regulatory/{return}/{period}/submit`.
- `GET /reports/bureau/{cic}/{period}`.
- `POST /reports/bureau/{cic}/{period}/submit`.
- `POST /ckyc/upload/batch`.
- `GET /reports/board/{period}/{type}`.

## Events emitted

- `regulatory_return.generated` / `submitted` / `acked`
- `bureau_submission.generated` / `submitted` / `acked`
- `ckyc.upload.completed`
- `board_pack.published`
- `incident.logged` / `incident.resolved`

## Edge cases

- **Bureau rejects file** with errors — error file parsed; rejected rows fixed; re-submission.
- **CKYC duplicate** — KIN already exists; download instead of upload.
- **RBI portal downtime** at submission deadline — retain proof of attempt; submit upon recovery.
- **Reporting figures don't match management accounts** — investigate; usually classification / cut-off issue.

## Compliance touchpoints

- **CICRA** for bureau.
- **NBFC Master Direction** for RBI returns.
- **KYC MD + CKYC norms** for CKYC.
- **SARFAESI / CERSAI** for secured.
- **DPDP** for consent reports.
- **IT MD** for incident reporting.

## MVP vs production

| Feature | MVP | Production |
| --- | --- | --- |
| Bureau monthly submission to 4 CICs | ✓ | ✓ |
| CKYC upload | ✓ | ✓ |
| Major RBI returns | ✓ (manual fill at MVP, ideally automated) | ✓ (automated) |
| Board pack | Manual MIS | ✓ (automated) |
| Grievance dashboard | ✓ | ✓ |
| Incident log | ✓ | ✓ |
| ALM | (Phase 3) | ✓ |
| Per-partner reporting | ✓ (when co-lending live) | ✓ |
| CERSAI | (Only if secured products) | ✓ |

Related: [2.9 Bureau reporting](/b2b-lending-india/02-regulatory/bureau-reporting/), [2.15 Compliance calendar](/b2b-lending-india/02-regulatory/compliance-calendar/), [3.M Accounting and finance](/b2b-lending-india/03-product-modules/m-accounting-finance/), [13.15 Reporting backlog](/b2b-lending-india/13-backlog/15-reporting/), [13.16 Compliance backlog](/b2b-lending-india/13-backlog/16-compliance/).
