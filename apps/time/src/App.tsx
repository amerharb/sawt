import './App.css'

import { useEffect, useRef, useState } from 'react'
import { Analytics } from '@vercel/analytics/react'

import { usePageLanguage } from '@sawt/game'
import { useFitText } from '@sawt/ui'

import AnalogClock from './AnalogClock'
import SettingsPanel from './SettingsPanel'
import { CLOCK_OPTIONS } from './clockOptions'
import { ClockTime, nowOnFace } from './clock'
import { ANALOG_CLIPS, SoundLanguage, analogClips, clipUrl } from './say'
import { timeInWords } from './words'
import { preload, sayClips, stopSaying, unlockAudio } from './speaker'
import { Settings, applyTheme, loadSettings, saveSettings } from './settingsStore'
import { translator, uiDirection, UI_LANGUAGES } from './i18n'

// how long the hands must rest after a tap before the time is said
const PAUSE_MS = 900

/*
 * Time: the analog clock, set by tapping, and said aloud in English. The
 * digital clock is a placeholder until it is designed as a flip clock, and
 * 🕹️ is in the bar, disabled, until there is a game; Arabic is the next
 * language to say the time in.
 *
 * The time is said once the hands have rested a moment after a tap, so that
 * setting the hour and then the minute says the time once, not twice. A tap
 * stops whatever is being said, and 🔊/🔇 mutes it, as in the other apps.
 */
function App() {
	const [settings, setSettings] = useState<Settings>(loadSettings)
	// the face starts at the time it is now, to the nearest five minutes
	const [time, setTime] = useState<ClockTime>(() => nowOnFace())
	// the one language the time is said in so far
	const lang: SoundLanguage = 'en'
	// 🔇, for this visit, as the other apps keep it
	const [muted, setMuted] = useState(false)

	useEffect(() => {
		applyTheme(settings.theme)
	}, [settings.theme])

	// <html lang> follows the interface language (see usePageLanguage)
	usePageLanguage(settings.uiLanguage)

	// the time waiting to be said once the hands rest
	const pending = useRef<ReturnType<typeof setTimeout> | null>(null)
	// the clips are fetched on the first tap, not on load: decoding them needs
	// an AudioContext, which browsers only let a gesture start
	const fetched = useRef(false)

	const cancelPending = () => {
		if (pending.current) clearTimeout(pending.current)
		pending.current = null
	}
	useEffect(() => cancelPending, [])

	// a gesture: wake the audio and fetch the clips, once
	const touch = () => {
		unlockAudio()
		if (fetched.current) return
		fetched.current = true
		preload(Object.keys(ANALOG_CLIPS[lang]).map(code => clipUrl(lang, code)))
	}

	const hush = () => {
		cancelPending()
		stopSaying()
	}

	// a tap on the face: the hands move, and the time is said once they rest
	const setHands = (next: ClockTime) => {
		touch()
		hush()
		setTime(next)
		if (!muted) {
			pending.current = setTimeout(() => {
				pending.current = null
				void sayClips(analogClips(lang, next).map(code => clipUrl(lang, code)))
			}, PAUSE_MS)
		}
	}

	// muting also silences what is being said, and what is waiting to be
	const toggleMute = () => {
		if (!muted) hush()
		setMuted(!muted)
	}

	const updateSettings = (next: Settings) => {
		// a change of clock drops a time still waiting to be said
		if (next.clock !== settings.clock) hush()
		setSettings(next)
		saveSettings(next)
	}

	const t = translator(settings.uiLanguage)
	const analog = settings.clock === 'analog'
	// the display reads the time in words, in the interface language, shrinking
	// a long one to fit before it scrolls
	const displayText = timeInWords(settings.uiLanguage, time)
	const displayRef = useFitText(displayText)
	// the bar's switch shows the clock it would change to
	const other = CLOCK_OPTIONS.find(o => o.value !== settings.clock) ?? CLOCK_OPTIONS[0]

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
					<button
						type="button"
						className="clock-toggle"
						aria-label={t(other.key)}
						title={t(other.key)}
						onClick={() => updateSettings({ ...settings, clock: other.value })}
					>
						{other.icon}
					</button>
					<SettingsPanel
						settings={settings}
						t={t}
						uiLanguages={UI_LANGUAGES}
						onChange={updateSettings}
					/>
				</div>
				<div className="display">
					<h1 className="display-text" ref={displayRef} dir={uiDirection(settings.uiLanguage)}>{displayText}</h1>
				</div>
			</header>
			<main className="clock-stage">
				{analog
					? <AnalogClock time={time} onChange={setHands} t={t}/>
					: (
						<div className="digital-placeholder" dir={uiDirection(settings.uiLanguage)}>
							<span className="digital-placeholder-icon" aria-hidden="true">🔢</span>
							<p>{t('clock.digitalLater')}</p>
						</div>
					)}
			</main>
			<Analytics/>
		</div>
	)
}

export default App
