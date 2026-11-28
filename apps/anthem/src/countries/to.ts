import { Country } from './Country'

export const to: Country = {
	code: 'to',
	name: {
		en: 'Tonga',
		ar: 'تونغا',
		de: 'Tonga',
		el: 'Τόνγκα',
		sv: 'Tonga',
		th: 'ตองงา',
		tr: 'Tonga',
		zh: '汤加',
	},
	flag: '🇹🇴',
	nativeLanguage: 'to',
	anthem: {
		nativeName: 'Ko e fasi ʻo e tuʻi ʻo e ʻOtu Tonga',
		name: {
			en: 'Song of the King of the Tonga Islands',
		},
		// The one eight-line stanza that is the anthem, Schedule 1 of the National
		// Anthem of Tonga Act (Act 25 of 1973, Cap. 60), in the act's words and
		// punctuation as the 1988 revised edition prints them, its apostrophes
		// written ʻ; fetched from Wikisource's modern spelling and shaped by hand
		// (see fetch-lyrics.py). Prince ʻUelingatoni Ngū died in 1885. The act
		// sets the words, the music and the arrangement, allowing the key to
		// change, and says nothing of where or how the anthem may be used.
		lyrics: ['to'],
		/*
		 * No United States Navy Band recording: Tonga is not among the band's
		 * files, on Commons or as archived from its site. This is Keith
		 * Terrett's arrangement rendered from Sibelius (2022), from
		 * nationalanthems.info (CC BY 4.0, credited in the README): the tune once
		 * at ♩ = 74 in F, piano at the third phrase, slowing into the last chord.
		 * Mixed down to mono, the near-silence at both ends trimmed with a short
		 * fade.
		 *
		 * No intro: the render starts on the first note.
		 *
		 * No 🎤 or 👥. The choir recording on Commons, dated 1961 and tagged
		 * PD-Tonga, came by way of an internet radio capture of a 2006 Radio
		 * Tonga broadcast, so who holds the recording, and whether it is free in
		 * the United States, is not settled.
		 */
		instrument: {
			hash: '7ac1ca709d62',
			intro: 0,
		},
		score: {
			/*
			 * F major, 64 beats: 16 bars of 4/4, four phrases of four bars, no
			 * pickup. The melody channel of Tauʻolunga's MIDI on Commons, public
			 * domain (see midi/README.md), in G with the Tongan words as lyrics;
			 * note for note the act's own score, Schedule 1 in Tongan number
			 * notation and Schedules 2 and 3 on the staff, and the engraved sheet
			 * on Commons. Transposed down a whole tone.
			 *
			 * **F major is measured from the recording**: in the melody's register
			 * each phrase fits a tone below the act at 0.71–0.82 against 0.09 at
			 * best for any other key, and the held notes measure B♭, A, D and the
			 * final F from their fundamentals where the act has C, B, E and G. The
			 * render follows the reading at 73.5–74.5 phrase by phrase.
			 *
			 * Tempo 66, the act's printed ♩ = 66 for vocal use (Schedule 3), which
			 * the Commons MIDI keeps too; the render's pace, and the sheet on
			 * nationalanthems.info, are 74, and the act's parade-use score
			 * (Schedule 2) is marked ♩ = 84.
			 */
			tempo: 66,
			key: 'F major',
			hash: 'bf8f9e24183d',
		},
		// Ngū wrote the words and Schmitt, a German-born violinist in Auckland,
		// the music; it was first performed in 1874, possibly 1875, and may have
		// been in use before — no date of composition was found, so `composed` is
		// left out. Act 25 of 1973 confirmed it as the anthem, in force on 29
		// October 1974.
		adopted: '1874',
	},
	beta: true,
}
