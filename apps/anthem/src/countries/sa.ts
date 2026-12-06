import { Country } from './Country'

export const sa: Country = {
	code: 'sa',
	name: {
		en: 'Saudi Arabia',
		ar: 'السعودية',
		de: 'Saudi-Arabien',
		el: 'Σαουδική Αραβία',
		sv: 'Saudiarabien',
		th: 'ซาอุดีอาระเบีย',
		tr: 'Suudi Arabistan',
		zh: '沙特阿拉伯',
	},
	flag: '🇸🇦',
	nativeLanguage: 'ar',
	anthem: {
		nativeName: 'عاش المليك',
		name: {
			en: 'Long Live the King',
		},
		// Khafaji's words of 1984, one stanza, from the English Wikipedia's
		// vowelled Arabic (see fetch-lyrics.py).
		//
		// Carried as a choice, not on a public-domain claim: since 0.60.0 the
		// app treats national anthems as free to play, as the anthem sites that
		// carry this one do. Abdul Rahman al-Khatib composed the music in 1947
		// and died in 2013, and Ibrahim Khafaji wrote the words and died in 2017,
		// so under Saudi Arabia's life plus fifty, kept by the copyright law in
		// force since August 2026, the music is in term until the end of 2063
		// and the words until 2067. Tariq Abdul-Hakim renewed the music and
		// Siraj Omar arranged it.
		lyrics: ['ar'],
		/*
		 * The United States Navy Band's own recording, public domain, the MP3
		 * from the band's site; nationalanthems.info carries the same recording.
		 * The anthem once, its first strain twice, at about 82, in F major.
		 * Mixed down to mono, the near-silence at both ends trimmed with a short
		 * fade; the mono sum peaks at −1.8 dB, so nothing clips.
		 *
		 * No intro: the band starts on the first note.
		 *
		 * No 🎤 or 👥: nothing sung on Commons.
		 */
		instrument: {
			hash: 'eda49d9ebbaf',
			intro: 0,
		},
		score: {
			/*
			 * F major, 63 beats: 4/4, a 4-bar first strain sung twice and an
			 * 8-bar second strain, the closing rest dropped. Read from the
			 * "orchestra basic line" written out at Radio Riyadh by Tarek Ali, on
			 * nationalanthems.info (CC BY 4.0, credited in the README), marked
			 * Andante with no number, its first strain between repeat signs.
			 *
			 * **F major is measured from the recording**: aligned by time-warping
			 * a rendering of the sheet against the band in all twelve keys, its
			 * own key costs 0.372 where no other comes under 0.50, the band
			 * plays the sheet's form from its first note to its last, and the
			 * held notes measure F from their fundamentals.
			 *
			 * Tempo 82, the band's own pace, chosen by ear from 76, 82 and 88: 64
			 * beats in 47 s, 84 to 85 through the first strain and 78 to 80
			 * through the second.
			 */
			tempo: 82,
			key: 'F major',
			hash: '08ba9436b59d',
		},
		// Al-Khatib, an Egyptian, wrote the tune in 1947. It was the anthem
		// without words from 1950, and with Khafaji's words from 29 June 1984.
		composed: '1947',
		adopted: '1950',
	},
}
