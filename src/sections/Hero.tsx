import { ArrowDownRight, ArrowUpRight } from 'lucide-react';

const highlights = [
  { value: '21+', label: 'years in technology' },
  { value: '100+', label: 'engineers led globally' },
  { value: '$10M+', label: 'AI & cloud portfolio' },
];

export default function Hero() {
  return (
    <section id="home" className="hero-section relative overflow-hidden">
      <div className="hero-grid" aria-hidden="true" />
      <div className="hero-orbit" aria-hidden="true" />
      <div className="relative mx-auto grid min-h-[calc(100vh-68px)] max-w-7xl items-center gap-14 px-6 pb-16 pt-32 sm:pb-20 sm:pt-36 lg:grid-cols-[1.45fr_.55fr] lg:gap-10 lg:px-10">
        <div className="hero-main min-w-0">
          <p className="hero-kicker"><span /> Enterprise AI <i>·</i> Cloud <i>·</i> Data</p>
          <h1 className="hero-title mt-8">
            <span>Architecting</span>
            <span className="hero-title-accent">Autonomous</span>
            <span>Intelligence</span>
          </h1>
          <p className="hero-intro mt-8">
            I’m Selvakumar Balakrishnan, an Enterprise AI Solution Architect. I bring knowledge, cloud, and data together—and lead the hard work of turning an ambitious idea into a governed, production-ready system.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href="#work" className="hero-button-primary">Explore selected work <ArrowUpRight size={17} /></a>
            <a href="#about" className="hero-button-secondary">My approach <ArrowDownRight size={16} /></a>
          </div>
          <p className="hero-location mt-8">Enterprise AI Solution Architect <span>·</span> Chennai, India</p>
        </div>

        <aside className="hero-highlights" aria-label="Career highlights">
          {highlights.map((item, index) => <div key={item.label} className="hero-highlight">
            <span className="hero-highlight-index">0{index + 1}</span>
            <div><p className="hero-highlight-value">{item.value}</p><p className="hero-highlight-label">{item.label}</p></div>
          </div>)}
          <p className="hero-highlight-note">Building the systems, teams, and trust behind enterprise AI.</p>
        </aside>
      </div>
    </section>
  );
}
