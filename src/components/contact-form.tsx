"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { trackEaEvent } from "@/lib/analytics";
import { contactTopics } from "@/lib/contact-topics";
import { publisher } from "@/lib/publisher";
import styles from "./contact-form.module.css";

export function ContactForm({
  suggestion = false,
  initialExperience = "",
}: {
  suggestion?: boolean;
  initialExperience?: string;
}) {
  const [topic, setTopic] = useState(
    suggestion ? "Story suggestion" : contactTopics[0],
  );
  const [pending, setPending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const attempt = useRef({ body: "", id: "" });
  const confirmation = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!suggestion && location.hash === "#partnership")
      setTopic("Partnership");
  }, [suggestion]);

  useEffect(() => {
    if (sent) confirmation.current?.focus();
  }, [sent]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    const fields = Object.fromEntries(new FormData(event.currentTarget));
    const body = JSON.stringify(fields);
    setPending(true);
    setError("");
    try {
      if (attempt.current.body !== body)
        attempt.current = { body, id: crypto.randomUUID() };
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...fields, id: attempt.current.id }),
        signal: AbortSignal.timeout(16000),
      });
      if (res.ok && (await res.json()).ok === true) {
        attempt.current = { body: "", id: "" };
        setSent(true);
        if (suggestion) trackEaEvent("suggestion_sent");
      } else if (res.status === 400)
        setError("Check your name, email address and message.");
      else if (res.status === 429)
        setError("Please wait ten minutes before trying again.");
      else
        setError(
          "We couldn’t confirm sending. Please try again or email " +
            publisher.email +
            ".",
        );
    } catch {
      setError(
        "We couldn’t confirm sending. Check your connection and try again.",
      );
    } finally {
      setPending(false);
    }
  }

  return (
    <div
      className={styles.panel}
      id={suggestion ? "suggestion" : "partnership"}
    >
      {sent ? (
        <div ref={confirmation} tabIndex={-1} role="status">
          <strong>Thank you. Your message has been sent.</strong>
          <button type="button" onClick={() => setSent(false)}>
            Send another message
          </button>
        </div>
      ) : (
        <form
          method="post"
          onSubmit={submit}
          aria-label={
            suggestion
              ? "Suggest an experience"
              : "Contact Experience Authority"
          }
        >
          <fieldset disabled={pending}>
            <label>
              Name
              <input
                name="name"
                autoComplete="name"
                required
                maxLength={100}
                pattern=".*\S.*"
              />
            </label>
            <label>
              Email
              <input
                type="email"
                name="email"
                required
                autoComplete="email"
                maxLength={254}
              />
            </label>
            {suggestion ? (
              <input type="hidden" name="topic" value="Story suggestion" />
            ) : (
              <label>
                Topic
                <select
                  value={topic}
                  name="topic"
                  onChange={(e) => setTopic(e.target.value)}
                >
                  {contactTopics.map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
              </label>
            )}
            <label>
              {suggestion ? "Experience, place and public link" : "Message"}
              <textarea
                defaultValue={initialExperience}
                name="message"
                rows={5}
                required
                maxLength={4000}
              />
            </label>
            <input
              hidden
              tabIndex={-1}
              name="website"
              autoComplete="off"
              aria-hidden="true"
            />
            {error && <div role="alert">{error}</div>}
            <div className={styles.actions}>
              <button type="submit">
                {pending
                  ? "Sending…"
                  : suggestion
                    ? "Send suggestion →"
                    : "Send message →"}
              </button>
              <a href="/privacy" target="_blank" rel="noopener">
                Privacy notice ↗
              </a>
            </div>
          </fieldset>
        </form>
      )}
    </div>
  );
}
