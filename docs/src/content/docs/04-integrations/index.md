---
title: "4. Integrations and vendors"
description: Twelve integration categories with the Indian vendor landscape — credit bureaus, KYC/KYB, AA, BSA, GST, accounting software, eSign/eStamp, mandates and repayments, communication, field verification, fraud, core banking.
sidebar:
  order: 1
---

This section catalogues every external integration a full lending platform needs in India, with vendor names, what each one does, where it fits, and recommendations on build-vs-buy. Pricing notes are directional only — vendors quote per-volume per-feature; treat the numbers as orientation, not contracts.

## Twelve categories

| Page | Covers |
| --- | --- |
| [4.1 Credit bureaus](/b2b-lending-india/04-integrations/credit-bureaus/) | CIBIL, Experian, Equifax, CRIF High Mark — consumer + commercial + MSME bureau |
| [4.2 KYC / KYB vendors](/b2b-lending-india/04-integrations/kyc-kyb-vendors/) | PAN, Aadhaar offline, V-CIP, CKYC, GST / Udyam / MCA, bank account, sanctions / PEP |
| [4.3 Account Aggregator](/b2b-lending-india/04-integrations/account-aggregator/) | AA TSPs and the FIU integration shape |
| [4.4 Bank-statement analysis](/b2b-lending-india/04-integrations/bank-statement-analysis/) | Perfios, FinBox, Precisa, ScoreMe — PDF + netbanking + AA |
| [4.5 GST data and GSPs](/b2b-lending-india/04-integrations/gst-data-and-gsps/) | GSPs, e-invoice, e-way bill |
| [4.6 Accounting software](/b2b-lending-india/04-integrations/accounting-software/) | Tally, Zoho Books, Busy, Marg, Vyapar, QuickBooks |
| [4.7 eSign and eStamp](/b2b-lending-india/04-integrations/esign-estamp-documents/) | Leegality, Digio, SignDesk, SHCIL |
| [4.8 Mandates and repayments](/b2b-lending-india/04-integrations/mandates-and-repayments/) | NACH, eNACH, UPI AutoPay, payment gateways, virtual accounts, escrow |
| [4.9 Communication](/b2b-lending-india/04-integrations/communication/) | SMS, WhatsApp, email, IVR, voice, recording |
| [4.10 Field verification](/b2b-lending-india/04-integrations/field-verification/) | Field-agent app, FI vendors |
| [4.11 Fraud databases](/b2b-lending-india/04-integrations/fraud-databases/) | Negative lists, device fingerprint, consortiums |
| [4.12 Core banking and payouts](/b2b-lending-india/04-integrations/core-banking-payouts/) | Sponsor bank API, payout rails, reconciliation |

## Per-vendor template

Each vendor section answers:

1. **What it does** — capability summary.
2. **Why it matters** — what breaks without it.
3. **Data fields returned / consumed** — operational shape.
4. **API flow** — at a high level.
5. **Consent requirement** — what consent the borrower must give.
6. **Pricing proxy** — public benchmarks; treat as orientation.
7. **Implementation complexity** — sandbox effort, production effort.
8. **Failure cases** — common breakage and how to detect.
9. **Fallback process** — what to do when it fails.
10. **Compliance implications** — which regulations bite.
11. **Build vs buy** — the recommendation.

## Vendor stack at MVP (recommended)

| Category | MVP vendor pick (one of several reasonable choices) | Rationale |
| --- | --- | --- |
| Bureau | All four (direct or via aggregator like Karza / Perfios) | Mandatory by CICRA |
| KYC / KYB | Karza or IDfy or Signzy | One vendor for many tasks, good API surface |
| V-CIP | IDfy or Signzy or Hyperverge | RBI-compliant V-CIP, agent SaaS |
| AA TSP | Setu or FinBox | Mature FIU SDK |
| BSA | Perfios or FinBox | Most mature parsers for India |
| GSP | Cygnet or Webtel or Vayana | GST API access |
| eSign + eStamp | Leegality + Digio | Coverage + reliability |
| NACH / eNACH | Digio + Razorpay | NACH activation + APIs |
| UPI AutoPay | Razorpay or Cashfree or Setu | UPI AutoPay rails |
| Payment gateway | Razorpay or Cashfree | Reliable + Indian |
| Payouts | RazorpayX / Cashfree Payouts | Reliable + Indian |
| SMS + WhatsApp | Gupshup or Kaleyra or MSG91 | Standard players |
| Email | Amazon SES + a deliverability tool | Cost + control |
| Dialer | Exotel or Knowlarity or Ozonetel | Compliance features for collections |
| Device fingerprint | Bureau (the company) / Lokyata / build minimal | Anti-fraud signals |

## A note on aggregators

Several vendors sell a **bundled aggregator** — one API key, many underlying services (PAN, GST, Aadhaar, bureau, BSA, AA, etc.). Examples: **Karza** (now part of Perfios), **IDfy**, **Signzy**, **Setu**, **FinBox**. Aggregators reduce vendor count and integration overhead at the cost of less control on individual primitives and somewhat higher unit pricing.

For an early-stage NBFC, **start with one or two aggregators** for breadth, then **specialise** with deeper integrations (Perfios for BSA, an AA TSP for AA, a GSP for GST) once volume justifies.

## Build vs buy summary

| Capability | Recommendation |
| --- | --- |
| Bureau pull + parse | **Buy** (direct or via aggregator) |
| Bureau monthly submission file generator | **Build** (the format is stable, the data is yours) |
| KYC / KYB primitives (PAN, GST, Udyam, MCA verify) | **Buy** (aggregator) |
| V-CIP UI + recording | **Buy** (RBI compliance is detailed; specialised vendor saves time) |
| CKYC integration | **Buy** (part of KYC suite) |
| AA integration | **Buy** (TSP); building from scratch is months of work |
| BSA (PDF + AA) | **Buy** (best parsers are proprietary; Perfios / FinBox lead) |
| GST data pull | **Buy** (GSP) |
| Tally / accounting parse | **Hybrid** — buy where mature, build where vendor coverage is thin |
| eSign | **Buy** (regulatory complexity, vendor licensing) |
| eStamp | **Buy** (state-by-state coverage) |
| NACH activation | **Buy** (NPCI rail abstraction) |
| Payout rails | **Buy** (sponsor bank API + payout aggregator) |
| Dialer + recording | **Buy** |
| Compliance dashboards | **Build** (your data, your rules) |
| LMS core | **Build** — see [Section 8](/b2b-lending-india/08-vendors-build-vs-buy/) |
| LOS core | **Build or buy** depending on stage; see Section 8 |
| Co-lending allocation engine | **Build** — domain-specific |

For the comprehensive build-vs-buy comparison across LOS / LMS vendors specifically, see [Section 8](/b2b-lending-india/08-vendors-build-vs-buy/).
