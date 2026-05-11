import { MotorProduct, ApplicationScene } from './types';
import applicationsEvtolImage from './assets/applications-evtol.jpg';
import applicationsFuelCellImage from './assets/applications-hydrogen-aircraft.png';
import maya20HeroImage from './assets/WX20240415-14.png';
import maya70HeroImage from './assets/WX20240415-140443@2x (1).png';
import maya80HeroImage from './assets/Untitled (8).png';
import maya190HeroImage from './assets/Untitled (2).png';
import maya120HeroImage from './assets/Gemini_Generated_Image_na11kfna11kfna11.png';
import maya200HeroImage from './assets/IMG_2479.jpg';

export const MOTOR_PRODUCTS: MotorProduct[] = [
  {
    id: 'maya-20',
    slug: 'maya20',
    imageUrl: maya20HeroImage,
    name: 'Maya 20',
    ratedPower: '20 kW',
    peakPower: '40 kW 1min',
    cooling: 'Air Cooling',
    weight: 'Motor 8 kg · Drive 2.5 kg',
    winding: '3-Phase/dual 3-Phase',
    maxSpeed: '3000 rpm',
    voltage: '600-800V',
    description:
      'Compact, lightweight propulsion for small UAVs and distributed lift applications.',
    features: ['High power density', 'Compact design', 'Air cooled'],
    featuresCn: ['超高功率密度盘式拓扑', '风冷紧凑封装，适装轻型平台', '满足通用航空与中小型无人机续航与爬升需求'],
  },
  {
    id: 'maya-70',
    slug: 'maya70',
    imageUrl: maya70HeroImage,
    name: 'Maya 70',
    ratedPower: '70 kW',
    peakPower: '90 kW 5mins 120 kW 3mins',
    cooling: 'Oil Cooling',
    weight: 'Motor 18.5 kg · Drive 5 kg',
    winding: '3-Phase/dual 3-Phase',
    maxSpeed: '3000 rpm',
    voltage: 'Adjustable',
    description:
      'A high-density propulsion solution for medium-scale aircraft platforms requiring efficient continuous power.',
    features: ['integrated Controller', 'Liquid cooled', 'Fault tolerant'],
    featuresCn: ['电机与控制器一体化集成', '液冷散热，适配中型 eVTOL 持续功率', '冗余控制与故障隔离设计'],
  },
  {
    id: 'maya-80',
    slug: 'maya80',
    imageUrl: maya80HeroImage,
    name: 'Maya 80',
    ratedPower: '80 kW',
    peakPower: '100 kW 5mins',
    cooling: 'Oil Cooling',
    weight: 'Motor 17 kg · Drive 5 kg',
    winding: '3-Phase/dual 3-Phase',
    maxSpeed: '3500 rpm',
    voltage: 'Wide range',
    description:
      'Designed for advanced UAV and eVTOL platforms where integration, reliability and power-to-weight ratio are critical.',
    features: ['Wide voltage range', 'Robust design', 'Modular'],
    featuresCn: ['宽母线电压窗口，适配多电堆形态', '结构强化与高可靠绝缘体系', '模块化接口便于系统集成与升级'],
  },
  {
    id: 'maya-120',
    slug: 'maya120',
    imageUrl: maya120HeroImage,
    name: 'Maya 120',
    ratedPower: '120 kW',
    peakPower: '200 kW 5mins',
    cooling: 'Water Cooling',
    weight: 'Motor 35 kg · Drive 10 kg',
    winding: '3-Phase/dual 3-Phase',
    maxSpeed: '3200 rpm',
    voltage: '800V+',
    description:
      'High-power liquid-cooled propulsion for next-generation electric and hybrid-electric aircraft in the 120 kW class.',
    features: ['SiC Technology', 'Ultra-high efficiency', 'Redundant windings'],
    featuresCn: ['第三代 SiC 功率器件，提升开关效率与热裕度', '面向 120 kW 级平台的持续与峰值功率输出', '冗余绕组与热管理一体化架构'],
  },
  {
    id: 'maya-190',
    slug: 'maya190',
    imageUrl: maya190HeroImage,
    name: 'Maya 190',
    ratedPower: '100 kW',
    peakPower: '200 kW 5mins',
    cooling: 'Air Cooling',
    weight: 'System 45 kg',
    winding: '3-Phase/dual 3-Phase',
    maxSpeed: '6000 rpm',
    voltage: '600-800V',
    description:
      'High-power integrated propulsion for larger aircraft architectures and demanding flight envelopes.',
    features: ['6000 RPM high speed', 'Ducted fan optimized', 'Low vibration'],
    featuresCn: ['高转速设计，面向涵道风扇推力单元', '气动与电磁协同优化，降低阶次振动', '高压平台兼容，匹配分布式推进布局'],
  },
  {
    id: 'maya-200',
    slug: 'maya200',
    imageUrl: maya200HeroImage,
    name: 'Maya 200',
    ratedPower: '200 kW',
    peakPower: '250 kW 5mins',
    cooling: 'Oil Cooling',
    weight: 'Motor 45 kg · Drive 10 kg',
    winding: '3-Phase/dual 3-Phase',
    maxSpeed: '3200 rpm',
    voltage: '800V+',
    description:
      'High-power liquid-cooled propulsion for next-generation electric and hybrid-electric aircraft in the 200 kW class.',
    features: ['SiC Technology', 'Ultra-high efficiency', 'Redundant windings'],
    featuresCn: ['第三代 SiC 功率器件，提升开关效率与热裕度', '面向 200 kW 级重载平台的峰值功率需求', '冗余绕组与热管理一体化架构'],
  },
];

export function getMotorBySlug(slug: string | undefined): MotorProduct | undefined {
  if (!slug) return undefined;
  return MOTOR_PRODUCTS.find((m) => m.slug === slug);
}

export const APPLICATION_SCENES: ApplicationScene[] = [
  {
    id: 'evtol',
    title: 'eVTOL / Passenger AAM',
    titleLine2: 'Passenger eVTOL & Advanced Air Mobility',
    description:
      'For passenger-carrying aircraft, propulsion is not just about thrust — it is about safety margin, redundancy and confidence across the flight envelope. NoEE supports eVTOL developers with high power-density propulsion systems designed for vertical lift, transition phases and certification-oriented development.',
    features: [
      'Redundant propulsion architecture',
      'Certification-oriented development support',
      'Low-noise integration potential',
    ],
    imageUrl: applicationsEvtolImage,
  },
  {
    id: 'uav',
    title: 'Cargo UAV & Heavy-Lift Platforms',
    titleLine2: 'Cargo UAV & Heavy-Lift Platforms',
    description:
      'Cargo and utility UAVs operate in demanding conditions — long routes, heavy payloads, variable weather and frequent duty cycles. NoEE propulsion systems are developed to deliver stable torque, efficient continuous output and robust integration for mission-critical operations.',
    features: [
      'Stable high-torque output',
      'Efficient continuous operation',
      'Designed for demanding environments',
      'Responsive power control',
    ],
    imageUrl: 'https://images.unsplash.com/photo-1508614589041-895b88991e3e?auto=format&fit=crop&q=80&w=2070',
  },
  {
    id: 'fuel-cell',
    title: 'Hydrogen-Electric Aircraft',
    titleLine2: 'Hydrogen-Electric & Fuel-Cell Aircraft',
    description:
      'Hydrogen-electric aircraft require propulsion systems that can work seamlessly with fuel-cell stacks, high-voltage distribution and complex thermal architectures. NoEE supports wide-voltage platform integration and system-level optimisation for zero-emission flight pathways.',
    features: [
      'Wide-voltage platform compatibility',
      'Motor–inverter–thermal integration',
      'Fuel-cell system interface support',
      'Pathway to zero direct emissions',
    ],
    imageUrl: applicationsFuelCellImage,
  },
];
