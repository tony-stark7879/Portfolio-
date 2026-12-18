import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Briefcase, ChevronDown, Download, Mail, MapPin } from 'lucide-react';
import { useState, type ReactNode } from 'react';
import { siFastapi, siPython, siRobotframework } from 'simple-icons';
import { profile } from '../data/portfolio';
import { useTypewriter } from '../hooks/useTypewriter';
import { GitHubIcon, LinkedInIcon } from './ui/BrandIcons';
import { EASE_OUT } from './ui/Reveal';
import { TechIcon } from './ui/TechIcon';

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.15 } },
};
const item = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE_OUT } },
};

const socials = [
  { label: 'GitHub', href: profile.github, icon: <GitHubIcon size={18} /> },
  { label: 'LinkedIn', href: profile.linkedin, icon: <LinkedInIcon size={18} /> },
  { label: 'Email', href: `mailto:${profile.email}`, icon: <Mail size={18} /> },
];

function ProfilePhoto() {
  const reduce = useReducedMotion();
  const [failed, setFailed] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.92, x: 30 }}
      animate={{ opacity: 1, scale: 1, x: 0 }}
      transition={{ duration: 0.9, ease: EASE_OUT, delay: 0.25 }}
      className="relative order-first mx-auto w-full max-w-[15rem] sm:max-w-[20rem] lg:order-none lg:max-w-[24rem]"
    >
      <motion.div
        animate={reduce ? undefined : { y: [0, -12, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        className="relative"
      >
        {/* Glow */}
        <div className="absolute -inset-6 rounded-[2.5rem] bg-linear-to-br from-primary/40 via-secondary/20 to-transparent blur-3xl" />
        {/* Rotating gradient ring */}
        <div className="absolute -inset-[2px] overflow-hidden rounded-[2.1rem]">
          <div className="absolute left-1/2 top-1/2 aspect-square w-[160%] -translate-x-1/2 -translate-y-1/2 animate-spin-slow bg-[conic-gradient(from_0deg,#3B82F6,#22D3EE,transparent_35%,transparent_60%,#3B82F6)]" />
        </div>

        <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-card">
          {failed ? (
            <div className="grid h-full w-full place-items-center bg-linear-to-br from-surface to-card">
              <span className="font-display text-7xl font-bold text-gradient">AP</span>
            </div>
          ) : (
            <img
              src={profile.photo}
              alt="Portrait of Ashish Parmar"
              width={1122}
              height={1402}
              fetchPriority="high"
              decoding="async"
              onError={() => setFailed(true)}
              className="h-full w-full object-cover object-top"
            />
          )}
          <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-night/70 via-transparent to-transparent" />
          <div className="absolute inset-x-4 bottom-4 hidden items-center gap-3 rounded-xl sm:flex border border-white/10 bg-night/60 px-3.5 py-2.5 backdrop-blur-md">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400/70" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
            </span>
            <div className="min-w-0 text-left">
              <p className="truncate text-sm font-semibold text-ink">{profile.currentRole}</p>
              <p className="truncate text-xs text-muted">@ {profile.currentCompany} · Indore, India</p>
            </div>
          </div>
        </div>

        {/* Floating tech chips */}
        <FloatingChip className="-left-5 top-10 sm:-left-10" delay={0.7} label="Python" icon={<TechIcon icon={siPython} color="#4B8BBE" size={18} />} />
        <FloatingChip className="-right-4 top-1/3 sm:-right-10" delay={0.85} label="FastAPI" icon={<TechIcon icon={siFastapi} size={18} />} />
        <FloatingChip className="-left-4 bottom-24 sm:-left-12" delay={1} label="Robot Framework" icon={<TechIcon icon={siRobotframework} size={18} />} />
      </motion.div>
    </motion.div>
  );
}

function FloatingChip({ className, label, icon, delay }: { className: string; label: string; icon: ReactNode; delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay, duration: 0.5, ease: EASE_OUT }}
      className={`glass absolute hidden items-center gap-2 rounded-xl px-3 py-2 text-xs font-medium sm:flex text-ink shadow-[0_10px_30px_-10px_rgba(0,0,0,0.7)] ${className}`}
      aria-hidden="true"
    >
      {icon}
      {label}
    </motion.div>
  );
}

export function Hero() {
  const reduce = useReducedMotion();
  const typed = useTypewriter(profile.rotatingTitles, { reduced: Boolean(reduce) });

  return (
    <section id="home" aria-labelledby="home-title" className="relative flex min-h-svh items-center pb-20 pt-28 sm:pt-32">
      <div className="container-x grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
        <motion.div variants={container} initial="hidden" animate="show" className="text-center lg:text-left">
          <motion.p variants={item} className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-4 py-1.5 text-xs font-medium text-sky-200">
            <Briefcase size={14} aria-hidden="true" />
            {profile.currentRole} at {profile.currentCompany}
          </motion.p>

          <motion.h1 variants={item} id="home-title" className="font-display text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
            <span className="block text-lg font-medium tracking-normal text-muted sm:text-xl">Hi, I'm</span>
            {profile.firstName} <span className="text-gradient">{profile.lastName}</span>
          </motion.h1>

          <motion.p variants={item} className="mt-5 font-display text-xl font-semibold text-slate-200 sm:text-2xl">
            {profile.headline}
          </motion.p>

          <motion.p variants={item} className="mt-4 flex min-h-[1.75rem] items-center justify-center font-mono text-sm text-secondary sm:text-base lg:justify-start">
            <span className="mr-2 text-primary" aria-hidden="true">
              &gt;
            </span>
            <span aria-hidden="true">{typed}</span>
            <span aria-hidden="true" className="ml-0.5 inline-block h-5 w-[2px] animate-blink bg-secondary" />
            <span className="sr-only">{profile.rotatingTitles.join(', ')}</span>
          </motion.p>

          <motion.p variants={item} className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg lg:mx-0">
            {profile.intro}
          </motion.p>

          <motion.div variants={item} className="mt-9 flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start">
            <motion.a href="#projects" whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }} className="btn btn-primary w-full sm:w-auto">
              Explore My Work
              <ArrowRight size={17} aria-hidden="true" />
            </motion.a>
            <motion.a
              href={profile.resume}
              download={profile.resumeFileName}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="btn btn-outline w-full sm:w-auto"
            >
              <Download size={17} aria-hidden="true" />
              Download Resume
            </motion.a>
          </motion.div>

          <motion.div variants={item} className="mt-9 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
            {socials.map((social) => (
              <motion.a
                key={social.label}
                href={social.href}
                target={social.href.startsWith('http') ? '_blank' : undefined}
                rel={social.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                aria-label={social.label}
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.92 }}
                className="grid h-11 w-11 place-items-center rounded-xl border border-slate-400/15 bg-white/[0.03] text-muted transition-colors duration-300 hover:border-secondary/50 hover:text-secondary hover:shadow-[0_0_20px_-6px_rgba(34,211,238,0.6)]"
              >
                {social.icon}
              </motion.a>
            ))}
            <span className="ml-1 inline-flex items-center gap-1.5 text-sm text-muted">
              <MapPin size={15} className="text-secondary" aria-hidden="true" />
              Indore, India
            </span>
          </motion.div>
        </motion.div>

        <ProfilePhoto />
      </div>

      <motion.a
        href="#about"
        aria-label="Scroll to About section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1 text-xs text-muted transition-colors hover:text-secondary md:flex"
      >
        <span className="font-mono">scroll</span>
        <motion.span animate={reduce ? undefined : { y: [0, 6, 0] }} transition={{ duration: 1.6, repeat: Infinity }}>
          <ChevronDown size={18} />
        </motion.span>
      </motion.a>
    </section>
  );
}
