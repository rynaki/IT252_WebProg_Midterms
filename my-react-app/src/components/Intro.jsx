export default function Intro() {
  return (
    <section
      id="intro"
      className="py-20 md:py-28 flex flex-col items-start justify-center"
    >
      <span className="text-sm font-semibold tracking-wider uppercase text-blue-600 dark:text-blue-400">
        Hello, I’m
      </span>
      <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold mt-2 tracking-tight">
        Reyna Mae Nicole V. Cristobal
      </h1>
      <h2 className="text-xl sm:text-2xl font-medium text-slate-600 dark:text-slate-300 mt-3">
        2nd Year IT Student &amp; In Asia Pacific College
      </h2>
      <p className="max-w-xl text-slate-600 dark:text-slate-400 mt-4 leading-relaxed">
        I play games, and I like spending time with my boyfriend and friends.
      <p className="max-w-xl text-slate-600 dark:text-slate-400 mt-4 leading-relaxed">
        I love my dog and cats
      </p>
      <div className="flex flex-wrap gap-4 mt-8">
        <a
          href="#projects"
          className="px-6 py-3 rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-700 transition-colors"
        >
          View Projects
        </a>
        <a
          href="#contact"
          className="px-6 py-3 rounded-lg border border-slate-300 dark:border-slate-700 font-medium hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
        >
          Contact Me
        </a>
      </div>
    </section>
  );
}
