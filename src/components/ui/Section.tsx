import type { ReactNode } from 'react';
import { Reveal } from './Reveal';

interface SectionProps {
  id: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
  children: ReactNode;
}

export function Section({ id, eyebrow, title, subtitle, children }: SectionProps) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="relative py-20 sm:py-28">
      <div className="container-x">
        <Reveal className="mb-12 max-w-2xl sm:mb-16">
          <p className="mb-3 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.25em] text-secondary">
            <span className="h-px w-8 bg-linear-to-r from-primary to-secondary" aria-hidden="true" />
            {eyebrow}
          </p>
          <h2 id={`${id}-title`} className="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            {title}
          </h2>
          {subtitle && <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">{subtitle}</p>}
        </Reveal>
        {children}
      </div>
    </section>
  );
}
