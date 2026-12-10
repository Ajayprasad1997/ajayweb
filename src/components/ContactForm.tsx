"use client";
import { useState, type FormEvent } from "react";
import { site } from "@/data/site";
export default function ContactForm() {
  const [sent, setSent] = useState(false);
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name"));
    const email = String(data.get("email"));
    const subject = String(data.get("subject"));
    const service = String(data.get("service"));
    const message = String(data.get("message"));
    const body = `Name: ${name}%0AEmail: ${email}%0AService: ${service}%0A%0A${message}`;
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${body}`;
    setSent(true);
  }
  return (
    <form onSubmit={submit} className="soft-card grid gap-5 p-6 sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="text-sm font-semibold text-slate-700">
          Full name
          <input
            required
            name="name"
            placeholder="Your name"
            className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 font-normal outline-none focus:border-blue-400"
          />
        </label>
        <label className="text-sm font-semibold text-slate-700">
          Email address
          <input
            required
            type="email"
            name="email"
            placeholder="you@example.com"
            className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 font-normal outline-none focus:border-blue-400"
          />
        </label>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="text-sm font-semibold text-slate-700">
          Subject
          <input
            required
            name="subject"
            placeholder="Project enquiry"
            className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 font-normal outline-none focus:border-blue-400"
          />
        </label>
        <label className="text-sm font-semibold text-slate-700">
          Service required
          <select
            name="service"
            className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 font-normal outline-none focus:border-blue-400"
          >
            <option>Website Design</option>
            <option>WordPress Development</option>
            <option>eCommerce Development</option>
            <option>Custom Web Application</option>
            <option>AI Automation / API</option>
            <option>Other</option>
          </select>
        </label>
      </div>
      <label className="text-sm font-semibold text-slate-700">
        Your message
        <textarea
          required
          name="message"
          rows={5}
          placeholder="Tell me a little about your project..."
          className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 font-normal outline-none focus:border-blue-400"
        />
      </label>
      <button className="btn-primary w-fit" type="submit">
        Send Enquiry <span aria-hidden>↗</span>
      </button>
      {sent && (
        <p role="status" className="text-sm text-emerald-700">
          Your email app should open with your enquiry. If it does not, email{" "}
          {site.email} directly.
        </p>
      )}
      <p className="text-xs leading-5 text-slate-400">
        This starter form uses your devices email app. Connect a backend or
        email service for direct website submissions.
      </p>
    </form>
  );
}
