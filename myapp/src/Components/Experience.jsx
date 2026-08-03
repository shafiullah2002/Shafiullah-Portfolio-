import { motion } from "framer-motion";
import { experiences } from "../data/experience";

function Experience() {
  return (
    <section id="experience" className="px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">Experience</p>
          <h2 className="text-3xl font-semibold text-white md:text-4xl">Professional background in AI and full-stack product work</h2>
        </div>

        <div className="relative space-y-8 before:absolute before:left-4 before:top-0 before:h-full before:w-px before:bg-gradient-to-b before:from-cyan-400/40 before:to-transparent md:before:left-1/2 md:before:-translate-x-px">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.company}
              initial={{ opacity: 0, x: index % 2 === 0 ? -18 : 18 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4 }}
              className="relative ml-8 rounded-[24px] border border-white/10 bg-slate-950/70 p-6 shadow-[0_0_0_1px_rgba(255,255,255,0.04),0_20px_60px_rgba(2,8,23,0.38)] md:ml-0 md:w-[calc(50%-1.5rem)] md:odd:mr-auto md:even:ml-auto"
            >
              <div className="absolute -left-3 top-6 h-4 w-4 rounded-full border-4 border-slate-950 bg-cyan-400 md:-left-[1.1rem]" />
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-cyan-300">{exp.duration}</p>
              <h3 className="mt-2 text-xl font-semibold text-white">{exp.role}</h3>
              <p className="mt-1 text-lg text-slate-300">{exp.company}</p>
              <p className="mt-2 text-sm text-slate-400">{exp.location}</p>
              <p className="mt-4 text-sm leading-7 text-slate-300">{exp.description}</p>
              <ul className="mt-4 space-y-2 text-sm text-slate-300">
                {exp.highlights.map((item) => (
                  <li key={item} className="flex gap-2"><span className="mt-2 h-1.5 w-1.5 rounded-full bg-cyan-300" />{item}</li>
                ))}
              </ul>
              <div className="mt-4 flex flex-wrap gap-2">
                {exp.tech.map((tech) => (
                  <span key={tech} className="rounded-full border border-slate-700 bg-slate-900/80 px-3 py-1 text-xs text-slate-200">{tech}</span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Experience;
