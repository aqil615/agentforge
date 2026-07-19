"use client";

import { useState, FormEvent } from "react";
import { motion } from "framer-motion";
import { Mail, MapPin, CheckCircle2 } from "lucide-react";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSending(true);
    // Replace with your form endpoint or API route.
    setTimeout(() => {
      setSending(false);
      setSubmitted(true);
    }, 900);
  }

  return (
    <section id="contact" className="relative py-24 lg:py-32 border-t border-border">
      <div className="mx-auto max-w-7xl px-6 lg:px-8 grid lg:grid-cols-[0.85fr_1.15fr] gap-16">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
        >
          <span className="font-mono text-xs text-ember tracking-wide">
            CONTACT
          </span>
          <h2 className="mt-4 font-display font-semibold text-3xl sm:text-4xl tracking-tight text-ink-50">
            Let's talk about what you're building.
          </h2>
          <p className="mt-4 text-muted text-lg leading-relaxed">
            Questions about a migration, a Scale plan, or whether an agent can
            actually do the thing you have in mind — send it over.
          </p>

          <div className="mt-10 space-y-5">
            <a
              href="mailto:hello@fffoundation.tech"
              className="flex items-center gap-3 text-sm text-ink-50 hover:text-ember-hot transition-colors"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-surface-2 border border-border">
                <Mail className="h-4 w-4 text-ember" />
              </span>
              hello@fffoundation.tech
            </a>
            <div className="flex items-center gap-3 text-sm text-muted">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-surface-2 border border-border">
                <MapPin className="h-4 w-4 text-ember" />
              </span>
              San Francisco, CA · Remote-first team
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="rounded-2xl border border-border bg-surface/50 p-6 sm:p-8"
        >
          {submitted ? (
            <div className="h-full min-h-[320px] flex flex-col items-center justify-center text-center py-10">
              <CheckCircle2 className="h-10 w-10 text-ember mb-4" />
              <h3 className="font-display font-semibold text-lg text-ink-50">
                Message sent
              </h3>
              <p className="mt-2 text-sm text-muted max-w-xs">
                We reply to most messages within one business day.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="grid sm:grid-cols-2 gap-5">
              <div className="sm:col-span-1">
                <label htmlFor="name" className="block text-xs font-medium text-muted mb-2">
                  Name
                </label>
                <input
                  id="name"
                  required
                  type="text"
                  placeholder="Ada Lovelace"
                  className="w-full rounded-md bg-surface-2 border border-border px-4 py-2.5 text-sm text-ink-50 placeholder:text-muted/60 focus:border-ember/60 outline-none transition-colors"
                />
              </div>
              <div className="sm:col-span-1">
                <label htmlFor="email" className="block text-xs font-medium text-muted mb-2">
                  Work email
                </label>
                <input
                  id="email"
                  required
                  type="email"
                  placeholder="ada@company.com"
                  className="w-full rounded-md bg-surface-2 border border-border px-4 py-2.5 text-sm text-ink-50 placeholder:text-muted/60 focus:border-ember/60 outline-none transition-colors"
                />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="company" className="block text-xs font-medium text-muted mb-2">
                  Company
                </label>
                <input
                  id="company"
                  type="text"
                  placeholder="Company name"
                  className="w-full rounded-md bg-surface-2 border border-border px-4 py-2.5 text-sm text-ink-50 placeholder:text-muted/60 focus:border-ember/60 outline-none transition-colors"
                />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="message" className="block text-xs font-medium text-muted mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  required
                  rows={4}
                  placeholder="What are you looking to build?"
                  className="w-full rounded-md bg-surface-2 border border-border px-4 py-2.5 text-sm text-ink-50 placeholder:text-muted/60 focus:border-ember/60 outline-none transition-colors resize-none"
                />
              </div>
              <div className="sm:col-span-2">
                <button
                  type="submit"
                  disabled={sending}
                  className="w-full sm:w-auto inline-flex items-center justify-center rounded-md bg-ember-gradient text-ink font-semibold px-6 py-3 text-sm hover:brightness-110 transition-all disabled:opacity-60"
                >
                  {sending ? "Sending…" : "Send message"}
                </button>
              </div>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}
