import { motion } from "framer-motion";
import { BrainCircuit, DatabaseZap, Bot, PanelsTopLeft } from "lucide-react";

const highlights = [
  { title: "LLM Applications", description: "Designing apps that use modern LLMs for reasoning, summarization, and generation.", icon: BrainCircuit },
  { title: "RAG Systems", description: "Building retrieval-augmented workflows grounded in documents and private knowledge bases.", icon: DatabaseZap },
  { title: "AI Agents", description: "Creating agentic systems with tools, memory, routing, and multi-step execution.", icon: Bot },
  { title: "Full-Stack AI Development", description: "Combining React frontends, FastAPI backends, databases, and cloud deployment.", icon: PanelsTopLeft },
];

function About() {
  return (
    <section id="about" className="px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl rounded-[32px] border border-white/10 bg-slate-950/70 p-6 shadow-[0_0_0_1px_rgba(255,255,255,0.04),0_30px_80px_rgba(2,8,23,0.45)] sm:p-8 lg:p-10">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">About Me</p>
            <h2 className="text-3xl font-semibold text-white md:text-4xl">Building intelligent AI products for real-world problems</h2>
            <p className="mt-5 text-lg leading-8 text-slate-300">
              I am Muhammad Shafiullah Khan, an AI Engineer focused on building intelligent applications powered by Generative AI, Large Language Models, Retrieval-Augmented Generation, and Agentic AI.
            </p>
            <p className="mt-4 text-lg leading-8 text-slate-300">
              My work spans AI HR systems, CV screening and ATS scoring, RAG-based assistants, AI resume builders, educational AI platforms, automation workflows, and full-stack AI applications. Alongside AI engineering, I use React.js, JavaScript, Firebase, Tailwind CSS, Git, GitHub, Docker, and Vercel to build end-to-end products.
            </p>
            <div className="mt-6 rounded-2xl border border-cyan-400/20 bg-cyan-500/10 p-5 text-slate-200">
              AI Engineer with hands-on experience in building LLM-powered applications, RAG pipelines, AI agents, intelligent automation systems, and full-stack AI products using Python, LangChain, LangGraph, FastAPI, vector databases, React.js, and modern AI APIs.
            </div>
          </div>

          <div className="space-y-4">
            {highlights.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.35, delay: index * 0.05 }}
                  className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5"
                >
                  <div className="mb-3 flex items-center gap-3 text-cyan-300">
                    <Icon size={18} />
                    <h3 className="font-semibold text-white">{item.title}</h3>
                  </div>
                  <p className="text-sm leading-6 text-slate-300">{item.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
