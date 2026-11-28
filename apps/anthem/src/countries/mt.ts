import { Country } from './Country'

export const mt: Country = {
	code: 'mt',
	name: {
		en: 'Malta',
		ar: 'مالطا',
		de: 'Malta',
		el: 'Μάλτα',
		sv: 'Malta',
		th: 'มอลตา',
		tr: 'Malta',
		zh: '马耳他',
	},
	flag: '🇲🇹',
	nativeLanguage: 'mt',
	anthem: {
		nativeName: 'L-Innu Malti',
		name: {
			en: 'The Maltese Hymn',
		},
		// No words on file. Robert Samut's music is long out of copyright — he
		// died in 1934 — but Dun Karm Psaila's words are not: he died in 1961, and
		// Malta, like the rest of the EU, protects them for life plus seventy, to
		// the end of 2031. Commons tags the 1942 print {{PD-MaltaGov}}, a tag for
		// the government's own works, which does not settle a poet's. The
		// recording below is instrumental, so it carries none of them. The
		// constitution names the anthem in article 4, and since Act XXXIX of 2025
		// gives it a day, 27 December; nothing found limits how it is used.
		/*
		 * No intro: the band starts on the first note. The United States Navy
		 * Band's own recording, public domain, from Commons, whose source is the
		 * band's MP3 from its site; nationalanthems.info carries the same
		 * recording. The anthem once, its twelve bars: the first eight at about
		 * 65, the last four slowing from about 63 to 58 into a long final chord.
		 * Mixed down to mono, which peaks at −1.7 dB and does not clip, the
		 * near-silence at both ends trimmed with a short fade.
		 *
		 * No 🎤 or 👥: there is no sung recording on Commons, and any would carry
		 * Dun Karm's words. The government's orchestral recording there is a
		 * YouTube copy, and was not used.
		 */
		instrument: {
			hash: '5e0facf661d5',
			intro: 0,
		},
		score: {
			/*
			 * A♭ major, 48 beats: 12 bars of 4/4, no pickup, one stanza. The voice
			 * line of the 1942 print for voice and piano on Commons, public domain
			 * (see midi/README.md), in A; its opening bar, a piano chord under a
			 * fermata with the voice resting, is left out, as the band leaves it.
			 * Peter Gerloff's CC0 setting on Commons agrees on every pitch but holds
			 * the last notes of bars 4 and 8 longer; the band breathes where the
			 * print does.
			 *
			 * **A♭ major is measured from the recording**: a semitone below the
			 * print fits at 0.176 against 0.078 for any other key, and the held
			 * notes measure A♭, C, E♭, E♭, B♭, A♭, E♭, E♭, B♭ and A♭ from their
			 * fundamentals where the reading has them. The band follows the reading
			 * within 0.3 s through bar 10, then slows. Its last-note fermata is not
			 * written, 🎼 having one tempo.
			 *
			 * Tempo 65, the band's own pace in its first eight bars; the print gives
			 * no marking. 60 and 72 are the other candidates.
			 */
			tempo: 65,
			key: 'Ab major',
			hash: '7385903318ec',
		},
		// Samut wrote the tune in 1922, and Dun Karm set words to it for the
		// schools at the request of A. V. Laferla, the director of primary
		// schools; it was first heard in public at the Manoel Theatre on 27
		// December 1922. The government declared it the Maltese anthem on 22
		// February 1941, and the independence constitution of 1964 confirmed it.
		composed: '1922',
		adopted: '1941-02-22',
	},
	beta: true,
}
