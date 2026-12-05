// Author: Vulcan CodeWorks
// Reusable validation middleware: schema parsing happens before the
// controller, and only the parsed result is passed further into the app.
export function validateRequest(schema) {
  return (request, response, next) => {
    const result = schema.safeParse(request.body);

    if (!result.success) {
      return response.status(400).json({
        success: false,
        message: "Please check the information you entered.",
        errors: result.error.flatten().fieldErrors
      });
    }

    request.validatedBody = result.data;
    next();
  };
}
