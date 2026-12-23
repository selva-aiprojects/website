import { ArrowUpRight, Github, Linkedin } from 'lucide-react';

const links = [
  { label: 'Work', href: '#case-studies' },
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#resume' },
  { label: 'Contact', href: '#contact' },
];

export default function Footer() {
  return (
    <footer className="border-t border-prof-border bg-prof-bg">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-12 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_auto] lg:items-center lg:px-10">
        <div>
          <a href="#home" className="text-base font-semibold tracking-tight text-prof-navy">Selvakumar Balakrishnan</a>
          <p className="mt-2 max-w-sm text-sm leading-6 text-prof-text-dim">Technology leadership for thoughtful transformation and practical AI.</p>
        </div>
        <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-5 gap-y-3 text-sm text-prof-slate">
          {links.map((link) => <a key={link.href} href={link.href} className="hover:text-prof-blue">{link.label}</a>)}
        </nav>
        <div className="flex items-center gap-3">
          <a href="https://www.linkedin.com/in/selvakumar-balakrishnan-8305641/" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="flex h-10 w-10 items-center justify-center rounded-full border border-prof-border bg-white text-prof-slate hover:border-prof-blue hover:text-prof-blue"><Linkedin size={17} /></a>
          <a href="https://github.com/bselvakumaar" target="_blank" rel="noreferrer" aria-label="GitHub" className="flex h-10 w-10 items-center justify-center rounded-full border border-prof-border bg-white text-prof-slate hover:border-prof-blue hover:text-prof-blue"><Github size={17} /></a>
          <a href="#contact" className="ml-2 inline-flex items-center gap-1 text-sm font-semibold text-prof-blue">Get in touch <ArrowUpRight size={15} /></a>
        </div>
      </div>
      <div className="border-t border-prof-border/70">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-6 py-5 text-xs text-prof-text-dim sm:flex-row sm:justify-between lg:px-10">
          <span>© {new Date().getFullYear()} Selvakumar Balakrishnan</span>
          <span>Based in India · Working globally</span>
        </div>
      </div>
    </footer>
  );
}
