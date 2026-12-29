import { createContext } from 'react'
import type { Locale } from '../../domain/entities/locale'
import type { Translations } from '../i18n/translations'

export interface LanguageContextValue {
  locale: Locale
  setLocale: (locale: Locale) => void
  toggleLocale: () => void
  t: Translations
}

export const LanguageContext = createContext<LanguageContextValue | null>(null)
