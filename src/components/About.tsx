
const highlights = [
  {
    title: "Clean Code",
    description:
      "Writing organized, reusable, and maintainable code.",
  },
  {
    title: "Responsive Design",
    description:
      "Building interfaces that work smoothly across different screen sizes.",
  },
  {
    title: "Continuous Learning",
    description:
      "Improving my skills by building projects and exploring new technologies.",
  },
];

export default function About() {
  return (
    <section id="about" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        {/* Section heading */}
        <div className="mb-12">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-violet-300">
            Get to Know Me
          </p>

          <h2 className="text-3xl font-bold text-white md:text-5xl">
            About Me
          </h2>
        </div>

        <div className="grid items-start gap-12 md:grid-cols-2">
          {/* About text */}
          <div>
            <h3 className="mb-6 text-2xl font-semibold leading-snug text-white md:text-3xl">
              Creating with purpose.
              <span className="block text-violet-300">
                Learning every day.
              </span>
            </h3>

            <p className="mb-5 leading-8 text-slate-300">
              I build engaging web experiences that bring ideas to life.
              My focus is on clear, intuitive design and reliable
              functionality that feels great on every screen.
            </p>

            <p className="mb-5 leading-8 text-slate-400">
              I work with technologies such as HTML, CSS, JavaScript,
              React, TypeScript, and Tailwind CSS to build responsive
              and user-friendly web experiences.
            </p>

            <p className="leading-8 text-slate-400">
              I continue to grow my skills by building projects,
              exploring technologies, and solving problems. I'm
              excited to collaborate with people who want to build
              meaningful things.
            </p>
          </div>

          {/* Highlights */}
          <div className="space-y-4">
            {highlights.map((item, index) => (
              <div
                key={item.title}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition hover:border-violet-400/40 hover:bg-white/[0.05]"
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-violet-400/20 bg-violet-500/10 text-lg font-bold text-violet-300">
                    0{index + 1}
                  </div>

                  <div>
                    <h4 className="mb-2 text-lg font-semibold text-white">
                      {item.title}
                    </h4>

                    <p className="leading-7 text-slate-400">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
