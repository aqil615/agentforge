"use client";

import { motion } from "framer-motion";
import {
  Workflow,
  Wrench,
  ShieldCheck,
  History,
  GitBranch,
  Users,
} from "lucide-react";

const FEATURES = [
  {
    icon: Workflow,
    title: "Visual agent builder",
    description:
      "Wire up planning, memory, and tools on a canvas instead of hand-rolling orchestration code for every agent.",
  },
  {
    icon: Wrench,
    title: "Tool calling that doesn't break",
    description:
      "Typed tool schemas with automatic retries and fallback chains, so a flaky API doesn't take down a whole run.",
  },
  {
    icon: ShieldCheck,
    title: "Live guardrails",
    description:
      "Set boundaries on spend, actions, and scope. Agents pause and ask before they cross a line you've drawn.",
  },
  {
    icon: History,
    title: "Full run replay",
    description:
      "Every decision, tool call, and token is logged and replayable step by step, so debugging isn't guesswork.",
  },
  {
    icon: GitBranch,
    title: "Version & rollback",
    description:
      "Ship agent changes like code, with diffs between versions and an instant rollback if something regresses.",
  },
  {
    icon: Users,
    title: "Shared workspaces",
    description:
      "A shared agent library, role-based access, and a full audit trail — built for teams, not solo scripts.",
  },
];

export default function Features() {
  return (
    <section id="features" className="relative py-24 lg:py-32 border-t border-border">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl"
        >
          <span className="font-mono text-xs text-ember tracking-wide">
            THE WORKBENCH
          </span>
          <h2 className="mt-4 font-display font-semibold text-3xl sm:text-4xl tracking-tight text-ink-50">
            Everything an agent needs to survive production.
          </h2>
          <p className="mt-4 text-muted text-lg leading-relaxed">
            Prototypes are easy. What breaks in production is state, retries,
            and trust — FFF Foundation handles all three by default.
          </p>
        </motion.div>

        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {FEATURES.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: (i % 3) * 0.08 }}
              className="group relative rounded-xl border border-border bg-surface/50 p-6 hover:border-ember/40 hover:bg-surface transition-colors duration-300"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-surface-2 border border-border group-hover:border-ember/50 group-hover:bg-ember/10 transition-colors">
                <feature.icon className="h-4.5 w-4.5 text-ember" strokeWidth={2} />
              </div>
              <h3 className="mt-5 font-display font-semibold text-[17px] text-ink-50">
                {feature.title}
              </h3>
              <p className="mt-2.5 text-[14.5px] text-muted leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
