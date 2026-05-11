import { motion } from 'motion/react';
import { useMemo } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import { getMotorBySlug } from '../constants';
import { useTranslation } from '../contexts/LanguageContext';
import type { MotorProduct } from '../types';
import { displayCooling } from '../utils/motorDisplay';
import Button from '../components/ui/Button';
import maya20TitleImage from '../assets/Maya20@4x.png';
import maya70TitleImage from '../assets/maya70.png';
import maya80TitleImage from '../assets/maya80@4x.png';
import maya120TitleImage from '../assets/maya120@4x.png';
import maya190TitleImage from '../assets/maya190@4x.png';
import maya200TitleImage from '../assets/资源 6@4x.png';

type Lang = 'zh' | 'en';

/** English highlight titles: first letter of each word uppercased, rest lowercased (preserves spacing). */
function formatCoreTechTitle(title: string, lang: Lang): string {
  if (lang !== 'en' || !title.trim()) return title;
  return title.split(/(\s+)/).map((part) => {
    if (/^\s+$/.test(part) || part === '') return part;
    if (/^\d+(?:\.\d+)?$/.test(part)) return part;
    return part.charAt(0).toUpperCase() + part.slice(1).toLowerCase();
  }).join('');
}

function buildCoreTechBlocks(
  motor: MotorProduct,
  lang: Lang,
  t: (key: string) => string,
  descKey: string,
): { title: string; body: string }[] {
  if (motor.id === 'maya-20') {
    return [0, 1, 2, 3].map((i) => ({
      title: t(`product.maya_20.core${i}_title`),
      body: t(`product.maya_20.core${i}_body`),
    }));
  }

  if (motor.id === 'maya-70') {
    return [0, 1, 2, 3].map((i) => ({
      title: t(`product.maya_70.core${i}_title`),
      body: t(`product.maya_70.core${i}_body`),
    }));
  }

  if (motor.id === 'maya-80') {
    return [0, 1, 2, 3].map((i) => ({
      title: t(`product.maya_80.core${i}_title`),
      body: t(`product.maya_80.core${i}_body`),
    }));
  }

  if (motor.id === 'maya-190') {
    return [0, 1, 2, 3].map((i) => ({
      title: t(`product.maya_190.core${i}_title`),
      body: t(`product.maya_190.core${i}_body`),
    }));
  }

  if (motor.id === 'maya-120' || motor.id === 'maya-200') {
    return [0, 1, 2, 3].map((i) => ({
      title: t(`product.maya_120_200.core${i}_title`),
      body: t(`product.maya_120_200.core${i}_body`),
    }));
  }

  if (lang === 'zh') {
    const fromCn = motor.featuresCn.map((text) => {
      const m = text.match(/^([^，；]+)([，；])(.+)$/);
      if (m) return { title: m[1].trim(), body: m[3].trim() };
      return { title: text, body: text };
    });
    return [...fromCn, { title: t('product.detail.overview_block'), body: t(descKey) }];
  }

  const sentences =
    motor.description.match(/[^.!?]+[.!?]?/g)?.map((s) => s.trim()).filter(Boolean) ?? [motor.description];
  const three = motor.features.map((title, i) => ({
    title,
    body: sentences[i] ?? motor.description,
  }));
  return [...three, { title: t('product.detail.overview_block'), body: motor.description }];
}

export default function ProductDetail() {
  const { slug } = useParams<{ slug: string }>();
  const motor = getMotorBySlug(slug);
  const { t, language } = useTranslation();

  const descKey = motor ? (`product.${motor.id.replace(/-/g, '_')}.desc` as const) : '';

  const coreBlocks = useMemo(
    () => (motor ? buildCoreTechBlocks(motor, language, t, descKey) : []),
    [motor, language, t, descKey],
  );

  const heroParams = useMemo(
    () =>
      motor
        ? [
            { label: t('product.spec.rated'), value: motor.ratedPower },
            { label: t('product.spec.peak'), value: motor.peakPower },
            { label: t('product.spec.winding'), value: motor.winding },
            { label: t('product.spec.max_speed'), value: motor.maxSpeed },
            { label: t('product.spec.cooling'), value: displayCooling(motor.cooling, language) },
            { label: t('product.spec.mass'), value: motor.weight },
          ]
        : [],
    [motor, t, language],
  );

  const subtitle = motor ? (language === 'zh' ? motor.featuresCn[0] : motor.features[0]) : undefined;

  if (!motor) {
    return <Navigate to="/products" replace />;
  }

  return (
    <div className="min-h-screen bg-white/88 pt-28 pb-32 backdrop-blur-[2px]">
      <div className="mx-auto max-w-6xl px-6">
        <motion.nav
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="mb-10 flex flex-wrap items-center gap-2 text-[11px] uppercase tracking-widest text-noee-slate-400"
        >
          <Link to="/products" className="text-noee-blue transition-colors hover:text-noee-slate-900">
            {t('nav.products')}
          </Link>
          <span aria-hidden>/</span>
          <span className="normal-case text-noee-slate-900">{motor.name}</span>
        </motion.nav>

        {/* Hero: image left, copy + key parameters right */}
        <motion.section
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="mb-20 grid gap-10 lg:grid-cols-2 lg:items-start lg:gap-14"
          aria-labelledby="product-hero-title"
        >
          <div
            className={`overflow-hidden rounded-sm border border-industrial shadow-sm shadow-noee-slate-900/10 ${
              motor.slug === 'maya70' ||
              motor.slug === 'maya20' ||
              motor.slug === 'maya80' ||
              motor.slug === 'maya190' ||
              motor.slug === 'maya120' ||
              motor.slug === 'maya200'
                ? 'relative aspect-[4/3] w-full bg-gradient-to-br from-white via-noee-slate-50 to-noee-slate-100'
                : 'bg-noee-slate-900'
            }`}
          >
            <img
              src={motor.imageUrl}
              alt={motor.name}
              loading="eager"
              decoding="async"
              className={
                motor.slug === 'maya120'
                  ? 'absolute inset-0 block h-full w-full origin-center scale-[1.08] object-cover object-center sm:scale-[1.05]'
                  : motor.slug === 'maya200'
                    ? 'absolute inset-0 block h-full w-full origin-center scale-[1.13] object-cover object-[50%_44%] sm:scale-[1.10]'
                  : motor.slug === 'maya190'
                    ? 'absolute inset-0 block h-full w-full origin-center scale-[1.22] object-cover object-[62%_center] sm:scale-[1.18] sm:object-[58%_center]'
                  : motor.slug === 'maya70' ||
                      motor.slug === 'maya20' ||
                      motor.slug === 'maya80'
                    ? 'absolute inset-0 block h-full w-full origin-center scale-[1.22] object-cover object-center sm:scale-[1.18]'
                    : 'aspect-[4/3] w-full object-cover'
              }
            />
          </div>

          <div className="flex flex-col pt-1">
            <h1
              id="product-hero-title"
              className={
                motor.slug === 'maya70'
                  ? 'font-display block min-w-0'
                  : motor.slug === 'maya20' ||
                      motor.slug === 'maya80' ||
                      motor.slug === 'maya190' ||
                      motor.slug === 'maya120' ||
                      motor.slug === 'maya200'
                    ? 'font-display block min-w-0 py-4 -my-4 -mx-px'
                    : 'font-display text-4xl font-black tracking-tighter text-noee-slate-900 md:text-5xl lg:text-6xl'
              }
            >
              {motor.slug === 'maya70' ? (
                <img
                  src={maya70TitleImage}
                  alt={motor.name}
                  width={182}
                  height={64}
                  decoding="async"
                  className="h-16 w-auto max-w-[182px] object-contain object-left"
                />
              ) : motor.slug === 'maya20' ? (
                <img
                  src={maya20TitleImage}
                  alt={motor.name}
                  width={202}
                  height={64}
                  decoding="async"
                  className="h-16 w-auto max-w-[202px] object-contain object-left"
                />
              ) : motor.slug === 'maya80' ? (
                <img
                  src={maya80TitleImage}
                  alt={motor.name}
                  width={202}
                  height={64}
                  decoding="async"
                  className="h-16 w-auto max-w-[202px] object-contain object-left"
                />
              ) : motor.slug === 'maya190' ? (
                <img
                  src={maya190TitleImage}
                  alt={motor.name}
                  width={202}
                  height={64}
                  decoding="async"
                  className="h-16 w-auto max-w-[202px] object-contain object-left"
                />
              ) : motor.slug === 'maya120' ? (
                <img
                  src={maya120TitleImage}
                  alt={motor.name}
                  width={202}
                  height={64}
                  decoding="async"
                  className="h-16 w-auto max-w-[202px] object-contain object-left"
                />
              ) : motor.slug === 'maya200' ? (
                <img
                  src={maya200TitleImage}
                  alt={motor.name}
                  width={202}
                  height={64}
                  decoding="async"
                  className="h-16 w-auto max-w-[202px] object-contain object-left"
                />
              ) : (
                motor.name
              )}
            </h1>
            {subtitle ? (
              <p className="mt-4 text-lg font-semibold uppercase leading-snug tracking-tight text-noee-slate-800 md:text-xl">
                {subtitle}
              </p>
            ) : null}
            <p className="mt-5 max-w-xl text-base font-light leading-relaxed text-noee-ink/70 md:text-lg">
              {t(descKey)}
            </p>

            <div className="mt-8">
              <p className="label-tech mb-3 text-noee-slate-500">{t('product.detail.hero_params')}</p>
              <div className="grid grid-cols-2 gap-3 sm:gap-4">
                {heroParams.map((row) => (
                  <div
                    key={row.label}
                    className="min-w-0 rounded-sm border border-noee-slate-100 bg-noee-slate-50/80 px-4 py-3 shadow-sm"
                  >
                    <div className="mb-1 text-[10px] uppercase tracking-widest text-noee-slate-400">
                      {row.label}
                    </div>
                    <div className="min-w-0 break-words font-sans tabular-nums text-[15px] font-semibold leading-snug text-noee-slate-900">
                      {row.value}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-6 border-t border-noee-slate-100 pt-8">
              <Link to="/contact">
                <Button variant="primary" className="bg-noee-yellow uppercase tracking-widest text-noee-slate-900 hover:bg-noee-yellow/90">
                  {t('product.detail.cta_engineering')}
                </Button>
              </Link>
            </div>
          </div>
        </motion.section>

        {/* Key technical elements — 2×2 grid */}
        <motion.section
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-20"
          aria-labelledby="core-tech-heading"
        >
          <h2 id="core-tech-heading" className="label-tech mb-6 text-noee-slate-900 !normal-case md:mb-8">
            {formatCoreTechTitle(t('product.detail.core_tech'), language)}
          </h2>
          <div className="grid grid-cols-1 gap-px border border-noee-slate-100 bg-noee-slate-100 md:grid-cols-2">
            {coreBlocks.map((block, i) => (
              <motion.div
                key={`${block.title}-${i}`}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05, duration: 0.45 }}
                className="bg-white p-6 md:p-8"
              >
                <CheckCircle2 size={20} className="mb-4 text-noee-blue" aria-hidden />
                <h3 className="mb-3 text-base font-bold normal-case leading-snug tracking-tight text-noee-slate-900 md:text-lg">
                  {formatCoreTechTitle(block.title, language)}
                </h3>
                <p className="text-sm leading-relaxed text-noee-slate-600 md:text-[15px]">{block.body}</p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="border-t border-noee-slate-100 pt-12"
        >
          <Link
            to="/products"
            className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-noee-slate-500 transition-colors hover:text-noee-blue"
          >
            <ArrowLeft size={16} aria-hidden />
            {t('product.detail.back_products')}
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
