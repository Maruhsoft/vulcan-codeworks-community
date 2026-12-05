// Author: Vulcan CodeWorks
// Service = application use case. It coordinates repository work and
// expresses the rule "one email address can join only once".
export class DuplicateEmailError extends Error {
  constructor() {
    super("This email address is already on the waitlist.");
    this.name = "DuplicateEmailError";
  }
}

export function createWaitlistService(repository) {
  return {
    async join({ name, email }) {
      const normalizedEmail = email.trim().toLowerCase();
      const existingEntry = repository.findByEmail(normalizedEmail);

      if (existingEntry) {
        throw new DuplicateEmailError();
      }

      // TODO (LEARN — BUSINESS RULES):
      // Add a rule such as preventing registrations when the waitlist is
      // paused or has reached a configured capacity. Decide how the service
      // obtains that setting, define a meaningful error, and test both paths.
      // Keep this rule here rather than putting it in the React component.

      return repository.create({
        name: name.trim(),
        email: normalizedEmail
      });
    }
  };
}
