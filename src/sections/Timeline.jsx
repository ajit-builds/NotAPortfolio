import { motion } from "framer-motion";
import { Container } from "../components/Container.jsx";
import { SectionHeading } from "../components/SectionHeading.jsx";
import { fadeUp, revealViewport, staggerContainer } from "../animations/motion.js";
import { timeline } from "../data/portfolio.js";

export function Timeline() {
  return (
    <Container id="timeline" className="border-y border-white/10 bg-white/[0.025]">
      <SectionHeading
        eyebrow="Timeline"
        title="An evolution from frontend fundamentals to systems-level building."
        description="The path is still early, but the direction is becoming sharper: craft visible interfaces while studying the invisible systems behind them."
      />

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={revealViewport}
        className="mt-12 space-y-4"
      >
        {timeline.map((event) => (
          <motion.article
            key={event.year}
            variants={fadeUp}
            className="grid gap-6 rounded-[1.5rem] border border-white/10 bg-carbon p-6 shadow-line md:grid-cols-[10rem_1fr]"
          >
            <p className="text-3xl font-semibold text-white">{event.year}</p>
            <div className="grid gap-3 sm:grid-cols-2">
              {event.details.map((detail) => (
                <div key={detail} className="flex items-center gap-3 text-sm text-zinc-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-violet" />
                  {detail}
                </div>
              ))}
            </div>
          </motion.article>
        ))}
      </motion.div>
    </Container>
  );
}
