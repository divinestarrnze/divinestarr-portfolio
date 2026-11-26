const skills = [
  "HTML5",
  "CSS3",
  "JavaScript",
  "React",
  "Tailwind CSS",
  "TypeScript",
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
      <p className="text-sm font-semibold uppercase tracking-[0.3em] text-violet-300">
        Expertise
      </p>

      <h2 className="mt-4 max-w-3xl text-3xl font-bold leading-tight text-white md:text-5xl">
        Building product-minded interfaces with a sharp design sense.
      </h2>

      <div className="mt-10 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <ul aria-label="Technical skills" className="grid gap-4 sm:grid-cols-2">
          {skills.map((skill) => (
            <li
              key={skill}
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 text-center text-sm font-semibold text-slate-100 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] transition duration-200 hover:-translate-y-1 hover:border-violet-400/70 hover:bg-violet-500/5 hover:shadow-[0_15px_30px_rgba(168,85,247,0.12)] md:text-base"
            >
              {skill}
            </li>
          ))}
        </ul>

        <div className="h-fit rounded-3xl border border-violet-500/20 bg-slate-900/80 p-6 shadow-[0_20px_40px_rgba(109,40,217,0.12)]">
          <p className="text-sm uppercase tracking-[0.25em] text-violet-300">
            Process
          </p>

          <ol className="mt-6 space-y-5">
            {process.map((step, index) => (
              <li key={step} className="flex items-start gap-4">
                <span
                  aria-hidden="true"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-violet-400/20 bg-violet-500/20 text-sm font-bold text-violet-200"
                >
                  {index + 1}
                </span>

                <p className="pt-1 text-sm leading-6 text-slate-200 md:text-base">
                  {step}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
