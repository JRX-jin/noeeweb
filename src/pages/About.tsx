import { motion } from 'motion/react';
import type { ReactNode } from 'react';
import { History, FlaskConical, Layers, Cpu, BadgeCheck, Plane } from 'lucide-react';
import aboutLabPhoto from '../assets/侧视图（已修）.png';
import { useTranslation } from '../contexts/LanguageContext';

const MILESTONE_META = [
  { year: '2018', titleKey: 'about.ms0.title', descKey: 'about.ms0.desc' },
  { year: '2020', titleKey: 'about.ms1.title', descKey: 'about.ms1.desc' },
  { year: '2022', titleKey: 'about.ms2.title', descKey: 'about.ms2.desc' },
  { year: '2024', titleKey: 'about.ms3.title', descKey: 'about.ms3.desc' },
] as const;

const HIGHLIGHT_ICONS = [FlaskConical, Layers, Cpu, BadgeCheck, Plane] as const;
const HIGHLIGHT_KEYS = [
  'about.highlight0',
  'about.highlight1',
  'about.highlight2',
  'about.highlight3',
  'about.highlight4',
] as const;

function AboutReveal({
  children,
  delay = 0,
  className = '',
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40, filter: 'blur(8px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '-12% 0px' }}
      transition={{ duration: 0.85, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default function About() {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen bg-white/88 pt-32 pb-32 backdrop-blur-[2px]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Vision Header */}
        <AboutReveal>
          <header className="mb-32 max-w-4xl">
            <motion.span
              className="text-noee-blue inline-block font-bold tracking-widest uppercase text-xs"
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
            >
              {t('about.page.kicker')}
            </motion.span>
            <motion.h1
              className="font-display mt-8 text-4xl font-black leading-[1.08] tracking-tight text-noee-slate-900 sm:text-5xl md:text-6xl lg:text-7xl"
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.75, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              {t('about.page.hero')}
            </motion.h1>
          </header>
        </AboutReveal>

        {/* Intro copy + lab photo — text flexes, image column fixed width so layout stays balanced */}
        <div className="mb-32 grid grid-cols-1 items-start gap-10 md:gap-12 lg:mb-36 lg:grid-cols-[minmax(0,1fr)_420px] lg:items-start lg:gap-x-10 lg:gap-y-0 xl:grid-cols-[minmax(0,1fr)_460px] xl:gap-x-14">
          <AboutReveal
            delay={0.05}
            className="mx-auto w-full max-w-xl space-y-0 lg:mx-0 lg:max-w-[min(100%,684px)] lg:pr-2 xl:pr-4"
          >
            <h2 className="font-display mb-0 mt-[25px] box-border w-full max-w-[684px] min-h-[136px] text-[50px] font-bold leading-[1.12] tracking-tight text-noee-blue">
              {t('about.page.section_title')}
            </h2>
            <p className="mx-0 my-[35px] box-border min-h-[130px] text-pretty pt-[30px] text-[15px] font-light leading-[1.72] text-noee-ink/65 md:text-base md:leading-[1.76]">
              {t('about.page.section_p')}
            </p>
            <motion.p
              className="-mx-px my-[45px] box-border w-full max-w-[684px] border-t border-noee-ink/15 px-0 py-6 text-pretty text-[15px] font-light leading-[1.72] text-noee-ink/65 md:text-base md:leading-[1.76]"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-5%' }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            >
              {t('about.page.section_blurb')}
            </motion.p>
          </AboutReveal>

          <motion.div
            className="mt-10 flex w-full justify-center self-start sm:mt-12 lg:mt-20 lg:block lg:w-full xl:mt-24"
            initial={{ opacity: 0, y: 44, scale: 0.94, filter: 'blur(12px)' }}
            whileInView={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
            viewport={{ once: true, margin: '-10% 0px' }}
            transition={{ duration: 0.9, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.div
              className="group relative aspect-[4/3] w-full max-w-[min(100%,400px)] overflow-hidden rounded-2xl bg-noee-slate-200 shadow-[0_20px_56px_-10px_rgba(119,184,229,0.45),0_12px_32px_-16px_rgba(15,23,42,0.16)] ring-1 ring-noee-blue/25 sm:max-w-[min(100%,420px)] lg:max-w-full"
              whileHover={{
                y: -8,
                scale: 1.02,
                boxShadow:
                  '0 28px 64px -8px rgba(119, 184, 229, 0.55), 0 14px 36px -12px rgba(15, 23, 42, 0.18)',
              }}
              transition={{ type: 'spring', stiffness: 280, damping: 22 }}
            >
              <motion.img
                src={aboutLabPhoto}
                alt={t('about.page.lab_alt')}
                className="h-full w-full rounded-2xl object-contain object-center"
                initial={{ scale: 1 }}
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              />
            </motion.div>
          </motion.div>
        </div>

        {/* Company Highlights */}
        <section className="mb-32 border border-noee-slate-100 bg-gradient-to-br from-white via-white to-noee-slate-50/90 px-6 py-10 shadow-[0_1px_0_0_rgba(15,23,42,0.04)] md:mb-40 md:px-10 md:py-14">
          <AboutReveal className="mb-10 md:mb-12">
            <h2 className="font-display text-2xl font-bold tracking-tight text-noee-slate-900 md:text-3xl">
              {t('about.page.highlights_title')}
            </h2>
          </AboutReveal>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">
            {HIGHLIGHT_KEYS.map((titleKey, index) => {
              const Icon = HIGHLIGHT_ICONS[index];
              return (
              <motion.article
                key={titleKey}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.5, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -4, transition: { type: 'spring', stiffness: 380, damping: 24 } }}
                className="group relative flex min-h-[140px] flex-col gap-4 overflow-hidden rounded-lg border border-noee-slate-100 bg-white/95 p-5 shadow-sm transition-shadow hover:border-noee-blue/35 hover:shadow-md hover:shadow-noee-blue/10"
              >
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-noee-yellow via-noee-blue/80 to-transparent opacity-0 transition-opacity group-hover:opacity-100"
                />
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-noee-blue/10 text-noee-blue ring-1 ring-noee-blue/15 transition-colors group-hover:bg-noee-blue/15">
                  <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden />
                </div>
                <h3 className="font-display min-w-0 text-[15px] font-semibold leading-snug tracking-tight text-noee-slate-900 md:text-base">
                  {t(titleKey)}
                </h3>
              </motion.article>
              );
            })}
          </div>
        </section>

        {/* Milestones */}
        <section className="mb-40">
          <AboutReveal className="mb-16 flex items-center gap-4">
            <motion.div whileHover={{ rotate: [0, -8, 8, 0] }} transition={{ duration: 0.6 }}>
              <History className="text-noee-blue" size={24} />
            </motion.div>
            <h2 className="font-display text-2xl font-bold tracking-tight">{t('about.page.milestones_title')}</h2>
          </AboutReveal>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
            {MILESTONE_META.map((stone, i) => (
              <motion.div
                key={stone.year}
                initial={{ opacity: 0, y: 36 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-8%' }}
                transition={{
                  duration: 0.65,
                  delay: i * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -8, transition: { type: 'spring', stiffness: 320, damping: 22 } }}
                className="group min-w-0 cursor-default rounded-sm border border-transparent bg-white/70 p-5 shadow-sm transition-shadow hover:border-noee-slate-100 hover:shadow-lg hover:shadow-noee-slate-900/5"
              >
                <div className="origin-left font-sans tabular-nums text-4xl font-bold text-noee-blue transition-transform group-hover:scale-110">
                  {stone.year}
                </div>
                <div className="mb-6 mt-4 h-[2px] w-full bg-noee-ink/5 transition-colors group-hover:bg-noee-yellow" />
                <h3 className="font-display mb-7 min-w-0 text-[23px] font-bold leading-[1.12] tracking-tight">
                  {t(stone.titleKey)}
                </h3>
                <p
                  className={`text-pretty text-sm leading-relaxed text-noee-ink/60${i === 0 ? ' py-[25px]' : ''}`}
                >
                  {t(stone.descKey)}
                </p>
              </motion.div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
