"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";

const TIERS = [
  {
    name: "Starter",
    price: "$0",
    period: "forever",
    description: "For solo builders trying out an idea.",
    features: [
      "Up to 3 agents",
      "1,000 runs / month",
      "Community support",
      "7-day run history",
    ],
    cta: "Start for free",
    highlighted: false,
  },
  {
    name: "Team",
    price: "$89",
    period: "/ workspace / mo",
    description: "For teams shipping agents to real users.",
    features: [
      "Unlimited agents",
      "50,000 runs / month",
      "Live guardrails & replay",
      "90-day run history",
      "Priority support",
    ],
    cta: "Start 14-day trial",
    highlighted: true,
  },
  {
    name: "Scale",
    price: "Custom",
    period: "billed annually",
    description: "For orgs with compliance and scale needs.",
    features: [
      "Everything in Team",
      "SSO / SAML",
      "Dedicated infrastructure",
      "Full audit logging",
      "Uptime SLA & support desk",
    ],
    cta: "Talk to sales",
    highlighted: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="relative py-24 lg:py-32 border-t border-border">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl"
        >
          <span className="font-mono text-xs text-ember tracking-wide">
            PRICING
          </span>
          <h2 className="mt-4 font-display font-semibold text-3xl sm:text-4xl tracking-tight text-ink-50">
            Priced for how agents actually get used.
          </h2>
          <p className="mt-4 text-muted text-lg leading-relaxed">
            Start free, pay for runs as you grow. No seat tax on people who
            never open the dashboard.
          </p>
        </motion.div>

        <div className="mt-16 grid lg:grid-cols-3 gap-6">
          {TIERS.map((tier, i) => (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: i * 0.1 }}
              className={`relative rounded-2xl p-8 flex flex-col ${
                tier.highlighted
                  ? "border-2 border-ember bg-surface shadow-2xl shadow-ember/10 lg:-translate-y-3"
                  : "border border-border bg-surface/50"
              }`}
            >
              {tier.highlighted && (
                <span className="absolute -top-3 left-8 rounded-full bg-ember-gradient px-3 py-1 text-[11px] font-semibold text-ink">
                  MOST FORGED
                </span>
              )}

              <h3 className="font-display font-semibold text-lg text-ink-50">
                {tier.name}
              </h3>
              <p className="mt-1.5 text-sm text-muted">{tier.description}</p>

              <div className="mt-6 flex items-baseline gap-2">
                <span className="font-display font-semibold text-4xl text-ink-50">
                  {tier.price}
                </span>
                <span className="text-sm text-muted">{tier.period}</span>
              </div>

              <a
                href="#contact"
                className={`mt-7 inline-flex items-center justify-center rounded-md px-5 py-3 text-sm font-semibold transition-all ${
                  tier.highlighted
                    ? "bg-ember-gradient text-ink hover:brightness-110"
                    : "bg-surface-2 text-ink-50 border border-border hover:border-border-hover"
                }`}
              >
                {tier.cta}
              </a>

              <ul className="mt-8 space-y-3.5 border-t border-border pt-8">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5 text-sm text-ink-50/90">
                    <Check className="h-4 w-4 text-ember mt-0.5 shrink-0" strokeWidth={2.5} />
                    {feature}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
