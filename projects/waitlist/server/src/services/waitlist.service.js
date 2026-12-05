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

      return repository.create({
        name: name.trim(),
        email: normalizedEmail
      });
    }
  };
}
