"use client";

import { Hero } from "@/components/Hero";
import { NavBar } from "@/components/NavBar";
import { motion, useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef, useState } from "react";

type DimensionPanel = {
  id: "culture" | "sound" | "journal" | "drops" | "experiences";
  href: string;
  label: string;
  title: string;
  description: string;
  cta: string;
  backgroundImage: string;
};

const dimensionPanels: DimensionPanel[] = [
  {
    id: "culture",
    href: "/culture",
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
    href: "/sound",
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
    href: "/journal",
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
    href: "/drops",
    label: "DROPS",
    title: "Limited objects. Permanent energy.",
    description: "Releases, capsules, and artifacts from the archive.",
    cta: "View drops",
    backgroundImage:
      "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1800&q=80",
  },
  {
    id: "experiences",
    href: "/experiences",
    label: "EXPERIENCES",
    title: "Live, intimate, unrepeatable.",
    description:
      "Pop-ups, listening rooms, film nights, and in-between gatherings.",
    cta: "Apply now",
    backgroundImage:
      "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=2000&q=80",
  },
];

const journalStories = [
  {
    title: "Inside the Room: Capturing Heat on Tape",
    excerpt:
      "A short dispatch from the latest session where texture, silence, and pressure shaped every take.",
    image:
      "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1400&q=80",
  },
  {
    title: "Designing Night Session with Light and Sound",
    excerpt:
      "How we build immersive atmospheres that carry the music long after the speakers cut.",
    image:
      "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=1400&q=80",
  },
  {
    title: "The Drop Process: From Sketch to Object",
    excerpt:
      "Materials, moodboards, and the studio rituals behind each limited release.",
    image:
      "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=1400&q=80",
  },
];

function DoskiPremiumSection() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const lines = gsap.utils.toArray<HTMLElement>(
        "#doski-premium-section .doski-premium-section__line",
      );
      const offsets = [-20, 26, -12];
      const verticalOffsets = [-8, 0, 8];

      lines.forEach((line, index) => {
        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: node,
            start: "top bottom",
            end: "bottom top",
            scrub: 1,
          },
        });

        timeline.fromTo(
          line,
          {
            xPercent: offsets[index],
            yPercent: verticalOffsets[index],
            scale: 0.9,
            opacity: 0.2,
            letterSpacing: "0.2em",
          },
          {
            xPercent: 0,
            yPercent: 0,
            scale: 1.1,
            opacity: 1,
            letterSpacing: "-0.02em",
            ease: "none",
            duration: 0.5,
          },
        );

        timeline.to(line, {
          xPercent: offsets[index] * -1,
          yPercent: verticalOffsets[index] * -1,
          scale: 0.9,
          opacity: 0.2,
          letterSpacing: "0.2em",
          ease: "none",
          duration: 0.5,
        });
      });
    }, node);

    return () => ctx.revert();
  }, []);

  const lines = [
    "DOSKI HOUSE IS A LIVING",
    "ARCHIVE OF SOUND, CULTURE,",
    "AND THE PEOPLE SHAPING IT.",
  ];

  return (
    <section ref={sectionRef} id="doski-premium-section">
      <div className="doski-premium-section__stage">
        {lines.map((line, index) => (
          <div key={line} className="doski-premium-section__mask">
            <p
              className={`doski-premium-section__line doski-premium-section__line--${index + 1}`}
            >
              {line}
            </p>
          </div>
        ))}
      </div>

      <style jsx>{`
        #doski-premium-section {
          background: #000000;
          min-height: 100vh;
          padding: 0 1.25rem;
          position: relative;
          overflow: hidden;
        }

        #doski-premium-section .doski-premium-section__stage {
          min-height: 100vh;
          width: 100%;
          margin: 0 auto;
          max-width: 92rem;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          text-align: center;
        }

        #doski-premium-section .doski-premium-section__mask {
          overflow: hidden;
          width: 100%;
        }

        #doski-premium-section .doski-premium-section__line {
          margin: 0;
          color: #ffffff;
          font-family:
            system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
          font-size: clamp(1.9rem, 4.2vw, 4rem);
          font-weight: 700;
          line-height: 0.94;
          letter-spacing: -0.045em;
          opacity: 0.2;
          transform: translate3d(0, 0, 0) scale(0.9);
          white-space: nowrap;
          will-change: transform, opacity, letter-spacing;
        }

        #doski-premium-section .doski-premium-section__line--2 {
          margin-top: 0.08em;
        }

        #doski-premium-section .doski-premium-section__line--3 {
          margin-top: 0.08em;
        }

        @media (max-width: 640px) {
          #doski-premium-section .doski-premium-section__line {
            line-height: 1;
          }
        }
      `}</style>
    </section>
  );
}

export default function Home() {
  const reduceMotion = useReducedMotion();
  const ease = [0.22, 1, 0.36, 1] as const;
  const [activePanel, setActivePanel] = useState<DimensionPanel["id"]>("culture");

  return (
    <div className="flex min-h-full flex-col">
      <NavBar />
      <main className="flex-1">
        <Hero />

        <section
          id="sound"
          className="mx-auto w-full max-w-6xl scroll-mt-28 px-5 pb-6 pt-4"
        >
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
                  href={panel.href}
                  onClick={(event) => {
                    if (!isActive) {
                      event.preventDefault();
                      setActivePanel(panel.id);
                    }
                  }}
                  initial={{ opacity: 0, y: reduceMotion ? 0 : 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.9,
                    ease,
                    delay: reduceMotion ? 0 : idx * 0.06,
                  }}
                  animate={{ flexGrow: isActive ? 2.5 : 1 }}
                  className="group relative min-w-0 basis-0 overflow-hidden rounded-[28px] transition-[flex-grow] duration-200 ease-[cubic-bezier(0.4,0,0.2,1)]"
                >
                  <div
                    className="absolute inset-0 bg-cover bg-center brightness-75 contrast-110 saturate-100 transition duration-500"
                    style={{
                      backgroundImage: `linear-gradient(to top, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.78) 30%, transparent 60%), url('${panel.backgroundImage}')`,
                    }}
                  />

                  <div className="absolute inset-0 bg-black/8 transition duration-500" />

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
                    transition={{ duration: 0.22, ease: [0.4, 0, 0.2, 1] }}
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
                href={panel.href}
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
                  className="absolute inset-0 bg-cover bg-center brightness-75 contrast-110 saturate-100 transition duration-500"
                  style={{
                    backgroundImage: `linear-gradient(to top, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.78) 30%, transparent 60%), url('${panel.backgroundImage}')`,
                  }}
                />
                <div className="absolute inset-0 bg-black/8 transition duration-500" />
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

        <section
          id="experiences"
          className="mx-auto w-full max-w-6xl scroll-mt-28 px-5 pb-28"
        >
          <motion.div
            initial={{ opacity: 0, y: reduceMotion ? 0 : 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.85, ease }}
          >
            <h3 className="text-3xl font-bold tracking-[-0.04em] text-foreground md:text-4xl">
              From the Journal
            </h3>
            <div className="mt-8 grid gap-5 md:grid-cols-3">
              {journalStories.map((story) => (
                <article
                  key={story.title}
                  className="overflow-hidden rounded-2xl bg-zinc-950/75 ring-1 ring-zinc-800/80"
                >
                  <div
                    className="h-48 bg-cover bg-center"
                    style={{ backgroundImage: `url('${story.image}')` }}
                  />
                  <div className="space-y-3 px-5 py-5">
                    <h4 className="text-xl font-semibold tracking-tight text-foreground">
                      {story.title}
                    </h4>
                    <p className="text-sm leading-6 text-zinc-300">{story.excerpt}</p>
                  </div>
                </article>
              ))}
            </div>
          </motion.div>
        </section>

        <section
          id="drops"
          className="mx-auto w-full max-w-6xl scroll-mt-28 px-5 pb-28"
        >
          <motion.div
            initial={{ opacity: 0, y: reduceMotion ? 0 : 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.85, ease }}
            className="grid gap-6 rounded-3xl bg-zinc-950/80 px-6 py-8 ring-1 ring-zinc-800/80 md:grid-cols-2 md:px-10 md:py-10"
          >
            <div className="flex flex-col justify-center">
              <p className="text-xs font-semibold tracking-[0.2em] text-foreground/55">
                NEXT EXPERIENCE
              </p>
              <h3 className="mt-4 text-4xl font-black tracking-[-0.04em] text-foreground md:text-5xl">
                Night Session
              </h3>
              <p className="mt-3 text-sm text-zinc-300">
                May 18, 2026 · The Listening Room, Lagos
              </p>
              <button className="mt-6 inline-flex w-fit cursor-pointer rounded-full bg-[#CC5500] px-5 py-2 text-sm font-semibold text-white transition hover:brightness-110">
                Get Tickets
              </button>
            </div>
            <div className="rounded-2xl">
              <div
                className="min-h-[280px] cursor-pointer rounded-2xl bg-cover bg-center transition-all duration-300 ease-out hover:-translate-y-2 hover:scale-105 hover:shadow-xl"
                style={{
                  backgroundImage:
                    "linear-gradient(to top, rgba(0,0,0,0.42), rgba(0,0,0,0.1)), url('https://images.unsplash.com/photo-1574391884720-bbc3740c59d1?auto=format&fit=crop&w=1400&q=80')",
                }}
              />
            </div>
          </motion.div>
        </section>

        <section className="mx-auto w-full max-w-6xl px-5 pb-28">
          <motion.div
            initial={{ opacity: 0, y: reduceMotion ? 0 : 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.85, ease }}
            className="grid gap-5 rounded-3xl bg-zinc-950/80 px-6 py-7 ring-1 ring-zinc-800/80 md:grid-cols-2 md:px-10 md:py-8"
          >
            <div className="flex flex-col justify-center">
              <p className="text-xs font-semibold tracking-[0.2em] text-foreground/55">
                LATEST DROP
              </p>
              <h3 className="mt-4 text-3xl font-bold tracking-[-0.04em] text-foreground md:text-4xl">
                Archive Hoodie 01
              </h3>
              <p className="mt-3 max-w-md text-sm leading-6 text-zinc-300">
                Heavyweight cotton, limited production, and marked with the
                first emblem from the Doski House archive.
              </p>
              <button className="mt-6 inline-flex w-fit cursor-pointer rounded-full bg-[#CC5500] px-5 py-2 text-sm font-semibold text-white transition hover:brightness-110">
                Shop Drop
              </button>
            </div>
            <div className="rounded-2xl">
              <div
                className="min-h-[220px] cursor-pointer rounded-2xl bg-cover bg-center transition-all duration-300 ease-out hover:-translate-y-2 hover:scale-105 hover:shadow-xl md:min-h-[240px]"
                style={{
                  backgroundImage:
                    "linear-gradient(to top, rgba(0,0,0,0.45), rgba(0,0,0,0.15)), url('https://images.unsplash.com/photo-1611312449408-fcece27cdbb7?auto=format&fit=crop&w=1400&q=80')",
                }}
              />
            </div>
          </motion.div>
        </section>

        <DoskiPremiumSection />

        <section className="mx-auto w-full max-w-4xl px-5 pb-28">
          <motion.div
            initial={{ opacity: 0, y: reduceMotion ? 0 : 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.85, ease }}
            className="rounded-3xl bg-zinc-950/80 px-6 py-10 text-center ring-1 ring-zinc-800/80 md:px-10 md:py-12"
          >
            <h3 className="text-3xl font-bold tracking-[-0.04em] text-foreground md:text-4xl">
              Join the House
            </h3>
            <p className="mt-3 text-sm text-zinc-300">
              Stay connected to sessions, drops, and experiences.
            </p>
            <form className="mx-auto mt-6 flex max-w-xl flex-col gap-3 sm:flex-row">
              <input
                type="email"
                placeholder="you@email.com"
                className="h-11 flex-1 rounded-full border border-zinc-700 bg-zinc-900/80 px-4 text-sm text-foreground placeholder:text-zinc-500 focus:border-[#CC5500] focus:outline-none"
              />
              <button
                type="submit"
                className="h-11 cursor-pointer rounded-full bg-[#CC5500] px-6 text-sm font-semibold text-white transition hover:brightness-110"
              >
                Submit
              </button>
            </form>
          </motion.div>
        </section>
      </main>
      <footer className="border-t border-zinc-800/80 bg-zinc-950/90">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-5 py-8 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm font-semibold tracking-[0.12em] text-foreground">
              DOSKI HOUSE
            </p>
            <p className="mt-1 text-xs text-zinc-400">
              A living archive of sound, culture, and experiences.
            </p>
          </div>
          <div className="flex items-center gap-5 text-xs uppercase tracking-[0.14em] text-zinc-400">
            <a href="#sound" className="transition hover:text-[#CC5500]">
              Sound
            </a>
            <a href="#journal" className="transition hover:text-[#CC5500]">
              Journal
            </a>
            <a href="#experiences" className="transition hover:text-[#CC5500]">
              Experiences
            </a>
            <a href="#drops" className="transition hover:text-[#CC5500]">
              Drops
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
