import Shafiullah from "../Images/shafiullah.png";
import CV from '../assets/ShafiullahKhanCV.pdf'
function Hero() {
  return (
    <section className="flex flex-col-reverse md:flex-row items-center justify-between px-8 md:px-20 py-20 bg-gray-50 dark:bg-gray-900 transition-colors duration-500">
      {/* Left Side: Text Content */}
      <div className="text-center md:text-left space-y-5">
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white">
          Hi, I’m <span className="text-blue-600 dark:text-yellow-400">Muhammad Shafiullah Khan</span>
        </h1>
        <h2 className="text-2xl text-gray-700 dark:text-gray-300">
          Web Developer | Game Developer | .NET Developer | Digital Marketer
        </h2>
        <p className="text-gray-600 dark:text-gray-400 max-w-md">
          I design and build powerful web, desktop, and game solutions using the latest
          technologies. Let’s create something amazing together!
        </p>

        <div className="flex justify-center md:justify-start gap-4">
          <a
            href="#contact"
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all"
          >
            Hire Me
          </a>
          <a
            href={CV}
            download
            className="px-6 py-2 border-2 border-blue-600 text-blue-600 dark:border-yellow-400 dark:text-yellow-400 rounded-lg hover:bg-blue-600 hover:text-white dark:hover:bg-yellow-400 dark:hover:text-black transition-all"
          >
            Download CV
          </a>
        </div>
      </div>

      {/* Right Side: Profile Image */}
      <div className="mb-10 md:mb-0">
        <img
          src={Shafiullah}
          alt="Profile"
          className="w-52 h-52 md:w-72 md:h-72 rounded-full object-cover border-4 border-blue-600 dark:border-yellow-400 shadow-lg"
        />
      </div>
    </section>
  );
}

export default Hero;
