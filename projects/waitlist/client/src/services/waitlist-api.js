// Author: Vulcan CodeWorks
// API service = frontend's HTTP boundary. Components call this function
// instead of knowing fetch details, URLs, or response parsing.
export async function joinWaitlist(formData) {
  const response = await fetch("/api/waitlist", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(formData)
  });
  const result = await response.json();
  if (!response.ok) {
    const error = new Error(result.message || "Unable to join the waitlist.");
    error.fields = result.errors || {};
    throw error;
  }
  return result;
}
