export default function Intro({ setCurrentPage }) {
  return (
    <section
      id="intro"
      className="py-20 md:py-28 flex flex-col items-start justify-center"
    >
      <span className="px-3.5 py-1 rounded-full text-xs font-semibold tracking-wider uppercase bg-[#E4EDE2] text-[#4C6B50] dark:bg-[#1E2923] dark:text-[#A8CBB0] border border-transparent dark:border-[#2F4037]">
        ✨ Welcome to my digital garden
      </span>
      <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold mt-2 tracking-tight">
        Reyna Mae Nicole V. Cristobal
      </h1>
      <h2 className="text-xl sm:text-2xl font-medium text-slate-600 dark:text-slate-300 mt-3">
        2nd Year IT Student &amp; In Asia Pacific College
      </h2>
      <p className="max-w-xl text-slate-600 dark:text-slate-400 mt-4 leading-relaxed">
        Welcome to my personal portfolio!
      </p>
      <p className="max-w-xl text-slate-600 dark:text-slate-400 mt-4 leading-relaxed">
        I love my dog and cats, I play games, and I like spending time with my boyfriend and friends.
      </p>
      <div className="flex flex-wrap gap-4 mt-8">
        <button
          onClick={() => setCurrentPage("projects")}
          className="px-6 py-3 rounded-full bg-[#5F7A61] text-[#FAF6EE] dark:bg-[#8FB397] dark:text-[#131715] font-semibold hover:bg-[#4E6650] dark:hover:bg-[#A3C4AA] transition-colors shadow-sm"
        >
          Explore Projects
        </button>
        <button
          onClick={() => setCurrentPage("contact")}
          className="px-6 py-3 rounded-full border border-[#D4C9B0] dark:border-[#324039] bg-[#FFFDF9] dark:bg-[#1B221E] font-medium hover:bg-[#F3ECE0] dark:hover:bg-[#242E29] transition-colors"
        >
          Say Hello
        </button>
      </div>

      <div className="mt-10 w-full max-w-xs sm:max-w-sm aspect-[4/3] rounded-2xl overflow-hidden border border-[#D4C9B0] dark:border-[#324039] bg-[#FFFDF9] dark:bg-[#1B221E] shadow-sm">
        <img
          src="./Img (1).jpg"
          alt="Featured photo"
          className="w-full h-full object-cover"
        />
      </div>
    </section>
  );
}
