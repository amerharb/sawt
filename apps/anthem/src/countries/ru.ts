import { Country } from './Country'

export const ru: Country = {
	code: 'ru',
	name: {
		en: 'Russia',
		ar: 'روسيا',
		de: 'Russland',
		el: 'Ρωσία',
		sv: 'Ryssland',
		th: 'รัสเซีย',
		tr: 'Rusya',
		zh: '俄罗斯',
	},
	flag: '🇷🇺',
	nativeLanguage: 'ru',
	anthem: {
		nativeName: 'Государственный гимн Российской Федерации',
		name: {
			en: 'State Anthem of the Russian Federation',
		},
		// Sergey Mikhalkov's words of 2000, the three verses with the chorus
		// after each, as annex 2 of the anthem law prints them, from the English
		// Wikipedia's Cyrillic text (see fetch-lyrics.py). They match the annex
		// word for word; kept as fetched where the article has an en dash after
		// "слава" and "такая" and the annex an em dash.
		//
		// The music and the words are carried on Russian law, as Kazakhstan's
		// are on Kazakh law. Federal constitutional law 3-FKZ of 25 December
		// 2000 makes the anthem an official state symbol (article 2) and sets
		// out its music and words in its annexes, and article 1259(6) of the
		// Civil Code leaves official state symbols outside copyright. That holds
		// in Russia. Where the term is life plus seventy the anthem is a song
		// like any other: Alexander Alexandrov died in 1946, so his music is
		// free there too, but Mikhalkov died in 2009, so his words are
		// protected until the end of 2079 and are carried by choice, as since
		// 0.60.0.
		//
		// Article 2 lets the anthem be played orchestral, choral or "in other
		// vocal and instrumental versions", recordings included, but in exact
		// accordance with the approved music and words; article 3 lists the
		// occasions and then allows it "in other cases during solemn events",
		// without making them the only ones; article 8 leaves its use "in other
		// musical works and other works of art" to the President. The app plays
		// the anthem itself, and 🎼 is its tune, not a work built on it, so none
		// of these is read as a block — as Kazakhstan's article 9 was not.
		lyrics: ['ru'],
		/*
		 * The United States Navy Band's own recording, public domain; Commons
		 * carries it as "National anthem of Russia, performed by the United
		 * States Navy Band.wav", from the band's site of about 2001. In C major
		 * at about 81, laid out as the official score is: the opening chord held
		 * under its fermata, the verse and the chorus once, and the final ending.
		 * Mixed down to mono, the near-silence at both ends trimmed with a short
		 * fade; the mono sum peaked at full scale, so it was lowered by 1 dB.
		 *
		 * The intro is the opening chord, cut at 2.55 s in the gap before the
		 * pickup — 2.59 s in the band's file, chosen by ear from 2.45, 2.59 and
		 * 2.75.
		 */
		instrument: {
			hash: 'b863c862f7dd',
			intro: 2.55,
			introType: 'fanfare',
		},
		/*
		 * The official recording of 2001, the Presidential Orchestra under Pavel
		 * Ovsyannikov with the State Kremlin Capella under Gennady Dmitryak, from
		 * kremlin.ru under CC BY 4.0 (credited in the README). It sings all three
		 * verses, so this is the first verse and its chorus joined, at bar 19, to
		 * the third verse's final ending: bar 19 is the same in both, notes and
		 * words ("Мы гордимся тобой"), so the join falls on its first beat, at
		 * 63.0 s, with a 30 ms crossfade, and the anthem ends as the score's
		 * final ending does. About 72; 75.5 s; mixed down to mono.
		 *
		 * The intro is the same opening chord, cut at 2.62 s in its gap.
		 *
		 * No 🎤: nothing with one singer on Commons.
		 */
		choral: {
			hash: '26d7712f67c6',
			intro: 2.62,
			introType: 'fanfare',
		},
		score: {
			/*
			 * C major, 83 beats: the pickup, eighteen bars of 4/4, and the final
			 * ending's three, the top line of the official score printed in annex
			 * 1 of the anthem law (Commons, PD-RU-exempt; see midi/README.md).
			 * Commons' "Гимн России1.mid" was not used: its track names it the
			 * anthem of the USSR, and it has even eighths where the 2000 edition
			 * has dotted rhythms in bars 3, 7 and 19, and a held C where it leaps
			 * to F in bar 14.
			 *
			 * **C major is measured from the recording**: the band's opening and
			 * closing chords are C major from their fundamentals, a few cents
			 * sharp, so nothing was transposed.
			 *
			 * The intro is the score's opening bar, a C major chord under a
			 * fermata, which a melody can carry only as its top note: C held three
			 * beats, then the breath before the pickup.
			 *
			 * Tempo 76, the score's "Широко. Торжественно. ♩ = 76", chosen by ear
			 * over the band's 81 and the Kremlin choir's 72.
			 */
			tempo: 76,
			key: 'C major',
			hash: 'ee54ea422afd',
			introType: 'fanfare',
		},
		// Alexandrov wrote the tune in 1939 as the hymn of the Bolshevik party;
		// it was the Soviet Union's anthem from 1944. The law of 25 December 2000
		// made it Russia's again, and Mikhalkov's new words were approved by
		// decree on 30 December 2000.
		composed: '1939',
		adopted: '2000-12-25',
	},
}
