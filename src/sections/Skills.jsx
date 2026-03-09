import Reveal from "../components/Reveal";
import { FaReact, FaNodeJs, FaGitAlt, FaJsSquare } from "react-icons/fa";
import { SiMongodb, SiExpress, SiNextdotjs, SiTailwindcss } from "react-icons/si";

export default function Skills() {
  const skills = [
    { name: "React", icon: <FaReact className="text-blue-400" /> },
    { name: "Next.js", icon: <SiNextdotjs className="text-white" /> },
    { name: "JavaScript", icon: <FaJsSquare className="text-yellow-400" /> },
    { name: "Tailwind CSS", icon: <SiTailwindcss className="text-cyan-400" /> },
    { name: "Node.js", icon: <FaNodeJs className="text-green-500" /> },
    { name: "Express", icon: <SiExpress className="text-white" /> },
    { name: "MongoDB", icon: <SiMongodb className="text-green-600" /> },
    { name: "Git & GitHub", icon: <FaGitAlt className="text-orange-400" /> },
  ];

  return (
    <section id="skills" className="py-20 text-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <Reveal>
          <h2 className="text-3xl sm:text-4xl font-semibold">Skills</h2>
          <p className="text-white/60 mt-3">
            Technologies I use to build modern web applications.
          </p>
        </Reveal>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 sm:gap-6 mt-10">
          {skills.map((skill, i) => (
            <Reveal key={skill.name} delay={i * 0.05}>
              <div className="flex flex-col items-center justify-center gap-3 p-5 sm:p-6 bg-slate-900/40 border border-white/10 rounded-2xl hover:border-blue-400/60 transition">
                <div className="text-4xl">{skill.icon}</div>
                <p className="text-white/80 text-sm sm:text-base text-center">
                  {skill.name}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}