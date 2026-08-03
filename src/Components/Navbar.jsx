import { useState } from "react";

const Navbar = ({ darkMode, setDarkMode }) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <nav className="bg-white dark:bg-gray-900 shadow-md fixed w-full z-50 transition-colors duration-500">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        
        <div
          onClick={handleScrollToTop}
          className="text-2xl font-bold text-blue-600 dark:text-yellow-400 cursor-pointer"
        >
          Shafi Niazi
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-8">
          <button
            onClick={handleScrollToTop}
            className="text-gray-800 dark:text-gray-200 hover:text-blue-600 dark:hover:text-yellow-400 transition"
          >
            Home
          </button>
          <a
            href="#skills"
            className="text-gray-800 dark:text-gray-200 hover:text-blue-600 dark:hover:text-yellow-400 transition"
          >
            Skills
          </a>
          <a
            href="#experience"
            className="text-gray-800 dark:text-gray-200 hover:text-blue-600 dark:hover:text-yellow-400 transition"
          >
            Experience
          </a>
          <a
            href="#projects"
            className="text-gray-800 dark:text-gray-200 hover:text-blue-600 dark:hover:text-yellow-400 transition"
          >
            Projects
          </a>
          <a
            href="#about"
            className="text-gray-800 dark:text-gray-200 hover:text-blue-600 dark:hover:text-yellow-400 transition"
          >
            About
          </a>
          <a
            href="#contact"
            className="text-gray-800 dark:text-gray-200 hover:text-blue-600 dark:hover:text-yellow-400 transition"
          >
            Contact
          </a>
        </div>

        {/* Dark Mode Toggle */}
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="ml-4 p-2 rounded-full bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-yellow-400 hover:bg-gray-300 dark:hover:bg-gray-600 transition"
        >
          {darkMode ? "☀️" : "🌙"}
        </button>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-gray-800 dark:text-gray-200 focus:outline-none"
          >
            {isOpen ? "✖" : "☰"}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white dark:bg-gray-900 px-6 py-4 space-y-3">
          <button
            onClick={() => {
              handleScrollToTop();
              setIsOpen(false);
            }}
            className="block w-full text-left text-gray-800 dark:text-gray-200 hover:text-blue-600 dark:hover:text-yellow-400"
          >
            Home
          </button>
          <a
            href="#skills"
            onClick={() => setIsOpen(false)}
            className="block text-gray-800 dark:text-gray-200 hover:text-blue-600 dark:hover:text-yellow-400"
          >
            Skills
          </a>
          <a
            href="#experience"
            onClick={() => setIsOpen(false)}
            className="block text-gray-800 dark:text-gray-200 hover:text-blue-600 dark:hover:text-yellow-400"
          >
            Experience
          </a>
          <a
            href="#projects"
            onClick={() => setIsOpen(false)}
            className="block text-gray-800 dark:text-gray-200 hover:text-blue-600 dark:hover:text-yellow-400"
          >
            Projects
          </a>
          <a
            href="#about"
            onClick={() => setIsOpen(false)}
            className="block text-gray-800 dark:text-gray-200 hover:text-blue-600 dark:hover:text-yellow-400"
          >
            About
          </a>
          <a
            href="#contact"
            onClick={() => setIsOpen(false)}
            className="block text-gray-800 dark:text-gray-200 hover:text-blue-600 dark:hover:text-yellow-400"
          >
            Contact
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
