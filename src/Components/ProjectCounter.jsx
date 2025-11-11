import { useEffect, useState, useRef } from "react";
import { motion, useAnimation } from "framer-motion";

function ProjectCounter() {
  const counters = [
    { label: "Projects Completed", value: 10 },
    { label: "Years of Experience", value: 2 },
    { label: "Clients Served", value: 5 },
    { label: "Unity Games", value: 3 },
  ];

  const [counts, setCounts] = useState(counters.map(() => 0));
  const [startCount, setStartCount] = useState(false);
  const counterRef = useRef(null);
  const controls = useAnimation();

  // Animate when section comes into view
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStartCount(true);
          controls.start("visible");
          observer.disconnect();
        }
      },
      { threshold: 0.5 }
    );

    if (counterRef.current) observer.observe(counterRef.current);

    return () => observer.disconnect();
  }, [controls]);

  // Increment numbers
  useEffect(() => {
    if (!startCount) return;
    const interval = setInterval(() => {
      setCounts((prev) =>
        prev.map((count, index) => {
          if (count < counters[index].value) return count + 1;
          return count;
        })
      );
    }, 100);

    return () => clearInterval(interval);
  }, [startCount]);

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, type: "spring" } },
  };

  return (
    <section
      ref={counterRef}
      className="py-20 bg-gray-100 dark:bg-gray-900 transition-colors duration-500"
    >
      <div className="max-w-6xl mx-auto px-6 text-center grid grid-cols-2 md:grid-cols-4 gap-8">
        {counters.map((counter, index) => (
          <motion.div
            key={index}
            variants={cardVariants}
            initial="hidden"
            animate={controls}
            className="p-6 bg-white dark:bg-gray-800 rounded-xl shadow-md"
          >
            <h3 className="text-4xl font-bold text-blue-600 dark:text-yellow-400">
              {counts[index]}+
            </h3>
            <p className="text-gray-700 dark:text-gray-300 mt-2">{counter.label}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default ProjectCounter;
