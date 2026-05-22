---
title: "18. LOS + LMS deep-dive spec"
description: Bit-level specification of LOS and LMS — state machines, every API call, every operation, every interest computation, every batch job, every accounting posting. The reference that engineers implement against; the audit baseline for what the system must do.
sidebar:
  order: 1
---

LOS (Loan Origination System) and LMS (Loan Management System) are the **two engines** of any lending platform. They are described in module form in [3.E underwriting engine](/b2b-lending-india/03-product-modules/e-underwriting-engine/) and [3.J LMS](/b2b-lending-india/03-product-modules/j-loan-management-system/), and in backlog form in [13.6](/b2b-lending-india/13-backlog/06-underwriting/) and [13.10](/b2b-lending-india/13-backlog/10-lms/).

This section is the **spec-level deep-dive** — what actually happens inside, in detail. It is the reference an engineer implements against and the baseline an auditor checks against. Conventions described are **Indian-practice** as commonly followed.

## Pages

| Page | Covers |
| --- | --- |
| [18.1 LOS overview and state machine](/b2b-lending-india/18-los-lms-deep-dive/los-state-machine/) | Application lifecycle states + transitions + events + side effects |
| [18.2 LOS calls and operations](/b2b-lending-india/18-los-lms-deep-dive/los-calls-operations/) | Every operation in LOS — APIs, integrations, validations, gates |
| [18.3 LMS overview and state machine](/b2b-lending-india/18-los-lms-deep-dive/lms-state-machine/) | Loan account states + transitions + events |
| [18.4 Interest computation conventions](/b2b-lending-india/18-los-lms-deep-dive/interest-conventions/) | Day-count, calendar, leap-year, holiday, EOM, prepayment, restructure conventions |
| [18.5 Schedule generation algorithms](/b2b-lending-india/18-los-lms-deep-dive/schedule-generation/) | Bullet, EMI, structured, drawdown-based for lines — with worked examples |
| [18.6 Daily batch — order of operations](/b2b-lending-india/18-los-lms-deep-dive/daily-batch/) | End-of-day batch sequence — accrual, classification, provisioning, NACH, recon |
| [18.7 Charge ledger mechanics](/b2b-lending-india/18-los-lms-deep-dive/charge-ledger/) | Per charge type — computation, GL postings, GST handling, waterfall |
| [18.8 Waterfall mathematics](/b2b-lending-india/18-los-lms-deep-dive/waterfall-math/) | Concrete payment-allocation algorithm with worked examples |
| [18.9 Co-lending share accounting](/b2b-lending-india/18-los-lms-deep-dive/co-lending-accounting/) | Share-level postings, dual ledgers, lockstep operations |
| [18.10 Bureau submission file format](/b2b-lending-india/18-los-lms-deep-dive/bureau-submission/) | CIBIL Consumer + Commercial file format, field reference, submission cycle |
| [18.11 Reconciliation algorithm](/b2b-lending-india/18-los-lms-deep-dive/reconciliation-algorithm/) | Concrete matching algorithm for sponsor-bank vs LMS expected; exception handling |
| [18.12 RBI returns reference](/b2b-lending-india/18-los-lms-deep-dive/rbi-returns/) | DNBS returns the LMS produces — fields, sources, validation |
| [18.13 Edge cases catalogue](/b2b-lending-india/18-los-lms-deep-dive/edge-cases/) | Exhaustive list of edge cases the LOS / LMS must handle |

## What's in scope here vs already covered

### Already covered (referenced, not repeated)

- High-level architecture: [Section 5](/b2b-lending-india/05-architecture/).
- Schema reference: [5.9](/b2b-lending-india/05-architecture/schema-reference/).
- Sequence diagrams: [5.8](/b2b-lending-india/05-architecture/sequence-diagrams/).
- Module surfaces: [Section 3](/b2b-lending-india/03-product-modules/).
- Backlog: [Section 13](/b2b-lending-india/13-backlog/).
- NACH file format: [5.14](/b2b-lending-india/05-architecture/nach-file-format/).

### What this section adds

- **State machines** — every state and transition, formally.
- **Per-operation specs** — what happens, what's validated, what's posted, what's audited.
- **Computation specs** — interest formulas, schedule generation, waterfall mathematics, worked examples that engineers and finance teams can validate against.
- **Format references** — CIBIL submission, RBI returns.
- **Edge case catalogue** — the exhaustive operational reality.

## Indian-practice conventions

The conventions in this section reflect **standard Indian lending practice**:

- **Day-count convention**: actual / 365 (most NBFCs).
- **Interest periods**: monthly accrual; daily computation on outstanding.
- **Holiday handling**: typically "push to next working day" for dues.
- **Penal charges**: separate from interest (per RBI Aug 2023 circular).
- **Upgrade on full clearance** (per RBI Nov 2021 IRACP clarification).
- **GST on fees**: standard `18%`; `CGST + SGST` if intra-state; `IGST` if inter-state.
- **Currency**: INR; amounts stored as `NUMERIC(18, 2)` (rupees with 2 decimal places for paise).
- **Rates**: stored as decimals (`0.1950` for `19.50%`).
- **Daily classification**: end-of-day per RBI Nov 2021.

Conventions vary by lender. Where this spec recommends, it does so for the SME WC wedge described in this doc. Production conventions must be **board-approved** and consistent across the platform.

## How to use this section

- **Backend engineer**: read [18.1](/b2b-lending-india/18-los-lms-deep-dive/los-state-machine/) → [18.3](/b2b-lending-india/18-los-lms-deep-dive/lms-state-machine/) → [18.4](/b2b-lending-india/18-los-lms-deep-dive/interest-conventions/) → [18.5](/b2b-lending-india/18-los-lms-deep-dive/schedule-generation/) → [18.6](/b2b-lending-india/18-los-lms-deep-dive/daily-batch/) → [18.13](/b2b-lending-india/18-los-lms-deep-dive/edge-cases/).
- **Finance / accounting**: read [18.7](/b2b-lending-india/18-los-lms-deep-dive/charge-ledger/) → [18.8](/b2b-lending-india/18-los-lms-deep-dive/waterfall-math/) → [18.9](/b2b-lending-india/18-los-lms-deep-dive/co-lending-accounting/).
- **Compliance / risk**: read [18.10](/b2b-lending-india/18-los-lms-deep-dive/bureau-submission/) → [18.12](/b2b-lending-india/18-los-lms-deep-dive/rbi-returns/).
- **Ops**: read [18.2](/b2b-lending-india/18-los-lms-deep-dive/los-calls-operations/) → [18.11](/b2b-lending-india/18-los-lms-deep-dive/reconciliation-algorithm/).
