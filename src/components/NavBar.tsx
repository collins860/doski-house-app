"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useMemo, useState } from "react";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/sound", label: "Sound" },
  { href: "/culture", label: "Culture" },
  { href: "/journal", label: "Journal" },
  { href: "/experiences", label: "Experiences" },
  { href: "/drops", label: "Drops" },
] as const;

export function NavBar() {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();
  const [open, setOpen] = useState(false);

  const getNavLinkClassName = (href: string, mobile = false) => {
    const baseClassName = mobile
      ? "rounded-2xl px-4 py-3 text-sm font-semibold ring-1 ring-transparent transition hover:bg-white/5 hover:ring-white/10"
      : "text-sm font-medium transition hover:text-foreground";

    return [
      baseClassName,
      pathname === href ? "text-[color:var(--accent)]" : mobile ? "text-foreground/85" : "text-foreground/70",
    ].join(" ");
  };

  const enter = useMemo(
    () => ({
      initial: { opacity: 0, y: reduceMotion ? 0 : -10 },
      animate: { opacity: 1, y: 0 },
      transition: { duration: 0.7, ease: [0.2, 0.8, 0.2, 1] as const },
    }),
    [reduceMotion],
  );

  return (
    <motion.header
      {...enter}
      className="sticky top-0 z-50 border-b border-white/10 bg-background/70 backdrop-blur-xl"
    >
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-4">
        <Link
          href="/"
          className="group inline-flex items-center gap-3 rounded-full ring-1 ring-white/10 bg-white/5 px-4 py-2 transition hover:bg-white/7"
          aria-label="Doski House home"
        >
          <motion.span
            className="relative grid size-7 place-items-center rounded-full bg-[color:var(--accent)]/15 ring-1 ring-[color:var(--accent)]/30"
            initial={false}
            animate={reduceMotion ? undefined : { scale: [1, 1.03, 1] }}
            transition={
              reduceMotion
                ? undefined
                : { duration: 3, ease: "easeInOut", repeat: Infinity }
            }
          >
            <motion.span
              className="size-2.5 rounded-full bg-[color:var(--accent)] shadow-[0_0_18px_rgba(233,116,62,0.55)]"
              initial={false}
              animate={reduceMotion ? undefined : { y: [-1, 1, -1] }}
              transition={
                reduceMotion
                  ? undefined
                  : { duration: 3, ease: "easeInOut", repeat: Infinity }
              }
            />
          </motion.span>
          <span className="text-sm font-semibold tracking-wide text-foreground/95">
            Doski House
          </span>
        </Link>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary">
          {navLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              aria-current={pathname === l.href ? "page" : undefined}
              className={getNavLinkClassName(l.href)}
            >
              {l.label}
            </Link>
          ))}
          <motion.div
            className="inline-flex items-center justify-center rounded-full bg-[color:var(--accent)] px-5 py-2 text-sm font-semibold text-black transition hover:brightness-110 active:brightness-95"
            initial={false}
            animate={
              reduceMotion
                ? undefined
                : {
                    boxShadow: [
                      "0 0 0 rgba(233,116,62,0)",
                      "0 0 22px rgba(233,116,62,0.28)",
                      "0 0 0 rgba(233,116,62,0)",
                    ],
                  }
            }
            transition={
              reduceMotion
                ? undefined
                : { duration: 2.2, ease: "easeInOut", repeat: Infinity }
            }
          >
            <Link href="/sound" className="inline-flex h-full w-full items-center justify-center">
              Tune In
            </Link>
          </motion.div>
        </nav>

        <button
          type="button"
          className="md:hidden inline-flex items-center justify-center rounded-full ring-1 ring-white/10 bg-white/5 px-4 py-2 text-sm font-semibold text-foreground/90 transition hover:bg-white/7"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="relative block h-4 w-5">
            <span
              className={[
                "absolute left-0 top-0 h-0.5 w-5 rounded-full bg-foreground/80 transition",
                open ? "translate-y-[7px] rotate-45" : "",
              ].join(" ")}
            />
            <span
              className={[
                "absolute left-0 top-[7px] h-0.5 w-5 rounded-full bg-foreground/80 transition",
                open ? "opacity-0" : "",
              ].join(" ")}
            />
            <span
              className={[
                "absolute left-0 bottom-0 h-0.5 w-5 rounded-full bg-foreground/80 transition",
                open ? "translate-y-[-7px] -rotate-45" : "",
              ].join(" ")}
            />
          </span>
        </button>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.35, ease: "easeOut" }}
            className="md:hidden overflow-hidden border-t border-white/10 bg-background/80 backdrop-blur-xl"
          >
            <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-5 py-4">
              {navLinks.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  aria-current={pathname === l.href ? "page" : undefined}
                  className={getNavLinkClassName(l.href, true)}
                >
                  {l.label}
                </Link>
              ))}
              <Link
                href="/sound"
                onClick={() => setOpen(false)}
                className="mt-1 inline-flex items-center justify-center rounded-2xl bg-[color:var(--accent)] px-4 py-3 text-sm font-semibold text-black transition hover:brightness-110 active:brightness-95"
              >
                Tune In
              </Link>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </motion.header>
  );
}
