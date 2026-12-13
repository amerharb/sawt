import './App.css'

import { useCallback, useEffect, useRef, useState } from 'react'
import { Analytics } from '@vercel/analytics/react'

import { isVisible } from '@sawt/feature-flags'
import { readUrlParams, writeUrlParams, hiddenFrom } from '@sawt/url-state'
import { useGame, useRace, useSadaSettings, SADA, postFeedback, FeedbackSheet, BAAB, useBaab, BaabSheet, useBaabSettings, preferredAvatar, setPreferredAvatar, usePageLanguage } from '@sawt/game'
import { useCopyLink, COPY_ICON, useFitText } from '@sawt/ui'

import SettingsPanel from './SettingsPanel'
import Timeline, { type Mark } from './Timeline'
import { GameScore, GameActions, RaceScore, RacePanel } from './GameHud'
import { Item, Language } from './item'
import { Day } from './days/Day'
import { Month } from './months/Month'
import { Season } from './seasons/Season'
import type { Hemisphere } from './calendar'
import {
	Settings,
	DEFAULT_SETTINGS,
	loadSettings,
	saveSettings,
	applyTheme,
	preferredSound,
	toSaved,
	fromSaved,
} from './settingsStore'
import type { SyncedKey } from './settingsStore'
import { ensureCached, idbCount, idbClear } from './audioCache'
import { useAudio } from './useAudio'
import { translator, languageName, UI_LANGUAGES, UiLanguage, uiDirection } from './i18n'
import { sunday } from './days/1'
import { monday } from './days/2'
import { tuesday } from './days/3'
import { wednesday } from './days/4'
import { thursday } from './days/5'
import { friday } from './days/6'
import { saturday } from './days/7'
import { january } from './months/m1'
import { february } from './months/m2'
import { march } from './months/m3'
import { april } from './months/m4'
import { may } from './months/m5'
import { june } from './months/m6'
import { july } from './months/m7'
import { august } from './months/m8'
import { september } from './months/m9'
import { october } from './months/m10'
import { november } from './months/m11'
import { december } from './months/m12'
import { winter } from './seasons/winter'
import { spring } from './seasons/spring'
import { summer } from './seasons/summer'
import { autumn } from './seasons/autumn'

/*
 * The room a link may have brought this child to. Read once, at load, because
 * joining cleans `?room=` out of the address bar — a value re-derived during a
 * render would disappear the moment the room was entered, taking the lobby's
 * own panel with it.
 */
const INVITED_TO = new URLSearchParams(window.location.search).get('room') ?? undefined

function App() {
	/*
	 * Everything the build supports (after the beta feature flag): the days,
	 * Sunday first as Date counts them, the months and the seasons. A round
	 * asks for all of them, in this order on the board — the timeline's, which
	 * is not shuffled; only the prompts are.
	 */
	const ALL_DAYS: Day[] = [sunday, monday, tuesday, wednesday, thursday, friday, saturday].filter(isVisible)
	const ALL_MONTHS: Month[] = [january, february, march, april, may, june, july, august, september, october, november, december].filter(isVisible)
	const ALL_SEASONS: Season[] = [winter, spring, summer, autumn].filter(isVisible)
	const ALL_ITEMS: Item[] = [...ALL_DAYS, ...ALL_MONTHS, ...ALL_SEASONS]
	const LANGUAGE_DEFS: { code: Language, display: string, beta?: boolean }[] = [
		{ code: 'en', display: 'English' },
		{ code: 'ar', display: 'عربي' },
		{ code: 'de', display: 'Deutsch' },
		{ code: 'sv', display: 'Svenska' },
		{ code: 'uk', display: 'Українська' },
		{ code: 'he', display: 'עברית' },
		{ code: 'el', display: 'Ελληνικά' },
		{ code: 'tr', display: 'Türkçe' },
		{ code: 'es', display: 'Español' },
		{ code: 'pt', display: 'Português' },
	]
	const ALL_LANGUAGES = LANGUAGE_DEFS.filter(isVisible)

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
	// the selected sound: the language the day name is spoken in. Declared above
	// the settings effect, which sets it from a ?s= parameter.
	const [hearingLang, setHearingLang] = useState<Language>(() => preferredSound())

	useEffect(() => {
		refreshCacheCount()
	}, [refreshCacheCount])

	// playback, mute and the feedback sounds
	const audio = useAudio(refreshCacheCount)

	// user settings (theme + which languages to show + the first day of the week)
	const [settings, setSettings] = useState<Settings>(DEFAULT_SETTINGS)
	// the fields a shared link chose on this load, which baab's copy must not
	// undo (see takeFromBaab). Declared ahead of the effect that fills it,
	// which the React Compiler's lint needs before it lets takeFromBaab write
	// to it
	const urlChose = useRef<ReadonlySet<SyncedKey>>(new Set())
	useEffect(() => {
		let loaded = loadSettings()

		// URL parameters for a shareable deep link — see the README. Anything
		// unusable is ignored rather than applied, so a mistyped code cannot leave
		// the app blank.
		// week has no hideable items, so ?i= does not apply here
		const url = readUrlParams(window.location.search, {
			sounds: ALL_LANGUAGES.map(l => l.code),
			uiLanguages: UI_LANGUAGES.map(l => l.code),
		})
		if (url.sounds) {
			loaded = { ...loaded, hiddenLanguages: hiddenFrom(ALL_LANGUAGES.map(l => l.code), url.sounds) as Language[] }
			setHearingLang(url.sounds[0] as Language) // first listed = selected
		}
		if (url.uiLanguage) loaded = { ...loaded, uiLanguage: url.uiLanguage as typeof loaded.uiLanguage }
		if (url.theme) loaded = { ...loaded, theme: url.theme }
		urlChose.current = new Set([
			...(url.sounds ? ['hiddenLanguages' as const] : []),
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
	const baab = useBaab('week', signIn)
	const [baabOpen, setBaabOpen] = useState(false)
	const baabShown = baabOpen || baab.arrival !== null
	const closeBaab = () => {
		setBaabOpen(false)
		baab.settle()
	}

	/*
	 * The settings travel with the player: signed in, Week's settings are
	 * kept by baab as well as in localStorage, so the week that starts on
	 * Monday on the tablet starts on Monday on the laptop too. At sign-in the
	 * account's copy wins; after that every change the player makes is sent,
	 * a moment later; settings taken from baab are not sent back. See
	 * useBaabSettings.
	 *
	 * The animal a child is in a courtyard travels with them too. It is the
	 * game package's own setting rather than one of Week's, so it rides
	 * beside them as `avatar`, the index into the twelve.
	 *
	 * Two things hold baab's copy back. A round in play: the board and its
	 * languages cannot change under a child mid-round, so settings arriving
	 * then wait for the round to end. And a shared link: the sounds, language
	 * and theme it chose stand for this visit.
	 */
	const heldFromBaab = useRef<Record<string, unknown> | null>(null)
	const shared = (s: Settings) => ({ ...toSaved(s), avatar: preferredAvatar() })
	const baabSettings = useBaabSettings('week', baab.session, {
		read: () => shared(settings),
		apply: saved => takeFromBaab(saved),
	})

	const [name, setName] = useState('')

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
		// stop playback when the hearing language just got hidden —
		// otherwise the sound would keep playing with no card left to stop it
		if (next.hiddenLanguages.includes(hearingLang)) {
			audio.stopSound()
		}

		// flight mode: download the sounds for every visible language (every day,
		// month and season is always shown, so only the language set can change)
		const visibleLangs = ALL_LANGUAGES.filter(l => !next.hiddenLanguages.includes(l.code))
		const urlsFor = (langs: typeof visibleLangs) =>
			langs.flatMap(l => ALL_ITEMS.map(d => `/sound/lang/${l.code}/${d.code}.aac`))
		if (next.flightMode && !settings.flightMode) {
			// just switched on: cache everything currently visible
			cacheAudioUrls(urlsFor(visibleLangs))
		} else if (next.flightMode) {
			// already on: cache only the languages that just became visible
			const newLangs = visibleLangs.filter(l => settings.hiddenLanguages.includes(l.code))
			if (newLangs.length > 0) {
				cacheAudioUrls(urlsFor(newLangs))
			}
		}

		setSettings(next)
		saveSettings(next)
		applyTheme(next.theme)
		if (share) baabSettings.save(shared(next))
	}

	// choose which day the week starts on
	const setFirstDay = (code: string) => updateSettings({ ...settings, firstDay: code })
	// the globe: which half of the world the seasons are drawn for
	const setHemisphere = (hemisphere: Hemisphere) => updateSettings({ ...settings, hemisphere })

	const LANGUAGES = ALL_LANGUAGES.filter(l => !settings.hiddenLanguages.includes(l.code))

	// if the sound language gets hidden in settings, fall back to the first visible one
	useEffect(() => {
		if (LANGUAGES.length > 0 && !LANGUAGES.some(l => l.code === hearingLang)) {
			setHearingLang(LANGUAGES[0].code)
			setName('')
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [settings.hiddenLanguages])

	/*
	 * The sound file of a day's, month's or season's name. In the hearing
	 * language by default — and in a given one when asked, which is what a
	 * courtyard held to the host's language needs: the same year, spoken in a
	 * language this child did not choose.
	 */
	const itemUrl = (code: string, sound: string = hearingLang) => `/sound/lang/${sound}/${code}.aac`

	// the game: the timeline stays where it is (no shuffle) — only the prompts are random
	// tell sada when the languages change — gated and silent, see @sawt/game
	useSadaSettings('week', settings.uiLanguage, hearingLang)

	const game = useGame<Item>({
		canPlay: LANGUAGES.length > 0 && ALL_ITEMS.length > 0,
		buildBoard: () => ALL_ITEMS,
		promptUrl: d => itemUrl(d.code),
		preload: async urls => {
			await ensureCached(urls)
			refreshCacheCount()
		},
		audio,
		// a round is labelled by the sound language it was played in
		mode: hearingLang,
		app: 'week',
		// a ?room= link opens the app in game mode, so 🏟️ sits where it
		// always does — at the head of the round buttons
		enterOnMount: Boolean(INVITED_TO),
		onRoundStart: () => setName(''),
	})

	/*
	 * The courtyard: the same days, months and seasons, but the target and
	 * every verdict come from saha, so that two children — each hearing their
	 * own language — race the very same round. It sits beside the solo game
	 * rather than inside it; whichever one is on decides what a tap does.
	 *
	 * saha deals from the codes every child in the room has, so a room shared
	 * with a Week from before the timeline, which has only the days, plays
	 * the days.
	 */
	const race = useRace({
		app: 'week',
		// only what this child can actually hear right now
		playable: () => ALL_ITEMS.map(d => d.code),
		promptUrl: itemUrl,
		preload: async urls => {
			await ensureCached(urls)
			refreshCacheCount()
		},
		audio,
		// the same label the solo round carries, posted as `race:<language>`
		mode: hearingLang,
		// the language this child is set to — what a host may hold a room to
		sound: hearingLang,
		onRoundStart: () => setName(''),
	})
	// a round is on and the cards belong to it
	const racing = race.on && race.phase !== 'lobby' && race.phase !== 'connecting'
	const byCode = (code: string) => ALL_ITEMS.find(d => d.code === code)

	/*
	 * The language actually being spoken: this child's, unless the room is
	 * being held to the host's. Both the audio and the *name on the display*
	 * follow it — a race heard in Arabic whose display reads "Tisdag" would
	 * hand every answer to the child who can read.
	 *
	 * A room held to a language this build does not have (an older or newer
	 * app across the courtyard) falls back to this child's own rather than
	 * fetching a URL nobody has: they hear their own language and can still
	 * play, which is the same graceful degrade the rest of saha uses.
	 */
	const known = (sound: string | null): Language | null =>
		ALL_LANGUAGES.some(l => l.code === sound) ? sound as Language : null
	const heard = known(race.sound) ?? hearingLang

	/*
	 * What a round asks about. Alone that is everything; in a courtyard it is
	 * what saha dealt, which is the days alone when someone in the room has a
	 * Week from before the months. The timeline is drawn whole either way and
	 * in its own order — the one board in the family that means something in
	 * its order, and a courtyard is no reason to move Tuesday past Friday —
	 * with whatever is not in play dimmed rather than taken away.
	 */
	const inPlay = (code: string) => !racing || race.board.includes(code)

	// what an item is, right now: solo game, race, or just a name to hear
	const settled = racing ? race.done : game.solved
	const wrongs = racing ? race.wrong : game.wrongGuesses
	const currentTarget = racing ? race.target : game.target
	const feedback = racing ? race.feedback : game.feedback
	// what the display segment shows: the prompted name during a round (so the
	// game is playable while muted), otherwise the last clicked name. In a
	// courtyard it is the name in the language being spoken, which is not
	// always this child's own
	const displayText = currentTarget !== null && (game.gameOn || racing)
		? (byCode(currentTarget)?.name[racing ? heard : hearingLang] ?? '')
		: name
	/*
	 * What one item shows on the timeline right now: playing, or — in a
	 * round — found, given up or guessed wrong, and in a courtyard who found
	 * it.
	 *
	 * A solo round's 🤷‍♂️ is the solo round's alone: it outlives the round
	 * that made it (nothing clears it until the next one starts), so without
	 * the `!racing` guard a child who gave up on Tuesday and then opened a
	 * courtyard would find Tuesday greyed out — and unwinnable when the room
	 * asked for it. A courtyard's given-up items arrive with the board instead.
	 */
	const markOf = (code: string): Mark => {
		const round = racing || game.gameOn
		const givenUp = !racing && game.gameOn && game.gaveUpCodes.includes(code)
		const solved = round && settled.includes(code) && !givenUp
		return {
			playing: audio.playingCode === code,
			solved,
			givenUp,
			wrong: round && wrongs.includes(code),
			// a courtyard's item settles with its winner, or with nobody
			winner: solved && racing ? (race.wonBy(code) || null) : undefined,
			out: round && !inPlay(code),
		}
	}

	// a tap on a day, a month or a season: a guess in a round, otherwise its name
	const tapItem = (code: string) => {
		const item = byCode(code)
		if (!item) return
		if (racing) {
			race.tap(code)
		} else if (game.gameOn) {
			game.guess(code)
		} else if (audio.playingCode === code) {
			audio.stopSound()
		} else if (LANGUAGES.length === 0) {
			// every language is hidden: nothing to say
			setName('🤷‍♂️')
		} else {
			setName(item.name[hearingLang])
			audio.play(itemUrl(code), code)
		}
	}

	// baab's settings, laid over this page's — or held while a round is on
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
			languages: ALL_LANGUAGES.map(l => l.code),
			days: ALL_DAYS.map(d => d.code),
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

	// UI-string translator, following the interface language, falling back to English
	/*
	 * The feedback sheet, opened from ⚙️. Only offered when there is a
	 * collector to send to — with sada off, the button is not drawn at all,
	 * the same way 🏟️ does not appear without saha.
	 */
	const [feedbackOpen, setFeedbackOpen] = useState(false)

	const t = translator(settings.uiLanguage)
	const setUiLanguage = (code: string) => updateSettings({ ...settings, uiLanguage: code as UiLanguage })

	// content (sound) language names shown in the interface language — e.g. "Arabic"
	// in an English UI, "Arabisch" in a German UI — falling back to the native name,
	// then sorted alphabetically by that displayed name using the UI's collation
	const localizedContent = (list: { code: Language, display: string }[]) => list
		.map(l => ({ code: l.code, display: languageName(t, l.code, l.display) }))
		.sort((a, b) => a.display.localeCompare(b.display, settings.uiLanguage))

	// a link that reproduces what is on screen. No `i`: the seven days are fixed,
	// so there is nothing to hide and nothing for that parameter to say
	const shareUrl = () => window.location.origin + window.location.pathname + writeUrlParams({
		sounds: {
			all: ALL_LANGUAGES.map(l => l.code),
			visible: [hearingLang, ...LANGUAGES.map(l => l.code).filter(c => c !== hearingLang)],
		},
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
			 * A room's language, named in this child's own interface language —
			 * and only ever from this app's own list, so an id from a build that
			 * knows a language this one does not resolves to nothing rather than
			 * to a word nobody vouched for.
			 */
			soundName={id => {
				const found = ALL_LANGUAGES.find(l => l.code === id)
				return found ? languageName(t, found.code, found.display) : ''
			}}
		/>
	)

	// shrink the display font before falling back to the marquee
	const displayRef = useFitText(displayText)

	return (
		<div className="Week">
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
					<label className="lang-picker" title={t('lang.sound')}>
						<select
							className="language-select"
							aria-label={t('lang.soundAria')}
							value={hearingLang}
							disabled={game.roundOn || race.roundOn}
							onChange={(e) => {
								setHearingLang(e.target.value as Language)
								setName('')
								audio.stopSound()
							}}
						>
							{localizedContent(LANGUAGES).map(l => (
								<option key={`hearing-${l.code}`} value={l.code}>{l.display}</option>
							))}
						</select>
					</label>
					<SettingsPanel
						settings={settings}
						shareUrl={shareUrl}
						languages={localizedContent(ALL_LANGUAGES)}
						dayOptions={ALL_DAYS.map(d => ({
							code: d.code,
							label: d.name[settings.uiLanguage],
						}))}
						caching={caching}
						cachedCount={cachedCount}
						locked={game.roundOn || race.on}
						t={t}
						uiLanguage={settings.uiLanguage}
						uiLanguages={UI_LANGUAGES}
						onSetUiLanguage={setUiLanguage}
						onChange={updateSettings}
						onSetFirstDay={setFirstDay}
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
						total={game.board.length}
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
							onReplay: () => race.target && audio.play(itemUrl(race.target, heard)),
							onGiveUp: race.skip,
						} : {
							roundActive: game.target !== null,
							muted: audio.muted,
							preparing: game.preparing,
							onReplay: game.replay,
							onGiveUp: game.giveUp,
							onStart: game.startRound,
							onStop: game.stopRound,
						})}
					/>
				)}
			</header>
			<Timeline
				today={new Date()}
				firstDay={Number(settings.firstDay) - 1}
				hemisphere={settings.hemisphere}
				// right to left for an Arabic or Hebrew interface: January on the right
				dir={uiDirection(settings.uiLanguage)}
				ui={settings.uiLanguage}
				t={t}
				days={ALL_DAYS}
				months={ALL_MONTHS}
				seasons={ALL_SEASONS}
				mark={markOf}
				onTap={tapItem}
				onHemisphere={setHemisphere}
			/>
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
					sounds={localizedContent(ALL_LANGUAGES)}
					items={ALL_ITEMS.map(d => ({ code: d.code, label: d.name[settings.uiLanguage], node: <span>{d.name[settings.uiLanguage]}</span> }))}
					context={{ version: __APP_VERSION__, uiLanguage: settings.uiLanguage, sound: hearingLang }}
					onSend={(kind, info) => postFeedback('week', kind, info)}
					onClose={() => setFeedbackOpen(false)}
				/>
			)}
			{signIn && baabShown && (
				<BaabSheet
					t={t}
					// as the feedback sheet does: right to left for Arabic and Hebrew
					dir={uiDirection(settings.uiLanguage)}
					language={settings.uiLanguage}
					baab={baab}
					onClose={closeBaab}
				/>
			)}
			<Analytics/>
		</div>
	)
}

export default App
