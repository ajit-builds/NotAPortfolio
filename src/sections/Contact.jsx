import { motion } from "framer-motion";
import { ButtonLink } from "../components/ButtonLink.jsx";
import { Container } from "../components/Container.jsx";
import { fadeUp, revealViewport, staggerContainer } from "../animations/motion.js";
import { contactLinks } from "../data/portfolio.js";

export function Contact() {
  return (
    <Container id="contact" className="bg-radial-fade">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={revealViewport}
        className="mx-auto max-w-4xl text-center"
      >
        <motion.p variants={fadeUp} className="mb-4 text-xs font-semibold uppercase tracking-[0.24em] text-violet">
          Contact
        </motion.p>
        <motion.h2 variants={fadeUp} className="text-balance text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">
          Open to collaborations, freelance opportunities, and experimental digital projects.
        </motion.h2>
        <motion.p variants={fadeUp} className="mx-auto mt-6 max-w-2xl text-base leading-8 text-muted sm:text-lg">
          The best conversations sit somewhere between product thinking, interface craft,
          automation, and unusual ideas that deserve a working prototype.
        </motion.p>
        <motion.div variants={fadeUp} className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          {contactLinks.map(({ label, href, icon: Icon }, index) => (
            <ButtonLink
              key={label}
              href={href}
              icon={Icon}
              variant={index === 0 ? "primary" : "secondary"}
              external={!href.startsWith("mailto:")}
            >
              {label}
            </ButtonLink>
          ))}
        </motion.div>
      </motion.div>
    </Container>
  );
}
