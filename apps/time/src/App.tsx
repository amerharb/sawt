import './App.css'

import { useEffect, useRef, useState } from 'react'
import { Analytics } from '@vercel/analytics/react'

import { usePageLanguage } from '@sawt/game'
import { useFitText } from '@sawt/ui'

import AnalogClock from './AnalogClock'
import DigitalClock from './DigitalClock'
import SettingsPanel from './SettingsPanel'
import { CLOCK_OPTIONS } from './clockOptions'
import { ClockTime, DigitalTime, digitalDigits, digits, nowDigital, nowOnFace } from './clock'
import { ANALOG_CLIPS, SoundLanguage, analogClips, clipUrl } from './say'
import { timeInWords } from './words'
import { preload, sayClips, stopSaying, unlockAudio } from './speaker'
import { Settings, applyTheme, loadSettings, preferredSound, saveSettings } from './settingsStore'
import { languageName, translator, UI_LANGUAGES } from './i18n'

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
 * clock in 24-hour time, set with + and −, and silent for now: how it is read
 * aloud comes next. 🕹️ is in the bar, disabled, until there is a game.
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

	useEffect(() => {
		applyTheme(settings.theme)
	}, [settings.theme])

	// <html lang> follows the interface language (see usePageLanguage)
	usePageLanguage(settings.uiLanguage)

	// the time waiting to be said once the hands rest
	const pending = useRef<ReturnType<typeof setTimeout> | null>(null)
	// each language's clips are fetched on the first tap that needs them, not
	// on load: decoding them needs an AudioContext, which only a gesture starts
	const fetched = useRef(new Set<SoundLanguage>())

	const cancelPending = () => {
		if (pending.current) clearTimeout(pending.current)
		pending.current = null
	}
	useEffect(() => cancelPending, [])

	// a gesture: wake the audio and fetch the language's clips, once
	const touch = () => {
		unlockAudio()
		if (!heard || fetched.current.has(heard)) return
		fetched.current.add(heard)
		preload(Object.keys(ANALOG_CLIPS[heard]).map(code => clipUrl(heard, code)))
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
		if (!muted && heard) {
			pending.current = setTimeout(() => {
				pending.current = null
				void sayClips(analogClips(heard, next).map(code => clipUrl(heard, code)))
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
	// the display reads the time in words, in the language it is heard in —
	// in digits when every language is hidden — shrinking a long one to fit
	// before it scrolls
	// the digital clock shows its digits there until it is read aloud
	const displayText = !analog ? digitalDigits(digital) : heard ? timeInWords(heard, time) : digits(time)
	const displayRef = useFitText(displayText)
	const displayDir = analog && LANGUAGE_DEFS.find(l => l.code === heard)?.rtl ? 'rtl' : 'ltr'
	// the sound languages, named in the interface language and sorted by it
	const localized = (list: typeof LANGUAGE_DEFS) => list
		.map(l => ({ code: l.code, display: languageName(t, l.code, l.display) }))
		.sort((a, b) => a.display.localeCompare(b.display, settings.uiLanguage))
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
						languages={localized(LANGUAGE_DEFS)}
						onChange={updateSettings}
					/>
				</div>
				<div className="display">
					<h1 className="display-text" ref={displayRef} dir={displayDir}>{displayText}</h1>
				</div>
			</header>
			<main className="clock-stage">
				{analog
					? <AnalogClock time={time} onChange={setHands} t={t}/>
					: <DigitalClock time={digital} onChange={setDigital} t={t}/>}
			</main>
			<Analytics/>
		</div>
	)
}

export default App
