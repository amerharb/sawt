/*
 * User settings, persisted in localStorage as one JSON blob under STORAGE_KEY,
 * as the other apps keep theirs, so new settings can be added over time
 * without new storage keys.
 */
import { UiLanguage, UI_LANGUAGES } from './i18n'

export type Theme = 'system' | 'light' | 'dark'

// which face the clock shows; the digital one is a placeholder for now
export type ClockKind = 'analog' | 'digital'

// when the time is said: once the hands have rested a moment after a tap,
// or only when 🔊 is pressed — both are offered while it is being tried out
export type SpeakWhen = 'pause' | 'press'

export type Settings = {
	theme: Theme,
	// the interface language (button titles, settings labels)
	uiLanguage: UiLanguage,
	clock: ClockKind,
	speak: SpeakWhen,
}

export const DEFAULT_SETTINGS: Settings = {
	theme: 'system',
	uiLanguage: 'en',
	clock: 'analog',
	speak: 'pause',
}

const STORAGE_KEY = 'time:settings'

const UI_LANGUAGE_CODES: string[] = UI_LANGUAGES.map(l => l.code)

// map a BCP-47 tag to one of the interface languages, or null
function uiTagToCode(tag: string): UiLanguage | null {
	const primary = tag.toLowerCase().split('-')[0]
	return UI_LANGUAGE_CODES.includes(primary) ? primary as UiLanguage : null
}

// the first-run interface language: the browser's primary language if there
// is a dictionary for it, else the first of its other languages that has one,
// else English
export function preferredUiLanguage(): UiLanguage {
	const primary = uiTagToCode((typeof navigator !== 'undefined' && navigator.language) || '')
	if (primary) return primary
	const tags = (typeof navigator !== 'undefined' && navigator.languages) || []
	for (const tag of tags) {
		const m = uiTagToCode(tag)
		if (m) return m
	}
	return 'en'
}

export function loadSettings(): Settings {
	try {
		const raw = localStorage.getItem(STORAGE_KEY)
		if (raw) {
			const saved = { ...DEFAULT_SETTINGS, ...JSON.parse(raw) } as Settings
			// a language or clock this build does not know falls back to the default
			if (!UI_LANGUAGE_CODES.includes(saved.uiLanguage)) saved.uiLanguage = DEFAULT_SETTINGS.uiLanguage
			if (saved.clock !== 'analog' && saved.clock !== 'digital') saved.clock = DEFAULT_SETTINGS.clock
			if (saved.speak !== 'pause' && saved.speak !== 'press') saved.speak = DEFAULT_SETTINGS.speak
			return saved
		}
	} catch {
		// localStorage may be unavailable (e.g. private mode); fall back to defaults
	}
	return { ...DEFAULT_SETTINGS, uiLanguage: preferredUiLanguage() }
}

export function saveSettings(settings: Settings): void {
	try {
		localStorage.setItem(STORAGE_KEY, JSON.stringify(settings))
	} catch {
		// ignore: settings still apply for the current session
	}
}

// Drive the CSS `color-scheme` via the data-theme attribute on <html>.
export function applyTheme(theme: Theme): void {
	const root = document.documentElement
	if (theme === 'system') {
		root.removeAttribute('data-theme')
	} else {
		root.setAttribute('data-theme', theme)
	}
}
