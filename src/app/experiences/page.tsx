import Link from "next/link";
import { NavBar } from "@/components/NavBar";

export default function ExperiencesPage() {
  return (
    <div className="flex min-h-full flex-col">
      <NavBar />
      <main className="mx-auto w-full max-w-6xl flex-1 px-5 py-16">
        <p className="text-xs font-semibold tracking-[0.24em] text-foreground/55">
          EXPERIENCES
        </p>
        <h1 className="mt-4 text-4xl font-bold tracking-[-0.04em] sm:text-6xl">
          Live, intimate, unrepeatable.
        </h1>
        <p className="mt-5 max-w-2xl text-base text-zinc-300">
          Access upcoming rooms, curated nights, and immersive events designed around sound and
          presence.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex rounded-full bg-[#CC5500] px-5 py-2 text-sm font-semibold text-white transition hover:brightness-110"
        >
          Back Home
        </Link>
      </main>
    </div>
  );
}
