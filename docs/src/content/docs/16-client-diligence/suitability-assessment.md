---
title: "16.8 Suitability assessment"
description: Matching product to borrower — when a borrower passes underwriting but the product isn't the right fit. Avoiding mis-selling; offering alternatives; declining on suitability grounds even when capacity exists.
sidebar:
  order: 9
---

A borrower passes underwriting capacity check. Bureau is fine, GST is fine, bank-statement shows healthy cash flow, no fraud flags. They want a `₹40 lakh` `180-day` working-capital line.

Should they get it? Not necessarily.

If their cash-flow cycle is `45 days`, the loan is too long; they'll sit on idle cash paying interest. If their cycle is `200 days`, the loan is too short; they'll struggle to repay on schedule. If they need the money to expand into a new product line (capex), a WC line isn't the right product — they need a term loan. If they're a one-time borrower (renovation, equipment purchase), a revolving line creates open exposure when a closed-end loan would do.

**Suitability assessment** is the discipline of matching product to borrower — and declining the wrong-fit even when capacity exists.

## Why suitability matters

- **Borrower outcomes**: a wrongly-sized loan creates either avoidable interest cost (oversized) or repayment stress (undersized / wrongly-timed).
- **Lender outcomes**: wrong-fit loans default more — wrong-purpose loans often go to non-business uses, wrong-tenure loans struggle with cash-flow timing.
- **Regulatory**: the **Fair Practices Code** expects loans to be appropriate for borrower needs; mis-selling is a complaint and audit risk.
- **Reputation**: borrowers who default on wrong-fit loans don't recommend the lender, and may articulate dissatisfaction publicly.

## Suitability dimensions

### A. Tenure match

| Borrower cash cycle | Loan tenure (per draw / EMI) | Suitable? |
| --- | --- | --- |
| `30 days` | `30 days` | Yes |
| `30 days` | `90 days` | Acceptable but borrower may pre-close early |
| `30 days` | `180 days` | Too long; suggests pre-closure or non-business use |
| `90 days` | `30 days` | Too short; borrower will struggle |
| `90 days` | `60 – 120 days` | Yes |
| `180 days` | `120 days` | Acceptable; borrower may roll |
| `180 days` | `90 days` | Too short; high renewal frequency = friction |

### B. Amount match

| Claimed monthly working-capital need | Sanctioned line | Suitable? |
| --- | --- | --- |
| `₹5 lakh` | `₹5 lakh` | Yes |
| `₹5 lakh` | `₹20 lakh` | Oversized; risk of misuse |
| `₹5 lakh` | `₹2 lakh` | Undersized; borrower will seek additional credit elsewhere (stacking) |
| `₹50 lakh` | `₹20 lakh` | Partial; offer with explicit explanation |

### C. Product type match

| Borrower need | Recommended product |
| --- | --- |
| Cyclical working capital | Revolving WC line |
| One-time inventory build | Short-term loan (closed) |
| Capex / equipment | Term loan (longer tenure) |
| Specific invoice financing | Invoice-backed product |
| Distributor / anchor purchase | SCF / anchor-backed line |
| Cash-flow bridge between receivables | Receivables-backed loan |
| Long-term project | Outside SME WC scope |
| Personal need | DECLINE — not a business borrower |

### D. Repayment-source match

| Borrower's primary cash inflow | Repayment mechanism |
| --- | --- |
| Monthly receivables (B2B) | Monthly NACH or bullet at line maturity |
| Daily UPI / POS receipts | Weekly / daily smaller debits via UPI AutoPay |
| Quarterly large receipts (project-based) | Quarterly bullet |
| Marketplace settlements (`weekly`) | Settlement-flow-based (where structured) |
| Cash business with weekly bank deposits | NACH with timing aligned |

### E. Risk-grade fit

- **A-grade** borrower offered B-product (higher rate, smaller ticket) — borrower likely declines; lender loses good borrower to competitor.
- **C-grade** borrower offered A-product (low rate, large ticket) — capacity over-extended; default risk.

Always grade first; match product to grade.

### F. Stage-of-relationship fit

- **First-loan thin-file** → graduated lending small ticket, short tenure.
- **Repeat-borrower** with clean track → step-up to next ticket / tenure.
- **Long-vintage clean borrower** → premier product (lower pricing, longer tenure, larger ticket).

## When to decline on suitability grounds

Even with capacity, decline if:

- **Purpose is misaligned** with product.
- **Tenure clearly wrong** for borrower's cycle.
- **Amount clearly excessive** for stated need.
- **Borrower has alternative cheaper sources** they're not using (suggests undisclosed reason — investigate).
- **Borrower's stated cash-flow doesn't match the proposed servicing requirement** (DSC unhealthy even if technically passing the floor).

## Offering alternatives

Suitability assessment isn't always "approve or decline". Often it's "decline this exact request and offer this better-fit alternative":

- Borrower asks for `₹40 lakh / 180-day` line; you decline that but offer `₹25 lakh / 90-day` line.
- Borrower asks for revolving line; you decline that but offer term loan.
- Borrower asks for `₹30 lakh`; you decline but offer `₹15 lakh` to start with graduated step-up after `6 months` clean.

These should be clearly communicated as alternatives, with the rationale.

## Borrower-facing suitability communication

The KFS includes basic loan terms. Suitability nuance is communicated in:

- **The offer screen** — visible comparison of what borrower asked vs what's being offered.
- **Indicative cash-flow projection** — "your projected EMI of `₹X` is `Y%` of your monthly cash flow".
- **Suitability rationale** — short explanation of why this product / amount / tenure.
- **Cooling-off period** disclosed — borrower can exit if mismatched.

## Borrower's own suitability declaration

Some lenders ask the borrower to acknowledge:

- "I understand this loan has a tenure of `X days` and I expect to repay from `Y cash-flow source`."
- "I understand I have a cooling-off period of `Z days`."
- "I understand the all-in cost (APR) is `W%`."

This is paternalistic for many sophisticated borrowers but useful for thin-file / first-time borrowers as a Fair Practices Code best practice.

## Suitability and channel

Channels have different suitability tendencies:

| Channel | Tendency |
| --- | --- |
| Direct (borrower portal) | Borrower self-selects; lender should validate |
| DSA | DSA may push larger / more profitable products; lender should counter-validate |
| CA-led | CA usually knows borrower's needs; suitability typically good |
| Anchor | Anchor's product fits the anchor's cycle; usually good |
| Embedded | Partner-product specific; pre-curated for suitability |

Track DSA channels for mis-fit rates — DSAs with high decline-on-suitability rates may need training or de-prioritisation.

## Suitability and FPC

The Fair Practices Code expects:

- Loan amount, tenure, repayment terms suitable to borrower's needs.
- Borrower has been informed of alternatives.
- Borrower has the cooling-off right.
- No mis-selling of unsuitable products.

Borrowers can complain to RBI / ombudsman about unsuitable lending. Repeated complaints in a specific pattern attract regulatory attention.

## What the platform must build

- **Suitability scoring** as part of the decision engine — outputs a fit score along with the credit grade.
- **Alternative-offer engine** — proposes alternatives when the requested product / amount / tenure isn't optimal.
- **Borrower acknowledgement** capture for suitability disclosures.
- **Channel-level suitability analytics** — track DSA / CA / anchor mis-fit rates.

## Compliance touchpoints

- **Fair Practices Code** — suitability and mis-selling.
- **Digital Lending Guidelines** — borrower has cooling-off + clear product disclosure.
- **DPDP** — using behavioural data for suitability decisioning requires consent.

## Related

- [6. Underwriting](/b2b-lending-india/06-underwriting/) — capacity / risk grading.
- [2.3 Digital Lending Guidelines](/b2b-lending-india/02-regulatory/digital-lending-guidelines/) — disclosure requirements.
- [2.11 Fair Practices Code](/b2b-lending-india/02-regulatory/fair-practices-grievance-recovery/) — suitability + mis-selling.
- [16.9 Recovery readiness](/b2b-lending-india/16-client-diligence/recovery-readiness/) — suitability also helps recovery.
