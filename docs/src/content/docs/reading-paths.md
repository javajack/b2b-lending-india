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
2. [18. LOS + LMS deep-dive](/b2b-lending-india/18-los-lms-deep-dive/) — bit-level specs of the two engines.
3. [14. Tech stack](/b2b-lending-india/14-tech-stack/) — Java/Spring/Postgres choices.
4. [3. Product module map](/b2b-lending-india/03-product-modules/) — every module to support.
5. [13. Implementation backlog](/b2b-lending-india/13-backlog/) — what to build in what order.
6. [4. Integrations and vendors](/b2b-lending-india/04-integrations/) — what to wire to.
7. [8. Vendors — build vs buy](/b2b-lending-india/08-vendors-build-vs-buy/) — what to not build.
8. [7. Co-lending deep dive](/b2b-lending-india/07-co-lending-deep-dive/) — co-lending APIs.

## Credit head / Risk head

You care about the underwriting framework, risk register, and portfolio monitoring. Read:

1. [6. Underwriting](/b2b-lending-india/06-underwriting/) — rule library and scorecards (including [6.14 thin-file underwriting](/b2b-lending-india/06-underwriting/thin-file-underwriting/) and the 5 segment overlays).
2. [16. Client diligence and suitability](/b2b-lending-india/16-client-diligence/) — full diligence playbook.
3. [17. Recovery and resolution](/b2b-lending-india/17-recovery/) — post-NPA playbook.
4. [11. Risk register](/b2b-lending-india/11-risk-register/) — 25 risks with controls.
5. [3.E Underwriting engine](/b2b-lending-india/03-product-modules/e-underwriting-engine/) — engine module.
6. [3.L Portfolio monitoring](/b2b-lending-india/03-product-modules/l-portfolio-monitoring/) — early-warning, vintages, ECL.
7. [2.10 Asset classification, NPA, provisioning](/b2b-lending-india/02-regulatory/asset-classification-npa-provisioning/) — RBI rules.
8. [7.5 DLG monitoring](/b2b-lending-india/07-co-lending-deep-dive/dlg-monitoring/) — DLG operational controls.

## Compliance officer / Legal

You need the regulatory section in full, plus the reporting and recovery rules. Read:

1. [2. Regulatory framework](/b2b-lending-india/02-regulatory/) — every Master Direction that applies.
2. [2.15 Compliance calendar](/b2b-lending-india/02-regulatory/compliance-calendar/) — annual return schedule.
3. [3.N Reporting and compliance module](/b2b-lending-india/03-product-modules/n-reporting-compliance/) — what the system must produce.
4. [17. Recovery and resolution](/b2b-lending-india/17-recovery/) — legal pipeline, SARFAESI, settlement / ARC.
5. [3.K Collections module](/b2b-lending-india/03-product-modules/k-collections/) — recovery-agent compliance.
6. [11. Risk register](/b2b-lending-india/11-risk-register/) — reg/legal risks.
7. [18.10 Bureau submission format](/b2b-lending-india/18-los-lms-deep-dive/bureau-submission/) and [18.12 RBI returns](/b2b-lending-india/18-los-lms-deep-dive/rbi-returns/) — what the LMS produces.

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
2. [17. Recovery and resolution](/b2b-lending-india/17-recovery/) — post-NPA playbook.
3. [3.I Disbursement](/b2b-lending-india/03-product-modules/i-disbursement/)
4. [3.J LMS](/b2b-lending-india/03-product-modules/j-loan-management-system/)
5. [18.6 Daily batch order](/b2b-lending-india/18-los-lms-deep-dive/daily-batch/) — when things actually run.
6. [18.11 Reconciliation algorithm](/b2b-lending-india/18-los-lms-deep-dive/reconciliation-algorithm/)
7. [9. Operations and team](/b2b-lending-india/09-operations-team/)
8. [4.8 Mandates and repayments](/b2b-lending-india/04-integrations/mandates-and-repayments/)

## Backend engineer (joining the build)

1. [5.12 Development conventions](/b2b-lending-india/05-architecture/development-and-conventions/) — repo skeleton, Spring Boot patterns.
2. [5.9 Schema reference](/b2b-lending-india/05-architecture/schema-reference/) — concrete DDL.
3. [5.10 API catalogue](/b2b-lending-india/05-architecture/api-catalogue/) — 40+ key APIs.
4. [5.11 Worked data example](/b2b-lending-india/05-architecture/worked-data-example/) — one borrower's data shape.
5. [5.13 Implementation patterns](/b2b-lending-india/05-architecture/implementation-patterns/) — idempotency, vault, hash chain, vendor adapter.
6. [18. LOS + LMS deep-dive](/b2b-lending-india/18-los-lms-deep-dive/) — bit-level specs.
7. [5.14 NACH file format](/b2b-lending-india/05-architecture/nach-file-format/), [5.15 AA technical protocol](/b2b-lending-india/05-architecture/aa-technical-protocol/), [5.16 V-CIP implementation](/b2b-lending-india/05-architecture/vcip-implementation-detail/) — integration specifics.

## Investor

You want the wedge, market shape, economics, and risk. Read:

1. [15.1 Final recommendation](/b2b-lending-india/15-final-recommendation/)
2. [10. Unit economics](/b2b-lending-india/10-unit-economics/)
3. [1.12 Comparison matrix](/b2b-lending-india/01-business-models/comparison-matrix/)
4. [11. Risk register](/b2b-lending-india/11-risk-register/)
5. [12. MVP roadmap](/b2b-lending-india/12-roadmap/)

## How to read the regulatory citations

Every regulatory claim is followed by the RBI circular reference number and date. Open `rbi.org.in` and search by circular reference — RBI numbers them as `RBI/{year}/{seq} {department}.{type}.REC.{n}/{file}/{year-range}`. The text of the Master Directions, FAQs, and notifications is the authoritative source; the summaries here are simplifications.
