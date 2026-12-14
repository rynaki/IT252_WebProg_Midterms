import { useState, useMemo } from "react";
import { projects, galleryImages } from "../data/portfolioData";

export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [activeProject, setActiveProject] = useState(null);

  const categories = ["All", "Web Dev", "UI/UX"];

  const filteredProjects = useMemo(() => {
    if (selectedCategory === "All") return projects;
    return projects.filter((project) => project.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <section id="projects" className="py-16 md:py-20">
      <div className="mb-8">
        <h2 className="text-3xl font-extrabold tracking-tight">
          Projects Showcase
        </h2>
        <p className="text-slate-600 dark:text-slate-400 mt-2">
          Filter by category or click a project to inspect full details.
        </p>
      </div>

      {/* Category Filter Buttons */}
      <div className="flex flex-wrap gap-2.5 mb-8">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
              selectedCategory === category
                ? "bg-[#5F7A61] text-[#FAF6EE] dark:bg-[#8FB397] dark:text-[#131715]"
                : "bg-[#EFE8D8] text-[#4A544B] dark:bg-[#1E2622] dark:text-[#B8C4BA] hover:bg-[#E4DBC6] dark:hover:bg-[#28332D]"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Projects Grid */}
      <div className="grid md:grid-cols-2 gap-6 mb-16">
        {filteredProjects.map((project) => (
          <article
            key={project.id}
            className="p-6 rounded-2xl border border-[#E2D9C5] dark:border-[#27322C] bg-[#FFFDF9] dark:bg-[#1A211D] flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow"
          >
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#5F7A61] dark:text-[#8FB397]">
                {project.category}
              </span>
              <h3 className="text-xl font-bold mt-1">{project.title}</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2 mt-4">
                {project.tech.map((item) => (
                  <span
                    key={item}
                    className="px-2.5 py-0.5 text-xs rounded-md bg-[#F3ECE0] text-[#4E5A50] dark:bg-[#232D28] dark:text-[#B5C4B8]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between mt-6 pt-4 border-t border-[#EFE8D8] dark:border-[#242E29]">
              <button
                onClick={() => setActiveProject(project)}
                className="text-sm font-semibold text-[#4C6B50] dark:text-[#A8CBB0] hover:underline"
              >
                View Details →
              </button>
              {project.link && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noreferrer"
                  className="text-sm text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200"
                >
                  GitHub ↗
                </a>
              )}
            </div>
          </article>
        ))}
      </div>

      {/* Horizontal Scroll Gallery (No Arrow Buttons) */}
      <div>
        <div className="mb-6">
          <h3 className="text-2xl font-bold">Gallery</h3>
        </div>

        <div className="flex gap-4 overflow-x-auto pb-4 scroll-smooth">
          {galleryImages.map((img) => (
            <div
              key={img.id}
              className="min-w-[260px] sm:min-w-[300px] h-48 rounded-2xl overflow-hidden border border-[#E2D9C5] dark:border-[#27322C] bg-[#142030] flex-shrink-0"
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Project Details Modal */}
      {activeProject && (
        <div
          onClick={() => setActiveProject(null)}
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-lg w-full rounded-2xl p-6 bg-[#FFFDF9] dark:bg-[#1A211D] border border-[#E2D9C5] dark:border-[#2F3D36] shadow-xl"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#5F7A61] dark:text-[#8FB397]">
                  {activeProject.category}
                </span>
                <h3 className="text-2xl font-bold mt-1">
                  {activeProject.title}
                </h3>
              </div>
              <button
                onClick={() => setActiveProject(null)}
                className="p-1.5 rounded-lg text-slate-500 hover:bg-[#F3ECE0] dark:hover:bg-[#242E29]"
              >
                ✕
              </button>
            </div>

            <p className="text-slate-600 dark:text-slate-300 mt-4 leading-relaxed">
              {activeProject.details || activeProject.description}
            </p>

            <div className="flex flex-wrap gap-2 mt-5">
              {activeProject.tech.map((item) => (
                <span
                  key={item}
                  className="px-3 py-1 text-xs rounded-full bg-[#E4EDE2] text-[#4C6B50] dark:bg-[#232D28] dark:text-[#A8CBB0]"
                >
                  {item}
                </span>
              ))}
            </div>

            <div className="mt-6 flex justify-end">
              <button
                onClick={() => setActiveProject(null)}
                className="px-5 py-2 rounded-full bg-[#5F7A61] text-[#FAF6EE] dark:bg-[#8FB397] dark:text-[#131715] text-sm font-semibold"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
