import { skills } from "../data/portfolioData";

export default function About() {
  return (
    <section
      id="about"
      className="py-16 border-t border-slate-200 dark:border-slate-800"
    >
      <h2 className="text-3xl font-bold">About &amp; Skills</h2>
      <p className="mt-4 max-w-2xl text-slate-600 dark:text-slate-300 leading-relaxed">
        I am an Information Technology student. I build accessible,
        component-driven interfaces with clean visual hierarchy. I can draw, a bit.
      </p>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mt-8">
        {skills.map(({ id, name, category }) => (
          <div
            key={id}
            className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900"
          >
            <span className="text-xs font-semibold text-blue-600 dark:text-blue-400">
              {category}
            </span>
            <p className="font-bold mt-1">{name}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
