---
title: "1.9 Secured vs unsecured business lending"
description: When to lend against collateral, when to lend unsecured against cash-flow, and what the regulatory, operational, and recovery implications of each are. Strong bias toward unsecured cash-flow lending for the SME WC wedge.
sidebar:
  order: 9
---

A common starting question for a new lender is: secured or unsecured. The honest answer for the SME WC wedge described in this spec is **unsecured, cash-flow-backed, short-tenure**. Collateral helps in specific niches, but for `₹20 – 50 lakh`, `60 – 180`-day repeat borrowers, the collateral cost-benefit is structurally bad.

This page explains why, and where the exceptions are.

## Unsecured cash-flow lending

### What it is

Loans without collateral, underwritten primarily on bank-statement, GST, bureau, and accounting data (and sometimes anchor data). The lender's recovery rights are contractual + bureau + NACH-bounce + legal — not asset-based.

### Where it works

- **Short tenure** (`30 – 180` days) — limits exposure window.
- **High-velocity transactional data** (GST, e-invoice, bank, Tally) — allows monitoring.
- **Repeat borrower** — second-loan default rate << first-loan; data accumulates.
- **Cash-flow-rich, asset-light businesses** — traders, services, distributors, e-commerce sellers.

### Operational complexity

Low at origination, moderate at collection. No collateral docs, no property visit (other than business address verification), no asset valuation.

### Capital efficiency

Highest of any model — `100% LTV` on income / cash-flow, no haircut for collateral overcollateralisation.

### Where it doesn't work

- Long tenure (`> 24` months) — too much risk window.
- Capital-intensive borrowers (manufacturing with heavy inventory) where business value is in assets.
- Distressed or near-distressed borrowers — needs collateral cushion.

## Secured lending

### Variants

| Variant | Collateral | Use case |
| --- | --- | --- |
| **LAP (Loan Against Property)** | Residential / commercial property | Larger ticket (`₹25 lakh – ₹2 Cr+`), longer tenure |
| **Loan against shares / securities** | Listed equity, MFs, bonds | Bridge, top-up |
| **Gold loan** | Physical gold | Small-ticket, retail |
| **Equipment / machinery loan** | The asset being financed | Capex |
| **Loan against rent receivables (LRR)** | Lease contract | Real-estate cash-flow |
| **Inventory / hypothecation loan** | Stock, raw materials | Manufacturing WC |
| **Receivables-backed lending** | Receivables (book debt) | Invoice / SCF (see those pages) |

### Operational complexity

Material. Property valuation, legal opinion, search report, title insurance, registered mortgage, MoDT, CERSAI registration, SARFAESI eligibility, post-disbursement monitoring, insurance, periodic re-valuation, repossession workflow.

Each of these is a vendor relationship and a workflow.

### Capital efficiency

Lower than unsecured. LTV typically `50% – 70%` for LAP (depending on property type and city). Capital deployed = LTV × collateral value.

### Recovery

Better than unsecured for properly secured loans — **SARFAESI Act, 2002** gives NBFCs (above certain asset thresholds, or via specific notification) the power to enforce security without court intervention. But the enforcement cycle is still `12 – 36 months` typical, longer for residential where consumer-protection courts intervene.

### Where it works

- Large ticket (`> ₹25 lakh`).
- Long tenure (`> 24 months`).
- Borrowers without strong cash-flow history but with assets.
- Self-employed professionals, traders with property but informal income.

### Where it doesn't work

- Small ticket — collateral processing cost destroys economics.
- Short tenure — collateral overhead is amortised over too little interest income.
- Cash-flow-strong borrowers — collateral adds nothing the data doesn't already give.

## Comparison

| Dimension | Unsecured cash-flow | Secured |
| --- | --- | --- |
| Origination cost | Low (`₹1k – ₹5k` of API + tech) | High (`₹15k – ₹50k` of valuation + legal) |
| Cycle time | Days | Weeks |
| LTV | Effectively `100%` of income | `50 – 70%` of collateral |
| Best tenure | `< 180` days | `> 24` months |
| Best ticket | `< ₹50 lakh` | `> ₹25 lakh` (for residential LAP) |
| Credit cost | `1.5 – 3.5%` if underwriting tight | `0.5 – 1.5%` due to collateral cushion |
| Recovery if default | NACH + bureau + legal; messy | SARFAESI enforcement; slow but eventually effective |
| Capital turn | High | Low |
| Pricing | `18 – 24%` | `12 – 18%` |
| Net ROA | `2.5 – 6%` | `1.5 – 3.5%` |

For the same `₹` of capital, unsecured cash-flow at short tenure usually beats secured at long tenure on ROA — because the **capital turns more times per year** and the **fee revenue annualises**. Secured lending wins on **credit cost and recovery certainty**, but loses on **velocity**.

## Regulatory deltas

| Item | Secured | Unsecured |
| --- | --- | --- |
| KYC / KYB | Same | Same |
| KFS / FPC / Digital Lending Guidelines | Same | Same |
| Collateral registration | CERSAI mandatory (for property, plant, equipment, book debts) | Not applicable |
| SARFAESI eligibility | Depends on NBFC asset size and notification | Not applicable |
| Provisioning (NPA) | Different — secured has higher recovery assumption | Higher provisioning on the unsecured portion |
| Asset classification | Same SMA / NPA timelines | Same |
| Recovery agent rules | Same | Same |
| Repossession rules | Strict; consumer-protection courts intervene heavily for residential | Not applicable |

## Technology modules for secured

In addition to standard NBFC modules:

- **Collateral management** — collateral master, valuation history, periodic re-valuation, insurance tracking.
- **CERSAI integration** — for registration of secured loans (CKYCR also covers KYC; CERSAI also registers security interest under SARFAESI).
- **Legal docs** — registered mortgage / MoDT / hypothecation deed; longer set than unsecured.
- **Insurance** — for the underlying asset.
- **Repossession workflow** — only if secured product portfolio exists.

## Fit for the wedge

**Stay unsecured.** The SME WC wedge in this spec is fundamentally:

- Small ticket (`₹20 – 50 lakh`)
- Short tenure (`60 – 180` days)
- Cash-flow-rich borrowers (CA + Tally + GST signals)
- Repeat business

Each of these characteristics individually argues against secured. Together they overwhelm any case for collateral.

Where the platform may want a **collateral-backed product line in year 3+**:

- **LAP for top-tier repeat borrowers** who need a larger, longer-tenure loan than their cash-flow alone supports.
- **Equipment loans for distributors / manufacturers** with a clear asset-purchase need.
- **CGTMSE-backed term loans** — the **Credit Guarantee Fund for Micro and Small Enterprises** provides government guarantee up to `85%` of loan, often without collateral; for an NBFC that has built MSME competence, this is a high-value add-on.

These remain **complements, not the wedge**.

## Sources

- **SARFAESI Act, 2002** — Securitisation and Reconstruction of Financial Assets and Enforcement of Security Interest Act.
- **CERSAI** — Central Registry of Securitisation Asset Reconstruction and Security Interest (`cersai.org.in`).
- **CGTMSE** — Credit Guarantee Fund Trust for Micro and Small Enterprises (`cgtmse.in`).
- RBI **Master Direction – Income Recognition, Asset Classification and Provisioning Norms for NBFCs** (IRACP norms, NBFC-specific).
