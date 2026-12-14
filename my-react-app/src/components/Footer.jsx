export default function Footer() {
  return (
    <footer className="border-t border-[#E5DEC9] dark:border-[#26302B] py-8 mt-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-[#7A6B5D] dark:text-[#96A69B]">
        <p>
          © {new Date().getFullYear()} Reyna Cristobal. Built with React, Vite
          &amp; Tailwind CSS.
        </p>
        <div className="flex gap-6">
          <a
            href="https://github.com/rynaki"
            target="_blank"
            rel="noreferrer"
            className="hover:text-[#5F7A61] dark:hover:text-[#A8CBB0]"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/reyna-cristobal-8b2197378/"
            target="_blank"
            rel="noreferrer"
            className="hover:text-[#5F7A61] dark:hover:text-[#A8CBB0]"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}
