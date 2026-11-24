
const skills = [
  "HTML5",
  "CSS3",
  "JavaScript",
  "TypeScript",
  "React",
  "Tailwind CSS",
  "Node.js",
  "Git & GitHub",
];

const process = [
  "Discovery, strategy, and product thinking",
  "Design systems, UI polish, and visual consistency",
  "Development, optimization, and responsive delivery",
];

export default function Expertise() {
  return (
    <section id="skills" className="mx-auto max-w-6xl px-6 py-24">
      <p className="text-sm uppercase tracking-[0.3em] text-violet-300">
        Expertise
      </p>

      <h2 className="mt-4 text-4xl font-bold md:text-5xl">
        Building product-minded interfaces with a sharp design sense.
      </h2>

      <div className="mt-10 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="grid gap-4 sm:grid-cols-2">
          {skills.map((skill) => (
            <div
              key={skill}
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 text-center font-semibold text-slate-100 transition duration-200 hover:-translate-y-1 hover:border-violet-400/70 hover:bg-violet-500/5 hover:shadow-[0_15px_30px_rgba(168,85,247,0.12)]"
            >
              {skill}
            </div>
          ))}
        </div>

        <div className="rounded-3xl border border-violet-500/20 bg-slate-900/80 p-6 shadow-[0_20px_40px_rgba(109,40,217,0.12)]">
          <p className="text-sm uppercase tracking-[0.25em] text-violet-300">
            Process
          </p>

          <div className="mt-6 space-y-5">
            {process.map((step, index) => (
              <div key={step} className="flex items-start gap-4">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-violet-500/20 text-sm font-bold text-violet-200">
                  {index + 1}
                </span>

                <p className="text-base text-slate-200">{step}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
