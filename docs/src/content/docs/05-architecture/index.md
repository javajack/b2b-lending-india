---
title: "5. Architecture"
description: The engineering view of the platform — services, data model, event flow, workflow engine, rule engine, data platform, security, audit, plus the concrete schema, API catalogue, sequence diagrams, and worked data example that make it implementable.
sidebar:
  order: 1
---

This section is **the engineering view of the platform**. It translates the [product modules](/b2b-lending-india/03-product-modules/) and the [integrations](/b2b-lending-india/04-integrations/) into a deployable, scaleable, audit-ready shape — with concrete artefacts (DDL, sequence diagrams, API contracts, worked data) rather than abstractions alone.

## What's in this section

| Page | Purpose |
| --- | --- |
| [5.1 High-level architecture](/b2b-lending-india/05-architecture/high-level/) | Layers, deployments, multi-AZ shape, request flows |
| [5.2 Services and modules](/b2b-lending-india/05-architecture/services-and-modules/) | Modular monolith vs microservices; module boundaries; extraction triggers |
| [5.3 Core data model](/b2b-lending-india/05-architecture/core-data-model/) | Conceptual entity catalogue with relations |
| [5.4 Events and async](/b2b-lending-india/05-architecture/events-and-async/) | Event bus, idempotency, retries, DLQ, event sourcing |
| [5.5 Workflow and rules engines](/b2b-lending-india/05-architecture/workflow-and-rules-engines/) | Workflow engine choice + rule engine choice with rationale |
| [5.6 Data platform and warehouse](/b2b-lending-india/05-architecture/data-platform-warehouse/) | OLTP vs OLAP split, ETL, dbt, BI, feature store |
| [5.7 Security, IAM, audit](/b2b-lending-india/05-architecture/security-iam-audit/) | SSO, RBAC, secrets, PII vault, audit log integrity, IT-MD alignment |
| [5.8 Sequence diagrams](/b2b-lending-india/05-architecture/sequence-diagrams/) | Mermaid sequence diagrams for the 8 core flows |
| [5.9 Schema reference](/b2b-lending-india/05-architecture/schema-reference/) | First-cut PostgreSQL DDL per module |
| [5.10 API catalogue](/b2b-lending-india/05-architecture/api-catalogue/) | 40+ key APIs with payloads and conventions |
| [5.11 Worked data example](/b2b-lending-india/05-architecture/worked-data-example/) | One synthetic borrower's data at every stage |
| [5.12 Development conventions](/b2b-lending-india/05-architecture/development-and-conventions/) | Repo structure, Spring Boot skeleton, testing, CI/CD, code review |

## Principles

1. **Module boundaries follow product boundaries**. Each major product module from [Section 3](/b2b-lending-india/03-product-modules/) is a logical service / package with a defined public API. Cross-module access happens via API, not direct database joins.

2. **Sync read paths, async write fan-out**. A sanction event triggers documentation, disbursement queue, reporting, analytics; these are async, not chained synchronous. Loose coupling buys reliability.

3. **Idempotency everywhere**. Every state-affecting external API call carries an idempotency key; every consumer dedupes. Retry-safe by default.

4. **PII minimisation by tokenisation**. Sensitive PII (PAN, Aadhaar, mobile, bank account) is tokenised at the boundary; clear text lives in the PII vault and is accessed only by services with explicit need. The main DB carries tokens only.

5. **Event sourcing for accounting-affecting flows**. Every loan-affecting event is an immutable record in `loan_event`. Current state (`current_outstanding`, `current_classification`) is a materialised projection. History is the ground truth; current state is derived.

6. **Multi-AZ from day one; multi-region by year 2**. RBI IT MD expects geographic separation between primary and DR. Mumbai primary, Hyderabad DR.

7. **Java / Spring Boot bias**. Engineering team strength; mature fintech ecosystem. See [Section 14](/b2b-lending-india/14-tech-stack/) for stack specifics.

8. **Buy primitives, build orchestration and domain**. KYC / BSA / AA / GST / eSign / NACH are bought; underwriting / co-lending / reconciliation / portfolio analytics are built.

## How the architecture decisions cascade

The choice tree, in dependency order:

- **Modular monolith first** ([5.2](/b2b-lending-india/05-architecture/services-and-modules/)) → drives the package structure ([5.12](/b2b-lending-india/05-architecture/development-and-conventions/)) and the schema layout per module ([5.9](/b2b-lending-india/05-architecture/schema-reference/)).
- **Sync REST + async events** ([5.4](/b2b-lending-india/05-architecture/events-and-async/)) → drives API patterns ([5.10](/b2b-lending-india/05-architecture/api-catalogue/)) and event topic taxonomy.
- **Workflow engine for long-running orchestration** ([5.5](/b2b-lending-india/05-architecture/workflow-and-rules-engines/)) → drives sequence-diagram patterns for sanction-to-disbursement, settlement, restructuring ([5.8](/b2b-lending-india/05-architecture/sequence-diagrams/)).
- **OLTP / OLAP split** ([5.6](/b2b-lending-india/05-architecture/data-platform-warehouse/)) → CDC out of PostgreSQL; warehouse drives reporting and analytics.
- **PII tokenisation + audit hash chain** ([5.7](/b2b-lending-india/05-architecture/security-iam-audit/)) → required from day one; expensive to retrofit.

## Reading order

- **Backend engineer joining the team**: [5.2](/b2b-lending-india/05-architecture/services-and-modules/) → [5.12](/b2b-lending-india/05-architecture/development-and-conventions/) → [5.9](/b2b-lending-india/05-architecture/schema-reference/) → [5.10](/b2b-lending-india/05-architecture/api-catalogue/) → [5.11](/b2b-lending-india/05-architecture/worked-data-example/) → [5.8](/b2b-lending-india/05-architecture/sequence-diagrams/).
- **Architect / lead**: [5.1](/b2b-lending-india/05-architecture/high-level/) → [5.2](/b2b-lending-india/05-architecture/services-and-modules/) → [5.4](/b2b-lending-india/05-architecture/events-and-async/) → [5.5](/b2b-lending-india/05-architecture/workflow-and-rules-engines/) → [5.7](/b2b-lending-india/05-architecture/security-iam-audit/).
- **Data engineer**: [5.6](/b2b-lending-india/05-architecture/data-platform-warehouse/) → [5.3](/b2b-lending-india/05-architecture/core-data-model/) → [5.9](/b2b-lending-india/05-architecture/schema-reference/).
- **InfoSec / compliance**: [5.7](/b2b-lending-india/05-architecture/security-iam-audit/) → [2.13 IT MD](/b2b-lending-india/02-regulatory/it-cybersecurity-master-direction/) → [2.14 Outsourcing MD](/b2b-lending-india/02-regulatory/outsourcing-master-direction/).
- **Cloud / SRE**: [14.4 Infrastructure](/b2b-lending-india/14-tech-stack/infrastructure-and-deployment/) → [5.7](/b2b-lending-india/05-architecture/security-iam-audit/) → [5.6](/b2b-lending-india/05-architecture/data-platform-warehouse/).

## What's intentionally not here

- **Frontend architecture** for the borrower portal, partner portal, admin console, field-agent app. These are mostly conventional React / React Native applications; their architecture is uncomplicated by the platform's standards and lives in their own repos.
- **Frontend design system / component library** — relevant but separate concern.
- **Marketing site, growth dashboards, content tooling** — out of platform scope.
- **Finance / treasury system** — typically a separate ERP / accounting tool (Zoho / Tally / NetSuite) integrated rather than built in-platform.
