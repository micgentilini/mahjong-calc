import { ref } from 'vue'
import { getProperty } from 'dot-prop'
import en from './locales/en.json'
import it from './locales/it.json'
import jp from './locales/jp.json'

export const defaultLocale = 'en'
export const availableLocales = [
  { value: 'en', label: 'English' },
  { value: 'it', label: 'Italiano' },
  { value: 'jp', label: 'Japanese (romaji)' }
]

const messages = { en, it, jp}

const currentLocale = ref(defaultLocale)

export const setLocale = locale => {
  if (!messages[locale]) throw new RangeError(`Unsupported locale: ${locale}`)
  currentLocale.value = locale
}

export const t = (key, locale) => getProperty(messages[locale ?? currentLocale.value], key) ?? key
