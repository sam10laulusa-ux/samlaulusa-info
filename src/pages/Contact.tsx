import { useState } from "react";
import type { FormEvent } from "react";

import { contactReasons, person } from "@/data/content";

interface FormState {
  name: string;
  email: string;
  organization: string;
  reason: string;
  message: string;
}

const initial: FormState = {
  name: "",
  email: "",
  organization: "",
  reason: "",
  message: "",
};

// Delivers submissions straight to Sam's inbox via FormSubmit.
const ENDPOINT = `https://formsubmit.co/ajax/${person.email}`;

export default function Contact() {
  const [form, setForm] = useState<FormState>(initial);
  const [errors, setErrors] = useState<Partial<FormState>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle",
  );

  const set = (k: keyof FormState) => (e: { target: { value: string } }) => {
    setForm({ ...form, [k]: e.target.value });
    setErrors({ ...errors, [k]: undefined });
  };

  const validate = (): boolean => {
    const next: Partial<FormState> = {};
    if (form.name.trim().length < 2)
      next.name = "Enter your name using at least 2 characters.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      next.email = "Enter a valid email address.";
    if (!form.reason) next.reason = "Choose a topic.";
    if (form.message.trim().length < 10)
      next.message = "Write at least 10 characters.";
    setErrors(next);
    const first = Object.keys(next)[0];
    if (first) document.getElementById(first)?.focus();
    return Object.keys(next).length === 0;
  };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setStatus("sending");
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          _subject: `Portfolio contact: ${form.reason} — ${form.name}`,
          _replyto: form.email,
          _template: "table",
          name: form.name,
          email: form.email,
          organization: form.organization || "—",
          reason: form.reason,
          message: form.message,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && (data.success === "true" || data.success === true)) {
        setStatus("sent");
        setForm(initial);
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  const field =
    "w-full rounded-md border border-border bg-ink-2 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-ember focus:outline-none focus:ring-1 focus:ring-ember";
  const label =
    "mb-2 block font-mono2 text-[11px] uppercase tracking-[0.18em] text-muted-foreground";
  const err = "mt-1.5 text-xs text-ember";

  return (
    <section className="container-x pb-24 pt-32 md:pt-40">
      <div className="grid gap-16 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <h1 className="font-display text-4xl leading-tight md:text-6xl">
            Contact me
          </h1>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-muted-foreground">
            If you’re writing about uniforms, tell me a little about your team
            and when your season starts. You can also see what’s available at{" "}
            <a
              className="text-ember underline"
              href="https://makaiasportswear.com"
            >
              Makaia Sportswear
            </a>
            . For other projects or opportunities, email me or use the form.
          </p>
          <div className="mt-10 space-y-4">
            <div>
              <p className={label}>Email</p>
              <a
                href={`mailto:${person.email}`}
                className="text-lg transition-colors hover:text-ember"
              >
                {person.email}
              </a>
            </div>
            <div>
              <p className={label}>Location</p>
              <p className="text-lg">{person.location}</p>
            </div>
            <div>
              <p className={label}>Social profiles</p>
              <div className="flex gap-5">
                {person.socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground underline-offset-4 transition-colors hover:text-ember hover:underline"
                  >
                    {s.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div>
          {status === "sent" ? (
            <div className="rounded-lg border border-ember/40 bg-ink-2 p-10 text-center">
              <p className="font-display text-3xl" role="status">
                Message sent.
              </p>
              <p className="mt-4 text-muted-foreground">
                Thanks for writing. You can also email me at{" "}
                <a
                  href={`mailto:${person.email}`}
                  className="text-ember underline"
                >
                  {person.email}
                </a>
                .
              </p>
              <button
                onClick={() => setStatus("idle")}
                className="mt-8 rounded-sm border border-border px-6 py-2.5 text-sm text-muted-foreground transition-colors hover:border-ember hover:text-ember"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form
              aria-label="Contact Sam"
              onSubmit={submit}
              noValidate
              className="space-y-6 rounded-lg border border-border bg-ink-2 p-8 md:p-10"
            >
              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className={label}>
                    Name *
                  </label>
                  <input
                    id="name"
                    autoComplete="name"
                    required
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "name-error" : undefined}
                    className={field}
                    value={form.name}
                    onChange={set("name")}
                  />
                  {errors.name && (
                    <p id="name-error" role="alert" className={err}>
                      {errors.name}
                    </p>
                  )}
                </div>
                <div>
                  <label htmlFor="email" className={label}>
                    Email *
                  </label>
                  <input
                    id="email"
                    autoComplete="email"
                    required
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "email-error" : undefined}
                    type="email"
                    className={field}
                    value={form.email}
                    onChange={set("email")}
                    placeholder="you@example.com"
                  />
                  {errors.email && (
                    <p id="email-error" role="alert" className={err}>
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>
              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label htmlFor="organization" className={label}>
                    Organization
                  </label>
                  <input
                    id="organization"
                    autoComplete="organization"
                    className={field}
                    value={form.organization}
                    onChange={set("organization")}
                    placeholder="Optional"
                  />
                </div>
                <div>
                  <label htmlFor="reason" className={label}>
                    Topic *
                  </label>
                  <select
                    id="reason"
                    required
                    aria-invalid={Boolean(errors.reason)}
                    aria-describedby={
                      errors.reason ? "reason-error" : undefined
                    }
                    className={field}
                    value={form.reason}
                    onChange={set("reason")}
                  >
                    <option value="">Choose a topic</option>
                    {contactReasons.map((r) => (
                      <option key={r} value={r}>
                        {r}
                      </option>
                    ))}
                  </select>
                  {errors.reason && (
                    <p id="reason-error" role="alert" className={err}>
                      {errors.reason}
                    </p>
                  )}
                </div>
              </div>
              <div>
                <label htmlFor="message" className={label}>
                  Message *
                </label>
                <textarea
                  id="message"
                  required
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={
                    errors.message ? "message-error" : undefined
                  }
                  rows={6}
                  className={field}
                  value={form.message}
                  onChange={set("message")}
                  placeholder="How can I help?"
                />
                {errors.message && (
                  <p id="message-error" role="alert" className={err}>
                    {errors.message}
                  </p>
                )}
              </div>
              {status === "error" && (
                <p
                  role="alert"
                  className="rounded-md border border-ember/40 bg-ink-3 px-4 py-3 text-sm text-muted-foreground"
                >
                  Your message didn’t go through. Try again or email me at{" "}
                  <a
                    href={`mailto:${person.email}`}
                    className="text-ember underline"
                  >
                    {person.email}
                  </a>
                  .
                </p>
              )}
              <button
                type="submit"
                disabled={status === "sending"}
                className="w-full rounded-sm bg-ember px-6 py-3.5 text-sm font-medium text-[hsl(var(--ink))] transition-colors hover:bg-ember-deep hover:text-ink disabled:opacity-60"
              >
                {status === "sending" ? "Sending…" : "Send message"}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
