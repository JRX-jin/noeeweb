export interface MotorProduct {
  id: string;
  /** URL 段，如 maya20、maya200 */
  slug: string;
  /** 详情页主图（Vite 资源或绝对 URL） */
  imageUrl: string;
  name: string;
  ratedPower: string;
  peakPower: string;
  /** Cooling type (datasheet wording, EN) */
  cooling: string;
  /** Motor/drive/system weight breakdown for listings & specs */
  weight: string;
  /** Datasheet winding topology (shown on product detail specs). */
  winding: string;
  /** Nominal maximum speed label for specs, e.g. "6000 rpm". */
  maxSpeed: string;
  voltage: string;
  description: string;
  features: string[];
  /** 中文要点，用于详情页 */
  featuresCn: string[];
}

export interface ApplicationScene {
  id: string;
  title: string;
  /** Optional second line under `title` (e.g. Applications page hero per scene). */
  titleLine2?: string;
  description: string;
  features: string[];
  imageUrl: string;
}
