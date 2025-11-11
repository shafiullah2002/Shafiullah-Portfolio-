import { useState, useEffect } from "react";

const WhatsappButton = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) setVisible(true);
      else setVisible(false);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const whatsappNumber = "+923225039069";

  return (
    <>
      {visible && (
        <a
          href={`https://wa.me/${whatsappNumber.replace(/\+/g, "")}`}
          target="_blank"
          rel="noopener noreferrer"
          className="fixed bottom-8 left-8 bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-lg transition-all transform duration-500 ease-in-out translate-x-0"
        >
          {/* WhatsApp Icon (SVG) */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="M12.04 2.01c-5.52 0-9.99 4.47-9.99 9.99 0 1.77.46 3.42 1.25 4.87L2 22l5.31-1.39c1.42.78 3.03 1.23 4.73 1.23 5.52 0 9.99-4.47 9.99-9.99s-4.47-9.99-9.99-9.99zm5.45 14.62c-.24.67-1.38 1.26-1.96 1.34-.52.08-1.17.12-2.35-.33-3.5-1.23-5.76-5.16-5.92-5.41-.16-.25-1.33-2.1-1.33-3.99 0-1.89.97-2.82 1.31-3.2.34-.38.75-.49 1-.49.26 0 .51 0 .73.01.23.01.54-.09.84.63.29.72.97 2.48 1.06 2.66.09.18.14.39.02.63-.12.24-.18.39-.36.61-.18.21-.38.47-.54.63-.16.16-.33.35-.15.68.18.33.79 1.3 1.7 2.1 1.17 1.1 2.14 1.42 2.47 1.58.33.16.53.13.73-.08.2-.21.87-1.01 1.1-1.36.23-.34.46-.29.77-.18.31.11 1.95.92 2.28 1.09.33.18.55.27.63.42.08.15.08.87-.16 1.54z"/>
          </svg>
        </a>
      )}
    </>
  );
};

export default WhatsappButton;
