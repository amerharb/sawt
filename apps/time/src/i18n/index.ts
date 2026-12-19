/*
 * Tiny UI-string localization, as in the other apps. The interface follows
 * the selected UI language; any key missing in it falls back to English
 * (en.json is the full key set), and an unknown key resolves to itself.
 *
 * Five interface languages, English, Arabic, German, Swedish and Spanish, the
 * five the clock is read aloud in.
 */
import en from './en.json'
import ar from './ar.json'
import de from './de.json'
import sv from './sv.json'
import es from './es.json'

export type UiLanguage = 'en' | 'ar' | 'de' | 'sv' | 'es'

export type Translate = (key: string) => string

// the interface languages offered in the dropdown, under their own names
export const UI_LANGUAGES: { code: UiLanguage, display: string, rtl?: boolean }[] = [
	{ code: 'en', display: 'English' },
	{ code: 'ar', display: 'عربي', rtl: true },
	{ code: 'de', display: 'Deutsch' },
	{ code: 'sv', display: 'Svenska' },
	{ code: 'es', display: 'Español' },
]

const DICTS: Record<string, Partial<Record<string, string>>> = { en, ar, de, sv, es }

// a translate function for the given language, falling back to English
export function translator(lang: string): Translate {
	const dict = DICTS[lang] ?? {}
	const base: Partial<Record<string, string>> = en
	return (key) => dict[key] ?? base[key] ?? key
}

// a sound language's name in the interface language — "ar" is "Arabic" in
// English and "العربية" in Arabic — falling back to its own name
export function languageName(t: Translate, code: string, fallback: string): string {
	const key = `language.${code}`
	const s = t(key)
	return s === key ? fallback : s
}

// the direction the interface language reads in
export function uiDirection(lang: string): 'rtl' | 'ltr' {
	return UI_LANGUAGES.find(l => l.code === lang)?.rtl ? 'rtl' : 'ltr'
}
