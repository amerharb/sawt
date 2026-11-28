import { Country } from './Country'

export const pa: Country = {
	code: 'pa',
	name: {
		en: 'Panama',
		ar: 'بنما',
		de: 'Panama',
		el: 'Παναμάς',
		sv: 'Panama',
		th: 'ปานามา',
		tr: 'Panama',
		zh: '巴拿马',
	},
	flag: '🇵🇦',
	nativeLanguage: 'es',
	anthem: {
		nativeName: 'Himno Istmeño',
		name: {
			en: 'Hymn of the Isthmus',
		},
		// The chorus and the first stanza, which is what is sung, from the
		// English article's text (see fetch-lyrics.py); the chorus is kept once,
		// without its sung repeat of the last two lines. De la Ossa died in 1907
		// and Santos Jorge in 1941. Ley 34 of 1949 requires the anthem at listed
		// occasions (art. 16) and forbids playing it in commercial advertising
		// and in cantinas, cabarets, night clubs and dance halls (art. 17). It
		// forbids nothing else and does not restrict it to official occasions,
		// so Panama is in by that call, as Cuba is. The 2012 reform's
		// consolidated text has not been read.
		lyrics: ['es'],
		/*
		 * The United States Navy Band, public domain, from the band's own MP3:
		 * the introduction, then the chorus and one stanza, in E♭ major. Mixed
		 * down to mono, the near-silence at its end trimmed with a short fade.
		 *
		 * The intro is the five bars the official score prints before the
		 * chorus, ending on a held B♭ that dies away. Cut at 12.28 s, just
		 * before the chorus comes in; 12.2 s is the other candidate.
		 *
		 * No 🎤 or 👥 found on Commons. The Brazilian army band's 2025
		 * recording and the Orquesta Sinfónica Nacional's are instrumental.
		 */
		instrument: {
			hash: 'a08487ad931d',
			intro: 12.28,
			introType: 'prelude',
		},
		score: {
			/*
			 * E♭ major, 19 beats of intro and 158 of tune in 4/4: the chorus, the
			 * stanza (in A♭, the subdominant), and the chorus again, as the band
			 * plays it. From the `Melody` track of the World Atlas file on BitMidi
			 * (`79454.mid`, The Software Toolworks 1991), **not committed**; only
			 * the notes ship (see midi/README.md). It is in D, the key of the
			 * official piano-and-voice score on Commons, and agrees with that
			 * score where it was read. Panama's anthem has not changed since 1949,
			 * so a 1991 file is safe.
			 *
			 * The intro is the five bars the score prints before the chorus, taken
			 * from the top line of the file's right hand: repeated chords rising
			 * to E♭5, falling back, and ending on a held B♭4.
			 *
			 * **E♭ is measured from the recording**: up a semitone from the file,
			 * the tune fits at 1.59 against 0.62 for any other key, and the intro
			 * fits at 1.82 against 0.91. The band's held notes measure E♭, B♭ and G
			 * from their fundamentals. Every bar of the tune follows the band but
			 * the last two, where the band slows to the end.
			 *
			 * The score is marked only Marcial. Tempo 100, the band's own pace
			 * (100.75 for the first half, 98.25 for the second), chosen over 92,
			 * 109 and 112 until it is heard.
			 */
			tempo: 100,
			key: 'Eb major',
			hash: 'b67f9beec364',
			introType: 'prelude',
		},
		// Santos Jorge wrote the tune as a school hymn in 1897, and de la Ossa
		// gave it these words in 1903. A law of 1906 adopted it for the time
		// being; Ley 34 of 15 December 1949 made it the anthem for good.
		composed: '1903',
		adopted: '1949-12-15',
	},
	beta: true,
}
