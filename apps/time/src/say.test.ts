import { describe, expect, it } from 'vitest'
import { HOURS, MINUTES } from './clock'
import { ANALOG_CLIPS, analogClips, analogWords } from './say'

describe('English, analog', () => {
	it('says the hour and o\'clock on the hour', () => {
		expect(analogWords('en', { hour: 6, minute: 0 })).toBe("six o'clock")
		expect(analogWords('en', { hour: 12, minute: 0 })).toBe("twelve o'clock")
	})

	it('says the minutes past the hour up to half past', () => {
		expect(analogWords('en', { hour: 4, minute: 5 })).toBe('five past four')
		expect(analogWords('en', { hour: 6, minute: 15 })).toBe('quarter past six')
		expect(analogWords('en', { hour: 4, minute: 30 })).toBe('half past four')
	})

	it('counts down to the next hour after half past', () => {
		expect(analogWords('en', { hour: 5, minute: 45 })).toBe('quarter to six')
		expect(analogWords('en', { hour: 5, minute: 35 })).toBe('twenty-five to six')
		expect(analogWords('en', { hour: 5, minute: 55 })).toBe('five to six')
	})

	it('goes from twelve to one, not to thirteen', () => {
		expect(analogWords('en', { hour: 12, minute: 40 })).toBe('twenty to one')
		expect(analogWords('en', { hour: 11, minute: 50 })).toBe('ten to twelve')
	})
})

describe('Arabic, analog', () => {
	it('puts the hour first, and says the hour whole on the hour', () => {
		expect(analogClips('ar', { hour: 4, minute: 0 })).toEqual(['oclock4'])
		expect(analogClips('ar', { hour: 4, minute: 15 })).toEqual(['h4', 'm15'])
		expect(analogClips('ar', { hour: 4, minute: 35 })).toEqual(['h4', 'm35'])
	})

	it('counts down to the next hour from twenty to', () => {
		expect(analogClips('ar', { hour: 4, minute: 40 })).toEqual(['h5', 'm40'])
		expect(analogClips('ar', { hour: 12, minute: 45 })).toEqual(['h1', 'm45'])
	})
})

describe('every language', () => {
	for (const lang of Object.keys(ANALOG_CLIPS) as (keyof typeof ANALOG_CLIPS)[]) {
		it(`${lang} has a clip for every time the face can show, and no clip unused`, () => {
			const used = new Set<string>()
			for (const hour of HOURS) {
				for (const minute of MINUTES) {
					for (const code of analogClips(lang, { hour, minute })) {
						expect(ANALOG_CLIPS[lang][code], `${hour}:${minute} wants ${code}`).toBeDefined()
						used.add(code)
					}
				}
			}
			expect([...used].sort()).toEqual(Object.keys(ANALOG_CLIPS[lang]).sort())
			expect(used.size).toBe(35)
		})
	}
})
