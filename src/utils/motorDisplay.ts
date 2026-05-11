/** Datasheet `cooling` strings (EN) → UI copy */
export function displayCooling(cooling: string, lang: 'zh' | 'en'): string {
  if (lang !== 'zh') return cooling;
  switch (cooling) {
    case 'Air Cooling':
      return '空气冷却';
    case 'Oil Cooling':
      return '油冷';
    case 'Water Cooling':
      return '水冷';
    default:
      return cooling;
  }
}
