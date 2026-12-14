import { skills } from "../data/portfolioData";

export default function About() {
  return (
    <section
      id="about"
      className="py-16 border-t border-[#E5DEC9] dark:border-[#26302B]"
    >
      <h2 className="text-3xl font-bold text-[#2E2620] dark:text-[#F6F2EA]">
        About &amp; Skills
      </h2>
      <p className="mt-4 max-w-2xl text-[#5C4F42] dark:text-[#B4C0B8] leading-relaxed">
        I am an Information Technology student. I build accessible,
        component-driven interfaces with clean visual hierarchy. I can draw, a bit.
      </p>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mt-8">
        {skills.map(({ id, name, category }) => (
          <div
            key={id}
            className="p-4 rounded-2xl border border-[#E5DEC9] dark:border-[#2A3630] bg-[#FFFDF9] dark:bg-[#1B221E] shadow-xs"
          >
            <span className="text-xs font-semibold text-[#5F7A61] dark:text-[#A8CBB0]">
              {category}
            </span>
            <p className="font-bold mt-1">{name}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
