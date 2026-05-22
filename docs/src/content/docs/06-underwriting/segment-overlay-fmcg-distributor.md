---
title: "6.9 Segment overlay — FMCG distributor"
description: Underwriting overlay for FMCG distributors — anchor depth, claim cycles, beat-route operations, channel finance integration, distinct from generic trading.
sidebar:
  order: 9
---

## Why FMCG distribution is distinct

FMCG distribution is one of the most data-rich, anchor-dependent, and structurally predictable SME segments in India. Unilever, Nestlé, ITC, P&G, Dabur, Marico, Britannia, Parle, Adani Wilmar, Mondelez — each maintains a network of `1,000 – 10,000` distributors covering specific territories. The borrower is the **anchor's distributor**, and the anchor is the borrower's single largest commercial relationship.

The structural attributes:

- **Single-anchor dominance is the norm** — many distributors are exclusive to one or two anchors. Top anchor commonly `70 – 95%` of business.
- **Beat-route operations** — distributors deliver to retail outlets on planned weekly routes; pattern is well-defined, geographic, and traceable.
- **Anchor schemes drive volatility** — quarterly volume schemes, target-linked credit notes, festival schemes; bank flows show large lumpy receipts that distort short-window analysis.
- **Claim cycles** — distributor pays anchor upfront; anchor pays back schemes / damages claims weeks to months later. Reconciliation friction is normal.
- **High inventory turn for fast-moving categories** (`12 – 24 turns / year`); lower for slow categories.
- **Receivables from `100 – 1,000+` retail outlets** in a territory; very low individual concentration.
- **Bank reconciliation distorted by anchor settlements** — large transfers from anchor for schemes / claims look like sales but aren't.

## Standard rules that need adjustment

| Standard rule | Default | FMCG overlay |
| --- | --- | --- |
| Top supplier concentration | `<= 50%` for A | **`<= 90%` is acceptable** if it's an established anchor (Unilever, Nestlé tier) |
| Top buyer concentration (retail outlets) | `<= 40%` | **Not applicable** — distribution is to many outlets; concentration measured differently |
| Monthly GST volatility | `<= 50%` CV for A | **`<= 80%`** because of scheme months / festival months |
| Bank credit vs GST sales | `<= 15%` divergence | **`<= 25%`** acceptable because anchor scheme payments are bank inflows not GST sales |
| Receivable ageing `> 90 days` | `<= 20%` for A | **`<= 30%`** if there are pending anchor claims (verify) |
| Inventory turn | `>= 6` for traders | **Varies by category**: `>= 15` for FMCG fast-movers; `>= 6` for slow-movers |

## FMCG-specific rules to add

### Anchor distributorship status

| Rule | `fmcg_anchor_distributorship_active` |
| --- | --- |
| Purpose | An exited or under-review distributor has imminent cash-flow risk |
| Data source | Anchor-issued letter (if available); GST purchase pattern stability over last `6 months` |
| Logic | Stable purchase volumes from claimed anchor over last `6 months`, no sudden drop |
| Threshold | Hard if anchor declared exit; soft signal if purchases dropping `> 30%` MoM |
| Action | DECLINE on exit; REFER on declining purchases |

### Anchor tier classification

| Rule | `fmcg_anchor_tier` |
| --- | --- |
| Purpose | Tier-1 anchors (large multinationals) carry less anchor-default risk than Tier-3 |
| Data source | Internal anchor classification table |
| Logic | Tier-1 (top 30 FMCG companies in India), Tier-2 (mid), Tier-3 (small / regional) |
| Threshold | Pricing and exposure differ by tier |
| Action | Adjust risk grade |

### Beat-route stability

| Rule | `fmcg_beat_route_stability` |
| --- | --- |
| Purpose | Distributor losing territory / changing routes signals anchor stress |
| Data source | Borrower declaration + GST area-of-sales pattern from GSTR-1 |
| Logic | Geographic stability of customer base over last `12 months` |
| Threshold | `>= 80%` overlap year-over-year |
| Action | REFER on material change |

### Claim pattern health

| Rule | `fmcg_claim_pattern_health` |
| --- | --- |
| Purpose | If anchor claims are routinely delayed beyond agreement, distributor is unfunded |
| Data source | Borrower declaration of pending claims; bank pattern of anchor-receipts |
| Logic | Pending claims `<= 60 days` average |
| Threshold | Pending `> 90 days` REFER |
| Action | Per |

### Sub-stockist arrangement (if applicable)

| Rule | `fmcg_sub_stockist_exposure` |
| --- | --- |
| Purpose | Some distributors are themselves sub-stockists to larger distributors — concentration risk on the parent |
| Data source | Borrower declaration |
| Logic | Sub-stockist flag |
| Action | Treat as PSL-eligible if MSME; pricing reflects added concentration risk |

## Cash-flow analysis overlays

For FMCG WC, the cash-flow rules:

- **DSC threshold**: `>= 1.5×` for A — relatively low because cycle is short, repeat is high.
- **Working-capital cycle**: `15 – 45 days` typical for fast-movers; `> 60` REFER.
- **Bank balance pattern**: shows characteristic "drain after anchor remittance" pattern — distributor pays anchor end-of-month, balance dips, then rebuilds from retail collections. Detect and treat as normal.

## Channel-finance integration

For top-tier FMCG anchors, **channel-finance programmes** often exist where the anchor:

- Provides distributor data (purchase patterns, scheme accruals, claim cycle).
- May provide **FLDG / DLG** (capped at `5%` per RBI rules — see [2.5](/b2b-lending-india/02-regulatory/dlg-fldg/)).
- May co-design loan products specifically for their distributor network.

These programmes are the **highest-quality SCF opportunities** in the FMCG space:

- Anchor concentration risk is mitigated by anchor cooperation.
- Credit cost drops materially.
- Origination is via anchor's distributor list (very low CAC).
- Co-lending appetite is high (PSL + low risk = bank-friendly).

If launching FMCG distributor lending at scale, prioritise **one or two channel-finance programmes** with top anchors over generic FMCG distributor lending.

## Pricing and exposure

| Tier | Pricing range | Ticket grid bump |
| --- | --- | --- |
| Tier-1 anchor distributor (Unilever, Nestlé, etc.) | Standard A − `50 bps` | Up to `1.5×` standard |
| Tier-2 anchor | Standard A | Standard |
| Tier-3 / regional | Standard A + `50 – 100 bps` | Standard or lower |
| Channel-finance programme | Per anchor agreement; often best pricing | Per programme |

## Common fraud patterns

| Pattern | Detection |
| --- | --- |
| **Claiming a higher-tier anchor than actual** | GSTR-2A vendor verification |
| **Inflating turnover with bonus stock** | Smooth purchase analysis; compare unit volumes |
| **Cycling stock with related entities** | Look for related-party patterns in GST |
| **Phantom claims from anchor** | Reconciliation with bank inflows |
| **Sub-distributor pretending to be primary** | Field FI; vendor verification |

## Data sources to prioritise

- **GSTR-2A** for anchor purchase verification (highest signal).
- **Bank statements** with anchor-payment pattern analysis.
- **Tally** for inventory, receivable ageing, claim register (if accounting captures).
- **Field FI** for warehouse / fleet / route capability.
- **Anchor data** (if channel-finance) for ground truth.

## Co-lending implications

FMCG distributor portfolios are **strongly co-lendable**:

- Almost universally PSL-eligible (MSME distributors).
- Risk profile predictable and bank-friendly.
- Geographic distribution wide.
- Anchor backing reduces partner anxiety.

Channel-finance pools with top anchors often have dedicated co-lending arrangements with banks who value the anchor-backing signal.

## Sources

- **NIC codes** for FMCG distribution per Ministry of Statistics classification.
- Industry data on FMCG distributor networks (vendor-published).
- Standard SME WC underwriting (see [6. Underwriting](/b2b-lending-india/06-underwriting/)).
- Anchor channel-finance programmes (anchor-specific; verify with anchor commercial team).
