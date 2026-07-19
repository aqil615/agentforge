"use client";

import { motion } from "framer-motion";
import { ArrowRight, PlayCircle } from "lucide-react";

const STAGES = [
  { label: "Trigger", detail: "Event or schedule fires" },
  { label: "Plan", detail: "Agent drafts a task graph" },
  { label: "Act", detail: "Tools execute in sandbox" },
  { label: "Verify", detail: "Guardrails check the result" },
  { label: "Ship", detail: "Output delivered to system" },
];

const STATS = [
  { value: "12,400+", label: "agents in production" },
  { value: "99.98%", label: "runtime uptime" },
  { value: "40ms", label: "avg. tool-call latency" },
];

export default function Hero() {
  return (
    <section className="relative pt-40 pb-24 lg:pt-48 lg:pb-32 bg-forge-radial">
      <div className="mx-auto max-w-7xl px-6 lg:px-8 grid lg:grid-cols-[1.05fr_0.95fr] gap-16 items-center">
        {/* Left: copy */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/60 px-3 py-1 text-xs font-mono text-muted mb-6"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-ember animate-flicker" />
            FORGE · FUND · FLOURISH
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display font-semibold text-4xl sm:text-5xl lg:text-[3.4rem] leading-[1.08] tracking-tight text-ink-50"
          >
            Forge agents that
            <br />
            <span className="text-gradient">finish the job.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-6 text-lg text-muted max-w-xl leading-relaxed"
          >
            FFF Foundation gives early founders the runtime, tools, and
            guardrails to ship autonomous AI agents into production —
            without duct-taping five different frameworks together.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-9 flex flex-col sm:flex-row gap-4"
          >
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-ember-gradient text-ink font-semibold px-6 py-3.5 text-sm hover:brightness-110 transition-all shadow-lg shadow-ember/10 animate-pulse-glow"
            >
              Join the waitlist
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#features"
              className="inline-flex items-center justify-center gap-2 rounded-md border border-border bg-surface/60 text-ink-50 font-medium px-6 py-3.5 text-sm hover:border-border-hover hover:bg-surface-2 transition-colors"
            >
              <PlayCircle className="h-4 w-4 text-muted" />
              Watch a 90-second demo
            </a>
          </motion.div>

          <motion.dl
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="mt-14 grid grid-cols-3 gap-6 max-w-lg"
          >
            {STATS.map((stat) => (
              <div key={stat.label}>
                <dt className="sr-only">{stat.label}</dt>
                <dd className="font-display font-tabular text-2xl sm:text-3xl text-ink-50">
                  {stat.value}
                </dd>
                <dd className="text-xs text-muted mt-1 leading-snug">
                  {stat.label}
                </dd>
              </div>
            ))}
          </motion.dl>
        </div>

        {/* Right: signature forge pipeline visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="relative mx-auto w-full max-w-md"
        >
          <div className="relative rounded-2xl border border-border bg-surface/70 backdrop-blur-sm p-6 sm:p-8">
            <div className="flex items-center justify-between mb-6">
              <span className="font-mono text-[11px] text-muted tracking-wide">
                RUN #A7F3—LIVE
              </span>
              <span className="flex items-center gap-1.5 font-mono text-[11px] text-steel">
                <span className="h-1.5 w-1.5 rounded-full bg-steel animate-flicker" />
                processing
              </span>
            </div>

            <svg
              viewBox="0 0 320 420"
              className="w-full h-auto"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <linearGradient id="pipeGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#FF7A3D" />
                  <stop offset="100%" stopColor="#FFC178" />
                </linearGradient>
              </defs>

              {/* base connecting line */}
              <line
                x1="40"
                y1="40"
                x2="40"
                y2="380"
                stroke="#26282D"
                strokeWidth="2"
              />
              {/* animated traveling glow */}
              <line
                x1="40"
                y1="40"
                x2="40"
                y2="380"
                stroke="url(#pipeGrad)"
                strokeWidth="2"
                strokeDasharray="16 984"
                className="animate-spark-travel"
                strokeLinecap="round"
              />

              {STAGES.map((stage, i) => {
                const y = 40 + i * 85;
                return (
                  <g key={stage.label}>
                    <circle
                      cx="40"
                      cy={y}
                      r="7"
                      fill="#131417"
                      stroke={i === 2 ? "#FF7A3D" : "#35383F"}
                      strokeWidth="2"
                    />
                    <circle cx="40" cy={y} r="2.5" fill={i === 2 ? "#FF7A3D" : "#6b6d73"} />
                    <text
                      x="64"
                      y={y - 6}
                      className="font-display"
                      fontSize="14"
                      fontWeight="600"
                      fill="#F5F3EF"
                    >
                      {stage.label}
                    </text>
                    <text
                      x="64"
                      y={y + 14}
                      className="font-mono"
                      fontSize="11"
                      fill="#9A9CA3"
                    >
                      {stage.detail}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* ambient floating glow */}
          <div className="absolute -z-10 top-1/4 -right-10 h-56 w-56 rounded-full bg-ember/20 blur-[80px] animate-float" />
        </motion.div>
      </div>
    </section>
  );
}
