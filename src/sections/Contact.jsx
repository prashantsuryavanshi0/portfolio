import Reveal from "../components/Reveal";
import { PROFILE } from "../data/profile";

export default function Contact() {
  return (
    <section id="contact" className="py-20 text-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <Reveal>
          <h2 className="text-3xl sm:text-4xl font-semibold">Contact</h2>
          <p className="text-white/60 mt-3">
            Open to internships and full-time opportunities.
          </p>
        </Reveal>

        <Reveal delay={0.05}>
          <div className="mt-10 space-y-3 text-white/70">
            <p>Email: {PROFILE.email}</p>
            <p>Phone: 8709454391</p>
            <p>
              GitHub:{" "}
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="text-blue-400"
              >
                {PROFILE.github}
              </a>
            </p>
            <p>
              LinkedIn:{" "}
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="text-blue-400"
              >
                {PROFILE.linkedin}
              </a>
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}