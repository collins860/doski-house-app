"use client";

import { Hero } from "@/components/Hero";
import { NavBar } from "@/components/NavBar";
import { motion, useReducedMotion } from "framer-motion";
import { useState } from "react";

const collectiveFaces = [
  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=240&q=80",
  "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=240&q=80",
  "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=240&q=80",
  "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=240&q=80",
  "https://images.unsplash.com/photo-1552058544-f2b08422138a?auto=format&fit=crop&w=240&q=80",
  "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=240&q=80",
  "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=240&q=80",
];

type DimensionPanel = {
  id: "culture" | "sound" | "journal" | "drops" | "experiences";
  label: string;
  title: string;
  description: string;
  cta: string;
  backgroundImage: string;
};

const dimensionPanels: DimensionPanel[] = [
  {
    id: "culture",
    label: "CULTURE",
    title: "Moments beyond sound.",
    description:
      "Stories and scenes that live between records, rooms, and people.",
    cta: "Enter culture",
    backgroundImage:
      "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=1800&q=80",
  },
  {
    id: "sound",
    label: "SOUND",
    title: "Sessions from the underground.",
    description:
      "Live cuts, experiments, and sonic expressions shaped in real time.",
    cta: "Listen now",
    backgroundImage:
      "https://images.unsplash.com/photo-1511379938547-c1f69419868d?auto=format&fit=crop&w=1800&q=80",
  },
  {
    id: "journal",
    label: "JOURNAL",
    title: "Editorial notes from inside the movement.",
    description:
      "Reflections, process logs, and context from the people building it.",
    cta: "Read journal",
    backgroundImage:
      "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1800&q=80",
  },
  {
    id: "drops",
    label: "DROPS",
    title: "Limited objects. Permanent energy.",
    description: "Releases, capsules, and artifacts from the archive.",
    cta: "View drops",
    backgroundImage:
      "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1800&q=80",
  },
  {
    id: "experiences",
    label: "EXPERIENCES",
    title: "Live, intimate, unrepeatable.",
    description:
      "Pop-ups, listening rooms, film nights, and in-between gatherings.",
    cta: "Apply now",
    backgroundImage:
      "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=2000&q=80",
  },
];

export default function Home() {
  const reduceMotion = useReducedMotion();
  const ease = [0.22, 1, 0.36, 1] as const;
  const [activePanel, setActivePanel] = useState<DimensionPanel["id"]>("culture");

  return (
    <div className="flex min-h-full flex-col">
      <NavBar />
      <main className="flex-1">
        <Hero />

        <section id="sound" className="mx-auto w-full max-w-6xl px-5 pb-6 pt-4">
          <motion.div
            initial={{ opacity: 0, y: reduceMotion ? 0 : 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 1, ease }}
            className="flex items-end justify-between gap-6"
          >
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-[0.24em] text-foreground/50">
                DIMENSIONS
              </p>
              <h2 className="mt-3 text-balance text-3xl font-bold tracking-[-0.04em] text-foreground sm:text-5xl">
                An evolving archive in three dimensions.
              </h2>
            </div>
          </motion.div>
        </section>

        <section className="mx-auto w-full max-w-6xl px-5 pb-24 pt-2">
          <div className="hidden h-[560px] w-full gap-2 overflow-hidden rounded-[32px] lg:flex">
            {dimensionPanels.map((panel, idx) => {
              const isActive = activePanel === panel.id;

              return (
                <motion.a
                  key={panel.id}
                  href={`#${panel.id}`}
                  onMouseEnter={() => setActivePanel(panel.id)}
                  onFocus={() => setActivePanel(panel.id)}
                  initial={{ opacity: 0, y: reduceMotion ? 0 : 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.9,
                    ease,
                    delay: reduceMotion ? 0 : idx * 0.06,
                  }}
                  animate={{ flexGrow: isActive ? 2.5 : 1 }}
                  className="group relative min-w-0 basis-0 overflow-hidden rounded-[28px]"
                  style={{ transition: "flex-grow 700ms ease-in-out" }}
                >
                  <div
                    className="absolute inset-0 bg-cover bg-center brightness-75 contrast-110 saturate-100 transition duration-500 group-hover:scale-105 group-hover:brightness-100"
                    style={{
                      backgroundImage: `linear-gradient(to top, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.78) 30%, transparent 60%), url('${panel.backgroundImage}')`,
                    }}
                  />

                  <div className="absolute inset-0 bg-black/8 transition duration-500 group-hover:bg-black/0" />

                  {!isActive ? (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="origin-center rotate-[-90deg] text-xs font-bold tracking-[0.3em] text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]">
                        {panel.label}
                      </span>
                    </div>
                  ) : null}

                  <motion.div
                    initial={false}
                    animate={{
                      opacity: isActive ? 1 : 0,
                      y: isActive ? 0 : 14,
                    }}
                    transition={{ duration: 0.45, ease: "easeOut" }}
                    className="absolute inset-x-0 bottom-0 p-10"
                  >
                    <p className="text-[11px] font-bold tracking-[0.26em] text-white/90 drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]">
                      {panel.label}
                    </p>
                    <h3 className="mt-2 text-3xl font-black tracking-tighter text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)] md:text-4xl">
                      {panel.title}
                    </h3>
                    <p className="mt-3 max-w-sm text-xs leading-5 text-zinc-200 drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]">
                      {panel.description}
                    </p>
                    <span className="mt-5 inline-flex rounded-full bg-white px-4 py-1.5 text-xs font-semibold text-black">
                      {panel.cta}
                    </span>
                  </motion.div>
                </motion.a>
              );
            })}
          </div>

          <div className="grid w-full gap-5 lg:hidden">
            {dimensionPanels.map((panel, idx) => (
              <motion.a
                key={panel.id}
                href={`#${panel.id}`}
                initial={{ opacity: 0, y: reduceMotion ? 0 : 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.75,
                  ease,
                  delay: reduceMotion ? 0 : idx * 0.05,
                }}
                className="group relative min-h-[280px] overflow-hidden rounded-2xl"
              >
                <div
                  className="absolute inset-0 bg-cover bg-center brightness-75 contrast-110 saturate-100 transition duration-500 group-hover:scale-105 group-hover:brightness-100"
                  style={{
                    backgroundImage: `linear-gradient(to top, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.78) 30%, transparent 60%), url('${panel.backgroundImage}')`,
                  }}
                />
                <div className="absolute inset-0 bg-black/8 transition duration-500 group-hover:bg-black/0" />
                <div className="relative flex h-full flex-col p-10">
                  <span className="self-start rounded-full bg-black/45 px-3 py-1 text-[10px] font-bold tracking-[0.22em] text-white ring-1 ring-white/10">
                    {panel.label}
                  </span>
                  <div className="mt-auto">
                    <h3 className="text-3xl font-extrabold tracking-tighter text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]">
                      {panel.title}
                    </h3>
                    <p className="mt-3 text-xs leading-5 text-zinc-200 drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]">
                      {panel.description}
                    </p>
                    <span className="mt-5 inline-flex rounded-full bg-white px-4 py-1.5 text-xs font-semibold text-black">
                      {panel.cta}
                    </span>
                  </div>
                </div>
              </motion.a>
            ))}
          </div>
        </section>

        <section className="mx-auto w-full max-w-6xl px-5 pb-28">
          <motion.div
            initial={{ opacity: 0, y: reduceMotion ? 0 : 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.95, ease }}
            className="rounded-3xl bg-zinc-950/75 px-6 py-10 ring-1 ring-zinc-800/80 md:px-10"
          >
            <p className="text-center text-xs font-semibold tracking-[0.22em] text-foreground/55">
              THE COLLECTIVE
            </p>
            <div className="mx-auto mt-6 flex max-w-3xl flex-wrap items-center justify-center gap-3 md:gap-4">
              {collectiveFaces.map((face, idx) => (
                <motion.div
                  key={face}
                  initial={{ opacity: 0, y: reduceMotion ? 0 : 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.65,
                    ease,
                    delay: reduceMotion ? 0 : idx * 0.04,
                  }}
                  className="group relative size-14 overflow-hidden rounded-full ring-1 ring-zinc-700/90 md:size-16"
                >
                  <div
                    className="absolute inset-0 bg-cover bg-center grayscale transition duration-500 group-hover:scale-110"
                    style={{ backgroundImage: `url('${face}')` }}
                  />
                </motion.div>
              ))}
            </div>
          </motion.div>
        </section>
      </main>
    </div>
  );
}
