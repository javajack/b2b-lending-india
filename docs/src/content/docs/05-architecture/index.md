---
title: "5. Architecture"
description: System architecture for the lending platform — services, data model, event flow, workflow engine, rule engine, data platform, security and audit.
sidebar:
  order: 1
---

This section is the **engineering view of the platform**. It maps the [product modules](/b2b-lending-india/03-product-modules/) and the [integrations](/b2b-lending-india/04-integrations/) onto an actual deployable architecture.

## Architecture pages

| Page | Covers |
| --- | --- |
| [5.1 High-level architecture](/b2b-lending-india/05-architecture/high-level/) | Layers, deployments, multi-AZ shape, request flows |
| [5.2 Services and modules](/b2b-lending-india/05-architecture/services-and-modules/) | Service decomposition, monolith-vs-microservices choice, shared libraries |
| [5.3 Core data model](/b2b-lending-india/05-architecture/core-data-model/) | Every entity from the product modules, with key fields and relations |
| [5.4 Events and async](/b2b-lending-india/05-architecture/events-and-async/) | Event bus, async processing, idempotency, retries, DLQ |
| [5.5 Workflow and rules engines](/b2b-lending-india/05-architecture/workflow-and-rules-engines/) | Workflow engine choice (Camunda / Temporal / Flowable / custom); rule engine (Drools / decision tables / custom) |
| [5.6 Data platform and warehouse](/b2b-lending-india/05-architecture/data-platform-warehouse/) | OLTP vs OLAP, warehouse, ETL, BI layer |
| [5.7 Security, IAM, audit](/b2b-lending-india/05-architecture/security-iam-audit/) | SSO, RBAC, secrets, encryption, audit log integrity |

## Principles

1. **Service boundaries follow module boundaries** — each major product module (A–P) is a service or service-cluster. Cross-service calls happen via well-defined APIs.
2. **Synchronous APIs for read paths; async events for write fan-out** — a sanction event triggers documentation, disbursement queue, reporting, analytics; these are async, not chained synchronous.
3. **Idempotency everywhere** — every external API call carries an idempotency key. Retry-safe by default.
4. **PII minimisation** — sensitive data tokenised; tokens map to a vault accessed only by services that need clear text.
5. **Event sourcing for accounting and compliance** — every loan-affecting event is an immutable record. Current state is derived; history is the ground truth.
6. **Multi-AZ from day one, multi-region by year 2** — RBI IT MD expects geographic separation between primary and DR.
7. **Java / Spring Boot bias** — engineering team strength. See [Section 14](/b2b-lending-india/14-tech-stack/) for stack specifics.

## Reading order

Start with [5.1 High-level architecture](/b2b-lending-india/05-architecture/high-level/) for the big picture, then go deep based on your role:

- **Backend engineer** → 5.2 → 5.3 → 5.4 → 5.5.
- **Data engineer** → 5.6.
- **InfoSec** → 5.7.
- **Cloud / SRE** → [14.4 Infrastructure](/b2b-lending-india/14-tech-stack/infrastructure-and-deployment/).
