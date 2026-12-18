import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, Download, Mail, MapPin, Phone, Send } from 'lucide-react';
import { useState, type ReactNode } from 'react';
import { profile } from '../data/portfolio';
import { GitHubIcon, LinkedInIcon } from './ui/BrandIcons';
import { Card } from './ui/Card';
import { fadeUp, Reveal, stagger, viewportOnce } from './ui/Reveal';
import { Section } from './ui/Section';

interface ContactItem {
  label: string;
  value: string;
  href?: string;
  external?: boolean;
  icon: ReactNode;
}

const items: ContactItem[] = [
  { label: 'Email', value: profile.email, href: `mailto:${profile.email}`, icon: <Mail size={19} /> },
  { label: 'Phone', value: `+91 ${profile.phone}`, href: `tel:+91${profile.phone}`, icon: <Phone size={19} /> },
  { label: 'LinkedIn', value: profile.linkedinHandle, href: profile.linkedin, external: true, icon: <LinkedInIcon size={18} /> },
  { label: 'GitHub', value: profile.githubHandle, href: profile.github, external: true, icon: <GitHubIcon size={18} /> },
  { label: 'Location', value: profile.location, icon: <MapPin size={19} /> },
];

const mailto = `mailto:${profile.email}?subject=${encodeURIComponent('Hello Ashish, reaching out from your portfolio')}`;

export function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <Section id="contact" eyebrow="07 · Contact" title="Get In Touch">
      <div className="grid gap-10 lg:grid-cols-[1fr_1.05fr] lg:gap-14">
        <Reveal>
          <h3 className="font-display text-3xl font-bold leading-tight text-ink sm:text-4xl">
            Let's build something <span className="text-gradient">reliable</span> together.
          </h3>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-muted sm:text-lg">
            I enjoy conversations about backend development, API design and automation. Whether you have an opportunity, a
            question or just want to connect, my inbox is open.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <motion.a href={mailto} whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }} className="btn btn-primary">
              <Send size={17} aria-hidden="true" />
              Contact Me
            </motion.a>
            <motion.a
              href={profile.resume}
              download={profile.resumeFileName}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="btn btn-outline"
            >
              <Download size={17} aria-hidden="true" />
              Download Resume
            </motion.a>
          </div>

          <button
            type="button"
            onClick={copyEmail}
            className="mt-6 inline-flex items-center gap-2 rounded-lg px-1 py-1 font-mono text-sm text-muted transition-colors hover:text-secondary"
          >
            {copied ? <Check size={15} className="text-emerald-400" aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
            {copied ? 'Email copied to clipboard' : profile.email}
          </button>
          <span className="sr-only" role="status" aria-live="polite">
            {copied ? 'Email address copied to clipboard' : ''}
          </span>
        </Reveal>

        <motion.ul
          variants={stagger(0.08)}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="grid gap-3 sm:grid-cols-2"
        >
          {items.map((item, index) => {
            const content = (
              <>
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-primary/25 bg-linear-to-br from-primary/20 to-secondary/10 text-secondary transition-transform duration-300 group-hover:scale-110">
                  {item.icon}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-mono text-[0.7rem] uppercase tracking-wider text-muted">{item.label}</span>
                  <span className="mt-0.5 block truncate text-sm font-medium text-ink">{item.value}</span>
                </span>
                {item.href && (
                  <ArrowUpRight
                    size={17}
                    className="shrink-0 text-muted transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-secondary"
                    aria-hidden="true"
                  />
                )}
              </>
            );

            return (
              <motion.li
                key={item.label}
                variants={fadeUp}
                className={index === 0 ? 'sm:col-span-2' : undefined}
              >
                <Card className="h-full">
                  {item.href ? (
                    <a
                      href={item.href}
                      target={item.external ? '_blank' : undefined}
                      rel={item.external ? 'noopener noreferrer' : undefined}
                      className="group flex h-full items-center gap-4 p-4"
                      aria-label={`${item.label}: ${item.value}${item.external ? ' (opens in a new tab)' : ''}`}
                    >
                      {content}
                    </a>
                  ) : (
                    <div className="group flex h-full items-center gap-4 p-4">{content}</div>
                  )}
                </Card>
              </motion.li>
            );
          })}
        </motion.ul>
      </div>
    </Section>
  );
}
