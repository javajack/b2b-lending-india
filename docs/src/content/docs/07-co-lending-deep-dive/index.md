---
title: "7. Co-lending deep dive"
description: Co-lending operating model, allocation engine, APIs, settlement / reconciliation, DLG monitoring — the in-depth view referenced from Section 1.2 and 3.G.
sidebar:
  order: 1
---

This section is the **deep technical and operational view of co-lending**. Use [1.2 Co-lending](/b2b-lending-india/01-business-models/co-lending/) for the business framing, [2.6 Co-lending guidelines](/b2b-lending-india/02-regulatory/co-lending-guidelines/) for the regulatory rules, and [3.G Co-lending module](/b2b-lending-india/03-product-modules/g-co-lending-module/) for the module surface.

## Sub-pages

| Page | Covers |
| --- | --- |
| [7.1 Operating model and flows](/b2b-lending-india/07-co-lending-deep-dive/operating-model-and-flows/) | End-to-end flow with diagrams; CLM-1 vs CLM-2 specifics |
| [7.2 Allocation engine](/b2b-lending-india/07-co-lending-deep-dive/allocation-engine/) | How loans are split, multi-partner allocation, waterfall |
| [7.3 APIs and contracts](/b2b-lending-india/07-co-lending-deep-dive/apis-and-contracts/) | Every co-lending API contract — endpoint, payload, errors, webhooks |
| [7.4 Settlement and reconciliation](/b2b-lending-india/07-co-lending-deep-dive/settlement-reconciliation/) | Periodic settlement, reconciliation engine, exception handling |
| [7.5 DLG monitoring](/b2b-lending-india/07-co-lending-deep-dive/dlg-monitoring/) | DLG instrument tracking, invocation pipeline, reporting |

## Why this is its own section

Co-lending is operationally the **most complex single module** in the platform. It touches origination, decision, documentation, disbursement, LMS, collections, accounting, reporting, and partner-management — all with **dual-lender constraints** and a separate regulatory framework.

It is also the **single largest scale lever** for a sub-`₹500 Cr` lender (see [Section 1.2](/b2b-lending-india/01-business-models/co-lending/)). Investing in clean co-lending architecture pays back as soon as the second partner is integrated.
