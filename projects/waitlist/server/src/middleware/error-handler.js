// Author: Vulcan CodeWorks
// Keep unexpected error formatting in one final middleware. Avoid returning
// stack traces or database details to users outside local development.
import { env } from "../config/env.js";

export function errorHandler(error, request, response, next) {
  console.error(error);

  if (response.headersSent) return next(error);

  response.status(500).json({
    success: false,
    message: "Something went wrong. Please try again.",
    ...(env.nodeEnv === "development" ? { detail: error.message } : {})
  });
}
