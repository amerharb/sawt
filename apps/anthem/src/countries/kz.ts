import { Country } from './Country'

export const kz: Country = {
	code: 'kz',
	name: {
		en: 'Kazakhstan',
		ar: 'كازاخستان',
		de: 'Kasachstan',
		el: 'Καζακστάν',
		sv: 'Kazakstan',
		th: 'คาซัคสถาน',
		tr: 'Kazakistan',
		zh: '哈萨克斯坦',
	},
	flag: '🇰🇿',
	nativeLanguage: 'kk',
	anthem: {
		nativeName: 'Менің Қазақстаным',
		name: {
			en: 'My Kazakhstan',
		},
		// The two verses with the chorus after each, as annex 3 of the
		// constitutional law on state symbols (258-III of 2007) prints them, from
		// the English Wikipedia's Cyrillic text (see fetch-lyrics.py). Kept as
		// fetched: the law has a comma after "дастаны", a full stop after "шықты
		// ғой" and "мықты ғой", and a hyphen before "Қазақстаным", where the
		// article has a dash, a comma, an exclamation mark and a dash.
		//
		// The words and the music are carried on Kazakh law, not on a dead
		// author, as Iran's are on Iranian law. The law makes the anthem a state
		// symbol (article 1) and sets out its music and words in annex 3, and
		// article 8 of the 1996 copyright law leaves state symbols and laws
		// outside copyright. That holds in Kazakhstan. It fails where the term is
		// life plus seventy and the anthem is a song like any other: Shämshi
		// Qaldayaqov died in 1992, so his music is protected there until the end
		// of 2062, and Jumeken Najimedenov died in 1983, so his words are until
		// the end of 2053; Nursultan Nazarbayev, who revised them in 2006, is
		// living.
		//
		// Article 8 of the same law lists the occasions where the anthem is
		// performed, without making them the only ones; article 9 allows it
		// shortened and from a recording, wants it played exactly as approved,
		// and forbids building other works of music or art on it. The app plays
		// it as it is, so none of these is read as a block.
		lyrics: ['kk'],
		/*
		 * The United States Navy Band's own recording, public domain, the MP3
		 * from the band's site; Commons and nationalanthems.info carry the same
		 * recording. Verse, chorus, verse, chorus, chorus, at about 106, the last
		 * chord held. Mixed down to mono, the near-silence at both ends trimmed
		 * with a short fade; the mono sum peaks at −0.5 dB, so nothing clips.
		 *
		 * No intro: the band starts on the pickup.
		 *
		 * No 🎤 or 👥: the sung recordings on Commons are the government's — the
		 * 2006 one by the State Symphony Orchestra and the opera house's choir,
		 * and the presidency's of 2012 — tagged with an exemption that covers the
		 * anthem as a state symbol, not the performers or the recording.
		 */
		instrument: {
			hash: 'a5ed512b0ba0',
			intro: 0,
		},
		score: {
			/*
			 * D minor, 66 beats: 2/4, an 18-bar verse and a 16-bar chorus, the
			 * anthem once, the opening rest and the closing one dropped. The sheet
			 * on nationalanthems.info (CC BY 4.0, credited in the README), in E
			 * minor marked Maestoso, Philip Schäfer's engraving, which Commons has
			 * too. Transposed down a whole tone.
			 *
			 * **D minor is measured from the recording**: aligned by time-warping
			 * a rendering of the sheet against the band in all twelve keys, a
			 * whole tone down costs 0.282 where no other key comes under 0.40, and
			 * the held notes measure A, B♭, C and D from their fundamentals where
			 * the reading has them, the band a little sharp. The law's own score
			 * (annex 3) is online only as a thumbnail too small to read.
			 *
			 * Tempo 106, the band's own pace, chosen by ear from 100, 106 and 112:
			 * 106 across the whole recording, 104 to 107.5 section by section.
			 * The sheet prints Maestoso and no number.
			 */
			tempo: 106,
			key: 'D minor',
			hash: '4d2da046a031',
		},
		// Qaldayaqov wrote the song in 1956 to Najimedenov's words. Nazarbayev's
		// revision of them made it the anthem on 7 January 2006, in place of the
		// Kazakh SSR's anthem, which had served with new words since 1992.
		composed: '1956',
		adopted: '2006-01-07',
	},
}
