import { ArrowDownRight, ArrowUpRight } from 'lucide-react';

const focusAreas = ['21+ years experience', 'Enterprise AI', 'Cloud & platforms'];

export default function Hero() {
  return (
    <section id="home" className="hero-section relative overflow-hidden">
      <div className="hero-grid" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 pb-20 pt-32 sm:pb-28 sm:pt-40 lg:grid-cols-[1.2fr_.8fr] lg:gap-20 lg:px-10">
        <div className="min-w-0 max-w-3xl">
          <p className="section-kicker"><span className="kicker-dot" /> Enterprise AI solution architect</p>
          <h1 className="hero-title mt-6">
            Helping organizations make <span>technology work</span> for people.
          </h1>
          <p className="hero-intro mt-7">
            I’m Selvakumar Balakrishnan. I work with teams to modernize platforms, apply AI responsibly, and turn ambitious change into dependable results.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a href="#contact" className="button-primary">Let’s talk <ArrowUpRight size={17} /></a>
            <a href="#work" className="button-secondary">View selected work <ArrowDownRight size={17} /></a>
          </div>
          <div className="mt-14 flex flex-wrap gap-x-8 gap-y-3 border-t border-prof-border pt-5 text-sm text-prof-slate">
            {focusAreas.map((area) => <span key={area} className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-prof-blue" />{area}</span>)}
          </div>
        </div>

        <div className="hero-aside mx-auto w-full max-w-md">
          <p className="section-kicker">Experience across</p>
          <p className="hero-aside-text mt-5">Healthcare, BFSI, insurance, energy, and enterprise SaaS.</p>
          <div className="my-7 h-px w-full bg-prof-border" />
          <p className="text-sm leading-6 text-prof-text-dim">From enterprise architecture and cloud modernization to production GenAI delivery.</p>
          <p className="mt-5 text-xs font-medium uppercase tracking-[.12em] text-prof-slate">Based in Chennai, India</p>
        </div>
      </div>
    </section>
  );
}
