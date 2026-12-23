import { ArrowUpRight } from 'lucide-react';

const expertise = [
  { index: '01', title: 'Technology leadership', description: 'Executive stakeholder engagement, technical discovery, architecture reviews, and solution proposals that connect delivery plans to business goals.' },
  { index: '02', title: 'AI strategy & delivery', description: 'Opportunity assessment, responsible AI foundations, and practical paths from experimentation into production.' },
  { index: '03', title: 'Cloud & modernization', description: 'Platform strategy, legacy modernization, operating model improvements, and reliable delivery practices.' },
];

export default function Services() {
  return (
    <section id="services" className="section-space border-t border-prof-border bg-white">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="section-heading-row">
          <div><p className="section-kicker">Areas of focus</p><h2 className="section-title mt-4 max-w-2xl">Where I can help move things forward.</h2></div>
          <a href="#contact" className="text-link">Discuss working together <ArrowUpRight size={16} /></a>
        </div>
        <div className="mt-12 grid gap-0 divide-y divide-prof-border border-y border-prof-border md:grid-cols-3 md:divide-x md:divide-y-0">
          {expertise.map((item) => <article key={item.index} className="expertise-item py-7 md:px-7 md:py-4 first:md:pl-0 last:md:pr-0">
            <span className="font-mono text-xs text-prof-blue">{item.index}</span>
            <h3 className="mt-7 text-xl font-semibold tracking-tight text-prof-navy">{item.title}</h3>
            <p className="mt-3 text-sm leading-6 text-prof-text-dim">{item.description}</p>
          </article>)}
        </div>
      </div>
    </section>
  );
}
