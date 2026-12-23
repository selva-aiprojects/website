import { ArrowUpRight } from 'lucide-react';

const work = [
  {
    number: '01',
    category: 'Alcatel-Lucent Enterprise · GenAI',
    title: 'Bringing enterprise AI assistants into production',
    description: 'Built the delivery team and led two production assistants: a Technical Help Bot and an Engineer Assist copilot in Salesforce. The résumé reports 40+ workflows automated and a 35% reduction in LLM error rates across production work.',
    tags: ['GraphRAG', 'AWS Bedrock', 'LLMOps'],
    image: '/images/enterprise_ai_flow_3d_v2_1773412374156.png',
    imageAlt: 'Abstract visualization representing enterprise AI workflows',
  },
  {
    number: '02',
    category: 'Zurich · Aon · Alcatel-Lucent Enterprise',
    title: 'Improving service operations with AI assistance',
    description: 'Connected observability, service-management, and enterprise data to support proactive monitoring and AI-assisted support workflows. The résumé reports a 50% reduction in L1 support demand and 40% faster MTTR.',
    tags: ['Service operations', 'Observability', 'AI assistance'],
    image: '/images/fintech_market_intelligence_3d_v2_1773412440253.png',
    imageAlt: 'Abstract visualization representing business service data',
  },
  {
    number: '03',
    category: 'Zurich Insurance · UK & US',
    title: 'Modernizing a large enterprise workload estate',
    description: 'Delivered hybrid and multi-cloud transformation, including migration of more than 2,500 enterprise workloads and modernization paths from legacy systems.',
    tags: ['Cloud migration', '2,500+ workloads', 'Modernization'],
    image: '/images/cloud_migration_modernization_3d_v2_1773412388861.png',
    imageAlt: 'Abstract visualization representing cloud modernization',
  },
  {
    number: '04',
    category: 'NHS UK · Healthcare platforms',
    title: 'Supporting connected digital care',
    description: 'Led five years of NHS EHR/EPR Care Management product development and delivered Dental Connect with HL7/FHIR interoperability, CI/CD automation, and performance reporting.',
    tags: ['EHR / EPR', 'HL7 / FHIR', 'Healthcare'],
    image: '/images/healthcare_clinical_intelligence_3d_v2_1773412422780.png',
    imageAlt: 'Abstract visualization representing clinical intelligence',
  },
];

export default function CaseStudies() {
  return (
    <section id="work" className="section-space border-t border-prof-border bg-prof-bg">
      <div id="case-studies" className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="section-heading-row">
          <div><p className="section-kicker">Selected work</p><h2 className="section-title mt-4 max-w-2xl">A few examples of the work behind the story.</h2></div>
          <p className="max-w-sm text-sm leading-6 text-prof-text-dim">Different sectors, shared focus: useful technology, thoughtful delivery, and outcomes that matter.</p>
        </div>
        <div className="mt-12 divide-y divide-prof-border border-y border-prof-border">
          {work.map((item) => <article key={item.number} className="work-row grid gap-6 py-8 md:grid-cols-[72px_1fr_220px] md:items-center md:gap-10">
            <span className="font-mono text-xs text-prof-blue">{item.number}</span>
            <div>
              <p className="text-xs font-medium uppercase tracking-[.12em] text-prof-text-dim">{item.category}</p>
              <h3 className="mt-2 text-xl font-semibold tracking-tight text-prof-navy sm:text-2xl">{item.title}</h3>
              <p className="mt-3 max-w-3xl text-sm leading-6 text-prof-text-dim">{item.description}</p>
              <div className="mt-4 flex flex-wrap gap-2">{item.tags.map((tag) => <span key={tag} className="tag-pill">{tag}</span>)}</div>
            </div>
            <div className="work-image-wrap"><img src={item.image} alt={item.imageAlt} loading="lazy" /></div>
          </article>)}
        </div>
        <a href="#contact" className="text-link mt-8">Have a challenge in mind? Let’s talk <ArrowUpRight size={16} /></a>
        <div className="mt-12 border-t border-prof-border pt-6">
          <p className="text-xs font-semibold uppercase tracking-[.12em] text-prof-text-dim">Other engagements</p>
          <p className="mt-3 text-sm leading-6 text-prof-slate">HDFC Bank · IDFC FIRST Bank · YES BANK · Deloitte Omnia · Flattrade · JPMorgan Chase · US Department of Transportation</p>
        </div>
      </div>
    </section>
  );
}
