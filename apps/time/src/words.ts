/*
 * The time written out in words, in the interface language, for the display
 * at the top: "quarter past four", "الرابعة والربع". It follows the interface
 * language rather than the spoken one — someone reading the app in Arabic
 * reads the time in Arabic, whichever language they hear it in.
 *
 * English is the words the clips say (see say.ts), so what is shown and what
 * is heard cannot differ. Arabic is written here, as the clock is commonly
 * read: the hour as a feminine ordinal, then the minutes — and from twenty to
 * the hour, the next hour "less" the minutes, as English says "to".
 */
import { ClockTime } from './clock'
import { analogWords } from './say'
import type { UiLanguage } from './i18n'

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

export function timeInWords(lang: UiLanguage, time: ClockTime): string {
	switch (lang) {
		case 'en':
			return analogWords('en', time)
		case 'ar':
			return arabic(time)
	}
}
