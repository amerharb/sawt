import { Country } from './Country'

export const uz: Country = {
	code: 'uz',
	name: {
		en: 'Uzbekistan',
		ar: 'أوزبكستان',
		de: 'Usbekistan',
		el: 'Ουζμπεκιστάν',
		sv: 'Uzbekistan',
		th: 'อุซเบกิสถาน',
		tr: 'Özbekistan',
		zh: '乌兹别克斯坦',
	},
	flag: '🇺🇿',
	nativeLanguage: 'uz',
	anthem: {
		nativeName: "O'zbekiston Respublikasining Davlat Madhiyasi",
		name: {
			en: 'State Anthem of the Republic of Uzbekistan',
		},
		// Abdulla Oripov's words of 1992, the two verses with the chorus after
		// each, from the English Wikipedia's Latin-script text (see
		// fetch-lyrics.py), its repeat marks dropped.
		//
		// The music and the words are carried on Uzbek law, as Kazakhstan's and
		// Russia's are on theirs. Law 768-XII of 10 December 1992 makes the
		// anthem a symbol of the state's sovereignty (article 2) and approves
		// its words and music, and article 8 of the copyright law leaves
		// official state symbols outside copyright. That holds in Uzbekistan.
		// Where the term is life plus seventy the anthem is a song like any
		// other: Mutal Burhonov, who wrote the music for the Uzbek SSR's anthem
		// of 1947, died in 2002, so it is protected there until the end of 2072,
		// and Oripov died in 2016, so his words are until 2086; both are carried
		// there by choice, as since 0.60.0.
		//
		// Article 3 lists the occasions it is played, and article 4 says it "may
		// be performed during national holidays and solemn events, with due
		// respect", without making them the only ones; article 5 allows it from
		// a recording and lets an instrumental play the verse and chorus once;
		// article 6 wants it played exactly as approved; article 13 asks
		// everyone to honour it. Nothing limits its use in other works. The app
		// plays the anthem itself, so none of these is read as a block — the
		// reading Russia's law had.
		lyrics: ['uz'],
		/*
		 * The United States Navy Band's own recording of 2003, public domain;
		 * Commons carries it as "National anthem of Uzbekistan.wav". F major at
		 * about 86: an opening fanfare, then the verse and chorus twice, the
		 * second time to the final ending, 145 s — the whole recording, kept
		 * over a 75 s cut of one pass, by choice. Mixed down to mono, the
		 * near-silence at both ends trimmed with a short fade; the mono sum
		 * peaks at −2.6 dB.
		 *
		 * The intro is the fanfare and its echo, fading until the pickup at
		 * 4.27 s; it ends at 4.22 s, just before it — 4.30 s in the band's file,
		 * picked by ear from 3.40, 3.55, 3.65, 3.70, 3.75, 4.00 and 4.30.
		 *
		 * No 🎤 or 👥: the government's recordings on Commons — a choir, a solo
		 * singer, the Armed Forces band and a chamber orchestra, from gov.uz —
		 * are tagged only with the exemption that covers the anthem as a state
		 * symbol, not their performers or the recordings, as Bulgaria's and
		 * Kazakhstan's choirs were.
		 */
		instrument: {
			hash: '92f3de912924',
			intro: 4.22,
			introType: 'fanfare',
		},
		score: {
			/*
			 * F major, 101.5 beats: the pickup, the verse and chorus once and the
			 * second ending, in 4/4, read from the engraving on Commons
			 * ("Uzbek Anthem Music Sheet.InstrumentalSimple.svg", PD-UZ-exempt;
			 * see midi/README.md) and transposed down a whole tone from its G.
			 * The triplet in bar 1 is written as thirds of a beat, and ties as
			 * one note, so two lines are a bar and a half and a bar less a half.
			 *
			 * **F major is measured from the recording**: aligned against the
			 * band in all twelve keys and at four tempos, a whole tone down fits
			 * at 0.58 where no other key comes over 0.45.
			 *
			 * No intro: the sheet opens on the pickup, and the band's fanfare is
			 * not in it.
			 *
			 * Tempo 86, the band's own pace, chosen by ear from 80, 86 and 92;
			 * the sheet prints none.
			 */
			tempo: 86,
			key: 'F major',
			hash: 'd225a0801498',
		},
		composed: '1947',
		adopted: '1992-12-10',
	},
}
