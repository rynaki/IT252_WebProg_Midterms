import { useState } from "react";

export default function Navbar({ darkMode, setDarkMode }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { label: "Intro", href: "#intro" },
    { label: "About", href: "#about" },
    { label: "Projects", href: "#projects" },
    { label: "Gallery", href: "#gallery" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#FAF6EE]/90 dark:bg-[#131715]/90 backdrop-blur border-b border-[#E5DEC9] dark:border-[#26302B]">
      <nav className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <a
          href="#intro"
          className="text-lg font-bold tracking-tight text-[#5F7A61] dark:text-[#A8CBB0]"
        >
          🌿 Reyna.dev
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#5C4F42] dark:text-[#C5D1C8] hover:text-[#5F7A61] dark:hover:text-[#A8CBB0] transition-colors"
            >
              {link.label}
            </a>
          ))}
          <button
            onClick={() => setDarkMode((prev) => !prev)}
            className="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-[#EFE8D8] text-[#4A3F35] dark:bg-[#1E2622] dark:text-[#E6C79C] border border-[#DFD5BC] dark:border-[#324039] hover:opacity-85 transition"
            aria-label="Toggle theme"
          >
            {darkMode ? "☀️ Sunny Meadow" : "🌙 Starlit Forest"}
          </button>
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            onClick={() => setDarkMode((prev) => !prev)}
            className="px-3 py-1.5 rounded-full text-xs font-semibold bg-[#EFE8D8] dark:bg-[#1E2622] dark:text-[#E6C79C] border border-[#DFD5BC] dark:border-[#324039]"
          >
            {darkMode ? "☀️" : "🌙"}
          </button>
          <button
            onClick={() => setMenuOpen((prev) => !prev)}
            className="p-2 rounded-xl border border-[#DFD5BC] dark:border-[#324039] text-sm font-bold"
            aria-label="Toggle navigation menu"
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <div className="md:hidden px-4 pb-4 pt-2 space-y-2 border-b border-[#E5DEC9] dark:border-[#26302B] bg-[#FAF6EE] dark:bg-[#131715]">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="block py-2 text-sm font-medium hover:text-[#5F7A61] dark:hover:text-[#A8CBB0]"
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
