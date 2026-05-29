import { motion } from "framer-motion";
import { ArrowUpRight, Github } from "lucide-react";
import { Container } from "../components/Container.jsx";
import { SectionHeading } from "../components/SectionHeading.jsx";
import { fadeUp, revealViewport, staggerContainer } from "../animations/motion.js";
import { projects } from "../data/portfolio.js";

export function Projects() {
  return (
    <Container id="projects" className="border-y border-white/10 bg-white/[0.025]">
      <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <SectionHeading
          eyebrow="Projects"
          title="Public builds shaped by replication, layout systems, and visual study."
          description="Each project reflects a different layer of frontend growth: interface structure, responsive thinking, brand presentation, and visual hierarchy."
        />
        <a
          href="https://github.com/ajit-builds"
          target="_blank"
          rel="noreferrer"
          className="inline-flex w-fit items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-5 py-3 text-sm font-semibold text-zinc-200 transition hover:border-white/25 hover:text-white"
        >
          <Github className="h-4 w-4" />
          More on GitHub
        </a>
      </div>

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={revealViewport}
        className="mt-12 grid gap-4 lg:grid-cols-2"
      >
        {projects.map((project, index) => (
          <motion.article
            key={project.name}
            variants={fadeUp}
            className="group relative overflow-hidden rounded-[1.5rem] border border-white/10 bg-carbon p-6 shadow-line"
          >
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-violet/70 to-transparent opacity-0 transition group-hover:opacity-100" />
            <div className="mb-9 flex items-start justify-between gap-5">
              <div>
                <p className="text-sm text-zinc-500">Build 0{index + 1}</p>
                <h3 className="mt-2 text-2xl font-semibold text-white">{project.name}</h3>
              </div>
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                aria-label={`Open ${project.name} repository`}
                className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/10 bg-white/[0.04] text-zinc-300 transition hover:border-white/25 hover:text-white"
              >
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
            <p className="min-h-24 text-base leading-8 text-muted">{project.description}</p>
            <div className="mt-7 flex flex-wrap gap-2">
              {project.focus.map((item) => (
                <span
                  key={item}
                  className="rounded-full bg-white/[0.055] px-3 py-2 text-xs font-medium text-zinc-300"
                >
                  {item}
                </span>
              ))}
            </div>
          </motion.article>
        ))}
      </motion.div>
    </Container>
  );
}
