import { motion } from "framer-motion";
import { Container } from "../components/Container.jsx";
import { SectionHeading } from "../components/SectionHeading.jsx";
import { fadeUp, revealViewport, staggerContainer } from "../animations/motion.js";
import { explorations } from "../data/portfolio.js";

export function Explorations() {
  return (
    <Container>
      <SectionHeading
        eyebrow="Current Explorations"
        title="Learning tracks that point toward AI-native product building."
        align="center"
      />

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={revealViewport}
        className="mx-auto mt-12 grid max-w-5xl gap-3 sm:grid-cols-2 lg:grid-cols-4"
      >
        {explorations.map(({ label, icon: Icon }) => (
          <motion.div
            key={label}
            variants={fadeUp}
            className="flex min-h-32 flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.035] p-5 transition hover:border-white/20 hover:bg-white/[0.055]"
          >
            <Icon className="h-5 w-5 text-violet" />
            <span className="text-sm font-medium leading-6 text-zinc-200">{label}</span>
          </motion.div>
        ))}
      </motion.div>
    </Container>
  );
}
