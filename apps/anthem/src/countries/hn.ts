import { Country } from './Country'

export const hn: Country = {
	code: 'hn',
	name: {
		en: 'Honduras',
		ar: 'هندوراس',
		de: 'Honduras',
		el: 'Ονδούρα',
		sv: 'Honduras',
		th: 'ฮอนดูรัส',
		tr: 'Honduras',
		zh: '洪都拉斯',
	},
	flag: '🇭🇳',
	nativeLanguage: 'es',
	anthem: {
		nativeName: 'Himno Nacional de Honduras',
		name: {
			en: 'National Anthem of Honduras',
		},
		// The chorus, the seventh stanza and the chorus again, the form sung at
		// official functions and in schools since the late 1920s, from the
		// English Wikipedia's short version (see fetch-lyrics.py). The whole
		// anthem is a chorus and seven stanzas. Augusto C. Coello died in 1941
		// and Carlos Hartling in 1920; Honduras protects life plus 75 years, so
		// the words have been free since 2017. Decree 42 of 1915 made the anthem
		// official, and the constitution leaves its use to a law; nothing found
		// limits it to official occasions or forbids other uses.
		lyrics: ['es'],
		/*
		 * The United States Navy Band's own recording of about 2003, public
		 * domain, from Commons, whose source is the band's MP3 as archived from
		 * its site; nationalanthems.info carries the same recording. The official
		 * form: the chorus at about 97–101, the seventh stanza's music at about
		 * 92–94, and the chorus again. Mixed down to mono, lowered 1.7 dB so the
		 * mono sum does not clip, the near-silence at both ends trimmed with a
		 * short fade.
		 *
		 * No intro: the band starts on the chorus's pickup.
		 *
		 * No 🎤 or 👥. The one sung recording on Commons is in Miskito, uploaded
		 * as the uploader's own work under CC BY-SA 4.0 though it names two other
		 * singers, so whose recording it is is not settled.
		 */
		instrument: {
			hash: '30f9e98bcb64',
			intro: 0,
		},
		score: {
			/*
			 * E♭ major, 264 beats: 4/4, the 24-bar chorus with its one-beat pickup,
			 * the 18-bar stanza in A♭, and the chorus again, as the band plays it.
			 * The `trumpet(s)` track of the Honduras.mid on BitMidi (`58108.mid`),
			 * an orchestral arrangement in the World Atlas style, **not committed**
			 * (see midi/README.md): 324 notes, monophonic, snapped to a sixteenth
			 * grid and transposed from C up a minor third.
			 *
			 * **E♭ is measured from the recording**: the line fits at 0.31–0.45 in
			 * each of its eight 32- and 36-beat sections against 0.19 at best for
			 * any other key, and
			 * the held notes measure E♭, G, G, A♭, A♭ and E♭ from their fundamentals
			 * where the reading has them.
			 *
			 * Tempo 96, the band's own pace across the whole form; no metronome
			 * marking was found, only Allegro for the chorus and Andante for the
			 * stanzas.
			 */
			tempo: 96,
			key: 'Eb major',
			hash: 'e7e7127b2d10',
		},
		// Hartling set Coello's "Canto a Honduras" in 1903. Decree 42 of 13
		// November 1915 made it the anthem (the Spanish Wikipedia gives 3
		// November); it was published on 15 January 1916, and its performance at
		// official functions began in 1917.
		composed: '1903',
		adopted: '1915-11-13',
	},
	beta: true,
}
