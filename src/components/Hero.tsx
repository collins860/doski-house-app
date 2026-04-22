"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { useRef } from "react";

export function Hero() {
  const reduceMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  // Keep movement premium/subtle: gentle parallax and soft fade.
  const titleY = useTransform(scrollYProgress, [0, 1], [0, reduceMotion ? 0 : -90]);
  const titleOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0.62]);
  const titleBlur = useTransform(scrollYProgress, [0, 1], [0, reduceMotion ? 0 : 1.8]);
  const titleFilter = useTransform(titleBlur, (v) => `blur(${v}px)`);

  const bodyY = useTransform(scrollYProgress, [0, 1], [0, reduceMotion ? 0 : -55]);
  const bodyOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.55]);
  const bodyBlur = useTransform(scrollYProgress, [0, 1], [0, reduceMotion ? 0 : 1.2]);
  const bodyFilter = useTransform(bodyBlur, (v) => `blur(${v}px)`);

  return (
    <section ref={sectionRef} className="relative isolate overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div
          className="absolute inset-0 scale-[1.03] bg-cover bg-center opacity-55 saturate-[0.65] contrast-110 brightness-[0.86] blur-[0.8px]"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=2000&q=80')",
          }}
        />
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,rgba(11,11,11,1)_0%,rgba(11,11,11,0.86)_30%,rgba(11,11,11,0.58)_100%)]" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(1200px_700px_at_18%_32%,rgba(12,88,96,0.16),transparent_58%),radial-gradient(900px_620px_at_82%_28%,rgba(23,65,71,0.14),transparent_65%)]" />
        <div className="pointer-events-none absolute inset-0 backdrop-blur-[1px]" />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />
      </div>

      <div className="mx-auto w-full max-w-6xl px-5 pb-24 pt-20 md:pb-28 md:pt-24">
        <motion.div
          initial={{ opacity: 0, y: reduceMotion ? 0 : 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-4xl"
        >
          <p className="inline-flex items-center gap-2 rounded-full bg-black/40 px-4 py-2 text-xs font-semibold tracking-wide text-foreground/80 ring-1 ring-zinc-800/90 backdrop-blur-sm">
            <span className="size-1.5 rounded-full bg-[color:var(--accent)] shadow-[0_0_16px_rgba(233,116,62,0.55)]" />
            Doski House • culture in motion
          </p>

          <motion.h1
            style={{
              y: titleY,
              opacity: titleOpacity,
              filter: titleFilter,
            }}
            className="mt-8 text-balance text-7xl font-black leading-[0.84] tracking-[-0.06em] text-foreground sm:text-8xl md:text-[9rem]"
          >
            Not a place.
            <span className="relative mt-2 block inline-block">
              <span className="absolute -inset-x-4 -inset-y-3 -z-10 rounded-3xl bg-[color:var(--accent)]/22 blur-2xl" />
              A pulse.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: reduceMotion ? 0 : 0.15, duration: 0.9 }}
            style={{
              y: bodyY,
              opacity: bodyOpacity,
              filter: bodyFilter,
            }}
            className="mt-8 max-w-2xl text-pretty text-base leading-7 text-foreground/75 md:text-lg"
          >
            A living archive of sound, culture, and the people shaping it—captured
            in motion, felt in real time.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: reduceMotion ? 0 : 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: reduceMotion ? 0 : 0.22, duration: 0.7 }}
            className="mt-10 flex flex-col items-start gap-3 sm:flex-row"
          >
            <a
              href="/culture"
              className="inline-flex items-center justify-center self-start rounded-full bg-[color:var(--accent)] px-4 py-3 text-sm font-semibold text-black transition hover:brightness-110 active:brightness-95 sm:px-6"
            >
              Explore the culture
            </a>
            <a
              href="#sound"
              className="inline-flex items-center justify-center self-start rounded-full bg-white/5 px-4 py-3 text-sm font-semibold text-foreground/90 ring-1 ring-white/10 transition hover:bg-white/7 sm:px-6"
            >
              Listen to sessions
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

