import { motion } from "framer-motion";
import { Github } from "lucide-react";
import { ButtonLink } from "../components/ButtonLink.jsx";
import { profile } from "../data/portfolio.js";

const metrics = [
  ["07", "active domains"],
  ["04", "public builds"],
  ["2026", "systems phase"],
];

export function Hero() {
  return (
    <section id="top" className="relative flex min-h-screen items-center overflow-hidden px-5 pb-16 pt-32 sm:px-6 lg:px-8">
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:56px_56px]" />
      <motion.div
        aria-hidden="true"
        animate={{ scale: [1, 1.08, 1], opacity: [0.56, 0.76, 0.56] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute left-1/2 top-20 h-[28rem] w-[28rem] -translate-x-1/2 rounded-full bg-violet/20 blur-3xl"
      />
      <motion.div
        aria-hidden="true"
        animate={{ x: [0, 28, 0], y: [0, -18, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-8 right-[-8rem] h-72 w-72 rounded-full bg-cyan-400/10 blur-3xl"
      />

      <div className="relative mx-auto grid w-full max-w-6xl gap-14 lg:grid-cols-[1.04fr_0.96fr] lg:items-end">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs font-medium uppercase tracking-[0.22em] text-zinc-300">
            AI-native creator
          </div>
          <h1 className="max-w-4xl text-balance text-5xl font-semibold leading-[0.95] text-white sm:text-7xl lg:text-8xl">
            {profile.name}
          </h1>
          <p className="mt-7 max-w-2xl text-balance text-2xl font-medium leading-snug text-zinc-200 sm:text-3xl">
            {profile.tagline}
          </p>
          <p className="mt-6 max-w-2xl text-base leading-8 text-muted sm:text-lg">
            {profile.intro}
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="#projects">View Projects</ButtonLink>
            <ButtonLink href={profile.github} variant="secondary" icon={Github} external>
              GitHub
            </ButtonLink>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 34 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <div className="rounded-[2rem] border border-white/10 bg-white/[0.045] p-4 shadow-glow backdrop-blur">
            <div className="rounded-[1.45rem] border border-white/10 bg-carbon p-6 shadow-line">
              <div className="mb-10 flex items-center justify-between">
                <div>
                  <p className="text-sm text-zinc-500">Operating model</p>
                  <p className="mt-1 font-medium text-zinc-100">Decompose, rebuild, improve</p>
                </div>
                <span className="h-3 w-3 rounded-full bg-emerald-400 shadow-[0_0_24px_rgba(52,211,153,0.6)]" />
              </div>
              <div className="space-y-4">
                {[
                  "Study the visible layer",
                  "Map the hidden structure",
                  "Build a cleaner version",
                ].map((item, index) => (
                  <div key={item} className="flex items-center gap-4 rounded-2xl border border-white/8 bg-white/[0.035] p-4">
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white/[0.06] text-sm text-violet">
                      0{index + 1}
                    </span>
                    <span className="text-sm text-zinc-300">{item}</span>
                  </div>
                ))}
              </div>
              <div className="mt-8 grid grid-cols-3 gap-3">
                {metrics.map(([value, label]) => (
                  <div key={label} className="rounded-2xl border border-white/8 bg-white/[0.03] p-4">
                    <p className="text-xl font-semibold text-white">{value}</p>
                    <p className="mt-1 text-xs leading-5 text-zinc-500">{label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
