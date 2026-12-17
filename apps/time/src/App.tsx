import './App.css'

import { useCallback, useEffect, useRef, useState } from 'react'
import { Analytics } from '@vercel/analytics/react'

import { BAAB, BaabSheet, FeedbackSheet, SADA, postFeedback, useBaab, useBaabSettings, usePageLanguage, useSadaSettings } from '@sawt/game'
import { useFitText } from '@sawt/ui'

import AnalogClock from './AnalogClock'
import ClockIcon from './ClockIcons'
import DigitalClock from './DigitalClock'
import SettingsPanel from './SettingsPanel'
import { ClockTime, DigitalTime, digitalDigits, digits, nowDigital, nowOnFace } from './clock'
import { ANALOG_CLIPS, DIGITAL_CLIPS, SoundLanguage, allClipUrls, analogClips, clipUrl, digitalClipUrl, digitalClips, digitalWords } from './say'
import { ensureCached, idbClear, idbCount } from './audioCache'
import { timeInWords } from './words'
import { preload, sayClips, stopSaying, unlockAudio } from './speaker'
import { Settings, applyTheme, fromSaved, loadSettings, preferredSound, saveSettings, toSaved } from './settingsStore'
import { languageName, translator, uiDirection, UI_LANGUAGES } from './i18n'

// how long the hands must rest after a tap before the time is said
const PAUSE_MS = 900

// the languages the time is said in, under their own names, as the other
// apps list theirs
const LANGUAGE_DEFS: { code: SoundLanguage, display: string, rtl?: boolean }[] = [
	{ code: 'en', display: 'English' },
	{ code: 'ar', display: 'عربي', rtl: true },
]

/*
 * Time: the analog clock, set by tapping, and said aloud in English or
 * Arabic, chosen in the bar as the other apps choose theirs; the display
 * writes the time out in the same language. The digital clock is a flip
 * clock in 24-hour time, set with + and −, and read aloud in English so far
 * ("sixteen oh five"); in Arabic it is silent and shows its digits. 🕹️ is in
 * the bar, disabled, until there is a game.
 *
 * The time is said once the hands have rested a moment after a tap, so that
 * setting the hour and then the minute says the time once, not twice. A tap
 * stops whatever is being said, and 🔊/🔇 mutes it, as in the other apps.
 */
function App() {
	const [settings, setSettings] = useState<Settings>(loadSettings)
	// the face starts at the time it is now, to the nearest five minutes
	const [time, setTime] = useState<ClockTime>(() => nowOnFace())
	// the digital clock keeps its own time, 24-hour and to the minute, which
	// the analog face's twelve hours and fives could not hold
	const [digital, setDigital] = useState<DigitalTime>(() => nowDigital())
	// the language chosen in the bar, starting from the interface's
	const [lang, setLang] = useState<SoundLanguage>(() => preferredSound(settings))
	const LANGUAGES = LANGUAGE_DEFS.filter(l => !settings.hiddenLanguages.includes(l.code))
	// the language actually heard: the chosen one, or the first still shown
	// when it has just been hidden in ⚙️ — none, when all of them are
	const heard: SoundLanguage | null = LANGUAGES.some(l => l.code === lang) ? lang : (LANGUAGES[0]?.code ?? null)
	// 🔇, for this visit, as the other apps keep it
	const [muted, setMuted] = useState(false)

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

	const baabSettings = useBaabSettings('time', baab.session, {
		read: () => toSaved(settings),
		apply: saved => updateSettings(fromSaved(saved, settings), false),
	})

	// the time waiting to be said once the hands rest
	const pending = useRef<ReturnType<typeof setTimeout> | null>(null)
	// each language's clips, for each clock, are fetched on the first tap that
	// needs them, not on load: decoding them needs an AudioContext, which only a
	// gesture starts
	const fetched = useRef(new Set<string>())

	const cancelPending = () => {
		if (pending.current) clearTimeout(pending.current)
		pending.current = null
	}
	useEffect(() => cancelPending, [])

	// a gesture: wake the audio and fetch the language's clips for this clock,
	// once
	const touch = (clock: 'analog' | 'digital') => {
		unlockAudio()
		if (!heard || fetched.current.has(`${heard}:${clock}`)) return
		fetched.current.add(`${heard}:${clock}`)
		const codes = Object.keys((clock === 'analog' ? ANALOG_CLIPS[heard] : DIGITAL_CLIPS[heard]) ?? {})
		void preload(codes.map(code => clock === 'analog' ? clipUrl(heard, code) : digitalClipUrl(heard, code)))
			.then(refreshCacheCount)
	}

	const hush = () => {
		cancelPending()
		stopSaying()
	}

	// say these clips once the time has rested a moment, unless muted
	const sayLater = (urls: string[]) => {
		if (muted || urls.length === 0) return
		pending.current = setTimeout(() => {
			pending.current = null
			// what is said is kept in the cache, so its count may have grown
			void sayClips(urls).then(refreshCacheCount)
		}, PAUSE_MS)
	}

	// a tap on the face: the hands move, and the time is said once they rest
	const setHands = (next: ClockTime) => {
		touch('analog')
		hush()
		setTime(next)
		if (heard) sayLater(analogClips(heard, next).map(code => clipUrl(heard, code)))
	}

	// a + or − on the flip clock, held or not: said once it rests too
	const setDigitalTime = (next: DigitalTime) => {
		touch('digital')
		hush()
		setDigital(next)
		if (heard) sayLater(digitalClips(heard, next).map(code => digitalClipUrl(heard, code)))
	}

	// muting also silences what is being said, and what is waiting to be
	const toggleMute = () => {
		if (!muted) hush()
		setMuted(!muted)
	}

	// `share` is false for settings that came from baab, which has them
	const updateSettings = (next: Settings, share = true) => {
		// a change of clock drops a time still waiting to be said
		if (next.clock !== settings.clock) hush()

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
		if (share) baabSettings.save(toSaved(next))
	}

	const t = translator(settings.uiLanguage)
	const analog = settings.clock === 'analog'
	// the display reads the time in words, in the language it is heard in —
	// in digits when every language is hidden, or for the digital clock in a
	// language it is not read in yet — shrinking a long one to fit before it
	// scrolls
	const words = !heard ? null : analog ? timeInWords(heard, time) : digitalWords(heard, digital)
	const displayText = words ?? (analog ? digits(time) : digitalDigits(digital))
	const displayRef = useFitText(displayText)
	const displayDir = words && LANGUAGE_DEFS.find(l => l.code === heard)?.rtl ? 'rtl' : 'ltr'
	// the sound languages, named in the interface language and sorted by it
	const localized = (list: typeof LANGUAGE_DEFS) => list
		.map(l => ({ code: l.code, display: languageName(t, l.code, l.display) }))
		.sort((a, b) => a.display.localeCompare(b.display, settings.uiLanguage))

	return (
		<div className="Time">
			<header className="app-bar">
				<div className="toolbar">
					{/* the game's place in the bar, kept for when there is one */}
					<button
						type="button"
						className="game-toggle"
						aria-label={t('game.later')}
						title={t('game.later')}
						disabled
					>
						🕹️
					</button>
					<button
						type="button"
						className={muted ? 'mute-toggle on' : 'mute-toggle'}
						aria-label={muted ? t('mute.unmute') : t('mute.mute')}
						aria-pressed={muted}
						title={muted ? t('mute.unmuteTitle') : t('mute.muteTitle')}
						onClick={toggleMute}
					>
						{muted ? '🔇' : '🔊'}
					</button>
					<select
						className="language-select"
						title={t('lang.title')}
						aria-label={t('lang.title')}
						value={heard ?? ''}
						disabled={LANGUAGES.length === 0}
						onChange={(e) => {
							hush()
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
						onChange={next => updateSettings(next)}
						onClearCache={() => void clearSoundCache()}
						account={signIn ? baab : undefined}
						onSignIn={signIn ? () => setBaabOpen(true) : undefined}
						onFeedback={SADA.enabled ? () => setFeedbackOpen(true) : undefined}
					/>
				</div>
				<div className="display">
					<h1 className="display-text" ref={displayRef} dir={displayDir}>{displayText}</h1>
				</div>
			</header>
			<main className="clock-stage">
				{analog
					? <AnalogClock time={time} onChange={setHands} t={t}/>
					: <DigitalClock time={digital} onChange={setDigitalTime} t={t}/>}
			</main>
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
