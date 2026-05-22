---
title: Reading paths by role
description: Different roles need different sections of this spec. These are the suggested reading orders for founder, CTO, credit head, compliance officer, product manager, ops head, and investor.
sidebar:
  order: 0
---

The spec is long. Most readers do not need all of it. Use these paths.

## Founder / CEO

You want to know whether to build, what to build, and what it costs. Read in this order:

1. [15.1 Final recommendation](/b2b-lending-india/15-final-recommendation/) — the blunt answer first.
2. [1.1 Business models overview](/b2b-lending-india/01-business-models/) — what models are open to you.
3. [10.1 Unit economics overview](/b2b-lending-india/10-unit-economics/) — three scenarios.
4. [12.1 MVP roadmap](/b2b-lending-india/12-roadmap/) — phasing.
5. [11. Risk register](/b2b-lending-india/11-risk-register/) — what kills you.
6. [15.4 Fatal mistakes](/b2b-lending-india/15-final-recommendation/fatal-mistakes/) — what to refuse to do.

## CTO / VP Engineering

You want services, data model, workflows, and a build-vs-buy answer. Read:

1. [5. Architecture](/b2b-lending-india/05-architecture/) — full system shape.
2. [14. Tech stack](/b2b-lending-india/14-tech-stack/) — Java/Spring/Postgres choices.
3. [3. Product module map](/b2b-lending-india/03-product-modules/) — every module to support.
4. [13. Implementation backlog](/b2b-lending-india/13-backlog/) — what to build in what order.
5. [4. Integrations and vendors](/b2b-lending-india/04-integrations/) — what to wire to.
6. [8. Vendors — build vs buy](/b2b-lending-india/08-vendors-build-vs-buy/) — what to not build.
7. [7. Co-lending deep dive](/b2b-lending-india/07-co-lending-deep-dive/) — co-lending APIs.

## Credit head / Risk head

You care about the underwriting framework, risk register, and portfolio monitoring. Read:

1. [6. Underwriting](/b2b-lending-india/06-underwriting/) — rule library and scorecards.
2. [11. Risk register](/b2b-lending-india/11-risk-register/) — 25 risks with controls.
3. [3.E Underwriting engine](/b2b-lending-india/03-product-modules/e-underwriting-engine/) — engine module.
4. [3.L Portfolio monitoring](/b2b-lending-india/03-product-modules/l-portfolio-monitoring/) — early-warning, vintages, ECL.
5. [2.10 Asset classification, NPA, provisioning](/b2b-lending-india/02-regulatory/asset-classification-npa-provisioning/) — RBI rules.
6. [7.5 DLG monitoring](/b2b-lending-india/07-co-lending-deep-dive/dlg-monitoring/) — DLG operational controls.

## Compliance officer / Legal

You need the regulatory section in full, plus the reporting and recovery rules. Read:

1. [2. Regulatory framework](/b2b-lending-india/02-regulatory/) — every Master Direction that applies.
2. [2.15 Compliance calendar](/b2b-lending-india/02-regulatory/compliance-calendar/) — annual return schedule.
3. [3.N Reporting and compliance module](/b2b-lending-india/03-product-modules/n-reporting-compliance/) — what the system must produce.
4. [3.K Collections module](/b2b-lending-india/03-product-modules/k-collections/) — recovery-agent compliance.
5. [11. Risk register](/b2b-lending-india/11-risk-register/) — reg/legal risks.

## Product manager

You need the module map, the user journeys, and the backlog. Read:

1. [3. Product module map](/b2b-lending-india/03-product-modules/) — A–P, every module.
2. [6. Underwriting](/b2b-lending-india/06-underwriting/) — rule examples.
3. [12. MVP roadmap](/b2b-lending-india/12-roadmap/) — phasing.
4. [13. Implementation backlog](/b2b-lending-india/13-backlog/) — epics and user stories.
5. [1. Business models](/b2b-lending-india/01-business-models/) — to understand which product fits which model.

## Ops / Collections head

You care about journeys, collections, reconciliation, and team design. Read:

1. [3.K Collections module](/b2b-lending-india/03-product-modules/k-collections/)
2. [3.I Disbursement](/b2b-lending-india/03-product-modules/i-disbursement/)
3. [3.J LMS](/b2b-lending-india/03-product-modules/j-loan-management-system/)
4. [9. Operations and team](/b2b-lending-india/09-operations-team/)
5. [4.8 Mandates and repayments](/b2b-lending-india/04-integrations/mandates-and-repayments/)

## Investor

You want the wedge, market shape, economics, and risk. Read:

1. [15.1 Final recommendation](/b2b-lending-india/15-final-recommendation/)
2. [10. Unit economics](/b2b-lending-india/10-unit-economics/)
3. [1.12 Comparison matrix](/b2b-lending-india/01-business-models/comparison-matrix/)
4. [11. Risk register](/b2b-lending-india/11-risk-register/)
5. [12. MVP roadmap](/b2b-lending-india/12-roadmap/)

## How to read the regulatory citations

Every regulatory claim is followed by the RBI circular reference number and date. Open `rbi.org.in` and search by circular reference — RBI numbers them as `RBI/{year}/{seq} {department}.{type}.REC.{n}/{file}/{year-range}`. The text of the Master Directions, FAQs, and notifications is the authoritative source; the summaries here are simplifications.
