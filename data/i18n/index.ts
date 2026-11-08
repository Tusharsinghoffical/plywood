import { en } from "./en";
import { hi } from "./hi";
import { mr } from "./mr";

export type Locale = "en" | "hi" | "mr";

export const translations = {
  en,
  hi,
  mr,
};

export const localeLabels: Record<Locale, string> = {
  en: "EN",
  hi: "हिन्दी",
  mr: "मराठी",
};

export function getTranslations(locale: Locale) {
  return translations[locale] || translations.en;
}
