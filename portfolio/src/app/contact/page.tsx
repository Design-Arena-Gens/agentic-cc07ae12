"use client";

import { FormEvent, useState } from "react";

const budgets = [
  "Under $10k",
  "$10k – $25k",
  "$25k – $50k",
  "$50k+",
  "Open to discussion",
];

type FormState = "idle" | "submitting" | "success" | "error";

export default function ContactPage() {
  const [state, setState] = useState<FormState>("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setState("submitting");
    setErrorMessage(null);

    const form = event.currentTarget;
    const formData = new FormData(form);

    const payload = Object.fromEntries(formData.entries());

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const result = await response.json().catch(() => ({}));
        throw new Error(result.error ?? "Unable to send message.");
      }

      setState("success");
      form.reset();
    } catch (error) {
      setState("error");
      setErrorMessage(error instanceof Error ? error.message : "Unknown error");
    }
  };

  const formDisabled = state === "submitting";

  return (
    <div className="bg-background">
      <div className="mx-auto flex min-h-screen w-full max-w-4xl flex-col gap-12 px-6 py-24">
        <header className="space-y-4">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-zinc-500">
            Contact
          </p>
          <h1 className="text-4xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
            Let’s collaborate on what’s next.
          </h1>
          <p className="text-lg text-zinc-600 dark:text-zinc-300">
            Share a bit about your product vision, fundamentals, and timeline.
            I typically respond within two business days.
          </p>
        </header>
        <form
          className="space-y-6 rounded-3xl border border-zinc-900/10 bg-white/70 p-8 shadow-sm dark:border-zinc-700/30 dark:bg-zinc-900/80"
          onSubmit={handleSubmit}
        >
          <div className="grid gap-6 md:grid-cols-2">
            <div className="flex flex-col gap-2">
              <label
                htmlFor="name"
                className="text-sm font-medium text-zinc-700 dark:text-zinc-300"
              >
                Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                minLength={2}
                maxLength={80}
                className="rounded-2xl border border-zinc-900/10 bg-white px-4 py-3 text-sm text-zinc-900 shadow-sm transition focus:border-zinc-900 focus:outline-none focus:ring-2 focus:ring-zinc-900 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100 dark:focus:border-emerald-400 dark:focus:ring-emerald-400/60"
                disabled={formDisabled}
              />
            </div>
            <div className="flex flex-col gap-2">
              <label
                htmlFor="email"
                className="text-sm font-medium text-zinc-700 dark:text-zinc-300"
              >
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                className="rounded-2xl border border-zinc-900/10 bg-white px-4 py-3 text-sm text-zinc-900 shadow-sm transition focus:border-zinc-900 focus:outline-none focus:ring-2 focus:ring-zinc-900 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100 dark:focus:border-emerald-400 dark:focus:ring-emerald-400/60"
                disabled={formDisabled}
              />
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="flex flex-col gap-2">
              <label
                htmlFor="company"
                className="text-sm font-medium text-zinc-700 dark:text-zinc-300"
              >
                Company
              </label>
              <input
                id="company"
                name="company"
                type="text"
                maxLength={120}
                placeholder="Optional"
                className="rounded-2xl border border-zinc-900/10 bg-white px-4 py-3 text-sm text-zinc-900 shadow-sm transition focus:border-zinc-900 focus:outline-none focus:ring-2 focus:ring-zinc-900 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100 dark:focus:border-emerald-400 dark:focus:ring-emerald-400/60"
                disabled={formDisabled}
              />
            </div>
            <div className="flex flex-col gap-2">
              <label
                htmlFor="budget"
                className="text-sm font-medium text-zinc-700 dark:text-zinc-300"
              >
                Estimated budget
              </label>
              <select
                id="budget"
                name="budget"
                className="rounded-2xl border border-zinc-900/10 bg-white px-4 py-3 text-sm text-zinc-900 shadow-sm transition focus:border-zinc-900 focus:outline-none focus:ring-2 focus:ring-zinc-900 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100 dark:focus:border-emerald-400 dark:focus:ring-emerald-400/60"
                disabled={formDisabled}
                defaultValue=""
              >
                <option value="" disabled>
                  Select a range
                </option>
                {budgets.map((budget) => (
                  <option key={budget} value={budget}>
                    {budget}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label
              htmlFor="message"
              className="text-sm font-medium text-zinc-700 dark:text-zinc-300"
            >
              Project details
            </label>
            <textarea
              id="message"
              name="message"
              required
              minLength={20}
              maxLength={5000}
              rows={6}
              className="rounded-2xl border border-zinc-900/10 bg-white px-4 py-3 text-sm text-zinc-900 shadow-sm transition focus:border-zinc-900 focus:outline-none focus:ring-2 focus:ring-zinc-900 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100 dark:focus:border-emerald-400 dark:focus:ring-emerald-400/60"
              disabled={formDisabled}
            />
          </div>

          <button
            type="submit"
            className="inline-flex w-full items-center justify-center rounded-full bg-zinc-900 px-6 py-3 text-sm font-semibold text-white shadow transition hover:bg-zinc-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900 disabled:cursor-not-allowed disabled:opacity-70 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200 dark:focus-visible:outline-emerald-400"
            disabled={formDisabled}
          >
            {state === "submitting" ? "Sending..." : "Submit"}
          </button>

          {state === "success" && (
            <p className="rounded-2xl border border-emerald-400/30 bg-emerald-50 px-4 py-3 text-sm text-emerald-700 dark:border-emerald-400/40 dark:bg-emerald-500/10 dark:text-emerald-200">
              Thanks for reaching out! I’ll be in touch soon.
            </p>
          )}

          {state === "error" && (
            <p className="rounded-2xl border border-rose-400/30 bg-rose-50 px-4 py-3 text-sm text-rose-700 dark:border-rose-400/40 dark:bg-rose-500/10 dark:text-rose-200">
              {errorMessage ?? "Something went wrong. Please try again later."}
            </p>
          )}
        </form>
      </div>
    </div>
  );
}
