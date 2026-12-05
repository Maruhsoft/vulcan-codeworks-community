# Layered Architecture and Domain-Driven Design

**Author:** Vulcan CodeWorks

## Layered architecture

Layered architecture organizes software by technical responsibility. In this backend, the request path is:

```text
Route → Middleware → Controller → Service → Repository → Database
```

Routes connect HTTP endpoints to handlers. Middleware applies reusable request behaviour. Controllers handle HTTP. Services coordinate application use cases and rules. Repositories own persistence. The database stores records.

## How this differs from domain-driven design

Layered architecture asks: **How should technical responsibilities be separated?**

Domain-driven design (DDD) asks: **How should the software model the business domain and its complexity?**

DDD uses ideas such as a shared domain language, bounded contexts, entities, value objects, aggregates, and domain events. It helps when business rules and relationships are complex. Layering is a way to organize code; DDD is an approach to understanding and modelling the domain. They can be used together.

A project does not become DDD simply by creating folders named `models` and `services`.

## Why this project uses layers

The current domain is intentionally small: a visitor joins a waitlist using a name and unique email. A straightforward layered design teaches separation without unnecessary abstraction. If the product grows to include invitations, cohorts, capacity, consent history, or ranking, revisit the domain model.

## Exercise

Imagine replacing SQLite with PostgreSQL. Identify which files should change. The repository boundary is intended to contain most persistence-specific changes.
