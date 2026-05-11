import { motion, useScroll, useMotionValue, useSpring, useTransform } from 'motion/react';
import { useRef, ReactNode, useState, type CSSProperties, type MouseEvent, type PointerEvent } from 'react';
import { ShieldCheck, Zap, Activity, Award, ArrowRight } from 'lucide-react';
import Button from '../components/ui/Button';
import { Link } from 'react-router-dom';
import { useTranslation } from '../contexts/LanguageContext';
import ProductMatrixLineup from '../components/home/ProductMatrixLineup';
import philosophyExplodedMotor from '../assets/Unti1tled-(12).png';
import matrixBrandMark from '../assets/资源 2.png';
import heroSideImage from '../assets/IMG_3840.jpg';

/** Hero washes — white base so left column and photo seam match `bg-white`. */
const heroWashBase = '#ffffff';
const heroOverlayWashLR: CSSProperties = {
  background: `linear-gradient(to right, ${heroWashBase} 0%, rgba(255,255,255,0.94) 22%, rgba(255,255,255,0.48) 40%, rgba(255,255,255,0.12) 54%, transparent 72%)`,
};
const heroOverlayWashTB: CSSProperties = {
  background:
    'linear-gradient(to top, rgba(255,255,255,0.5) 0%, rgba(255,255,255,0.06) 34%, transparent 56%, rgba(255,255,255,0.32) 100%)',
};
const heroOverlayRadial: CSSProperties = {
  background:
    'radial-gradient(ellipse 120% 132% at 88% 44%, transparent 10%, rgba(119,184,229,0.06) 42%, rgba(255,255,255,0.4) 100%)',
};

/** Hero side photo: wide soft alpha mask (LTR); same base color sits under transparent mask pixels. */
const heroPhotoRevealMask: CSSProperties = {
  WebkitMaskImage:
    'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.06) 10%, rgba(0,0,0,0.22) 24%, rgba(0,0,0,0.52) 40%, rgba(0,0,0,0.82) 54%, #000 68%, #000 100%)',
  maskImage:
    'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.06) 10%, rgba(0,0,0,0.22) 24%, rgba(0,0,0,0.52) 40%, rgba(0,0,0,0.82) 54%, #000 68%, #000 100%)',
  WebkitMaskSize: '100% 100%',
  maskSize: '100% 100%',
  WebkitMaskRepeat: 'no-repeat',
  maskRepeat: 'no-repeat',
};

const heroEase = [0.22, 1, 0.36, 1] as const;

const heroEnterContainer = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.11, delayChildren: 0.14 },
  },
};

const heroTitleGroup = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
};

const heroEnterLead = {
  hidden: { opacity: 0, x: -36, filter: 'blur(14px)' },
  visible: {
    opacity: 1,
    x: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.88, ease: heroEase },
  },
};

const heroEnterAccent = {
  hidden: { opacity: 0, x: -28, filter: 'blur(10px)' },
  visible: {
    opacity: 1,
    x: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.92, ease: heroEase },
  },
};

const heroEnterDesc = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.72, ease: heroEase } },
};

const heroEnterCtas = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.09, delayChildren: 0.06 },
  },
};

const heroEnterCtaItem = {
  hidden: { opacity: 0, y: 18, scale: 0.97 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.58, ease: heroEase } },
};

function Reveal({
  children,
  delay = 0,
  width = 'fit-content',
  className = '',
}: {
  children: ReactNode;
  delay?: number;
  width?: 'fit-content' | '100%';
  className?: string;
  key?: string | number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{
        duration: 1,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={className}
      style={{ width }}
    >
      {children}
    </motion.div>
  );
}

function PhilosophyExplodedVisual({ src, alt }: { src: string; alt: string }) {
  const tiltRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const smoothX = useSpring(mx, { stiffness: 210, damping: 28 });
  const smoothY = useSpring(my, { stiffness: 210, damping: 28 });
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [9, -9]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-12, 12]);

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = tiltRef.current;
    if (!el) return;
    const { left, top, width, height } = el.getBoundingClientRect();
    mx.set((e.clientX - left) / width - 0.5);
    my.set((e.clientY - top) / height - 0.5);
  };

  const handleLeave = () => {
    mx.set(0);
    my.set(0);
    setHovered(false);
  };

  return (
    <motion.div
      ref={tiltRef}
      className="mx-auto flex max-w-full justify-center [perspective:1200px]"
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      onPointerEnter={() => setHovered(true)}
    >
      <motion.div
        className="relative w-full"
        initial={{
          opacity: 0,
          y: 56,
          scale: 0.82,
          filter: 'blur(16px)',
        }}
        whileInView={{
          opacity: 1,
          y: 0,
          scale: 1,
          filter: 'blur(0px)',
        }}
        viewport={{ once: true, margin: '-10% 0px -10% 0px', amount: 0.18 }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
      >
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-0 -m-8 rounded-[2.5rem] bg-gradient-to-tr from-noee-blue/35 via-noee-blue/5 to-noee-yellow/25 blur-3xl"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{
            opacity: hovered ? 0.78 : 0.42,
            scale: hovered ? 1.1 : 1,
          }}
          transition={{ duration: 0.45 }}
        />
        <motion.div
          className="relative z-[1]"
          initial={{ rotateX: 18 }}
          whileInView={{ rotateX: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.1, delay: 0.04, ease: [0.22, 1, 0.36, 1] }}
          style={{ transformStyle: 'preserve-3d', transformPerspective: 1200 }}
        >
          <motion.div
            className="will-change-transform"
            animate={hovered ? { y: 0 } : { y: [0, -14, 0] }}
            transition={
              hovered
                ? { type: 'spring', stiffness: 400, damping: 30 }
                : { duration: 5.5, repeat: Infinity, ease: 'easeInOut', repeatType: 'mirror' }
            }
          >
            <motion.img
              src={src}
              alt={alt}
              style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
              className="relative block h-[min(864px,92vh)] w-[min(720px,100%)] max-w-full rounded-none object-contain object-center drop-shadow-[0_32px_60px_rgba(15,23,42,0.2)]"
              whileHover={{
                scale: 1.06,
                filter:
                  'drop-shadow(0 40px 70px rgba(119, 184, 229, 0.38)) drop-shadow(0 22px 44px rgba(15,23,42,0.2))',
              }}
              transition={{ type: 'spring', stiffness: 380, damping: 24 }}
            />
          </motion.div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);
  const philosophyRef = useRef<HTMLDivElement>(null);
  const appsRef = useRef<HTMLDivElement>(null);
  const matrixRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const { scrollYProgress: philosophyProgress } = useScroll({
    target: philosophyRef,
    offset: ["start end", "end start"]
  });

  const { scrollYProgress: appsProgress } = useScroll({
    target: appsRef,
    offset: ["start end", "end start"]
  });

  const smoothY = useSpring(scrollYProgress, { stiffness: 40, damping: 20 });
  
  const heroVisualOpacity = useTransform(smoothY, [0, 0.1, 0.2], [1, 1, 0]);
  
  const heroGridY = useTransform(smoothY, [0, 0.3], [0, 150]);
  const heroTextOpacity = useTransform(smoothY, [0, 0.1], [1, 0]);
  
  const philSideY = useTransform(philosophyProgress, [0, 1], [-50, 50]);
  const appsGridX = useTransform(appsProgress, [0, 1], [-20, 20]);

  const heroSectionRef = useRef<HTMLElement>(null);
  const heroParallaxX = useMotionValue(0);
  const heroParallaxY = useMotionValue(0);
  const heroParallaxSpringX = useSpring(heroParallaxX, { stiffness: 38, damping: 24 });
  const heroParallaxSpringY = useSpring(heroParallaxY, { stiffness: 38, damping: 24 });
  const heroImgShiftX = useTransform(heroParallaxSpringX, [-0.5, 0.5], [16, -16]);
  const heroImgShiftY = useTransform(heroParallaxSpringY, [-0.5, 0.5], [12, -12]);

  const onHeroPointerMove = (e: PointerEvent<HTMLElement>) => {
    const el = heroSectionRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    heroParallaxX.set((e.clientX - r.left) / r.width - 0.5);
    heroParallaxY.set((e.clientY - r.top) / r.height - 0.5);
  };

  const onHeroPointerLeave = () => {
    heroParallaxX.set(0);
    heroParallaxY.set(0);
  };

  const { t } = useTranslation();

  return (
    <div ref={containerRef} className="relative bg-transparent font-sans">
      {/* Section 1: Hero — photo pinned right + global washes; copy overlaid left */}
      <section
        ref={heroSectionRef}
        onPointerMove={onHeroPointerMove}
        onPointerLeave={onHeroPointerLeave}
        className="relative flex min-h-screen flex-col justify-center overflow-hidden bg-white px-6 pb-16 pt-24"
      >
        {/* One-shot scan sweep */}
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-0 z-[4] overflow-hidden"
          initial={false}
        >
          <motion.div
            className="absolute left-[-5%] right-[-5%] h-[28%] max-h-[220px] bg-gradient-to-b from-transparent via-noee-blue/[0.09] to-transparent"
            initial={{ top: '-22%' }}
            animate={{ top: '108%' }}
            transition={{ duration: 2.35, delay: 0.28, ease: [0.2, 0.85, 0.15, 1] }}
          />
        </motion.div>

        {/* Background photo + gradients (scroll-linked fade on whole stack) */}
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-0 z-0"
          style={{ opacity: heroVisualOpacity }}
        >
          <motion.div
            className="absolute inset-y-0 right-0 w-[min(100%,68vw)] bg-white sm:w-[min(100%,62vw)] lg:w-[min(100%,52vw)] lg:max-w-[780px]"
            initial={{ opacity: 0, clipPath: 'inset(0 0 0 100%)' }}
            animate={{ opacity: 1, clipPath: 'inset(0 0 0 0%)' }}
            transition={{ duration: 1.15, delay: 0.12, ease: heroEase }}
          >
            <motion.div
              className="relative z-0 h-full w-full overflow-hidden"
              style={heroPhotoRevealMask}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.9, delay: 0.45, ease: heroEase }}
            >
              <motion.img
                src={heroSideImage}
                alt=""
                decoding="async"
                style={{ x: heroImgShiftX, y: heroImgShiftY }}
                className="h-full w-full object-cover object-[76%_center] opacity-[0.68] will-change-transform"
                initial={{ scale: 1.06 }}
                animate={{ scale: 1 }}
                transition={{ duration: 1.25, delay: 0.2, ease: heroEase }}
              />
            </motion.div>
          </motion.div>
          <div className="absolute inset-0" style={heroOverlayWashLR} />
          <div className="absolute inset-0" style={heroOverlayWashTB} />
          <div className="absolute inset-0" style={heroOverlayRadial} />
        </motion.div>

        <motion.div
          style={{ y: heroGridY }}
          className="pointer-events-none absolute inset-0 z-[1] tech-grid animate-grid opacity-[0.16] motion-reduce:animate-none motion-reduce:opacity-[0.1]"
        />

        <div className="relative z-10 mx-auto flex min-h-[min(100vh,920px)] w-full max-w-7xl flex-col justify-center py-10 lg:min-h-[calc(100vh-5rem)] lg:py-16">
          <motion.div
            style={{ opacity: heroTextOpacity }}
            className="flex max-w-xl flex-col items-start text-left sm:max-w-[34rem] lg:max-w-[42rem] lg:pr-8"
            variants={heroEnterContainer}
            initial="hidden"
            animate="visible"
          >
            <motion.h1 variants={heroTitleGroup} className="font-display relative mb-8 max-w-full">
              <motion.span
                aria-hidden
                className="pointer-events-none absolute -left-1 top-1 bottom-1 hidden w-px origin-top bg-gradient-to-b from-noee-blue via-noee-blue/70 to-transparent lg:block"
                initial={{ scaleY: 0, opacity: 0 }}
                animate={{ scaleY: 1, opacity: 1 }}
                transition={{ duration: 0.75, delay: 0.35, ease: heroEase }}
              />
              <motion.span
                variants={heroEnterLead}
                className="relative block text-[1.75rem] font-black leading-[1.05] tracking-[-0.035em] text-noee-slate-900 drop-shadow-[0_1px_24px_rgba(255,255,255,0.85)] sm:text-[2.125rem] md:text-[2.625rem] lg:text-[137px] lg:leading-[0.98] xl:text-[137px]"
              >
                {t('hero.title.lead')}
              </motion.span>
              <motion.span
                variants={heroEnterAccent}
                className="relative mt-2 block w-full max-w-full whitespace-nowrap text-[1.875rem] font-black leading-[1.02] tracking-[-0.04em] text-[#77B8E5] drop-shadow-[0_1px_20px_rgba(255,255,255,0.75)] sm:mt-2.5 sm:text-[2.375rem] md:text-[2.75rem] lg:mt-3 lg:w-[621px] lg:min-w-[621px] lg:max-w-[621px] lg:shrink-0 lg:text-[91px] lg:leading-[0.96] xl:w-[621px] xl:min-w-[621px] xl:max-w-[621px] xl:text-[91px] xl:tracking-[-0.045em]"
              >
                {t('hero.title.accent')}
              </motion.span>
            </motion.h1>

            <motion.p
              variants={heroEnterDesc}
              className="mb-14 max-w-full text-[18px] font-light leading-relaxed text-noee-slate-600 drop-shadow-[0_1px_16px_rgba(255,255,255,0.9)]"
            >
              {t('hero.desc')}
            </motion.p>

            <motion.div variants={heroEnterCtas} className="flex flex-col gap-6 sm:flex-row">
              <motion.div variants={heroEnterCtaItem} whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
                <Link to="/products" className="inline-block">
                  <Button variant="primary" className="h-14 border-none bg-noee-yellow px-12 text-sm text-noee-slate-900 shadow-xl transition-shadow hover:bg-noee-yellow/90 hover:shadow-[0_20px_40px_-12px_rgba(243,231,39,0.45)]">
                    {t('hero.cta.submit')}
                  </Button>
                </Link>
              </motion.div>
              <motion.div variants={heroEnterCtaItem} whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
                <Link to="/contact" className="inline-block">
                  <Button
                    variant="outline"
                    className="h-14 border-noee-blue px-12 text-noee-blue transition-colors hover:border-noee-blue hover:bg-noee-blue hover:text-white"
                  >
                    {t('hero.cta.products')}
                  </Button>
                </Link>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.35, duration: 0.6, ease: heroEase }}
          className="absolute bottom-10 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2"
        >
          <span className="label-tech text-noee-slate-400">{t('label.exploration')}</span>
          <motion.div
            aria-hidden
            className="h-10 w-px bg-gradient-to-b from-noee-blue/50 via-noee-slate-300/90 to-transparent"
            animate={{ opacity: [0.55, 1, 0.55], scaleY: [0.92, 1, 0.92] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
          />
        </motion.div>
      </section>

      {/* Section 2: Philosophy */}
      <section
        ref={philosophyRef}
        className="relative overflow-hidden bg-white/88 px-6 py-40 backdrop-blur-[2px]"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 right-0 hidden w-1/2 bg-gradient-to-l from-noee-blue/[0.04] to-transparent lg:block"
        />
        <div className="relative z-[1] mx-auto flex max-w-7xl flex-col items-center gap-24 lg:flex-row">
          <motion.div 
            style={{ y: philSideY }}
            className="flex-1 flex justify-center order-2 lg:order-1"
          >
             <PhilosophyExplodedVisual
                src={philosophyExplodedMotor}
                alt={t('label.maya_controller')}
              />
          </motion.div>

          <div className="order-1 flex-1 space-y-12 lg:order-2">
            <motion.div
              initial={{ opacity: 0, x: 28 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-12% 0px' }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            >
              <h2 className="font-display w-full max-w-[620px] text-[2rem] font-black leading-[1.05] tracking-tighter text-black normal-case md:text-[50px] md:leading-[1.02]">
                <span className="block">{t('philosophy.title.line1')}</span>
                <span className="mt-1 block text-[#77B8E5] md:mt-1.5">{t('philosophy.title.line2')}</span>
              </h2>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-8%' }}
              transition={{ duration: 0.8, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="max-w-[620px] text-[15px] font-light leading-[1.65] tracking-tight text-noee-slate-600 normal-case">
                {t('philosophy.desc')}
              </p>
            </motion.div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-8">
              {[
                { icon: <Activity className="text-noee-blue" />, title: t('philosophy.efficiency') },
                { icon: <ShieldCheck className="text-noee-yellow" />, title: t('philosophy.redundancy') },
                { icon: <Award className="text-noee-blue" />, title: t('philosophy.airworthiness') },
              ].map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 32 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-10%' }}
                  transition={{ duration: 0.65, delay: 0.12 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                  whileHover={{
                    y: -8,
                    transition: { type: 'spring', stiffness: 360, damping: 24 },
                  }}
                  className="group cursor-default space-y-4 rounded-sm border border-noee-slate-100 bg-noee-slate-50/40 p-6 shadow-sm transition-colors hover:border-noee-blue/35 hover:bg-white hover:shadow-lg hover:shadow-noee-blue/10"
                >
                  <motion.div
                    className="flex h-12 w-12 items-center justify-center border border-noee-slate-100 bg-white"
                    whileHover={{ scale: 1.08 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                  >
                    {item.icon}
                  </motion.div>
                  <h4 className="text-sm font-bold normal-case leading-snug tracking-tight text-noee-slate-900 transition-colors group-hover:text-noee-slate-900">
                    {item.title}
                  </h4>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Applications Preview */}
      <section
        ref={appsRef}
        className="flex flex-col overflow-hidden bg-noee-slate-50/92 px-6 py-12 backdrop-blur-[2px] sm:py-14 lg:py-16"
      >
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 lg:gap-10 xl:gap-12">
          <header className="max-w-[52rem] shrink-0 lg:max-w-[56rem]">
            <span className="mb-3 block text-[11px] font-bold tracking-[0.22em] text-noee-blue sm:mb-4">
              {t('label.market')}
            </span>
            <h2 className="mt-2 font-display text-[1.875rem] font-black leading-[1.08] tracking-tight text-noee-slate-900 normal-case sm:mt-3 sm:text-4xl md:text-5xl md:leading-[1.06] lg:text-[52px] lg:leading-[1.05] xl:text-[56px]">
              {t('apps.title')}
            </h2>
          </header>

          <motion.div
            style={{ x: appsGridX }}
            className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 xl:grid-cols-4 xl:gap-6"
          >
            {[
              { id: 'fixedwing', title: t('apps.fixedwing.title') },
              { id: 'evtol', title: t('apps.evtol.title') },
              { id: 'cargo', title: t('apps.cargo.title') },
              { id: 'hydrogen', title: t('apps.hydrogen.title') },
            ].map((card, i) => (
              <Reveal key={card.id} delay={i * 0.1} width="100%">
                <div className="group flex cursor-default flex-col border border-noee-slate-100 bg-white p-6 shadow-sm transition-all hover:border-noee-blue/30 hover:shadow-lg hover:shadow-noee-blue/10 sm:p-7 md:p-7">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center bg-noee-blue/5 font-sans tabular-nums text-xs text-noee-blue sm:h-9 sm:w-9 sm:text-sm">
                    0{i + 1}
                  </div>
                  <h3 className="mt-4 text-[1.0625rem] font-bold leading-snug tracking-tight text-noee-blue normal-case sm:mt-5 sm:text-lg sm:leading-snug md:text-xl md:leading-snug lg:text-[1.35rem] lg:leading-tight">
                    {card.title}
                  </h3>
                </div>
              </Reveal>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Section 4: Product Matrix */}
      <section ref={matrixRef} className="flex flex-col items-center overflow-hidden bg-white/88 py-40 backdrop-blur-[2px]">
        <div className="mx-auto mb-16 w-full max-w-7xl px-6">
          <Reveal>
            <span className="mb-4 block text-[10px] font-bold tracking-[0.2em] text-noee-blue">
              {t('label.hardware')}
            </span>
            <h2 className="flex flex-wrap items-center gap-2 text-5xl normal-case">
              <img
                src={matrixBrandMark}
                alt=""
                className="h-16 w-auto shrink-0 object-contain object-left md:h-24 lg:h-28"
                decoding="async"
              />
              <span
                className="min-w-0 font-extrabold tracking-[-1.4px] text-black [background-clip:unset] [-webkit-background-clip:unset]"
              >
                {t('matrix.title')}
              </span>
            </h2>
          </Reveal>
        </div>

        <div className="relative flex w-full justify-center overflow-hidden px-4 pb-4 md:px-6">
          <Link
            to="/products"
            className="group relative mx-auto block w-full max-w-7xl overflow-hidden rounded-2xl bg-white p-2 shadow-[0_28px_90px_-36px_rgba(119,184,229,0.22),0_20px_56px_-28px_rgba(15,23,42,0.07),0_8px_24px_-8px_rgba(15,23,42,0.04)] ring-1 ring-noee-blue/15 outline-none transition-shadow duration-500 focus-visible:ring-2 focus-visible:ring-noee-blue focus-visible:ring-offset-4 hover:shadow-[0_36px_110px_-40px_rgba(119,184,229,0.28),0_26px_64px_-32px_rgba(15,23,42,0.09),0_10px_28px_-10px_rgba(15,23,42,0.05)] md:p-3"
            aria-label={`${t('matrix.lineup_alt')} — ${t('nav.products')}`}
          >
            <motion.div
              initial={{ opacity: 0, y: 36, scale: 0.99 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="relative"
            >
              <ProductMatrixLineup />
            </motion.div>
          </Link>
        </div>
      </section>

      {/* Section 5: Action Module */}
      <section className="relative overflow-hidden border-t border-noee-slate-100 bg-white/88 px-6 py-40 backdrop-blur-[2px]">
        <div className="absolute top-0 right-0 w-full h-full tech-grid opacity-10" />
        <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-2 sm:px-4">
           <Reveal>
              <Zap className="mx-auto mb-8 text-noee-yellow md:mb-10" size={48} />
              <h2 className="mx-auto mb-6 max-w-[614px] text-center font-display text-[1.5rem] font-black normal-case leading-[1.12] tracking-tight text-noee-slate-900 [background-clip:unset] [-webkit-background-clip:unset] sm:mb-7 sm:text-[1.75rem] sm:leading-[1.11] md:mb-8 md:text-[2.125rem] md:leading-[1.1] lg:text-[61px] lg:leading-[1.06]">
                {t('cta.title')}
              </h2>
           </Reveal>
           <Reveal delay={0.2} width="100%">
              <p className="mx-auto mb-12 w-full max-w-2xl text-pretty text-center text-base font-light leading-[1.65] text-noee-slate-600 md:mb-14 md:leading-[1.68]">
                {t('cta.desc')}
              </p>
           </Reveal>
           <Reveal delay={0.4}>
              <Link to="/contact">
                <Button variant="primary" className="h-20 px-16 text-lg hover:scale-105 shadow-2xl bg-noee-yellow text-noee-slate-900 border-none">
                   {t('cta.button')} <ArrowRight size={20} />
                </Button>
              </Link>
           </Reveal>
        </div>
      </section>

      <div className="hidden lg:block absolute bottom-40 left-10 transform -rotate-90 origin-left text-[9px] font-bold text-noee-slate-100 tracking-[0.5em] pointer-events-none select-none uppercase">
        AERO-SPACE PROPULSION ARCHITECTURE
      </div>
    </div>
  );
}
