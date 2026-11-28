import { Country } from './Country'

export const ht: Country = {
	code: 'ht',
	name: {
		en: 'Haiti',
		ar: 'هايتي',
		de: 'Haiti',
		el: 'Αϊτή',
		sv: 'Haiti',
		th: 'เฮติ',
		tr: 'Haiti',
		zh: '海地',
	},
	flag: '🇭🇹',
	nativeLanguage: 'fr',
	anthem: {
		nativeName: 'La Dessalinienne',
		name: {
			en: 'The Dessalines Song',
		},
		// Lhérisson's first stanza (he died in 1907), from the English article's
		// official French. The poem has five; one is what is ordinarily sung, as
		// the band plays the music once, and a longer performance adds the fifth.
		// The Creole Desalinyèn, Raymond A. Moyse's, popularised by Ansy Dérose
		// in 1980, is not the anthem and not clearly free, so it is left.
		lyrics: ['fr'],
		/*
		 * The United States Navy Band's own recording of about 2003, public
		 * domain, from the band's MP3 as archived from its site: the stanza once,
		 * at about 110, slowing into the last two bars. Mixed down to mono, the
		 * few milliseconds before the first note trimmed and a short fade on the
		 * last chord.
		 *
		 * No intro: the band starts on the pickup.
		 *
		 * No 🎤 or 👥: nothing free was found.
		 */
		instrument: {
			hash: 'e82cfc541664',
			intro: 0,
		},
		score: {
			/*
			 * B♭ major, 67.25 beats: 4/4, a pickup of a beat and a quarter, sixteen
			 * bars and the last note. The first eight bars are read from the 1904
			 * voice-and-piano print on Commons, public domain, marked Allegro ben
			 * marcato with no metronome figure; Commons has only its first page, so
			 * the rest is the World Atlas file on BitMidi, `trumpet(s)` track,
			 * transposed up a minor third from G, which agrees with the print in
			 * every pitch where both exist, its dotted rhythms a little loose; the
			 * print's are kept (see midi/README.md).
			 *
			 * **B♭ is measured from the recording**: the print's own key fits at
			 * 1.52 against 0.66 for any other, and the band opens F G A B♭ from
			 * its fundamentals, as the print does. Both halves follow the reading,
			 * the second slowing to about 108.
			 *
			 * Tempo 110, the band's own pace; the print gives none.
			 */
			tempo: 110,
			key: 'Bb major',
			hash: '6183d468d43b',
		},
		// Geffrard set Lhérisson's words in 1903, for a competition ahead of the
		// centenary of independence; the song was first sung that October and
		// adopted on 1 January 1904. The constitution names it the anthem.
		composed: '1903',
		adopted: '1904-01-01',
	},
	beta: true,
}
