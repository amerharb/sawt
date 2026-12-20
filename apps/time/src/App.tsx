import './App.css'

import { useCallback, useEffect, useRef, useState } from 'react'
import { Analytics } from '@vercel/analytics/react'

import {
	BAAB, BaabSheet, FeedbackSheet, GameActions, GameScore, RacePanel, RaceScore, SADA,
	postFeedback, preferredAvatar, setPreferredAvatar,
	useBaab, useBaabSettings, useGame, usePageLanguage, useRace, useSadaSettings,
} from '@sawt/game'
import { COPY_ICON, useCopyLink, useFitText } from '@sawt/ui'

import AnalogClock from './AnalogClock'
import ClockCard from './ClockCard'
import ClockIcon from './ClockIcons'
import DigitalClock from './DigitalClock'
import SettingsPanel from './SettingsPanel'
import { ClockTime, DigitalTime, digitalDigits, digits, nowDigital, nowOnFace } from './clock'
import { Card, deal, parseAnalog, parseDigital } from './deal'
import { fromLink, toLink } from './link'
import { fromRace, inTimeOrder, racePool } from './race'
import {
	ANALOG_CLIPS, DIGITAL_CLIPS, SoundLanguage,
	allClipUrls, analogClips, clipUrl, digitalClipUrl, digitalClips, digitalWords,
} from './say'
import { ensureCached, idbClear, idbCount } from './audioCache'
import { timeInWords } from './words'
import { preload } from './speaker'
import { useAudio } from './useAudio'
import { Settings, applyTheme, fromSaved, loadSettings, preferredSound, saveSettings, toSaved } from './settingsStore'
import { languageName, translator, uiDirection, UI_LANGUAGES } from './i18n'

// how long the hands must rest after a tap before the time is said
const PAUSE_MS = 900

// a ?room= link: a friend's courtyard to join, which opens the app in game mode
const INVITED_TO = new URLSearchParams(window.location.search).get('room') ?? undefined

// the languages the time is said in, under their own names, as the other
// apps list theirs
const LANGUAGE_DEFS: { code: SoundLanguage, display: string, rtl?: boolean }[] = [
	{ code: 'en', display: 'English' },
	{ code: 'ar', display: 'عربي', rtl: true },
	{ code: 'de', display: 'Deutsch' },
	{ code: 'sv', display: 'Svenska' },
	{ code: 'es', display: 'Español' },
]

/*
 * Time: two clocks, the analog face set by tapping and the flip clock set
 * with + and −, said aloud in English or Arabic — chosen in the bar as the
 * other apps choose theirs — once the hands rest, the display writing the
 * time out in the same language — the flip clock in 24-hour time, in both.
 *
 * 🕹️ is the game, the other apps' own: a hand of clock cards of the clock
 * chosen in ⚙️, 10, 20 or 50 of them, and a time said for the child to find.
 * The shared useGame runs the round; here a prompt is a row of clips, the
 * time as said, rather than one sound file. 🏟️ beside it is saha's
 * courtyard, the same race the other apps run.
 */
function App() {
	/*
	 * Where the page starts: the saved settings, with a shared link's laid
	 * over them for this visit — the languages shown and heard, the interface
	 * language, the theme and the clock (see link.ts). They are not saved
	 * until the player changes something, as in the other apps.
	 */
	const [arrival] = useState(() => fromLink(window.location.search, loadSettings()))
	const [settings, setSettings] = useState<Settings>(arrival.settings)
	// the face starts at the time it is now, to the nearest five minutes
	const [time, setTime] = useState<ClockTime>(() => nowOnFace())
	// the digital clock keeps its own time, 24-hour and to the minute, which
	// the analog face's twelve hours and fives could not hold
	const [digital, setDigital] = useState<DigitalTime>(() => nowDigital())
	// the language chosen in the bar, starting from the interface's
	const [lang, setLang] = useState<SoundLanguage>(() => arrival.sound ?? preferredSound(settings))
	const LANGUAGES = LANGUAGE_DEFS.filter(l => !settings.hiddenLanguages.includes(l.code))
	// the language actually heard: the chosen one, or the first still shown
	// when it has just been hidden in ⚙️ — none, when all of them are
	const heard: SoundLanguage | null = LANGUAGES.some(l => l.code === lang) ? lang : (LANGUAGES[0]?.code ?? null)
	const analog = settings.clock === 'analog'

	// the sound cache, as the other apps keep it: what is played is kept, and
	// ✈️ keeps every clip of the languages shown. `caching` is true while ✈️
	// downloads, and `cachedCount` is the number ⚙️ shows beside 🔊
	const [caching, setCaching] = useState(false)
	const [cachedCount, setCachedCount] = useState(0)
	const refreshCacheCount = useCallback(async () => {
		try {
			setCachedCount(await idbCount())
		} catch {
			// leave the previous count
		}
	}, [])
	// the count on arrival, read once the cache answers
	useEffect(() => {
		let live = true
		idbCount().then(n => {
			if (live) setCachedCount(n)
		}).catch(() => {})
		return () => {
			live = false
		}
	}, [])

	// ✈️: download these into the cache, showing the busy state meanwhile
	const cacheUrls = async (urls: string[]) => {
		setCaching(true)
		try {
			await ensureCached(urls)
		} finally {
			setCaching(false)
			void refreshCacheCount()
		}
	}

	// 🗑️: only the downloaded sounds go; the settings stay
	const clearSoundCache = async () => {
		try {
			await idbClear()
		} catch {
			// ignore
		}
		setCachedCount(0)
	}

	// 🔊/🔇, a time said now or once the hands rest, and the feedback sounds
	const audio = useAudio(() => void refreshCacheCount())

	useEffect(() => {
		applyTheme(settings.theme)
	}, [settings.theme])

	// <html lang> follows the interface language (see usePageLanguage)
	usePageLanguage(settings.uiLanguage)

	/*
	 * baab: the family's one sign-in, as in the other apps. The session is a
	 * cookie for the whole of sawt.info, so a player signed in on the landing
	 * page is signed in here too; 👤 in ⚙️ shows who, and opens the sheet. A
	 * build without VITE_BAAB_ENABLED neither draws the account nor asks baab
	 * anything.
	 *
	 * Signed in, the settings travel with the player: baab keeps Time's beside
	 * the other apps', the account's copy wins at sign-in, and every change is
	 * sent a moment later. ✈️ stays on the device it was turned on on.
	 */
	const signIn = BAAB.enabled
	const baab = useBaab('time', signIn)
	const [baabOpen, setBaabOpen] = useState(false)
	const baabShown = baabOpen || baab.arrival !== null
	const closeBaab = () => {
		setBaabOpen(false)
		baab.settle()
	}
	// tell sada when the languages change — gated and silent, see @sawt/game
	useSadaSettings('time', settings.uiLanguage, heard ?? '')

	/*
	 * The feedback sheet, opened from 💬 in ⚙️'s 👤. Only offered when there is
	 * a collector to send to — with sada off the button is not drawn at all.
	 */
	const [feedbackOpen, setFeedbackOpen] = useState(false)

	// each language's clips, for each clock, are fetched on the first tap that
	// needs them, not on load: decoding them needs an AudioContext, which only
	// a gesture starts
	const fetched = useRef(new Set<string>())

	// a gesture: wake the audio and fetch the language's clips for this clock,
	// once
	const touch = (clock: 'analog' | 'digital') => {
		audio.unlock()
		if (!heard || fetched.current.has(`${heard}:${clock}`)) return
		fetched.current.add(`${heard}:${clock}`)
		const codes = Object.keys((clock === 'analog' ? ANALOG_CLIPS[heard] : DIGITAL_CLIPS[heard]) ?? {})
		void preload(codes.map(code => clock === 'analog' ? clipUrl(heard, code) : digitalClipUrl(heard, code)))
			.then(refreshCacheCount)
	}

	// what a time is said with: the clips' urls, in the language heard unless
	// another is asked for — a courtyard held to the host's
	const analogPrompt = (at: ClockTime, say: SoundLanguage | null = heard) =>
		say ? analogClips(say, at).map(code => clipUrl(say, code)) : []
	const digitalPrompt = (at: DigitalTime, say: SoundLanguage | null = heard) =>
		say ? digitalClips(say, at).map(code => digitalClipUrl(say, code)) : []

	// a tap on the face: the hands move, and the time is said once they rest
	const setHands = (next: ClockTime) => {
		touch('analog')
		audio.stopSound()
		setTime(next)
		audio.schedulePrompt(analogPrompt(next), PAUSE_MS)
	}

	// a + or − on the flip clock, held or not: said once it rests too
	const setDigitalTime = (next: DigitalTime) => {
		touch('digital')
		audio.stopSound()
		setDigital(next)
		audio.schedulePrompt(digitalPrompt(next), PAUSE_MS)
	}

	/*
	 * The game: a hand of cards of the clock chosen in ⚙️, dealt so that half
	 * of it comes in pairs easy to mistake for each other (see deal.ts), and a
	 * time said for the child to find. It needs a language the clock is said
	 * in, so a language without the clock's clips cannot start one.
	 */
	const sayable = heard !== null && (analog || DIGITAL_CLIPS[heard] !== undefined)
	const promptOf = (code: string) => analog ? analogPrompt(parseAnalog(code)) : digitalPrompt(parseDigital(code))
	const game = useGame<Card, string[]>({
		canPlay: sayable,
		buildBoard: () => deal(settings.clock, settings.roundLength),
		promptUrl: card => promptOf(card.code),
		urlsOf: urls => urls,
		preload: async urls => {
			await preload(urls)
			void refreshCacheCount()
		},
		audio,
		// a round is labelled by the language it was said in and the clock it
		// was read on, e.g. "en analog"
		mode: `${heard ?? ''} ${settings.clock}`,
		app: 'time',
		roundSize: settings.roundLength,
		// a ?room= link opens the app in game mode, so 🏟️ sits where it
		// always does — at the head of the round buttons
		enterOnMount: Boolean(INVITED_TO),
	})

	/*
	 * The courtyard: saha deals the board, the order and every verdict, so
	 * that children each hearing their own language — and each reading their
	 * own clock — race the very same round. A raced card is a time of day as
	 * four digits (see race.ts); here it becomes this child's clock's card.
	 * It sits beside the solo game rather than inside it; whichever one is on
	 * decides what the cards do.
	 */
	const known = (sound: string | null | undefined): SoundLanguage | null =>
		LANGUAGE_DEFS.some(l => l.code === sound) ? sound as SoundLanguage : null
	const racePrompt = (code: string, sound?: string) => {
		const say = known(sound) ?? heard
		const card = fromRace(settings.clock, code)
		return analog ? analogPrompt(parseAnalog(card), say) : digitalPrompt(parseDigital(card), say)
	}
	const race = useRace<string[]>({
		app: 'time',
		// every time this clock can show, when it can be said at all
		playable: () => sayable ? racePool(settings.clock) : [],
		roundSize: settings.roundLength,
		promptUrl: racePrompt,
		urlsOf: urls => urls,
		preload: async urls => {
			await preload(urls)
			void refreshCacheCount()
		},
		audio,
		// the solo round's label, posted as `race:<label>`
		mode: `${heard ?? ''} ${settings.clock}`,
		// the language this child is set to — what a host may hold a room to
		sound: heard ?? undefined,
	})
	// a round is on and the cards belong to it
	const racing = race.on && race.phase !== 'lobby' && race.phase !== 'connecting'
	/*
	 * The language actually being spoken: this child's, unless the room is
	 * held to the host's. The display follows it too — a race heard in Arabic
	 * whose display read "quarter past nine" would hand every answer to the
	 * child who reads English. A room held to a language this build lacks
	 * falls back to this child's own, as in the other apps.
	 */
	const spoken = racing ? (known(race.sound) ?? heard) : heard
	/*
	 * A raced board in time order, as the solo hand is laid out, and 🧹's
	 * sweep kept as Number keeps it: the hooks sweep the board they dealt,
	 * which Time does not draw, so the played cards are moved to the end here,
	 * each half still in time order.
	 */
	const raced = inTimeOrder(race.board)
	const raceBoard = [
		...raced.filter(code => !race.sweptAway.includes(code)),
		...raced.filter(code => race.sweptAway.includes(code)),
	]
	// what holds the clock and the languages still: a solo round, or a room
	const roundLocked = game.roundOn || race.on

	// `share` is false for settings that came from baab, which has them
	const updateSettings = (next: Settings, share = true) => {
		// a change of clock drops a time still waiting to be said
		if (next.clock !== settings.clock) audio.stopSound()

		// ✈️ keeps only the languages shown: all of them when it is switched on,
		// and while it is on, a language as soon as it is shown again
		const shown = (s: Settings) => LANGUAGE_DEFS.map(l => l.code).filter(code => !s.hiddenLanguages.includes(code))
		if (next.flightMode && !settings.flightMode) {
			void cacheUrls(shown(next).flatMap(allClipUrls))
		} else if (next.flightMode) {
			const newly = shown(next).filter(code => settings.hiddenLanguages.includes(code))
			if (newly.length > 0) void cacheUrls(newly.flatMap(allClipUrls))
		}

		setSettings(next)
		saveSettings(next)
		if (share) baabSettings.save(shared(next))
	}

	/*
	 * baab's copy of the settings, laid over this page's — or held while a
	 * round or a room is on: the clock and the languages cannot change under
	 * a child mid-round, so settings arriving then wait for it to end, as in
	 * the other apps.
	 *
	 * The animal a child is in a courtyard travels with them too. It is the
	 * game package's own setting rather than one of Time's, so it rides
	 * beside them as `avatar`, the index into the twelve — read when a room is
	 * opened or joined, never mid-round, so it needs no waiting.
	 */
	const heldFromBaab = useRef<Record<string, unknown> | null>(null)
	const urlChose = useRef(arrival.chose)
	const shared = (next: Settings) => ({ ...toSaved(next), avatar: preferredAvatar() })
	const takeFromBaab = (saved: Record<string, unknown>) => {
		if (typeof saved.avatar === 'number') setPreferredAvatar(saved.avatar)
		if (roundLocked) {
			heldFromBaab.current = saved
			return
		}
		// what a shared link chose stands for this visit; after baab's first
		// word, the player's own settings are theirs again
		updateSettings(fromSaved(saved, settings, urlChose.current), false)
		urlChose.current = new Set()
	}
	const baabSettings = useBaabSettings('time', baab.session, {
		read: () => shared(settings),
		apply: saved => takeFromBaab(saved),
	})
	useEffect(() => {
		if (roundLocked || heldFromBaab.current === null) return
		const saved = heldFromBaab.current
		heldFromBaab.current = null
		takeFromBaab(saved)
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [roundLocked])

	// a link that brings a friend straight into this room
	const { status: copyStatus, copy } = useCopyLink()
	const inviteUrl = (roomCode: string) =>
		window.location.origin + window.location.pathname + `?room=${roomCode}`

	const t = translator(settings.uiLanguage)
	// in a round the display shows the time asked, so the game can be played
	// muted; outside one it reads the clock. In words, in the language spoken —
	// in digits when every language is hidden, or for the digital clock in a
	// language it is not read in yet — shrinking a long one to fit before it
	// scrolls. In a room the time asked is the room's, on this child's clock
	const playing = racing || game.gameOn
	const asked = racing
		? (race.target ? fromRace(settings.clock, race.target) : null)
		: game.target
	const shownAnalog = playing && asked ? parseAnalog(asked) : time
	const shownDigital = playing && asked ? parseDigital(asked) : digital
	const asking = !playing || asked !== null
	const words = !spoken || !asking ? null : analog ? timeInWords(spoken, shownAnalog) : digitalWords(spoken, shownDigital)
	const displayText = game.preparing
		? '⏳'
		: words ?? (!asking ? '' : analog ? digits(shownAnalog) : digitalDigits(shownDigital))
	const displayRef = useFitText(displayText)
	const displayDir = words && LANGUAGE_DEFS.find(l => l.code === spoken)?.rtl ? 'rtl' : 'ltr'
	// the sound languages, named in the interface language and sorted by it
	const localized = (list: typeof LANGUAGE_DEFS) => list
		.map(l => ({ code: l.code, display: languageName(t, l.code, l.display) }))
		.sort((a, b) => a.display.localeCompare(b.display, settings.uiLanguage))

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
			// a room's language, named in this child's interface language — and
			// only from this app's own list
			soundName={id => {
				const found = LANGUAGE_DEFS.find(l => l.code === id)
				return found ? languageName(t, found.code, found.display) : ''
			}}
		/>
	)

	// what a card is, right now: solo game or race
	const solvedCodes = racing ? race.done : game.solved
	const wrongCodes = racing ? race.wrong : game.wrongGuesses
	const feedback = racing ? race.feedback : game.feedback

	return (
		<div className="Time">
			{/* the app bar's four segments sit right-to-left: toolbar, display,
			    game score, game actions (the last two only in game mode) */}
			<header className="app-bar">
				<div className="toolbar">
					<button
						type="button"
						className={(game.gameOn ? 'game-toggle on' : 'game-toggle') + (game.preparing ? ' busy' : '')}
						aria-label={game.gameOn ? t('game.end') : t('game.start')}
						aria-pressed={game.gameOn}
						title={game.gameOn ? t('game.end') : (game.canPlay ? t('game.start') : t('game.selectToPlay'))}
						disabled={(!game.gameOn && !game.canPlay) || game.preparing}
						onClick={() => {
							audio.stopSound()
							// the courtyard lives inside game mode, so it closes with it
							if (race.on) race.leave()
							if (game.gameOn) game.exitGame()
							else game.enterGame()
						}}
					>
						🕹️
					</button>
					<button
						type="button"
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
						title={t('lang.title')}
						aria-label={t('lang.title')}
						value={heard ?? ''}
						disabled={LANGUAGES.length === 0 || game.roundOn || race.roundOn}
						onChange={(e) => {
							audio.stopSound()
							setLang(e.target.value as SoundLanguage)
						}}
					>
						{localized(LANGUAGES).map(l => (
							<option key={`lang-${l.code}`} value={l.code}>{l.display}</option>
						))}
					</select>
					<SettingsPanel
						settings={settings}
						t={t}
						uiLanguages={UI_LANGUAGES}
						languages={localized(LANGUAGE_DEFS)}
						caching={caching}
						cachedCount={cachedCount}
						locked={roundLocked}
						onChange={next => updateSettings(next)}
						onClearCache={() => void clearSoundCache()}
						account={signIn ? baab : undefined}
						onSignIn={signIn ? () => setBaabOpen(true) : undefined}
						onFeedback={SADA.enabled ? () => setFeedbackOpen(true) : undefined}
						onAvatar={() => baabSettings.save(shared(settings))}
						// 🔗: a link to what is on screen — the languages, with the one
						// heard first, the interface language, the theme and the clock
						shareUrl={() => window.location.origin + window.location.pathname + toLink(settings, heard)}
					/>
				</div>
				<div className="display">
					<h1 className="display-text" ref={displayRef} dir={displayDir}>{displayText}</h1>
				</div>
				{race.on && <RaceScore race={race} t={t}/>}
				{game.gameOn && !race.on && (
					<GameScore
						t={t}
						played={game.solved.length}
						total={game.board.length}
						mistakes={game.mistakes}
						giveUps={game.giveUps}
						ms={game.elapsedMs}
					/>
				)}
				{/*
				  * One cluster, whichever round is on — never two conditional
				  * siblings, or 🚪 would remount the courtyard inside `lead` (see
				  * Number). In a room nothing leaves the bar: 🤷‍♂️ becomes a vote,
				  * ▶️ is the host's alone and ⏹️ nobody's, drawn disabled.
				  */}
				{(game.gameOn || race.on) && (
					<GameActions
						t={t}
						lead={courtyard}
						{...(race.on ? {
							roundActive: race.target !== null,
							muted: audio.muted,
							preparing: false,
							onStart: race.canStart ? race.start : undefined,
							onStop: undefined,
							// 🧹 sweeps this child's view of the shared board, in
							// time order (see raceBoard)
							onSweep: race.sweep,
							sweepReady: race.canSweep,
							onReplay: () => race.target && audio.play(racePrompt(race.target, race.sound ?? undefined)),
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
			{racing ? (
				<main className="card-board">
					{raceBoard.map(code => {
						const solved = solvedCodes.includes(code)
						const wrong = wrongCodes.includes(code)
						const winner = solved ? race.wonBy(code) : null
						return (
							<button
								key={`race-${code}`}
								type="button"
								className={'clock-card' + (wrong ? ' wrong' : '')}
								disabled={solved || wrong}
								onClick={() => race.tap(code)}
							>
								<ClockCard kind={settings.clock} code={fromRace(settings.clock, code)}/>
								{/*
								  * A settled card wears its winner: 👍 at the top right, the
								  * animal of whoever got there first at the top left. A card
								  * the room voted away, or that timed out, settles with
								  * nobody winning it, and gets 🤷‍♂️ and no animal.
								  */}
								{winner && <span className="card-winner avatar-glyph">{winner}</span>}
								{solved && <span className="card-mark">{winner ? '👍' : '🤷‍♂️'}</span>}
								{wrong && <span className="card-mark">👎</span>}
							</button>
						)
					})}
				</main>
			) : game.gameOn ? (
				<main className="card-board">
					{game.board.map(card => {
						const givenUp = game.gaveUpCodes.includes(card.code)
						const solved = solvedCodes.includes(card.code) && !givenUp
						const wrong = wrongCodes.includes(card.code)
						return (
							<button
								key={`card-${card.code}`}
								type="button"
								className={'clock-card' + (wrong ? ' wrong' : '')}
								disabled={solved || givenUp || wrong}
								onClick={() => game.guess(card.code)}
							>
								<ClockCard kind={settings.clock} code={card.code}/>
								{solved && <span className="card-mark">👍</span>}
								{givenUp && <span className="card-mark">🤷‍♂️</span>}
								{wrong && <span className="card-mark">👎</span>}
							</button>
						)
					})}
				</main>
			) : (
				<main className="clock-stage">
					{analog
						? <AnalogClock time={time} onChange={setHands} t={t}/>
						: <DigitalClock time={digital} onChange={setDigitalTime} t={t}/>}
				</main>
			)}
			{feedback && (
				<div key={feedback.id} className="game-feedback" aria-hidden="true">
					{feedback.emoji}
				</div>
			)}
			{feedbackOpen && (
				<FeedbackSheet
					t={t}
					dir={uiDirection(settings.uiLanguage)}
					uiLanguages={UI_LANGUAGES}
					sounds={localized(LANGUAGE_DEFS)}
					// a report can point at either clock
					items={(['analog', 'digital'] as const).map(kind => ({
						code: kind,
						label: t(`clock.${kind}`),
						node: <ClockIcon kind={kind}/>,
					}))}
					context={{ version: __APP_VERSION__, uiLanguage: settings.uiLanguage, sound: heard ?? '' }}
					onSend={(kind, info) => postFeedback('time', kind, info)}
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
