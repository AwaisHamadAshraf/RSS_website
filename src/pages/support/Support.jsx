import { createElement } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, CircleHelp, LifeBuoy, MessageSquare, ShieldCheck } from "lucide-react";

const topics = [
  ["Getting started", "Set up your school workspace, invite your team, and organise your first records.", BookOpen],
  ["Account & access", "Get help with sign-in, roles, permissions, and secure account management.", ShieldCheck],
  ["Technical help", "Tell us about a problem, share the steps you took, and our team will investigate.", LifeBuoy],
];

const faqs = [
  ["How do I contact support?", "Use the contact form and select Technical Support. Include your school name, the page you were using, and any error message you saw."],
  ["What should I include in a support request?", "A short description, steps to reproduce the issue, affected user role, and a screenshot without sensitive student information help us respond faster."],
  ["Can I request a product walkthrough?", "Yes. Choose Product Demo on the contact form and our team will arrange a personalised walkthrough for your school."],
];

const Support = () => (
  <main className="relative overflow-hidden bg-gradient-to-b from-[#08112b] via-[#101b3d] to-[#0a1128] py-12 sm:py-16 lg:py-20">
    <div className="pointer-events-none absolute inset-0"><div className="absolute -top-24 right-0 h-80 w-80 rounded-full bg-cyan-500/10 blur-3xl" /><div className="absolute -bottom-20 -left-16 h-72 w-72 rounded-full bg-teal-500/10 blur-3xl" /></div>
    <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <section className="mx-auto max-w-3xl text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-cyan-300/30 bg-cyan-500/10 px-4 py-2 text-sm font-semibold text-cyan-100"><CircleHelp className="h-4 w-4" /> Support center</div>
        <h1 className="mt-5 text-3xl font-black tracking-tight text-white sm:text-4xl lg:text-5xl">How can we help?</h1>
        <p className="mt-4 text-sm leading-relaxed text-slate-200 sm:text-base lg:text-lg">Find guidance for your Remote School System workspace or connect with a member of our team.</p>
      </section>

      <section className="mt-10 grid gap-4 md:grid-cols-3 sm:mt-12 sm:gap-5">
        {topics.map(([title, description, icon]) => <article key={title} className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm transition hover:-translate-y-1 hover:border-cyan-300/30 hover:bg-white/10 sm:p-6"><span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-teal-500 to-cyan-500">{createElement(icon, { className: "h-5 w-5 text-white" })}</span><h2 className="mt-5 text-lg font-bold text-white">{title}</h2><p className="mt-2 text-sm leading-6 text-slate-300">{description}</p></article>)}
      </section>

      <section className="mt-10 grid gap-6 lg:grid-cols-[1.3fr_0.7fr] sm:mt-14">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-5 sm:p-7"><h2 className="text-2xl font-bold text-white">Frequently asked questions</h2><div className="mt-5 divide-y divide-white/10">{faqs.map(([question, answer]) => <div key={question} className="py-5 first:pt-0"><h3 className="font-semibold text-white">{question}</h3><p className="mt-2 text-sm leading-6 text-slate-300">{answer}</p></div>)}</div></div>
        <aside className="rounded-2xl border border-cyan-300/20 bg-gradient-to-br from-teal-500/20 to-cyan-500/15 p-6 sm:p-7"><MessageSquare className="h-9 w-9 text-cyan-200" /><h2 className="mt-5 text-2xl font-bold text-white">Still need help?</h2><p className="mt-3 text-sm leading-6 text-slate-100">Send us the details and the right team will follow up with you.</p><Link to="/contact" className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-slate-900 transition hover:bg-cyan-50">Contact support <ArrowRight className="h-4 w-4" /></Link></aside>
      </section>
    </div>
  </main>
);

export default Support;
