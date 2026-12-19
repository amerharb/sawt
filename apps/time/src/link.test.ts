import { describe, expect, it } from 'vitest'

import { fromLink, toLink } from './link'
import { DEFAULT_SETTINGS, Settings } from './settingsStore'

const saved: Settings = { ...DEFAULT_SETTINGS, uiLanguage: 'en', clock: 'analog' }

describe('a shared link', () => {
	it('lays its choices over the saved settings, and says which it chose', () => {
		const arrival = fromLink('?l=sv&s=sv,en&t=dark&c=digital', saved)
		expect(arrival.settings.uiLanguage).toBe('sv')
		expect(arrival.settings.theme).toBe('dark')
		expect(arrival.settings.clock).toBe('digital')
		expect(arrival.settings.hiddenLanguages.sort()).toEqual(['ar', 'de', 'es'])
		expect(arrival.sound).toBe('sv')
		expect([...arrival.chose].sort()).toEqual(['clock', 'hiddenLanguages', 'theme', 'uiLanguage'])
		// what it did not name is the saved settings'
		expect(arrival.settings.roundLength).toBe(saved.roundLength)
	})

	it('passes over what it does not know', () => {
		const arrival = fromLink('?l=xx&s=xx&t=pink&c=sundial', saved)
		expect(arrival.settings).toEqual(saved)
		expect(arrival.sound).toBeNull()
		expect(arrival.chose.size).toBe(0)
	})

	it('changes nothing without parameters, and leaves ?room= to the courtyard', () => {
		expect(fromLink('', saved).settings).toEqual(saved)
		expect(fromLink('?room=123456', saved).chose.size).toBe(0)
	})
})

describe('the link 🔗 copies', () => {
	it('names the languages with the one heard first, the interface, the theme and the clock', () => {
		const settings: Settings = { ...saved, uiLanguage: 'de', theme: 'dark', clock: 'digital', hiddenLanguages: ['ar', 'es'] }
		expect(toLink(settings, 'sv')).toBe('?l=de&s=sv,en,de&t=dark&c=digital')
	})

	it('leaves a theme that follows the device out, and still names the clock', () => {
		expect(toLink({ ...saved, theme: 'system' }, 'en')).toBe('?l=en&s=en,ar,de,sv,es&c=analog')
	})

	it('reads back as what it was made from', () => {
		const settings: Settings = { ...saved, uiLanguage: 'ar', theme: 'light', clock: 'digital', hiddenLanguages: ['de', 'sv'] }
		const back = fromLink(toLink(settings, 'ar'), DEFAULT_SETTINGS)
		expect(back.settings.uiLanguage).toBe('ar')
		expect(back.settings.theme).toBe('light')
		expect(back.settings.clock).toBe('digital')
		expect(back.settings.hiddenLanguages.sort()).toEqual(['de', 'sv'])
		expect(back.sound).toBe('ar')
	})
})
