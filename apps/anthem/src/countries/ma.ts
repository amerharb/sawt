import { Country } from './Country'

export const ma: Country = {
	code: 'ma',
	name: {
		en: 'Morocco',
		ar: 'المغرب',
		de: 'Marokko',
		el: 'Μαρόκο',
		sv: 'Marocko',
		th: 'โมร็อกโก',
		tr: 'Fas',
		zh: '摩洛哥',
	},
	flag: '🇲🇦',
	nativeLanguage: 'ar',
	anthem: {
		nativeName: 'النشيد الشريف',
		name: {
			en: 'Cherifian Anthem',
		},
		// Ali Squalli Houssaini's words of 1970, all twenty lines, from the
		// English Wikipedia's vowelled Arabic (see fetch-lyrics.py), checked
		// against the official text in the annex to Dahir 1-05-99 of 2005. They
		// match line for line but one: the annex has "ذكر كل لسان" where
		// Wikipedia has "ذِكْرَىٰ", so the file was corrected by hand to the
		// official word, vowelled "ذِكْرُ".
		//
		// Carried as a choice, not on a public-domain claim: since 0.60.0 the
		// app treats national anthems as free to play. Léo Morgan composed the
		// music and died in 1984, and Squalli Houssaini wrote the words and died
		// in 2018, so under Morocco's life plus seventy the music is in term
		// until the end of 2054 and the words until 2088. The dahir, in the
		// Bulletin officiel no. 5378 of 15 December 2005, fixes the words and the
		// score in its annex and repeals the dahir of 1915; it sets no limit on
		// the anthem's use and no penalty.
		lyrics: ['ar'],
		/*
		 * The United States Navy Band's own recording, public domain, the MP3
		 * from the band's site; nationalanthems.info and Commons carry the same
		 * recording. The anthem once, at about 67, in F minor. Mixed down to
		 * mono, the near-silence at both ends trimmed with a short fade; the
		 * mono sum peaks at −6.7 dB, so nothing clips.
		 *
		 * No intro: the band starts on the first sung note.
		 *
		 * No 🎤 or 👥: nothing sung on Commons.
		 */
		instrument: {
			hash: 'dfaf8408e71e',
			intro: 0,
		},
		score: {
			/*
			 * F minor, 65 beats: 33 bars of 2/4, the anthem once, ending on a
			 * single beat of F as the official score does. The top voice of the
			 * `trumpet(s)` track of Commons' `Morocco.mid` (see midi/README.md),
			 * which the high strings double note for note, checked against the
			 * official score printed with Dahir 1-05-99 of 2005, which opens the
			 * same way in the piccolo and the first cornet.
			 *
			 * **F minor is measured from the recording**: aligned by time-warping
			 * a rendering against the band in all twelve keys, the file's own key
			 * costs 0.303 where no other comes under 0.41, and eight of ten held
			 * notes measure their own note from their fundamentals; the other
			 * two read the F of the chord beneath.
			 *
			 * Tempo 72, the official score's marking, chosen by ear over the
			 * band's own 67, which it holds steady from first bar to last.
			 */
			tempo: 72,
			key: 'F minor',
			hash: '8ba26a413047',
		},
		// Morgan, a French officer who led the music of the Royal Guard, wrote
		// the tune under the protectorate, in 1952 as far as is known; it
		// became the anthem at independence in 1956, and the words were added
		// in 1970.
		composed: '1952',
		adopted: '1956',
	},
}
