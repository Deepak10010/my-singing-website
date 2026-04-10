"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // Placeholder — connect to Formspree, Server Action, etc.
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="rounded-xl bg-surface-800 p-8 text-center">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="currentColor"
          className="mx-auto mb-4 h-12 w-12 text-success"
        >
          <path
            fillRule="evenodd"
            d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12Zm13.36-1.814a.75.75 0 1 0-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 0 0-1.06 1.06l2.25 2.25a.75.75 0 0 0 1.14-.094l3.75-5.25Z"
            clipRule="evenodd"
          />
        </svg>
        <h3 className="font-display text-xl font-bold text-cream-50">
          Message Sent!
        </h3>
        <p className="mt-2 text-cream-200">
          Thank you for reaching out. I&apos;ll get back to you soon.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label htmlFor="name" className="mb-2 block text-sm font-medium text-cream-100">
          Name
        </label>
        <input
          type="text"
          id="name"
          name="name"
          required
          className="w-full rounded-lg border border-surface-600 bg-surface-800 px-4 py-3 text-cream-50 placeholder-cream-200/40 transition-colors focus:border-gold-500 focus:outline-none focus:ring-1 focus:ring-gold-500"
          placeholder="Your name"
        />
      </div>
      <div>
        <label htmlFor="email" className="mb-2 block text-sm font-medium text-cream-100">
          Email
        </label>
        <input
          type="email"
          id="email"
          name="email"
          required
          className="w-full rounded-lg border border-surface-600 bg-surface-800 px-4 py-3 text-cream-50 placeholder-cream-200/40 transition-colors focus:border-gold-500 focus:outline-none focus:ring-1 focus:ring-gold-500"
          placeholder="you@example.com"
        />
      </div>
      <div>
        <label htmlFor="subject" className="mb-2 block text-sm font-medium text-cream-100">
          Subject
        </label>
        <select
          id="subject"
          name="subject"
          className="w-full rounded-lg border border-surface-600 bg-surface-800 px-4 py-3 text-cream-50 transition-colors focus:border-gold-500 focus:outline-none focus:ring-1 focus:ring-gold-500"
        >
          <option value="general">General Inquiry</option>
          <option value="booking">Booking / Performance</option>
          <option value="classes">Classes & Workshops</option>
          <option value="press">Press / Media</option>
          <option value="collaboration">Collaboration</option>
        </select>
      </div>
      <div>
        <label htmlFor="message" className="mb-2 block text-sm font-medium text-cream-100">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          className="w-full rounded-lg border border-surface-600 bg-surface-800 px-4 py-3 text-cream-50 placeholder-cream-200/40 transition-colors focus:border-gold-500 focus:outline-none focus:ring-1 focus:ring-gold-500"
          placeholder="Tell me what's on your mind..."
        />
      </div>
      <Button type="submit">Send Message</Button>
    </form>
  );
}
