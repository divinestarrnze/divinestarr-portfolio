export default function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-6xl px-6 py-24">
      <div className="rounded-[2rem] border border-violet-500/20 bg-[radial-gradient(circle_at_top_left,_rgba(168,85,247,0.24),transparent_25%),linear-gradient(135deg,rgba(15,23,42,0.96),rgba(15,23,42,0.78))] p-8 shadow-[0_20px_60px_rgba(109,40,217,0.16)] md:p-12">
        <p className="text-sm uppercase tracking-[0.3em] text-violet-300">
          Let’s Connect
        </p>

        <h2 className="mt-4 text-4xl font-bold md:text-5xl">
          Ready to build something meaningful?
        </h2>

        <p className="mt-5 max-w-2xl text-base leading-8 text-slate-300">
          I’m available for freelance work, product building, and collaborations
          that need a thoughtful, user-first frontend partner to shape sharp,
          modern digital experiences.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <a
            href="https://wa.me/2349049636897"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block rounded-xl border border-violet-400/40 bg-violet-500/10 px-6 py-3 font-semibold text-violet-200 transition hover:border-violet-400 hover:bg-violet-500/20"
          >
            WhatsApp Me
          </a>

          <a
            href="mailto:divinestarrnze@gmail.com"
            className="inline-block rounded-xl bg-gradient-to-r from-violet-400 via-fuchsia-400 to-cyan-400 px-6 py-3 font-semibold text-slate-950 shadow-[0_12px_28px_rgba(168,85,247,0.3)] transition hover:-translate-y-0.5"
          >
            Email Me
          </a>

          <a
            href="#home"
            className="inline-block rounded-xl border border-white/15 bg-white/[0.02] px-6 py-3 font-semibold text-white transition hover:border-violet-400 hover:text-violet-200"
          >
            Back to Top ↑
          </a>
        </div>
      </div>
    </section>
  );
}
