# Getting Started

**Author:** Vulcan CodeWorks

## Prerequisites

Install Git and Node.js 20 or newer (npm is included). Check with `git --version`, `node --version`, and `npm --version`.

## Clone and switch to the project branch

```bash
git clone https://github.com/Maruhsoft/vulcan-codeworks-community.git
cd vulcan-codeworks-community
git switch project/waitlist-application
```

The app lives in `projects/waitlist`.

## Start the backend

```bash
cd projects/waitlist/server
cp .env.example .env
npm install
npm run dev
```

Express listens at http://localhost:4000. Keep the terminal open.

## Start the frontend

Open another terminal from the repository root:

```bash
cd projects/waitlist/client
npm install
npm run dev
```

Open the URL Vite prints (normally http://localhost:5173).

## Verify

```bash
curl http://localhost:4000/api/health
```

Submit a valid name and email, then submit the same email again to see duplicate handling.

SQLite creates its local file automatically. The database file and `.env` are ignored by Git.

## Troubleshooting

- Port conflict: change `PORT` in server `.env` and restart Express.
- API unavailable: check that Express is running and the Vite proxy points to port 4000.
- Native SQLite install issue: use a supported Node.js LTS version and the build tools required by better-sqlite3.
- Stale UI: restart Vite and inspect the browser console.
