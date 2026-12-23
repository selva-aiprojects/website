import { ArrowUpRight, Linkedin, Mail } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="section-space border-t border-prof-border bg-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-[1fr_auto] lg:items-end lg:px-10">
        <div className="max-w-3xl">
          <p className="section-kicker">Contact</p>
          <div className="mt-5 flex items-center gap-4">
            <img src="/images/selvakumar-profile.png" alt="Selvakumar Balakrishnan" className="contact-profile-photo" loading="lazy" />
            <div><p className="text-sm font-semibold text-prof-navy">Selvakumar Balakrishnan</p><p className="mt-1 text-sm text-prof-text-dim">Chennai, India · Open to global conversations</p></div>
          </div>
          <h2 className="section-title mt-4">Have a meaningful challenge to work through?</h2>
          <p className="section-lead mt-5 max-w-2xl">I’m always open to thoughtful conversations about technology leadership, AI, and transformation.</p>
        </div>
        <div className="flex flex-col items-start gap-4 sm:flex-row lg:flex-col lg:items-stretch">
          <a href="mailto:selvawiz@gmail.com?subject=Professional%20enquiry" className="button-primary"><Mail size={17} /> Email me <ArrowUpRight size={16} /></a>
          <a href="https://www.linkedin.com/in/selvakumar-balakrishnan-8305641/" target="_blank" rel="noreferrer" className="button-secondary"><Linkedin size={17} /> Connect on LinkedIn <ArrowUpRight size={16} /></a>
        </div>
      </div>
    </section>
  );
}
