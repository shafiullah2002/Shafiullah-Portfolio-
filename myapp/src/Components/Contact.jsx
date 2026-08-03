import { useState } from "react";
import { Copy, Mail, Phone, MapPin, Linkedin, Github } from "lucide-react";

function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText("shafiniazi554@gmail.com");
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl rounded-[32px] border border-white/10 bg-slate-950/70 p-6 shadow-[0_0_0_1px_rgba(255,255,255,0.04),0_30px_80px_rgba(2,8,23,0.45)] sm:p-8 lg:p-10">
        <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr]">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">Contact</p>
            <h2 className="text-3xl font-semibold text-white md:text-4xl">Let’s build intelligent AI solutions</h2>
            <p className="mt-5 text-lg leading-8 text-slate-300">
              I am open to AI Engineer, Generative AI, LLM, RAG, Agentic AI, Python, and full-stack AI opportunities. I am also interested in internships, junior AI roles, remote opportunities, collaborations, and practical AI projects.
            </p>
            <div className="mt-8 space-y-4">
              <a href="mailto:shafiniazi554@gmail.com" className="flex items-center gap-3 rounded-2xl border border-slate-800 bg-slate-900/70 p-4 text-slate-200 transition hover:border-cyan-400 hover:text-cyan-200">
                <Mail size={18} /> <span>shafiniazi554@gmail.com</span>
              </a>
              <div className="flex items-center gap-3 rounded-2xl border border-slate-800 bg-slate-900/70 p-4 text-slate-200">
                <Phone size={18} /> <span>+92 3225039069</span>
              </div>
              <div className="flex items-center gap-3 rounded-2xl border border-slate-800 bg-slate-900/70 p-4 text-slate-200">
                <MapPin size={18} /> <span>Gulberg III, Lahore, Pakistan</span>
              </div>
              <div className="flex flex-wrap gap-3">
                <a href="https://linkedin.com/in/muhmmadshafiullahkhan" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-900/70 px-4 py-2 text-sm text-slate-200 transition hover:border-cyan-400 hover:text-cyan-200">
                  <Linkedin size={16} /> LinkedIn
                </a>
                <a href="https://github.com/shafiullah2002" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-900/70 px-4 py-2 text-sm text-slate-200 transition hover:border-cyan-400 hover:text-cyan-200">
                  <Github size={16} /> GitHub
                </a>
                <button onClick={copyEmail} className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-900/70 px-4 py-2 text-sm text-slate-200 transition hover:border-cyan-400 hover:text-cyan-200">
                  <Copy size={16} /> {copied ? "Email copied" : "Copy email"}
                </button>
              </div>
            </div>
          </div>

          <form className="rounded-[24px] border border-slate-800 bg-slate-900/70 p-6" action="mailto:shafiniazi554@gmail.com" method="post" encType="text/plain">
            <div className="grid gap-4">
              <input name="name" required placeholder="Your name" className="rounded-2xl border border-slate-700 bg-slate-950/80 px-4 py-3 text-slate-100 outline-none ring-0 transition focus:border-cyan-400" />
              <input type="email" name="email" required placeholder="Your email" className="rounded-2xl border border-slate-700 bg-slate-950/80 px-4 py-3 text-slate-100 outline-none transition focus:border-cyan-400" />
              <input name="subject" required placeholder="Subject" className="rounded-2xl border border-slate-700 bg-slate-950/80 px-4 py-3 text-slate-100 outline-none transition focus:border-cyan-400" />
              <textarea name="message" required rows="6" placeholder="Tell me about the AI product or opportunity" className="rounded-2xl border border-slate-700 bg-slate-950/80 px-4 py-3 text-slate-100 outline-none transition focus:border-cyan-400" />
              <button type="submit" className="rounded-full bg-gradient-to-r from-cyan-500 to-violet-500 px-5 py-3 font-medium text-white transition hover:opacity-90">
                Send Message
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;
