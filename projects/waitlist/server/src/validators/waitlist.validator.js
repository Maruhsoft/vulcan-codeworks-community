// Author: Vulcan CodeWorks
// Validate untrusted input at the HTTP boundary. The service can then work
// with a predictable shape rather than repeating request checks.
import { z } from "zod";

export const joinWaitlistSchema = z.object({
  name: z.string().trim().min(2, "Name must contain at least 2 characters.").max(80),
  email: z.string().trim().email("Enter a valid email address.").max(254)
});
