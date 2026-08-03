function Education() {
  return (
    <section className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl rounded-[32px] border border-white/10 bg-slate-950/70 p-6 shadow-[0_0_0_1px_rgba(255,255,255,0.04),0_20px_60px_rgba(2,8,23,0.38)] sm:p-8 lg:p-10">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">Education</p>
            <h2 className="text-3xl font-semibold text-white md:text-4xl">Bachelor of Science in Computer Science</h2>
            <p className="mt-3 text-lg text-slate-300">University of Mianwali • 2021 – 2025</p>
          </div>
          <div className="rounded-[24px] border border-slate-800 bg-slate-900/70 p-6 text-slate-300">
            <p className="leading-8">
              Completed a Bachelor of Science in Computer Science with a strong foundation in programming, databases, object-oriented programming, software development, web development, artificial intelligence, and problem-solving.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {[
                "Artificial Intelligence",
                "Machine Learning",
                "Programming",
                "Databases",
                "Object-Oriented Programming",
                "Software Engineering",
                "Web Development",
                "Data Structures",
              ].map((topic) => (
                <span key={topic} className="rounded-full border border-slate-700 bg-slate-950/80 px-3 py-1 text-sm text-slate-200">
                  {topic}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Education;
