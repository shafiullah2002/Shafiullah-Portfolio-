import { ArrowUp, Github, Mail, Linkedin } from "lucide-react";

function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-slate-800 bg-slate-950/90 px-6 py-10 md:px-10 lg:px-16">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-lg font-semibold text-white">Building intelligent AI products with LLMs, RAG, agents, and modern full-stack technologies.</p>
          <p className="mt-2 text-sm text-slate-400">© 2026 Muhammad Shafiullah Khan. All rights reserved.</p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <a href="https://linkedin.com/in/muhmmadshafiullahkhan" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="rounded-full border border-slate-700 p-2 text-slate-300 transition hover:border-cyan-400 hover:text-cyan-200">
            <Linkedin size={18} />
          </a>
          <a href="https://github.com/shafiullah2002" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="rounded-full border border-slate-700 p-2 text-slate-300 transition hover:border-cyan-400 hover:text-cyan-200">
            <Github size={18} />
          </a>
          <a href="mailto:shafiniazi554@gmail.com" aria-label="Email" className="rounded-full border border-slate-700 p-2 text-slate-300 transition hover:border-cyan-400 hover:text-cyan-200">
            <Mail size={18} />
          </a>
          <button onClick={scrollToTop} aria-label="Back to top" className="rounded-full border border-slate-700 p-2 text-slate-300 transition hover:border-cyan-400 hover:text-cyan-200">
            <ArrowUp size={18} />
          </button>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
