// Author: Vulcan CodeWorks
// Controller = HTTP adapter. It reads validated request data, calls the
// use case, and translates outcomes into HTTP status codes and JSON.
import { DuplicateEmailError } from "../services/waitlist.service.js";

export function createWaitlistController(service) {
  return {
    join: async (request, response, next) => {
      try {
        const entry = await service.join(request.validatedBody);
        response.status(201).json({
          success: true,
          message: "You're on the waitlist. We'll be in touch.",
          data: entry
        });
      } catch (error) {
        if (error instanceof DuplicateEmailError) {
          return response.status(409).json({
            success: false,
            message: error.message
          });
        }
        next(error);
      }
    }
  };
}
