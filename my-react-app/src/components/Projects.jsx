import { useState, useMemo, useRef } from "react";
import { projects, galleryImages } from "../data/portfolioData";

export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [activeProject, setActiveProject] = useState(null);
  const galleryRef = useRef(null);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === "All") return projects;
    return projects.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  const scrollGallery = (direction) => {
    if (!galleryRef.current) return;
    const scrollAmount = 340;
    galleryRef.current.scrollBy({
      left: direction === "left" ? -scrollAmount : scrollAmount,
      behavior: "smooth",
    });
  };

  return (
    <section
      id="projects"
      className="py-16 border-t border-[#E5DEC9] dark:border-[#26302B] space-y-20"
    >
      {/* 1. PROJECTS SHOWCASE */}
      <div>
        <h2 className="text-3xl font-bold text-[#2E2620] dark:text-[#F6F2EA]">
          Projects Showcase
        </h2>
        <p className="text-[#5C4F42] dark:text-[#B4C0B8] mt-2">
          Filter by category or click a project to inspect full details.
        </p>

        {/* Category Filter Buttons */}
        <div className="flex flex-wrap gap-2 mt-6 mb-8">
          {["All", "Web Dev", "UI/UX"].map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition ${
                selectedCategory === cat
                  ? "bg-[#5F7A61] text-[#FAF6EE] dark:bg-[#8FB397] dark:text-[#131715]"
                  : "bg-[#EFE8D8] text-[#4A3F35] dark:bg-[#1E2622] dark:text-[#C5D1C8] hover:opacity-85"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Mapped Project Cards */}
        <div className="grid md:grid-cols-2 gap-6">
          {filteredProjects.map((project) => {
            const { id, title, category, description, tech, github } = project;
            return (
              <div
                key={id}
                className="p-6 rounded-2xl border border-[#E5DEC9] dark:border-[#2A3630] bg-[#FFFDF9] dark:bg-[#1B221E] flex flex-col justify-between shadow-xs"
              >
                <div>
                  <span className="text-xs font-semibold uppercase text-[#5F7A61] dark:text-[#E6C79C]">
                    {category}
                  </span>
                  <h3 className="text-xl font-bold mt-1">{title}</h3>
                  <p className="text-sm text-[#5C4F42] dark:text-[#B4C0B8] mt-2">
                    {description}
                  </p>
                  <div className="flex flex-wrap gap-2 mt-4">
                    {tech.map((item) => (
                      <span
                        key={item}
                        className="text-xs px-2.5 py-1 rounded-full bg-[#F3ECE0] text-[#5C4F42] dark:bg-[#242E29] dark:text-[#C5D1C8] font-medium"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between mt-6 pt-4 border-t border-[#EFE8D8] dark:border-[#26302B]">
                  <button
                    onClick={() => setActiveProject(project)}
                    className="text-sm font-semibold text-[#5F7A61] dark:text-[#A8CBB0] hover:underline"
                  >
                    View Details →
                  </button>
                  <a
                    href={github}
                    target="_blank"
                    rel="noreferrer"
                    className="text-sm text-[#7A6B5D] hover:text-[#3B322C] dark:text-[#96A69B] dark:hover:text-[#F6F2EA]"
                  >
                    GitHub ↗
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 2. SCROLLING GALLERY (IMAGES ONLY) */}
      <div id="gallery" className="pt-12 border-t border-[#E5DEC9] dark:border-[#26302B]">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-[#2E2620] dark:text-[#F6F2EA]">
            Gallery
          </h2>
          <div className="flex gap-2">
            <button
              onClick={() => scrollGallery("left")}
              className="px-3.5 py-1.5 rounded-full border border-[#D4C9B0] dark:border-[#324039] bg-[#FFFDF9] dark:bg-[#1B221E] text-sm font-bold hover:bg-[#EFE8D8] dark:hover:bg-[#242E29]"
              aria-label="Scroll left"
            >
              ←
            </button>
            <button
              onClick={() => scrollGallery("right")}
              className="px-3.5 py-1.5 rounded-full border border-[#D4C9B0] dark:border-[#324039] bg-[#FFFDF9] dark:bg-[#1B221E] text-sm font-bold hover:bg-[#EFE8D8] dark:hover:bg-[#242E29]"
              aria-label="Scroll right"
            >
              →
            </button>
          </div>
        </div>

        <div
          ref={galleryRef}
          className="flex gap-4 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-4"
        >
          {galleryImages.map(({ id, image }) => (
            <div
              key={id}
              className="min-w-[280px] sm:min-w-[340px] snap-start rounded-2xl overflow-hidden border border-[#E5DEC9] dark:border-[#2A3630] shrink-0 shadow-xs"
            >
              <img
                src={image}
                alt={`Gallery ${id}`}
                className="w-full h-56 object-cover"
              />
            </div>
          ))}
        </div>
      </div>

      {/* PROJECT DETAILS MODAL */}
      {activeProject && (
        <div
          className="fixed inset-0 bg-[#0D100E]/70 backdrop-blur-xs flex items-center justify-center p-4 z-50"
          onClick={() => setActiveProject(null)}
        >
          <div
            className="bg-[#FAF6EE] dark:bg-[#1B221E] border border-[#E5DEC9] dark:border-[#324039] p-6 rounded-2xl max-w-md w-full shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <span className="text-xs font-semibold uppercase text-[#5F7A61] dark:text-[#E6C79C]">
              {activeProject.category}
            </span>
            <h3 className="text-2xl font-bold mt-1">{activeProject.title}</h3>
            <p className="mt-3 text-sm text-[#5C4F42] dark:text-[#C5D1C8] leading-relaxed">
              {activeProject.details}
            </p>

            <div className="flex flex-wrap gap-2 mt-4">
              {activeProject.tech.map((t) => (
                <span
                  key={t}
                  className="text-xs px-2.5 py-1 rounded-full bg-[#EFE8D8] dark:bg-[#242E29]"
                >
                  {t}
                </span>
              ))}
            </div>

            <div className="flex gap-3 mt-6">
              <a
                href={activeProject.github}
                target="_blank"
                rel="noreferrer"
                className="flex-1 text-center py-2 rounded-full border border-[#D4C9B0] dark:border-[#324039] text-sm font-medium hover:bg-[#EFE8D8] dark:hover:bg-[#242E29]"
              >
                Source Code
              </a>
              <button
                onClick={() => setActiveProject(null)}
                className="flex-1 py-2 rounded-full bg-[#5F7A61] text-[#FAF6EE] dark:bg-[#8FB397] dark:text-[#131715] text-sm font-semibold hover:bg-[#4E6650]"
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
