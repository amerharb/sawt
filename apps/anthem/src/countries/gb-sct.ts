import { Country } from './Country'

export const gbSct: Country = {
	code: 'gb-sct',
	name: {
		en: 'Scotland',
		ar: 'اسكتلندا',
		de: 'Schottland',
		el: 'Σκωτία',
		sv: 'Skottland',
		th: 'สกอตแลนด์',
		tr: 'İskoçya',
		zh: '苏格兰',
	},
	// a country of the United Kingdom, not a sovereign state: its flag is the
	// subdivision emoji (a tag sequence), not a regional-indicator pair
	flag: '🏴󠁧󠁢󠁳󠁣󠁴󠁿',
	nativeLanguage: 'en',
	anthem: {
		nativeName: 'Flower of Scotland',
		name: {},
		// Not a national anthem in law: Scotland has none of its own, and the
		// United Kingdom's "God Save the King" (gb) is the official one. "Flower
		// of Scotland" is Roy Williamson's song for the Corries, written in
		// 1965–67, and has been sung as Scotland's anthem at sporting events
		// since 1974. Williamson died in 1990, so under the UK's term of life
		// plus seventy its words and music are protected until the end of 2060,
		// and its rights are still held and licensed. It is carried by choice,
		// stretching 0.60.0's rule for national anthems to an unofficial one, as
		// nationalanthems.info carries it.
		//
		// No words: Wikipedia does not print them, being in term, so the lyrics
		// tool has no source; nationalanthems.info prints them in English, Scots
		// and Gaelic.
		/*
		 * Keith Terrett's rendering from nationalanthems.info (CC BY 4.0,
		 * credited in the README), made with Sibelius rather than played — as
		 * Palestine's 🎺 is — the one free recording. F major at about 100: an
		 * introduction quoting the tune's last three bars, two verses, and the
		 * last line once more to close. Mixed down to mono, the near-silence at
		 * both ends trimmed with a short fade; the mono sum peaks at −1.9 dB.
		 *
		 * The intro ends at 6.01 s, just before "O" — 7.02 s in the site's
		 * file, picked by ear from 6.85, 6.95 and 7.02. There is no silence to
		 * cut in: the accompaniment carries on into the verse.
		 *
		 * No 🎤 or 👥: the Royal Scots Dragoon Guards' recording on Commons is a
		 * copy of a YouTube album track under a licence its uploader could not
		 * give, and the Internet Archive's one recording is a 29 s street take
		 * under a non-commercial licence. No free recording with bagpipes was
		 * found.
		 */
		instrument: {
			hash: 'e9166c9fe575',
			intro: 6.01,
			introType: 'fanfare',
		},
		score: {
			/*
			 * F major, 51 beats: one verse in 6/8, "O Flower of Scotland" to the
			 * fourth ending's held note, read from the sheet on nationalanthems.info
			 * (CC BY 4.0, credited in the README) and transposed down a whole tone
			 * from its G. Ties are written as one note, so a line is a bar or two.
			 *
			 * **F major is measured from the recording**: aligned against the
			 * rendering in all twelve keys, a whole tone down fits at 0.54 where
			 * no other key comes over 0.44, and its opening and closing notes are
			 * F from their fundamentals.
			 *
			 * The intro is the tune's last three bars, as the rendering's own
			 * introduction is.
			 *
			 * Tempo 100, the rendering's own pace, chosen by ear from 90, 100 and
			 * 108; the sheet prints none.
			 */
			tempo: 100,
			key: 'F major',
			hash: '1f71c3a28b4d',
			introType: 'fanfare',
		},
		composed: '1967',
	},
}
