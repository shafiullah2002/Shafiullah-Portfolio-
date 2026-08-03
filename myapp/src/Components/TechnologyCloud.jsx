import { motion } from "framer-motion";
import { techCloud } from "../data/skills";

function TechnologyCloud() {
  return (
    <section className="px-6 py-20 md:px-10 lg:px-16">
      <div className="mx-auto max-w-6xl rounded-[32px] border border-white/10 bg-slate-950/70 p-8 shadow-[0_0_0_1px_rgba(255,255,255,0.04),0_30px_80px_rgba(2,8,23,0.45)] md:p-10">
        <div className="mb-8 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">Technology Stack</p>
          <h2 className="text-3xl font-semibold text-white md:text-4xl">Core tools I use to build AI products</h2>
        </div>

        <div className="overflow-hidden rounded-3xl border border-slate-800 bg-slate-900/70 p-4">
          <motion.div
            className="flex w-max items-center gap-3 whitespace-nowrap"
            animate={{ x: [0, -1200] }}
            transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
            whileHover={{ animationPlayState: "paused" }}
          >
            {[...techCloud, ...techCloud].map((tech, index) => (
              <div key={`${tech}-${index}`} className="rounded-full border border-slate-700 bg-slate-950/80 px-4 py-2 text-sm font-medium text-slate-200">
                {tech}
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default TechnologyCloud;
