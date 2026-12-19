/*
 * The time written out in words for the display at the top: "quarter past
 * four", "الرابعة والربع". It is in the language the time is said in, as the
 * other apps show a name in the language it is heard in — the interface
 * language is for the buttons and ⚙️.
 *
 * English, German, Swedish and Spanish are the words the clips say (see say.ts), so what is
 * shown and what is heard cannot differ. Arabic is written here without its vowels, which
 * the clips carry to be read right: the hour as a feminine ordinal, then the
 * minutes — and from twenty to the hour, the next hour "less" the minutes,
 * as English says "to".
 */
import { ClockTime } from './clock'
import { analogWords } from './say'
import type { SoundLanguage } from './say'

// the hours as Arabic reads them on a clock: the first, the second, …
const AR_HOURS = [
	'',
	'الواحدة',
	'الثانية',
	'الثالثة',
	'الرابعة',
	'الخامسة',
	'السادسة',
	'السابعة',
	'الثامنة',
	'التاسعة',
	'العاشرة',
	'الحادية عشرة',
	'الثانية عشرة',
]

// each five minutes, given this hour and the next
const AR_MINUTES: Record<number, (hour: string, next: string) => string> = {
	0: hour => `الساعة ${hour}`,
	5: hour => `${hour} وخمس دقائق`,
	10: hour => `${hour} وعشر دقائق`,
	15: hour => `${hour} والربع`,
	20: hour => `${hour} والثلث`,
	25: hour => `${hour} والنصف إلا خمس دقائق`,
	30: hour => `${hour} والنصف`,
	35: hour => `${hour} والنصف وخمس دقائق`,
	40: (_, next) => `${next} إلا ثلثًا`,
	45: (_, next) => `${next} إلا ربعًا`,
	50: (_, next) => `${next} إلا عشر دقائق`,
	55: (_, next) => `${next} إلا خمس دقائق`,
}

function arabic(time: ClockTime): string {
	const hour = AR_HOURS[time.hour]
	const next = AR_HOURS[(time.hour % 12) + 1]
	return AR_MINUTES[time.minute](hour, next)
}

export function timeInWords(lang: SoundLanguage, time: ClockTime): string {
	switch (lang) {
		case 'en':
		case 'de':
		case 'sv':
		case 'es':
			return analogWords(lang, time)
		case 'ar':
			return arabic(time)
	}
}
