// Author: Vulcan CodeWorks
// The component owns form interaction state and delegates HTTP work to
// the API service. It renders clear feedback for the visitor.
import { useState } from "react";
import { joinWaitlist } from "../services/waitlist-api.js";

export default function WaitlistForm() {
  const [form, setForm] = useState({ name: "", email: "" });
  const [status, setStatus] = useState({ type: "idle", message: "" });

  function updateField(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setStatus({ type: "loading", message: "" });
    try {
      const result = await joinWaitlist(form);
      setStatus({ type: "success", message: result.message });
      setForm({ name: "", email: "" });
    } catch (error) {
      setStatus({ type: "error", message: error.message });
      // TODO (LEARN — REACT STATE):
      // The API service attaches validation errors to error.fields.
      // Add field-level error state, render each message beside its input,
      // and clear a field's error when that field changes.
    }
  }

  return (
    <form className="waitlist-form" onSubmit={handleSubmit}>
      <label htmlFor="name">Your name</label>
      <input id="name" name="name" value={form.name} onChange={updateField}
        autoComplete="name" required minLength="2" maxLength="80"
        placeholder="Ada Lovelace" />
      <label htmlFor="email">Email address</label>
      <input id="email" name="email" type="email" value={form.email}
        onChange={updateField} autoComplete="email" required maxLength="254"
        placeholder="ada@example.com" />
      <button type="submit" disabled={status.type === "loading"}>
        {status.type === "loading" ? "Joining..." : "Join the waitlist"}
      </button>
      {status.message && (
        <p className={`form-message ${status.type}`} role="status" aria-live="polite">
          {status.message}
        </p>
      )}
    </form>
  );
}
