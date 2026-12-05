// Author: Vulcan CodeWorks
// Repository = persistence boundary. SQL belongs here so a future change
// from SQLite to PostgreSQL does not force changes to controllers or UI.
import { database } from "../config/database.js";
import { toWaitlistEntry } from "../models/waitlist-entry.js";

const findByEmailStatement = database.prepare(
  "SELECT id, name, email, created_at FROM waitlist_entries WHERE email = ?"
);
const insertStatement = database.prepare(
  "INSERT INTO waitlist_entries (name, email) VALUES (?, ?)"
);
const listStatement = database.prepare(
  "SELECT id, name, email, created_at FROM waitlist_entries ORDER BY id DESC"
);

export const waitlistRepository = {
  findByEmail(email) {
    return toWaitlistEntry(findByEmailStatement.get(email));
  },

  create({ name, email }) {
    const result = insertStatement.run(name, email);
    return toWaitlistEntry(
      database.prepare("SELECT id, name, email, created_at FROM waitlist_entries WHERE id = ?")
        .get(result.lastInsertRowid)
    );
  },

  // TODO (LEARN — DATABASE QUERIES):
  // Implement paginated listing for a future protected admin interface.
  // Accept a page/limit (or offset/limit), use bound SQL parameters, return
  // the rows plus a total count, and test empty and multi-page results.
  // Do not expose this method through the public waitlist route.

  // This method is used by the health/administrative learning exercise.
  // Do not expose a list of all email addresses in a public production API.
  list() {
    return listStatement.all().map(toWaitlistEntry);
  }
};
