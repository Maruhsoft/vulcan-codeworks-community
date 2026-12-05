# Waitlist Application

**Author:** Vulcan CodeWorks

A guided full-stack waitlist application. The frontend uses React and Vite; the backend uses Node.js, Express, and SQLite.

The project is deliberately small enough to understand, but complete enough to demonstrate a real request moving through a layered application. A visitor submits their name and email, the API validates the request, the service applies the use case, the repository stores the entry, and the UI displays the result.

## Start here

Read the guides in this order:

1. [Clone and setup](docs/GETTING-STARTED.md)
2. [Architecture](docs/ARCHITECTURE.md)
3. [Layered architecture](docs/LAYERED-ARCHITECTURE.md)
4. [User flow](docs/USER-FLOW.md)
5. [Wireframe](docs/WIREFRAME.md)
6. [Feature-by-feature implementation](docs/IMPLEMENTATION-GUIDE.md)
7. [API reference](docs/API-REFERENCE.md)
8. [Technology learning resources](docs/RESOURCES.md)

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
└── docs/                   # Guided learning documentation
```

## Learning conventions

- Follow a request from the route inward: route → controller → service → repository → database.
- Keep HTTP concerns in controllers and business rules in services.
- Keep SQL in repositories, not in controllers or React components.
- Keep secrets and environment-specific values out of source code.
- Comments explain intent, boundaries, and the next learning step—not obvious syntax.

## Author

Vulcan CodeWorks
