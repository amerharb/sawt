import './App.css'

import { useEffect, useRef, useState } from 'react'
import { Analytics } from '@vercel/analytics/react'

import { usePageLanguage } from '@sawt/game'

import AnalogClock from './AnalogClock'
import SettingsPanel from './SettingsPanel'
import { CLOCK_OPTIONS } from './clockOptions'
import { ClockTime, digits, nowOnFace } from './clock'
import { ANALOG_CLIPS, SoundLanguage, analogClips, clipUrl } from './say'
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
 * When the time is said is a setting while both ways are tried out: once the
 * hands have rested a moment after a tap, or only when 🔊 is pressed. 🔊 says
 * it either way, and a tap stops whatever is being said.
 */
function App() {
	const [settings, setSettings] = useState<Settings>(loadSettings)
	// the face starts at the time it is now, to the nearest five minutes
	const [time, setTime] = useState<ClockTime>(() => nowOnFace())
	// the one language the time is said in so far
	const lang: SoundLanguage = 'en'
	const [speaking, setSpeaking] = useState(false)

	useEffect(() => {
		applyTheme(settings.theme)
	}, [settings.theme])

	// <html lang> follows the interface language (see usePageLanguage)
	usePageLanguage(settings.uiLanguage)

	// the time waiting to be said once the hands rest, and a count that tells
	// a saying it was overtaken, so only the latest one clears 🔊
	const pending = useRef<ReturnType<typeof setTimeout> | null>(null)
	const turn = useRef(0)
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
		turn.current++
		stopSaying()
		setSpeaking(false)
	}

	const say = async (at: ClockTime) => {
		hush()
		const mine = turn.current
		setSpeaking(true)
		await sayClips(analogClips(lang, at).map(code => clipUrl(lang, code)))
		if (mine === turn.current) setSpeaking(false)
	}

	// a tap on the face: the hands move, and the time is said once they rest
	const setHands = (next: ClockTime) => {
		touch()
		hush()
		setTime(next)
		if (settings.speak === 'pause') {
			pending.current = setTimeout(() => void say(next), PAUSE_MS)
		}
	}

	const updateSettings = (next: Settings) => {
		// a change of clock or of when to speak drops a time still waiting
		if (next.clock !== settings.clock || next.speak !== settings.speak) hush()
		setSettings(next)
		saveSettings(next)
	}

	const t = translator(settings.uiLanguage)
	const analog = settings.clock === 'analog'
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
						className={speaking ? 'say-button on' : 'say-button'}
						aria-label={t('say.now')}
						title={t('say.now')}
						// the digital clock is not read aloud yet
						disabled={!analog}
						onClick={() => {
							touch()
							void say(time)
						}}
					>
						🔊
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
					<h1 className="display-text" dir="ltr">{digits(time)}</h1>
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
