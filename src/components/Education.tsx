import { motion } from 'framer-motion';
import { Calendar, GraduationCap, MapPin } from 'lucide-react';
import { education } from '../data/portfolio';
import { Card } from './ui/Card';
import { EASE_OUT, Reveal } from './ui/Reveal';
import { Section } from './ui/Section';

export function Education() {
  return (
    <Section id="education" eyebrow="06 · Education" title="Education">
      <Reveal className="mx-auto max-w-4xl">
        <Card featured className="p-6 sm:p-9">
          <div className="pointer-events-none absolute -left-16 -top-16 h-48 w-48 rounded-full bg-primary/15 blur-3xl" aria-hidden="true" />
          <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
            <span className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl border border-primary/30 bg-linear-to-br from-primary/30 to-secondary/10 text-secondary shadow-[0_0_30px_-10px_rgba(34,211,238,0.7)]">
              <GraduationCap size={30} aria-hidden="true" />
            </span>
            <div className="flex-1">
              <p className="font-mono text-xs uppercase tracking-wider text-secondary">{education.degree}</p>
              <h3 className="mt-2 font-display text-2xl font-bold text-ink sm:text-[1.65rem]">{education.field}</h3>
              <p className="mt-2 text-lg text-slate-300">{education.institution}</p>

              <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
                <span className="inline-flex items-center gap-2">
                  <Calendar size={15} className="text-secondary" aria-hidden="true" />
                  {education.period}
                </span>
                <span className="inline-flex items-center gap-2">
                  <MapPin size={15} className="text-secondary" aria-hidden="true" />
                  {education.location}
                </span>
              </div>

              <div className="mt-7" aria-hidden="true">
                <div className="flex justify-between font-mono text-[0.7rem] text-muted">
                  <span>2021</span>
                  <span>Graduated · 2025</span>
                </div>
                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/5">
                  <motion.div
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.4, ease: EASE_OUT, delay: 0.2 }}
                    className="h-full origin-left rounded-full bg-linear-to-r from-primary to-secondary"
                  />
                </div>
              </div>
            </div>
          </div>
        </Card>
      </Reveal>
    </Section>
  );
}
