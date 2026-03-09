import { useEffect, useState } from "react";
import { PROFILE } from "../data/profile";
import { Github, Linkedin, FileText, Menu, X } from "lucide-react";
import { motion } from "framer-motion";

const items = [
  { label: "Home", href: "#top" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("#top");

  useEffect(() => {
    const sections = document.querySelectorAll("section");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        });
      },
      { threshold: 0.5 }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  const scrollTo = (href) => (e) => {
    e.preventDefault();
    setOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <motion.header
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="sticky top-0 z-50 bg-slate-950/70 backdrop-blur border-b border-white/10"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between text-white">
        <a href="#top" onClick={scrollTo("#top")} className="font-semibold">
          {PROFILE.name}
        </a>

        <nav className="hidden md:flex gap-3 text-sm">
          {items.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={scrollTo(item.href)}
              className={`px-3 py-2 rounded-xl transition ${
                active === item.href
                  ? "bg-white/10 text-white"
                  : "text-white/60 hover:bg-white/10 hover:text-white"
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex gap-3">
          <a href={PROFILE.github} target="_blank" rel="noreferrer">
            <Github size={18} />
          </a>
          <a href={PROFILE.linkedin} target="_blank" rel="noreferrer">
            <Linkedin size={18} />
          </a>
          <a href={PROFILE.resume} target="_blank" rel="noreferrer">
            <FileText size={18} />
          </a>
        </div>

        <button className="md:hidden" onClick={() => setOpen(!open)}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-slate-950 border-t border-white/10">
          <div className="flex flex-col px-6 py-4 gap-3 text-white">
            {items.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={scrollTo(item.href)}
                className="py-2"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </motion.header>
  );
}