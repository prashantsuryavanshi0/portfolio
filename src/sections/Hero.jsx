import { PROFILE } from "../data/profile";
import Reveal from "../components/Reveal";

export default function Hero() {
  return (
    <section id="top" className="min-h-[92vh] flex items-center">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 text-white w-full">
        <Reveal>
          <p className="text-white/60">{PROFILE.location}</p>
        </Reveal>

        <Reveal delay={0.05}>
          <h1 className="text-4xl sm:text-6xl font-semibold mt-4">
            {PROFILE.name}
          </h1>
        </Reveal>

        <Reveal delay={0.1}>
          <h2 className="text-xl sm:text-2xl text-blue-400 mt-3">
            {PROFILE.role}
          </h2>
        </Reveal>

        <Reveal delay={0.15}>
          <p className="mt-6 text-white/70 max-w-xl leading-relaxed">
            I build production-ready full-stack applications with clean UI and scalable backend architecture.
          </p>
        </Reveal>

        <Reveal delay={0.2}>
          <div className="flex flex-wrap gap-4 mt-8">
            <a
              href="#projects"
              className="px-6 py-3 bg-blue-500 hover:bg-blue-600 rounded-xl transition"
            >
              View Projects
            </a>

            <a
              href={PROFILE.resume}
              target="_blank"
              rel="noreferrer"
              className="px-6 py-3 border border-white/20 rounded-xl hover:bg-white/10 transition"
            >
              Resume
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}