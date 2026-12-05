# Waitlist Application

**Author:** Vulcan CodeWorks

A small, runnable full-stack waitlist application designed for learning by implementation. The core journey already works: a visitor submits a name and email, the API validates the request, the service applies the duplicate-email rule, the repository stores the entry, and the interface displays the outcome.

This is intentionally **not a finished product**. Source files contain `TODO (LEARN)` markers where participants can implement the next capability without starting from a blank project. The starter must remain runnable as each exercise is completed.

## Start here

1. [Clone and setup](docs/GETTING-STARTED.md)
2. [Review the visual wireframe](docs/WIREFRAME.md)
3. [Understand the architecture](docs/ARCHITECTURE.md)
4. [Follow a request](docs/USER-FLOW.md)
5. [Work through the guided gaps](docs/LEARNING-EXERCISES.md)
6. [Review the API](docs/API-REFERENCE.md)
7. [Explore the technology resources](docs/RESOURCES.md)

## What already works

- React + Vite registration interface
- Express API with request validation
- Duplicate email detection
- SQLite persistence
- Loading, success, and error feedback
- Basic security middleware and API rate limiting
- A small service unit-test example

## What participants implement

The guided gaps cover React state and form errors, API request handling, business rules, database queries and pagination, automated testing, email integration, and protected administration. Each exercise identifies the files to change, the concept to learn, and a way to verify the result.

## Requirements

- Node.js 20 or newer
- npm
- Git

## Run locally

Open two terminals.

Terminal 1 — API:

```bash
cd projects/waitlist/server
cp .env.example .env
npm install
npm run dev
```

Terminal 2 — React application:

```bash
cd projects/waitlist/client
npm install
npm run dev
```

Open the URL printed by Vite (normally http://localhost:5173). The API runs on http://localhost:4000.

## Project layout

```text
projects/waitlist/
├── client/                 # React user interface
├── server/                 # Express API and SQLite persistence
└── docs/                   # Setup, diagrams, and guided exercises
```

## Learning conventions

- Find a `TODO (LEARN)` marker before changing code.
- Read the surrounding code and trace the request through each layer.
- Implement one gap at a time; keep the app runnable.
- Add or update tests for changed behaviour.
- Keep HTTP concerns in controllers, business rules in services, and SQL in repositories.
- Never expose the complete waitlist or its email addresses through a public endpoint.

## Author

Vulcan CodeWorks
