function ProjectFilter({ filters, activeFilter, onFilterChange }) {
  return (
    <div className="mb-10 flex flex-wrap justify-center gap-3">
      {filters.map((filter) => {
        const isActive = activeFilter === filter;
        return (
          <button
            key={filter}
            onClick={() => onFilterChange(filter)}
            className={`rounded-full border px-4 py-2 text-sm font-medium transition ${
              isActive
                ? "border-cyan-400 bg-cyan-500/15 text-cyan-200 shadow-[0_0_30px_rgba(34,211,238,0.18)]"
                : "border-slate-700 bg-slate-900/70 text-slate-300 hover:border-slate-500 hover:text-white"
            }`}
          >
            {filter}
          </button>
        );
      })}
    </div>
  );
}

export default ProjectFilter;
