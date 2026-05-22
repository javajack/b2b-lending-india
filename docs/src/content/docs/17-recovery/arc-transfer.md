---
title: "17.5 NBFC-ARC transfer (stressed-asset sale)"
description: Selling stressed loans to NBFC-ARCs (Asset Reconstruction Companies) — when it makes sense, pricing, Swiss Challenge process, SR (Security Receipts), accounting, regulatory frame.
sidebar:
  order: 6
---

For pools of NPA loans where recovery has stalled, the lender can **sell the loans to an NBFC-ARC** (Asset Reconstruction Company). The ARC takes over the assets, takes the recovery effort, and the lender exits the exposure (in part or full).

This is the **final tool** in the recovery toolkit. It cleans up the lender's book of long-dormant NPAs and lets specialised ARC operators do what they're built to do.

**This page is informational; not legal / regulatory advice.**

## What an NBFC-ARC is

- Specialised entity registered with RBI under the SARFAESI Act.
- Function: buy stressed financial assets from lenders, take possession via SARFAESI rights, work them out, recover.
- Examples: ARCIL, Edelweiss ARC, JM Financial ARC, Phoenix ARC, Reliance ARC, Asset Reconstruction Co. (India) Ltd, and others.

## When ARC transfer makes sense

- **Long-tenured NPA pools** (`> 24 months` since classification).
- **Recovery effort exhausted** — internal team has run options.
- **Asset class is ARC-suitable** — secured loans (LAP, equipment) work well; pure unsecured SME WC is harder to monetise via ARC.
- **Lender wants book cleanup** — large NPA pool drag on capital adequacy and management attention.
- **Material aggregate value** — typically pools above `₹5 – 25 Cr` (ARC interest threshold; small pools not attractive).

For a small SME WC NBFC with `< ₹50 Cr` book, NBFC-ARC route is typically a **year-3+** option once meaningful NPA aggregate exists.

## When ARC transfer DOESN'T make sense

- **Small NPA pool** — ARC pricing very poor on small pools.
- **Pure unsecured WC** — ARCs prefer secured / asset-backed pools.
- **Active legal proceedings** with imminent recovery — sell after recovery.
- **Loans that can be settled** — direct settlement usually nets more than ARC sale.

## Pricing — what ARCs pay

ARCs typically pay **`5 – 35%` of outstanding** for stressed-asset pools, depending on:

- Asset quality (secured vs unsecured).
- Aging (older = lower).
- Documentation quality.
- Recovery potential per ARC's assessment.
- Pool size and composition.

Lower-quality pools (very old, unsecured, poor documentation) may attract single-digit pricing.

## Sale structure — cash vs SR

ARCs pay in two forms:

### A. Pure cash sale

- ARC pays full purchase consideration in cash upfront.
- Lender removes assets from book; recognises loss (purchase consideration `-` book value).
- Cleanest outcome.
- Lower price typically.

### B. Cash + SR (Security Receipts)

- ARC pays part in cash; balance in SRs.
- SRs represent claim on future recovery from the pool.
- ARC recovers; lender receives subsequent payouts via SR redemptions.
- **Lender remains "on the hook" for the SR portion** until redeemed.
- Higher initial consideration usually.

Under RBI's regulations on SRs:

- SRs are **rated** by approved credit rating agencies.
- Lender's accounting depends on rating + own assessment.
- SRs may be **traded** to other investors.

### C. Recent regulatory direction

RBI has periodically tightened SR-based arrangements to ensure pricing transparency and to prevent lenders from artificially maintaining book values via SR holdings without realistic recovery prospects.

The current preference is **higher cash component** vs SR-heavy structures.

## Swiss Challenge process

For sales above specified value thresholds, RBI requires **competitive bidding** via:

- Initial bid from one ARC.
- Public notice inviting other ARCs to better the bid.
- Bidding rounds.
- Highest bid wins.

This ensures market-discovery pricing.

For smaller transactions, bilateral negotiation acceptable.

## Process steps

```
1. Lender identifies pool of NPA loans suitable for ARC sale
        │
        ▼
2. Internal valuation / pricing expectation
        │
        ▼
3. Initial outreach to ARCs (RFP-style)
        │
        ▼
4. ARC due diligence — borrower / asset / documentation review
        │
        ▼
5. Initial bid from ARC
        │
        ▼
6. (If above threshold) Swiss Challenge — other ARCs invited
        │
        ▼
7. Final ARC selected
        │
        ▼
8. Sale agreement + assignment of underlying loan agreements + security
        │
        ▼
9. Sale consideration paid (cash + SR per structure)
        │
        ▼
10. Lender's books — assets removed; loss recognised
        │
        ▼
11. ARC takes over recovery; lender's role ends (except SR if applicable)
```

## Documentation transfer

- All underlying loan documents transferred to ARC.
- Security interest (mortgage / hypothecation) re-registered in ARC's name (CERSAI update).
- Borrower notified of assignment.
- Lender's role ends; future recovery is ARC's.

## Accounting

- **Write-down to sale consideration** — recognise loss.
- **De-recognition** of assets from balance sheet (per IndAS 109 derecognition criteria).
- **SR holdings** (if any) recognised as financial asset; periodic mark-to-market based on recovery expectations.
- **Subsequent SR redemptions** recognised as recovery income.

## Regulatory frame

- **SARFAESI Act, 2002** + **Securitisation Companies and Reconstruction Companies (Reserve Bank) Guidelines and Directions, 2003** govern ARCs.
- **RBI Master Direction – Transfer of Loan Exposures, 2021** — applies for transferring loans broadly; ARC-specific rules within.
- **Indian Accounting Standards (IndAS)** — for IndAS-applicable lenders.

## Practical considerations

- **Borrower disruption** — borrower's relationship transfers; they may resist, complain, dispute.
- **Reputation** — repeated ARC sales signal underwriting issues; manage external perception.
- **Internal data loss** — ARC has the books; lender's recovery experience knowledge is lost.
- **Compliance audit** — sale process must be properly documented; pricing reasonableness defensible.

## Per-NPA vs pool sale

- **Per-NPA sale**: rare; mostly bulk-pool transactions.
- **Pool sale**: typical; multiple NPAs bundled.

Pool composition affects price — mixed-quality pools may average down; high-quality-uniform pools price better.

## Alternative — bilateral sale to another lender

In some cases, a stressed asset may be sold to another lender (not ARC):

- Another NBFC with portfolio appetite.
- A larger lender absorbing the loan.

This is governed by **TLE-MD** rather than ARC-specific rules. See [2.6.1 TLE-MD](/b2b-lending-india/02-regulatory/tle-md-loan-transfer/).

## What the platform must support (if ARC transfers contemplated)

- **NPA pool curation** — identify pools by age, asset class, geographic concentration.
- **Pool documentation packaging** — assemble all loan documents for ARC diligence.
- **Bidder management** — track ARC outreach, bids, decisions.
- **Sale execution** — agreement, payment, derecognition.
- **SR management** (if any) — track SR holdings, marks-to-market, redemptions.

## Frequency

For a healthy NBFC, ARC sales are an **annual / semi-annual exercise** for accumulated stressed assets — not a routine flow.

## Compliance touchpoints

- **SARFAESI Act + SR Directions**.
- **TLE-MD** (general loan transfer framework).
- **IndAS 109** (for IndAS lenders).
- **Board policy** on NPA sales.
- **Audit committee oversight** — material sales reviewed by audit committee.

## Related

- [17.1 Strategy by bucket](/b2b-lending-india/17-recovery/strategy-by-bucket/).
- [17.4 Settlement and restructuring](/b2b-lending-india/17-recovery/settlement-and-restructuring/).
- [2.6.1 TLE-MD](/b2b-lending-india/02-regulatory/tle-md-loan-transfer/).
- [11. Risk register](/b2b-lending-india/11-risk-register/).
