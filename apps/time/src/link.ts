/*
 * Time's link: what a shared address says, and the address 🔗 in ⚙️ copies.
 *
 * The other apps' parameters, read and written by @sawt/url-state —
 *
 *   ?l=sv        the interface language
 *   ?s=sv,en     the languages shown, the first one heard
 *   ?t=dark      the theme
 *
 * — and one of Time's own, which the shared package has no slot for:
 *
 *   ?c=digital   the clock, analog or digital
 *
 * There is no `?i=`: Time has no items to hide. `?room=` is the courtyard's,
 * read where the courtyard is. As in the other apps, a value Time does not
 * know is passed over rather than applied, and what a link chose holds for
 * that visit against baab's copy of the settings (see `chose`).
 */
import { hiddenFrom, readUrlParams, writeUrlParams } from '@sawt/url-state'

import { UI_LANGUAGES } from './i18n'
import type { SoundLanguage } from './say'
import { ClockKind, SOUND_LANGUAGES, Settings, SyncedKey } from './settingsStore'

const CLOCKS: readonly ClockKind[] = ['analog', 'digital']

export type Arrival = {
	// the settings to start from: the saved ones, with the link's laid over
	settings: Settings,
	// the language the link asks to hear, if it names one
	sound: SoundLanguage | null,
	// the settings the link chose, which baab's copy must not undo this visit
	chose: ReadonlySet<SyncedKey>,
}

/** What a page opened at `search` starts from, given the saved settings. */
export function fromLink(search: string, saved: Settings): Arrival {
	const url = readUrlParams(search, {
		sounds: SOUND_LANGUAGES,
		uiLanguages: UI_LANGUAGES.map(l => l.code),
	})
	const clock = new URLSearchParams(search).get('c')
	let settings = saved
	const chose = new Set<SyncedKey>()
	if (url.sounds) {
		settings = { ...settings, hiddenLanguages: hiddenFrom(SOUND_LANGUAGES, url.sounds) as SoundLanguage[] }
		chose.add('hiddenLanguages')
	}
	if (url.uiLanguage) {
		settings = { ...settings, uiLanguage: url.uiLanguage as Settings['uiLanguage'] }
		chose.add('uiLanguage')
	}
	if (url.theme) {
		settings = { ...settings, theme: url.theme }
		chose.add('theme')
	}
	if (CLOCKS.includes(clock as ClockKind)) {
		settings = { ...settings, clock: clock as ClockKind }
		chose.add('clock')
	}
	return { settings, sound: (url.sounds?.[0] as SoundLanguage | undefined) ?? null, chose }
}

/**
 * The query string for a link to what is on screen: the languages shown with
 * the one heard first, the interface language, the theme unless it follows
 * the device, and always the clock — the setting that most changes what a
 * link opens on.
 */
export function toLink(settings: Settings, heard: SoundLanguage | null): string {
	const shown = SOUND_LANGUAGES.filter(code => !settings.hiddenLanguages.includes(code))
	const query = writeUrlParams({
		sounds: {
			all: SOUND_LANGUAGES,
			visible: heard ? [heard, ...shown.filter(code => code !== heard)] : shown,
		},
		uiLanguage: settings.uiLanguage,
		theme: settings.theme,
	})
	return `${query || '?'}${query ? '&' : ''}c=${settings.clock}`
}
