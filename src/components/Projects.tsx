type Project = {
  title: string;
  description: string;
  technologies: string[];
  liveUrl: string;
  githubUrl?: string;
  status: string;
};
const projects: Project[] = [
  {
    title: "WorkNest",
    description:
      "A job application tracking platform that helps users manage their job applications, monitor application statuses, and stay organized throughout their job search.",
    technologies: ["React", "TypeScript", "Tailwind CSS"],
    liveUrl: "https://worknest-seven-virid.vercel.app/", // Add your WorkNest Vercel link here
    status: "In progress",
  },
  {
    title: "TaskFlow",
    description:
      "A task management application designed to help users organize tasks, manage priorities, and stay productive.",
    technologies: ["React", "TypeScript", "Tailwind CSS"],
    liveUrl: "https://personal-task-manager-five-plum.vercel.app/",
    status: "In progress",
  },
  {
    title: "Mpay",
    description:
      "A payment-focused project exploring a clean interface and a simple, user-friendly digital payment experience.",
    technologies: ["React", "TypeScript", "Tailwind CSS"],
    liveUrl: "https://m-pay-l9n9.vercel.app/", // Add your Mpay Vercel link here
    status: "In progress",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-violet-300">
            My Work
          </p>

          <h2 className="text-3xl font-bold text-white md:text-5xl">
            Featured Projects
          </h2>

          <p className="mt-4 max-w-2xl text-slate-400">
            A selection of projects I have built while developing my skills as a
            software developer.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <article
              key={project.title}
              className="flex flex-col rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition hover:-translate-y-1 hover:border-violet-400/40"
            >
              <div className="mb-5 flex items-start justify-between gap-3">
                <h3 className="text-xl font-bold text-white">
                  {project.title}
                </h3>

                <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-slate-400">
                  {project.status}
                </span>
              </div>

              <p className="mb-6 flex-1 leading-7 text-slate-400">
                {project.description}
              </p>

              <div className="mb-6 flex flex-wrap gap-2">
                {project.technologies.map((technology) => (
                  <span
                    key={technology}
                    className="rounded-lg bg-violet-500/10 px-3 py-1.5 text-xs text-violet-200"
                  >
                    {technology}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap gap-3 border-t border-white/10 pt-5">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-lg bg-violet-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-violet-400"
                  >
                    Live Demo ↗
                  </a>
                )}

                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-lg border border-white/15 px-4 py-2 text-sm font-semibold text-slate-200 transition hover:border-violet-300 hover:text-violet-200"
                  >
                    GitHub ↗
                  </a>
                )}

                {!project.liveUrl && !project.githubUrl && (
                  <span className="text-sm text-slate-500">
                    Links coming soon
                  </span>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
