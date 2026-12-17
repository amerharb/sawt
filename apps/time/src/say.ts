/*
 * Saying the time aloud, by stitching short recorded clips together rather
 * than recording every time whole.
 *
 * The analog clock in English needs thirty-five clips, and so does Arabic's: the twelve hours, eleven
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
import { ClockTime, DigitalTime } from './clock'

export type SoundLanguage = 'en' | 'ar'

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
	/*
	 * Arabic puts the hour first — الرابعة والربع — so here the hour leads and
	 * the minutes follow. Each hour is written with its case vowel, الرَّابِعَةُ,
	 * so it is said as the start of a phrase that goes on (ar-rābiʿatu
	 * wa-r-rubʿ), not as a word on its own; the minute parts end as a sentence
	 * does, in their pause forms. From twenty to, it is the next hour less the
	 * minutes: الخامسةُ إلا ربعًا. On the hour, السَّاعَةُ الرَّابِعَةْ is one clip,
	 * as English's o'clock times are.
	 */
	ar: {
		h1: 'الْوَاحِدَةُ',
		h2: 'الثَّانِيَةُ',
		h3: 'الثَّالِثَةُ',
		h4: 'الرَّابِعَةُ',
		h5: 'الْخَامِسَةُ',
		h6: 'السَّادِسَةُ',
		h7: 'السَّابِعَةُ',
		h8: 'الثَّامِنَةُ',
		h9: 'التَّاسِعَةُ',
		h10: 'الْعَاشِرَةُ',
		h11: 'الْحَادِيَةَ عَشْرَةَ',
		h12: 'الثَّانِيَةَ عَشْرَةَ',
		oclock1: 'السَّاعَةُ الْوَاحِدَةْ',
		oclock2: 'السَّاعَةُ الثَّانِيَةْ',
		oclock3: 'السَّاعَةُ الثَّالِثَةْ',
		oclock4: 'السَّاعَةُ الرَّابِعَةْ',
		oclock5: 'السَّاعَةُ الْخَامِسَةْ',
		oclock6: 'السَّاعَةُ السَّادِسَةْ',
		oclock7: 'السَّاعَةُ السَّابِعَةْ',
		oclock8: 'السَّاعَةُ الثَّامِنَةْ',
		oclock9: 'السَّاعَةُ التَّاسِعَةْ',
		oclock10: 'السَّاعَةُ الْعَاشِرَةْ',
		oclock11: 'السَّاعَةُ الْحَادِيَةَ عَشْرَةْ',
		oclock12: 'السَّاعَةُ الثَّانِيَةَ عَشْرَةْ',
		m5: 'وَخَمْسُ دَقَائِقْ',
		m10: 'وَعَشْرُ دَقَائِقْ',
		// without the final sukun the others have: written وَالرُّبْعْ it was heard
		// as wrong, and this one was picked by ear from eight takes of four spellings
		m15: 'وَالرُّبْع',
		// unvowelled: written وَالثُّلْثْ it was heard as wrong, and this one was
		// picked by ear from eight takes of four spellings, as :15 was
		m20: 'والثلث',
		m25: 'وَالنِّصْفُ إِلَّا خَمْسَ دَقَائِقْ',
		m30: 'وَالنِّصْفْ',
		m35: 'وَالنِّصْفُ وَخَمْسُ دَقَائِقْ',
		m40: 'إِلَّا ثُلْثًا',
		m45: 'إِلَّا رُبْعًا',
		m50: 'إِلَّا عَشْرَ دَقَائِقْ',
		m55: 'إِلَّا خَمْسَ دَقَائِقْ',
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
		case 'ar':
			if (time.minute === 0) return [`oclock${time.hour}`]
			if (time.minute <= 35) return [`h${time.hour}`, `m${time.minute}`]
			return [`h${nextHour(time.hour)}`, `m${time.minute}`]
	}
}

// the same, as words: what the clips say, one after another
export function analogWords(lang: SoundLanguage, time: ClockTime): string {
	return analogClips(lang, time).map(code => ANALOG_CLIPS[lang][code]).join(' ')
}

// where a clip's recording is served from
export const clipUrl = (lang: SoundLanguage, code: string) => `/sound/lang/${lang}/analog/${code}.aac`

/*
 * The digital clock, read in 24-hour time: the hour, then the minutes, two
 * clips — "sixteen" and "oh five", "sixteen" and "hundred". The hour's leading
 * zero is dropped, as everyday speech drops it — "nine thirty", "nine oh
 * five", "nine hundred" — and the midnight hour is "zero": "zero forty-five".
 * Saying it, "zero nine thirty" or "oh nine thirty", is the radio's and the
 * timetable's way. Minutes under ten are "oh one" to "oh nine", and on the
 * hour the minutes are "hundred".
 *
 * Here the hour always leads, which a word recorded on its own cannot do —
 * it falls like the end of a sentence, as the analog clock's hours did before
 * "o'clock". So tools/regen-audio.py records each hour inside a phrase,
 * "sixteen twenty", and cuts it out where Edge says the next word starts.
 * Only English so far.
 */
export const DIGITAL_CLIPS: Partial<Record<SoundLanguage, Record<string, string>>> = {
	en: {
		d0: 'zero',
		d1: 'one',
		d2: 'two',
		d3: 'three',
		d4: 'four',
		d5: 'five',
		d6: 'six',
		d7: 'seven',
		d8: 'eight',
		d9: 'nine',
		d10: 'ten',
		d11: 'eleven',
		d12: 'twelve',
		d13: 'thirteen',
		d14: 'fourteen',
		d15: 'fifteen',
		d16: 'sixteen',
		d17: 'seventeen',
		d18: 'eighteen',
		d19: 'nineteen',
		d20: 'twenty',
		d21: 'twenty-one',
		d22: 'twenty-two',
		d23: 'twenty-three',
		n0: 'hundred',
		n1: 'oh one',
		n2: 'oh two',
		n3: 'oh three',
		n4: 'oh four',
		n5: 'oh five',
		n6: 'oh six',
		n7: 'oh seven',
		n8: 'oh eight',
		n9: 'oh nine',
		n10: 'ten',
		n11: 'eleven',
		n12: 'twelve',
		n13: 'thirteen',
		n14: 'fourteen',
		n15: 'fifteen',
		n16: 'sixteen',
		n17: 'seventeen',
		n18: 'eighteen',
		n19: 'nineteen',
		n20: 'twenty',
		n21: 'twenty-one',
		n22: 'twenty-two',
		n23: 'twenty-three',
		n24: 'twenty-four',
		n25: 'twenty-five',
		n26: 'twenty-six',
		n27: 'twenty-seven',
		n28: 'twenty-eight',
		n29: 'twenty-nine',
		n30: 'thirty',
		n31: 'thirty-one',
		n32: 'thirty-two',
		n33: 'thirty-three',
		n34: 'thirty-four',
		n35: 'thirty-five',
		n36: 'thirty-six',
		n37: 'thirty-seven',
		n38: 'thirty-eight',
		n39: 'thirty-nine',
		n40: 'forty',
		n41: 'forty-one',
		n42: 'forty-two',
		n43: 'forty-three',
		n44: 'forty-four',
		n45: 'forty-five',
		n46: 'forty-six',
		n47: 'forty-seven',
		n48: 'forty-eight',
		n49: 'forty-nine',
		n50: 'fifty',
		n51: 'fifty-one',
		n52: 'fifty-two',
		n53: 'fifty-three',
		n54: 'fifty-four',
		n55: 'fifty-five',
		n56: 'fifty-six',
		n57: 'fifty-seven',
		n58: 'fifty-eight',
		n59: 'fifty-nine',
	},
}

// the clips a digital time is said with: the hour, then the minutes — or
// none, in a language the digital clock is not read in yet
export function digitalClips(lang: SoundLanguage, time: DigitalTime): string[] {
	return DIGITAL_CLIPS[lang] ? [`d${time.hours}`, `n${time.minutes}`] : []
}

// the same, as words, or null where there are none yet
export function digitalWords(lang: SoundLanguage, time: DigitalTime): string | null {
	const clips = DIGITAL_CLIPS[lang]
	return clips ? digitalClips(lang, time).map(code => clips[code]).join(' ') : null
}

// where a digital clip's recording is served from
export const digitalClipUrl = (lang: SoundLanguage, code: string) => `/sound/lang/${lang}/digital/${code}.aac`

// every clip one language has, for both clocks — what ✈️ keeps for it
export function allClipUrls(lang: SoundLanguage): string[] {
	return [
		...Object.keys(ANALOG_CLIPS[lang]).map(code => clipUrl(lang, code)),
		...Object.keys(DIGITAL_CLIPS[lang] ?? {}).map(code => digitalClipUrl(lang, code)),
	]
}
