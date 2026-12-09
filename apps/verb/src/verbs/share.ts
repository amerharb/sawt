import { Verb } from './Verb'

export const share: Verb = {
	code: 'share',
	emoji: '🤝',
	name: {
		en: { do: 'Share!', doing: 'Sharing', did: 'Shared', done: 'Has shared' },
		ar: { do: 'شَارِكْ', doing: 'يشارك', done: 'شارك' },
		de: { do: 'Teil!', doing: 'Teilt', did: 'Teilte', done: 'Hat geteilt' },
		sv: { do: 'Dela!', doing: 'Delar', did: 'Delade', done: 'Har delat' },
		es: { do: '¡Comparte!', doing: 'Está compartiendo', did: 'Compartió', done: 'Ha compartido' },
	},
}
