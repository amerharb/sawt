import { Country } from './Country'

export const jo: Country = {
	code: 'jo',
	name: {
		en: 'Jordan',
		ar: 'الأردن',
		de: 'Jordanien',
		el: 'Ιορδανία',
		sv: 'Jordanien',
		th: 'จอร์แดน',
		tr: 'Ürdün',
		zh: '约旦',
	},
	flag: '🇯🇴',
	nativeLanguage: 'ar',
	anthem: {
		nativeName: 'السلام الملكي الأردني',
		name: {
			en: 'Peace to the King of Jordan',
		},
		// The whole anthem: four stanzas, the chorus after the second, third
		// and fourth, written out each time. What is played, and what the band
		// plays, is the short form, the first stanza alone; the rest is kept
		// for special occasions. From the English Wikipedia's vowelled Arabic
		// (see fetch-lyrics.py), whose repeat marks around "عاش المليك" are
		// stripped, so the line is written once where it is sung twice.
		//
		// Carried as a choice, not on a public-domain claim: since 0.60.0 the
		// app treats national anthems as free to play. Abdul Munim al-Rifai
		// wrote the words and died in 1985, so under Jordan's life plus fifty
		// they are in term until the end of 2035; Abdul Qader al-Tanir's death
		// year was not found. No law limiting the anthem's use was found.
		lyrics: ['ar'],
		/*
		 * The United States Navy Band's own recording, public domain, the MP3
		 * from the band's site; nationalanthems.info carries the same recording.
		 * The short form once, at about 84 slowing to 76, and much broader
		 * through its last two bars. Mixed down to mono, the near-silence at
		 * both ends trimmed with a short fade; the mono sum peaks at −1.8 dB,
		 * so nothing clips.
		 *
		 * The intro is a side-drum roll, cut at 2.60 s in the quiet before the
		 * band's first chord, chosen by ear over 2.55 s.
		 *
		 * No 🎤 or 👥: nothing sung on Commons.
		 */
		instrument: {
			hash: 'd6a87fcdeabd',
			intro: 2.6,
			introType: 'drum',
		},
		score: {
			/*
			 * F major, 40 beats: ten bars of 4/4, the short form, "عاش المليك"
			 * twice and then its two lines. The `MELODY` track of BitMidi's
			 * World Atlas file (see midi/README.md), which BitMidi's second
			 * Jordan file matches note for note; the anthem is unchanged since
			 * 1946, so a 1991 file is right. Its last bar is a short F and a long
			 * one, as the band plays it.
			 *
			 * **F major is measured from the recording**: aligned by time-warping
			 * a rendering against the band in all twelve keys, the file's own key
			 * costs 0.379 where no other comes under 0.50, and the band plays it
			 * once, from its first chord to its last.
			 *
			 * Tempo 78, the band's own pace through its first eight bars, 77 on
			 * average, chosen by ear from 72, 78 and 84; there is no printed one.
			 */
			tempo: 78,
			key: 'F major',
			hash: '0fbc3533913e',
		},
		// Al-Rifai wrote the words and al-Tanir the music; it was adopted on
		// 25 May 1946, the day Transjordan became independent.
		composed: '1946',
		adopted: '1946-05-25',
	},
}
