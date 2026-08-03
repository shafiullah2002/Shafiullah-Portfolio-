import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, BrainCircuit, Cpu, DatabaseZap, Bot, Sparkles, Github, Linkedin, Mail } from "lucide-react";

const roles = [
  "Generative AI Developer",
  "LLM Application Developer",
  "RAG Engineer",
  "Agentic AI Developer",
  "Full-Stack AI Engineer",
];

const floatingTech = ["Python", "LangChain", "LangGraph", "FastAPI", "OpenAI", "Hugging Face", "Docker", "React"];

function Hero() {
  const [activeRole, setActiveRole] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveRole((prev) => (prev + 1) % roles.length);
    }, 2200);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="home" className="px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
        <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="max-w-3xl">
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3 py-1 text-sm font-medium text-cyan-200">
            <BrainCircuit size={14} /> AI Engineer | Generative AI | LLMs | RAG | Agentic AI
          </p>
          <h1 className="text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">
            Hi, I’m <span className="bg-gradient-to-r from-cyan-300 via-sky-300 to-purple-400 bg-clip-text text-transparent">Muhammad Shafiullah Khan</span>
          </h1>
          <div className="mt-4 text-2xl font-semibold text-slate-200 sm:text-3xl">
            <span className="text-cyan-300">{roles[activeRole]}</span>
          </div>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
            I build intelligent, production-ready AI applications using Large Language Models, Retrieval-Augmented Generation, Agentic AI, LangChain, LangGraph, FastAPI, Python, and modern frontend technologies.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-500 to-violet-500 px-5 py-3 font-medium text-white transition hover:opacity-90">
              View AI Projects <ArrowRight size={16} />
            </a>
            <a href="/resume.txt" download className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-900/70 px-5 py-3 font-medium text-slate-200 transition hover:border-cyan-400 hover:text-cyan-200">
              Download Resume
            </a>
            <a href="#contact" className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-900/70 px-5 py-3 font-medium text-slate-200 transition hover:border-purple-400 hover:text-purple-200">
              Contact Me
            </a>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href="https://linkedin.com/in/muhmmadshafiullahkhan" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="rounded-full border border-slate-700 p-2 text-slate-300 transition hover:border-cyan-400 hover:text-cyan-200">
              <Linkedin size={18} />
            </a>
            <a href="https://github.com/shafiullah2002" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="rounded-full border border-slate-700 p-2 text-slate-300 transition hover:border-cyan-400 hover:text-cyan-200">
              <Github size={18} />
            </a>
            <a href="mailto:shafiniazi554@gmail.com" aria-label="Email" className="rounded-full border border-slate-700 p-2 text-slate-300 transition hover:border-cyan-400 hover:text-cyan-200">
              <Mail size={18} />
            </a>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }} className="relative">
          <div className="absolute inset-0 rounded-[32px] bg-gradient-to-br from-cyan-500/30 via-fuchsia-500/20 to-violet-500/20 blur-3xl" />
          <div className="relative overflow-hidden rounded-[32px] border border-white/10 bg-slate-950/70 p-6 shadow-[0_0_0_1px_rgba(255,255,255,0.04),0_30px_80px_rgba(2,8,23,0.45)] sm:p-8">
            <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-4">
              <div className="mb-4 flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
              </div>
              <div className="grid gap-3 md:grid-cols-[0.8fr_1.2fr]">
                <div className="rounded-2xl border border-slate-800 bg-slate-950/80 p-4">
                  <div className="mb-3 flex items-center gap-2 text-cyan-300">
                    <Cpu size={18} />
                    <span className="text-sm font-semibold">AI Workflow</span>
                  </div>
                  <div className="space-y-2 text-sm text-slate-300">
                    <div className="rounded-lg border border-slate-800 bg-slate-900/70 p-2">User Input</div>
                    <div className="rounded-lg border border-slate-800 bg-slate-900/70 p-2">LLM Orchestration</div>
                    <div className="rounded-lg border border-slate-800 bg-slate-900/70 p-2">RAG Retrieval</div>
                    <div className="rounded-lg border border-slate-800 bg-slate-900/70 p-2">Structured Output</div>
                  </div>
                </div>
                <div className="space-y-3 rounded-2xl border border-slate-800 bg-slate-950/80 p-4">
                  <div className="flex items-center gap-2 text-purple-300">
                    <Bot size={18} />
                    <span className="text-sm font-semibold">Agentic Assistant</span>
                  </div>
                  <div className="rounded-xl border border-cyan-400/20 bg-cyan-500/10 p-3 text-sm leading-6 text-slate-300">
                    “I design AI agents that reason over tools, memory, and retrieved context to deliver reliable product experiences.”
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-sm text-slate-300">
                    <div className="rounded-lg border border-slate-800 bg-slate-900/70 p-2"><span className="flex items-center gap-2"><DatabaseZap size={14} /> RAG</span></div>
                    <div className="rounded-lg border border-slate-800 bg-slate-900/70 p-2"><span className="flex items-center gap-2"><Sparkles size={14} /> Prompting</span></div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              {floatingTech.map((tech) => (
                <span key={tech} className="rounded-full border border-slate-700 bg-slate-900/80 px-3 py-1 text-sm text-slate-200">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;
