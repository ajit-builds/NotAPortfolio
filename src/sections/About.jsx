import { motion } from "framer-motion";
import { Container } from "../components/Container.jsx";
import { SectionHeading } from "../components/SectionHeading.jsx";
import { fadeUp, revealViewport, staggerContainer } from "../animations/motion.js";
import { principles, profile } from "../data/portfolio.js";

export function About() {
  return (
    <Container id="about" className="border-t border-white/10 bg-radial-fade">
      <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <SectionHeading
          eyebrow="About"
          title="A systems-oriented builder learning through decomposition."
          description="The work is less about collecting tools and more about understanding how digital systems behave: where structure starts, where friction appears, and how better interfaces emerge."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={revealViewport}
          className="space-y-6"
        >
          <motion.p variants={fadeUp} className="text-lg leading-9 text-zinc-300">
            {profile.bio}
          </motion.p>
          <motion.p variants={fadeUp} className="text-base leading-8 text-muted">
            Ajit learns by reverse engineering finished experiences, identifying
            repeatable patterns, and adapting them into original builds. That loop
            connects interface craft with automation, AI-assisted development,
            content systems, and product thinking.
          </motion.p>
          <motion.div variants={staggerContainer} className="grid gap-3 sm:grid-cols-2">
            {principles.map((principle) => (
              <motion.div
                key={principle}
                variants={fadeUp}
                className="rounded-2xl border border-white/10 bg-white/[0.035] p-5 text-sm font-medium text-zinc-200 shadow-line"
              >
                {principle}
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </Container>
  );
}
