---
title: "6.6 Sample rules library"
description: A library of underwriting rules in the required format — purpose, data source, logic, threshold, action, manual-review condition, audit evidence.
sidebar:
  order: 7
---

A representative subset of the underwriting rule library, in the required format. The platform's actual rule library will be `100 – 500` rules; this is a representative sample.

---

## Rule 01

- **Rule name**: `GSTIN_ACTIVE_REQUIRED`
- **Purpose**: Borrower's GSTIN must be active at application; suspended / cancelled GSTINs are high-fraud risk.
- **Data source**: GSTIN verification API (Karza / Signzy / GSP).
- **Logic**: `gstin_status == 'Active'`.
- **Threshold**: hard.
- **Pass/fail/deviation**: fail → `DECLINE`.
- **System action**: block application progression; reason code `GST_CANCELLED`.
- **Manual review condition**: none.
- **Audit evidence**: GST verification response with timestamp.

---

## Rule 02

- **Rule name**: `BUSINESS_VINTAGE_MIN_24_MONTHS`
- **Purpose**: Filter borrowers with insufficient operating history.
- **Data source**: GST registration date + MCA incorporation date + Udyam date; earliest reliable.
- **Logic**: `months_between(business_start, today) >= 24`.
- **Threshold**: hard for A/B grade; soft `12-24` → REFER for C-grade products.
- **Pass/fail/deviation**: fail → `DECLINE` (or `REFER` for short-vintage product).
- **System action**: route per policy.
- **Manual review condition**: borrower < 24 months and other A-grade signals strong.
- **Audit evidence**: registration dates with sources.

---

## Rule 03

- **Rule name**: `BUREAU_SCORE_MIN_650`
- **Purpose**: Floor on bureau score; below 650 has historically high default rate in SME WC unsecured.
- **Data source**: Consumer bureau (CIBIL) for proprietor / director.
- **Logic**: `bureau_score >= 650`.
- **Threshold**: hard.
- **Pass/fail/deviation**: fail → `DECLINE` (cure: re-application after 6 months).
- **System action**: block; reason `BUREAU_SCORE_BELOW_THRESHOLD`.
- **Manual review condition**: not applicable below floor.
- **Audit evidence**: bureau pull XML.

---

## Rule 04

- **Rule name**: `NO_WRITEOFF_LAST_36_MONTHS`
- **Purpose**: Lender writeoff is a strong default predictor.
- **Data source**: Consumer + commercial bureau.
- **Logic**: no account marked `WRITTEN_OFF` or `SETTLED_LESS_THAN_FULL` with date within `36 months`.
- **Threshold**: hard.
- **Pass/fail/deviation**: fail → `DECLINE` if `< 24 months`; `REFER` if `24 – 36 months`.
- **System action**: per range.
- **Manual review condition**: settled `> 36 months` with strong recent performance.
- **Audit evidence**: bureau detail.

---

## Rule 05

- **Rule name**: `EXISTING_FOIR_LE_50_PCT`
- **Purpose**: Limit total obligations against income.
- **Data source**: Bureau-detected EMIs + BSA-detected NACH; estimated income from GST + bank credit.
- **Logic**: `sum(existing_EMI) / monthly_estimated_income <= 0.50`.
- **Threshold**: `<= 0.45` A; `<= 0.50` B/C; `> 0.50` → fail.
- **Pass/fail/deviation**: fail → `REFER`; if `> 0.60` → `DECLINE`.
- **System action**: per.
- **Manual review condition**: if borrower has cleared one EMI being repaid.
- **Audit evidence**: EMI list with source, income computation.

---

## Rule 06

- **Rule name**: `GST_TURNOVER_MIN_20L_ANNUAL`
- **Purpose**: Minimum business size to support `₹10L+` ticket loans.
- **Data source**: GSTR-3B last 12 months.
- **Logic**: `sum(gross_taxable_value_last_12_months) >= 2_000_000`.
- **Threshold**: hard for SME WC product.
- **Pass/fail/deviation**: fail → `DECLINE`.
- **System action**: block.
- **Manual review condition**: borrower below threshold but strong anchor signal.
- **Audit evidence**: GSTR-3B parsed.

---

## Rule 07

- **Rule name**: `GST_3B_FILED_LAST_18_OF_24`
- **Purpose**: Filing consistency.
- **Data source**: GSTR-3B filing history.
- **Logic**: count of filed-on-time months in last 24.
- **Threshold**: `>= 22` A; `>= 20` B; `>= 18` C; `< 18` fail.
- **Pass/fail/deviation**: fail → `DECLINE`.
- **System action**: block.
- **Manual review condition**: filing pattern improving recently.
- **Audit evidence**: GST filing summary.

---

## Rule 08

- **Rule name**: `BANK_ABB_MIN_20K`
- **Purpose**: Minimum balance discipline.
- **Data source**: BSA — `avg_eod_balance` over last 6 months on primary account.
- **Logic**: `abb >= 20_000`.
- **Threshold**: per grade.
- **Pass/fail/deviation**: per grade table.
- **System action**: contribute to grade.
- **Manual review condition**: high turnover but low balance (acceptable for fast-turn businesses); REFER.
- **Audit evidence**: BSA output.

---

## Rule 09

- **Rule name**: `BANK_NO_NEGATIVE_BALANCE_DAYS_GT_5`
- **Purpose**: Avoid borrowers who routinely run overdrafts.
- **Data source**: BSA — daily end-of-day balance.
- **Logic**: count of days with negative balance in last 6 months.
- **Threshold**: `<= 3` A; `<= 5` B; `<= 10` C; `> 10` fail.
- **Pass/fail/deviation**: per grade or fail → `DECLINE`.
- **System action**: per.
- **Manual review condition**: existing OD/CC limit with bank (legitimate); REFER.
- **Audit evidence**: BSA daily balance.

---

## Rule 10

- **Rule name**: `BSA_NACH_BOUNCES_LE_2_LAST_12_MONTHS`
- **Purpose**: Bounce history predicts future bounces.
- **Data source**: BSA-detected NACH bounce events.
- **Logic**: `count(nach_bounces_last_12_months) <= 2`.
- **Threshold**: hard for A; tolerated `<= 4` for B; `<= 6` C; `> 6` decline.
- **Pass/fail/deviation**: per grade or fail → `DECLINE`.
- **System action**: per.
- **Manual review condition**: recent bounce explained (e.g., date dispute).
- **Audit evidence**: BSA bounces.

---

## Rule 11

- **Rule name**: `GST_BANK_RECON_DIVERGENCE_LE_15_PCT`
- **Purpose**: Reconciliation health indicates true cash business.
- **Data source**: GSTR-1 monthly sales + BSA monthly credit (operating credits only).
- **Logic**: `abs(annualised_gst_sales - annualised_bank_credits) / annualised_gst_sales <= 0.15`.
- **Threshold**: `<= 15%` A; `<= 25%` B; `<= 35%` C; `> 35%` REFER.
- **Pass/fail/deviation**: per grade or REFER.
- **System action**: per.
- **Manual review condition**: high-cash business; check Tally / anchor.
- **Audit evidence**: GST + BSA outputs.

---

## Rule 12

- **Rule name**: `CASH_FLOW_DSC_MIN_1_5X`
- **Purpose**: Loan EMI must be comfortably servicable.
- **Data source**: Derived from BSA + GST cash-flow analysis; proposed loan EMI.
- **Logic**: `avg(monthly_available_cf_last_12_months) / proposed_monthly_emi >= 1.5`.
- **Threshold**: `>= 2.5` A; `>= 2.0` B; `>= 1.5` C; `< 1.5` REFER; `< 1.0` DECLINE.
- **Pass/fail/deviation**: per.
- **System action**: per.
- **Manual review condition**: stable but tight DSC; REFER.
- **Audit evidence**: cash-flow workings.

---

## Rule 13

- **Rule name**: `CUSTOMER_CONCENTRATION_TOP_BUYER_LE_60_PCT`
- **Purpose**: Avoid single-buyer dependence.
- **Data source**: GSTR-1 / Tally receivables / anchor data.
- **Logic**: `top_buyer_sales / annual_sales <= 0.60`.
- **Threshold**: per grade.
- **Pass/fail/deviation**: per or REFER.
- **System action**: per.
- **Manual review condition**: top buyer is a large stable entity (e.g., listed corporate); REFER with lower decline severity.
- **Audit evidence**: GST / Tally / anchor source.

---

## Rule 14

- **Rule name**: `SINGLE_BORROWER_EXPOSURE_CAP_TIER1`
- **Purpose**: Enforce RBI single-borrower cap.
- **Data source**: Internal exposure ledger.
- **Logic**: `(current_outstanding + proposed_sanction) <= 0.25 * tier1_capital`.
- **Threshold**: hard.
- **Pass/fail/deviation**: fail → `DECLINE`; cannot be deviated (regulatory hard cap).
- **System action**: block.
- **Manual review condition**: none.
- **Audit evidence**: exposure calculation.

---

## Rule 15

- **Rule name**: `BO_VERIFICATION_COMPLETE`
- **Purpose**: PMLA compliance.
- **Data source**: BO graph completion status.
- **Logic**: every BO at `>= 25%` mapped and KYC'd.
- **Threshold**: hard.
- **Pass/fail/deviation**: fail → block at sanction (allow application progress but block disbursement).
- **System action**: per.
- **Manual review condition**: BO traced but document pending; REFER.
- **Audit evidence**: BO graph.

---

## Rule 16

- **Rule name**: `INTERNAL_BLACKLIST_HIT`
- **Purpose**: Avoid known bad actors.
- **Data source**: Internal blacklist (PAN, mobile, device, address, bank account, BO).
- **Logic**: any match.
- **Threshold**: hard.
- **Pass/fail/deviation**: fail → `DECLINE`.
- **System action**: block; alert risk.
- **Manual review condition**: none.
- **Audit evidence**: blacklist entry reference.

---

(The library continues with rules covering tenure, fee, pricing deviations, repeat-borrower rules, anchor-specific rules, co-lender-specific rules, etc. The `40+`-rule full library lives in the platform's policy module — see [3.E](/b2b-lending-india/03-product-modules/e-underwriting-engine/) and [5.5 Workflow and rules engines](/b2b-lending-india/05-architecture/workflow-and-rules-engines/) for how it's executed and managed.)
