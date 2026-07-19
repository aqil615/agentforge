"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Flame } from "lucide-react";
import AuthModal from "@/components/AuthModal";

const NAV_LINKS = [
  { label: "Features", href: "#features" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState<"signin" | "signup">("signin");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function openAuth(mode: "signin" | "signup") {
    setAuthMode(mode);
    setAuthOpen(true);
    setOpen(false);
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-ink/85 backdrop-blur-md border-b border-border"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8 flex items-center justify-between h-16">
        <a href="#" className="flex items-center gap-2 group">
          <span className="relative flex h-8 w-8 items-center justify-center rounded-md bg-surface-2 border border-border group-hover:border-ember/50 transition-colors">
            <Flame className="h-4 w-4 text-ember" strokeWidth={2.25} />
          </span>
          <span className="font-display font-semibold text-[15px] tracking-tight text-ink-50">
            FFF <span className="text-ember">Foundation</span>
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-muted hover:text-ink-50 transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <button
            onClick={() => openAuth("signin")}
            className="text-sm text-muted hover:text-ink-50 transition-colors px-3 py-2"
          >
            Sign in
          </button>
          <button
            onClick={() => openAuth("signup")}
            className="text-sm font-medium bg-ink-50 text-ink px-4 py-2 rounded-md hover:bg-ember-hot transition-colors"
          >
            Sign up
          </button>
        </div>

        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-ink-50 p-2"
          aria-label="Toggle menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="md:hidden overflow-hidden bg-ink border-b border-border"
          >
            <div className="px-6 py-4 flex flex-col gap-4">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="text-sm text-muted hover:text-ink-50 transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <div className="flex gap-3 mt-2">
                <button
                  onClick={() => openAuth("signin")}
                  className="flex-1 text-sm text-muted border border-border rounded-md py-2.5"
                >
                  Sign in
                </button>
                <button
                  onClick={() => openAuth("signup")}
                  className="flex-1 text-sm font-medium bg-ink-50 text-ink rounded-md py-2.5"
                >
                  Sign up
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AuthModal
        open={authOpen}
        mode={authMode}
        onClose={() => setAuthOpen(false)}
        onSwitchMode={setAuthMode}
      />
    </header>
  );
}
