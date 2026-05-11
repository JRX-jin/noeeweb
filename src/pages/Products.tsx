import { motion } from 'motion/react';
import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { MOTOR_PRODUCTS } from '../constants';
import { useTranslation } from '../contexts/LanguageContext';
import { displayCooling } from '../utils/motorDisplay';
import { Info } from 'lucide-react';
import productsTechVisual from '../assets/20260509-161853.jpg';
import productsMayaWordmark from '../assets/products-maya-wordmark.png';

function ProductsReveal({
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
      initial={{ opacity: 0, y: 36, filter: 'blur(8px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '-10% 0px' }}
      transition={{ duration: 0.85, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default function Products() {
  const { t, language } = useTranslation();
  const productBullets = [t('products.bullet0'), t('products.bullet1'), t('products.bullet2'), t('products.bullet3')];

  return (
    <div className="min-h-screen bg-white/88 pt-36 pb-40 backdrop-blur-[2px] md:pt-40 md:pb-44">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
        <ProductsReveal>
          <header className="mb-24 text-center md:mb-28 lg:mb-32">
            <motion.span
              className="inline-block bg-noee-ink px-4 py-1 text-[10px] font-bold tracking-[0.4em] text-noee-yellow uppercase"
              initial={{ opacity: 0, scale: 0.92 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
            >
              {t('products.kicker')}
            </motion.span>
            <motion.div
              className="mx-auto mt-10 flex w-full max-w-5xl flex-col items-center justify-center gap-6 overflow-x-auto pb-1 sm:mt-12 sm:flex-row sm:gap-10 sm:overflow-x-visible sm:pb-0 md:max-w-none"
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.75, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
            >
              <img
                src={productsMayaWordmark}
                alt="Maya"
                width={184}
                height={100}
                decoding="async"
                className="h-[100px] max-w-[184px] w-auto shrink-0 object-contain -mx-[29px]"
              />
              <h1 className="font-display shrink-0 whitespace-nowrap text-center text-4xl font-black normal-case tracking-tight sm:text-left sm:text-5xl md:text-[64px] md:leading-[1.08]">
                {t('products.hero_title')}
              </h1>
            </motion.div>
            <motion.p
              className="mx-auto mt-10 max-w-4xl text-[16px] font-light leading-relaxed text-noee-ink/60 md:mt-12 md:text-[17px] md:leading-[1.7]"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            >
              {t('products.intro')}
            </motion.p>
          </header>
        </ProductsReveal>

        <motion.div
          className="overflow-x-auto rounded-sm border border-noee-slate-100 shadow-sm shadow-noee-slate-900/5"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-8%' }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <table className="w-full min-w-[880px] border-collapse text-left">
            <thead>
              <tr className="label-tech bg-noee-slate-900 text-noee-white">
                <th className="border-r border-noee-slate-800 p-6 md:p-7 lg:p-8">{t('products.th.model')}</th>
                <th className="border-r border-noee-slate-800 p-6 md:p-7 lg:p-8">{t('products.th.rated')}</th>
                <th className="border-r border-noee-slate-800 p-6 md:p-7 lg:p-8">{t('products.th.peak')}</th>
                <th className="border-r border-noee-slate-800 p-6 md:p-7 lg:p-8">{t('products.th.cooling')}</th>
                <th className="p-6 md:p-7 lg:p-8">{t('products.th.weight')}</th>
              </tr>
            </thead>
            <motion.tbody
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: '-5%' }}
              variants={{
                hidden: {},
                show: { transition: { staggerChildren: 0.07, delayChildren: 0.05 } },
              }}
            >
              {MOTOR_PRODUCTS.map((motor) => (
                <motion.tr
                  key={motor.id}
                  variants={{
                    hidden: { opacity: 0, x: -14 },
                    show: { opacity: 1, x: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } },
                  }}
                  whileHover={{
                    backgroundColor: 'rgba(248, 250, 252, 1)',
                    boxShadow: 'inset 4px 0 0 0 rgb(119, 184, 229)',
                    transition: { duration: 0.2 },
                  }}
                  className="group border-b border-noee-slate-100 transition-colors"
                >
                  <td className="border-r border-noee-slate-100 p-6 py-7 font-display text-lg font-bold md:p-7 md:py-8 lg:px-8">
                    <Link
                      to={`/products/${motor.slug}`}
                      className="flex items-center gap-3 text-noee-blue transition-colors hover:text-noee-slate-900"
                    >
                      <motion.span
                        className="h-2 w-2 shrink-0 rounded-full bg-noee-yellow"
                        whileHover={{ scale: 1.4 }}
                        transition={{ type: 'spring', stiffness: 400, damping: 18 }}
                      />
                      <span className="italic transition-transform group-hover:translate-x-0.5">
                        {motor.name}
                      </span>
                    </Link>
                  </td>
                  <td className="border-r border-noee-slate-100 p-6 py-7 font-sans tabular-nums text-sm text-noee-slate-700 md:p-7 md:py-8 lg:px-8">
                    {motor.ratedPower}
                  </td>
                  <td className="border-r border-noee-slate-100 p-6 py-7 font-sans tabular-nums text-sm text-noee-slate-600 md:p-7 md:py-8 lg:px-8">
                    {motor.peakPower}
                  </td>
                  <td className="border-r border-noee-slate-100 p-6 py-7 font-sans tabular-nums text-sm text-noee-slate-600 md:p-7 md:py-8 lg:px-8">
                    {displayCooling(motor.cooling, language)}
                  </td>
                  <td className="max-w-[280px] p-6 py-7 font-sans tabular-nums text-xs normal-case leading-relaxed text-noee-slate-600 md:p-7 md:py-8 md:text-sm lg:px-8">
                    {motor.weight}
                  </td>
                </motion.tr>
              ))}
            </motion.tbody>
          </table>
        </motion.div>

        <section className="mt-32 grid grid-cols-1 items-start gap-16 md:mt-40 md:grid-cols-2 md:items-start md:gap-20 lg:mt-44 lg:gap-24">
          <ProductsReveal delay={0.05} className="flex max-w-xl flex-col gap-8 md:max-w-[34rem] lg:max-w-none md:gap-10 lg:gap-12">
            <motion.h3
              className="flex flex-col font-display text-[2.25rem] font-bold leading-[1.18] tracking-tight text-noee-slate-900 sm:text-[2.5rem] sm:leading-[1.14] md:text-[2.875rem] md:leading-[1.12] lg:text-[3rem] lg:leading-[1.1]"
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="block">{t('products.tech_title_line1')}</span>
              <span className="block">{t('products.tech_title_line2')}</span>
            </motion.h3>
            <div className="space-y-4 md:space-y-5">
              {productBullets.map((item, index) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: index * 0.08, ease: 'easeOut' }}
                  whileHover={{ x: 6, transition: { type: 'spring', stiffness: 320, damping: 22 } }}
                  className="flex cursor-default items-center gap-4 rounded-sm border border-transparent py-2.5 pl-2 pr-3 hover:border-noee-slate-100 hover:bg-noee-slate-50/80 md:py-3"
                >
                  <motion.span whileHover={{ rotate: [0, -10, 10, 0] }} transition={{ duration: 0.45 }}>
                    <Info size={16} className="text-noee-yellow" />
                  </motion.span>
                  <span className="min-w-0 flex-1 text-sm font-medium leading-snug text-noee-slate-900">
                    {item}
                  </span>
                </motion.div>
              ))}
            </div>
          </ProductsReveal>

          <motion.div
            className="relative flex w-full items-center justify-center md:mt-0"
            initial={{ opacity: 0, scale: 0.94, rotate: -2 }}
            whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
            viewport={{ once: true, margin: '-12%' }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{
              scale: 1.02,
              boxShadow: '0 28px 56px -16px rgba(119, 184, 229, 0.35)',
              transition: { type: 'spring', stiffness: 260, damping: 22 },
            }}
          >
            <motion.img
              src={productsTechVisual}
              alt={t('products.diagram_alt')}
              className="h-auto w-full max-w-full object-center"
              initial={{ opacity: 0, scale: 0.94 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            />
          </motion.div>
        </section>
      </div>
    </div>
  );
}
