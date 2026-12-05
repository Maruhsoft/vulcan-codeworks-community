# Guided Implementation

**Author:** Vulcan CodeWorks

This project is a working baseline with deliberately reserved implementation gaps. Search the source for `TODO (LEARN)`. These comments mark places where you can add a capability while learning a specific concept.

Do not remove working behaviour just to create an exercise. Implement each gap in small steps and keep the application runnable.

For the ordered exercise list, acceptance criteria, and verification steps, see [Learning Exercises](LEARNING-EXERCISES.md).

## Follow one request

When someone joins the waitlist, follow this path:

```text
React form
  → frontend API service
  → Express route
  → validation middleware
  → controller
  → application service
  → repository
  → SQLite database
```

Each layer has one main responsibility:

- **Component:** form state and user interaction.
- **API service:** HTTP requests and response handling.
- **Route:** connects a URL and HTTP method to middleware and a controller.
- **Middleware:** cross-cutting request processing such as validation.
- **Controller:** translates HTTP requests and outcomes.
- **Service:** applies application rules.
- **Repository:** reads and writes persistent data.
- **Database:** stores the records.

## How to approach a gap

1. Read the TODO comment and the whole file around it.
2. Identify which layer owns the responsibility.
3. Trace the data entering and leaving that layer.
4. Implement the smallest useful change.
5. Add a test where appropriate.
6. Run the app and verify the acceptance criteria.
7. Explain why the implementation belongs in that layer.

## Important safety boundary

The starter intentionally has no public endpoint for listing all registrations. Any future administrative listing must be protected by authentication and authorization before it can expose personal data.
