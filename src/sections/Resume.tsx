import { ArrowDownToLine } from 'lucide-react';

const experience = [
  {
    title: 'Technical Director — Program',
    company: 'Cybelinx',
    period: 'Feb 2026 — Present',
    description: 'Providing technical direction across a product portfolio that includes enterprise ERP and hospital and clinic management products.',
  },
  {
    title: 'Lead AI Solutions Architect — Enterprise GenAI',
    company: 'Movate Inc',
    period: 'Jan 2025 — Jan 2026',
    description: 'Led enterprise GenAI delivery for Alcatel-Lucent Enterprise, building the team and shipping two production assistants. Defined customer-hosted reference architectures, RAG pipelines, and LLMOps frameworks.',
  },
  {
    title: 'Engineering Lead — Product & Platform',
    company: 'Fortune Capital Services',
    period: 'Aug 2023 — Jan 2025',
    description: 'Set platform architecture and engineering strategy for core and customer-facing products, and established delivery practices to improve execution predictability.',
  },
  {
    title: 'Senior Solution Architect — Cloud & Modernization',
    company: 'Kanini Software Solutions',
    period: 'Jun 2021 — Jul 2023',
    description: 'Architected application modernization and cloud migration initiatives, and led solution design from customer discovery through production.',
  },
  {
    title: 'Engineering & Delivery Lead — Cloud & Enterprise Applications',
    company: 'DXC Technologies',
    period: 'Dec 2006 — May 2021',
    description: 'Delivered global IT modernization and hybrid-cloud programs, led NHS EHR/EPR product development, and supported enterprise platform stability.',
  },
  {
    title: 'Solution Architect — Product Engineering',
    company: 'SGT India',
    period: 'Jan 2005 — Dec 2006',
    description: 'Defined enterprise product architecture and led cross-functional engineering initiatives with security and regulatory requirements in view.',
  },
];

export default function Resume() {
  return (
    <section id="resume" className="section-space border-t border-prof-border bg-prof-bg">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="section-heading-row">
          <div><p className="section-kicker">Experience</p><h2 className="section-title mt-4">A career built across change.</h2></div>
          <a href="/docs/CV_Selvakumar_2026.pdf" target="_blank" rel="noreferrer" className="button-secondary"><ArrowDownToLine size={16} /> Download résumé</a>
        </div>
        <div className="resume-impact mt-10 grid gap-6 border-y border-prof-border py-6 sm:grid-cols-2 lg:grid-cols-4">
          <div><p className="text-2xl font-semibold tracking-tight text-prof-navy">100+</p><p className="mt-1 text-xs leading-5 text-prof-text-dim">Engineers led globally</p></div>
          <div><p className="text-2xl font-semibold tracking-tight text-prof-navy">$10M+</p><p className="mt-1 text-xs leading-5 text-prof-text-dim">AI and cloud portfolio delivered</p></div>
          <div><p className="text-2xl font-semibold tracking-tight text-prof-navy">$3.2M+</p><p className="mt-1 text-xs leading-5 text-prof-text-dim">Cost optimization</p></div>
          <div><p className="text-2xl font-semibold tracking-tight text-prof-navy">11+ years</p><p className="mt-1 text-xs leading-5 text-prof-text-dim">Presales and solutioning</p></div>
        </div>
        <div className="mt-12 max-w-4xl divide-y divide-prof-border border-y border-prof-border">
          {experience.map((item) => <article key={item.period} className="experience-row grid gap-2 py-6 sm:grid-cols-[190px_1fr] sm:gap-8">
            <p className="text-sm font-medium text-prof-blue">{item.period}</p>
            <div><h3 className="text-lg font-semibold tracking-tight text-prof-navy">{item.title}</h3><p className="mt-1 text-sm font-medium text-prof-slate">{item.company}</p><p className="mt-3 text-sm leading-6 text-prof-text-dim">{item.description}</p></div>
          </article>)}
        </div>
        <div className="mt-10 grid max-w-4xl gap-5 border-t border-prof-border pt-7 md:grid-cols-[190px_1fr] md:gap-8">
          <p className="text-sm font-medium text-prof-blue">Education & credentials</p>
          <div><p className="text-sm font-semibold text-prof-navy">MCA · May 2011</p><p className="mt-2 text-sm leading-6 text-prof-text-dim">Azure Solutions Architect Expert · GenAI Engineering · Snowflake Discover AI · PMP · Certified Scrum Master · ITIL Foundation V4</p></div>
        </div>
      </div>
    </section>
  );
}
