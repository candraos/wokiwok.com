"use client";

import { useState } from "react";

export default function ContactForm({ email }) {
  const [formData, setFormData] = useState({
    name: "",
    senderEmail: "",
    subject: "",
    message: "",
  });

  function updateField(event) {
    const { name, value } = event.target;
    setFormData((current) => ({
      ...current,
      [name]: value,
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    const subject =
      formData.subject || `Website enquiry from ${formData.name || "Guest"}`;
    const body = [
      `Name: ${formData.name || "-"}`,
      `Email: ${formData.senderEmail || "-"}`,
      "",
      formData.message || "",
    ].join("\n");

    window.location.href = `mailto:${email}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-[2rem] border border-ink/10 bg-white/[0.85] p-6 shadow-soft backdrop-blur sm:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="flex flex-col gap-2 text-sm font-medium text-ink">
          Name
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={updateField}
            placeholder="Your name"
            className="rounded-full border border-ink/10 bg-paper/70 px-5 py-3 text-base text-ink outline-none transition focus:border-gold"
            required
          />
        </label>
        <label className="flex flex-col gap-2 text-sm font-medium text-ink">
          Email
          <input
            type="email"
            name="senderEmail"
            value={formData.senderEmail}
            onChange={updateField}
            placeholder="you@example.com"
            className="rounded-full border border-ink/10 bg-paper/70 px-5 py-3 text-base text-ink outline-none transition focus:border-gold"
            required
          />
        </label>
      </div>
      <label className="mt-5 flex flex-col gap-2 text-sm font-medium text-ink">
        Subject
        <input
          type="text"
          name="subject"
          value={formData.subject}
          onChange={updateField}
          placeholder="How can we help?"
          className="rounded-full border border-ink/10 bg-paper/70 px-5 py-3 text-base text-ink outline-none transition focus:border-gold"
        />
      </label>
      <label className="mt-5 flex flex-col gap-2 text-sm font-medium text-ink">
        Message
        <textarea
          name="message"
          value={formData.message}
          onChange={updateField}
          rows={5}
          placeholder="Tell us what you need"
          className="rounded-[1.5rem] border border-ink/10 bg-paper/70 px-5 py-4 text-base text-ink outline-none transition focus:border-gold"
        />
      </label>
      <button
        type="submit"
        className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-ember px-6 py-3 text-sm font-semibold uppercase tracking-[0.2em] text-paper transition hover:bg-ink"
      >
        Send via email
      </button>
    </form>
  );
}

