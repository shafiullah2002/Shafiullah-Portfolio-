import { motion } from "framer-motion";
import { Github, ExternalLink, ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";

function ProjectCard({ project }) {
  const [open, setOpen] = useState(false);

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45 }}
      className="group overflow-hidden rounded-[28px] border border-white/10 bg-slate-950/70 shadow-[0_0_0_1px_rgba(255,255,255,0.04),0_30px_80px_rgba(2,8,23,0.45)]"
    >
      <div className="relative">
        <img
          src={project.image}
          alt={project.title}
          className="h-56 w-full object-cover transition duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
        <div className="absolute left-4 top-4 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-cyan-200">
          {project.category}
        </div>
      </div>

      <div className="space-y-5 p-6">
        <div className="space-y-2">
          <h3 className="text-xl font-semibold text-white">{project.title}</h3>
          <p className="text-sm leading-6 text-slate-300">{project.summary}</p>
        </div>

        <div className="flex flex-wrap gap-2">
          {project.stack.slice(0, 4).map((tech) => (
            <span key={tech} className="rounded-full border border-slate-700/70 bg-slate-900/80 px-3 py-1 text-xs text-slate-200">
              {tech}
            </span>
          ))}
        </div>

        <div className="flex flex-wrap gap-3">
          {project.github ? (
            <a href={project.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-slate-700 px-3 py-2 text-sm text-slate-200 transition hover:border-cyan-400 hover:text-cyan-200">
              <Github size={16} /> GitHub
            </a>
          ) : null}
          {project.demo ? (
            <a href={project.demo} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3 py-2 text-sm text-cyan-200 transition hover:bg-cyan-500/20">
              <ExternalLink size={16} /> Live Demo
            </a>
          ) : null}
          {project.caseStudy ? (
            <button onClick={() => setOpen((prev) => !prev)} className="inline-flex items-center gap-2 rounded-full border border-slate-700 px-3 py-2 text-sm text-slate-200 transition hover:border-purple-400 hover:text-purple-200">
              {open ? <ChevronUp size={16} /> : <ChevronDown size={16} />} View Case Study
            </button>
          ) : null}
        </div>

        {open && project.caseStudy ? (
          <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4 text-sm text-slate-300">
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <p className="mb-1 font-semibold text-white">Problem</p>
                <p>{project.problem}</p>
              </div>
              <div>
                <p className="mb-1 font-semibold text-white">Solution</p>
                <p>{project.solution}</p>
              </div>
              <div>
                <p className="mb-1 font-semibold text-white">Architecture</p>
                <p>{project.architecture}</p>
              </div>
              <div>
                <p className="mb-1 font-semibold text-white">Workflow</p>
                <p>{project.caseStudy.workflow}</p>
              </div>
            </div>
            <div className="mt-4 space-y-2">
              <p className="font-semibold text-white">Key Features</p>
              <ul className="list-disc space-y-1 pl-5 text-slate-300">
                {project.features.map((feature) => <li key={feature}>{feature}</li>)}
              </ul>
            </div>
          </div>
        ) : null}
      </div>
    </motion.article>
  );
}

export default ProjectCard;
