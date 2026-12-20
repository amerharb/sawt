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

describe('German, analog', () => {
	const say = (hour: number, minute: number) => analogWords('de', { hour, minute })

	it('counts the minutes first, and to the next hour from twenty-five past', () => {
		expect(say(4, 0)).toBe('vier Uhr')
		expect(say(1, 0)).toBe('ein Uhr')
		expect(say(4, 5)).toBe('fünf nach vier')
		expect(say(4, 15)).toBe('Viertel nach vier')
		expect(say(4, 20)).toBe('zwanzig nach vier')
		expect(say(4, 25)).toBe('fünf vor halb fünf')
		expect(say(4, 30)).toBe('halb fünf')
		expect(say(4, 35)).toBe('fünf nach halb fünf')
		expect(say(4, 40)).toBe('zwanzig vor fünf')
		expect(say(4, 45)).toBe('Viertel vor fünf')
		expect(say(12, 30)).toBe('halb eins')
		expect(say(12, 55)).toBe('fünf vor eins')
	})
})

describe('German, digital', () => {
	const say = (hours: number, minutes: number) => digitalWords('de', { hours, minutes })

	it('says the hour with Uhr, then the minutes as a number', () => {
		expect(say(16, 5)).toBe('sechzehn Uhr fünf')
		expect(say(9, 30)).toBe('neun Uhr dreißig')
		expect(say(0, 15)).toBe('null Uhr fünfzehn')
		expect(say(1, 1)).toBe('ein Uhr eins')
		expect(say(21, 47)).toBe('einundzwanzig Uhr siebenundvierzig')
		expect(say(23, 59)).toBe('dreiundzwanzig Uhr neunundfünfzig')
	})

	it('ends on the hour itself, the whole clip, when there are no minutes', () => {
		expect(say(16, 0)).toBe('sechzehn Uhr')
		expect(digitalClips('de', { hours: 16, minutes: 0 })).toEqual(['u16'])
		expect(digitalClips('de', { hours: 16, minutes: 5 })).toEqual(['d16', 'n5'])
	})

	it('has a clip for every minute of the day, and no clip unused', () => {
		const used = new Set<string>()
		for (let hours = 0; hours < 24; hours++) {
			for (let minutes = 0; minutes < 60; minutes++) {
				for (const code of digitalClips('de', { hours, minutes })) {
					expect(DIGITAL_CLIPS.de?.[code], `${hours}:${minutes} wants ${code}`).toBeDefined()
					used.add(code)
				}
			}
		}
		expect([...used].sort()).toEqual(Object.keys(DIGITAL_CLIPS.de ?? {}).sort())
		expect(used.size).toBe(107)
	})
})

describe('Swedish, analog', () => {
	const say = (hour: number, minute: number) => analogWords('sv', { hour, minute })

	it('counts the minutes first, and to the next hour from twenty-five past', () => {
		expect(say(4, 0)).toBe('klockan fyra')
		expect(say(1, 0)).toBe('klockan ett')
		expect(say(4, 5)).toBe('fem över fyra')
		expect(say(4, 15)).toBe('kvart över fyra')
		expect(say(4, 20)).toBe('tjugo över fyra')
		expect(say(4, 25)).toBe('fem i halv fem')
		expect(say(4, 30)).toBe('halv fem')
		expect(say(4, 35)).toBe('fem över halv fem')
		expect(say(4, 40)).toBe('tjugo i fem')
		expect(say(4, 45)).toBe('kvart i fem')
		expect(say(12, 30)).toBe('halv ett')
		expect(say(12, 55)).toBe('fem i ett')
	})
})

describe('Swedish, digital', () => {
	const say = (hours: number, minutes: number) => digitalWords('sv', { hours, minutes })

	it('reads the digits as they stand, the hour\'s leading zero dropped', () => {
		expect(say(16, 5)).toBe('sexton noll fem')
		expect(say(16, 20)).toBe('sexton tjugo')
		expect(say(9, 30)).toBe('nio trettio')
		expect(say(0, 15)).toBe('noll femton')
		expect(say(21, 47)).toBe('tjugoett fyrtiosju')
		expect(say(23, 59)).toBe('tjugotre femtionio')
	})

	it('says klockan on the hour, and midnatt for the 00 hour', () => {
		expect(say(16, 0)).toBe('klockan sexton')
		expect(say(0, 0)).toBe('midnatt')
		expect(digitalClips('sv', { hours: 16, minutes: 0 })).toEqual(['u16'])
		expect(digitalClips('sv', { hours: 16, minutes: 5 })).toEqual(['d16', 'n5'])
	})

	it('has a clip for every minute of the day, and no clip unused', () => {
		const used = new Set<string>()
		for (let hours = 0; hours < 24; hours++) {
			for (let minutes = 0; minutes < 60; minutes++) {
				for (const code of digitalClips('sv', { hours, minutes })) {
					expect(DIGITAL_CLIPS.sv?.[code], `${hours}:${minutes} wants ${code}`).toBeDefined()
					used.add(code)
				}
			}
		}
		expect([...used].sort()).toEqual(Object.keys(DIGITAL_CLIPS.sv ?? {}).sort())
		expect(used.size).toBe(107)
	})
})

describe('Spanish, analog', () => {
	const say = (hour: number, minute: number) => analogWords('es', { hour, minute })

	it('says the hour first, and from twenty-five to, the next hour less the minutes', () => {
		expect(say(4, 0)).toBe('las cuatro en punto')
		expect(say(1, 0)).toBe('la una en punto')
		expect(say(4, 5)).toBe('las cuatro y cinco')
		expect(say(4, 15)).toBe('las cuatro y cuarto')
		expect(say(4, 30)).toBe('las cuatro y media')
		expect(say(4, 35)).toBe('las cinco menos veinticinco')
		expect(say(4, 40)).toBe('las cinco menos veinte')
		expect(say(4, 45)).toBe('las cinco menos cuarto')
		expect(say(12, 45)).toBe('la una menos cuarto')
		expect(say(1, 10)).toBe('la una y diez')
	})
})

describe('Spanish, digital', () => {
	const say = (hours: number, minutes: number) => digitalWords('es', { hours, minutes })

	it('joins the minutes with y, the hours feminine', () => {
		expect(say(16, 5)).toBe('las dieciséis y cinco')
		expect(say(16, 20)).toBe('las dieciséis y veinte')
		expect(say(9, 30)).toBe('las nueve y treinta')
		expect(say(0, 15)).toBe('las cero y quince')
		expect(say(1, 40)).toBe('la una y cuarenta')
		expect(say(21, 10)).toBe('las veintiuna y diez')
		expect(say(23, 59)).toBe('las veintitrés y cincuenta y nueve')
	})

	it('says horas on the hour, and la una alone', () => {
		expect(say(16, 0)).toBe('las dieciséis horas')
		expect(say(0, 0)).toBe('las cero horas')
		expect(say(1, 0)).toBe('la una')
		expect(digitalClips('es', { hours: 16, minutes: 0 })).toEqual(['u16'])
	})

	it('has a clip for every minute of the day, and no clip unused', () => {
		const used = new Set<string>()
		for (let hours = 0; hours < 24; hours++) {
			for (let minutes = 0; minutes < 60; minutes++) {
				for (const code of digitalClips('es', { hours, minutes })) {
					expect(DIGITAL_CLIPS.es?.[code], `${hours}:${minutes} wants ${code}`).toBeDefined()
					used.add(code)
				}
			}
		}
		expect([...used].sort()).toEqual(Object.keys(DIGITAL_CLIPS.es ?? {}).sort())
		expect(used.size).toBe(107)
	})
})
