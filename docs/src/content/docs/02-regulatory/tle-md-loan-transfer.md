---
title: "2.6.1 Transfer of Loan Exposures (TLE-MD)"
description: RBI Master Direction on Transfer of Loan Exposures, Sep 2021 — sale, securitisation, direct assignment; MRR, MHP, eligible transferees; how CLM-2 sits against this MD and what re-characterises co-lending as a loan sale.
sidebar:
  order: 6.5
---

## Why this matters for the platform

The **Master Direction – Transfer of Loan Exposures** (TLE-MD), `DOR.STR.REC.51/21.04.048/2021-22`, dated **24 September 2021**, governs every transfer of a loan or pool of loans between regulated entities and between an RE and an SPV. It also draws the line between:

- a **co-lending arrangement** (governed by the Co-Lending Master Direction), and
- a **loan transfer** (governed by TLE-MD), and
- a **securitisation** (governed by the Securitisation MD).

If a **CLM-2** arrangement drifts in timing or economics, the regulator can re-characterise it as a TLE transfer, with different accounting, capital, and disclosure consequences. That risk makes this MD the most important "adjacent" rule to co-lending.

## Source

- RBI **Master Direction – Transfer of Loan Exposures, 2021**, `DOR.STR.REC.51/21.04.048/2021-22`, 24 September 2021, available at `rbi.org.in`.
- Companion: **Master Direction – Reserve Bank of India (Securitisation of Standard Assets) Directions, 2021**, `DOR.STR.REC.53/21.04.177/2021-22`, 24 September 2021.

## Scope

The TLE-MD applies to transfers of loan exposures by any RE — scheduled commercial banks, AIFIs, NBFCs (including HFCs), Local Area Banks, RRBs, Small Finance Banks, UCBs — to any other RE, NBFC-ARC, or an SPV under the Securitisation MD. It distinguishes **standard assets** (performing loans) from **stressed assets** (SMA-2 or NPA), with different rules for each.

## Three transfer modes

| Mode | What it is | When used |
| --- | --- | --- |
| **Bilateral sale / direct assignment (DA)** | One-on-one transfer of a loan or pool to another RE; the transferor exits the exposure fully or partially | Standard assets; portfolio rebalancing; capital relief |
| **Securitisation** | Pooling assets and issuing PTCs (pass-through certificates) to multiple investors via an SPV | Standard assets; capital relief; access to capital markets |
| **Stressed asset transfer** | Sale of SMA-2 / NPA assets to NBFC-ARCs or other permitted REs | Stressed-asset resolution |

For an SME WC NBFC, the relevant modes are **direct assignment** (occasional portfolio sale) and, indirectly, the rules that **constrain CLM-2** co-lending from looking like a DA.

## Core requirements for direct assignment of standard assets

### Minimum Holding Period (MHP)

The transferor must have held the loan on its books for a minimum period before assignment:

| Loan type | MHP |
| --- | --- |
| Term loan with original tenor `<= 2 years` | `3 months` from disbursement or `2 months` from first repayment, whichever is later |
| Term loan with original tenor `> 2 years` | `6 months` from disbursement or `2 months` from first repayment, whichever is later |
| Loans with bullet repayment | longer of the above two |

The MHP is RBI's safeguard against using DA as a real-time off-balance-sheet origination channel. It is the **single biggest constraint** that distinguishes CLM-2 (which can assign within `T+15` days under specific co-lending agreements) from a TLE-MD DA (which requires MHP).

### Minimum Retention Requirement (MRR)

For DA of standard assets, the transferor must retain at least **`10%` of the cash flows** of the transferred assets on its books for the life of the loan. The MRR ensures skin-in-the-game and prevents pure originate-to-distribute.

The MRR is the second large operational difference from CLM-1/2 (which has its own retention dynamics per the co-lending agreement, not the TLE-MD's MRR rule).

### Other conditions

- Both transferor and transferee must agree to the transfer in writing.
- The transferee must perform its own due diligence; the transferor cannot represent or warrant credit quality beyond agreed terms.
- The transferor must disclose the borrower-level data to the transferee with consent.
- **True sale criteria** must be met — substantially all risk and reward transferred for the assigned portion.
- The transferor cannot subsequently provide any **credit enhancement** beyond what is contractually defined upfront (no implicit support).

### Pricing

Transfer price is determined by mutual agreement, with the transferor reflecting any gain or loss in its P&L per its accounting policy (IndAS 109 derecognition criteria apply for IndAS-applicable entities).

## How TLE-MD interacts with CLM-2

The **Co-Lending Model (CLM)** circular allows the originator NBFC to book `100%` of a co-lent loan first and then **assign the partner's share** within an agreed window. This *looks* like a direct assignment but is governed by the **CLM circular**, **not** by the TLE-MD — provided:

1. The arrangement was set up under a **board-approved co-lending agreement** between the NBFC and the partner RE *before* origination.
2. The intent to assign the partner's share was **documented at origination**, not decided post-hoc.
3. The assignment happens in the **defined window** (typically `T+1` to `T+15`) consistently across all loans under the arrangement.
4. The share ratio is **stable** and follows the agreement (e.g., always `80:20`).
5. **No MHP is required** because the borrower had two pre-agreed lenders from origination; MRR rules also do not apply because the originator's share is its own share, not a "retention".

If any of these conditions slip — for example, the originator decides post-origination which loans to assign based on subsequent performance, or the assignment ratio varies opportunistically, or the assignment window stretches beyond what the agreement permits — the regulator can **re-characterise** the arrangement as a series of TLE-MD direct assignments, triggering MHP and MRR retroactively.

## Re-characterisation risks

The substance-over-form test the regulator applies during supervision:

| Indicator | If yes, smells like TLE-MD DA, not CLM-2 |
| --- | --- |
| Originator picks which loans go to the partner after origination | Yes |
| Originator retains substantially all credit risk on the "co-lent" portion | Yes (CLM expects risk per ratio) |
| Variable assignment ratio across loans | Yes |
| No board-approved co-lending agreement at origination | Yes |
| Borrower didn't know of co-lending at origination | Yes (DL Guidelines breach also) |
| Partner has unilateral right to refuse specific loans post-origination | Yes (suggests origination wasn't joint) |
| Assignment timing stretches with no clear schedule | Yes |

The cleanest defence is a **tight CLM-2 operating model** with rules, dates, ratios, and documentation enforced.

## Stressed asset transfers

For SMA-2 / NPA transfers, additional rules:

- Eligible transferees include **NBFC-ARCs**, other REs (with constraints), and certain permitted entities.
- A **Swiss Challenge** auction process may be required for transfers above a threshold to ensure best price discovery.
- Stricter true-sale and capital-treatment rules.

For an SME WC NBFC starting up, stressed-asset transfers are a year-4+ activity once the book has aged and NPA pool exists meaningfully.

## Accounting and capital treatment

- On a clean true-sale DA, the transferor **derecognises** the assigned portion from its balance sheet and recognises any gain / loss in P&L.
- The retained MRR portion stays on books; capital adequacy continues on the retained portion.
- For IndAS entities, IndAS 109 derecognition rules apply.
- Capital relief on the transferred portion accrues to the transferor; the transferee assumes capital weight on its share.

## Reporting

- DA transactions reported in the relevant DNBS / DSB returns.
- Material transfers reported in periodic submissions and disclosed in financial statements.

## What to build in the platform

If the platform may do bilateral DA in the future:

- **MHP tracker** per loan — automatic check that any loan being considered for sale meets the MHP threshold.
- **MRR ledger** — tracks the retained `10%` portion and its servicing economics separately.
- **Transferee due-diligence handoff** — secure data room with borrower-level evidence.
- **Sale price / P&L computation** module with IndAS 109 derecognition logic.
- **Implicit-support detector** — alerts if any post-transfer cash flow back to transferor on a transferred loan suggests implicit credit enhancement.

For CLM-2 specifically, the platform must produce **evidence on demand** that all five "not-TLE" conditions are satisfied for every co-lent loan — board-approved agreement reference, pre-origination intent log, assignment-within-window timestamp, share-ratio adherence, etc. The evidence package per loan should explicitly include these markers.

## Sources

- RBI **Master Direction – Transfer of Loan Exposures, 2021**, `DOR.STR.REC.51/21.04.048/2021-22`, 24 September 2021.
- RBI **Master Direction – Reserve Bank of India (Securitisation of Standard Assets) Directions, 2021**, `DOR.STR.REC.53/21.04.177/2021-22`, 24 September 2021.
- RBI **Co-Lending by Banks and NBFCs to Priority Sector**, `FIDD.CO.Plan.BC.No.8/04.09.01/2020-21`, 5 November 2020.
- RBI FAQs on TLE and on Co-Lending — periodically updated at `rbi.org.in`.
