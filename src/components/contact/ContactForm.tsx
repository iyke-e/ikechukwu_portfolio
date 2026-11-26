"use client";

import { FormEvent, useState } from "react";
import { FiArrowDown, FiArrowUp, FiArrowUpRight, FiCheck, FiCopy } from "react-icons/fi";

const EMAIL = "egwimikechukwu.gp@gmail.com";
const BOOKING_URL = "https://calendar.app.google/EMLNPtKC74yhxEjn7";

export default function ContactForm() {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle"
  );
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;

    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
        }),
      });

      if (!res.ok) throw new Error("Request failed");

      setStatus("sent");
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      setStatus("error");
    }
  };

  return (
    <div className="contact-block">
      <p className="eyebrow">Say hello</p>
      <div className="contact-grid">
        <h2>
          Have something
          <br />
          in mind?
        </h2>
        <div>
          <p>
            I’m open to roles, collaborations, and interesting problems. Tell me
            what you’re working on.
          </p>
          <div className="contact-actions">
            <button
              type="button"
              className="solid-link contact-trigger"
              aria-expanded={open}
              aria-controls="inline-contact-form"
              onClick={() => {
                setOpen((prev) => !prev);
                if (status === "sent" || status === "error") setStatus("idle");
              }}
            >
              Let’s start a conversation{" "}
              {open ? <FiArrowUp /> : <FiArrowDown />}
            </button>
            <a
              className="text-link"
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              Book a call <FiArrowUpRight />
            </a>
          </div>

          <div className="contact-direct">
            <a className="contact-email" href={`mailto:${EMAIL}`}>
              {EMAIL} <FiArrowUpRight />
            </a>
            <button
              type="button"
              className="copy-email"
              onClick={handleCopy}
              aria-label="Copy email address"
            >
              {copied ? (
                <>
                  <FiCheck size={12} /> Copied
                </>
              ) : (
                <>
                  <FiCopy size={12} /> Copy
                </>
              )}
            </button>
          </div>

          {open && (
            <form
              id="inline-contact-form"
              className="inline-form"
              onSubmit={handleSubmit}
            >
              {status === "sent" ? (
                <div className="form-feedback is-success" role="status">
                  <p>Message sent. Thanks for reaching out — I’ll reply soon.</p>
                  <button
                    type="button"
                    className="text-link"
                    onClick={() => setStatus("idle")}
                  >
                    Send another message <FiArrowUpRight />
                  </button>
                </div>
              ) : (
                <>
                  <div className="form-row">
                    <label htmlFor="contact-name">Name</label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      placeholder="Your name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      disabled={status === "sending"}
                    />
                  </div>
                  <div className="form-row">
                    <label htmlFor="contact-email">Email</label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      placeholder="you@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      disabled={status === "sending"}
                    />
                  </div>
                  <div className="form-row">
                    <label htmlFor="contact-message">Message</label>
                    <textarea
                      id="contact-message"
                      required
                      rows={4}
                      placeholder="Tell me a bit about your project or role..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      disabled={status === "sending"}
                    />
                  </div>

                  {status === "error" && (
                    <p className="form-feedback is-error" role="alert">
                      Something went wrong sending the message. You can reach me
                      directly at {EMAIL}.
                    </p>
                  )}

                  <div className="form-actions">
                    <button
                      type="submit"
                      className="solid-link"
                      disabled={status === "sending"}
                    >
                      {status === "sending" ? "Sending..." : "Send message"}{" "}
                      <FiArrowUpRight />
                    </button>
                  </div>
                </>
              )}
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
