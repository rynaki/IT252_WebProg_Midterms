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
      className="py-16 border-t border-slate-200 dark:border-slate-800 space-y-20"
    >
      {/* 1. PROJECTS SHOWCASE */}
      <div>
        <h2 className="text-3xl font-bold">Projects Showcase</h2>
        <p className="text-slate-600 dark:text-slate-400 mt-2">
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
                  ? "bg-blue-600 text-white"
                  : "bg-slate-200 dark:bg-slate-800 hover:opacity-80"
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
                className="p-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex flex-col justify-between"
              >
                <div>
                  <span className="text-xs font-semibold uppercase text-blue-600 dark:text-blue-400">
                    {category}
                  </span>
                  <h3 className="text-xl font-bold mt-1">{title}</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400 mt-2">
                    {description}
                  </p>
                  <div className="
