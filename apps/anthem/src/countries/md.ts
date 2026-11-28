import { Country } from './Country'

export const md: Country = {
	code: 'md',
	name: {
		en: 'Moldova',
		ar: 'مولدوفا',
		de: 'Moldau',
		el: 'Μολδαβία',
		sv: 'Moldavien',
		th: 'มอลโดวา',
		tr: 'Moldova',
		zh: '摩尔多瓦',
	},
	flag: '🇲🇩',
	nativeLanguage: 'ro',
	anthem: {
		nativeName: 'Limba noastră',
		name: {
			en: 'Our Language',
		},
		// The five stanzas the law makes the anthem — 1, 2, 5, 8 and 12 of
		// Mateevici's twelve, Annex 1 of Law 571-XIII of 1995 — from the Romanian
		// article, in the law's words and î spelling; the article drops some of
		// the law's commas and lowercases every other line. Mateevici died in 1917
		// and Cristea in 1942. The law lists the occasions the anthem is played at
		// and asks that it be sung to the annexed text, but forbids no other use.
		lyrics: ['ro'],
		/*
		 * No intro: the band starts on the first note. United States Navy Band,
		 * public domain, from the band's own MP3 as archived from its site: the
		 * tune once, the first two strains at about 88 and the last at about 85,
		 * slowing into the final chord. Its two channels are nearly uncorrelated,
		 * so the mono mix is about 4 dB quieter than either; nothing cancels and
		 * nothing clips. Mixed down to mono, the near-silence at its end trimmed
		 * with a short fade.
		 *
		 * No 🎤 or 👥: the sung recording on Commons is a YouTube copy, its tags
		 * covering the composition and not the performance.
		 */
		instrument: {
			hash: '94d7a9ccc818',
			intro: 0,
		},
		score: {
			/*
			 * F major, 96 beats: 24 bars of 4/4, three strains of eight with the
			 * first coming back as the last, no pickup. Read from the sheet on
			 * nationalanthems.info (CC BY 4.0, credited in the README), a single
			 * line in F marked ♩ = 60. The law's own score, Annex 1, is on the
			 * presidency's site only as a thumbnail too small to read.
			 *
			 * **F major is measured from the recording**: the sheet's own key fits
			 * at 0.145 against 0.076 for any other, and the held notes agree from
			 * their fundamentals, B♭, A, F, D and C♯ where the sheet has them. The
			 * band follows the reading within 0.24 s bar by bar, fitting the first
			 * two strains at 88 and the last at 84.5 from 44.1 s.
			 *
			 * Tempo 88, the band's own pace, over the sheet's printed ♩ = 60, which
			 * would make 🎼 96 seconds against the band's 70; 76 is the third
			 * candidate.
			 */
			tempo: 88,
			key: 'F major',
			hash: '0f0ff6653604',
		},
		// Mateevici wrote the poem in 1917, the summer he died; Cristea's setting
		// is undated. Moldova sang Romania's anthem from 1991; Law 571-XIII of 22
		// July 1995 made "Limba noastră" the anthem, in force on its publication
		// on 17 August.
		composed: '1917',
		adopted: '1995-07-22',
	},
	beta: true,
}
