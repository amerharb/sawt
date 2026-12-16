/*
 * Saying the time aloud, by stitching short recorded clips together rather
 * than recording every time whole.
 *
 * The analog clock in English needs thirty-five clips: the twelve hours, eleven
 * ways of saying the minutes — "five past" round to "half past", then
 * "twenty-five to" back down to "five to" — and the twelve o'clock times,
 * each recorded whole. A time is one or two of them:
 *
 *   6:00  →  six o'clock
 *   6:15  →  quarter past · six
 *   5:45  →  quarter to · six      (counted to the next hour)
 *
 * The o'clock times are whole because a word is said differently where it
 * stands: an hour recorded on its own falls, as the last word of a sentence
 * does, which is right at the end of "quarter past six" but wrong at the
 * start of "six o'clock", where it leads on to the next word.
 *
 * Stitching was chosen over 144 whole phrases because the digital clock will
 * need the same thing at the minute, in 24-hour time — an hour and one of
 * sixty minutes — where whole phrases would run to 1,440 a language. How the
 * clips are put together is each language's own: Arabic puts the hour first.
 *
 * The clip words live here and nowhere else: tools/regen-audio.py reads them
 * from this file to record them, so what is played cannot drift from what the
 * code asks for.
 */
import { ClockTime } from './clock'

export type SoundLanguage = 'en'

// one language's analog clips, by code: the code is the file name, the words
// are what the recording says
export const ANALOG_CLIPS: Record<SoundLanguage, Record<string, string>> = {
	en: {
		h1: 'one',
		h2: 'two',
		h3: 'three',
		h4: 'four',
		h5: 'five',
		h6: 'six',
		h7: 'seven',
		h8: 'eight',
		h9: 'nine',
		h10: 'ten',
		h11: 'eleven',
		h12: 'twelve',
		oclock1: "one o'clock",
		oclock2: "two o'clock",
		oclock3: "three o'clock",
		oclock4: "four o'clock",
		oclock5: "five o'clock",
		oclock6: "six o'clock",
		oclock7: "seven o'clock",
		oclock8: "eight o'clock",
		oclock9: "nine o'clock",
		oclock10: "ten o'clock",
		oclock11: "eleven o'clock",
		oclock12: "twelve o'clock",
		past5: 'five past',
		past10: 'ten past',
		past15: 'quarter past',
		past20: 'twenty past',
		past25: 'twenty-five past',
		past30: 'half past',
		to25: 'twenty-five to',
		to20: 'twenty to',
		to15: 'quarter to',
		to10: 'ten to',
		to5: 'five to',
	},
}

// the hour after this one, on a twelve-hour face
const nextHour = (hour: number) => (hour % 12) + 1

// the clips an analog time is said with, in order
export function analogClips(lang: SoundLanguage, time: ClockTime): string[] {
	switch (lang) {
		case 'en':
			if (time.minute === 0) return [`oclock${time.hour}`]
			if (time.minute <= 30) return [`past${time.minute}`, `h${time.hour}`]
			return [`to${60 - time.minute}`, `h${nextHour(time.hour)}`]
	}
}

// the same, as words: what the clips say, one after another
export function analogWords(lang: SoundLanguage, time: ClockTime): string {
	return analogClips(lang, time).map(code => ANALOG_CLIPS[lang][code]).join(' ')
}

// where a clip's recording is served from
export const clipUrl = (lang: SoundLanguage, code: string) => `/sound/lang/${lang}/analog/${code}.aac`
