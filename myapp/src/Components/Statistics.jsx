import { motion } from "framer-motion";

const stats = [
  { value: "8+", label: "AI Projects" },
  { value: "5+", label: "LLM Applications" },
  { value: "4+", label: "RAG Systems" },
  { value: "15+", label: "AI Technologies" },
  { value: "3", label: "Professional Experiences" },
];

function Statistics() {
  return (
    <section className="px-6 py-20 md:px-10 lg:px-16">
      <div className="mx-auto max-w-6xl rounded-[32px] border border-white/10 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 p-8 shadow-[0_0_0_1px_rgba(255,255,255,0.04),0_30px_80px_rgba(2,8,23,0.45)] md:p-12">
        <div className="mb-8 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">Portfolio Snapshot</p>
          <h2 className="text-3xl font-semibold text-white md:text-4xl">Focused on practical AI delivery</h2>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: index * 0.06 }}
              className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 text-center"
            >
              <div className="text-3xl font-semibold text-cyan-300">{stat.value}</div>
              <div className="mt-2 text-sm text-slate-300">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Statistics;
