"use client";

import { useState, FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, CheckCircle2, Flame } from "lucide-react";

type Mode = "signin" | "signup";

export default function AuthModal({
  open,
  mode,
  onClose,
  onSwitchMode,
}: {
  open: boolean;
  mode: Mode;
  onClose: () => void;
  onSwitchMode: (mode: Mode) => void;
}) {
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    // Placeholder only — wire this up to your auth provider (Clerk, Auth.js, Supabase, etc.)
    setTimeout(() => {
      setSubmitting(false);
      setDone(true);
    }, 800);
  }

  function handleClose() {
    onClose();
    // Reset after the close animation finishes so it doesn't flash on reopen
    setTimeout(() => setDone(false), 200);
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[100] flex items-center justify-center px-4"
        >
          <div
            className="absolute inset-0 bg-ink/80 backdrop-blur-sm"
            onClick={handleClose}
          />

          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="relative w-full max-w-sm rounded-2xl border border-border bg-surface p-7"
          >
            <button
              onClick={handleClose}
              aria-label="Close"
              className="absolute top-5 right-5 text-muted hover:text-ink-50 transition-colors"
            >
              <X className="h-4 w-4" />
            </button>

            {done ? (
              <div className="py-8 flex flex-col items-center text-center">
                <CheckCircle2 className="h-10 w-10 text-ember mb-4" />
                <h3 className="font-display font-semibold text-lg text-ink-50">
                  {mode === "signin" ? "Signed in" : "Account created"}
                </h3>
                <p className="mt-2 text-sm text-muted max-w-[240px]">
                  This is a placeholder — connect a real auth provider to
                  finish wiring this up.
                </p>
                <button
                  onClick={handleClose}
                  className="mt-6 rounded-md bg-surface-2 border border-border px-5 py-2.5 text-sm text-ink-50 hover:border-border-hover transition-colors"
                >
                  Close
                </button>
              </div>
            ) : (
              <>
                <div className="flex items-center gap-2 mb-1">
                  <span className="flex h-7 w-7 items-center justify-center rounded-md bg-surface-2 border border-border">
                    <Flame className="h-3.5 w-3.5 text-ember" />
                  </span>
                  <span className="font-display font-semibold text-sm text-ink-50">
                    FFF Foundation
                  </span>
                </div>

                <h2 className="mt-5 font-display font-semibold text-xl text-ink-50">
                  {mode === "signin" ? "Welcome back" : "Create your account"}
                </h2>
                <p className="mt-1.5 text-sm text-muted">
                  {mode === "signin"
                    ? "Sign in to your workspace."
                    : "Start building on the free plan — no card required."}
                </p>

                <div className="mt-6 flex rounded-md border border-border bg-surface-2 p-1 text-sm">
                  <button
                    onClick={() => onSwitchMode("signin")}
                    className={`flex-1 rounded py-1.5 font-medium transition-colors ${
                      mode === "signin"
                        ? "bg-surface-3 text-ink-50"
                        : "text-muted hover:text-ink-50"
                    }`}
                  >
                    Sign in
                  </button>
                  <button
                    onClick={() => onSwitchMode("signup")}
                    className={`flex-1 rounded py-1.5 font-medium transition-colors ${
                      mode === "signup"
                        ? "bg-surface-3 text-ink-50"
                        : "text-muted hover:text-ink-50"
                    }`}
                  >
                    Sign up
                  </button>
                </div>

                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  {mode === "signup" && (
                    <div>
                      <label
                        htmlFor="auth-name"
                        className="block text-xs font-medium text-muted mb-1.5"
                      >
                        Name
                      </label>
                      <input
                        id="auth-name"
                        required
                        type="text"
                        placeholder="Ada Lovelace"
                        className="w-full rounded-md bg-surface-2 border border-border px-3.5 py-2.5 text-sm text-ink-50 placeholder:text-muted/60 focus:border-ember/60 outline-none transition-colors"
                      />
                    </div>
                  )}
                  <div>
                    <label
                      htmlFor="auth-email"
                      className="block text-xs font-medium text-muted mb-1.5"
                    >
                      Email
                    </label>
                    <input
                      id="auth-email"
                      required
                      type="email"
                      placeholder="you@company.com"
                      className="w-full rounded-md bg-surface-2 border border-border px-3.5 py-2.5 text-sm text-ink-50 placeholder:text-muted/60 focus:border-ember/60 outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="auth-password"
                      className="block text-xs font-medium text-muted mb-1.5"
                    >
                      Password
                    </label>
                    <input
                      id="auth-password"
                      required
                      type="password"
                      placeholder="••••••••"
                      minLength={8}
                      className="w-full rounded-md bg-surface-2 border border-border px-3.5 py-2.5 text-sm text-ink-50 placeholder:text-muted/60 focus:border-ember/60 outline-none transition-colors"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full inline-flex items-center justify-center rounded-md bg-ember-gradient text-ink font-semibold px-5 py-3 text-sm hover:brightness-110 transition-all disabled:opacity-60"
                  >
                    {submitting
                      ? "Please wait…"
                      : mode === "signin"
                      ? "Sign in"
                      : "Create account"}
                  </button>
                </form>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
