const stats = [
  { value: "3+", label: "Years crafting digital products" },
  { value: "12", label: "Projects designed and launched" },
  { value: "100%", label: "Focused on clarity, quality, and usability" },
];

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(168,85,247,0.24),transparent_30%),radial-gradient(circle_at_bottom_right,_rgba(34,211,238,0.12),transparent_25%)]" />

      <div className="relative mx-auto max-w-6xl px-6 py-20">
        <div className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
          <div>
            <p className="mb-5 text-sm font-medium uppercase tracking-[0.32em] text-violet-300">
              Frontend Developer
            </p>

            <h1 className="text-[clamp(3rem,7vw,6rem)] font-black leading-[0.9] tracking-[-0.06em]">
              Hi, I'm
              <br />
              <span className="bg-gradient-to-r from-violet-300 via-purple-200 via-fuchsia-300 to-cyan-300 bg-clip-text text-transparent">
                Divinestarr
              </span>
              <br />
              <span className="text-white">Nze.</span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-slate-300 md:text-lg">
              I’m a Front-End Developer interested in building beautiful,
              responsive, and user-friendly websites. I work with HTML, CSS,
              JavaScript, React, TypeScript, and Tailwind CSS to turn designs
              and ideas into functional websites. I’m continuously learning and
              improving my skills, and I enjoy creating digital experiences that
              people can use easily.
            </p>

            <p className="hero-tag mt-5 inline-flex items-center rounded-full border border-violet-400/20 bg-violet-500/5 px-3 py-2 text-[10px] font-medium uppercase tracking-[0.28em] text-violet-200">
              Built for momentum. Crafted for impact.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#projects"
                className="rounded-xl bg-gradient-to-r from-violet-400 via-fuchsia-400 to-cyan-400 px-6 py-3 font-semibold text-slate-950 shadow-[0_14px_32px_rgba(168,85,247,0.38)] transition hover:-translate-y-0.5"
              >
                View My Work
              </a>

              <a
                href="#contact"
                className="rounded-xl border border-violet-300/40 bg-slate-900/60 px-6 py-3 font-semibold text-white transition hover:border-violet-200 hover:text-violet-100"
              >
                Let’s Talk
              </a>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_12px_28px_rgba(15,23,42,0.2)]"
                >
                  <div className="text-2xl font-bold text-violet-300">
                    {stat.value}
                  </div>
                  <p className="mt-2 text-sm text-slate-400">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative flex items-center justify-center">
            <div className="design-grid relative mx-auto flex min-h-[500px] w-full max-w-[620px] items-center justify-center overflow-hidden rounded-[2rem] border border-violet-500/10 p-4">
              <div className="story-orbit orbit-left" />
              <div className="story-orbit orbit-right" />

              <div className="brand-pill">Premium</div>

              <div className="floating-note left-[-2%] top-[32%]">
                <span className="label">Design</span>
                <span className="value">Clear</span>
              </div>

              <div className="device-shell">
                <div className="browser-header">
                  <div className="traffic-lights">
                    <span className="dot red" />
                    <span className="dot yellow" />
                    <span className="dot green" />
                  </div>
                  <div className="header-label">LIVE PREVIEW</div>
                </div>

                <div className="device-body">
                  <div className="mini-topbar">
                    <span className="mini-pill active" />
                    <span className="mini-pill" />
                  </div>

                  <div className="card-block large" />
                  <div className="card-block medium" />
                  <div className="card-block medium short" />

                  <div className="cta-row">
                    <button
                      type="button"
                      className="cta-button"
                      aria-label="Preview decoration"
                    />
                  </div>

                  <div className="small-grid">
                    <span className="mini-panel" />
                    <span className="mini-panel accent" />
                    <span className="mini-panel last" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
