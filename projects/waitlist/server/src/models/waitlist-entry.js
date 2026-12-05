// Author: Vulcan CodeWorks
// This model describes the shape of a waitlist entry returned by the
// persistence layer. It is intentionally a plain object for beginners.
export function toWaitlistEntry(row) {
  if (!row) return null;

  return {
    id: row.id,
    name: row.name,
    email: row.email,
    createdAt: row.created_at
  };
}
