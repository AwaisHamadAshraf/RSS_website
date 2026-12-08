import { Link } from "react-router-dom";
import { ArrowLeft, CheckCircle2, ShieldCheck } from "lucide-react";

const LegalPage = ({ eyebrow, title, summary, sections }) => (
  <main className="relative overflow-hidden bg-gradient-to-b from-[#08112b] via-[#101b3d] to-[#0a1128] py-12 sm:py-16 lg:py-20">
    <div className="pointer-events-none absolute inset-0">
      <div className="absolute -left-24 top-0 h-80 w-80 rounded-full bg-teal-500/10 blur-3xl" />
      <div className="absolute -bottom-32 right-0 h-80 w-80 rounded-full bg-cyan-500/10 blur-3xl" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:42px_42px]" />
    </div>

    <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
      <Link to="/" className="mb-7 inline-flex items-center gap-2 text-sm font-semibold text-cyan-200 transition-colors hover:text-white">
        <ArrowLeft className="h-4 w-4" /> Back to home
      </Link>

      <header className="rounded-3xl border border-cyan-300/20 bg-gradient-to-br from-teal-500/15 via-cyan-500/10 to-blue-500/15 p-6 shadow-2xl shadow-cyan-950/20 sm:p-9 lg:p-12">
        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-cyan-300/30 bg-slate-950/20 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-cyan-100">
          <ShieldCheck className="h-4 w-4" /> {eyebrow}
        </div>
        <h1 className="text-3xl font-black tracking-tight text-white sm:text-4xl lg:text-5xl">{title}</h1>
        <p className="mt-5 max-w-3xl text-sm leading-relaxed text-slate-100 sm:text-base lg:text-lg">{summary}</p>
        <p className="mt-5 text-xs font-medium text-cyan-100/80">Last updated: December 8, 2026</p>
      </header>

      <article className="mt-6 space-y-4 sm:mt-8 sm:space-y-5">
        {sections.map((section) => (
          <section key={section.title} className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm sm:p-7">
            <h2 className="text-xl font-bold text-white sm:text-2xl">{section.title}</h2>
            {section.body && <p className="mt-3 text-sm leading-7 text-slate-200 sm:text-base">{section.body}</p>}
            {section.items && (
              <ul className="mt-4 space-y-3">
                {section.items.map((item) => (
                  <li key={item} className="flex gap-3 text-sm leading-6 text-slate-200 sm:text-base">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-teal-300" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </article>

      <aside className="mt-6 rounded-2xl border border-cyan-300/20 bg-cyan-500/10 p-5 text-center sm:mt-8 sm:p-7">
        <h2 className="text-lg font-bold text-white">Questions about this policy?</h2>
        <p className="mx-auto mt-2 max-w-xl text-sm leading-6 text-slate-200">Our team is happy to clarify how Remote School System handles your information and account.</p>
        <Link to="/contact" className="mt-5 inline-flex rounded-xl bg-gradient-to-r from-teal-500 to-cyan-500 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-cyan-950/30 transition hover:from-teal-400 hover:to-cyan-400">
          Contact our team
        </Link>
      </aside>
    </div>
  </main>
);

export default LegalPage;
