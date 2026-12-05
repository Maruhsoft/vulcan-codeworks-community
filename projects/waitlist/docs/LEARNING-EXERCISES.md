# Learning Exercises

**Author:** Vulcan CodeWorks

The starter application already accepts a registration and saves it. The exercises below extend that working flow. Each source marker begins with `TODO (LEARN)`.

Complete them in order or select an exercise that matches the concept being explored. Keep each change small, test it, and explain the design decision.

## 1. Display field-level validation errors

**Concepts:** React state, controlled inputs, conditional rendering, API error contracts.

**Start in:** `client/src/components/WaitlistForm.jsx`

The API already returns field errors and the frontend API service exposes them as `error.fields`. The form currently displays only a general message.

**Implement:**
- Store field errors in React state.
- Display the name and email errors beside their respective inputs.
- Clear the relevant error when a participant edits that field.
- Keep the general error message for non-validation failures.

**Verify:** Submit a one-character name and an invalid email using an API client or by temporarily bypassing browser validation. The relevant field should explain the problem.

## 2. Handle slow and interrupted network requests

**Concepts:** asynchronous JavaScript, Fetch API, AbortController, error handling.

**Start in:** `client/src/services/waitlist-api.js`

**Implement:**
- Add a request timeout using `AbortController`.
- Pass its signal to `fetch`.
- Translate an abort into a useful timeout error.
- Ensure the form exits its loading state after failure.

**Verify:** Temporarily point the frontend at an unavailable API or simulate a slow response. The user should receive a useful message and be able to try again.

## 3. Add a business rule

**Concepts:** business logic, application services, dependency boundaries, unit testing.

**Start in:** `server/src/services/waitlist.service.js`

Choose a rule, for example: pause registrations when the waitlist is closed.

**Implement:**
- Decide where the setting comes from.
- Add a clear domain/application error.
- Keep the rule in the service.
- Add tests for the allowed and rejected cases.

**Verify:** When registration is paused, the API should return a meaningful response and must not create a database record.

## 4. Add pagination to repository queries

**Concepts:** SQL, LIMIT/OFFSET, parameter binding, pagination, repository pattern.

**Start in:** `server/src/repositories/waitlist.repository.js`

**Implement:**
- Add a paginated query with a stable sort order.
- Return both the selected records and total record count.
- Validate page and page-size values before using them.
- Keep this capability private until a protected admin route exists.

**Verify:** Insert enough sample records to span multiple pages. Confirm there are no duplicates or missing records between pages.

## 5. Build automated tests around the gaps

**Concepts:** unit tests, integration tests, test doubles, arrange/act/assert.

**Start in:** `server/test/waitlist.service.test.js`

**Implement:**
- Test the new business rule and its failure path.
- Add repository tests against a temporary test database.
- Add API tests for success, invalid input, duplicate email, and unexpected errors.

**Verify:** Run `npm test` from `projects/waitlist/server`. Tests should be repeatable and must not modify a developer's real waitlist database.

## 6. Add an optional consent field end to end

**Concepts:** data modelling, schema validation, frontend state, persistence, backward compatibility.

**Start in:** `client/src/components/WaitlistForm.jsx`, then trace through the validator, service, model, repository, and database.

**Implement:**
- Add an optional, unchecked-by-default checkbox with clear wording.
- Decide what consent means and store the choice explicitly.
- Update validation and persistence consistently.
- Consider how existing database records are handled.

**Verify:** Submit with the checkbox both checked and unchecked. Confirm the stored value matches the choice.

## 7. Add email confirmation

**Concepts:** external services, configuration, secrets, asynchronous jobs, retries, delivery states.

**Start by designing the flow; do not put provider credentials in source code.**

**Implement:**
- Create a mail-service boundary.
- Send a confirmation after a successful registration.
- Decide what happens if email delivery fails after the database write.
- Add a confirmation token with expiry and one-time use.
- Keep tokens and personal data out of logs.

**Verify:** Use a development mail sink or provider test mode. Test valid, expired, reused, and unknown confirmation tokens.

## 8. Add protected administration

**Concepts:** authentication, authorization, sessions, access control, privacy.

**Start with a threat model and route design before writing the dashboard.**

**Implement:**
- Add administrator authentication.
- Protect every administrative API route with authentication and authorization middleware.
- Add paginated search and filtering using the repository exercise.
- Record administrative actions in an audit log.

**Verify:** An unauthenticated visitor and an ordinary user must not be able to read or export the waitlist.

## 9. Prepare for deployment

**Concepts:** environment configuration, migrations, observability, backups, operational security.

**Implement:**
- Use versioned database migrations.
- Configure production origins and secrets through the host.
- Add structured operational logging without exposing personal data.
- Define backup and restore procedures.
- Test the deployed app, not only the local development server.

## Completion standard

An exercise is complete when:
- The behaviour works in the running application.
- Relevant tests pass.
- Errors are handled intentionally.
- The implementation is in the correct architectural layer.
- The participant can explain the concept and the trade-offs.

Do not treat a TODO comment as permission to skip security, privacy, or testing. The app should remain a safe, understandable learning project as it grows.
