import Reveal from "../components/Reveal";
import { Github, ExternalLink } from "lucide-react";
import { PROJECTS } from "../data/profile";
import { motion } from "framer-motion";

export default function Projects() {
  return (
    <section id="projects" className="py-20 text-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <Reveal>
          <h2 className="text-3xl sm:text-4xl font-semibold mb-3">
            Projects
          </h2>
          <p className="text-white/60 mb-10">
            Selected work with live demos and source code.
          </p>
        </Reveal>

        <div className="grid md:grid-cols-2 gap-6">
          {PROJECTS.map((project, i) => (
            <Reveal key={project.title} delay={i * 0.05}>
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 200 }}
                className="p-6 bg-slate-900/40 border border-white/10 rounded-2xl hover:border-blue-400/60 transition"
              >
                <h3 className="text-xl font-semibold">
                  {project.title}
                </h3>

                <p className="text-white/70 mt-3 text-sm leading-relaxed">
                  {project.description}
                </p>

                {/* Tech badges */}
                <div className="flex flex-wrap gap-2 mt-4">
                  {project.tech.map((tech, index) => (
                    <span
                      key={index}
                      className="text-xs px-3 py-1 rounded-full bg-white/10 text-white/70"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex gap-5 mt-6">
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-2 text-blue-400 hover:text-blue-300 transition"
                    >
                      <ExternalLink size={16} /> Live
                    </a>
                  )}

                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 text-white/70 hover:text-white transition"
                  >
                    <Github size={16} /> Code
                  </a>
                </div>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}