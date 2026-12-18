import { motion } from 'framer-motion';
import { achievements } from '../data/portfolio';
import { Card } from './ui/Card';
import { fadeUp, stagger, viewportOnce } from './ui/Reveal';
import { Section } from './ui/Section';

export function Achievements() {
  return (
    <Section
      id="achievements"
      eyebrow="05 · Achievements"
      title="Awards & Achievements"
      subtitle="Recognition for delivery, teamwork and building things that work."
    >
      <motion.ul
        variants={stagger(0.12)}
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
        className="grid gap-5 md:grid-cols-2 lg:grid-cols-3"
      >
        {achievements.map(({ title, badge, organization, description, icon: Icon }, index) => (
          <motion.li
            key={title}
            variants={fadeUp}
            whileHover={{ y: -6 }}
            transition={{ type: 'spring', stiffness: 300, damping: 22 }}
            className={index === achievements.length - 1 ? 'md:col-span-2 lg:col-span-1' : undefined}
          >
            <Card featured={index === 0} className="group flex h-full flex-col p-6 sm:p-7">
              <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-secondary/10 blur-2xl transition-opacity duration-500 group-hover:opacity-100 md:opacity-60" aria-hidden="true" />
              <div className="mb-6 flex items-start justify-between gap-3">
                <motion.span
                  whileHover={{ rotate: [0, -10, 10, 0] }}
                  transition={{ duration: 0.5 }}
                  className="grid h-14 w-14 place-items-center rounded-2xl border border-primary/30 bg-linear-to-br from-primary/30 to-secondary/10 text-secondary shadow-[0_0_30px_-10px_rgba(34,211,238,0.7)]"
                >
                  <Icon size={26} aria-hidden="true" />
                </motion.span>
                <span className="rounded-full border border-secondary/30 bg-secondary/10 px-3 py-1 text-right text-xs font-semibold text-secondary">
                  {badge}
                </span>
              </div>
              <h3 className="font-display text-xl font-semibold leading-snug text-ink">{title}</h3>
              <p className="mt-1 font-mono text-xs text-muted">{organization}</p>
              <p className="mt-4 text-sm leading-relaxed text-slate-300">{description}</p>
            </Card>
          </motion.li>
        ))}
      </motion.ul>
    </Section>
  );
}
