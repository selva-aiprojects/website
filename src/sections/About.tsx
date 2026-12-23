import { ArrowUpRight } from 'lucide-react';

const principles = [
  { number: '01', title: 'Start with the outcome', copy: 'Connect technology decisions to the people, services, and business goals they need to support.' },
  { number: '02', title: 'Build for trust', copy: 'Put security, governance, and operational realities into the design from the beginning.' },
  { number: '03', title: 'Make change sustainable', copy: 'Bring teams along and leave behind systems they can understand, run, and improve.' },
];

export default function About() {
  return (
    <section id="about" className="section-space border-t border-prof-border bg-white">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-[.8fr_1.2fr] lg:gap-24 lg:px-10">
        <div>
          <p className="section-kicker">A little about me</p>
          <h2 className="section-title mt-5">Technology is a people business.</h2>
          <a href="#resume" className="text-link mt-7">More about my experience <ArrowUpRight size={16} /></a>
        </div>
        <div>
          <p className="section-lead">For more than 21 years, I’ve worked across enterprise technology, healthcare, financial services, and digital transformation. My work spans the full journey: setting direction, shaping architecture, and helping teams deliver systems that stand up in the real world.</p>
          <p className="mt-5 text-base leading-7 text-prof-text-dim">Today, I focus on the practical application of AI alongside the platforms, data, and operating models that make it useful. I value clear thinking, honest trade-offs, and progress that lasts beyond the launch.</p>
          <div className="mt-10 grid gap-6 border-t border-prof-border pt-7 sm:grid-cols-3">
            <div><p className="text-2xl font-semibold tracking-tight text-prof-navy">21+ years</p><p className="mt-1 text-sm text-prof-text-dim">Across technology and transformation</p></div>
            <div><p className="text-2xl font-semibold tracking-tight text-prof-navy">People first</p><p className="mt-1 text-sm text-prof-text-dim">Leadership grounded in collaboration</p></div>
            <div><p className="text-2xl font-semibold tracking-tight text-prof-navy">Chennai, India</p><p className="mt-1 text-sm text-prof-text-dim">Working across teams and markets</p></div>
          </div>
        </div>
      </div>
      <div className="mx-auto mt-20 max-w-7xl border-t border-prof-border px-6 pt-12 lg:px-10">
        <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div><p className="section-kicker">How I work</p><h3 className="mt-3 text-2xl font-semibold tracking-tight text-prof-navy">Thoughtful change, delivered well.</h3></div>
          <p className="max-w-md text-sm leading-6 text-prof-text-dim">A balance of strategic perspective, technical depth, and practical execution.</p>
        </div>
        <div className="grid gap-7 md:grid-cols-3">
          {principles.map((item) => <article key={item.number} className="principle-card"><span className="text-xs font-semibold tracking-[.14em] text-prof-blue">{item.number}</span><h4 className="mt-5 text-lg font-semibold text-prof-navy">{item.title}</h4><p className="mt-2 text-sm leading-6 text-prof-text-dim">{item.copy}</p></article>)}
        </div>
      </div>
    </section>
  );
}
