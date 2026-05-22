---
title: "2.14.2 CGTMSE — Credit Guarantee for MSME"
description: The CGTMSE scheme — coverage extent, eligible MLIs and borrowers, guarantee fees, claim process, integration into platform underwriting and accounting; when CGTMSE-backed lending makes economic sense.
sidebar:
  order: 14.7
---

## Why CGTMSE matters

The **Credit Guarantee Fund Trust for Micro and Small Enterprises (CGTMSE)** is a Government of India scheme that provides **collateral-free credit** to micro and small enterprises by guaranteeing a portion of the loan to the lender. When a CGTMSE-covered loan turns NPA, the lender can claim up to the guaranteed portion from CGTMSE.

For an NBFC, CGTMSE provides three structural advantages:

1. **Reduced credit cost** — the guaranteed portion is effectively risk-shared with the Government.
2. **Access to borrowers without collateral** — formal MSME borrowers who lack property but have business viability.
3. **Lower regulatory provisioning** on the guaranteed portion (subject to scheme rules).

For SME WC lending biased toward unsecured cash-flow underwriting, **CGTMSE is a complement, not the centre**. But for specific term-loan products (equipment, expansion, longer-tenure), it can dramatically improve the economic and risk shape.

## Source

- **CGTMSE official portal**: `cgtmse.in`.
- **Ministry of MSME** — scheme issuance and amendments at `msme.gov.in`.
- **CGTMSE Operational Manual** — published by the Trust, updated periodically.
- **Memorandum and Articles of Association** of CGTMSE.

## How CGTMSE works (one-paragraph)

The Member Lending Institution (MLI) — bank, NBFC, NSIC, SIDBI, scheduled co-operative bank — extends a loan to an eligible MSME borrower under the CGTMSE-covered category. The MLI pays a **one-time guarantee fee + annual service fee** to CGTMSE. If the loan turns NPA, the MLI initiates the claim process; CGTMSE pays up to the guaranteed amount per the scheme's coverage formula.

## Eligibility — who can lend

To extend CGTMSE-covered loans, the lending entity must be registered as an **MLI with CGTMSE**. Eligible MLIs include:

- Scheduled Commercial Banks (PSU, private, foreign).
- Regional Rural Banks.
- Scheduled Urban Co-operative Banks.
- Specified NBFCs (subject to CGTMSE's NBFC eligibility criteria — `NBFC-ICC` with prescribed minimum NOF, asset size, performance track record).
- SIDBI, NSIC, NABARD Financial Services.

MLI registration with CGTMSE is a one-time process. For a new NBFC, eligibility typically depends on **`3 – 5 years` of operating history**, **minimum NOF threshold**, **clean RBI track record**, and asset-quality metrics within prescribed bounds. New NBFCs cannot enrol immediately.

## Eligibility — who can borrow

The borrower must be:

1. A **Micro or Small Enterprise (Manufacturing or Service)** as defined under the **MSMED Act, 2006** (post-2020 revised thresholds).
2. Registered on **Udyam** (`udyamregistration.gov.in`).
3. Not engaged in **excluded activities** (retail trade has been included / excluded at various times; check current scheme).
4. Borrowing for a **business purpose** (working capital, term loan, composite credit).

**Excluded categories** historically: certain Real Estate, certain entertainment, gambling, retail trade (with periodic inclusion/exclusion changes), and a few specific NIC codes. **Verify current eligible list** before each new product launch.

## Coverage extent

| Borrower category | Coverage of credit facility |
| --- | --- |
| **Micro enterprise** (other than below) | Up to **`85%`** of the credit facility, subject to the per-borrower cap |
| **Women enterprise** | Up to **`85%`** |
| **SC / ST enterprise** | Up to **`85%`** |
| **Enterprises in North-East / Hill states** | Up to **`80%`** |
| **All other Small enterprises** | Up to **`75%`** |

**Per-borrower coverage cap** (the maximum credit facility for which guarantee is available): currently up to **`₹5 crore`** per borrower per MLI under the standard scheme (verify the prevailing limit on `cgtmse.in`, which has been raised periodically).

The coverage applies to the **principal outstanding** at the time of claim, capped at the guaranteed percentage of the original sanctioned amount.

## Guarantee fees

The MLI pays CGTMSE two types of fees:

### One-time annual guarantee fee (AGF)

Pre-2023, this was structured as a one-time charge at the time of sanction. Post-2023 schemes shifted to **annual fees**.

| Credit facility amount | Annual fee (illustrative; verify current rates) |
| --- | --- |
| Up to `₹5 lakh` | `~0.37%` p.a. (lower for SC/ST/women) |
| `₹5 lakh – ₹50 lakh` | `~0.55%` p.a. |
| `₹50 lakh – ₹1 Cr` | `~0.6%` p.a. |
| `₹1 Cr – ₹2 Cr` | `~0.85%` p.a. |
| `₹2 Cr – ₹5 Cr` | `~1.0%` p.a. |

(Rates change with scheme amendments. Always verify on `cgtmse.in` before product pricing.)

### Pass-through to borrower

The MLI can recover the fee from the borrower (typically added to the **APR computation** as a cost of credit, disclosed in KFS). For a fee-conscious borrower, this trades fee transparency for collateral-free access.

## Claim process

When a CGTMSE-covered loan turns NPA, the MLI:

1. **Classifies the loan as NPA** per IRACP norms.
2. **Initiates recovery** efforts per board policy (notice, demand, collection attempts).
3. **Lodges claim with CGTMSE** within the prescribed time (typically `18 months` of NPA classification).
4. CGTMSE processes the claim.
5. **`75%` of the guaranteed portion** is typically paid as **first instalment** of the claim.
6. The remaining **`25%`** is paid after the MLI completes prescribed recovery actions and reports back.
7. Any subsequent recovery from the borrower is **shared between MLI and CGTMSE** in the same coverage ratio (`75:25` or as applicable).

The claim cycle is **slow** (months), and CGTMSE has historically had a backlog. The economic shape: **expect the claim**, **don't depend on the timing**.

## Platform integration

For an NBFC running CGTMSE-covered products:

- **Borrower CGTMSE eligibility flag** in application — Udyam present, activity-code eligible, exposure under per-borrower cap.
- **CGTMSE registration** of the sanction with CGTMSE (typically via the MLI portal — `cgtmse.in`) after sanction.
- **Guarantee fee accrual** — recorded as cost; recovered from borrower if disclosed.
- **CGTMSE reference number** stored against the loan in LMS.
- **NPA detection → claim eligibility flag** → claim workflow.
- **Claim filing module** — generates the prescribed claim file, tracks status.
- **Recovery post-claim** — shared with CGTMSE in proportion.
- **Reporting** — periodic CGTMSE-covered portfolio MIS.

## Accounting treatment

- **Annual guarantee fee**: cost — debited to P&L; partially recovered from borrower if disclosed.
- **Claim received**: recognised as recovery against the NPA loan's provision. Reduces NPA outstanding net of claim.
- **Post-claim recovery from borrower**: shared with CGTMSE per ratio; lender's share recognised as recovery on cash basis.
- **Provisioning on covered portion**: subject to CGTMSE scheme — generally, the guaranteed portion attracts reduced or zero provisioning per IRACP norms, with the uncovered portion provisioned normally.

## When CGTMSE makes economic sense

CGTMSE-covered lending makes sense when:

1. Borrower is **MSME-eligible and Udyam-registered**.
2. Borrower has **no collateral** (CGTMSE is the collateral substitute).
3. Loan size is **within the per-borrower cap** (`<= ₹5 Cr`).
4. Tenure is **medium-term to long-term** — annual fees amortise; short-tenure WC has annual-fee drag.
5. Product allows **fee pass-through** to borrower without losing competitiveness.
6. The lender's **own credit appetite** for the borrower is constrained by collateral absence — CGTMSE unlocks the loan that otherwise wouldn't be made.

CGTMSE is **less attractive** for:

- Short-tenure (`<= 6 months`) loans — annual fee feels relatively heavy.
- Strongly-cash-flow-based unsecured WC lending where credit risk is already controlled — CGTMSE adds cost without proportionate risk reduction.
- Larger ticket sizes beyond the per-borrower cap.

For the **SME WC wedge in this spec**, CGTMSE is a **complementary product line for year 3+** — once the platform has built term-loan / equipment-loan products for MSME borrowers without collateral, CGTMSE enrolment becomes a sensible add-on.

## Risks and limitations

- **MLI eligibility** — new NBFCs cannot enrol immediately; takes operating history.
- **Claim timing** — slow; treat as a recovery, not a cash-flow.
- **Documentation rigor** — claim rejection happens for incomplete documentation; the platform must enforce CGTMSE-format evidence collection at sanction and through NPA.
- **Scheme changes** — CGTMSE schemes change with government priorities; long-term planning must account for periodic reviews.
- **Excluded activities** — application of NIC code matters; mis-tagging causes claim rejection.

## Related schemes

- **Credit Guarantee for Subordinate Debt (CGSSD)** — for distressed MSMEs.
- **CGTSI** (Credit Guarantee Trust for Small Industries) — predecessor / parallel.
- **PMEGP** (Prime Minister's Employment Generation Programme) — covered loans under specific subsidy schemes.
- **Stand-Up India** — for SC/ST and women entrepreneurs; CGTMSE coverage applicable.

## Sources

- **CGTMSE portal** — `cgtmse.in` — for current scheme details, fees, eligibility, MLI list.
- **Ministry of MSME** — `msme.gov.in` — for policy framework.
- **CGTMSE Operational Manual** (latest version on `cgtmse.in`).
- **MSMED Act, 2006**, as amended.
- **Udyam Registration portal** — `udyamregistration.gov.in`.
