import { useState } from "react";
import { motion } from "framer-motion";
import { projects, projectFilters } from "../data/projects";
import ProjectCard from "./ProjectCard";
import ProjectFilter from "./ProjectFilter";

function Projects() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredProjects = projects.filter((project) => {
    if (activeFilter === "All") return true;
    if (activeFilter === "AI") return project.category === "AI";
    if (activeFilter === "RAG") return project.category === "RAG";
    if (activeFilter === "Agentic AI") return project.category === "Agentic AI";
    if (activeFilter === "Full Stack") return project.category === "Full Stack";
    if (activeFilter === "Web Development") return project.category === "Web Development";
    return true;
  });

  const featured = filteredProjects.filter((project) => project.featured);
  const others = filteredProjects.filter((project) => !project.featured);

  return (
    <section id="projects" className="px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">Projects</p>
          <h2 className="text-3xl font-semibold text-white md:text-4xl">AI-first projects and practical product builds</h2>
        </div>

        <ProjectFilter filters={projectFilters} activeFilter={activeFilter} onFilterChange={setActiveFilter} />

        <div className="grid gap-8 lg:grid-cols-2">
          {featured.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>

        {others.length ? (
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} className="mt-10 grid gap-8 lg:grid-cols-2">
            {others.map((project) => (
              <ProjectCard key={project.title} project={project} />
            ))}
          </motion.div>
        ) : null}
      </div>
    </section>
  );
}

export default Projects;
