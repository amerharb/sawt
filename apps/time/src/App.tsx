import './App.css'

import { useEffect, useState } from 'react'
import { Analytics } from '@vercel/analytics/react'

import { usePageLanguage } from '@sawt/game'

import AnalogClock from './AnalogClock'
import SettingsPanel from './SettingsPanel'
import { CLOCK_OPTIONS } from './clockOptions'
import { ClockTime, digits, nowOnFace } from './clock'
import { Settings, applyTheme, loadSettings, saveSettings } from './settingsStore'
import { translator, uiDirection, UI_LANGUAGES } from './i18n'

/*
 * Time, first draft: the analog clock alone, to try how it looks and how its
 * hands are set. No sounds yet — saying the time comes next, in English and
 * Arabic — and no game: 🕹️ is in the bar as a placeholder, drawn disabled,
 * and the digital clock is a placeholder too, until it is designed as a flip
 * clock.
 */
function App() {
	const [settings, setSettings] = useState<Settings>(loadSettings)
	// the face starts at the time it is now, to the nearest five minutes
	const [time, setTime] = useState<ClockTime>(() => nowOnFace())

	useEffect(() => {
		applyTheme(settings.theme)
	}, [settings.theme])

	// <html lang> follows the interface language (see usePageLanguage)
	usePageLanguage(settings.uiLanguage)

	const updateSettings = (next: Settings) => {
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
					? <AnalogClock time={time} onChange={setTime} t={t}/>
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
