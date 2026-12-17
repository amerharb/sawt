import { describe, expect, it } from 'vitest'
import { HOURS, MINUTES } from './clock'
import { ANALOG_CLIPS, DIGITAL_CLIPS, analogClips, analogWords, digitalClips, digitalWords } from './say'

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

describe('English, digital', () => {
	it('reads the hour, then the minutes, in 24-hour time', () => {
		expect(digitalWords('en', { hours: 16, minutes: 45 })).toBe('sixteen forty-five')
		expect(digitalWords('en', { hours: 16, minutes: 5 })).toBe('sixteen oh five')
		expect(digitalWords('en', { hours: 16, minutes: 0 })).toBe('sixteen hundred')
		expect(digitalWords('en', { hours: 9, minutes: 30 })).toBe('nine thirty')
		expect(digitalWords('en', { hours: 9, minutes: 5 })).toBe('nine oh five')
		expect(digitalWords('en', { hours: 9, minutes: 0 })).toBe('nine hundred')
		expect(digitalWords('en', { hours: 0, minutes: 45 })).toBe('zero forty-five')
		expect(digitalWords('en', { hours: 0, minutes: 0 })).toBe('zero hundred')
		expect(digitalWords('en', { hours: 23, minutes: 59 })).toBe('twenty-three fifty-nine')
	})

	it('has a clip for every minute of the day, and no clip unused', () => {
		const used = new Set<string>()
		for (let hours = 0; hours < 24; hours++) {
			for (let minutes = 0; minutes < 60; minutes++) {
				for (const code of digitalClips('en', { hours, minutes })) {
					expect(DIGITAL_CLIPS.en?.[code], `${hours}:${minutes} wants ${code}`).toBeDefined()
					used.add(code)
				}
			}
		}
		expect([...used].sort()).toEqual(Object.keys(DIGITAL_CLIPS.en ?? {}).sort())
		expect(used.size).toBe(84)
	})

})

describe('Arabic, digital', () => {
	it('reads the hour as an ordinal, then the minutes counted in دقيقة', () => {
		expect(digitalWords('ar', { hours: 16, minutes: 5 })).toBe('السادسة عشرة وخمس دقائق')
		expect(digitalWords('ar', { hours: 16, minutes: 1 })).toBe('السادسة عشرة ودقيقة واحدة')
		expect(digitalWords('ar', { hours: 16, minutes: 2 })).toBe('السادسة عشرة ودقيقتان')
		expect(digitalWords('ar', { hours: 16, minutes: 11 })).toBe('السادسة عشرة وإحدى عشرة دقيقة')
		expect(digitalWords('ar', { hours: 16, minutes: 45 })).toBe('السادسة عشرة وخمس وأربعون دقيقة')
		expect(digitalWords('ar', { hours: 9, minutes: 30 })).toBe('التاسعة وثلاثون دقيقة')
		expect(digitalWords('ar', { hours: 21, minutes: 15 })).toBe('الحادية والعشرون وخمس عشرة دقيقة')
	})

	it('says تمامًا on the hour, and منتصف الليل for the 00 hour', () => {
		expect(digitalWords('ar', { hours: 16, minutes: 0 })).toBe('السادسة عشرة تمامًا')
		expect(digitalWords('ar', { hours: 0, minutes: 15 })).toBe('منتصف الليل وخمس عشرة دقيقة')
	})

	it('has a clip for every minute of the day, and no clip unused', () => {
		const used = new Set<string>()
		for (let hours = 0; hours < 24; hours++) {
			for (let minutes = 0; minutes < 60; minutes++) {
				for (const code of digitalClips('ar', { hours, minutes })) {
					expect(DIGITAL_CLIPS.ar?.[code], `${hours}:${minutes} wants ${code}`).toBeDefined()
					used.add(code)
				}
			}
		}
		expect([...used].sort()).toEqual(Object.keys(DIGITAL_CLIPS.ar ?? {}).sort())
		expect(used.size).toBe(84)
	})
})
