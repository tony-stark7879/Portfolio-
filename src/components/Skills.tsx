import { motion } from 'framer-motion';
import { skillCategories } from '../data/portfolio';
import { Card } from './ui/Card';
import { fadeUp, stagger, viewportOnce } from './ui/Reveal';
import { Section } from './ui/Section';
import { TechIcon } from './ui/TechIcon';

export function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="02 · Skills"
      title="Technical Skills"
      subtitle="The languages, frameworks and tools I use to build and automate backend systems."
    >
      <motion.div
        variants={stagger(0.08)}
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
        className="grid gap-5 md:grid-cols-2 lg:grid-cols-3"
      >
        {skillCategories.map(({ title, icon: CategoryIcon, skills, wide }, index) => (
          <motion.div
            key={title}
            variants={fadeUp}
            className={[
              wide ? 'lg:col-span-2' : '',
              index === skillCategories.length - 1 && skillCategories.length % 2 === 1 ? 'md:col-span-2' : '',
            ].join(' ')}
          >
            <Card className="h-full p-5 sm:p-6 lg:p-5">
              <div className="mb-5 flex items-center gap-3">
                <span className="grid h-9 w-9 place-items-center rounded-lg bg-primary/12 text-secondary">
                  <CategoryIcon size={18} aria-hidden="true" />
                </span>
                <h3 className="font-display text-base font-semibold text-ink">{title}</h3>
                <span className="ml-auto font-mono text-xs text-muted">{String(skills.length).padStart(2, '0')}</span>
              </div>

              <motion.ul
                variants={stagger(0.05, 0.15)}
                className={`grid gap-2.5 ${
                  skills.length === 1
                    ? 'grid-cols-1'
                    : wide
                      ? 'grid-cols-2 sm:grid-cols-3 md:grid-cols-2 lg:grid-cols-4'
                      : 'grid-cols-2'
                }`}
              >
                {skills.map((skill) => (
                  <motion.li
                    key={skill.name}
                    variants={fadeUp}
                    whileHover={{ y: -3, scale: 1.02 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                    className={`group flex min-w-0 items-center gap-2 rounded-xl border border-slate-400/10 bg-linear-to-br from-white/[0.04] to-white/[0.01] px-2.5 py-2.5 transition-[border-color,box-shadow] duration-300 hover:border-secondary/40 hover:shadow-[0_0_24px_-8px_rgba(34,211,238,0.5)] ${
                      skills.length === 1 ? 'py-5' : ''
                    }`}
                  >
                    <span
                      className={`grid shrink-0 place-items-center rounded-lg bg-night/60 ring-1 ring-white/5 transition-transform duration-300 group-hover:scale-110 ${
                        skills.length === 1 ? 'h-14 w-14' : 'h-8 w-8'
                      }`}
                    >
                      <TechIcon icon={skill.icon} color={skill.color} size={skills.length === 1 ? 32 : 19} />
                    </span>
                    <span className={`min-w-0 font-medium leading-tight text-slate-200 break-words ${skills.length === 1 ? 'text-lg' : 'text-[0.84rem]'}`}>
                      {skill.name}
                      {skills.length === 1 && <span className="mt-1 block text-xs font-normal text-muted">Primary language</span>}
                    </span>
                  </motion.li>
                ))}
              </motion.ul>
            </Card>
          </motion.div>
        ))}
      </motion.div>
    </Section>
  );
}
