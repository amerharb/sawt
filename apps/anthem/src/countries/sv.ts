import { Country } from './Country'

export const sv: Country = {
	code: 'sv',
	name: {
		en: 'El Salvador',
		ar: 'السلفادور',
		de: 'El Salvador',
		el: 'Ελ Σαλβαδόρ',
		sv: 'El Salvador',
		th: 'เอลซัลวาดอร์',
		tr: 'El Salvador',
		zh: '萨尔瓦多',
	},
	flag: '🇸🇻',
	nativeLanguage: 'es',
	anthem: {
		nativeName: 'Himno Nacional de El Salvador',
		name: {
			en: 'National Anthem of El Salvador',
		},
		// The chorus and the first stanza, which article 15 of the Ley de
		// Símbolos Patrios (1972, reformed 1992) makes the anthem: it begins with
		// the chorus and ends with the first stanza. From Spanish Wikipedia's
		// article, the twelve-line stanza kept whole. Cañas died in 1918. The law
		// requires the anthem at official acts and before sporting events, and
		// allows the symbols on objects of personal use; it forbids no other use.
		lyrics: ['es'],
		/*
		 * The United States Navy Band's recording of about 2000, public domain,
		 * archived from the band's site: the introduction, then the chorus once
		 * through with its interlude and its repeat, at about 88, holding the
		 * last chord. No verse. Mixed down to mono, its last fraction of a second
		 * trimmed with a short fade.
		 *
		 * The intro is Aberle's own opening, five and a half bars of trumpet
		 * call over the dominant, about fifteen seconds, cut at 15.05 s just
		 * before the chorus's pickup — a prelude by length, though it sounds
		 * like a fanfare. Candidates 14.9, 15.05 and 15.2.
		 *
		 * No 🎤 or 👥: the one sung file on Commons is a crowd at the 2011 Gold
		 * Cup, copied from YouTube.
		 */
		instrument: {
			hash: '00a3e1a95477',
			intro: 15.05,
			introType: 'prelude',
		},
		score: {
			/*
			 * E♭ major, 22 beats of intro and 102 of tune: 4/4, the chorus's pickup,
			 * the chorus, a three-bar interlude, the chorus again and the
			 * "consagrar" close, ending on the two chords the band plays. The
			 * `trumpet(s)` track of the MIDI on Commons, tagged PD-self but shaped
			 * like the 1991 World Atlas files (see midi/README.md), in D♭; its
			 * rhythms squared to the sheet on nationalanthems.info, CC BY 4.0, in C
			 * and marked ♩ = 66, which agrees note for note, and the interlude's
			 * triplets read from it.
			 *
			 * **E♭ major is measured from the recording**: the melody fits the band
			 * there at 0.464 against 0.272 for any other key, and 39 of the 88 notes
			 * held a beat or more measure E♭-major's written pitch from their
			 * fundamentals, none a semitone off. The band follows the reading within
			 * 0.15 s through the chorus at a steady 88.5, slowing only into the last
			 * bars.
			 *
			 * Tempo 66, the sheet's printed ♩ = 66; the band's own pace is about 88.
			 */
			tempo: 66,
			key: 'Eb major',
			hash: '71005e777ab2',
			introType: 'prelude',
		},
		// Cañas wrote the words in 1856; Aberle set them in 1879, at President
		// Rafael Zaldívar's wish, and schoolchildren sang it first at the National
		// Palace on 15 September 1879. A legislative decree recognised it
		// officially on 11 December 1953.
		composed: '1879-09-15',
		adopted: '1953-12-11',
	},
	beta: true,
}
