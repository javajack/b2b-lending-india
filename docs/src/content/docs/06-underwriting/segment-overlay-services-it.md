---
title: "6.10 Segment overlay — Services and IT SMEs"
description: Underwriting overlay for services / IT / consulting SMEs — recurring revenue, talent-cost dominance, GST quarterly schedule, export receivables, distinct cash-flow shape from product trading.
sidebar:
  order: 10
---

## Why services / IT is distinct

Services SMEs — IT services, consulting, agencies, professional services, education, healthcare clinics, hospitality — have fundamentally different cash-flow shape than goods-trading SMEs:

- **Recurring or project-based revenue** — annual contracts, retainers, project-bursts vs the regular trading pattern.
- **Talent cost dominates** — `50 – 75%` of cost is salaries; minimal inventory; modest capex.
- **Quarterly GST filing** for many services SMEs (if turnover under threshold) rather than monthly — changes filing-consistency rules.
- **Export receivables** common in IT — long collection cycles, USD / EUR billing, FEMA reporting.
- **High client concentration** is common — top client commonly `40 – 70%` of revenue; some agencies operate with `1 – 2` anchor clients.
- **Receivable ageing risk** — corporate clients often pay `45 – 90 days`; clinics / education often pay immediately or pre-pay.
- **WIP / Unbilled revenue** — project-based services accrue WIP that isn't on GST yet but is real economic value.

Generic SME WC rules under-weight these signals and end up declining good services borrowers or extending insufficient limits.

## Standard rules that need adjustment

| Standard rule | Default | Services / IT overlay |
| --- | --- | --- |
| Top buyer concentration | `<= 40%` for A | **`<= 60%`** is acceptable if top buyer is a stable corporate; consider the buyer's credit rating |
| GST filing frequency | Monthly | **Quarterly** for services SMEs under threshold; consistency measured on quarter-end |
| Inventory turn | `>= 6 / year` | **Not applicable** — minimal inventory for services |
| Receivable ageing `> 90 days` | `<= 20%` for A | **`<= 35%`** acceptable; corporate clients with `60 – 90 day` terms are normal |
| Bank credit vs GST sales | within `15%` for A | **Within `20%` for domestic; up to `40%` for export-heavy** (forex realisation gap) |
| Sales volatility | `<= 50%` CV | **`<= 80%`** for project-based; **`<= 30%`** for recurring-revenue (different sub-segments) |

## Services-specific rules to add

### Revenue type classification

| Rule | `services_revenue_type` |
| --- | --- |
| Purpose | Recurring-revenue SMEs have lower credit risk than project-based |
| Data source | GST + Tally analysis of repeat-customer pattern |
| Logic | `recurring %` = revenue from repeat customers (any service repeated within `90 days`) / total revenue |
| Threshold | Recurring `>= 60%` = A; `40 – 60%` = B; `< 40%` = C |
| Action | Adjust grade |

### Talent retention

| Rule | `services_talent_stability` |
| --- | --- |
| Purpose | Services business with high talent churn has revenue continuity risk |
| Data source | Borrower declaration; EPF / ESI data if accessible |
| Logic | Average tenure of top `10` employees; attrition rate over `12 months` |
| Threshold | Average tenure `>= 2 years` for A; attrition `<= 25%` for A |
| Action | Soft signal |

### Export receivables (if applicable)

| Rule | `services_export_realisation` |
| --- | --- |
| Purpose | Export receivables can be delayed by FEMA / banking; realisation pattern matters |
| Data source | FIRA (Foreign Inward Remittance Advice) data; bank pattern of forex receipts |
| Logic | Average realisation period; outstanding export receivables beyond `9 months` (FEMA limit) |
| Threshold | Average `<= 60 days` for A; `<= 120 days` for B; outstanding beyond FEMA limit DECLINE |
| Action | Per |

### Project pipeline visibility

| Rule | `services_project_pipeline` |
| --- | --- |
| Purpose | Forward visibility into committed projects reduces credit risk |
| Data source | Borrower-declared signed contracts, LOI, MSAs |
| Logic | Committed revenue `next 6 months` / current monthly revenue |
| Threshold | `>= 3.0` (i.e., 6+ months of committed revenue at current rate) = A signal |
| Action | Positive grade contribution |

### Talent cost vs revenue ratio

| Rule | `services_talent_ratio` |
| --- | --- |
| Purpose | Talent-cost ratio out of typical bounds for the sub-segment indicates margin stress or capacity build-out |
| Data source | Tally P&L (salary expense / revenue) |
| Logic | Per sub-segment band: IT `50 – 65%`, consulting `40 – 55%`, agency `45 – 60%`, etc. |
| Threshold | Within band for A; outside band REFER |
| Action | Per |

### Corporate client credit quality (for B2B services)

| Rule | `services_client_credit_quality` |
| --- | --- |
| Purpose | A services SME's risk is partly the credit risk of its clients |
| Data source | Bureau pull on top-3 clients if MSME corporates; manual assessment for large corporates |
| Logic | Top-3 client weighted credit risk |
| Threshold | Pass if all top-3 clients are investment-grade or large stable; REFER if weak clients |
| Action | Soft |

## Cash-flow analysis overlays

- **DSC threshold**: `>= 2.0×` standard for project-based; `>= 1.5×` for recurring-revenue.
- **Working-capital cycle**: Includes WIP / unbilled revenue computation; standard formula understates services borrower's effective cycle.
- **Bank balance**: Often shows month-end / quarter-end client-payment spikes; smooth over 6-month for stability assessment.

## Sub-segment differences

| Sub-segment | Key characteristics | Pricing band |
| --- | --- | --- |
| **IT services / SaaS** | Recurring; export-heavy; talent-dominated; pipeline-driven | Standard A − `50 bps` |
| **Consulting / professional services** | Project-based; client concentration; high WIP | Standard A |
| **Marketing / creative agencies** | Project-based; tight margins; client concentration | Standard A + `25 bps` |
| **Education (coaching, training)** | Pre-paid; seasonal (admission cycles); regulatory risk | Standard A |
| **Healthcare (clinics, diagnostic centres)** | Pre-paid or insurance-paid; receivable on insurance side; equipment leasing | Standard A + `25 bps` |
| **Hospitality / F&B** | Seasonal; high opex; perishables / inventory | Standard A + `50 bps` |
| **Logistics services** | Pay-per-trip; fleet-asset; reconciliation-heavy | Standard A + `25 bps` |

## Pricing and exposure

- **Recurring-revenue businesses** with `> 6 months` pipeline get **standard A pricing minus `50 bps`**.
- **Project-based with concentrated clients** at standard A pricing.
- **Ticket grid**: typical services SMEs qualify for similar tickets to trading SMEs at the same turnover; some sub-segments (clinics, education) may justify higher.

## Common fraud / pitfall patterns

| Pattern | Detection |
| --- | --- |
| **Inflated pipeline** — unsigned MSAs presented as committed | Verify a sample with the buyer |
| **Round-tripping with sister consulting entity** | Related-party transaction analysis |
| **Phantom recurring contracts** | GST monthly recurrence pattern; bank pattern |
| **Export receivables ageing past FEMA limit** | FIRA + bank-pattern analysis; FEMA enforcement is real |
| **Salary advance pattern masquerading as revenue** | Tally / bank pattern |
| **Single-large-client dependence understated** | Hidden via multiple invoice IDs from same buyer; GSTR-1 vendor analysis |

## Data sources to prioritise

- **GSTR-1 / 3B / 2A**: monthly or quarterly per regime.
- **Tally** for project / contract ledger if accounting captures.
- **Bank statements** with classification of recurring vs project receipts.
- **FIRA** for exports.
- **Borrower-provided client list with MSA references** for pipeline assessment.
- **Bureau on top corporate clients** where MSME.

## Co-lending implications

Services SMEs are PSL-eligible if MSME-registered. Bank co-lending appetite is generally good for:

- IT services exporters (PSL Service Exports if applicable).
- Healthcare and education (specific PSL sub-categories).
- Pure consulting / creative — varies by bank partner.

Some banks prefer trading SMEs (asset-backed pattern) over pure services; assess partner preference before allocating service portfolios.

## Sources

- **NIC codes** for services / IT per Ministry of Statistics classification.
- **FEMA Regulations on Export of Goods and Services** (for export realisation rules) — `rbi.org.in`.
- Standard SME WC underwriting (see [6. Underwriting](/b2b-lending-india/06-underwriting/)).
