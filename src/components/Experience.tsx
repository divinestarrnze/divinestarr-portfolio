const experience = [
  {
    period: "2025 — Present",
    role: "Frontend Developer",
    company: "Freelance / Independent Projects",
    description:
      "Designing and shipping polished frontend experiences for startups and product teams, improving consistency, responsiveness, and user experience across digital products.",
  },
];

export default function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-6xl px-6 py-24">
      <p className="text-sm uppercase tracking-[0.3em] text-violet-300">
        Experience
      </p>

      <h2 className="mt-4 text-4xl font-bold md:text-5xl">
        A track record of thoughtful execution.
      </h2>

      <div className="mt-10 space-y-6">
        {experience.map((item) => (
          <div
            key={item.role}
            className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 shadow-[0_18px_30px_rgba(15,23,42,0.22)] md:p-8"
          >
            <p className="text-violet-300">{item.period}</p>

            <h3 className="mt-2 text-2xl font-bold text-white">{item.role}</h3>

            <p className="mt-1 text-slate-400">{item.company}</p>

            <p className="mt-4 max-w-3xl text-base leading-8 text-slate-300">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
