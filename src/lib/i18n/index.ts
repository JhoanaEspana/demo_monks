import { es } from './es';

export const translations = { es };
export type Locale = keyof typeof translations;

/**
 * Get translation by key
 * @param key - Translation key in dot notation (e.g., 'common.addToCart')
 * @returns Translated string
 */
export function t(key: string): string {
  const keys = key.split('.');
  let value: any = translations.es;

  for (const k of keys) {
    value = value?.[k];
    if (!value) {
      console.warn(`Translation key not found: ${key}`);
      return key;
    }
  }

  return typeof value === 'string' ? value : key;
}

/**
 * Get translation with interpolation
 * @param key - Translation key in dot notation
 * @param params - Object with values to interpolate
 * @returns Translated string with interpolated values
 * @example tInterpolate('product.available', { count: 5 }) // "Disponible: 5 unidades"
 */
export function tInterpolate(
  key: string,
  params: Record<string, string | number>
): string {
  let text = t(key);

  Object.entries(params).forEach(([k, v]) => {
    text = text.replace(new RegExp(`{{${k}}}`, 'g'), String(v));
  });

  return text;
}

/**
 * Get plural translation based on count
 * @param key - Translation key for singular form
 * @param count - Number to determine plural
 * @returns Correct plural form
 */
export function tPlural(key: string, count: number): string {
  const pluralKey = count === 1 ? key : `${key}s`;
  return t(pluralKey);
}
