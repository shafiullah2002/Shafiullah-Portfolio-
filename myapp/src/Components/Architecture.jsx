import { motion } from "framer-motion";

const steps = [
  {
    title: "React Frontend",
    description: "Provides a responsive and interactive user experience.",
  },
  {
    title: "FastAPI Backend",
    description: "Handles APIs, authentication, business logic, and AI requests.",
  },
  {
    title: "LangGraph",
    description: "Controls multi-step workflows, agents, routing, and state.",
  },
  {
    title: "LangChain",
    description: "Connects prompts, retrievers, tools, models, and outputs.",
  },
  {
    title: "Retriever and Tools",
    description: "Fetches relevant documents, APIs, and external actions for the task.",
  },
  {
    title: "Vector Database",
    description: "Stores embeddings and retrieves semantically relevant content.",
  },
  {
    title: "Large Language Model",
    description: "Generates intelligent, contextual, and structured responses.",
  },
  {
    title: "Guardrails and Validation",
    description: "Validates input and output to improve safety and quality.",
  },
  {
    title: "Structured Final Response",
    description: "Delivers a clear and reliable result to the user.",
  },
];

function Architecture() {
  return (
    <section id="architecture" className="px-6 py-24 md:px-10 lg:px-16">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">System Design</p>
          <h2 className="text-3xl font-semibold text-white md:text-4xl">How I Build AI Applications</h2>
          <p className="mx-auto mt-4 max-w-2xl text-slate-300">
            A practical AI architecture that combines modern frontend experiences with resilient backend orchestration.
          </p>
        </div>

        <div className="overflow-hidden rounded-[32px] border border-white/10 bg-slate-950/70 p-6 shadow-[0_0_0_1px_rgba(255,255,255,0.04),0_30px_80px_rgba(2,8,23,0.45)] md:p-10">
          <div className="grid gap-4 lg:grid-cols-3">
            {steps.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: index * 0.04 }}
                className="rounded-2xl border border-slate-800/80 bg-slate-900/70 p-5"
              >
                <div className="mb-3 flex items-center gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-cyan-500 to-purple-500 text-sm font-semibold text-white">
                    {index + 1}
                  </div>
                  <h3 className="text-lg font-semibold text-white">{step.title}</h3>
                </div>
                <p className="text-sm leading-6 text-slate-300">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Architecture;
