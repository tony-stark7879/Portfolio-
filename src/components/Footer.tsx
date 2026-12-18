import { Mail } from 'lucide-react';
import { navLinks, profile } from '../data/portfolio';
import { GitHubIcon, LinkedInIcon } from './ui/BrandIcons';

export function Footer() {
  return (
    <footer className="relative border-t border-slate-400/10 bg-night/60 backdrop-blur-sm">
      <div className="container-x flex flex-col items-center gap-6 py-10 md:flex-row md:justify-between">
        <div className="text-center md:text-left">
          <a href="#home" className="font-display text-lg font-semibold text-ink">
            Ashish Parmar<span className="text-gradient">.</span>
          </a>
          <p className="mt-1 text-sm text-muted">{profile.headline}</p>
        </div>

        <nav aria-label="Footer">
          <ul className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm text-muted">
            {navLinks.slice(1).map((link) => (
              <li key={link.id}>
                <a href={`#${link.id}`} className="transition-colors hover:text-secondary">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          {[
            { label: 'GitHub', href: profile.github, icon: <GitHubIcon size={17} /> },
            { label: 'LinkedIn', href: profile.linkedin, icon: <LinkedInIcon size={17} /> },
            { label: 'Email', href: `mailto:${profile.email}`, icon: <Mail size={17} /> },
          ].map((social) => (
            <a
              key={social.label}
              href={social.href}
              aria-label={social.label}
              target={social.href.startsWith('http') ? '_blank' : undefined}
              rel={social.href.startsWith('http') ? 'noopener noreferrer' : undefined}
              className="grid h-9 w-9 place-items-center rounded-lg border border-slate-400/10 text-muted transition-all hover:border-secondary/40 hover:text-secondary"
            >
              {social.icon}
            </a>
          ))}
        </div>
      </div>
      <div className="border-t border-slate-400/5 py-5 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} Ashish Parmar · Built with React, TypeScript, Tailwind CSS &amp; Framer Motion
      </div>
    </footer>
  );
}
