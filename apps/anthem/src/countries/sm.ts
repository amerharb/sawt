import { Country } from './Country'

export const sm: Country = {
	code: 'sm',
	name: {
		en: 'San Marino',
		ar: 'سان مارينو',
		de: 'San Marino',
		el: 'Άγιος Μαρίνος',
		sv: 'San Marino',
		th: 'ซานมารีโน',
		tr: 'San Marino',
		zh: '圣马力诺',
	},
	flag: '🇸🇲',
	nativeLanguage: 'it',
	anthem: {
		nativeName: 'Inno Nazionale della Repubblica',
		name: {
			en: 'National Anthem of the Republic',
		},
		// No lyrics, and no 🎤 or 👥: the anthem has had no official words since
		// 1894. Carducci's verses, sung in schools, were never adopted. A
		// constitutional law of 26 September 2025 (n. 2) named the anthem among the
		// state's symbols, titled it "Terra di Libertà" and left its music and
		// words to an ordinary law. A bill for that law, before the Council in
		// 2026, would add a text revised from Carducci with a living co-author,
		// and set an official instrumental version. Neither restricts how the
		// anthem may be used. This file is the anthem as it stands: when that
		// law is passed, the recording and the melody follow its official
		// version, and its words are looked at again.
		/*
		 * nationalanthems.info's recording, CC BY 4.0, credited in the README;
		 * there is no United States Navy Band recording on Commons. It sounds
		 * rendered rather than played, and the page names no maker for it. One
		 * pass of the tune with its first strain repeated, at about 66, the last
		 * note held. Mixed down to mono, the near-silence at both ends trimmed
		 * with a short fade.
		 *
		 * No intro: the band starts on the first note.
		 */
		instrument: {
			hash: '83b3d2e656c4',
			intro: 0,
		},
		score: {
			/*
			 * A♭ major, 148 beats: 2/2, an 8-bar first strain sung twice and a
			 * 21-bar second strain, the whole anthem once. The `<score>` block in
			 * Italian Wikipedia's article, in G major with no tempo marking, its
			 * repeat written out. The second strain's F natural, a flat seventh
			 * from the chorale, comes out as G♭.
			 *
			 * **A♭ major is measured from the recording**: a semitone above the
			 * Wikipedia score fits at 0.426 against 0.102 for any other key, and
			 * the held notes measure E♭, C, A♭ and F from their fundamentals, the
			 * recording tuned about a fifth of a semitone sharp.
			 *
			 * Tempo 66, the band's own pace, from 60, 66 and 72; there is no
			 * printed one.
			 */
			tempo: 66,
			key: 'Ab major',
			hash: '5a836c784d55',
		},
		// Consolo arranged the anthem in 1894 from a chorale in a monastic
		// breviary. The Consiglio Principe e Sovrano adopted it on 11 September 1894,
		// and it was first played on 30 September, at the opening of the Palazzo
		// Pubblico.
		composed: '1894',
		adopted: '1894-09-11',
	},
}
