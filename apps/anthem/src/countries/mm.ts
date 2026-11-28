import { Country } from './Country'

export const mm: Country = {
	code: 'mm',
	name: {
		en: 'Myanmar',
		ar: 'ميانمار',
		de: 'Myanmar',
		el: 'Μιανμάρ',
		sv: 'Myanmar',
		th: 'เมียนมา',
		tr: 'Myanmar',
		zh: '缅甸',
	},
	flag: '🇲🇲',
	nativeLanguage: 'my',
	anthem: {
		nativeName: 'ကမ္ဘာမကျေ',
		name: {
			en: 'Till the End of the World',
		},
		// The short form, the second half from "ကမ္ဘာမကျေ", which is what is
		// played abroad and what the band plays, from the English Wikipedia's
		// copy of the constitution's text (see fetch-lyrics.py). The whole
		// anthem adds a first half in Burmese style; section 439(a) of the 2008
		// constitution sets out both. The words are Saya Tin's 1930 song,
		// reworked by U Sein Mya Maung in 1947, whose death year was not found;
		// Myanmar's Copyright Law of 2019 does not protect the constitution or
		// legislation (section 16(c)), which is where the words are set out. The
		// National Anthem Law of 2010 forbids undignified or altered use, new
		// words to the tune and passing off a new song as the anthem, but does
		// not limit it to official occasions.
		lyrics: ['my'],
		/*
		 * The United States Navy Band's own recording of about 2003, public
		 * domain, from Commons, whose source is the band's MP3 as archived from
		 * its site; nationalanthems.info carries the same recording. The short
		 * form only: the first eight bars twice and the rest once, at about 141
		 * to 144, slowing into the three held notes at the end. Mixed down to
		 * mono, the near-silence at both ends trimmed with a short fade; the mono
		 * sum peaks at −2.4 dB, so nothing clips.
		 *
		 * No intro: the band starts on the first note.
		 *
		 * No 🎤 or 👥: nothing sung on Commons is the current anthem. The one
		 * old recording there is the 1930 "Do Bama" song it grew from, in a 1939
		 * film.
		 */
		instrument: {
			hash: 'dd2f2f4db640',
			intro: 0,
		},
		score: {
			/*
			 * F major, 80 beats: 40 bars of 2/4, no pickup, the first eight sung
			 * twice, the short form as the band plays it. Read from the voice
			 * line printed by the Embassy of Myanmar in Washington, in B♭ marked
			 * Moderato, public domain in the United States as published without
			 * a notice (Commons); the sheet on nationalanthems.info (CC BY 4.0,
			 * credited in the README), in A♭, agrees note for note. Transposed
			 * down a fourth.
			 *
			 * **F major is measured from the recording**: the line fits at
			 * 0.138–0.161 in each 16-beat section against 0.124 at best for any
			 * other key, and the held notes measure D, D, G, C, E and G from their
			 * fundamentals where the reading has them, with F in the bass under
			 * every tonic. The three held notes at the end, under fermatas in the
			 * sheet, are written at their plain length, 🎼 having one tempo.
			 *
			 * Tempo 140, the band's own pace: 140.5 fitted across the whole tune,
			 * 141 for its second half. The sheet prints Moderato and no number;
			 * 132 and 120 are the other candidates.
			 */
			tempo: 140,
			key: 'F major',
			hash: 'c56fe785b7de',
		},
		// Saya Tin wrote the "Do Bama" song for the Dobama Asiayone, first sung
		// in public on 20 July 1930. Reworked as the anthem, it was adopted by
		// the Constituent Assembly on 22 September 1947 and became official on
		// independence in 1948; "Burma" became "Myanmar" in its words in 1989.
		composed: '1930',
		adopted: '1947-09-22',
	},
	beta: true,
}
