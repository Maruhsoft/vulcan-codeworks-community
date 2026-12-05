// Author: Vulcan CodeWorks
// These focused unit tests use a tiny in-memory fake repository. This keeps
// the service rules testable without starting Express or opening SQLite.
import test from "node:test";
import assert from "node:assert/strict";
import {
  createWaitlistService,
  DuplicateEmailError
} from "../src/services/waitlist.service.js";

function createFakeRepository() {
  const entries = [];
  return {
    entries,
    findByEmail(email) {
      return entries.find((entry) => entry.email === email) || null;
    },
    create(entry) {
      const saved = { id: entries.length + 1, ...entry };
      entries.push(saved);
      return saved;
    }
  };
}

test("joining normalizes name and email before saving", async () => {
  const repository = createFakeRepository();
  const service = createWaitlistService(repository);

  const result = await service.join({
    name: "  Ada Lovelace  ",
    email: " ADA@EXAMPLE.COM "
  });

  assert.equal(result.name, "Ada Lovelace");
  assert.equal(result.email, "ada@example.com");
  assert.equal(repository.entries.length, 1);
});

test("joining with an existing email raises a duplicate error", async () => {
  const repository = createFakeRepository();
  const service = createWaitlistService(repository);

  await service.join({ name: "Ada", email: "ada@example.com" });

  await assert.rejects(
    service.join({ name: "Another Ada", email: "ADA@example.com" }),
    DuplicateEmailError
  );
  assert.equal(repository.entries.length, 1);
});
