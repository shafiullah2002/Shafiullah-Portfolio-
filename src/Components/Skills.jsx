/* Skills.jsx */
function Skills() {
  const skills = [
    { name: "Web Development", icon: "🌐", color: "text-indigo-600" },
    { name: ".NET Development", icon: "💻", color: "text-blue-600" },
    { name: "Game Development (Unity)", icon: "🎮", color: "text-green-600" },
    { name: "E-Commerce", icon: "🛍️", color: "text-pink-600" },
    { name: "Digital Marketing", icon: "📈", color: "text-yellow-500" },
     { name: "Artificial Intelligence", icon: "🧠", color: "text-purple-600" },
  ];

  return (
    <section
      id="skills"
      className="py-20 px-8 md:px-20 bg-gray-50 dark:bg-gray-800 transition-colors duration-500"
    >
      <h2 className="text-4xl font-bold text-center text-gray-900 dark:text-white mb-12">
        My <span className="text-blue-600 dark:text-yellow-400">Skills</span>
      </h2>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6 text-center">
        {skills.map((skill, index) => (
          <div
            key={index}
            className="bg-white dark:bg-gray-900 rounded-2xl shadow-md hover:shadow-xl p-6 transition-all duration-300"
          >
            <div className={`text-5xl mb-3 ${skill.color}`}>{skill.icon}</div>
            <h3 className="text-gray-900 dark:text-white font-semibold text-lg">
              {skill.name}
            </h3>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
