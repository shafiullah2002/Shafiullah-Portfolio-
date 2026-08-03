/* Experience.jsx */
import { motion } from "framer-motion";

const experiences = [
  {
    company: "OkraSoft",
    role: "C# (.NET Developer)",
    duration: "Jan-2024 - Jul-2024",
    description:
      "At Okrasoft, I developed desktop business systems using C# and SQL Server, focusing on backend design and database optimization for efficient performance.",
  },
  {
    company: "KBSoft",
    role: "Game Development (C# & Unity)",
    duration: "Jan-2025 - Jun-2025",
    description:
      "At KB Soft, I developed 2D and 3D games using Unity and C#, focusing on AI programming and performance optimization for smooth and interactive gameplay.",
  },
  {
    company: "Freelancer",
    role: "Web & Shopify Developer",
    duration: "2023 - present",
    description:
      "As a Freelancer, I designed and developed web and Shopify e-commerce sites, focusing on responsive design and client satisfaction through efficient functionality.",
  },
];

const Experience = () => {
  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, type: "spring" } },
  };

  return (
    <section
      id="experience"
      className="py-20 bg-gray-50 dark:bg-gray-800 transition-colors duration-500"
    >
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-12">
          My <span className="text-blue-600 dark:text-yellow-400">Experience</span>
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.5 }}
              className="p-6 bg-white dark:bg-gray-700 rounded-2xl shadow-md hover:shadow-lg transition-all"
            >
              <h3 className="text-xl font-semibold text-blue-600 dark:text-yellow-400">
                {exp.company}
              </h3>
              <p className="text-gray-500 dark:text-gray-300 mt-1">{exp.role}</p>
              <p className="text-gray-400 dark:text-gray-400 mt-1 italic">{exp.duration}</p>
              <p className="text-gray-700 dark:text-gray-200 mt-3">{exp.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
