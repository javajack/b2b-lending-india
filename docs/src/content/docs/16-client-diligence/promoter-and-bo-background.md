---
title: "16.3 Promoter and beneficial-owner background diligence"
description: Going beyond bureau — promoter litigation, professional history, social presence, MCA director track record, regulatory action history, beneficial-owner graph completion, group-borrower mapping.
sidebar:
  order: 4
---

Bureau tells you whether the promoter has a credit history of repaying. It tells you very little about whether they are litigious, whether they have failed in prior businesses under different names, whether they sit on the boards of struck-off companies, or whether they are subject to regulatory action. For loans of material size, these matter as much as bureau.

This page covers the diligence beyond bureau.

## Promoter litigation check

### Sources

- **Court-case databases** — e-courts (`ecourts.gov.in`), Supreme Court / High Court / District Court portals. Search by name + dob / pan / address combinations.
- **Vendor-curated litigation databases** — Probe42, Karza, Tofler, Crawled-court-data providers.
- **NCLT / NCLAT databases** — for insolvency / bankruptcy proceedings.
- **DRT databases** — Debt Recovery Tribunal cases.
- **MCA strike-off & disqualification records**.
- **Wilful defaulter lists** — published by CICs and on RBI website.

### What to look for

- **Civil disputes** as defendant (financial; commercial).
- **Criminal cases** (fraud, cheating, dishonour of cheque under Section 138 NI Act).
- **NCLT** — IBC proceedings against the promoter or their entities.
- **DRT** — recovery proceedings.
- **MCA director disqualifications** — director disqualified under Section 164 of Companies Act.
- **Cheque dishonour** (Section 138 NI Act) cases — even small ones indicate payment risk.

### Disposition

| Pattern | Action |
| --- | --- |
| Pending serious criminal case (fraud, cheating, IBC) | DECLINE |
| Multiple Section 138 cases (active) | DECLINE or REFER |
| Single Section 138 case settled and disposed of | REFER with note |
| Civil commercial dispute (small) | Acceptable with disclosure |
| DRT case against the promoter or entity | DECLINE typically |
| Director disqualification | DECLINE |
| Litigation as plaintiff (active) | Soft consideration only |

### Operational

- Run litigation check **at application** and **at renewal**.
- Use multiple sources (e-courts + vendor) — coverage gaps exist.
- **Manual review** of any hits — name matches are noisy.
- Document the disposition: case ref, status, lender's view, disposing analyst.

## Promoter professional / business history

### Sources

- **MCA director history** — what other companies has the promoter been a director of? Status of those companies?
- **Linkedin / public CV** verification — declared employment matches LinkedIn.
- **Industry-association membership** — local Chambers of Commerce, trade associations.
- **Reference checks** from prior business associates (where borrower discloses).

### What to look for

- **Prior companies struck off** by MCA — suggests pattern of abandoning entities.
- **Resigned director** within last `12 months` from a struggling company.
- **Multiple parallel directorships** — if material, suggests dilution of attention.
- **Concentration of group entities** — promoter sits on board of related entities; map for group-exposure analysis.

### Disposition

| Pattern | Action |
| --- | --- |
| Prior companies under IBC / struck-off (multiple) | DECLINE or heavy REFER |
| One prior strike-off (small dormant entity) | Acceptable with explanation |
| Active across many entities | Map for group exposure; cap |
| Recent resignation from financially distressed entity | REFER for context |

## Promoter social presence

### Sources

- **Public Linkedin profile** — for professional context.
- **Public Facebook / Twitter / Instagram** — business pages, professional posts.
- **Google search** by name + city + entity — surfaces news mentions, reviews, blog posts.
- **Caution sources**: complaints sites (consumer complaints, Mouthshut), regulatory press releases.

### What to look for

- **Adverse news** mentions.
- **Regulatory action** announcements.
- **Customer complaints** at scale.
- **Personal lifestyle indicators** that contradict declared business modesty (this is a soft signal — be careful of bias).

### Disposition

- **Adverse news** confirmed → REFER for context.
- **Regulatory action** confirmed → typically DECLINE.
- **Customer complaints** at scale → REFER; investigate root cause.

### Operational

Light-touch. Spend `10 – 15 minutes` per major-ticket borrower; document findings.

## Beneficial-owner (BO) graph completion

### Why this matters

Under PMLA, every natural person owning `>= 25%` (companies) or `>= 15%` (partnerships, trusts) — directly or indirectly — must be identified and KYC'd. For layered ownership (holding companies, multi-tier groups), this means **tracing through the layers** to the ultimate natural persons.

### Process

1. Map immediate shareholders from MCA filings.
2. For each corporate shareholder, fetch its shareholding (if a company) — recurse.
3. Continue until ultimate natural persons identified.
4. Compute **effective ownership %** by multiplying through chains.
5. Identify all natural persons above thresholds.
6. KYC each.

### What complicates BO mapping

- **Layered holding companies** — common in family business structures.
- **Foreign-investment vehicles** — overseas BOs need FEMA-aware diligence.
- **Trusts in the ownership chain** — trust beneficiaries may need to be identified.
- **Nominee shareholders** — shareholding documents may name nominees rather than beneficial owners; trace to actuals.
- **Bearer shares** (rare in India) — undisclosed BOs.

### Tools

- **Karza, Probe42, Tofler** for MCA + shareholding chain lookup.
- **Internal BO graph builder** in admin to visualise multi-tier.

### Compliance

- **Every BO `>= 25%` (or 15% for partnerships)** must be KYC-verified at sanction.
- **Sanctions / PEP screening** for each BO.
- **Document the BO graph** as part of the diligence file.

## Group-borrower mapping

### Why

A borrower may be the leading face of a **group** of related entities. Lending to the borrower carries group risk. Single-borrower exposure caps (`25%` of Tier-1 capital) are easily bypassed if group lending isn't aggregated.

Per RBI **Master Direction – Scale Based Regulation**, **group borrower** is defined broadly to capture entities under common control.

### Mapping

The platform identifies:

- **Common promoters / directors** across entities (via MCA director-history).
- **Common shareholders above threshold**.
- **Common addresses / mobiles / bank accounts** (operational signal of related entities).
- **Borrower-declared group structure** (sometimes shared in CA-led applications).

### What it affects

- **Group exposure cap** — `40%` of Tier-1 capital for NBFC-BL.
- **Risk policy** — group with multiple recently-failed entities is decline-worthy even if the immediate borrower looks clean.
- **DPDP compliance** — collecting data across group entities needs care.

## Wilful defaulter check

### Source

- CICs publish **wilful defaulter list** quarterly.
- RBI publishes lists periodically.

### Action

- **Match on PAN + name + DoB** — any hit is DECLINE.
- **Director-level wilful defaulter** — if a director on the borrower's board is a wilful defaulter at another entity, decline or DEEP REFER.

## CIBIL Commercial / MSME bureau

In addition to the consumer bureau, commercial bureau pull on the entity shows:

- **Other lender exposures** to the entity (concentration check).
- **DPD on commercial facilities**.
- **Suit-filed cases** against the entity.
- **Restructured / sub-standard / doubtful classifications** at other lenders.

This is part of standard underwriting but also feeds diligence — if other lenders have classified the entity NPA, decline.

## RBI / SEBI / regulatory enforcement actions

- **RBI Show-cause / Inspection findings** against the entity (rare; mostly applicable to other NBFCs / regulated entities the borrower may be).
- **SEBI enforcement actions** against listed entities or directors.
- **CCI / Competition Commission actions**.

Look for these in publicly-reported regulatory press releases.

## Insurance company watchlists

- **General insurance company claim-fraud lists** (rare to access).
- **Travel-fraud / health-fraud** (uncommon in SME lending context).

## Tax / regulatory standing

- **Income tax demand outstanding** — large pending demands suggest pressure.
- **GST overdue dues** — beyond invoicing; GST liability payment status.
- **PF / ESI compliance** — for entities with employees; persistent default suggests cash-flow stress.
- **Stamp duty / property tax overdue**.

These come from various sources — borrower-declared, IT records (limited public access), GST portal (partial).

## What the platform must store

For each diligence run, the platform stores per borrower / per BO:

- Sources checked.
- Findings (hits / no-hits).
- Dispositions.
- Approver.
- Date.
- Next-due-refresh date.

This forms the **diligence file**, retained per record-retention.

## Periodic refresh

- **Litigation check**: at application + annually for active borrowers + on EWS.
- **MCA director status**: at application + every renewal.
- **Wilful defaulter check**: at application + quarterly (when new lists published).
- **Sanctions / PEP**: at application + annually + on alerts.
- **BO graph**: at application; on disclosed change.

## Compliance touchpoints

- **PMLA** — BO identification, KYC.
- **KYC MD** — sanctions / PEP screening.
- **Fair Practices Code** — promoter / BO data used for decisioning must be reasonably reliable.
- **DPDP** — every diligence data point is personal data.

## Related

- [16.2 Borrower-type-specific protocols](/b2b-lending-india/16-client-diligence/borrower-type-specific-protocols/).
- [3.C KYC / KYB module](/b2b-lending-india/03-product-modules/c-kyc-kyb/).
- [2.7 KYC, CKYC, CERSAI](/b2b-lending-india/02-regulatory/kyc-ckyc-cersai/).
- [4.11 Fraud databases](/b2b-lending-india/04-integrations/fraud-databases/).
