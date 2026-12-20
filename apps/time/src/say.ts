/*
 * Saying the time aloud, by stitching short recorded clips together rather
 * than recording every time whole.
 *
 * The analog clock in English needs thirty-five clips, and so does every other language's: the twelve hours, eleven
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

export type SoundLanguage = 'en' | 'ar' | 'de' | 'sv' | 'es'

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
	/*
	 * German counts the minutes first, as English does — "Viertel nach vier" —
	 * but around the half hour it counts to the next hour's half: 4:30 is
	 * "halb fünf", half way to five, 4:25 "fünf vor halb fünf" and 4:35 "fünf
	 * nach halb fünf". So from twenty-five past, the hour said is the next.
	 * Twenty past and twenty to are "zwanzig nach vier" and "zwanzig vor
	 * fünf", the forms understood everywhere, where some regions say "zehn vor
	 * halb fünf"; and a quarter is "Viertel nach" and "Viertel vor", not the
	 * east's "viertel fünf". On the hour it is "vier Uhr", one clip, and one
	 * o'clock "ein Uhr" where the hour alone is "eins".
	 */
	de: {
		h1: 'eins',
		h2: 'zwei',
		h3: 'drei',
		h4: 'vier',
		h5: 'fünf',
		h6: 'sechs',
		h7: 'sieben',
		h8: 'acht',
		h9: 'neun',
		h10: 'zehn',
		h11: 'elf',
		h12: 'zwölf',
		oclock1: 'ein Uhr',
		oclock2: 'zwei Uhr',
		oclock3: 'drei Uhr',
		oclock4: 'vier Uhr',
		oclock5: 'fünf Uhr',
		oclock6: 'sechs Uhr',
		oclock7: 'sieben Uhr',
		oclock8: 'acht Uhr',
		oclock9: 'neun Uhr',
		oclock10: 'zehn Uhr',
		oclock11: 'elf Uhr',
		oclock12: 'zwölf Uhr',
		past5: 'fünf nach',
		past10: 'zehn nach',
		past15: 'Viertel nach',
		past20: 'zwanzig nach',
		half25: 'fünf vor halb',
		half30: 'halb',
		half35: 'fünf nach halb',
		to20: 'zwanzig vor',
		to15: 'Viertel vor',
		to10: 'zehn vor',
		to5: 'fünf vor',
	},
	/*
	 * Swedish counts as German does, the minutes first and around the half
	 * hour to the next hour's half: "kvart över fyra", "fem i halv fem", "halv
	 * fem" for 4:30, "fem över halv fem", "kvart i fem". Twenty past and twenty
	 * to are "tjugo över fyra" and "tjugo i fem", chosen over the half hour's
	 * "tio i halv fem", as German's "zwanzig nach" was. On the hour it is
	 * "klockan fyra", one clip.
	 */
	sv: {
		h1: 'ett',
		h2: 'två',
		h3: 'tre',
		h4: 'fyra',
		h5: 'fem',
		h6: 'sex',
		h7: 'sju',
		h8: 'åtta',
		h9: 'nio',
		h10: 'tio',
		h11: 'elva',
		h12: 'tolv',
		oclock1: 'klockan ett',
		oclock2: 'klockan två',
		oclock3: 'klockan tre',
		oclock4: 'klockan fyra',
		oclock5: 'klockan fem',
		oclock6: 'klockan sex',
		oclock7: 'klockan sju',
		oclock8: 'klockan åtta',
		oclock9: 'klockan nio',
		oclock10: 'klockan tio',
		oclock11: 'klockan elva',
		oclock12: 'klockan tolv',
		past5: 'fem över',
		past10: 'tio över',
		past15: 'kvart över',
		past20: 'tjugo över',
		half25: 'fem i halv',
		half30: 'halv',
		half35: 'fem över halv',
		to20: 'tjugo i',
		to15: 'kvart i',
		to10: 'tio i',
		to5: 'fem i',
	},
	/*
	 * Spanish puts the hour first, as Arabic does — "las cuatro y cuarto" —
	 * and from twenty-five to, Spain's way and Elvira's, the next hour less the
	 * minutes: "las cinco menos veinte", "las cinco menos cuarto". On the hour
	 * it is "las cuatro en punto", one clip, and one o'clock is singular: "la
	 * una". The hours lead on, so they are recorded as "las cuatro," with a
	 * comma (see tools/regen-audio.py).
	 */
	es: {
		h1: 'la una',
		h2: 'las dos',
		h3: 'las tres',
		h4: 'las cuatro',
		h5: 'las cinco',
		h6: 'las seis',
		h7: 'las siete',
		h8: 'las ocho',
		h9: 'las nueve',
		h10: 'las diez',
		h11: 'las once',
		h12: 'las doce',
		oclock1: 'la una en punto',
		oclock2: 'las dos en punto',
		oclock3: 'las tres en punto',
		oclock4: 'las cuatro en punto',
		oclock5: 'las cinco en punto',
		oclock6: 'las seis en punto',
		oclock7: 'las siete en punto',
		oclock8: 'las ocho en punto',
		oclock9: 'las nueve en punto',
		oclock10: 'las diez en punto',
		oclock11: 'las once en punto',
		oclock12: 'las doce en punto',
		m5: 'y cinco',
		m10: 'y diez',
		m15: 'y cuarto',
		m20: 'y veinte',
		m25: 'y veinticinco',
		m30: 'y media',
		m35: 'menos veinticinco',
		m40: 'menos veinte',
		m45: 'menos cuarto',
		m50: 'menos diez',
		m55: 'menos cinco',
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
		case 'es':
			if (time.minute === 0) return [`oclock${time.hour}`]
			if (time.minute <= 30) return [`h${time.hour}`, `m${time.minute}`]
			return [`h${nextHour(time.hour)}`, `m${time.minute}`]
		case 'de':
		case 'sv':
			if (time.minute === 0) return [`oclock${time.hour}`]
			if (time.minute <= 20) return [`past${time.minute}`, `h${time.hour}`]
			if (time.minute <= 35) return [`half${time.minute}`, `h${nextHour(time.hour)}`]
			return [`to${60 - time.minute}`, `h${nextHour(time.hour)}`]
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
 *
 * Arabic reads the flip clock in formal Arabic, the hour first as the analog
 * clock does: the hour a feminine ordinal written with its case vowel, so it
 * leads on — السادسةَ عشرةَ — and the minutes counted in دقيقة, the number
 * agreeing with it: ودقيقة واحدة, ودقيقتان, وخمس دقائق, وإحدى عشرة دقيقة,
 * وخمس وأربعون دقيقة. On the hour it is تمامًا, and the 00 hour منتصف الليل.
 * The minutes are said exactly — وثلاثون دقيقة, never والنصف — since the flip
 * clock shows them to the minute.
 *
 * The twenties carry a sukun on their و — الْعِشْرُوْنَ — which no grammar
 * asks for: written plainly, Fatima says "al-ʿishrīn", and the mark is the one
 * of five spellings that kept the long u, picked by ear. The bar's words lose
 * it with the other marks.
 *
 * German reads it as German does, the hour with "Uhr" and then the minutes
 * as a number: "sechzehn Uhr fünf", "neun Uhr dreißig", "null Uhr
 * fünfzehn", one o'clock "ein Uhr". On the hour there are no minutes to say,
 * so "sechzehn Uhr" ends the time — and an hour that ends a time falls where
 * one that leads on does not. So German has its hours twice: `d`, recorded
 * inside "sechzehn Uhr zwanzig" and cut out as English's are, to lead on to
 * the minutes, and `u`, recorded whole, for the hour itself.
 *
 * Swedish reads the digits as they stand, the timetable's way, the hour's
 * leading zero dropped: "sexton noll fem", "nio trettio", "sexton tjugo".
 * On the hour it is everyday speech, "klockan sexton", and the 00 hour's
 * "midnatt" — so Swedish too has its hours twice, `d` cut out of "sexton
 * trettio" (a t to cut at, where "tjugo" opens on a hiss) and `u` whole.
 *
 * Spanish joins the minutes with "y" and says the hour as the face does, the
 * hours being feminine — "las dieciséis y cinco", "las nueve y treinta", "la
 * una y cuarenta", "las veintiuna y diez", the midnight hour "las cero y
 * quince" — and on the hour "las dieciséis horas", as 24-hour times are
 * announced, one o'clock "la una". Its hours twice too: `d`, recorded as "las
 * dieciséis," with a comma to lead on, and `u` whole.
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
	ar: {
		d0: 'مُنْتَصَفُ اللَّيْلِ',
		d1: 'الْوَاحِدَةُ',
		d2: 'الثَّانِيَةُ',
		d3: 'الثَّالِثَةُ',
		d4: 'الرَّابِعَةُ',
		d5: 'الْخَامِسَةُ',
		d6: 'السَّادِسَةُ',
		d7: 'السَّابِعَةُ',
		d8: 'الثَّامِنَةُ',
		d9: 'التَّاسِعَةُ',
		d10: 'الْعَاشِرَةُ',
		d11: 'الْحَادِيَةَ عَشْرَةَ',
		d12: 'الثَّانِيَةَ عَشْرَةَ',
		d13: 'الثَّالِثَةَ عَشْرَةَ',
		d14: 'الرَّابِعَةَ عَشْرَةَ',
		d15: 'الْخَامِسَةَ عَشْرَةَ',
		d16: 'السَّادِسَةَ عَشْرَةَ',
		d17: 'السَّابِعَةَ عَشْرَةَ',
		d18: 'الثَّامِنَةَ عَشْرَةَ',
		d19: 'التَّاسِعَةَ عَشْرَةَ',
		d20: 'الْعِشْرُوْنَ',
		d21: 'الْحَادِيَةُ وَالْعِشْرُوْنَ',
		d22: 'الثَّانِيَةُ وَالْعِشْرُوْنَ',
		d23: 'الثَّالِثَةُ وَالْعِشْرُوْنَ',
		n0: 'تَمَامًا',
		n1: 'وَدَقِيقَةٌ وَاحِدَةْ',
		n2: 'وَدَقِيقَتَانْ',
		n3: 'وَثَلَاثُ دَقَائِقْ',
		n4: 'وَأَرْبَعُ دَقَائِقْ',
		n5: 'وَخَمْسُ دَقَائِقْ',
		n6: 'وَسِتُّ دَقَائِقْ',
		n7: 'وَسَبْعُ دَقَائِقْ',
		n8: 'وَثَمَانِي دَقَائِقْ',
		n9: 'وَتِسْعُ دَقَائِقْ',
		n10: 'وَعَشْرُ دَقَائِقْ',
		n11: 'وَإِحْدَى عَشْرَةَ دَقِيقَةْ',
		n12: 'وَاثْنَتَا عَشْرَةَ دَقِيقَةْ',
		n13: 'وَثَلَاثَ عَشْرَةَ دَقِيقَةْ',
		n14: 'وَأَرْبَعَ عَشْرَةَ دَقِيقَةْ',
		n15: 'وَخَمْسَ عَشْرَةَ دَقِيقَةْ',
		n16: 'وَسِتَّ عَشْرَةَ دَقِيقَةْ',
		n17: 'وَسَبْعَ عَشْرَةَ دَقِيقَةْ',
		n18: 'وَثَمَانِيَ عَشْرَةَ دَقِيقَةْ',
		n19: 'وَتِسْعَ عَشْرَةَ دَقِيقَةْ',
		n20: 'وَعِشْرُونَ دَقِيقَةْ',
		n21: 'وَإِحْدَى وَعِشْرُونَ دَقِيقَةْ',
		n22: 'وَاثْنَتَانِ وَعِشْرُونَ دَقِيقَةْ',
		n23: 'وَثَلَاثٌ وَعِشْرُونَ دَقِيقَةْ',
		n24: 'وَأَرْبَعٌ وَعِشْرُونَ دَقِيقَةْ',
		n25: 'وَخَمْسٌ وَعِشْرُونَ دَقِيقَةْ',
		n26: 'وَسِتٌّ وَعِشْرُونَ دَقِيقَةْ',
		n27: 'وَسَبْعٌ وَعِشْرُونَ دَقِيقَةْ',
		n28: 'وَثَمَانٍ وَعِشْرُونَ دَقِيقَةْ',
		n29: 'وَتِسْعٌ وَعِشْرُونَ دَقِيقَةْ',
		n30: 'وَثَلَاثُونَ دَقِيقَةْ',
		n31: 'وَإِحْدَى وَثَلَاثُونَ دَقِيقَةْ',
		n32: 'وَاثْنَتَانِ وَثَلَاثُونَ دَقِيقَةْ',
		n33: 'وَثَلَاثٌ وَثَلَاثُونَ دَقِيقَةْ',
		n34: 'وَأَرْبَعٌ وَثَلَاثُونَ دَقِيقَةْ',
		n35: 'وَخَمْسٌ وَثَلَاثُونَ دَقِيقَةْ',
		n36: 'وَسِتٌّ وَثَلَاثُونَ دَقِيقَةْ',
		n37: 'وَسَبْعٌ وَثَلَاثُونَ دَقِيقَةْ',
		n38: 'وَثَمَانٍ وَثَلَاثُونَ دَقِيقَةْ',
		n39: 'وَتِسْعٌ وَثَلَاثُونَ دَقِيقَةْ',
		n40: 'وَأَرْبَعُونَ دَقِيقَةْ',
		n41: 'وَإِحْدَى وَأَرْبَعُونَ دَقِيقَةْ',
		n42: 'وَاثْنَتَانِ وَأَرْبَعُونَ دَقِيقَةْ',
		n43: 'وَثَلَاثٌ وَأَرْبَعُونَ دَقِيقَةْ',
		n44: 'وَأَرْبَعٌ وَأَرْبَعُونَ دَقِيقَةْ',
		n45: 'وَخَمْسٌ وَأَرْبَعُونَ دَقِيقَةْ',
		n46: 'وَسِتٌّ وَأَرْبَعُونَ دَقِيقَةْ',
		n47: 'وَسَبْعٌ وَأَرْبَعُونَ دَقِيقَةْ',
		n48: 'وَثَمَانٍ وَأَرْبَعُونَ دَقِيقَةْ',
		n49: 'وَتِسْعٌ وَأَرْبَعُونَ دَقِيقَةْ',
		n50: 'وَخَمْسُونَ دَقِيقَةْ',
		n51: 'وَإِحْدَى وَخَمْسُونَ دَقِيقَةْ',
		n52: 'وَاثْنَتَانِ وَخَمْسُونَ دَقِيقَةْ',
		n53: 'وَثَلَاثٌ وَخَمْسُونَ دَقِيقَةْ',
		n54: 'وَأَرْبَعٌ وَخَمْسُونَ دَقِيقَةْ',
		n55: 'وَخَمْسٌ وَخَمْسُونَ دَقِيقَةْ',
		n56: 'وَسِتٌّ وَخَمْسُونَ دَقِيقَةْ',
		n57: 'وَسَبْعٌ وَخَمْسُونَ دَقِيقَةْ',
		n58: 'وَثَمَانٍ وَخَمْسُونَ دَقِيقَةْ',
		n59: 'وَتِسْعٌ وَخَمْسُونَ دَقِيقَةْ',
	},
	de: {
		d0: 'null Uhr',
		d1: 'ein Uhr',
		d2: 'zwei Uhr',
		d3: 'drei Uhr',
		d4: 'vier Uhr',
		d5: 'fünf Uhr',
		d6: 'sechs Uhr',
		d7: 'sieben Uhr',
		d8: 'acht Uhr',
		d9: 'neun Uhr',
		d10: 'zehn Uhr',
		d11: 'elf Uhr',
		d12: 'zwölf Uhr',
		d13: 'dreizehn Uhr',
		d14: 'vierzehn Uhr',
		d15: 'fünfzehn Uhr',
		d16: 'sechzehn Uhr',
		d17: 'siebzehn Uhr',
		d18: 'achtzehn Uhr',
		d19: 'neunzehn Uhr',
		d20: 'zwanzig Uhr',
		d21: 'einundzwanzig Uhr',
		d22: 'zweiundzwanzig Uhr',
		d23: 'dreiundzwanzig Uhr',
		u0: 'null Uhr',
		u1: 'ein Uhr',
		u2: 'zwei Uhr',
		u3: 'drei Uhr',
		u4: 'vier Uhr',
		u5: 'fünf Uhr',
		u6: 'sechs Uhr',
		u7: 'sieben Uhr',
		u8: 'acht Uhr',
		u9: 'neun Uhr',
		u10: 'zehn Uhr',
		u11: 'elf Uhr',
		u12: 'zwölf Uhr',
		u13: 'dreizehn Uhr',
		u14: 'vierzehn Uhr',
		u15: 'fünfzehn Uhr',
		u16: 'sechzehn Uhr',
		u17: 'siebzehn Uhr',
		u18: 'achtzehn Uhr',
		u19: 'neunzehn Uhr',
		u20: 'zwanzig Uhr',
		u21: 'einundzwanzig Uhr',
		u22: 'zweiundzwanzig Uhr',
		u23: 'dreiundzwanzig Uhr',
		n1: 'eins',
		n2: 'zwei',
		n3: 'drei',
		n4: 'vier',
		n5: 'fünf',
		n6: 'sechs',
		n7: 'sieben',
		n8: 'acht',
		n9: 'neun',
		n10: 'zehn',
		n11: 'elf',
		n12: 'zwölf',
		n13: 'dreizehn',
		n14: 'vierzehn',
		n15: 'fünfzehn',
		n16: 'sechzehn',
		n17: 'siebzehn',
		n18: 'achtzehn',
		n19: 'neunzehn',
		n20: 'zwanzig',
		n21: 'einundzwanzig',
		n22: 'zweiundzwanzig',
		n23: 'dreiundzwanzig',
		n24: 'vierundzwanzig',
		n25: 'fünfundzwanzig',
		n26: 'sechsundzwanzig',
		n27: 'siebenundzwanzig',
		n28: 'achtundzwanzig',
		n29: 'neunundzwanzig',
		n30: 'dreißig',
		n31: 'einunddreißig',
		n32: 'zweiunddreißig',
		n33: 'dreiunddreißig',
		n34: 'vierunddreißig',
		n35: 'fünfunddreißig',
		n36: 'sechsunddreißig',
		n37: 'siebenunddreißig',
		n38: 'achtunddreißig',
		n39: 'neununddreißig',
		n40: 'vierzig',
		n41: 'einundvierzig',
		n42: 'zweiundvierzig',
		n43: 'dreiundvierzig',
		n44: 'vierundvierzig',
		n45: 'fünfundvierzig',
		n46: 'sechsundvierzig',
		n47: 'siebenundvierzig',
		n48: 'achtundvierzig',
		n49: 'neunundvierzig',
		n50: 'fünfzig',
		n51: 'einundfünfzig',
		n52: 'zweiundfünfzig',
		n53: 'dreiundfünfzig',
		n54: 'vierundfünfzig',
		n55: 'fünfundfünfzig',
		n56: 'sechsundfünfzig',
		n57: 'siebenundfünfzig',
		n58: 'achtundfünfzig',
		n59: 'neunundfünfzig',
	},
	sv: {
		d0: 'noll',
		d1: 'ett',
		d2: 'två',
		d3: 'tre',
		d4: 'fyra',
		d5: 'fem',
		d6: 'sex',
		d7: 'sju',
		d8: 'åtta',
		d9: 'nio',
		d10: 'tio',
		d11: 'elva',
		d12: 'tolv',
		d13: 'tretton',
		d14: 'fjorton',
		d15: 'femton',
		d16: 'sexton',
		d17: 'sjutton',
		d18: 'arton',
		d19: 'nitton',
		d20: 'tjugo',
		d21: 'tjugoett',
		d22: 'tjugotvå',
		d23: 'tjugotre',
		u0: 'midnatt',
		u1: 'klockan ett',
		u2: 'klockan två',
		u3: 'klockan tre',
		u4: 'klockan fyra',
		u5: 'klockan fem',
		u6: 'klockan sex',
		u7: 'klockan sju',
		u8: 'klockan åtta',
		u9: 'klockan nio',
		u10: 'klockan tio',
		u11: 'klockan elva',
		u12: 'klockan tolv',
		u13: 'klockan tretton',
		u14: 'klockan fjorton',
		u15: 'klockan femton',
		u16: 'klockan sexton',
		u17: 'klockan sjutton',
		u18: 'klockan arton',
		u19: 'klockan nitton',
		u20: 'klockan tjugo',
		u21: 'klockan tjugoett',
		u22: 'klockan tjugotvå',
		u23: 'klockan tjugotre',
		n1: 'noll ett',
		n2: 'noll två',
		n3: 'noll tre',
		n4: 'noll fyra',
		n5: 'noll fem',
		n6: 'noll sex',
		n7: 'noll sju',
		n8: 'noll åtta',
		n9: 'noll nio',
		n10: 'tio',
		n11: 'elva',
		n12: 'tolv',
		n13: 'tretton',
		n14: 'fjorton',
		n15: 'femton',
		n16: 'sexton',
		n17: 'sjutton',
		n18: 'arton',
		n19: 'nitton',
		n20: 'tjugo',
		n21: 'tjugoett',
		n22: 'tjugotvå',
		n23: 'tjugotre',
		n24: 'tjugofyra',
		n25: 'tjugofem',
		n26: 'tjugosex',
		n27: 'tjugosju',
		n28: 'tjugoåtta',
		n29: 'tjugonio',
		n30: 'trettio',
		n31: 'trettioett',
		n32: 'trettiotvå',
		n33: 'trettiotre',
		n34: 'trettiofyra',
		n35: 'trettiofem',
		n36: 'trettiosex',
		n37: 'trettiosju',
		n38: 'trettioåtta',
		n39: 'trettionio',
		n40: 'fyrtio',
		n41: 'fyrtioett',
		n42: 'fyrtiotvå',
		n43: 'fyrtiotre',
		n44: 'fyrtiofyra',
		n45: 'fyrtiofem',
		n46: 'fyrtiosex',
		n47: 'fyrtiosju',
		n48: 'fyrtioåtta',
		n49: 'fyrtionio',
		n50: 'femtio',
		n51: 'femtioett',
		n52: 'femtiotvå',
		n53: 'femtiotre',
		n54: 'femtiofyra',
		n55: 'femtiofem',
		n56: 'femtiosex',
		n57: 'femtiosju',
		n58: 'femtioåtta',
		n59: 'femtionio',
	},
	es: {
		d0: 'las cero',
		d1: 'la una',
		d2: 'las dos',
		d3: 'las tres',
		d4: 'las cuatro',
		d5: 'las cinco',
		d6: 'las seis',
		d7: 'las siete',
		d8: 'las ocho',
		d9: 'las nueve',
		d10: 'las diez',
		d11: 'las once',
		d12: 'las doce',
		d13: 'las trece',
		d14: 'las catorce',
		d15: 'las quince',
		d16: 'las dieciséis',
		d17: 'las diecisiete',
		d18: 'las dieciocho',
		d19: 'las diecinueve',
		d20: 'las veinte',
		d21: 'las veintiuna',
		d22: 'las veintidós',
		d23: 'las veintitrés',
		u0: 'las cero horas',
		u1: 'la una',
		u2: 'las dos horas',
		u3: 'las tres horas',
		u4: 'las cuatro horas',
		u5: 'las cinco horas',
		u6: 'las seis horas',
		u7: 'las siete horas',
		u8: 'las ocho horas',
		u9: 'las nueve horas',
		u10: 'las diez horas',
		u11: 'las once horas',
		u12: 'las doce horas',
		u13: 'las trece horas',
		u14: 'las catorce horas',
		u15: 'las quince horas',
		u16: 'las dieciséis horas',
		u17: 'las diecisiete horas',
		u18: 'las dieciocho horas',
		u19: 'las diecinueve horas',
		u20: 'las veinte horas',
		u21: 'las veintiuna horas',
		u22: 'las veintidós horas',
		u23: 'las veintitrés horas',
		n1: 'y uno',
		n2: 'y dos',
		n3: 'y tres',
		n4: 'y cuatro',
		n5: 'y cinco',
		n6: 'y seis',
		n7: 'y siete',
		n8: 'y ocho',
		n9: 'y nueve',
		n10: 'y diez',
		n11: 'y once',
		n12: 'y doce',
		n13: 'y trece',
		n14: 'y catorce',
		n15: 'y quince',
		n16: 'y dieciséis',
		n17: 'y diecisiete',
		n18: 'y dieciocho',
		n19: 'y diecinueve',
		n20: 'y veinte',
		n21: 'y veintiuno',
		n22: 'y veintidós',
		n23: 'y veintitrés',
		n24: 'y veinticuatro',
		n25: 'y veinticinco',
		n26: 'y veintiséis',
		n27: 'y veintisiete',
		n28: 'y veintiocho',
		n29: 'y veintinueve',
		n30: 'y treinta',
		n31: 'y treinta y uno',
		n32: 'y treinta y dos',
		n33: 'y treinta y tres',
		n34: 'y treinta y cuatro',
		n35: 'y treinta y cinco',
		n36: 'y treinta y seis',
		n37: 'y treinta y siete',
		n38: 'y treinta y ocho',
		n39: 'y treinta y nueve',
		n40: 'y cuarenta',
		n41: 'y cuarenta y uno',
		n42: 'y cuarenta y dos',
		n43: 'y cuarenta y tres',
		n44: 'y cuarenta y cuatro',
		n45: 'y cuarenta y cinco',
		n46: 'y cuarenta y seis',
		n47: 'y cuarenta y siete',
		n48: 'y cuarenta y ocho',
		n49: 'y cuarenta y nueve',
		n50: 'y cincuenta',
		n51: 'y cincuenta y uno',
		n52: 'y cincuenta y dos',
		n53: 'y cincuenta y tres',
		n54: 'y cincuenta y cuatro',
		n55: 'y cincuenta y cinco',
		n56: 'y cincuenta y seis',
		n57: 'y cincuenta y siete',
		n58: 'y cincuenta y ocho',
		n59: 'y cincuenta y nueve',
	},
}

// the clips a digital time is said with: the hour, then the minutes — or
// none, in a language the digital clock is not read in yet. German, Swedish
// and Spanish say no minutes on the hour, and the hour then ends the time
// (see above)
export function digitalClips(lang: SoundLanguage, time: DigitalTime): string[] {
	if (!DIGITAL_CLIPS[lang]) return []
	if ((lang === 'de' || lang === 'sv' || lang === 'es') && time.minutes === 0) return [`u${time.hours}`]
	return [`d${time.hours}`, `n${time.minutes}`]
}

// the vowel marks the Arabic clips carry to be read right, which the display
// leaves out as the analog clock's words do — all but the ًا of تمامًا
const HARAKAT = /[\u064C-\u0652\u0670]/g

// the same, as words, or null where there are none yet
export function digitalWords(lang: SoundLanguage, time: DigitalTime): string | null {
	const clips = DIGITAL_CLIPS[lang]
	if (!clips) return null
	const words = digitalClips(lang, time).map(code => clips[code]).join(' ')
	return lang === 'ar' ? words.replace(HARAKAT, '') : words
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
