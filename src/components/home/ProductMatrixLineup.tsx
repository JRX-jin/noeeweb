import { motion } from 'motion/react';
import maya20TitleGraphic from '../../assets/Maya20@4x.png';
import maya70TitleGraphic from '../../assets/maya70.png';
import maya80Graphic from '../../assets/maya80@4x.png';
import maya120TitleGraphic from '../../assets/maya120@4x.png';
import maya190TitleGraphic from '../../assets/maya190@4x.png';
import maya200TitleGraphic from '../../assets/资源 6@4x.png';
import heroMaya20 from '../../assets/资源 3@4x.png';
import heroMaya80 from '../../assets/资源 4@4x.png';
import heroMaya70 from '../../assets/remove.photos-removed-background.png';
import heroMaya120 from '../../assets/maya120.png';
import heroMaya190 from '../../assets/资源 5@4x.png';
import heroMaya200 from '../../assets/资源 7@4x.png';
import iconMaya20 from '../../assets/2@4x.png';
import iconMaya80 from '../../assets/3@4x.png';
import iconMaya70 from '../../assets/1@4x.png';
import iconMaya190 from '../../assets/5@4x.png';
import iconMaya200 from '../../assets/4@4x.png';

type MatrixItem = {
  slug: string;
  displayName: string;
  peakLabel: string;
  titleImageSrc: string;
  heroImageSrc: string;
  /** Extra classes on hero motor img (e.g. cap size when asset reads large in the shared frame). */
  heroImageClassName?: string;
  applicationIconSrc: string;
  applicationIconImgClass?: string;
};

const applicationIconImgClass =
  'h-9 w-auto max-h-9 max-w-[5.25rem] object-contain object-bottom transition-transform duration-300 ease-out group-hover:scale-[1.04] sm:h-10 sm:max-h-10 sm:max-w-[5.5rem] md:h-11 md:max-h-11 md:max-w-[5.75rem]';

const applicationIconImgClassMaya190 =
  'h-11 w-auto max-h-11 max-w-[7rem] object-contain object-bottom transition-transform duration-300 ease-out group-hover:scale-[1.04] sm:h-12 sm:max-h-12 sm:max-w-[7.45rem] md:h-[3.375rem] md:max-h-[3.375rem] md:max-w-[8rem]';

const MATRIX_ITEMS: MatrixItem[] = [
  {
    slug: 'maya20',
    displayName: 'Maya 20',
    peakLabel: '40kW',
    titleImageSrc: maya20TitleGraphic,
    heroImageSrc: heroMaya20,
    applicationIconSrc: iconMaya20,
  },
  {
    slug: 'maya70',
    displayName: 'Maya 70',
    peakLabel: '120kW',
    titleImageSrc: maya70TitleGraphic,
    heroImageSrc: heroMaya70,
    heroImageClassName: 'max-h-[68%] max-w-[68%]',
    applicationIconSrc: iconMaya70,
  },
  {
    slug: 'maya80',
    displayName: 'Maya 80',
    peakLabel: '100kW',
    titleImageSrc: maya80Graphic,
    heroImageSrc: heroMaya80,
    heroImageClassName: 'max-h-[68%] max-w-[68%]',
    applicationIconSrc: iconMaya80,
  },
  {
    slug: 'maya120',
    displayName: 'Maya 120',
    peakLabel: '120kW',
    titleImageSrc: maya120TitleGraphic,
    heroImageSrc: heroMaya120,
    heroImageClassName: 'max-h-[68%] max-w-[68%]',
    applicationIconSrc: iconMaya200,
  },
  {
    slug: 'maya190',
    displayName: 'Maya 190',
    peakLabel: '200kW',
    titleImageSrc: maya190TitleGraphic,
    heroImageSrc: heroMaya190,
    applicationIconSrc: iconMaya190,
    applicationIconImgClass: applicationIconImgClassMaya190,
  },
  {
    slug: 'maya200',
    displayName: 'Maya 200',
    peakLabel: '200kW',
    titleImageSrc: maya200TitleGraphic,
    heroImageSrc: heroMaya200,
    heroImageClassName: 'max-h-[68%] max-w-[68%]',
    applicationIconSrc: iconMaya200,
  },
];

const colGap = 'grid grid-cols-6 gap-x-2 sm:gap-x-4 md:gap-x-6';

export default function ProductMatrixLineup() {
  return (
    <div className="relative w-full px-3 py-8 sm:px-6 md:py-11">
      <div className="relative overflow-x-auto overflow-y-visible [-webkit-overflow-scrolling:touch]">
        <motion.div
          className={`relative ${colGap} min-w-[780px] px-0 sm:min-w-[820px] md:min-w-[880px]`}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.14 }}
          variants={{
            visible: {
              transition: { staggerChildren: 0.07, delayChildren: 0.05 },
            },
          }}
        >
          <div
            aria-hidden
            className="pointer-events-none absolute left-[1.25%] right-[1.25%] top-[6.125rem] h-px sm:top-[6.5rem] md:top-[6.75rem]"
          >
            <div className="relative h-full w-full bg-noee-slate-300" />
          </div>

          {MATRIX_ITEMS.map((item) => (
            <motion.div
              key={item.slug}
              variants={{
                hidden: { opacity: 0, y: 24 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
                },
              }}
              className="min-w-0"
            >
              <div className="flex flex-col items-center rounded-xl px-1 py-2 text-center">
                <div className="mb-10 flex h-9 w-full items-center justify-center sm:h-10 md:h-11">
                  <img
                    src={item.titleImageSrc}
                    alt={item.displayName}
                    className="max-h-full w-auto max-w-full object-contain object-center transition-transform duration-300 ease-out group-hover:scale-[1.04]"
                    decoding="async"
                    draggable={false}
                  />
                </div>

                <div className="relative z-[1] flex h-11 w-full items-center justify-center sm:h-12">
                  <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-noee-blue ring-[5px] ring-white ring-offset-0" />
                </div>

                <span className="mb-8 mt-1 text-base font-bold tabular-nums tracking-tight text-noee-slate-900 sm:mb-9 sm:text-lg">
                  {item.peakLabel}
                </span>

                <div className="mb-10 flex h-[6.5rem] w-full max-w-[8.75rem] items-center justify-center sm:h-[7.25rem] sm:max-w-[9.75rem] md:h-[8rem] md:max-w-[10.5rem]">
                  <img
                    src={item.heroImageSrc}
                    alt=""
                    role="presentation"
                    className={`h-full w-full object-contain object-center transition-transform duration-300 ease-out group-hover:scale-[1.04] ${item.heroImageClassName ?? 'max-h-full max-w-full'}`}
                    decoding="async"
                    draggable={false}
                  />
                </div>

                <div className="flex h-12 w-full items-end justify-center sm:h-14">
                  <img
                    src={item.applicationIconSrc}
                    alt=""
                    role="presentation"
                    draggable={false}
                    decoding="async"
                    className={item.applicationIconImgClass ?? applicationIconImgClass}
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
