"use client";

import { useState } from "react";

const reasons = [
  "Employment opportunity",
  "Freelance dashboard project",
  "Data cleaning or reporting",
  "Legal or operational analytics",
  "Professional collaboration",
  "Other"
];

type Status = "idle" | "loading" | "success" | "error";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");
    setError("");
    setMessage("");
    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());

    if (String(payload.website || "").trim()) {
      setStatus("success");
      setMessage("Thank you. Your message has been received.");
      form.reset();
      return;
    }

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      const data = (await response.json()) as { message?: string };
      if (!response.ok) {
        setStatus("error");
        setError(data.message || "The form is not available right now. Please email Eyob directly.");
        return;
      }
      setStatus("success");
      setMessage(data.message || "Thank you. Your message has been received.");
      form.reset();
    } catch {
      setStatus("error");
      setError("The form is not available right now. Please email Eyob directly.");
    }
  }

  return (
    <form className="surface rounded-lg p-6" onSubmit={submit} noValidate>
      <div className="grid gap-5 md:grid-cols-2">
        <Field label="Name" name="name" required />
        <Field label="Email" name="email" type="email" required />
        <Field label="Organisation" name="organisation" />
        <label className="grid gap-2 text-sm font-semibold text-ink dark:text-white">
          Reason for contact
          <select className="focus-ring rounded-md border border-line bg-white px-3 py-3 text-sm font-normal text-ink dark:border-white/10 dark:bg-[#101826] dark:text-white" name="reason" required defaultValue="">
            <option value="" disabled>Select a reason</option>
            {reasons.map((reason) => <option key={reason} value={reason}>{reason}</option>)}
          </select>
        </label>
      </div>
      <label className="mt-5 grid gap-2 text-sm font-semibold text-ink dark:text-white">
        Message
        <textarea className="focus-ring min-h-36 rounded-md border border-line bg-white px-3 py-3 text-sm font-normal text-ink dark:border-white/10 dark:bg-[#101826] dark:text-white" name="message" required minLength={20} />
      </label>
      <label className="sr-only">
        Website
        <input name="website" tabIndex={-1} autoComplete="off" />
      </label>
      <button className="button-primary mt-6" type="submit" disabled={status === "loading"}>
        {status === "loading" ? "Sending..." : "Send Message"}
      </button>
      {error ? <p className="mt-4 rounded-md border border-red-200 bg-red-50 p-3 text-sm text-red-800" role="alert">{error}</p> : null}
      {message ? <p className="mt-4 rounded-md border border-teal/25 bg-teal/10 p-3 text-sm text-teal" role="status">{message}</p> : null}
    </form>
  );
}

function Field({ label, name, type = "text", required }: { label: string; name: string; type?: string; required?: boolean }) {
  return (
    <label className="grid gap-2 text-sm font-semibold text-ink dark:text-white">
      {label}
      <input className="focus-ring rounded-md border border-line bg-white px-3 py-3 text-sm font-normal text-ink dark:border-white/10 dark:bg-[#101826] dark:text-white" name={name} type={type} required={required} />
    </label>
  );
}
