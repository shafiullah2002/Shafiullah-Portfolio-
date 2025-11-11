import ecoWarrior from "../Images/eco_warrior.png";
import stockSystem from "../Images/stock_system.png";
import eCommerce from "../Images/e_commerce.png";
import razorPay from "../Images/Razorpay.png";
import ticTacToo from "../Images/tic_tac_too.png";
import portfolio from "../Images/Portfolio.png";

function Projects() {
  const projects = [
    {
      title: "Eco-Warrior (3D Unity Game)",
      description:
        "An environmental awareness open-world 3D game built in Unity using C#. Players collect recyclables, plant trees, and fight polluters.",
      image: ecoWarrior, 
      tech: ["Unity", "C#", "Game Design"],
    },
    {
      title: "Inventory Management System (.NET)",
      description:
        "A complete Windows desktop application for managing stock, purchase, sales, and accounts using SQL Server and C# (.NET Framework).",
      image: stockSystem, 
      tech: [".NET", "C#", "SQL Server"],
    },
    {
      title: "E-Commerce Store",
      description:
        "A responsive Shopify store design focused on performance, SEO, and modern UI/UX principles to maximize conversions.",
      image: eCommerce, 
      tech: ["Shopify", "HTML", "CSS"],
    },
    {
      title: "Razorpay Clone (React)",
      description:
        "This website built with React and Tailwind CSS showcasing my development journey, skills, and projects.",
      image: razorPay, 
      tech: ["React", "Tailwind", "Vite"],
    },
    {
      title: "Tic Tac Toe (React Game)",
      description:
        "This game built with JavaScript and CSS showcasing my development journey, skills, and projects.",
      image: ticTacToo, 
      tech: ["HTML", "CSS", "JavaScript"],
    },
    {
      title: "Personal Portfolio (React)",
      description:
        "This portfolio website built with React and Tailwind CSS showcasing my development journey, skills, and projects.",
      image: portfolio, 
      tech: ["React", "Tailwind", "Vite"],
    },
  ];

  return (
    <section
      id="projects"
      className="py-20 px-8 md:px-20 bg-white dark:bg-gray-900 transition-colors duration-500"
    >
      <h2 className="text-4xl font-bold text-center text-gray-900 dark:text-white mb-12">
        My <span className="text-blue-600 dark:text-yellow-400">Projects</span>
      </h2>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
        {projects.map((project, index) => (
          <div
            key={index}
            className="bg-gray-50 dark:bg-gray-800 rounded-2xl shadow-md hover:shadow-xl overflow-hidden transition-all"
          >
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-48 object-cover"
            />

            <div className="p-6 space-y-3">
              <h3 className="text-2xl font-semibold text-gray-900 dark:text-white">
                {project.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {project.tech.map((t, i) => (
                  <span
                    key={i}
                    className="text-sm bg-blue-100 dark:bg-yellow-800 text-blue-700 dark:text-yellow-300 px-3 py-1 rounded-full"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
