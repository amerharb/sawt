/*
 * User settings, persisted in localStorage as one JSON blob under STORAGE_KEY,
 * as the other apps keep theirs, so new settings can be added over time
 * without new storage keys.
 */
import { UiLanguage, UI_LANGUAGES } from './i18n'
import { ANALOG_CLIPS, SoundLanguage } from './say'

export type Theme = 'system' | 'light' | 'dark'

// which face the clock shows; the digital one is a placeholder for now
export type ClockKind = 'analog' | 'digital'

export type Settings = {
	theme: Theme,
	// the interface language (button titles, settings labels)
	uiLanguage: UiLanguage,
	clock: ClockKind,
	// the sound languages hidden from the bar's menu; empty = all of them, so a
	// language added later is shown by default, as in the other apps
	hiddenLanguages: SoundLanguage[],
	// ✈️: every clip of the languages shown is kept on the device, for both
	// clocks, and a language shown later is kept as soon as it is — as in the
	// other apps
	flightMode: boolean,
	// how many cards a round deals and asks: 10, 20 or 50. Never the whole
	// board, as Flag and Map offer, because Time has no board to run out of —
	// a clock has 144 times on its face and the flip clock 1,440
	roundLength: number,
}

export const DEFAULT_SETTINGS: Settings = {
	theme: 'system',
	uiLanguage: 'en',
	clock: 'analog',
	hiddenLanguages: [],
	flightMode: false,
	// the shortest round to start with
	roundLength: 10,
}

const STORAGE_KEY = 'time:settings'

// the round lengths ⚙️'s 🕹️ offers
export const ROUND_LENGTHS: readonly number[] = [10, 20, 50]

/*
 * What a signed-in player's account keeps for Time (see useBaabSettings in
 * @sawt/game): everything but ✈️, which is about the sounds this device has
 * downloaded, not about the player — as Face keeps its own.
 */
const SYNCED = ['theme', 'uiLanguage', 'clock', 'hiddenLanguages', 'roundLength'] as const
export type SyncedKey = typeof SYNCED[number]

// the settings as baab keeps them
export function toSaved(settings: Settings): Record<string, unknown> {
	return Object.fromEntries(SYNCED.map(key => [key, settings[key]]))
}

/*
 * The settings baab handed back, laid over `current`. baab keeps whatever an
 * app once sent, from whichever build, so every field is checked against what
 * this build knows, and one that does not fit is passed over rather than
 * applied. `skip` names fields this page load already chose — a shared
 * link's clock, say — which baab's copy must not undo.
 */
export function fromSaved(
	saved: Record<string, unknown>,
	current: Settings,
	skip: ReadonlySet<SyncedKey> = new Set(),
): Settings {
	const next = { ...current }
	const take = (key: SyncedKey) => !skip.has(key)
	if (take('theme') && (saved.theme === 'system' || saved.theme === 'light' || saved.theme === 'dark')) next.theme = saved.theme
	if (take('uiLanguage') && UI_LANGUAGE_CODES.includes(saved.uiLanguage as string)) next.uiLanguage = saved.uiLanguage as UiLanguage
	if (take('clock') && (saved.clock === 'analog' || saved.clock === 'digital')) next.clock = saved.clock
	if (take('hiddenLanguages') && Array.isArray(saved.hiddenLanguages)) {
		next.hiddenLanguages = SOUND_LANGUAGES.filter(code => (saved.hiddenLanguages as unknown[]).includes(code))
	}
	if (take('roundLength') && ROUND_LENGTHS.includes(saved.roundLength as number)) next.roundLength = saved.roundLength as number
	return next
}

const UI_LANGUAGE_CODES: string[] = UI_LANGUAGES.map(l => l.code)
// every language the time can be said in
export const SOUND_LANGUAGES = Object.keys(ANALOG_CLIPS) as SoundLanguage[]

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
			const saved = JSON.parse(raw) as Partial<Record<keyof Settings, unknown>>
			// only the fields this build knows, each checked: a value it does not
			// know falls back to the default, and a field it no longer has is dropped
			return {
				theme: saved.theme === 'light' || saved.theme === 'dark' ? saved.theme : DEFAULT_SETTINGS.theme,
				uiLanguage: UI_LANGUAGE_CODES.includes(saved.uiLanguage as string)
					? saved.uiLanguage as UiLanguage
					: DEFAULT_SETTINGS.uiLanguage,
				clock: saved.clock === 'digital' ? 'digital' : DEFAULT_SETTINGS.clock,
				hiddenLanguages: Array.isArray(saved.hiddenLanguages)
					? SOUND_LANGUAGES.filter(code => (saved.hiddenLanguages as unknown[]).includes(code))
					: DEFAULT_SETTINGS.hiddenLanguages,
				flightMode: saved.flightMode === true,
				roundLength: ROUND_LENGTHS.includes(saved.roundLength as number)
					? saved.roundLength as number
					: DEFAULT_SETTINGS.roundLength,
			}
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

/*
 * The language to say the time in on arrival: the interface language when the
 * time can be said in it — read the app in Arabic and you hear Arabic — else
 * English, as the other apps choose.
 */
export function preferredSound(settings: Settings): SoundLanguage {
	return (SOUND_LANGUAGES as string[]).includes(settings.uiLanguage) ? settings.uiLanguage as SoundLanguage : 'en'
}
