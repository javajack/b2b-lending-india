---
title: "2. Regulatory framework"
description: Every RBI Master Direction, circular, and Act that applies to an NBFC running SME working-capital lending — registration, classification, Scale-Based Regulation, Digital Lending, DLG, co-lending, KYC, AA, asset classification, FPC, recovery, data privacy, IT/cyber, outsourcing, compliance calendar.
sidebar:
  order: 1
---

This section catalogues every regulation that bites on an NBFC running SME working-capital lending in India. It is organised by **subject** rather than by **circular**, because in practice an engineer or compliance officer asks "what rules apply to my disbursement screen" — not "what does circular `XYZ.123` say".

Every page below answers the same questions:

1. **Rule summary** — what the rule actually requires, in plain English.
2. **Source citation** — RBI circular number, date, link via `rbi.org.in`.
3. **Applicability** — which NBFC layers / which products / which flows.
4. **Product implications** — what your product / UX must look like.
5. **System implications** — what your code must do / what data must be captured.
6. **Documents that must be generated**.
7. **Workflow that must exist**.
8. **Reports that must be produced**.
9. **Audit evidence required**.

## Table of regulations

| Page | Covers | Key sources |
| --- | --- | --- |
| [2.1 NBFC registration and classification](/b2b-lending-india/02-regulatory/nbfc-registration-and-classification/) | CoR, NOF, NBFC types | RBI Master Direction – SBR Directions, 2023 |
| [2.2 Scale-Based Regulation](/b2b-lending-india/02-regulatory/scale-based-regulation/) | Base / Middle / Upper / Top layer obligations | `DOR.CRE.REC.No.60/03.10.001/2021-22`, 22 Oct 2021 |
| [2.3 Digital Lending Guidelines](/b2b-lending-india/02-regulatory/digital-lending-guidelines/) | LSP / DLA / borrower disclosures / fund flow / cooling-off | `DOR.CRE.REC.66/21.07.001/2022-23`, 2 Sep 2022 |
| [2.4 LSP obligations and KFS](/b2b-lending-india/02-regulatory/lsp-obligations-and-kfs/) | LSP perimeter, Key Fact Statement standard format | DL Guidelines + FAQs |
| [2.5 DLG / FLDG](/b2b-lending-india/02-regulatory/dlg-fldg/) | `5%` cap, structure, accounting, disclosure | `DOR.CRE.REC.21/21.07.001/2023-24`, 8 Jun 2023 |
| [2.6 Co-lending guidelines](/b2b-lending-india/02-regulatory/co-lending-guidelines/) | CLM-1, CLM-2, written agreement, customer interface | `FIDD.CO.Plan.BC.No.8/04.09.01/2020-21`, 5 Nov 2020 |
| [2.7 KYC, CKYC, CERSAI](/b2b-lending-india/02-regulatory/kyc-ckyc-cersai/) | KYC Master Direction; CKYC upload; CERSAI security registration | KYC MD `DBR.AML.BC.No.81/14.01.001/2015-16` (as amended) |
| [2.8 Account Aggregator rules](/b2b-lending-india/02-regulatory/account-aggregator-rules/) | NBFC-AA framework, consent artefact, FI-FIP-FIU roles, data use | RBI NBFC-AA Master Direction Sep 2016 (as amended); DPDP Act 2023 |
| [2.9 Bureau reporting](/b2b-lending-india/02-regulatory/bureau-reporting/) | Mandatory monthly reporting to all 4 bureaus; data quality | CICRA 2005; RBI directions to CICs |
| [2.10 Asset classification, NPA, provisioning](/b2b-lending-india/02-regulatory/asset-classification-npa-provisioning/) | SMA-0/1/2/NPA timelines; daily classification; provisioning grid | IRACP norms for NBFCs (latest version on rbi.org.in) |
| [2.11 Fair Practices, grievance, recovery](/b2b-lending-india/02-regulatory/fair-practices-grievance-recovery/) | FPC; recovery agent rules; ombudsman; time-of-day; harassment ban | RBI FPC for NBFCs; Internal Ombudsman MD |
| [2.12 Data privacy (DPDP Act 2023)](/b2b-lending-india/02-regulatory/data-privacy-dpdp/) | Notice, consent, purpose limitation, breach reporting, data principal rights | Digital Personal Data Protection Act 2023 |
| [2.13 IT / cybersecurity Master Direction](/b2b-lending-india/02-regulatory/it-cybersecurity-master-direction/) | IT governance, risk, controls, audit, BCP, incident reporting | RBI IT MD, 7 Nov 2023 |
| [2.14 Outsourcing of IT / financial services](/b2b-lending-india/02-regulatory/outsourcing-master-direction/) | Board-approved policy, MSA, audit rights, exit | RBI Outsourcing of IT Services MD, 10 Apr 2023 |
| [2.15 Compliance calendar](/b2b-lending-india/02-regulatory/compliance-calendar/) | Annual / quarterly / monthly returns and reports | RBI / SBR returns schedule |

## Regulatory architecture in one diagram

```
                   ┌─────────────────────────────────┐
                   │   RBI – DoR, FIDD, DPSS, CGM    │
                   │ (NBFC reg, payments, fintech)   │
                   └────┬──────────┬─────────────────┘
                        │          │
        Scale-Based Regulation     Digital Lending + DLG
            (entity level)           (product/flow level)
                        │          │
                ┌───────▼──────────▼───────┐
                │     Your NBFC entity     │
                └───────┬──────────────────┘
                        │
        ┌───────────────┼──────────────────┐
        │               │                  │
   KYC / CKYC      IRACP / SBR Cap     FPC / Grievance / Recovery
   (onboarding)    (book quality)         (borrower conduct)
        │               │                  │
        └───────────────┼──────────────────┘
                        │
              Bureau reporting (CICRA)
                        │
                        │
              CKYCR / CERSAI / NESL
                        │
              Account Aggregator (consent)
                        │
              DPDP (personal data)
                        │
              IT MD + Outsourcing MD (tech + vendors)
```

## How to use this section

- **Engineering** — every page has a **system implications** block. Treat each item there as an acceptance criterion for the relevant feature.
- **Compliance** — every page has a **documents / workflow / audit** block. Use as your control framework.
- **Product** — every page has a **product implications** block. Use to write UX requirements.
- **Credit** — focus on [Asset classification](/b2b-lending-india/02-regulatory/asset-classification-npa-provisioning/), [Bureau reporting](/b2b-lending-india/02-regulatory/bureau-reporting/), [DLG](/b2b-lending-india/02-regulatory/dlg-fldg/), [Recovery](/b2b-lending-india/02-regulatory/fair-practices-grievance-recovery/).

## What's intentionally out of scope here

- **Banking-only regulations** (e.g., NDTL / SLR / CRR for scheduled commercial banks). NBFCs are governed differently.
- **AIF / SEBI rules** — see [Managed credit](/b2b-lending-india/01-business-models/marketplace-and-managed-credit/) for pointers.
- **FEMA / cross-border** — relevant if foreign capital, foreign investors, or cross-border lending. Out of scope for a domestic SME WC business.
- **Income tax / GST** specifics on lending — large enough subject for separate treatment; major touchpoints are noted in the [accounting module](/b2b-lending-india/03-product-modules/m-accounting-finance/).
- **Specific state lending laws** — money-lending Acts of certain states (e.g., Karnataka, Tamil Nadu) historically applied to unregulated lenders; an RBI-registered NBFC is largely outside scope, but check state-specific carve-outs for any state where the NBFC operates physically.

## A note on currency of citations

RBI updates Master Directions continuously. Every page below cites the **most recent significant circular** known to this spec but **always verify on `rbi.org.in`** for the version in force on the date you act. Compliance officers should not rely on this site as a substitute for the live RBI text.
