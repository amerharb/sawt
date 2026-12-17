import { describe, expect, it } from 'vitest'
import { HOURS, MINUTES } from './clock'
import { timeInWords } from './words'

describe('the time in words', () => {
	it('writes English as it is said', () => {
		expect(timeInWords('en', { hour: 4, minute: 0 })).toBe("four o'clock")
		expect(timeInWords('en', { hour: 4, minute: 15 })).toBe('quarter past four')
		expect(timeInWords('en', { hour: 4, minute: 55 })).toBe('five to five')
	})

	it('writes Arabic with the hour first', () => {
		expect(timeInWords('ar', { hour: 4, minute: 0 })).toBe('الساعة الرابعة')
		expect(timeInWords('ar', { hour: 4, minute: 15 })).toBe('الرابعة والربع')
		expect(timeInWords('ar', { hour: 4, minute: 30 })).toBe('الرابعة والنصف')
	})

	it('counts Arabic down to the next hour from twenty to', () => {
		expect(timeInWords('ar', { hour: 4, minute: 40 })).toBe('الخامسة إلا ثلثًا')
		expect(timeInWords('ar', { hour: 4, minute: 45 })).toBe('الخامسة إلا ربعًا')
		expect(timeInWords('ar', { hour: 12, minute: 55 })).toBe('الواحدة إلا خمس دقائق')
	})

	it('has words for every time the face can show, in both', () => {
		for (const lang of ['en', 'ar'] as const) {
			for (const hour of HOURS) {
				for (const minute of MINUTES) {
					const words = timeInWords(lang, { hour, minute })
					expect(words, `${lang} ${hour}:${minute}`).toMatch(/\S/)
					expect(words).not.toContain('undefined')
				}
			}
		}
	})
})
