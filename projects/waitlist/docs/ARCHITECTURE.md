# Software Architecture

**Author:** Vulcan CodeWorks

## System context

```mermaid
flowchart LR
  Visitor --> React[React UI]
  React -->|HTTP JSON| Express[Express API]
  Express --> Routes --> Validation[Validation middleware]
  Validation --> Controller --> Service --> Repository
  Repository --> SQLite[(SQLite)]
```

React renders the visitor experience and sends JSON over HTTP. Express exposes the API. The backend validates requests, coordinates the use case, and persists entries.

## Responsibilities

| Layer | Responsibility | Example |
|---|---|---|
| UI component | Render interface and manage interaction state | `WaitlistForm.jsx` |
| Frontend API service | Make HTTP requests and interpret responses | `waitlist-api.js` |
| Route | Map method and URL to middleware/controller | `waitlist.routes.js` |
| Middleware | Reusable request/response behaviour | `validate-request.js` |
| Controller | Translate HTTP request/outcome to response | `waitlist.controller.js` |
| Service | Coordinate application rules/use cases | `waitlist.service.js` |
| Repository | Own SQL and persistence operations | `waitlist.repository.js` |
| Model | Map persisted row to application data shape | `waitlist-entry.js` |
| Config | Centralize environment/infrastructure setup | `env.js`, `database.js` |

## Request lifecycle

Visitor submits form → React API service sends `POST /api/waitlist` → Express route matches → validation middleware parses input → controller calls service → service checks duplicate email → repository writes SQLite row → controller responds `201` → React displays confirmation.

## Why these boundaries?

A learner can trace a feature by following the request inward. SQL does not leak into HTTP handlers, and React does not need to know how the database works.

## Production gap

Before public deployment, add automated tests, versioned database migrations and backups, deployment-specific CORS, monitoring, privacy/retention rules, abuse controls, and an email/consent strategy where required. The current example is a learning baseline, not a production-readiness claim.
