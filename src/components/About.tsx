import { motion } from 'framer-motion';
import { about } from '../data/portfolio';
import { Card } from './ui/Card';
import { Reveal, fadeUp, stagger, viewportOnce } from './ui/Reveal';
import { Section } from './ui/Section';

export function About() {
  return (
    <Section id="about" eyebrow="01 · About" title="About Me" subtitle="Backend developer by craft, automation engineer by practice.">
      <div className="grid gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-14">
        <div>
          <Reveal className="space-y-5 text-base leading-relaxed text-slate-300 sm:text-[1.05rem]">
            {about.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 24)}>{paragraph}</p>
            ))}
          </Reveal>

          <Reveal delay={0.1}>
            <dl className="mt-9 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {about.facts.map((fact) => (
                <div key={fact.label} className="rounded-xl border border-slate-400/10 bg-white/[0.02] px-4 py-3">
                  <dt className="font-mono text-[0.7rem] uppercase tracking-wider text-muted">{fact.label}</dt>
                  <dd className="mt-1 text-sm font-medium text-ink">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        <motion.ul
          variants={stagger(0.1)}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="grid gap-4 sm:grid-cols-2"
        >
          {about.highlights.map(({ icon: Icon, title, text }) => (
            <motion.li key={title} variants={fadeUp} whileHover={{ y: -4 }} transition={{ type: 'spring', stiffness: 300, damping: 22 }}>
              <Card className="h-full p-6">
                <span className="mb-5 grid h-11 w-11 place-items-center rounded-xl border border-primary/25 bg-linear-to-br from-primary/20 to-secondary/10 text-secondary">
                  <Icon size={21} aria-hidden="true" />
                </span>
                <h3 className="font-display text-lg font-semibold text-ink">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{text}</p>
              </Card>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </Section>
  );
}
