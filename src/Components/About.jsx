import Shafiullah from "../Images/shafiullah.png";
function About() {
  return (
    <section
      id="about"
      className="py-20 px-8 md:px-20 bg-gray-50 dark:bg-gray-800 transition-colors duration-500"
    >
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-10">
        {/* Image */}
        <div className="flex-shrink-0">
          <img
            src={Shafiullah}
            alt="Profile"
            className="w-64 h-64 md:w-72 md:h-72 rounded-xl object-cover border-4 border-blue-600 dark:border-yellow-400 shadow-lg"
          />
        </div>

        {/* Text */}
        <div className="space-y-6 text-center md:text-left">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white">
            About <span className="text-blue-600 dark:text-yellow-400">Me</span>
          </h2>
          <p className="text-gray-600 dark:text-gray-300 text-lg">
            Hi! I’m Muhammad Shafiullah Khan, a passionate web developer. I
            specialize in building responsive and dynamic web applications using
            HTML, CSS, JavaScript, React, Tailwind CSS, and Firebase. My goal is
            to create modern, user-friendly, and impactful web solutions.
          </p>
          <p className="text-gray-600 dark:text-gray-300 text-lg">
            With 2+ years of experience, I have delivered multiple web projects
            from concept to deployment, including e-commerce platforms,
            dashboards, and interactive websites. I love learning new
            technologies and constantly improving my skills to build the best
            digital experiences.
          </p>
        </div>
      </div>
    </section>
  );
}

export default About;
