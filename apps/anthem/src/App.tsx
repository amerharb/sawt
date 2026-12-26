import './App.css'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Analytics } from '@vercel/analytics/react'

import { isVisible } from '@sawt/feature-flags'
import { readUrlParams, writeUrlParams, hiddenFrom } from '@sawt/url-state'
import { shuffle, sortByCodeOrName } from '@sawt/order'
import { useGame, useRace, useSadaSettings, SADA, postFeedback, FeedbackSheet, BAAB, useBaab, BaabSheet, useBaabSettings, preferredAvatar, setPreferredAvatar, usePageLanguage } from '@sawt/game'
import { useCopyLink, COPY_ICON, useFitText } from '@sawt/ui'

import SettingsPanel from './SettingsPanel'
import { GameScore, GameActions, RaceScore, RacePanel } from './GameHud'
import { Country, Language, Recording, Score } from './countries/Country'
import {
	Settings,
	DisplayMode,
	SortMode,
	DEFAULT_SETTINGS,
	loadSettings,
	saveSettings,
	applyTheme,
	toSaved,
	fromSaved,
} from './settingsStore'
import type { IntroKind, Rendering, SyncedKey } from './settingsStore'
import { ensureCached, idbCount, idbClear } from './audioCache'
import { useAudio, clipUrl, Clip } from './useAudio'
import { translator, UI_LANGUAGES, uiDirection } from './i18n'
import { sy } from './countries/sy'
import { iq } from './countries/iq'
import { lb } from './countries/lb'
import { ad } from './countries/ad'
import { ae } from './countries/ae'
import { om } from './countries/om'
import { us } from './countries/us'
import { th } from './countries/th'
import { tr } from './countries/tr'
import { gr } from './countries/gr'
import { se } from './countries/se'
import { al } from './countries/al'
import { ar } from './countries/ar'
import { at } from './countries/at'
import { au } from './countries/au'
import { az } from './countries/az'
import { bd } from './countries/bd'
import { be } from './countries/be'
import { bg } from './countries/bg'
import { bo } from './countries/bo'
import { br } from './countries/br'
import { ca } from './countries/ca'
import { ch } from './countries/ch'
import { cl } from './countries/cl'
import { cn } from './countries/cn'
import { co } from './countries/co'
import { cu } from './countries/cu'
import { cz } from './countries/cz'
import { de } from './countries/de'
import { dk } from './countries/dk'
import { ec } from './countries/ec'
import { ee } from './countries/ee'
import { eg } from './countries/eg'
import { es } from './countries/es'
import { fi } from './countries/fi'
import { fr } from './countries/fr'
import { gb } from './countries/gb'
import { gt } from './countries/gt'
import { hn } from './countries/hn'
import { hr } from './countries/hr'
import { ht } from './countries/ht'
import { hu } from './countries/hu'
import { id } from './countries/id'
import { ie } from './countries/ie'
import { india } from './countries/in'
import { ir } from './countries/ir'
import { it } from './countries/it'
import { jo } from './countries/jo'
import { jp } from './countries/jp'
import { kr } from './countries/kr'
import { kz } from './countries/kz'
import { lr } from './countries/lr'
import { lu } from './countries/lu'
import { lv } from './countries/lv'
import { ma } from './countries/ma'
import { ru } from './countries/ru'
import { gbSct } from './countries/gb-sct'
import { uz } from './countries/uz'
import { md } from './countries/md'
import { mm } from './countries/mm'
import { mt } from './countries/mt'
import { mx } from './countries/mx'
import { nl } from './countries/nl'
import { no } from './countries/no'
import { nz } from './countries/nz'
import { pa } from './countries/pa'
import { pl } from './countries/pl'
import { pe } from './countries/pe'
import { pk } from './countries/pk'
import { pr } from './countries/pr'
import { ps } from './countries/ps'
import { pt } from './countries/pt'
import { qa } from './countries/qa'
import { ro } from './countries/ro'
import { rs } from './countries/rs'
import { sa } from './countries/sa'
import { sk } from './countries/sk'
import { sm } from './countries/sm'
import { sv } from './countries/sv'
import { tn } from './countries/tn'
import { to } from './countries/to'
import { ua } from './countries/ua'
import { uy } from './countries/uy'
import { va } from './countries/va'
import { ve } from './countries/ve'

// the anthem renderings the app can play. This replaces the old "content
// language" dropdown: the choice is now which rendering you hear.
// 🎤 vocal and 👥 choral came out of beta in 0.65.0, with three countries
// sung solo and eight by a choir: a country without the chosen recording stays
// on the board, greyed out, and a round deals only from those that have it.
// 🎼 notes left beta long before.
export type MusicType = Rendering
const MUSIC_TYPE_DEFS: { type: MusicType, icon: string, key: string, beta?: boolean }[] = [
	{ type: 'instrument', icon: '🎺', key: 'music.instrument' },
	{ type: 'vocal', icon: '🎤', key: 'music.vocal' },
	{ type: 'choral', icon: '👥', key: 'music.choral' },
	{ type: 'notes', icon: '🎼', key: 'music.notes' },
]
const MUSIC_TYPES = MUSIC_TYPE_DEFS.filter(isVisible)

// availability by rendering: each recording is there when the country carries
// it (`instrument`, `vocal`, `choral`), and 🎼 notes when it carries a `score`
function hasType(c: Country, type: MusicType): boolean {
	const { instrument, vocal, choral, score } = c.anthem
	if (type === 'vocal') return !!vocal
	if (type === 'choral') return !!choral
	if (type === 'notes') return !!score
	return !!instrument
}

/*
 * Where a country's file lives, with its hash on the url. A replaced file has a
 * new hash and so a new url, which every cache treats as a file it has never
 * seen — see `Recording.hash` in Country.ts and tools/hash-sounds.py.
 */
const soundUrl = (kind: 'instrument' | 'vocal' | 'choral', code: string, rec: Recording) =>
	`/sound/${kind}/${code}.aac?v=${rec.hash}`
const melodyUrl = (code: string, score: Score) => `/melody/${code}.txt?v=${score.hash}`

/*
 * What to play for a country in a given rendering: the whole of it, intro
 * included, unless ⚙️'s 👂 skips that kind of intro. 🎺, 🎤 and 👥 are each one
 * recording, played from its start or, its intro skipped, from `intro`; 🎼
 * notes is synthesized live from the melody file, its intro and its tune or,
 * the intro skipped, the tune alone. A melody never carries a drum roll, so 🥁
 * only ever skips into a recording.
 */
function clipFor(c: Country, type: MusicType, skipped: readonly IntroKind[] = []): Clip {
	const { instrument, vocal, choral, score } = c.anthem
	const skips = (kind?: string) => kind !== undefined && (skipped as readonly string[]).includes(kind)
	if (type === 'notes') {
		if (!score) return ''
		return { score: { tempo: score.tempo, url: melodyUrl(c.code, score), part: skips(score.introType) ? 'tune' : 'whole' } }
	}
	const kind = type === 'vocal' || type === 'choral' ? type : 'instrument'
	const rec = type === 'vocal' ? vocal : type === 'choral' ? choral : instrument
	if (!rec) return ''
	const url = soundUrl(kind, c.code, rec)
	return rec.intro > 0 && skips(rec.introType) ? { url, start: rec.intro } : url
}

/*
 * A rendering as saha writes it, and back. The courtyard's ids are lowercase
 * letters, digits and hyphens — nothing else travels — so a rendering with a
 * capital in its name would go hyphenated and come home through this app's
 * own list. An id no build recognises — `intro` or `intro-instrument` from a
 * build before 0.65.0 — resolves to nothing rather than to a rendering
 * somebody else made up, and this child hears their own.
 */
const sahaSound = (type: MusicType): string => type.replace(/[A-Z]/g, c => `-${c.toLowerCase()}`)
const musicOf = (id: string | null): MusicType | null =>
	MUSIC_TYPES.find(m => sahaSound(m.type) === id)?.type ?? null

/*
 * The room a link may have brought this child to. Read once, at load, because
 * joining cleans `?room=` out of the address bar — a value re-derived during a
 * render would disappear the moment the room was entered, taking the lobby's
 * own panel with it.
 */
const INVITED_TO = new URLSearchParams(window.location.search).get('room') ?? undefined

function App() {
	// everything the build supports (after the beta feature flag)
	const ALL_COUNTRIES: Country[] = [sy, iq, lb, ae, om, us, th, tr, gr, se, ad, al, ar, at, au, az, bd, be, bg, bo, br, ca, ch, cl, cn, co, cu, cz, de, dk, ec, ee, eg, es, fi, fr, gb, hr, hu, id, ie, india, ir, it, jp, kr, lr, lu, lv, mx, nl, no, nz, pe, pk, pl, pr, ps, pt, ro, rs, sk, tn, ua, uy, va, ve, hn, ht, md, pa, sm, sv, mt, mm, to, gt, kz, qa, sa, jo, ma, ru, gbSct, uz].filter(isVisible)

	// true while flight-mode downloads are in progress, to show it on the toggle
	const [caching, setCaching] = useState(false)
	// how many sound files are currently in the cache, shown in settings
	const [cachedCount, setCachedCount] = useState(0)

	const refreshCacheCount = useCallback(async () => {
		try {
			setCachedCount(await idbCount())
		} catch {
			// leave the previous count
		}
	}, [])
	// the selected sound: which rendering of the anthem plays. Declared above the
	// settings effect, which sets it from a ?s= parameter.
	const [musicType, setMusicType] = useState<MusicType>('instrument')

	useEffect(() => {
		refreshCacheCount()
	}, [refreshCacheCount])

	// playback, mute and the feedback sounds
	const audio = useAudio(refreshCacheCount)

	// user settings (theme + interface language + display mode + which countries to show)
	const [settings, setSettings] = useState<Settings>(DEFAULT_SETTINGS)
	// the fields a shared link set on this load, which baab's copy must not
	// undo (see takeFromBaab). Declared ahead of the effect that fills it
	const urlChose = useRef<ReadonlySet<SyncedKey>>(new Set())
	useEffect(() => {
		let loaded = loadSettings()

		// URL parameters for a shareable deep link — see the README. Anything
		// unusable is ignored rather than applied, so a mistyped code cannot leave
		// the app blank.
		// Anthem's sound is the anthem rendering, and unlike its siblings it is a
		// single choice with nothing to hide — so ?s takes one value, not a set.
		const url = readUrlParams(window.location.search, {
			items: ALL_COUNTRIES.map(c => c.code),
			sounds: MUSIC_TYPES.map(m => m.type),
			uiLanguages: UI_LANGUAGES.map(l => l.code),
		})
		if (url.items) {
			loaded = { ...loaded, hiddenCountries: hiddenFrom(ALL_COUNTRIES.map(c => c.code), url.items) }
		}
		if (url.sounds) {
			const chosen = url.sounds[0] as MusicType
			setMusicType(chosen)
			// a link to a rendering this device has unticked shows it for the visit
			if (loaded.hiddenSounds.includes(chosen)) {
				loaded = { ...loaded, hiddenSounds: loaded.hiddenSounds.filter(s => s !== chosen) }
			}
		} else {
			// no link: start on 🎺, or on the first rendering still ticked
			const first = MUSIC_TYPES.find(m => !loaded.hiddenSounds.includes(m.type))
			if (first) setMusicType(first.type)
		}
		if (url.uiLanguage) loaded = { ...loaded, uiLanguage: url.uiLanguage as typeof loaded.uiLanguage }
		if (url.theme) loaded = { ...loaded, theme: url.theme }
		// (the rendering a link chose is not among them: it is not a setting, and
		// baab does not keep it)
		urlChose.current = new Set([
			...(url.items ? ['hiddenCountries' as const] : []),
			...(url.sounds ? ['hiddenSounds' as const] : []),
			...(url.uiLanguage ? ['uiLanguage' as const] : []),
			...(url.theme ? ['theme' as const] : []),
		])

		setSettings(loaded)
		applyTheme(loaded.theme)
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [])

	// <html lang> follows the interface language (see usePageLanguage)
	usePageLanguage(settings.uiLanguage)

	/*
	 * baab: the family's one sign-in. The session is a cookie for the
	 * whole of sawt.info, so a child who signed in on the landing page is
	 * signed in here with nothing passed between the two — useBaab asks baab
	 * who is behind the cookie, on load and on every return to the tab.
	 * 👤 in ⚙️ shows it and opens the sheet; a magic link, which lands here
	 * when the code was asked for here, opens the sheet by itself to say how
	 * it went. Open to everyone since 0.49.0, as on the landing page, the
	 * privacy notice being there for the sheet to link; VITE_BAAB_ENABLED
	 * alone turns it off, and a build without it neither draws 👤's account
	 * nor asks baab anything.
	 */
	const signIn = BAAB.enabled
	const baab = useBaab('anthem', signIn)
	const [baabOpen, setBaabOpen] = useState(false)
	const baabShown = baabOpen || baab.arrival !== null
	const closeBaab = () => {
		setBaabOpen(false)
		baab.settle()
	}

	/*
	 * The settings travel with the player: signed in, Anthem's settings are
	 * kept by baab as well as in localStorage, so the countries hidden on
	 * the tablet are hidden on the laptop too. At sign-in the account's copy
	 * wins; after that every change the player makes is sent, a moment later;
	 * settings taken from baab are not sent back. See useBaabSettings.
	 *
	 * The animal a child is in a courtyard travels with them too. It is the
	 * game package's own setting rather than one of Anthem's, so it rides
	 * beside them as `avatar`, the index into the twelve.
	 *
	 * Two things hold baab's copy back. A round in play, or a room open: the
	 * board and the round length cannot change under a child mid-round, and a
	 * room keeps the length it was opened with, so settings arriving then wait
	 * for the round, or the room, to end. And a shared link: the countries,
	 * language and theme it chose stand for this visit.
	 */
	const heldFromBaab = useRef<Record<string, unknown> | null>(null)
	const shared = (s: Settings) => ({ ...toSaved(s), avatar: preferredAvatar() })
	const baabSettings = useBaabSettings('anthem', baab.session, {
		read: () => shared(settings),
		apply: saved => takeFromBaab(saved),
	})

	// the last clicked country's name, shown in the display segment
	const [shownName, setShownName] = useState('')

	// delete only the downloaded sound files (settings stay); not allowed in flight mode
	const clearSoundCache = useCallback(async () => {
		try {
			await idbClear()
		} catch {
			// ignore
		}
		setCachedCount(0)
	}, [])

	// Flight mode: download the given sounds into the cache, showing the busy state.
	const cacheAudioUrls = useCallback(async (audioUrls: string[]) => {
		setCaching(true)
		try {
			await ensureCached(audioUrls)
		} finally {
			setCaching(false)
			refreshCacheCount()
		}
	}, [refreshCacheCount])

	// `share` is false for settings that came from baab, which has them
	const updateSettings = (next: Settings, share = true) => {
		// stop playback when its country just got hidden — otherwise the sound
		// would keep playing with no card left to stop it
		if (audio.playingCode && next.hiddenCountries.includes(audio.playingCode)) {
			audio.stopSound()
		}

		// the current rendering just unticked: move to the first one still ticked
		if (next.hiddenSounds.includes(musicType)) {
			const first = MUSIC_TYPES.find(m => !next.hiddenSounds.includes(m.type))
			if (first) {
				setMusicType(first.type)
				audio.stopSound()
			}
		}

		// flight mode: cache every recording of every visible country in every
		// rendering ticked in 👂 — the ticks are what say what to download.
		// (a score's file is its melody text, cached the same way)
		const visible = ALL_COUNTRIES.filter(c => !next.hiddenCountries.includes(c.code))
		const ticked = MUSIC_TYPES.filter(m => !next.hiddenSounds.includes(m.type))
		const urlsFor = (countries: typeof visible, types: typeof ticked) => [...new Set(
			countries.flatMap(c => types
				.filter(m => hasType(c, m.type))
				.map(m => clipUrl(clipFor(c, m.type)))
				.filter((u): u is string => u !== null)))]
		if (next.flightMode && !settings.flightMode) {
			// just switched on: cache everything currently visible and ticked
			cacheAudioUrls(urlsFor(visible, ticked))
		} else if (next.flightMode) {
			// already on: the countries that just became visible, and the
			// renderings that were just ticked again
			const fresh = visible.filter(c => settings.hiddenCountries.includes(c.code))
			const reticked = ticked.filter(m => settings.hiddenSounds.includes(m.type))
			const urls = [...new Set([...urlsFor(fresh, ticked), ...urlsFor(visible, reticked)])]
			if (urls.length > 0) cacheAudioUrls(urls)
		}

		setSettings(next)
		saveSettings(next)
		applyTheme(next.theme)
		if (share) baabSettings.save(shared(next))
	}

	const setDisplayMode = (mode: DisplayMode) => updateSettings({ ...settings, displayMode: mode })
	const setUiLanguage = (code: string) => updateSettings({ ...settings, uiLanguage: code as Language })
	// picking 🎲 freezes a fresh order covering every country, so a card keeps its
	// slot when hidden and shown again
	const setSort = (mode: SortMode) => (mode === 'random'
		? updateSettings({ ...settings, sortMode: mode, randomOrder: shuffle(ALL_COUNTRIES.map(c => c.code)) })
		: updateSettings({ ...settings, sortMode: mode }))

	// the visible countries, in a stable order (by code); hidden ones are dropped.
	// All visible countries stay on the board — those without the selected anthem
	// type are shown disabled rather than removed. Sorted first, then filtered, so
	// a hidden country still holds its slot in the order when shown again.
	const COUNTRIES = sortByCodeOrName(ALL_COUNTRIES, {
		mode: settings.sortMode,
		randomOrder: settings.randomOrder,
		// Anthem's names are keyed by interface language, and its sound is a
		// rendering rather than a language — so the name sort follows the UI
		nameOf: c => c.name[settings.uiLanguage],
		locale: settings.uiLanguage,
	}).filter(c => !settings.hiddenCountries.includes(c.code))
	// only countries that actually have the selected rendering can be played/guessed
	/*
	 * ⚙️'s country list: flag and name together, in alphabetical order of the
	 * name as this interface language writes it — so Österreich sits under Ö for a
	 * German reader and Austria under A for an English one. The board's own
	 * order is the ⇵ setting's business; this list is for finding a country.
	 */
	const settingsCountries = useMemo(
		() => ALL_COUNTRIES
			.map(c => ({ code: c.code, flag: c.flag, name: c.name[settings.uiLanguage] }))
			.sort((a, b) => a.name.localeCompare(b.name, settings.uiLanguage)),
		// eslint-disable-next-line react-hooks/exhaustive-deps
		[settings.uiLanguage],
	)

	const PLAYABLE = COUNTRIES.filter(c => hasType(c, musicType))

	// the anthem sound file(s) of a country in the selected rendering (an array
	// when it's a general-intro-then-instrument sequence)
	// what to play for a country in the selected rendering
	const anthemClip = (c: Country) => clipFor(c, musicType, settings.skippedIntros)
	const byCode = (code: string) => ALL_COUNTRIES.find(c => c.code === code)

	// the game: recognise the country from its anthem — the cards keep their
	// places; only which ones are dealt, and the order they are asked, is random
	// (only the countries that have the selected rendering take part)
	// tell sada when the languages change — gated and silent, see @sawt/game
	useSadaSettings('anthem', settings.uiLanguage, musicType)

	const game = useGame<Country, Clip>({
		canPlay: PLAYABLE.length > 0,
		/*
		 * The round length deals the hand — a random cut of the playable
		 * countries (0 = all of them) — but the hand is laid out in the order
		 * the board already shows, not shuffled. A child who has just learned
		 * where Sweden sits should find it there when the round starts; moving
		 * the cards tests memory of the screen, not recognition of the anthem.
		 * The prompts are still asked in a random order, which is where the
		 * game is.
		 */
		buildBoard: () => {
			const dealt = new Set(shuffle(PLAYABLE).slice(0, settings.roundLength || PLAYABLE.length).map(c => c.code))
			return PLAYABLE.filter(c => dealt.has(c.code))
		},
		roundSize: settings.roundLength,
		promptUrl: c => anthemClip(c),
		// a clip may be a window into a file shared with other renderings; a
		// score's file is its melody text, so it is preloaded like a recording
		urlsOf: clip => {
			const url = clipUrl(clip)
			return url ? [url] : []
		},
		preload: async urls => {
			await ensureCached(urls)
			refreshCacheCount()
		},
		audio,
		// a round is labelled by the anthem type it was played in
		mode: musicType,
		app: 'anthem',
		// a ?room= link opens the app in game mode, so 🏟️ sits where it
		// always does — at the head of the round buttons
		enterOnMount: Boolean(INVITED_TO),
		onRoundStart: () => setShownName(''),
	})

	/*
	 * The courtyard: the same anthems, but the board, the order and every
	 * verdict come from saha, so that two children — each hearing their own
	 * rendering — race the very same round. It sits beside the solo game rather
	 * than inside it; whichever one is on decides what the cards do.
	 */
	const race = useRace<Clip>({
		app: 'anthem',
		// only what this child can actually hear right now
		playable: () => PLAYABLE.map(c => c.code),
		// a room opens with this child's round length, and keeps it for rematches
		roundSize: settings.roundLength,
		// the clip of a dealt code, in the room's rendering when it holds one
		promptUrl: (code, sound) => {
			const country = byCode(code)
			return country ? clipFor(country, musicOf(sound ?? null) ?? musicType, settings.skippedIntros) : ''
		},
		urlsOf: clip => {
			const url = clipUrl(clip)
			return url ? [url] : []
		},
		preload: async urls => {
			await ensureCached(urls)
			refreshCacheCount()
		},
		audio,
		// the same label the solo round carries, posted as `race:<rendering>`
		mode: musicType,
		// the rendering this child is set to — what a host may hold a room to
		sound: sahaSound(musicType),
		onRoundStart: () => setShownName(''),
	})
	// a round is on and the cards belong to it
	const racing = race.on && race.phase !== 'lobby' && race.phase !== 'connecting'

	/*
	 * The rendering actually being played: this child's, unless the room is
	 * being held to the host's. Unlike the other apps nothing on screen has to
	 * follow it — a card is a flag or a name, and the display stays blank
	 * during a round either way — so this is only ever about what comes out of
	 * the speaker.
	 */
	const heard = musicOf(race.sound) ?? musicType

	const board = racing
		? race.board.map(byCode).filter((c): c is Country => c !== undefined)
		: (game.gameOn ? game.board : COUNTRIES)

	// what a card is, right now: solo game, race, or just an anthem to hear
	const solved = racing ? race.done : game.solved
	const wrongs = racing ? race.wrong : game.wrongGuesses
	const feedback = racing ? race.feedback : game.feedback
	// the display segment shows the last clicked country's name; during a round —
	// alone or in a courtyard — it stays blank so the anthem doesn't give the
	// country away
	const displayText = (game.gameOn || racing) ? '' : shownName

	// UI-string translator, following the interface language chosen in settings
	/*
	 * The feedback sheet, opened from ⚙️. Only offered when there is a
	 * collector to send to — with sada off, the button is not drawn at all,
	 * the same way 🏟️ does not appear without saha.
	 */
	const [feedbackOpen, setFeedbackOpen] = useState(false)

	// baab's settings, laid over this page's — or held while a round is on.
	// The same lock ⚙️ is given: a solo round in play, or any time in a room
	const roundLocked = game.roundOn || race.on
	const takeFromBaab = (saved: Record<string, unknown>) => {
		// the animal is read when a room is opened or joined, never mid-round,
		// so it needs no waiting; an index this build lacks is passed over
		if (typeof saved.avatar === 'number') setPreferredAvatar(saved.avatar)
		if (roundLocked) {
			heldFromBaab.current = saved
			return
		}
		const next = fromSaved(saved, settings, {
			uiLanguages: UI_LANGUAGES.map(l => l.code),
			countries: ALL_COUNTRIES.map(c => c.code),
		}, urlChose.current)
		urlChose.current = new Set()
		updateSettings(next, false)
	}
	useEffect(() => {
		if (roundLocked || heldFromBaab.current === null) return
		const saved = heldFromBaab.current
		heldFromBaab.current = null
		takeFromBaab(saved)
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [roundLocked])

	const t = translator(settings.uiLanguage)
	// lay the cards right-to-left when the interface language is Arabic
	const boardDir = settings.uiLanguage === 'ar' ? 'rtl' : 'ltr'

	// what a card shows: the flag emoji, or the country name in the UI language
	const cardFace = (c: Country) =>
		settings.displayMode === 'flag' ? c.flag : c.name[settings.uiLanguage]

	// a link that reproduces what is on screen. `s` carries the rendering rather
	// than a language, and it is one choice with nothing to hide — so it is always
	// a single value here
	const shareUrl = () => window.location.origin + window.location.pathname + writeUrlParams({
		items: { all: ALL_COUNTRIES.map(c => c.code), visible: COUNTRIES.map(c => c.code) },
		sounds: { all: MUSIC_TYPES.map(m => m.type), visible: [musicType] },
		uiLanguage: settings.uiLanguage,
		theme: settings.theme,
	})

	// a link that brings a friend straight into this room
	const { status: copyStatus, copy } = useCopyLink()
	const inviteUrl = (roomCode: string) =>
		window.location.origin + window.location.pathname + `?room=${roomCode}`

	/*
	 * 🏟️ and its sheet, at the head of the game actions. It is built here and
	 * handed to whichever cluster is on screen so the button keeps its place
	 * (and its open sheet) when a solo round becomes a shared one.
	 */
	const courtyard = (
		<RacePanel
			race={race}
			t={t}
			roundOn={game.roundOn}
			inviteUrl={inviteUrl}
			initialCode={INVITED_TO}
			onCopyInvite={url => void copy(url)}
			copyIcon={COPY_ICON[copyStatus]}
			/*
			 * A room's rendering, named the way the dropdown names it — 🎺 with
			 * its word — and only ever from this app's own list, so an id from a
			 * build that knows a rendering this one does not resolves to nothing
			 * rather than to a word nobody vouched for.
			 */
			soundName={id => {
				const found = MUSIC_TYPES.find(m => m.type === musicOf(id))
				return found ? `${found.icon} ${t(found.key)}` : ''
			}}
		/>
	)

	// shrink the display font before falling back to the marquee
	const displayRef = useFitText(displayText)

	return (
		<div className="Anthem">
			{/* the app bar's four segments sit right-to-left: toolbar, display,
			    game score, game actions (the last two only in game mode) */}
			<header className="app-bar">
				<div className="toolbar">
					<button
						className={(game.gameOn ? 'game-toggle on' : 'game-toggle') + (game.preparing ? ' busy' : '')}
						aria-label={game.gameOn ? t('game.end') : t('game.start')}
						aria-pressed={game.gameOn}
						title={
							game.gameOn
								? t('game.end')
								: (game.canPlay ? t('game.start') : t('game.selectToPlay'))
						}
						disabled={(!game.gameOn && !game.canPlay) || game.preparing}
						onClick={() => {
							// the courtyard lives inside game mode, so it closes with it
							if (race.on) race.leave()
							if (game.gameOn) game.exitGame()
							else game.enterGame()
						}}
					>
						🕹️
					</button>
					<button
						className={audio.muted ? 'mute-toggle on' : 'mute-toggle'}
						aria-label={audio.muted ? t('mute.unmute') : t('mute.mute')}
						aria-pressed={audio.muted}
						title={audio.muted ? t('mute.unmuteTitle') : t('mute.muteTitle')}
						onClick={audio.toggleMute}
					>
						{audio.muted ? '🔇' : '🔊'}
					</button>
					<select
						className="language-select"
						title={t('music.title')}
						aria-label={t('music.title')}
						value={musicType}
						disabled={game.roundOn || race.roundOn}
						onChange={(e) => {
							setMusicType(e.target.value as MusicType)
							setShownName('')
							audio.stopSound()
						}}
					>
						{MUSIC_TYPES.filter(m => !settings.hiddenSounds.includes(m.type) || m.type === musicType).map(m => (
							<option key={`music-${m.type}`} value={m.type}>{m.icon} {t(m.key)}</option>
						))}
					</select>
					<SettingsPanel
						settings={settings}
						shareUrl={shareUrl}
						countries={settingsCountries}
						// every rendering, and how many of the countries shown have it —
						// what ✈️ would download for each
						sounds={MUSIC_TYPES.map(m => ({
							type: m.type,
							label: `${m.icon} ${t(m.key)}`,
							count: ALL_COUNTRIES.filter(c => !settings.hiddenCountries.includes(c.code) && hasType(c, m.type)).length,
						}))}
						caching={caching}
						cachedCount={cachedCount}
						locked={game.roundOn || race.on}
						/*
						 * In a courtyard the round length is the room's: it was
						 * settled when the room was opened and a rematch keeps it,
						 * so the buttons stay put rather than promising a change
						 * that would never arrive.
						 */
						roundRunning={game.roundOn || race.on}
						t={t}
						uiLanguage={settings.uiLanguage}
						uiLanguages={UI_LANGUAGES}
						onSetUiLanguage={setUiLanguage}
						onSetDisplayMode={setDisplayMode}
						onSetSort={setSort}
						onChange={updateSettings}
						onClearCache={clearSoundCache}
						onFeedback={SADA.enabled ? () => setFeedbackOpen(true) : undefined}
						account={signIn ? baab : undefined}
						onSignIn={signIn ? () => setBaabOpen(true) : undefined}
						onAvatar={() => baabSettings.save(shared(settings))}
					/>
				</div>
				<div className="display">
					<h1 className="display-text" ref={displayRef}>
						{game.preparing ? '⏳' : displayText}
					</h1>
				</div>
				{race.on && <RaceScore race={race} t={t}/>}
				{game.gameOn && !race.on && (
					<GameScore
						t={t}
						played={game.solved.length}
						total={game.total}
						mistakes={game.mistakes}
						giveUps={game.giveUps}
						ms={game.elapsedMs}
					/>
				)}
				{/*
				  * One cluster, whichever round is on — never two conditional
				  * siblings. The courtyard sits inside `lead`, and React gives a
				  * child of a different parent fresh state: with a room cluster
				  * and a solo cluster taking turns, 🚪 remounted the courtyard and
				  * a child who had arrived by link found the join sheet back, the
				  * link's digits filled in. In a room nothing leaves the bar:
				  * 🤷‍♂️ becomes a vote, ▶️ is the host's alone and ⏹️ is
				  * nobody's, both drawn disabled rather than removed.
				  */}
				{(game.gameOn || race.on) && (
					<GameActions
						t={t}
						lead={courtyard}
						{...(race.on ? {
							roundActive: race.target !== null,
							muted: audio.muted,
							preparing: false,
							/*
							 * ▶️ is the host's; a guest sees it disabled rather than
							 * gone. ⏹️ is nobody's in a room — stopping would stop
							 * everyone's round — so it stays on screen, disabled.
							 */
							onStart: race.canStart ? race.start : undefined,
							onStop: undefined,
							// 🧹 still means something here: it sweeps this child's
							// view of the shared board, which saha ordered for everyone
							onSweep: race.sweep,
							sweepReady: race.canSweep,
							onReplay: () => {
								const country = race.target ? byCode(race.target) : undefined
								if (country) audio.play(clipFor(country, heard, settings.skippedIntros))
							},
							onGiveUp: race.skip,
						} : {
							roundActive: game.target !== null,
							muted: audio.muted,
							preparing: game.preparing,
							onReplay: game.replay,
							onGiveUp: game.giveUp,
							onSweep: game.sweepSolved,
							sweepReady: game.solved.length > 0,
							onStart: game.startRound,
							onStop: game.stopRound,
						})}
					/>
				)}
			</header>
			<hgroup dir={boardDir}>
				{board.map(c => {
					/*
					 * A solo round's 🤷‍♂️ is the solo round's alone: it outlives the
					 * round that made it (nothing clears it until the next one
					 * starts), so without this guard a child who gave up on Greece
					 * and then opened a courtyard would find Greece greyed out —
					 * and unwinnable when the room asked for it. A courtyard's
					 * given-up cards arrive with the board instead.
					 */
					const isGivenUp = !racing && game.gameOn && game.gaveUpCodes.includes(c.code)
					const isSolved = (racing || game.gameOn) && solved.includes(c.code) && !isGivenUp
					const isWrong = (racing || game.gameOn) && wrongs.includes(c.code)
					/*
					 * This country has no audio for the selected rendering: shown,
					 * but disabled. Never in a courtyard, where the board was dealt
					 * from what everyone in the room can hear — the server has
					 * already had this thought, and a card it dealt must stay
					 * tappable.
					 */
					const unavailable = !racing && !hasType(c, musicType)
					return (
						<button
							key={`country-${c.code}`}
							className={'button-flag'
								+ (settings.displayMode === 'name' ? ' as-name' : '')
								+ (audio.playingCode === c.code ? ' playing' : '')
								+ (isWrong ? ' wrong' : '')}
							title={(game.gameOn || racing) ? '' : c.name[settings.uiLanguage]}
							disabled={isSolved || isGivenUp || isWrong || unavailable}
							onClick={() => {
								if (racing) {
									race.tap(c.code)
								} else if (game.gameOn) {
									game.guess(c.code)
								} else if (audio.playingCode === c.code) {
									audio.stopSound()
								} else {
									audio.play(anthemClip(c), c.code)
									setShownName(c.name[settings.uiLanguage])
								}
							}}
						>
							<span className={'card-face' + (settings.displayMode === 'flag' ? ' flag-emoji' : '')}>{cardFace(c)}</span>
							{audio.playingCode === c.code && <span className="play-icon">▶</span>}
							{/*
							  * A settled card wears its winner: 👍 at the top right, the
							  * animal of whoever got there first at the top left. In a
							  * courtyard a card can also settle with nobody winning it —
							  * the room voted it away, or it timed out — and that one
							  * gets 🤷‍♂️ and no animal, the same as giving up alone.
							  */}
							{isSolved && racing && race.wonBy(c.code) && (
								<span className="swatch-winner avatar-glyph">{race.wonBy(c.code)}</span>
							)}
							{isSolved && (
								<span className="swatch-mark">
									{racing && !race.wonBy(c.code) ? '🤷‍♂️' : '👍'}
								</span>
							)}
							{isGivenUp && <span className="swatch-mark">🤷‍♂️</span>}
							{isWrong && <span className="swatch-mark">👎</span>}
						</button>
					)
				})}
			</hgroup>
			{feedback && (
				<div key={feedback.id} className="game-feedback" aria-hidden="true">
					{feedback.emoji}
				</div>
			)}
			{feedbackOpen && (
				<FeedbackSheet
					t={t}
					// the sheet reads in the interface language's direction
					dir={uiDirection(settings.uiLanguage)}
					uiLanguages={UI_LANGUAGES}
					sounds={MUSIC_TYPES.map(m => ({ code: m.type, display: `${m.icon} ${t(m.key)}` }))}
					// a country is its flag, drawn with the app's own flag font, as on the board
					items={ALL_COUNTRIES.map(c => ({ code: c.code, label: c.code, node: <span className="flag-emoji">{c.flag}</span> }))}
					context={{ version: __APP_VERSION__, uiLanguage: settings.uiLanguage, sound: musicType }}
					onSend={(kind, info) => postFeedback('anthem', kind, info)}
					onClose={() => setFeedbackOpen(false)}
				/>
			)}
			{signIn && baabShown && (
				<BaabSheet t={t} dir={uiDirection(settings.uiLanguage)} language={settings.uiLanguage} baab={baab} onClose={closeBaab}/>
			)}
			<Analytics/>
		</div>
	)
}

export default App
