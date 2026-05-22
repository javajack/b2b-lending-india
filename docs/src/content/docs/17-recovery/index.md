---
title: "17. Recovery and resolution deep-dive"
description: The post-NPA playbook — strategy by bucket, legal pipeline, SARFAESI enforcement, settlement and restructuring decisions, NBFC-ARC transfer, recovery analytics. What to do when soft collections have run out of road.
sidebar:
  order: 1
---

Collections ([3.K](/b2b-lending-india/03-product-modules/k-collections/)) handles the day-to-day soft-collection effort. **Recovery** is what happens when soft collection fails — when the loan turns NPA and the borrower has not cured despite reminders, calls, visits, and field-agent escalation.

This section is the operational and legal playbook for that stage. It is **bucket-by-bucket**, with the decisions and tools appropriate to each bucket. It draws on the **recovery-readiness foundation** captured at sanction ([16.9](/b2b-lending-india/16-client-diligence/recovery-readiness/)).

## Recovery vs collection

- **Collection** (Section 3.K) is the routine effort during a loan's life — pre-due reminders, NACH cycle, soft tele-calling for early bucket, field visits for SMA-2.
- **Recovery** (this section) is the work after NPA classification, where the lender's options expand to settlement offers, restructuring, legal action, asset enforcement, and asset transfer to NBFC-ARC.

Many platforms blur the line; in this spec they are distinct organisational and process areas.

## Pages

| Page | Covers |
| --- | --- |
| [17.1 Recovery strategy by bucket](/b2b-lending-india/17-recovery/strategy-by-bucket/) | What's appropriate for SMA-0 through Loss; decision tree |
| [17.2 Legal pipeline](/b2b-lending-india/17-recovery/legal-pipeline/) | Demand notice → arbitration → civil suit → DRT → execution |
| [17.3 SARFAESI enforcement](/b2b-lending-india/17-recovery/sarfaesi-enforcement/) | Applicable only to secured loans (`LAP`, equipment) — process, timelines, pitfalls |
| [17.4 Settlement and restructuring decisions](/b2b-lending-india/17-recovery/settlement-and-restructuring/) | When to offer, what terms, IRACP implications, board policy |
| [17.5 NBFC-ARC transfer](/b2b-lending-india/17-recovery/arc-transfer/) | When to sell stressed assets to ARC, mechanics, pricing |
| [17.6 Recovery analytics](/b2b-lending-india/17-recovery/recovery-analytics/) | Cohort-recovery curves, agent / agency performance, settlement-rate analysis |

## Operating principles

### 1. Recovery is part of the lending cycle, not a failure

Even with excellent underwriting, some loans default. A `2 – 4%` credit-cost on SME WC is normal. The recovery function exists to **maximise net recovery**, not to be a guilt-laden punishment desk.

### 2. Fast triage saves recovery rate

A loan in NPA for `30 days` has materially better recovery probability than the same loan in NPA for `180 days`. Borrower's ability to pay degrades over time. Speed of escalation matters.

### 3. Legal action is the last 20% of tools

Most NPAs cure via: borrower returning to performing on their own, restructuring, settlement, or sustained soft collection. Pure legal recovery (DRT / SARFAESI / arbitration) is the **tail**. Don't lead with it; don't avoid it when needed.

### 4. Document everything

Recovery effort produces evidence — call records, visit logs, notice deliveries, settlement offers, restructure approvals. Every step is auditable. Recovery teams that document poorly lose cases in arbitration / court.

### 5. Settlement is sometimes the rational choice

A `₹35 lakh` NPA where recovery via legal action would cost `₹3 – 5 lakh` over `18 – 36 months` with `60 – 70%` recovery probability may be settled at `₹25 lakh` upfront. The math is colder than the emotional response. Frame settlements as financial decisions, not concessions.

### 6. Anchor on FPC and recovery-agent rules

Every recovery action is constrained by the **Fair Practices Code** + **Recovery Agent Code of Conduct** ([2.11](/b2b-lending-india/02-regulatory/fair-practices-grievance-recovery/), [2.11.2](/b2b-lending-india/02-regulatory/recovery-agent-code/)). A recovery that succeeds via FPC breach destroys more value than it recovers.

### 7. Use recovery-readiness data

Every datum captured at sanction ([16.9](/b2b-lending-india/16-client-diligence/recovery-readiness/)) — multiple addresses, multiple contacts, PG details, asset visibility, group entities — feeds recovery. Recovery teams without this data spend weeks recreating it.

## Recovery operating model

```
NPA classified
        │
        ▼
   [Hard-collection escalation]
   - Field visits
   - Sustained calls
   - Borrower-facing payment options
        │
        ├── Borrower cures → exit recovery
        ├── Restructure offered + accepted → restructure workflow
        ├── Settlement offered + accepted → OTS workflow
        │
        ▼
   [Legal pipeline] (30 – 90 days into NPA depending on bucket)
   - Demand notice
   - Pre-arbitration notice
   - Arbitration / civil suit / DRT
   - Execution
        │
        ├── Recovery via judgment → execute
        │
        ▼
   [SARFAESI] (for secured only)
   - 60-day notice + possession + sale
        │
        ▼
   [Final disposition]
   - Full / partial recovery → close
   - Write-off → continue post-write-off recovery
   - Transfer to ARC → exit lender's book
```

## Organisational placement

- **Recovery team** typically reports through the **Head of Operations** with dotted-line to **Risk** / **Compliance** / **Legal**.
- **Hard collections** team often part of recovery (or merged into a unified collections-and-recovery team).
- **Legal pipeline** owned by the **Legal team** (in-house or external counsel) coordinated with recovery.
- **Settlement decisions** require **credit committee** approval per matrix.
- **Write-off / ARC transfer** decisions require **board** approval typically.

## Data feeding recovery

- Borrower data room ([3.D](/b2b-lending-india/03-product-modules/d-data-ingestion/)) — all the ingestion data, periodic-refresh data, EWS.
- Recovery-readiness file ([16.9](/b2b-lending-india/16-client-diligence/recovery-readiness/)).
- Loan event history from LMS ([3.J](/b2b-lending-india/03-product-modules/j-loan-management-system/)).
- Collection history from collections module ([3.K](/b2b-lending-india/03-product-modules/k-collections/)).
- External: litigation refresh, bureau refresh, MCA refresh.

## Regulatory frame

- **RBI Fair Practices Code** governs conduct.
- **Recovery Agent guidelines** govern agents.
- **IRACP** governs classification continuity through recovery.
- **SARFAESI Act, 2002** governs secured-asset enforcement (NBFCs above certain thresholds, or notified, are eligible).
- **Insolvency and Bankruptcy Code, 2016 (IBC)** governs corporate insolvency (NCLT pathway).
- **Recovery of Debts Due to Banks and Financial Institutions Act, 1993 (RDDBFI)** governs DRT pathway.
- **Civil Procedure Code, 1908** + state laws for civil suits.
- **Arbitration and Conciliation Act, 1996** for arbitration pathway.

## Recovery rate expectations

Industry data suggests for unsecured SME WC NPAs:

- **Day 1 to Day 90 of NPA**: recovery rate `~30 – 50%` of outstanding via sustained collection + settlement.
- **Day 90 to Day 365**: incremental recovery `~10 – 20%` via legal escalation + further settlements.
- **Beyond `1 year`**: incremental `~5 – 15%`, slow tail.
- **Total recovery on NPA pool over `36 months`**: `~40 – 70%` typically for well-managed recovery; higher with anchor / secured exposure.

Numbers vary widely by borrower segment, ticket, recovery effort. Track your own cohort-recovery curves.

## Cost of recovery

- **Operational**: `5 – 15%` of recovery typically (agents, calls, visits, legal).
- **Legal**: case-specific; `₹50,000 – ₹5 lakh` per material case depending on path.
- **Agent / collection cost**: variable.
- Track separately and compute **net recovery** after cost — that's the real number for portfolio P&L.

## Related

- [3.K Collections module](/b2b-lending-india/03-product-modules/k-collections/).
- [2.11 Fair Practices, grievance, recovery](/b2b-lending-india/02-regulatory/fair-practices-grievance-recovery/).
- [2.11.2 Recovery Agent Code](/b2b-lending-india/02-regulatory/recovery-agent-code/).
- [16.9 Recovery readiness](/b2b-lending-india/16-client-diligence/recovery-readiness/).
- [11. Risk register](/b2b-lending-india/11-risk-register/).
