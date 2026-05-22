---
title: "6.12 Segment overlay — Manufacturing SMEs"
description: Underwriting overlay for manufacturing SMEs — capex / opex split, raw-material vs finished-goods inventory, plant utilisation, GST input-credit dynamics, environmental and regulatory licences.
sidebar:
  order: 12
---

## Why manufacturing is distinct

Manufacturing SMEs — engineering job-shops, garment / textile manufacturers, food processing, packaging, plastic / metal fabrication, electronics assembly — differ from trading SMEs in fundamental cash-flow and asset shape:

- **Capex-heavy operating base** — plant, machinery, factory premises represent significant fixed assets and depreciation; balance sheet is "heavier" than trading.
- **Multi-stage inventory** — raw material, WIP (work-in-progress), finished goods; each stage carries days of inventory; cycle is longer than trading.
- **Plant utilisation** is the operational metric — under-utilised plant has fixed-cost drag; over-utilisation has quality / breakdown risk.
- **GST input credit** is large — purchases of raw materials, machinery, utilities all carry GST that the manufacturer claims as ITC. ITC vs output GST balance is a meaningful signal.
- **Customer concentration** common — manufacturers often supply to a small number of large OEM customers (auto-parts to one OEM, garments to one buyer, etc.).
- **Regulatory licences** — pollution control board (PCB) consent, factories act licence, FSSAI for food, BIS for some products. License lapses are decline events.
- **Labour and PF / ESI** — meaningful workforce; PF / ESI compliance is a regulatory check.
- **Power consumption** — pattern indicates plant utilisation; sudden drops signal trouble.
- **Working-capital cycle longer than trading** — typically `60 – 120 days` end-to-end (raw material to cash from finished-goods sale).

Trading-oriented SME WC rules under-state these factors and either over-extend (longer-than-comfortable WC cycle for the lender) or under-extend (capacity-based limit too tight).

## Standard rules that need adjustment

| Standard rule | Default | Manufacturing overlay |
| --- | --- | --- |
| Working-capital cycle | `<= 90 days` for B | **`<= 150 days`** acceptable; benchmark to industry sub-segment |
| Top buyer concentration | `<= 40%` for A | **`<= 70%`** acceptable if top buyer is a stable large corporate / OEM |
| Inventory turn | `>= 6 / year` for traders | **`>= 4 / year`** for general manufacturing; varies by sub-segment |
| Receivable ageing `> 90 days` | `<= 20%` for A | **`<= 35%`** for corporate-OEM-heavy borrowers (long-payment-cycle norm) |
| Cash conversion cycle | `<= 60 days` for A | **`<= 120 days`** for capital-intensive manufacturing |

## Manufacturing-specific rules to add

### Plant utilisation

| Rule | `mfg_plant_utilisation` |
| --- | --- |
| Purpose | Plant under-utilised has cash-flow drag; very high utilisation has quality / breakdown risk |
| Data source | Borrower declaration; verifiable via electricity consumption pattern |
| Logic | Reported utilisation `%`; cross-check with power consumption from electricity bills |
| Threshold | `60 – 85%` utilisation is healthy; below or above REFER |
| Action | Soft signal |

### Pollution Control Board (PCB) consent

| Rule | `mfg_pcb_consent_valid` |
| --- | --- |
| Purpose | Without PCB consent, plant operation is illegal in many states |
| Data source | Borrower upload; state PCB portal verification |
| Logic | Consent active, not expired, not in non-compliance |
| Threshold | Hard for "red" / "orange" category industries |
| Action | DECLINE on lapse / non-compliance for applicable categories |

### Factories Act licence

| Rule | `mfg_factories_act_licence` |
| --- | --- |
| Purpose | Mandatory for factories employing above worker threshold |
| Data source | Borrower upload |
| Logic | Licence active for applicable plants |
| Threshold | Hard where applicable |
| Action | DECLINE on lapse |

### Customer industry diversification

| Rule | `mfg_customer_industry_diversification` |
| --- | --- |
| Purpose | Manufacturer supplying only one downstream industry has industry-cycle risk |
| Data source | Borrower declaration + GST analysis of buyers |
| Logic | Count of downstream industries served |
| Threshold | `>= 2` distinct industries for A; `1` industry with cyclical sub-sector REFER |
| Action | Per |

### GST input credit utilisation pattern

| Rule | `mfg_gst_input_credit_pattern` |
| --- | --- |
| Purpose | Persistent large unutilised ITC may indicate output suppression (under-reporting sales); persistent ITC mismatch indicates supplier issues |
| Data source | GSTR-2A / 2B vs GSTR-3B liability |
| Logic | ITC vs output liability ratio over `12 months` |
| Threshold | Within typical sub-segment band; outliers REFER |
| Action | Per |

### PF / ESI compliance

| Rule | `mfg_pf_esi_compliance` |
| --- | --- |
| Purpose | Statutory dues unpaid indicate cash-flow stress |
| Data source | EPFO and ESIC portal verification |
| Logic | No material PF / ESI default in last `12 months` |
| Threshold | Hard for accounts above worker threshold |
| Action | DECLINE on material default |

### Power consumption pattern

| Rule | `mfg_power_consumption_pattern` |
| --- | --- |
| Purpose | Power bills are a leading indicator of plant activity; sudden drop signals trouble |
| Data source | Borrower-provided electricity bills (last `12 – 24 months`) |
| Logic | Monthly KWH trend; sudden drop of `> 30%` MoM |
| Threshold | Trend within sub-segment norm |
| Action | REFER on material drop |

### Capex history

| Rule | `mfg_capex_pattern` |
| --- | --- |
| Purpose | Recent large capex affects current cash-flow assessment; over-leveraged capex is stress |
| Data source | Tally / accounting capex schedule; balance sheet |
| Logic | Capex in last `12 months` vs operating cash flow |
| Threshold | Capex covered by operating CF + debt without stressing WC |
| Action | Soft |

## Cash-flow analysis overlays

- **DSC threshold**: `>= 2.0×` standard; manufacturing margins are sensitive to commodity-input price swings.
- **Cash conversion cycle**: Computed end-to-end (raw material to cash). Acceptable `90 – 150 days` per sub-segment.
- **Bank balance pattern**: Often shows monthly OEM-payment cycles (15th / month-end). Detect and treat.

## Sub-segment differences

| Sub-segment | Key characteristics | Pricing band |
| --- | --- | --- |
| **Auto-parts / engineering** | OEM-concentrated, long payment cycles, capex-heavy | Standard A |
| **Garment / apparel** | Seasonal, export-oriented, labour-intensive | Standard A + `50 bps` |
| **Food processing** | FSSAI critical, perishables, supply-chain | Standard A + `50 bps` |
| **Packaging / plastics** | Commodity-input exposed, OEM concentration | Standard A |
| **Metal fabrication / machining** | Job-shop, lumpy orders | Standard A |
| **Electronics / assembly** | Import-dependent, forex risk, fast obsolescence | Standard A + `50 bps` |
| **Pharma manufacturing** | Highly regulated, capex-heavy, anchor / EXIM nuances | Standard A − `50 bps` (if compliant + established) |
| **Textile / yarn** | Commodity exposure, cyclical | Standard A + `50 – 100 bps` |

## Working-capital structure

For manufacturers, the WC line is often **sized to one cycle of operations**:

- Raw material + WIP + finished goods at any point in time.
- Less: trade payables to suppliers.
- = Net working capital need.

A `60-day` cycle manufacturer with `₹2 Cr` monthly turnover needs `~₹4 Cr` of working capital. The platform's sanction amount aligns to this rather than to a generic ticket grid.

## Pricing and exposure

- **OEM-supplier manufacturers** with strong customer credit quality: standard A − `25 bps`.
- **Generic manufacturers**: standard A.
- **Highly cyclical sub-segments** (textile, commodity-exposed): standard A + `50 – 100 bps`.
- **Ticket grid**: typically higher than trading SMEs at the same turnover because WC need is larger; subject to single-borrower exposure cap.

## Common fraud / pitfall patterns

| Pattern | Detection |
| --- | --- |
| **Phantom inventory** (claiming inventory not present) | Physical verification; periodic stock audit |
| **Cycling raw material with related entity** | Related-party transaction analysis |
| **Unreported customer dispute** (held receivables) | Tally vs GST vs bank reconciliation |
| **PCB / factories non-compliance disguised** | Direct verification with PCB / Factories Inspector |
| **Power-cost inflation** for tax-deduction purposes (legitimate up to a point; pattern matters) | Cross-check with reported volume |
| **Cash sales unrecorded** (especially smaller cash-business sub-segments) | GST gap analysis |
| **OEM payment receivable older than claimed** | Direct reconciliation with OEM if possible |

## Data sources to prioritise

- **GST 1 / 3B / 2A / 2B**: monthly.
- **Tally** for inventory, WIP, receivable ageing — strongly recommended.
- **Electricity bills** (12 – 24 months) for plant utilisation.
- **PCB consent / Factories Act licence** verification.
- **PF / ESI compliance** check.
- **Field FI** for plant visit (mandatory for first-time manufacturer).
- **Power consumption data** if available via API or borrower-shared.
- **Bureau** on top customers (OEM / corporate).

## Co-lending implications

Manufacturing SMEs are **highly attractive co-lending candidates**:

- **MSME-PSL eligible** almost universally.
- **Asset-backed pattern** (plant, inventory, receivables) — banks comfortable.
- **Geographic distribution** wide — across industrial clusters.

Specific co-lending pools for "MSME manufacturing" are common among bank partners. CGTMSE coverage may also apply for term loans within thresholds (see [2.14.2](/b2b-lending-india/02-regulatory/cgtmse-scheme/)).

## Sources

- **NIC codes** for manufacturing per Ministry of Statistics classification.
- **State Pollution Control Board** portals (state-specific).
- **EPFO** (`epfindia.gov.in`), **ESIC** (`esic.in`) — compliance verification.
- **CPCB** (`cpcb.nic.in`) — Central Pollution Control Board for environmental references.
- **FSSAI** (`fssai.gov.in`) — food category.
- Standard SME WC underwriting (see [6. Underwriting](/b2b-lending-india/06-underwriting/)).
