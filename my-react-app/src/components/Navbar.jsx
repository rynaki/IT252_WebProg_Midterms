import { useState } from "react";

export default function Navbar({
  darkMode,
  setDarkMode,
  currentPage,
  setCurrentPage,
}) {
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "projects", label: "Projects" },
    { id: "contact", label: "Contact" },
  ];

  const handleNavClick = (pageId) => {
    setCurrentPage(pageId);
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <header className="sticky top-0 z-40 backdrop-blur-md bg-[#FAF6EE]/85 dark:bg-[#131715]/85 border-b border-[#E5DEC9] dark:border-[#242E29]">
      <nav className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
        <button
          onClick={() => handleNavClick("home")}
          className="font-extrabold text-lg tracking-tight text-[#4C6B50] dark:text-[#A8CBB0]"
        >
          rynaki.dev
        </button>

        <div className="hidden md:flex items-center gap-6">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`text-sm font-medium transition-colors ${
                currentPage === item.id
                  ? "text-[#4C6B50] dark:text-[#A8CBB0] font-bold underline underline-offset-8"
                  : "text-slate-600 dark:text-slate-300 hover:text-[#4C6B50] dark:hover:text-[#A8CBB0]"
              }`}
            >
              {item.label}
            </button>
          ))}

          <button
            onClick={() => setDarkMode(!darkMode)}
            className="px-3.5 py-1.5 rounded-full text-xs font-semibold border border-[#D4C9B0] dark:border-[#324039] bg-[#FFFDF9] dark:bg-[#1B221E] hover:bg-[#F3ECE0] dark:hover:bg-[#242E29] transition-colors"
          >
            {darkMode ? "☀️ Sunny Meadow" : "🌙 Starlit Forest"}
          </button>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="px-3 py-1.5 rounded-full text-xs font-semibold border border-[#D4C9B0] dark:border-[#324039] bg-[#FFFDF9] dark:bg-[#1B221E]"
          >
            {darkMode ? "☀️" : "🌙"}
          </button>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle Menu"
            className="p-2 rounded-lg border border-[#D4C9B0] dark:border-[#324039]"
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div className="md:hidden px-6 py-4 flex flex-col gap-3 border-t border-[#E5DEC9] dark:border-[#242E29] bg-[#FAF6EE] dark:bg-[#131715]">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`text-left py-1 text-sm font-medium ${
                currentPage === item.id
                  ? "text-[#4C6B50] dark:text-[#A8CBB0] font-bold"
                  : "text-slate-600 dark:text-slate-300"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </header>
  );
}
