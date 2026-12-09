import { Country } from './Country'

export const qa: Country = {
	code: 'qa',
	name: {
		en: 'Qatar',
		ar: 'قطر',
		de: 'Katar',
		el: 'Κατάρ',
		sv: 'Qatar',
		th: 'กาตาร์',
		tr: 'Katar',
		zh: '卡塔尔',
	},
	flag: '🇶🇦',
	nativeLanguage: 'ar',
	anthem: {
		nativeName: 'السلام الأميري',
		name: {
			en: 'Peace to the Emir',
		},
		// The chorus, the two verses and the chorus again, from the English
		// Wikipedia's vowelled Arabic (see fetch-lyrics.py), which prints the
		// chorus once and only its label after the verses.
		//
		// Carried as a choice, not on a public-domain claim: since 0.60.0 the
		// app treats national anthems as free to play, as the anthem sites that
		// carry this one do. Abdulaziz Nasser al-Obaidan composed the music and
		// died in 2016, so under Qatar's life plus fifty it is in term until the
		// end of 2066; Sheikh Mubarak bin Saif Al Thani, who wrote the words, is
		// living. Qatar's copyright law (7 of 2002, article 4) frees laws and
		// official documents, not the anthem.
		lyrics: ['ar'],
		/*
		 * The United States Navy Band's own recording, public domain, the MP3
		 * from the band's site; nationalanthems.info carries the same recording.
		 * The whole anthem once at about 97, easing to 93 in its last part.
		 * Mixed down to mono, the tail trimmed with a short fade; the mono sum
		 * peaks at −2.3 dB, so nothing clips.
		 *
		 * The intro is the side drum's two bars, written on the sheet, cut at
		 * 2.51 s in the quiet before the band's first chord — chosen by ear over
		 * 5.93 and 6.20 s, which take the band's opening fanfare in with it.
		 *
		 * No 🎼: the only sheet found, on nationalanthems.info, is a 630-pixel
		 * scan with its staff lines four pixels apart. Its fanfare reads, but in
		 * the tune beams and slurs run into the noteheads, and the recording
		 * cannot settle them: the band plays the tune inside full harmony, a
		 * minor third above the sheet, in B♭. The two MIDI files on BitMidi are
		 * the anthem of 1954 to 1996. See midi/README.md. No 🎤 or 👥: nothing
		 * sung on Commons.
		 */
		instrument: {
			hash: 'e07d4064a078',
			intro: 2.51,
			introType: 'drum',
		},
		// Adopted on 7 December 1996, at the Gulf Cooperation Council's summit in
		// Doha, in place of the anthem of 1954.
		composed: '1996',
		adopted: '1996-12-07',
	},
}
