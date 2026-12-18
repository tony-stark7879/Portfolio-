import { motion, type Variants } from 'framer-motion';
import { Car, CheckCircle2, Cpu, Lock, SquareParking } from 'lucide-react';
import { projects, type Project } from '../data/portfolio';
import { trackSpotlight } from './ui/Card';
import { EASE_OUT, viewportOnce } from './ui/Reveal';
import { Section } from './ui/Section';

/** Child animations are driven by the parent card's reveal, so they never miss an in-view event. */
const lineVariants: Variants = {
  hidden: { opacity: 0, x: -6 },
  show: (i: number) => ({ opacity: 1, x: 0, transition: { delay: 0.4 + i * 0.12, duration: 0.35 } }),
};
const slotVariants: Variants = {
  hidden: { opacity: 0, scale: 0.85 },
  show: (i: number) => ({ opacity: 1, scale: 1, transition: { delay: 0.3 + i * 0.04 } }),
};
const cardVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE_OUT } },
};

/** Decorative illustration of API and automation calls (not a screenshot). */
function TerminalVisual() {
  const lines = [
    { prompt: true, text: 'GET /redfish/v1/Systems' },
    { prompt: false, text: '200 OK · system inventory', ok: true },
    { prompt: true, text: 'GET /redfish/v1/UpdateService/FirmwareInventory' },
    { prompt: false, text: '200 OK · firmware versions', ok: true },
    { prompt: true, text: 'POST /redfish/v1/Systems/1/Actions/ComputerSystem.Reset' },
    { prompt: false, text: '204 No Content · power action accepted', ok: true },
    { prompt: true, text: 'robot --outputdir results health_checks.robot' },
    { prompt: false, text: 'PASS · sensors · telemetry · firmware', ok: true },
  ];

  return (
    <div aria-hidden="true" className="relative h-full min-h-[18rem] overflow-hidden rounded-2xl border border-slate-400/10 bg-[#060a14]/90 shadow-inner">
      <div className="flex items-center gap-2 border-b border-slate-400/10 px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-rose-400/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-amber-300/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
        <span className="ml-3 font-mono text-[0.7rem] text-muted">hpc-platform · automation</span>
      </div>
      <div className="space-y-1.5 p-4 font-mono text-[0.72rem] leading-relaxed sm:text-xs">
        {lines.map((line, i) => (
          <motion.p
            key={line.text}
            custom={i}
            variants={lineVariants}
            className={`break-all ${line.prompt ? 'text-slate-200' : line.ok ? 'pl-4 text-emerald-300/80' : 'pl-4 text-muted'}`}
          >
            {line.prompt && <span className="mr-2 text-secondary">$</span>}
            {line.text}
          </motion.p>
        ))}
        <p className="pt-1 text-slate-200">
          <span className="mr-2 text-secondary">$</span>
          <span className="inline-block h-3.5 w-[7px] translate-y-0.5 animate-blink bg-secondary" />
        </p>
      </div>
      <p className="absolute bottom-3 right-4 font-mono text-[0.65rem] text-slate-500">illustrative workflow</p>
    </div>
  );
}

/** Decorative parking-slot grid illustrating the reservation flow. */
function ParkingVisual() {
  const occupied = new Set([1, 4, 6, 9]);
  const reserved = 7;

  return (
    <div aria-hidden="true" className="relative h-full min-h-[18rem] overflow-hidden rounded-2xl border border-slate-400/10 bg-[#060a14]/90 p-5">
      <div className="mb-4 flex items-center justify-between">
        <span className="font-mono text-[0.7rem] text-muted">Level 1 · Mall parking</span>
        <span className="rounded-full bg-secondary/10 px-2.5 py-1 font-mono text-[0.65rem] text-secondary">7 slots free</span>
      </div>
      <div className="grid grid-cols-4 gap-2.5">
        {Array.from({ length: 12 }, (_, i) => {
          const isReserved = i === reserved;
          const isTaken = occupied.has(i);
          return (
            <motion.div
              key={i}
              custom={i}
              variants={slotVariants}
              className={`grid aspect-[5/4] place-items-center rounded-lg border border-dashed text-[0.65rem] font-mono ${
                isReserved
                  ? 'border-secondary bg-secondary/15 text-secondary shadow-[0_0_20px_-4px_rgba(34,211,238,0.6)]'
                  : isTaken
                    ? 'border-slate-500/30 bg-slate-500/10 text-slate-400'
                    : 'border-primary/30 text-primary/70'
              }`}
            >
              {isTaken ? <Car size={18} /> : isReserved ? 'YOU' : `P${i + 1}`}
            </motion.div>
          );
        })}
      </div>
      <div className="mt-4 flex items-center gap-4 font-mono text-[0.65rem] text-muted">
        <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-sm border border-primary/50" /> free</span>
        <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-sm bg-slate-500/50" /> taken</span>
        <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-sm bg-secondary" /> reserved</span>
      </div>
    </div>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const reversed = index % 2 === 1;
  const Icon = project.visual === 'terminal' ? Cpu : SquareParking;

  return (
    <motion.article
      variants={cardVariants}
      initial="hidden"
      whileInView="show"
      viewport={viewportOnce}
      whileHover={{ y: -6 }}
      onMouseMove={trackSpotlight}
      className={`card group p-5 sm:p-7 ${index === 0 ? 'ring-gradient' : ''}`}
    >
      <div className={`grid items-stretch gap-8 lg:grid-cols-2 lg:gap-10 ${reversed ? 'lg:[&>*:first-child]:order-2' : ''}`}>
        <div className="flex flex-col">
          <div className="mb-5 flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-xl border border-primary/25 bg-linear-to-br from-primary/25 to-secondary/10 text-secondary transition-transform duration-300 group-hover:rotate-6">
              <Icon size={21} aria-hidden="true" />
            </span>
            <span className="font-mono text-xs uppercase tracking-wider text-secondary">{project.label}</span>
          </div>

          <h3 className="font-display text-2xl font-bold leading-tight text-ink sm:text-[1.7rem]">{project.title}</h3>
          <p className="mt-4 leading-relaxed text-slate-300">{project.description}</p>

          {project.contributions && (
            <ul className="mt-5 space-y-2.5">
              {project.contributions.map((point) => (
                <li key={point} className="flex gap-3 text-sm leading-relaxed text-slate-300">
                  <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-secondary/80" aria-hidden="true" />
                  {point}
                </li>
              ))}
            </ul>
          )}

          <div className="mt-auto pt-6">
            <p className="mb-3 font-mono text-[0.7rem] uppercase tracking-wider text-muted">Technologies</p>
            <ul className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <li key={tech} className="tag">
                  {tech}
                </li>
              ))}
            </ul>
            {project.note && (
              <p className="mt-5 inline-flex items-center gap-2 text-xs text-muted">
                <Lock size={13} aria-hidden="true" />
                {project.note}
              </p>
            )}
          </div>
        </div>

        <div className="transition-transform duration-500 group-hover:scale-[1.015]">
          {project.visual === 'terminal' ? <TerminalVisual /> : <ParkingVisual />}
        </div>
      </div>
    </motion.article>
  );
}

export function Projects() {
  return (
    <Section
      id="projects"
      eyebrow="04 · Projects"
      title="Featured Projects"
      subtitle="Selected work across enterprise platform engineering and full-stack web development."
    >
      <div className="space-y-8">
        {projects.map((project, index) => (
          <ProjectCard key={project.title} project={project} index={index} />
        ))}
      </div>
    </Section>
  );
}
