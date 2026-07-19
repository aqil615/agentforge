"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";

const FAQS = [
  {
    q: "What exactly is FFF Foundation?",
    a: "FFF Foundation is a runtime and toolkit for building AI agents that take real actions — calling tools, writing to systems, and completing multi-step tasks — instead of just answering questions in a chat window.",
  },
  {
    q: "Which AI models can I use?",
    a: "Any model with a chat completions API. Point an agent at Claude, GPT, Gemini, or a self-hosted fine-tune, and swap the model later without rewiring your tools or guardrails.",
  },
  {
    q: "How do guardrails actually work?",
    a: "You set limits on spend, which tools an agent can call, and how far it can act without approval. When an agent nears a limit, it pauses and asks a human instead of guessing.",
  },
  {
    q: "Can I self-host FFF Foundation?",
    a: "Yes. The Scale plan includes a self-hosted deployment option with your own infrastructure, so agent runs and data never leave your environment.",
  },
  {
    q: "What happens if I go over my run limit?",
    a: "We'll notify you before you hit the ceiling. On Team and Scale, extra runs bill at a flat per-run rate instead of hard-stopping your agents mid-task.",
  },
  {
    q: "Is there a free trial for the Team plan?",
    a: "Every workspace gets a 14-day Team trial with full access to guardrails, replay, and unlimited agents — no card required to start.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="relative py-24 lg:py-32 border-t border-border">
      <div className="mx-auto max-w-4xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-xl mx-auto"
        >
          <span className="font-mono text-xs text-ember tracking-wide">
            FAQ
          </span>
          <h2 className="mt-4 font-display font-semibold text-3xl sm:text-4xl tracking-tight text-ink-50">
            Questions worth answering upfront.
          </h2>
        </motion.div>

        <div className="mt-14 divide-y divide-border border-t border-b border-border">
          {FAQS.map((item, i) => {
            const isOpen = openIndex === i;
            return (
              <div key={item.q}>
                <button
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  className="w-full flex items-center justify-between gap-4 py-6 text-left group"
                  aria-expanded={isOpen}
                >
                  <span className="font-display font-medium text-[16px] sm:text-[17px] text-ink-50 group-hover:text-ember-hot transition-colors">
                    {item.q}
                  </span>
                  <span className="shrink-0 flex h-7 w-7 items-center justify-center rounded-full border border-border">
                    <motion.span
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ duration: 0.25 }}
                    >
                      <Plus className="h-3.5 w-3.5 text-muted" />
                    </motion.span>
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <p className="pb-6 text-[15px] text-muted leading-relaxed max-w-2xl">
                        {item.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
