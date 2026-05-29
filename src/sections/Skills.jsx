import { motion } from "framer-motion";
import { Container } from "../components/Container.jsx";
import { SectionHeading } from "../components/SectionHeading.jsx";
import { fadeUp, revealViewport, staggerContainer } from "../animations/motion.js";
import { skillGroups } from "../data/portfolio.js";

export function Skills() {
  return (
    <Container id="skills">
      <SectionHeading
        eyebrow="Capabilities"
        title="A developing stack for interfaces, workflows, and digital systems."
        description="The skill map is intentionally cross-disciplinary: frontend execution, visual judgement, AI leverage, and systems literacy reinforcing each other."
      />

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={revealViewport}
        className="mt-12 grid gap-4 md:grid-cols-2"
      >
        {skillGroups.map(({ title, icon: Icon, skills }) => (
          <motion.article
            key={title}
            variants={fadeUp}
            className="group rounded-[1.5rem] border border-white/10 bg-panel/70 p-6 shadow-line transition duration-300 hover:border-white/18 hover:bg-white/[0.055]"
          >
            <div className="mb-7 flex items-center gap-4">
              <span className="grid h-11 w-11 place-items-center rounded-2xl border border-white/10 bg-white/[0.05] text-violet">
                <Icon className="h-5 w-5" />
              </span>
              <h3 className="text-xl font-semibold text-white">{title}</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-2 text-sm text-zinc-300"
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.article>
        ))}
      </motion.div>
    </Container>
  );
}
