import { Country } from './Country'

export const gt: Country = {
	code: 'gt',
	name: {
		en: 'Guatemala',
		ar: 'غواتيمالا',
		de: 'Guatemala',
		el: 'Γουατεμάλα',
		sv: 'Guatemala',
		th: 'กัวเตมาลา',
		tr: 'Guatemala',
		zh: '危地马拉',
	},
	flag: '🇬🇹',
	nativeLanguage: 'es',
	anthem: {
		nativeName: 'Himno Nacional de Guatemala',
		name: {
			en: 'National Anthem of Guatemala',
		},
		// No words on file. José Joaquín Palma's poem is long free — he died in
		// 1911 — but it is not what is sung. By a government agreement of 26 July
		// 1934, under Ubico, José María Bonilla Ruano rewrote it, about half its
		// lines, the first stanza's among them, and his text is the anthem now.
		// He died in 1957. Guatemala protects life plus 75 years, counted from the
		// January after the death, so his words are in copyright there until 2033,
		// and until 2028 where the term is life plus seventy. Palma's original
		// would be free, but carrying words the country does not sing would be
		// wrong in a different way. The recording and the melody sidestep it,
		// being instrumental.
		//
		// Decree 43-97 of 1997 makes the anthem obligatory at state ceremonies,
		// at solemn civic, military, cultural, educational and sporting events,
		// and in schools every Monday, and forbids singing shortened versions of
		// it. It limits the anthem to no occasion and forbids no other use; the
		// penal code (article 416) punishes insulting the national symbols.
		/*
		 * The United States Navy Band's own recording of the early 2000s, public
		 * domain, from Commons, whose source is the band's MP3 as archived from
		 * its site in 2004; nationalanthems.info carries the same recording. The
		 * twelve-bar introduction, then the stanza and the chorus once, at about
		 * 90 throughout. Mixed down to mono, lowered 1.7 dB so the mono sum does
		 * not clip, the near-silence at both ends trimmed with a short fade.
		 *
		 * The intro is the whole introduction, cut at 30.5 s in the quiet
		 * before the stanza's pickup: four bars of a call on one note, C, then
		 * the chorus played through, as the score writes it before the voice
		 * comes in. A prelude, the composition's own. The other candidate is
		 * 9.6 s, the call alone, which leaves the chorus to 🎺.
		 *
		 * No 🎤 or 👥: the one sung recording on Commons is an acoustic 78 of
		 * about 1911 with the pre-1934 words, copied from YouTube, and any sung
		 * performance of the current anthem carries Bonilla Ruano's words.
		 */
		instrument: {
			hash: '8bf6a242f34f',
			intro: 30.5,
			introType: 'prelude',
		},
		score: {
			/*
			 * F major, 96 beats: 4/4, the stanza's sixteen bars with a one-beat
			 * pickup — two eight-bar halves to the same music — and the eight-bar
			 * chorus, once, as the band plays it. Before the empty line, the
			 * introduction, 47 beats: the call on C and the chorus, to match the
			 * recording's intro. Read from Alberto Betancourt's transcription on
			 * Commons (`Himno Guatemala.pdf`), which he released as public domain
			 * (PD-self): the voice line, under the words, of its November 2015
			 * revision, in F, "tonalidad original". The current revision is the
			 * same in D, marked Maestoso ♩ = 90; nationalanthems.info's sheet is
			 * the 2009 revision, byte for byte.
			 *
			 * **F major is measured from the recording**: the reading fits at
			 * 0.36–0.45 in each of its five sections against 0.25 at best for any
			 * other key, and ten of the fourteen held notes measure from their
			 * fundamentals as the reading has them, F, G, A and C; the other four
			 * land on another note of the chord.
			 *
			 * Tempo 90, the printed ♩ = 90, which is also the band's own pace: 96
			 * in the opening call, 92 through the rest of the introduction and
			 * 89–90.5 from the stanza on. 84 and 96 are the other candidates.
			 */
			tempo: 90,
			key: 'F major',
			hash: '61f6b6b19ed1',
			introType: 'prelude',
		},
		// Álvarez Ovalle won the 1896 competition with his setting of Palma's
		// poem, then entered as "Anónimo". He died on 26 December 1946, so the
		// music has been free in Guatemala since 2022 and under life plus seventy
		// since 2017. The words were
		// adopted on 28 October 1896 and the music on 19 February 1897; it was
		// first sung at the Teatro Colón on 14 March 1897. Bonilla Ruano's words
		// replaced Palma's in 1934.
		composed: '1896',
		adopted: '1897-02-19',
	},
	beta: true,
}
