import { useState, useEffect } from "react";
import { ArrowUp } from "lucide-react";

function ScrollTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      setVisible(window.scrollY > 300);
    };
    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return visible ? (
    <button aria-label="Back to top" onClick={scrollToTop} className="fixed bottom-6 right-6 rounded-full border border-cyan-400/30 bg-slate-900/90 p-3 text-cyan-200 shadow-lg transition hover:scale-105">
      <ArrowUp size={18} />
    </button>
  ) : null;
}

export default ScrollTop;
