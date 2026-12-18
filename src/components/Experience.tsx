import { motion } from 'framer-motion';
import { Building2, Calendar, CheckCircle2, MapPin } from 'lucide-react';
import { experiences, type Experience as ExperienceItem } from '../data/portfolio';
import { Card } from './ui/Card';
import { EASE_OUT, viewportOnce } from './ui/Reveal';
import { Section } from './ui/Section';

function TimelineCard({ job }: { job: ExperienceItem }) {
  const featured = Boolean(job.current);

  return (
    <Card featured={featured} className={featured ? 'p-6 sm:p-8' : 'p-6'}>
      {featured && (
        <div className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-primary/15 blur-3xl" aria-hidden="true" />
      )}

      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex items-start gap-4">
          <span
            className={`grid shrink-0 place-items-center rounded-xl border text-secondary ${
              featured
                ? 'h-12 w-12 border-primary/30 bg-linear-to-br from-primary/25 to-secondary/10'
                : 'h-10 w-10 border-slate-400/15 bg-white/[0.03]'
            }`}
          >
            <Building2 size={featured ? 22 : 18} aria-hidden="true" />
          </span>
          <div>
            <h3 className={`font-display font-semibold text-ink ${featured ? 'text-xl sm:text-2xl' : 'text-lg'}`}>{job.company}</h3>
            <p className={`mt-0.5 font-medium ${featured ? 'text-gradient text-base' : 'text-sm text-sky-300'}`}>{job.role}</p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 sm:flex-col sm:items-end">
          {featured && (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-1 text-xs font-medium text-emerald-300">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
              Current Role
            </span>
          )}
          <span className="inline-flex items-center gap-1.5 text-xs text-muted">
            <Calendar size={13} aria-hidden="true" />
            {job.period}
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-muted">
            <MapPin size={13} aria-hidden="true" />
            {job.location}
          </span>
        </div>
      </div>

      <ul className={`mt-6 space-y-3 ${featured ? 'text-[0.95rem]' : 'text-sm'}`}>
        {job.points.map((point) => (
          <li key={point} className="flex gap-3 leading-relaxed text-slate-300">
            <CheckCircle2 size={17} className="mt-[3px] shrink-0 text-secondary/80" aria-hidden="true" />
            <span>{point}</span>
          </li>
        ))}
      </ul>

      <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technologies used">
        {job.tags.map((tag) => (
          <li key={tag} className="tag">
            {tag}
          </li>
        ))}
      </ul>
    </Card>
  );
}

export function Experience() {
  return (
    <Section
      id="experience"
      eyebrow="03 · Experience"
      title="Professional Experience"
      subtitle="From internships in backend automation to building APIs and automation for enterprise supercomputing systems."
    >
      <div className="relative">
        {/* Timeline rail */}
        <motion.div
          aria-hidden="true"
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 1.4, ease: EASE_OUT }}
          className="absolute bottom-0 left-[15px] top-2 w-px origin-top bg-linear-to-b from-primary via-secondary/50 to-transparent sm:left-[19px]"
        />

        <ol className="space-y-8 sm:space-y-10">
          {experiences.map((job) => (
            <motion.li
              key={job.company}
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={viewportOnce}
              transition={{ duration: 0.7, ease: EASE_OUT }}
              className="relative pl-11 sm:pl-14"
            >
              <span aria-hidden="true" className="absolute left-0 top-7 grid h-[31px] w-[31px] place-items-center sm:h-[39px] sm:w-[39px]">
                {job.current && <span className="absolute inset-0 animate-ping rounded-full bg-primary/30" />}
                <span
                  className={`relative grid place-items-center rounded-full border-2 bg-night ${
                    job.current
                      ? 'h-full w-full border-secondary shadow-[0_0_20px_rgba(34,211,238,0.55)]'
                      : 'h-5 w-5 border-primary/60 sm:h-6 sm:w-6'
                  }`}
                >
                  <span className={`rounded-full bg-linear-to-br from-primary to-secondary ${job.current ? 'h-3 w-3' : 'h-2 w-2'}`} />
                </span>
              </span>
              <TimelineCard job={job} />
            </motion.li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
