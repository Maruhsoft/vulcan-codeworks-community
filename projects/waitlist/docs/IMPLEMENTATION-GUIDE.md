# Feature-by-Feature Implementation Guide

**Author:** Vulcan CodeWorks

Follow the path of a request through the system. The comments in each source file explain the responsibility and why it belongs in that layer.

## 1. Configuration and database

Start with `server/.env.example`, `src/config/env.js`, and `src/config/database.js`. Environment variables keep deployment settings out of source. The database module opens SQLite and creates the table for this teaching baseline.

Exercise: change the port in `.env` and restart the server.

## 2. Data shape and persistence

Read `models/waitlist-entry.js` and `repositories/waitlist.repository.js`. The model maps a row to a predictable object. The repository owns SQL.

Exercise: add a field to the data shape and persistence. In a deployed app, use a versioned migration rather than silently changing a live schema.

## 3. Application rule

Read `services/waitlist.service.js`. It normalizes email, checks for duplicates, and creates an entry.

Exercise: add a business rule only after deciding whether it belongs in the service or input validation.

## 4. Input validation

Read `validators/waitlist.validator.js` and `middleware/validate-request.js`. Zod validates untrusted JSON at the boundary.

Exercise: return and display field-specific errors in the React form.

## 5. Route and controller

Read `routes/waitlist.routes.js` and `controllers/waitlist.controller.js`. The route wires middleware to a controller. The controller translates service outcomes to HTTP status codes.

Exercise: consider how a visitor could securely view their own entry. Do not create a public endpoint that exposes everyone's email address.

## 6. Express composition

Read `app.js` and `server.js`. The app composes middleware and routes; the entry point starts the listener. This separation supports future automated tests.

## 7. React interface

Read `client/src/main.jsx`, `App.jsx`, and `components/WaitlistForm.jsx`. The page composes the layout; the form owns form state and user interaction.

Exercise: add an optional updates checkbox. Keep it unchecked by default and clearly explain what the visitor is opting into.

## 8. Frontend API boundary

Read `client/src/services/waitlist-api.js`. The component delegates HTTP work to this service.

Exercise: add request cancellation or a timeout and decide how the UI should communicate the outcome.

## 9. Styling and accessibility

Read `client/src/styles.css`. Adjust design tokens first. Preserve contrast, keyboard focus, visible labels, and responsive layout.

## 10. Verify the complete feature

1. Start Express and React in separate terminals.
2. Submit a valid name/email.
3. Submit the same email again.
4. Try an invalid email and too-short name.
5. Stop Express and observe the client error state.
6. Check `GET /api/health`.

## Guided extensions

Automated tests, schema migrations, protected administration, email confirmation, consent/unsubscribe management, deployment, and monitoring are intentionally presented as next steps. Each extension should begin with a user need, then be implemented through the appropriate layers.
